import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Updater, type UpdaterDeps } from "../src/main/updater";
import { installerFileName, UPDATE_LIMITS, type UpdateStatus } from "../src/shared/updates";

const SITE = "https://example.test";
const MANIFEST = `${SITE}/releases/latest.json`;
const BYTES = Uint8Array.from({ length: 1_200_000 }, (_, i) => i % 251);
const PREFIX = 128 * 1024;
const VERSION = "2.1.1-beta.10";
const manifest = { product: "Muse4AI", version: VERSION, date: "2027-01-01", url: `${SITE}/setup.exe`,
  bytes: BYTES.length, sha256: createHash("sha256").update(BYTES).digest("hex"), page: `${SITE}/download`, notes: [] };

let dir: string;
let updaters: Updater[];
let snapshots: UpdateStatus[];
const partial = () => path.join(dir, "updates", `${installerFileName(VERSION)}.part`);
const installed = () => path.join(dir, "updates", installerFileName(VERSION));
const flush = () => vi.advanceTimersByTimeAsync(0);

/** Timers advance only after the fake transport has delivered its turn; no wall-clock races. */
async function setup(fetchInstaller: UpdaterDeps["fetch"]) {
  const u = new Updater({
    version: "2.1.1-beta.5", schema: 8, manifestUrl: MANIFEST,
    fetch: async (url, init) => url === MANIFEST ? new Response(JSON.stringify(manifest)) : fetchInstaller(url, init),
    updatesDir: path.join(dir, "updates"), roamingDir: path.join(dir, "roaming"), layout: null,
    autoCheck: () => false, locale: () => "en", diskFree: async () => 10e9, inFlight: () => 0,
    spawnDetached: () => { throw new Error("This test must never run an installer"); }, quit: () => undefined,
    emit: (s) => snapshots.push(s), announce: () => undefined, log: () => undefined,
  });
  updaters.push(u);
  u.init(8);
  await u.check();
  return u;
}

const rangeResponse = (start: number, bytes = BYTES.subarray(start), range = `bytes ${start}-${BYTES.length - 1}/${BYTES.length}`) =>
  new Response(bytes, { status: 206, headers: { "Content-Range": range } });

/** A transport that ignores abort: the updater still has to settle, cancel its reader and discard late replies. */
function stalled(prefix?: Uint8Array, onCancel = vi.fn()) {
  return new Response(new ReadableStream<Uint8Array>({
    start(controller) { if (prefix) controller.enqueue(prefix); },
    cancel: onCancel,
  }));
}

beforeEach(() => {
  vi.useFakeTimers();
  dir = fs.mkdtempSync(path.join(os.tmpdir(), "muse-update-recovery-"));
  fs.mkdirSync(path.join(dir, "roaming"));
  snapshots = [];
  updaters = [];
});
afterEach(() => {
  for (const u of updaters) u.stop();
  vi.useRealTimers();
  fs.rmSync(dir, { recursive: true, force: true });
});

describe("installer download recovery", () => {
  it("recovers successive stalls at 31% and 49% without repeatedly downloading the prefix", async () => {
    const first = BYTES.length * 31 / 100;
    const second = BYTES.length * 49 / 100;
    const ranges: (string | undefined)[] = [];
    const u = await setup(async (_url, init) => {
      ranges.push(init.headers.Range);
      if (ranges.length === 1) return stalled(BYTES.subarray(0, first));
      if (ranges.length === 2) return new Response(stalled(BYTES.subarray(first, second)).body, {
        status: 206, headers: { "Content-Range": `bytes ${first}-${BYTES.length - 1}/${BYTES.length}` },
      });
      return rangeResponse(second);
    });
    const download = u.download();
    await flush();
    expect(u.status().download.received).toBe(first);
    await vi.advanceTimersByTimeAsync(UPDATE_LIMITS.downloadIdleMs + UPDATE_LIMITS.downloadRetryDelaysMs[0]);
    expect(u.status().download.received).toBe(second);
    await vi.advanceTimersByTimeAsync(UPDATE_LIMITS.downloadIdleMs + UPDATE_LIMITS.downloadRetryDelaysMs[1]);
    expect((await download).download.state).toBe("ready");
    expect(ranges).toEqual([undefined, `bytes=${first}-`, `bytes=${second}-`]);
    expect(fs.readFileSync(installed())).toEqual(Buffer.from(BYTES));
    expect(snapshots.some((s) => s.download.retry?.attempt === 2)).toBe(true);
  });

  it("resumes after a body stalls and verifies the entire installer without losing the downloaded prefix", async () => {
    const requests: Parameters<UpdaterDeps["fetch"]>[1][] = [];
    const cancelled = vi.fn();
    const u = await setup(async (_url, init) => {
      requests.push(init);
      return requests.length === 1 ? stalled(BYTES.subarray(0, PREFIX), cancelled) : rangeResponse(PREFIX);
    });
    const download = u.download();
    await flush();
    expect(u.status().download).toMatchObject({ state: "downloading", received: PREFIX });
    await vi.advanceTimersByTimeAsync(UPDATE_LIMITS.downloadIdleMs);
    expect(requests[0].signal.aborted).toBe(true);
    expect(cancelled).toHaveBeenCalledOnce();
    expect(u.status().download.retry).toEqual({ attempt: 1, max: 2 });
    await vi.advanceTimersByTimeAsync(UPDATE_LIMITS.downloadRetryDelaysMs[0]);
    expect((await download).download.state).toBe("ready");
    expect(requests[1].headers.Range).toBe(`bytes=${PREFIX}-`);
    expect(fs.readFileSync(installed())).toEqual(Buffer.from(BYTES));
    expect(fs.existsSync(partial())).toBe(false);
    expect(u.status().download.retry).toBeUndefined();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("bounds a request that never returns headers, even if fetch ignores abort", async () => {
    const requests: AbortSignal[] = [];
    const u = await setup((_url, init) => {
      requests.push(init.signal);
      return new Promise<Response>(() => undefined);
    });
    const download = u.download();
    await flush();
    for (let attempt = 0; attempt < 3; attempt++) {
      await vi.advanceTimersByTimeAsync(UPDATE_LIMITS.downloadResponseMs);
      expect(requests[attempt].aborted).toBe(true);
      if (attempt < 2) await vi.advanceTimersByTimeAsync(UPDATE_LIMITS.downloadRetryDelaysMs[attempt]);
    }
    expect((await download).download).toMatchObject({ state: "error", error: "Tải bị gián đoạn — kiểm tra mạng rồi thử lại" });
    expect(requests).toHaveLength(3);
    expect(fs.existsSync(partial())).toBe(false);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("finishes a complete installer whose connection never signals its end, without asking for an empty range", async () => {
    const ranges: (string | undefined)[] = [];
    const onCancel = vi.fn();
    const u = await setup(async (_url, init) => {
      ranges.push(init.headers.Range);
      return stalled(BYTES, onCancel);
    });
    const download = u.download();
    await flush();
    expect((await download).download).toMatchObject({ state: "ready", received: BYTES.length, error: null });
    expect(ranges).toEqual([undefined]);
    expect(onCancel).toHaveBeenCalled();
    expect(fs.existsSync(partial())).toBe(false);
    expect(createHash("sha256").update(fs.readFileSync(installed())).digest("hex")).toBe(manifest.sha256);
    await vi.advanceTimersByTimeAsync(UPDATE_LIMITS.downloadIdleMs * 2);
    expect(u.status().download.state).toBe("ready");
  });

  it("finishes a resumed installer whose last range arrives complete but never ends", async () => {
    const ranges: (string | undefined)[] = [];
    const u = await setup(async (_url, init) => {
      ranges.push(init.headers.Range);
      if (ranges.length === 1) return stalled(BYTES.subarray(0, PREFIX));
      return new Response(stalled(BYTES.subarray(PREFIX)).body, { status: 206, headers: { "Content-Range": `bytes ${PREFIX}-${BYTES.length - 1}/${BYTES.length}` } });
    });
    const download = u.download();
    await flush();
    await vi.advanceTimersByTimeAsync(UPDATE_LIMITS.downloadIdleMs + UPDATE_LIMITS.downloadRetryDelaysMs[0]);
    expect((await download).download).toMatchObject({ state: "ready", received: BYTES.length });
    expect(ranges).toEqual([undefined, `bytes=${PREFIX}-`]);
  });

  it("stops after two unsuccessful body reconnects rather than leaving the progress frozen", async () => {
    const fetched = vi.fn(async () => stalled());
    const u = await setup(fetched);
    const download = u.download();
    await flush();
    for (let attempt = 0; attempt < 3; attempt++) {
      await vi.advanceTimersByTimeAsync(UPDATE_LIMITS.downloadIdleMs);
      if (attempt < 2) await vi.advanceTimersByTimeAsync(UPDATE_LIMITS.downloadRetryDelaysMs[attempt]);
    }
    expect((await download).download.state).toBe("error");
    expect(fetched).toHaveBeenCalledTimes(3);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("cancels a late response from a timed-out request and never writes its bytes", async () => {
    let late!: (r: Response) => void;
    const cancelled = vi.fn();
    let count = 0;
    const u = await setup(async () => ++count === 1 ? new Promise<Response>((resolve) => { late = resolve; }) : new Response(BYTES));
    const download = u.download();
    await flush();
    await vi.advanceTimersByTimeAsync(UPDATE_LIMITS.downloadResponseMs);
    late(stalled(BYTES.subarray(0, PREFIX).slice().fill(42), cancelled));
    await flush();
    expect(cancelled).toHaveBeenCalledOnce();
    await vi.advanceTimersByTimeAsync(UPDATE_LIMITS.downloadRetryDelaysMs[0]);
    expect((await download).download.state).toBe("ready");
    expect(fs.readFileSync(installed())).toEqual(Buffer.from(BYTES));
  });

  it("lets a slow stream run longer than the idle timeout as long as real data continues arriving", async () => {
    let stream!: ReadableStreamDefaultController<Uint8Array>;
    const fetched = vi.fn(async () => new Response(new ReadableStream<Uint8Array>({ start(controller) { stream = controller; } })));
    const u = await setup(fetched);
    const download = u.download();
    await flush();
    for (let start = 0; start < BYTES.length; start += 100_000) {
      await vi.advanceTimersByTimeAsync(UPDATE_LIMITS.downloadIdleMs - 1);
      stream.enqueue(BYTES.subarray(start, start + 100_000));
      await flush();
      // The last chunk completes the installer: it is verified at once, without waiting for the stream to close.
      expect(u.status().download.state).toBe(start + 100_000 >= BYTES.length ? "ready" : "downloading");
      expect(u.status().download.retry).toBeUndefined();
    }
    expect((await download).download.state).toBe("ready");
    expect(fetched).toHaveBeenCalledOnce();
  });

  it("does not reset the idle deadline for empty chunks", async () => {
    let stream!: ReadableStreamDefaultController<Uint8Array>;
    let count = 0;
    const u = await setup(async () => ++count === 1 ? new Response(new ReadableStream<Uint8Array>({ start(controller) { stream = controller; } })) : new Response(BYTES));
    const download = u.download();
    await flush();
    await vi.advanceTimersByTimeAsync(UPDATE_LIMITS.downloadIdleMs - 1);
    stream.enqueue(new Uint8Array());
    await flush();
    await vi.advanceTimersByTimeAsync(1);
    expect(u.status().download.retry?.attempt).toBe(1);
    u.cancelDownload();
    expect((await download).download.state).toBe("idle");
  });

  it.each(["network", "truncated"])("resumes after a %s interruption", async (kind) => {
    const ranges: (string | undefined)[] = [];
    let step = 0;
    const u = await setup(async (_url, init) => {
      ranges.push(init.headers.Range);
      if (ranges.length > 1) return rangeResponse(PREFIX);
      return new Response(new ReadableStream<Uint8Array>({ pull(controller) {
        if (step++ === 0) controller.enqueue(BYTES.subarray(0, PREFIX));
        else if (kind === "network") controller.error(new TypeError("net::ERR_CONNECTION_CLOSED"));
        else controller.close();
      } }));
    });
    const download = u.download();
    await flush();
    await vi.advanceTimersByTimeAsync(UPDATE_LIMITS.downloadRetryDelaysMs[0]);
    expect((await download).download.state).toBe("ready");
    expect(ranges).toEqual([undefined, `bytes=${PREFIX}-`]);
  });

  it("restarts safely when a server ignores Range rather than appending a full response", async () => {
    let count = 0;
    const u = await setup(async () => new Response(++count === 1 ? BYTES.subarray(0, PREFIX) : BYTES));
    const download = u.download();
    await flush();
    await vi.advanceTimersByTimeAsync(UPDATE_LIMITS.downloadRetryDelaysMs[0]);
    expect((await download).download.state).toBe("ready");
    expect(fs.readFileSync(installed())).toEqual(Buffer.from(BYTES));
    expect(count).toBe(2);
  });

  it.each([
    null,
    `bytes 0-${BYTES.length - 1}/${BYTES.length}`,
    `bytes ${PREFIX}-${BYTES.length - 1}/${BYTES.length + 1}`,
    `bytes ${PREFIX}-${BYTES.length - 2}/${BYTES.length}`,
  ])("rejects an invalid resumed Content-Range: %s", async (range) => {
    let count = 0;
    const u = await setup(async () => ++count === 1 ? new Response(BYTES.subarray(0, PREFIX)) :
      new Response(BYTES.subarray(PREFIX), { status: 206, headers: range ? { "Content-Range": range } : {} }));
    const download = u.download();
    await flush();
    await vi.advanceTimersByTimeAsync(UPDATE_LIMITS.downloadRetryDelaysMs[0]);
    expect((await download).download.state).toBe("error");
    expect(count).toBe(2);
    expect(fs.existsSync(partial())).toBe(false);
    expect(fs.existsSync(installed())).toBe(false);
  });

  it("still rejects a resumed file whose final hash is wrong, with no retry of a checksum failure", async () => {
    let count = 0;
    const u = await setup(async () => ++count === 1 ? new Response(BYTES.subarray(0, PREFIX)) : rangeResponse(PREFIX, BYTES.subarray(PREFIX).slice().fill(42)));
    const download = u.download();
    await flush();
    await vi.advanceTimersByTimeAsync(UPDATE_LIMITS.downloadRetryDelaysMs[0]);
    expect((await download).download.error).toBe("Tệp tải về không khớp mã kiểm tra — đã xoá, hãy tải lại");
    expect(count).toBe(2);
    expect(fs.existsSync(installed())).toBe(false);
  });

  it.each(["headers", "body", "backoff"])("manual cancellation during %s settles promptly and never reconnects", async (phase) => {
    const fetched = vi.fn(async () => phase === "headers" ? new Promise<Response>(() => undefined) : stalled(BYTES.subarray(0, PREFIX)));
    const u = await setup(fetched);
    const download = u.download();
    await flush();
    if (phase === "backoff") await vi.advanceTimersByTimeAsync(UPDATE_LIMITS.downloadIdleMs);
    u.cancelDownload();
    expect((await download).download.state).toBe("idle");
    await vi.advanceTimersByTimeAsync(120_000);
    expect(fetched).toHaveBeenCalledOnce();
    expect(fs.existsSync(partial())).toBe(false);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("allows a clean manual retry after bounded recovery is exhausted", async () => {
    let count = 0;
    const u = await setup(async () => ++count <= 3 ? Promise.reject(new TypeError("connection closed")) : new Response(BYTES));
    const first = u.download();
    await flush();
    for (const delay of UPDATE_LIMITS.downloadRetryDelaysMs) await vi.advanceTimersByTimeAsync(delay);
    expect((await first).download.state).toBe("error");
    expect(count).toBe(3);
    expect((await u.download()).download.state).toBe("ready");
    expect(count).toBe(4);
  });

  it("deduplicates concurrent download calls before asynchronous preflight has finished", async () => {
    const fetched = vi.fn(async () => new Response(BYTES));
    const u = await setup(fetched);
    const first = u.download();
    const second = u.download();
    expect(second).toBe(first);
    expect((await first).download.state).toBe("ready");
    expect(fetched).toHaveBeenCalledOnce();
  });

  it("does not retry HTTP errors or keep a response stream open after rejecting it", async () => {
    const cancelled = vi.fn();
    const fetched = vi.fn(async () => new Response(new ReadableStream({ cancel: cancelled }), { status: 503 }));
    const u = await setup(fetched);
    expect((await u.download()).download.state).toBe("error");
    expect(fetched).toHaveBeenCalledOnce();
    expect(cancelled).toHaveBeenCalledOnce();
    expect(vi.getTimerCount()).toBe(0);
  });
});
