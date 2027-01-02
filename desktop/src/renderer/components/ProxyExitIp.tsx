import { Globe } from "lucide-react";
import { useCallback, useSyncExternalStore } from "react";
import { formatDateTime } from "@shared/format";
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
    ? t("Đang truy vấn…")
    : visible.status === "success"
      ? t("Xem lại IP ra")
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
        onClick={() => {
          void requestProxyExitIp(proxy, () => call("account.exitIp", { proxyId: proxy.id }, { quiet: true }));
        }}
      >
        {label}
      </Button>
      <div className="break-all font-mono text-xs text-ink" aria-live="polite">
        {visible.status === "loading"
          ? t("Đang truy vấn…")
          : visible.status === "success" && visible.result?.ip
            ? `${visible.result.ip}${visible.result.country ? ` · ${visible.result.country}` : ""}`
            : visible.status === "unavailable"
              ? t("Tạm thời không khả dụng")
              : "—"}
      </div>
      {visible.status === "success" && visible.checkedAt !== null && (
        <div className="text-xs text-ink-3">{t("Cập nhật lúc {time}", { time: formatDateTime(visible.checkedAt) })}</div>
      )}
    </div>
  );
}
