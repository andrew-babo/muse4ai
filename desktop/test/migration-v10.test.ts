import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { expect, it } from "vitest";
import { openDatabase, readSchemaVersion } from "../src/main/db";
import { sqlite } from "./helpers";

it("clears previously stored request-duration values before showing proxy connection latency", () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "muse-v10-"));
  const file = path.join(directory, "store.sqlite");
  const backups = path.join(directory, "backups");
  const v9 = openDatabase(sqlite, file, backups, { targetVersion: 9 });
  v9.db.prepare(
    "INSERT INTO proxies(id,label,scheme,host,port,health,exit_ip_masked,country,latency_ms,created_at,rev) VALUES(?,?,?,?,?,?,?,?,?,?,?)",
  ).run("proxy", "P01", "http", "127.0.0.1", 7890, "healthy", "203.0.•••.•4", "US", 850, 1, 1);
  v9.db.close();

  const current = openDatabase(sqlite, file, backups);
  expect(current.migratedFrom).toBe(9);
  expect(readSchemaVersion(current.db)).toBe(10);
  expect(current.db.prepare("SELECT latency_ms AS latencyMs, exit_ip_masked AS exitIp, country FROM proxies WHERE id='proxy'").get()).toEqual({
    latencyMs: null,
    exitIp: null,
    country: null,
  });
  current.db.close();
  fs.rmSync(directory, { recursive: true, force: true });
});
