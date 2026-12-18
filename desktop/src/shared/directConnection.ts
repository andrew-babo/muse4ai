// Opt-in direct connection (issue #29): an account may go out without a proxy, but only when the user chose that for
// this account. It is off by default: the entry below does not exist until the user adds it in Settings › Proxy, and
// even then it is never suggested or given to an account by itself. An account with a proxy never goes direct when
// its proxy fails, and an account with no proxy still goes nowhere (R1). Pure TypeScript, shared by main and renderer.

/** The one built-in entry in the proxy list that means "no proxy". */
export const DIRECT_SCHEME = "direct";

/**
 * How the entry is stored. Host and port are the same dead end an account with no proxy is sent to (127.0.0.1:9):
 * a build without this feature that opens the same data (a downgrade) reads it as an ordinary HTTP proxy that never
 * answers, so the account stops instead of going out directly.
 */
export const DIRECT_ENTRY = { label: "DIRECT", scheme: DIRECT_SCHEME, host: "127.0.0.1", port: 9 } as const;

/** Chromium proxy rules for the direct entry. */
export const DIRECT_RULES = "direct://";

export function isDirectProxy(p: { scheme?: string } | null | undefined): boolean {
  return p?.scheme === DIRECT_SCHEME;
}

/**
 * May this account's traffic resolve to DIRECT? Only while the account's own proxy is the direct entry, read live,
 * so switching the account back to a proxy closes the door at once. Every other account, including one whose proxy
 * failed or was removed, is refused.
 */
export function directChosen(account: { proxyId: string | null } | null | undefined, proxyById: (id: string) => { scheme?: string } | null | undefined): boolean {
  return !!account?.proxyId && isDirectProxy(proxyById(account.proxyId));
}
