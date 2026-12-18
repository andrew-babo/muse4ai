import { afterEach, describe, expect, it } from "vitest";
import { DIRECT_ENTRY, DIRECT_RULES, directChosen, isDirectProxy } from "../src/shared/directConnection";
import { proxyChoices, suggestProxy } from "../src/shared/proxyShare";
import { ElectronHttpChannel, type ChannelPage } from "../src/main/adapter/muse/httpChannel";
import { makeHarness, seedAccounts, settle, type Harness } from "./helpers";

// Opt-in direct connection (issue #29): off by default, the user's explicit choice per account, never a fallback.

const px = (id: string, latencyMs: number | null, scheme = "http", health = "healthy") => ({ id, label: id, health, latencyMs, scheme });
const acc = (id: string, alias: string, proxyId: string | null, createdAt: number) => ({ id, alias, proxyId, createdAt });

describe("direct connection — pure rules", () => {
  it("only the entry with scheme `direct` is direct; it is stored as the dead end 127.0.0.1:9", () => {
    expect(isDirectProxy({ scheme: "direct" })).toBe(true);
    for (const scheme of ["http", "https", "socks5", undefined]) expect(isDirectProxy({ scheme })).toBe(false);
    expect(isDirectProxy(null)).toBe(false);
    expect(DIRECT_ENTRY).toMatchObject({ scheme: "direct", host: "127.0.0.1", port: 9 });
    expect(DIRECT_RULES).toBe("direct://");
  });

  it("an account goes direct only when its own proxy is the direct entry — never with no proxy or a real one", () => {
    const proxies: Record<string, { scheme: string }> = { D: { scheme: "direct" }, P: { scheme: "http" } };
    const get = (id: string) => proxies[id] ?? null;
    expect(directChosen({ proxyId: "D" }, get)).toBe(true);
    expect(directChosen({ proxyId: "P" }, get)).toBe(false);
    expect(directChosen({ proxyId: null }, get)).toBe(false);
    expect(directChosen({ proxyId: "gone" }, get)).toBe(false);
    expect(directChosen(null, get)).toBe(false);
  });

  it("is never suggested for a new account, even as the only unused healthy choice, and is listed last", () => {
    const proxies = [px("DIRECT", 5, "direct"), px("P01", 90), px("P02", 50)];
    const accounts = [acc("a1", "Mây", "P01", 1), acc("a2", "Gió", "P02", 2)];
    expect(suggestProxy(proxies, accounts)).toBeNull();
    expect(suggestProxy([...proxies, px("P03", 300)], accounts)?.id).toBe("P03");
    expect(proxyChoices(proxies, accounts).map((c) => c.proxy.id)).toEqual(["P02", "P01", "DIRECT"]);
  });
});

describe("direct connection — coordinator", () => {
  let h: Harness;
  afterEach(() => h?.close());

  it("does not exist until the user adds it; adding it twice keeps one entry, tests it, and moves no account", async () => {
    h = makeHarness();
    const [a, b] = await seedAccounts(h, ["Mây", "Gió"]);
    const before = h.repo.listAccounts().map((x) => [x.id, x.proxyId]);
    expect(h.repo.listProxies().some((p) => isDirectProxy(p))).toBe(false);
    const d1 = await h.coord.addDirectProxy();
    const d2 = await h.coord.addDirectProxy();
    expect(d2.id).toBe(d1.id);
    const directs = h.repo.listProxies().filter((p) => isDirectProxy(p));
    expect(directs).toHaveLength(1);
    expect(directs[0]).toMatchObject({ label: "DIRECT", host: "127.0.0.1", port: 9, health: "healthy" });
    expect(h.repo.listAccounts().map((x) => [x.id, x.proxyId])).toEqual(before);
    expect([a, b].every((id) => !directChosen(h.repo.getAccount(id), (pid) => h.repo.getProxy(pid)))).toBe(true);
  });

  it("a new account never lands on it by itself, but may be given it on purpose", async () => {
    h = makeHarness();
    await seedAccounts(h, ["Mây"]);
    const d = await h.coord.addDirectProxy();
    expect(() => h.coord.addAccount({ alias: "Gió", avatar: 0 })).toThrow();
    const chosen = h.coord.addAccount({ alias: "Gió", avatar: 0, proxyId: d.id });
    expect(directChosen(h.repo.getAccount(chosen.id), (pid) => h.repo.getProxy(pid))).toBe(true);
  });

  it("an account switches to it and back only when asked; a failing proxy never sends it there", async () => {
    h = makeHarness();
    const [a] = await seedAccounts(h, ["Mây"]);
    const own = h.repo.getAccount(a)!.proxyId!;
    const d = await h.coord.addDirectProxy();
    h.repo.updateProxy(own, { health: "failed", lastError: "Không kết nối được proxy" });
    expect(h.repo.getAccount(a)!.proxyId).toBe(own);
    h.repo.updateProxy(own, { health: "healthy", lastError: null });
    await h.coord.setAccountProxy(a, d.id);
    expect(h.repo.getAccount(a)!.proxyId).toBe(d.id);
    await settle(h);
    await h.coord.setAccountProxy(a, own);
    expect(h.repo.getAccount(a)!.proxyId).toBe(own);
  });

  it("imported proxies keep their numbering (P01, P02…) whether or not the entry exists", async () => {
    h = makeHarness();
    await h.coord.addDirectProxy();
    h.coord.importProxies("10.0.0.1:9000:u:p");
    expect(h.repo.listProxies().filter((p) => !isDirectProxy(p)).map((p) => p.label)).toEqual(["P01"]);
  });
});

describe("direct connection — the HTTP channel's proxy guard", () => {
  const page = (proxy: string): ChannelPage => ({
    eval: async <T,>(code: string) => {
      if (code.startsWith("typeof window.__msg")) return true as T;
      if (code === "location.origin") return "https://muse.ai" as T;
      if (code.includes("__msg.connect(")) return { ok: true, vmState: null } as T;
      if (code.includes("__msg.probe(")) return { ok: true, status: 200, step: null, message: "" } as T;
      return undefined as T;
    },
    resolveProxy: async () => proxy,
    memoryBytes: () => null,
    destroy: () => undefined,
  });

  it("a DIRECT route is refused unless this account chose the direct entry", async () => {
    let chosen = false;
    const ch = new ElectronHttpChannel({ openPage: async () => page("DIRECT"), script: () => "", directAllowed: () => chosen });
    await expect(ch.connect()).rejects.toMatchObject({ reason: "proxy" });
    expect(await ch.probe()).toMatchObject({ ok: false, reason: "proxy" });
    chosen = true;
    await expect(ch.connect()).resolves.toBeUndefined();
    expect(await ch.probe()).toMatchObject({ ok: true });
    const noOptIn = new ElectronHttpChannel({ openPage: async () => page("DIRECT"), script: () => "" });
    await expect(noOptIn.connect()).rejects.toMatchObject({ reason: "proxy" });
  });
});
