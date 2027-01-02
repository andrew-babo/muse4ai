import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { MediaStore, type MediaProbe } from "../src/main/media";

// A hash-named file left truncated/corrupt by an earlier crash must not be
// reused as if it still matched its sha256.

const FIX = (n: string) => fs.readFileSync(path.join(__dirname, "fixtures", "media", n));
const shaOf = (b: Uint8Array) => createHash("sha256").update(b).digest("hex");

describe("hash-named reuse validation", () => {
  let dir: string;
  let refsDir: string;

  const store = (probe: MediaProbe) =>
    new MediaStore({ libraryDir: () => dir, thumbsDir: path.join(dir, "thumbs"), refsDir, probe });

  beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), "media-reuse-"));
    refsDir = path.join(dir, "refs");
    fs.mkdirSync(refsDir, { recursive: true });
  });

  afterEach(() => fs.rmSync(dir, { recursive: true, force: true }));

  it("rewrites a truncated document instead of reusing it", () => {
    const bytes = new TextEncoder().encode("qty\n2\n3\n");
    const file = path.join(refsDir, `${shaOf(bytes)}.csv`);
    fs.writeFileSync(file, bytes.subarray(0, 3)); // crash mid-write
    const doc = store(async () => ({ width: 1, height: 1, durationMs: null })).importDocument(bytes, "orders.csv");
    expect(doc.path).toBe(file);
    expect(fs.readFileSync(file)).toEqual(Buffer.from(bytes));
  });

  it("rewrites a same-size corrupt document (hash mismatch)", () => {
    const bytes = new TextEncoder().encode("qty\n2\n3\n");
    const file = path.join(refsDir, `${shaOf(bytes)}.csv`);
    fs.writeFileSync(file, new TextEncoder().encode("qty\n9\n9\n"));
    store(async () => ({ width: 1, height: 1, durationMs: null })).importDocument(bytes, "orders.csv");
    expect(fs.readFileSync(file)).toEqual(Buffer.from(bytes));
  });

  it("repairs a truncated reference so the import succeeds", async () => {
    const bytes = FIX("coffee.jpg");
    const file = path.join(refsDir, `${shaOf(bytes)}.jpg`);
    fs.writeFileSync(file, bytes.subarray(0, 64));
    const probe: MediaProbe = async (p) => {
      if (fs.statSync(p).size !== bytes.length) throw new Error("truncated");
      return { width: 100, height: 100, durationMs: null };
    };
    const ref = await store(probe).importReference(bytes);
    expect(ref.path).toBe(file);
    expect(fs.readFileSync(file)).toEqual(bytes);
  });

  it("deletes a reference that fails probing even when it already existed, so a retry can succeed", async () => {
    const bytes = FIX("coffee.jpg");
    const file = path.join(refsDir, `${shaOf(bytes)}.jpg`);
    fs.writeFileSync(file, bytes);
    await expect(
      store(async () => {
        throw new Error("cannot decode");
      }).importReference(bytes),
    ).rejects.toThrowError();
    expect(fs.existsSync(file)).toBe(false);
    const ref = await store(async () => ({ width: 100, height: 100, durationMs: null })).importReference(bytes);
    expect(fs.readFileSync(ref.path)).toEqual(bytes);
  });
});
