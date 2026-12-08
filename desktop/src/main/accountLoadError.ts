import { getLocale, t } from "../shared/i18n";
import { redact } from "../shared/redact";
import type { Site } from "../shared/types";
import { MUSE } from "./adapter/muse/selectors";
import { VIBES } from "./adapter/vibes/protocol";

const SITE_NAME: Record<Site, string> = { muse: "Muse", vibes: "Vibes" };

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/** AC-HP-01/02 — a failed navigation must never leave an unexplained white account window. */
export function accountLoadErrorPage(site: Site, message: string): string {
  const name = SITE_NAME[site];
  const home = site === "vibes" ? VIBES.home : MUSE.home;
  const html = `<!doctype html><html lang="${getLocale()}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t("Không mở được {site}", { site: name }))}</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;box-sizing:border-box;padding:32px;background:#f7f4ee;color:#292722;font:16px/1.6 system-ui,sans-serif}main{max-width:560px}h1{font-size:28px;line-height:1.25;margin:0 0 16px}p{margin:12px 0}.error{padding:12px 16px;border-radius:12px;background:#ece8df;overflow-wrap:anywhere}a{display:inline-block;margin-top:12px;padding:10px 18px;border-radius:999px;background:#292722;color:#fff;text-decoration:none;font-weight:600}.hint{color:#625e55;font-size:14px}</style></head><body><main><h1>${escapeHtml(t("Không mở được {site}", { site: name }))}</h1><p>${escapeHtml(t("Trang đăng nhập chưa tải được."))}</p><p class="error">${escapeHtml(redact(message))}</p><p>${escapeHtml(t("Kiểm tra hoặc đổi proxy trong Muse4AI, rồi bấm Đăng nhập lại. App không tự bỏ proxy để đi mạng trực tiếp."))}</p><a href="${escapeHtml(home)}">${escapeHtml(t("Thử mở lại {site}", { site: name }))}</a><p class="hint">${escapeHtml(t("Nếu trang vẫn lỗi, quay lại Muse4AI để kiểm tra kho proxy."))}</p></main></body></html>`;
  return `data:text/html;charset=utf-8,${encodeURIComponent(html)}`;
}
