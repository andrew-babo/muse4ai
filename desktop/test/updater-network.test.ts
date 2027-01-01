import { createHash } from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { Updater } from "../src/main/updater";
import { installerFileName } from "../src/shared/updates";

describe("updater recovery over real loopback HTTP", () => {
  it.each([true, false])("resumes after the real HTTP connection closes (Range supported: %s)", async (rangeSupported) => {
    const data = Buffer.alloc(1_200_000, 42);
    const prefix = 128 * 1024;
    const version = "2.1.1-beta.10";
    let signalReceived!: () => void;
    const received = new Promise<void>((resolve) => { signalReceived = resolve; });
    const requests: (string | undefined)[] = [];
    let firstResponse: http.ServerResponse | undefined;
    let origin: string;
    const server = http.createServer((req, res) => {
      if (req.url === "/releases/latest.json") {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ product: "Muse4AI", version, date: "2027-01-01", bytes: data.length,
          sha256: createHash("sha256").update(data).digest("hex"), url: `${origin}/setup.exe`, page: `${origin}/download`, notes: [] }));
        return;
      }
      requests.push(req.headers.range);
      if (requests.length === 1) {
        firstResponse = res;
        res.writeHead(200, { "Content-Length": data.length });
        res.write(data.subarray(0, prefix)); // The test closes this response only after the updater has consumed it.
      } else if (rangeSupported) {
        const offset = Number(/^bytes=(\d+)-$/.exec(req.headers.range ?? "")?.[1]);
        res.writeHead(206, { "Content-Range": `bytes ${offset}-${data.length - 1}/${data.length}`, "Content-Length": data.length - offset });
        res.end(data.subarray(offset));
      } else {
        res.writeHead(200, { "Content-Length": data.length });
        res.end(data);
      }
    });
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "muse-update-http-"));
    fs.mkdirSync(path.join(dir, "roaming"));
    let u: Updater | undefined;
    try {
      await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
      origin = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
      u = new Updater({
        version: "2.1.1-beta.5", schema: 8, manifestUrl: `${origin}/releases/latest.json`, loopbackHttp: true,
        fetch: (url, init) => fetch(url, init), updatesDir: path.join(dir, "updates"), roamingDir: path.join(dir, "roaming"),
        layout: null, autoCheck: () => false, locale: () => "en", diskFree: async () => 10e9, inFlight: () => 0,
        spawnDetached() { throw new Error("An updater test must never run an installer"); }, quit() {},
        emit(s) { if (s.download.received > 0) signalReceived(); }, announce() {}, log() {},
      });
      u.init(8);
      expect((await u.check()).available).toBe(true);
      const task = u.download();
      await received;
      firstResponse!.destroy();
      expect((await task).download.state).toBe("ready");
      expect(requests).toHaveLength(2);
      expect(requests[0]).toBeUndefined();
      const resumedAt = Number(/^bytes=(\d+)-$/.exec(requests[1] ?? "")?.[1]);
      expect(resumedAt).toBeGreaterThan(0);
      expect(resumedAt).toBeLessThanOrEqual(prefix);
      expect(fs.readFileSync(path.join(dir, "updates", installerFileName(version)))).toEqual(data);
    } finally {
      u?.stop();
      server.closeAllConnections();
      await new Promise<void>((resolve) => server.close(() => resolve()));
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});
