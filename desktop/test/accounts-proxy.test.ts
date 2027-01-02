import { afterEach, describe, expect, it, vi } from "vitest";
import { AccountManager, type AccountHost } from "../src/main/accounts";
import type { Proxy } from "../src/shared/types";

const mockState = vi.hoisted(() => ({
  fixtures: [] as Array<{ statusCode: number; body: string; headers?: Record<string, string[]>; hold?: boolean } | { error: string; hold?: boolean }>,
  requests: [] as Array<{ url: string; abort: ReturnType<typeof vi.fn> }>,
  pendingResponses: [] as Array<() => void>,
  partitions: [] as string[],
  proxyConfigs: [] as Array<Record<string, unknown>>,
  sessions: new Map<string, unknown>(),
  connections: [] as Array<{ event: "connect" | "error" | "never"; delayMs: number }>,
  openedConnections: [] as Array<{ host: string; port: number; destroy: ReturnType<typeof vi.fn> }>,
}));

vi.mock("electron", () => {
  const makeTestSession = () => ({
    setProxy: vi.fn(async (config: Record<string, unknown>) => {
      mockState.proxyConfigs.push(config);
    }),
    clearStorageData: vi.fn(async () => undefined),
    closeAllConnections: vi.fn(async () => undefined),
    setUserAgent: vi.fn(),
    setPermissionRequestHandler: vi.fn(),
    setPermissionCheckHandler: vi.fn(),
    on: vi.fn(),
    webRequest: { onBeforeRequest: vi.fn() },
  });

  return {
    app: { on: vi.fn() },
    net: {
      request: vi.fn((options: { url: string }) => {
        const fixture = mockState.fixtures.shift() ?? { statusCode: 200, body: "{}" };
        const listeners = new Map<string, Array<(...args: unknown[]) => void>>();
        const emit = (event: string, ...args: unknown[]) => {
          for (const listener of listeners.get(event) ?? []) listener(...args);
        };
        const abort = vi.fn();
        const request = {
          abort,
          on: (event: string, listener: (...args: unknown[]) => void) => {
            const current = listeners.get(event) ?? [];
            current.push(listener);
            listeners.set(event, current);
            return request;
          },
          end: () => {
            const respond = () => queueMicrotask(() => {
              if ("error" in fixture) {
                emit("error", new Error(fixture.error));
                return;
              }
              const responseListeners = new Map<string, Array<(...args: unknown[]) => void>>();
              const response = {
                statusCode: fixture.statusCode,
                headers: fixture.headers ?? {},
                on: (event: string, listener: (...args: unknown[]) => void) => {
                  const current = responseListeners.get(event) ?? [];
                  current.push(listener);
                  responseListeners.set(event, current);
                  return response;
                },
              };
              emit("response", response);
              for (const listener of responseListeners.get("data") ?? []) listener(Buffer.from(fixture.body));
              for (const listener of responseListeners.get("end") ?? []) listener();
            });
            if (fixture.hold) mockState.pendingResponses.push(respond);
            else respond();
            return request;
          },
        };
        mockState.requests.push({ url: options.url, abort });
        return request;
      }),
    },
    session: {
      fromPartition: vi.fn((partition: string) => {
        mockState.partitions.push(partition);
        let testSession = mockState.sessions.get(partition) as ReturnType<typeof makeTestSession> | undefined;
        if (!testSession) {
          testSession = makeTestSession();
          mockState.sessions.set(partition, testSession);
        }
        return testSession;
      }),
    },
  };
});

vi.mock("node:net", async (importOriginal) => {
  const actual = await importOriginal<typeof import("node:net")>();
  return {
    ...actual,
    createConnection: vi.fn((options: { host: string; port: number }) => {
      const fixture = mockState.connections.shift() ?? { event: "connect" as const, delayMs: 0 };
      const listeners = new Map<string, Array<(...args: unknown[]) => void>>();
      const socket = {
        once: (event: string, listener: (...args: unknown[]) => void) => {
          const current = listeners.get(event) ?? [];
          current.push(listener);
          listeners.set(event, current);
          return socket;
        },
        destroy: vi.fn(),
      };
      mockState.openedConnections.push({ ...options, destroy: socket.destroy });
      if (fixture.event !== "never") {
        setTimeout(() => {
          for (const listener of listeners.get(fixture.event) ?? []) {
            listener(fixture.event === "error" ? new Error("ECONNREFUSED") : undefined);
          }
        }, fixture.delayMs);
      }
      return socket;
    }),
  };
});

const proxy = { id: "proxy-test", scheme: "http", host: "127.0.0.1", port: 7890 } as Proxy;
let manager: AccountManager | undefined;
const originalChromeVersion = process.versions.chrome;

function accountManager(configuredProxy: () => Proxy = () => proxy): AccountManager {
  if (!process.versions.chrome) Object.defineProperty(process.versions, "chrome", { configurable: true, value: "123.0.0.0" });
  const host = {
    proxyFor: configuredProxy,
    getProxy: configuredProxy,
    creds: () => ({ username: null, password: null }),
    alias: () => "probe",
    onPreviewFrame: () => undefined,
  } as AccountHost;
  manager = new AccountManager(host);
  return manager;
}

afterEach(() => {
  manager?.closeAll();
  manager = undefined;
  mockState.fixtures.length = 0;
  mockState.requests.length = 0;
  mockState.pendingResponses.length = 0;
  mockState.partitions.length = 0;
  mockState.proxyConfigs.length = 0;
  mockState.connections.length = 0;
  mockState.openedConnections.length = 0;
  mockState.sessions.clear();
  if (originalChromeVersion) Object.defineProperty(process.versions, "chrome", { configurable: true, value: originalChromeVersion });
  else Reflect.deleteProperty(process.versions, "chrome");
  vi.useRealTimers();
});

describe("account proxy connectivity test", () => {
  it("checks proxy health through Muse without requesting an exit-IP provider", async () => {
    mockState.fixtures.push({ statusCode: 200, body: "" });

    const result = await accountManager().testProxy(proxy);

    expect(result).toEqual({ ok: true, latencyMs: expect.any(Number) });
    expect(result.ip).toBeUndefined();
    expect(mockState.requests.map(({ url }) => url)).toEqual(["https://muse.ai/"]);
    expect(mockState.partitions[0]).toMatch(/^proxytest-proxy-test-/);
    expect(mockState.proxyConfigs[0]).toMatchObject({
      mode: "fixed_servers",
      proxyRules: "127.0.0.1:7890",
      proxyBypassRules: "<-loopback>",
    });
    expect(mockState.openedConnections).toMatchObject([{ host: "127.0.0.1", port: 7890 }]);
    expect(mockState.openedConnections[0]?.destroy).toHaveBeenCalledOnce();
  });

  it("measures only the TCP handshake time to the configured proxy", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] });
    mockState.connections.push({ event: "connect", delayMs: 125 });
    mockState.fixtures.push({ statusCode: 200, body: "" });

    const result = accountManager().testProxy(proxy);
    await vi.waitFor(() => expect(mockState.openedConnections).toHaveLength(1));
    await vi.advanceTimersByTimeAsync(125);

    await expect(result).resolves.toMatchObject({ ok: true, latencyMs: 125 });
    expect(mockState.requests.map(({ url }) => url)).toEqual(["https://muse.ai/"]);
    expect(mockState.openedConnections).toMatchObject([{ host: "127.0.0.1", port: 7890 }]);
  });

  it("keeps Muse health independent when the proxy TCP connection is refused", async () => {
    mockState.connections.push({ event: "error", delayMs: 0 });
    mockState.fixtures.push({ statusCode: 200, body: "" });

    await expect(accountManager().testProxy(proxy)).resolves.toEqual({ ok: true, latencyMs: undefined });
    expect(mockState.requests.map(({ url }) => url)).toEqual(["https://muse.ai/"]);
  });

  it("leaves proxy connection latency unavailable after its TCP timeout", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] });
    mockState.connections.push({ event: "never", delayMs: 0 });
    mockState.fixtures.push({ statusCode: 200, body: "" });

    const result = accountManager().testProxy(proxy);
    await vi.waitFor(() => expect(mockState.openedConnections).toHaveLength(1));
    await vi.advanceTimersByTimeAsync(3_000);

    await expect(result).resolves.toEqual({ ok: true, latencyMs: undefined });
    expect(mockState.openedConnections[0]?.destroy).toHaveBeenCalledOnce();
    expect(mockState.requests.map(({ url }) => url)).toEqual(["https://muse.ai/"]);
  });

  it("keeps Muse HTTP failures distinct and does not request an exit-IP provider", async () => {
    mockState.fixtures.push({ statusCode: 503, body: "Muse unavailable" });

    await expect(accountManager().testProxy(proxy)).resolves.toEqual({
      ok: false,
      error: "Muse trả lỗi HTTP 503",
    });
    expect(mockState.requests.map(({ url }) => url)).toEqual(["https://muse.ai/"]);
  });

  it("treats a Muse 403 response as a failed proxy health check", async () => {
    mockState.fixtures.push({ statusCode: 403, body: "Forbidden" });

    await expect(accountManager().testProxy(proxy)).resolves.toEqual({
      ok: false,
      error: "Muse trả lỗi HTTP 403",
    });
    expect(mockState.requests.map(({ url }) => url)).toEqual(["https://muse.ai/"]);
  });

  it("reports proxy authentication failures returned by Muse", async () => {
    mockState.fixtures.push({ statusCode: 407, body: "proxy authentication required" });

    await expect(accountManager().testProxy(proxy)).resolves.toEqual({
      ok: false,
      error: "Proxy từ chối tên/mật khẩu",
    });
    expect(mockState.requests.map(({ url }) => url)).toEqual(["https://muse.ai/"]);
  });

  it("uses the cached exit IP on a second lookup and refreshes it after 30 minutes", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    mockState.fixtures.push(
      { statusCode: 200, body: "ip=203.0.113.4\nloc=US\n" },
      { statusCode: 200, body: "ip=203.0.113.5\nloc=CA\n" },
    );

    const current = accountManager();
    await expect(current.adapter("account-test").exitIp()).resolves.toEqual({ ip: "203.0.113.4", country: "US" });
    await expect(current.adapter("account-test").exitIp()).resolves.toEqual({ ip: "203.0.113.4", country: "US" });
    vi.setSystemTime(Date.now() + 30 * 60_000 + 1);
    await expect(current.adapter("account-test").exitIp()).resolves.toEqual({ ip: "203.0.113.5", country: "CA" });

    expect(mockState.requests.filter(({ url }) => url === "https://www.cloudflare.com/cdn-cgi/trace")).toHaveLength(2);
  });

  it("forces a new provider lookup when the user explicitly refreshes a cached exit IP", async () => {
    mockState.fixtures.push(
      { statusCode: 200, body: "ip=203.0.113.4\nloc=US\n" },
      { statusCode: 200, body: "ip=203.0.113.5\nloc=CA\n" },
    );

    const current = accountManager();
    await expect(current.exitIpForProxy(proxy.id)).resolves.toEqual({ ip: "203.0.113.4", country: "US" });
    await expect(current.exitIpForProxy(proxy.id, true)).resolves.toEqual({ ip: "203.0.113.5", country: "CA" });

    expect(mockState.requests.filter(({ url }) => url === "https://www.cloudflare.com/cdn-cgi/trace")).toHaveLength(2);
  });

  it("does not cache a failed two-provider lookup and lets the user retry", async () => {
    mockState.fixtures.push(
      { statusCode: 429, body: '{"error":"rate limit"}' },
      { statusCode: 429, body: '{"error":"rate limit"}' },
      { statusCode: 200, body: "ip=203.0.113.4\nloc=US\n" },
    );

    const current = accountManager();
    await expect(current.adapter("account-test").exitIp()).resolves.toEqual({ ip: null, country: null });
    await expect(current.adapter("account-test").exitIp()).resolves.toEqual({ ip: "203.0.113.4", country: "US" });

    expect(mockState.requests.filter(({ url }) => url === "https://www.cloudflare.com/cdn-cgi/trace")).toHaveLength(2);
  });

  it("queries an unassigned proxy through its configured route without requesting Muse", async () => {
    mockState.fixtures.push({ statusCode: 200, body: "ip=203.0.113.9\nloc=DE\n" });

    await expect(accountManager().exitIpForProxy(proxy.id)).resolves.toEqual({ ip: "203.0.113.9", country: "DE" });

    expect(mockState.partitions[0]).toMatch(/^proxyexit-proxy-test-/);
    expect(mockState.proxyConfigs[0]).toMatchObject({ proxyRules: "127.0.0.1:7890" });
    expect(mockState.requests.map(({ url }) => url)).toEqual(["https://www.cloudflare.com/cdn-cgi/trace"]);
  });

  it("clears the proxy exit IP cache when its configured address changes", async () => {
    let configuredProxy = proxy;
    const current = accountManager(() => configuredProxy);
    mockState.fixtures.push(
      { statusCode: 200, body: "ip=203.0.113.4\nloc=US\n" },
      { statusCode: 200, body: "ip=203.0.113.5\nloc=CA\n" },
    );

    await expect(current.exitIpForProxy(proxy.id)).resolves.toEqual({ ip: "203.0.113.4", country: "US" });
    configuredProxy = { ...proxy, host: "127.0.0.2" };
    await expect(current.exitIpForProxy(proxy.id)).resolves.toEqual({ ip: "203.0.113.5", country: "CA" });

    expect(mockState.requests.filter(({ url }) => url === "https://www.cloudflare.com/cdn-cgi/trace")).toHaveLength(2);
    expect(mockState.proxyConfigs.map(({ proxyRules }) => proxyRules)).toEqual(["127.0.0.1:7890", "127.0.0.2:7890"]);
  });

  it("respects the ip-api retry window after its rate limit is exhausted", async () => {
    mockState.fixtures.push(
      { statusCode: 503, body: "unavailable" },
      { statusCode: 429, body: "rate limit", headers: { "x-rl": ["0"], "x-ttl": ["60"] } },
      { statusCode: 200, body: "ip=203.0.113.4\nloc=US\n" },
    );
    const current = accountManager();

    await expect(current.adapter("account-test").exitIp()).resolves.toEqual({ ip: null, country: null });
    await expect(current.adapter("account-test").exitIp()).resolves.toEqual({ ip: "203.0.113.4", country: "US" });

    expect(mockState.requests.filter(({ url }) => url === "http://ip-api.com/json/?fields=status,query,countryCode")).toHaveLength(1);
  });

  it("keeps the exit IP unavailable when both providers return 429", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] });
    mockState.fixtures.push(
      { statusCode: 429, body: '{"error":"rate limit"}' },
      { statusCode: 429, body: '{"error":"rate limit"}' },
    );

    const current = accountManager();
    await expect(current.adapter("account-test").exitIp()).resolves.toEqual({ ip: null, country: null });
    expect(mockState.requests.map(({ url }) => url)).toEqual([
      "https://www.cloudflare.com/cdn-cgi/trace",
      "http://ip-api.com/json/?fields=status,query,countryCode",
    ]);
  });

  it("coalesces one exit IP request for two accounts sharing the same proxy", async () => {
    mockState.fixtures.push(
      { statusCode: 200, body: "ip=203.0.113.4\nloc=US\n", hold: true },
    );

    const current = accountManager();
    const lookups = [
      current.adapter("account-one").exitIp(),
      current.adapter("account-two").exitIp(),
    ];
    await vi.waitFor(() => {
      expect(mockState.requests.filter(({ url }) => url === "https://www.cloudflare.com/cdn-cgi/trace")).toHaveLength(1);
    });
    expect(mockState.partitions).toContain("persist:acc-account-one");
    expect(mockState.partitions).toContain("persist:acc-account-two");
    expect(mockState.proxyConfigs.filter(({ proxyRules }) => proxyRules === "127.0.0.1:7890")).toHaveLength(2);
    expect(mockState.pendingResponses).toHaveLength(1);
    for (const respond of mockState.pendingResponses.splice(0)) respond();

    await expect(Promise.all(lookups)).resolves.toEqual([
      { ip: "203.0.113.4", country: "US" },
      { ip: "203.0.113.4", country: "US" },
    ]);
    expect(mockState.requests.filter(({ url }) => url === "https://www.cloudflare.com/cdn-cgi/trace")).toHaveLength(1);
  });

  it("reports connection errors from the Muse request", async () => {
    mockState.fixtures.push({ error: "net::ERR_PROXY_CONNECTION_FAILED" });

    await expect(accountManager().testProxy(proxy)).resolves.toMatchObject({
      ok: false,
      error: "net::ERR_PROXY_CONNECTION_FAILED",
    });
    expect(mockState.requests.map(({ url }) => url)).toEqual(["https://muse.ai/"]);
  });

  it("treats unavailable exit-IP providers as missing metadata without requesting Muse", async () => {
    mockState.fixtures.push(
      { statusCode: 429, body: '{"error":"rate limit"}' },
      { statusCode: 429, body: '{"error":"rate limit"}' },
    );

    const current = accountManager();
    await expect(current.adapter("account-test").exitIp()).resolves.toEqual({ ip: null, country: null });
    expect(mockState.requests.map(({ url }) => url)).toEqual([
      "https://www.cloudflare.com/cdn-cgi/trace",
      "http://ip-api.com/json/?fields=status,query,countryCode",
    ]);
  });

  for (const statusCode of [400, 401, 404, 429]) {
    it(`AC-PX63-01: Muse HTTP ${statusCode} is not a healthy proxy`, async () => {
      mockState.fixtures.push({ statusCode, body: "unavailable" }, { statusCode, body: "unavailable" });
      const current = accountManager();
      await expect(current.testProxy(proxy)).resolves.toMatchObject({ ok: false });
      expect(mockState.requests.map(({ url }) => url)).toEqual(["https://muse.ai/"]);
    });
  }

  for (const ip of ["not-an-ip", "203.0.113.999", "https://example.invalid/payload"]) {
    it(`AC-PX63-02: does not cache invalid IP metadata (${ip})`, async () => {
      mockState.fixtures.push(
        { statusCode: 200, body: `ip=${ip}\nloc=US\n` },
        { statusCode: 200, body: `{"status":"success","query":"${ip}","countryCode":"US"}` },
        { statusCode: 200, body: "ip=203.0.113.4\nloc=US\n" },
      );
      const current = accountManager();
      await expect(current.adapter("account-test").exitIp()).resolves.toEqual({ ip: null, country: null });
      await expect(current.adapter("account-test").exitIp()).resolves.toEqual({ ip: "203.0.113.4", country: "US" });
      expect(mockState.requests.map(({ url }) => url)).toEqual([
        "https://www.cloudflare.com/cdn-cgi/trace",
        "http://ip-api.com/json/?fields=status,query,countryCode",
        "https://www.cloudflare.com/cdn-cgi/trace",
      ]);
    });
  }

  it("AC-PX63-02: accepts IPv6 but not free text as a country code", async () => {
    mockState.fixtures.push(
      { statusCode: 200, body: "ip=2001:db8::1\nloc=advertisement\n" },
      { statusCode: 200, body: '{"status":"success","query":"2001:db8::1","countryCode":"US"}' },
    );
    await expect(accountManager().adapter("account-test").exitIp()).resolves.toEqual({ ip: "2001:db8::1", country: "US" });
  });

  it("AC-PX63-02: falls back after an oversized Cloudflare response", async () => {
    mockState.fixtures.push(
      { statusCode: 200, body: `ip=203.0.113.4\nloc=US\npadding=${"x".repeat(64 * 1024)}` },
      { statusCode: 200, body: '{"status":"success","query":"203.0.113.4","countryCode":"US"}' },
    );
    await expect(accountManager().adapter("account-test").exitIp()).resolves.toEqual({ ip: "203.0.113.4", country: "US" });
    expect(mockState.requests.find(({ url }) => url === "https://www.cloudflare.com/cdn-cgi/trace")?.abort).toHaveBeenCalledOnce();
  });

  it("AC-PX63-02: a late response after timeout does not replace the next lookup", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] });
    mockState.fixtures.push(
      { statusCode: 200, body: "ip=203.0.113.4\nloc=US\n", hold: true },
      { statusCode: 429, body: '{"error":"rate limit"}' },
      { statusCode: 200, body: "ip=203.0.113.5\nloc=CA\n" },
    );
    const current = accountManager();
    const first = current.adapter("account-test").exitIp();
    await vi.waitFor(() => expect(mockState.pendingResponses).toHaveLength(1));
    await vi.advanceTimersByTimeAsync(3_000);
    await expect(first).resolves.toEqual({ ip: null, country: null });
    await expect(current.adapter("account-test").exitIp()).resolves.toEqual({ ip: "203.0.113.5", country: "CA" });
    for (const respond of mockState.pendingResponses.splice(0)) respond();
    await expect(current.adapter("account-test").exitIp()).resolves.toEqual({ ip: "203.0.113.5", country: "CA" });
    expect(mockState.requests.filter(({ url }) => url === "https://www.cloudflare.com/cdn-cgi/trace")).toHaveLength(2);
  });
});
