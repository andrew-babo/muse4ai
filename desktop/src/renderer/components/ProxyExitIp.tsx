import { Globe } from "lucide-react";
import { useCallback, useSyncExternalStore } from "react";
import { formatDateTime, formatTime } from "@shared/format";
import { t } from "@shared/i18n";
import type { Proxy } from "@shared/types";
import { Button, Spinner } from "./ui";
import { call } from "../lib/api";
import { getProxyExitIpState, proxyExitIpConfigKey, requestProxyExitIp, subscribeProxyExitIp } from "../lib/proxyExitIp";

export function ProxyExitIp({ proxy, compact = false }: { proxy: Proxy; compact?: boolean }) {
  const configKey = proxyExitIpConfigKey(proxy);
  const subscribe = useCallback((listener: () => void) => subscribeProxyExitIp(proxy.id, listener), [proxy.id]);
  const getSnapshot = useCallback(() => getProxyExitIpState(proxy.id, configKey), [proxy.id, configKey]);
  const state = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  const visible = proxy.health === "healthy" ? state : { status: "idle" as const, result: null, checkedAt: null };
  const disabled = proxy.health !== "healthy" || visible.status === "loading";
  const label = visible.status === "loading"
    ? t("Đang cập nhật…")
    : visible.status === "success"
      ? t("Cập nhật IP")
      : visible.status === "unavailable"
        ? t("Thử lại IP")
        : t("Xem IP ra");

  return (
    <div className={compact ? "min-w-0" : "flex min-w-0 flex-col gap-1"}>
      <Button
        size="sm"
        variant="quiet"
        className="h-7 px-2 text-xs"
        icon={visible.status === "loading" ? <Spinner /> : <Globe className="size-4" />}
        disabled={disabled}
        title={label}
        onClick={() => {
          void requestProxyExitIp(
            proxy,
            () => call("account.exitIp", { proxyId: proxy.id, refresh: visible.status === "success" }, { quiet: true }),
            { refresh: visible.status === "success" },
          );
        }}
      >
        {label}
      </Button>
      <div className="flex min-w-0 items-center gap-1.5" aria-live="polite">
        <span className="min-w-0 break-all font-mono text-xs text-ink">
          {visible.status === "loading" && !visible.result
            ? t("Đang truy vấn…")
            : (visible.status === "success" || visible.status === "loading") && visible.result?.ip
              ? `${visible.result.ip}${visible.result.country ? ` · ${visible.result.country}` : ""}`
              : "—"}
        </span>
      {visible.checkedAt !== null && (visible.status === "success" || visible.status === "loading") && (
        <span
          className="shrink-0 text-[10px] leading-4 text-ink-3"
          title={t("Cập nhật lúc {time}", { time: formatDateTime(visible.checkedAt) })}
        >
          {formatTime(visible.checkedAt)}
        </span>
      )}
      </div>
    </div>
  );
}
