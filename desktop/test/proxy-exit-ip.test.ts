import { afterEach, describe, expect, it, vi } from "vitest";
import type { Proxy } from "../src/shared/types";
import { COMMANDS } from "../src/shared/ipc";
import {
  getProxyExitIpState,
  invalidateProxyExitIp,
  proxyExitIpConfigKey,
  requestProxyExitIp,
  subscribeProxyExitIp,
} from "../src/renderer/lib/proxyExitIp";

const proxy = {
  id: "proxy-test",
  scheme: "http",
  host: "127.0.0.1",
  port: 7890,
  hasAuth: false,
  health: "healthy",
} as Proxy;

afterEach(() => {
  invalidateProxyExitIp(proxy.id);
  vi.useRealTimers();
});

describe("shared on-demand proxy exit IP state", () => {
  it("keeps both account and proxy-pool requests on the existing exit-IP IPC", () => {
    expect(COMMANDS["account.exitIp"].safeParse({ id: "account-test" }).success).toBe(true);
    expect(COMMANDS["account.exitIp"].safeParse({ proxyId: proxy.id }).success).toBe(true);
    expect(COMMANDS["account.exitIp"].safeParse({ proxyId: proxy.id, refresh: true }).success).toBe(true);
    expect(COMMANDS["account.exitIp"].safeParse({}).success).toBe(false);
  });

  it("starts empty and shares one pending query and its result across views", async () => {
    let finish!: (result: { ip: string; country: string }) => void;
    const load = vi.fn(() => new Promise<{ ip: string; country: string }>((resolve) => { finish = resolve; }));
    let notifications = 0;
    const unsubscribe = subscribeProxyExitIp(proxy.id, () => notifications++);

    expect(getProxyExitIpState(proxy.id, proxyExitIpConfigKey(proxy)).status).toBe("idle");
    const accountView = requestProxyExitIp(proxy, load);
    const proxyPoolView = requestProxyExitIp(proxy, load);
    await Promise.resolve();

    expect(load).toHaveBeenCalledOnce();
    expect(getProxyExitIpState(proxy.id, proxyExitIpConfigKey(proxy)).status).toBe("loading");
    finish({ ip: "203.0.113.4", country: "US" });
    await Promise.all([accountView, proxyPoolView]);

    expect(getProxyExitIpState(proxy.id, proxyExitIpConfigKey(proxy))).toMatchObject({
      status: "success",
      result: { ip: "203.0.113.4", country: "US" },
      checkedAt: expect.any(Number),
    });
    expect(notifications).toBeGreaterThanOrEqual(2);
    unsubscribe();
  });

  it("leaves failures retryable instead of caching them", async () => {
    const load = vi.fn()
      .mockRejectedValueOnce(new Error("unavailable"))
      .mockResolvedValueOnce({ ip: "203.0.113.5", country: "CA" });

    await requestProxyExitIp(proxy, load);
    expect(getProxyExitIpState(proxy.id, proxyExitIpConfigKey(proxy)).status).toBe("unavailable");
    await requestProxyExitIp(proxy, load);

    expect(load).toHaveBeenCalledTimes(2);
    expect(getProxyExitIpState(proxy.id, proxyExitIpConfigKey(proxy))).toMatchObject({
      status: "success",
      result: { ip: "203.0.113.5", country: "CA" },
    });
  });

  it("forces a refresh while keeping the previous exit IP visible until the new result arrives", async () => {
    let finish!: (result: { ip: string; country: string }) => void;
    const load = vi.fn()
      .mockResolvedValueOnce({ ip: "203.0.113.4", country: "US" })
      .mockImplementationOnce(() => new Promise<{ ip: string; country: string }>((resolve) => { finish = resolve; }));
    await requestProxyExitIp(proxy, load);
    const before = getProxyExitIpState(proxy.id, proxyExitIpConfigKey(proxy));

    const refresh = requestProxyExitIp(proxy, load, { refresh: true });
    await Promise.resolve();
    expect(load).toHaveBeenCalledTimes(2);
    expect(getProxyExitIpState(proxy.id, proxyExitIpConfigKey(proxy))).toMatchObject({
      status: "loading",
      result: { ip: "203.0.113.4", country: "US" },
      checkedAt: before.checkedAt,
    });

    finish({ ip: "203.0.113.5", country: "CA" });
    await refresh;
    expect(getProxyExitIpState(proxy.id, proxyExitIpConfigKey(proxy))).toMatchObject({
      status: "success",
      result: { ip: "203.0.113.5", country: "CA" },
    });
  });

  it("does not expose a previous query after a proxy configuration change", async () => {
    await requestProxyExitIp(proxy, async () => ({ ip: "203.0.113.4", country: "US" }));
    const changedProxy = { ...proxy, host: "127.0.0.2" };

    expect(getProxyExitIpState(changedProxy.id, proxyExitIpConfigKey(changedProxy)).status).toBe("idle");
    invalidateProxyExitIp(proxy.id);
    expect(getProxyExitIpState(proxy.id, proxyExitIpConfigKey(proxy)).status).toBe("idle");
  });
});
