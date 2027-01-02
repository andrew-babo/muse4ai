import type { Proxy } from "@shared/types";

export interface ProxyExitIpResult {
  ip: string | null;
  country: string | null;
}

export interface ProxyExitIpState {
  status: "idle" | "loading" | "success" | "unavailable";
  result: ProxyExitIpResult | null;
  checkedAt: number | null;
}

const CACHE_TTL_MS = 30 * 60_000;
const EMPTY: ProxyExitIpState = { status: "idle", result: null, checkedAt: null };
const states = new Map<string, { configKey: string; state: ProxyExitIpState; expiresAt: number }>();
const requests = new Map<string, { configKey: string; promise: Promise<void> }>();
const subscribers = new Map<string, Set<() => void>>();

export function proxyExitIpConfigKey(proxy: Proxy): string {
  return JSON.stringify([proxy.scheme, proxy.host, proxy.port, proxy.hasAuth]);
}

export function getProxyExitIpState(proxyId: string, configKey: string): ProxyExitIpState {
  const entry = states.get(proxyId);
  if (!entry || entry.configKey !== configKey) return EMPTY;
  if (entry.state.status === "success" && entry.expiresAt <= Date.now()) return EMPTY;
  return entry.state;
}

function publish(proxyId: string): void {
  for (const subscriber of subscribers.get(proxyId) ?? []) subscriber();
}

export function subscribeProxyExitIp(proxyId: string, subscriber: () => void): () => void {
  const current = subscribers.get(proxyId) ?? new Set<() => void>();
  current.add(subscriber);
  subscribers.set(proxyId, current);
  return () => {
    current.delete(subscriber);
    if (!current.size) subscribers.delete(proxyId);
  };
}

export function invalidateProxyExitIp(proxyId: string): void {
  states.delete(proxyId);
  requests.delete(proxyId);
  publish(proxyId);
}

export function requestProxyExitIp(
  proxy: Proxy,
  load: () => Promise<ProxyExitIpResult | undefined>,
  options: { refresh?: boolean } = {},
): Promise<void> {
  const configKey = proxyExitIpConfigKey(proxy);
  const current = states.get(proxy.id);
  if (!options.refresh && current?.configKey === configKey && current.state.status === "success" && current.expiresAt > Date.now()) {
    return Promise.resolve();
  }
  const existing = requests.get(proxy.id);
  if (existing?.configKey === configKey) return existing.promise;

  const previous = options.refresh && current?.configKey === configKey ? current.state : null;
  const loading = {
    status: "loading",
    result: previous?.result ?? null,
    checkedAt: previous?.checkedAt ?? null,
  } satisfies ProxyExitIpState;
  states.set(proxy.id, { configKey, state: loading, expiresAt: 0 });
  publish(proxy.id);

  let request: Promise<void>;
  request = Promise.resolve()
    .then(load)
    .then((result) => {
      if (requests.get(proxy.id)?.promise !== request) return;
      if (result?.ip) {
        const checkedAt = Date.now();
        states.set(proxy.id, {
          configKey,
          state: { status: "success", result, checkedAt },
          expiresAt: checkedAt + CACHE_TTL_MS,
        });
      } else {
        states.set(proxy.id, {
          configKey,
          state: { status: "unavailable", result: null, checkedAt: null },
          expiresAt: 0,
        });
      }
      publish(proxy.id);
    }, () => {
      if (requests.get(proxy.id)?.promise !== request) return;
      states.set(proxy.id, {
        configKey,
        state: { status: "unavailable", result: null, checkedAt: null },
        expiresAt: 0,
      });
      publish(proxy.id);
    })
    .finally(() => {
      if (requests.get(proxy.id)?.promise === request) requests.delete(proxy.id);
    });
  requests.set(proxy.id, { configKey, promise: request });
  return request;
}
