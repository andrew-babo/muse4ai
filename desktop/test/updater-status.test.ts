import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { setLocale } from "../src/shared/i18n";
import type { UpdateStatus } from "../src/shared/updates";
import type { UiState } from "../src/renderer/lib/store";

const view = vi.hoisted(() => ({ update: {} as UpdateStatus }));
vi.mock("../src/renderer/lib/store", async (importOriginal) => ({
  ...await importOriginal<typeof import("../src/renderer/lib/store")>(),
  useUi: (select: (s: UiState) => unknown) => select({ snap: { update: view.update, settings: { updateCheck: true } } } as UiState),
}));
vi.mock("../src/renderer/lib/platform", () => ({ IS_LINUX: false, IS_MAC: false }));
vi.mock("../src/renderer/components/Overlay", async (importOriginal) => ({
  ...await importOriginal<typeof import("../src/renderer/components/Overlay")>(),
  Confirm: () => null,
}));
import { UpdateCard } from "../src/renderer/screens/SettingsUpdate";

const render = () => renderToStaticMarkup(createElement(UpdateCard));
beforeEach(() => {
  setLocale("en");
  view.update = {
    current: "2.1.1-beta.5", available: true, installable: true, autoCheck: true, checking: false, checkedAt: null, error: null,
    latest: { version: "2.1.1-beta.10", date: "2027-01-01", url: "https://example.test/setup.exe", bytes: 1_200_000, sha256: "0".repeat(64), notes: [], page: "https://example.test/download" },
    download: { state: "downloading", received: 372_000, total: 1_200_000, error: null },
    rollback: { ok: false, version: null, reason: "not_installed" }, justUpdated: null,
  };
});
afterEach(() => setLocale("vi"));

describe("update reconnect feedback", () => {
  it("shows reconnection attempts alongside the preserved progress and cancel action", () => {
    view.update.download.retry = { attempt: 1, max: 2 };
    const html = render();
    expect(html).toContain("Reconnecting…");
    expect(html).toContain("1/2");
    expect(html).toContain('aria-valuenow="31"');
    expect(html).toContain("Cancel");
  });

  it("shows ordinary download progress without claiming an active transfer is reconnecting", () => {
    expect(render()).not.toContain("Reconnecting…");
    expect(render()).toContain('aria-valuenow="31"');
  });

  it("offers another download after recovery is exhausted", () => {
    view.update.download = { state: "error", received: 0, total: 1_200_000, error: "Tải bị gián đoạn — kiểm tra mạng rồi thử lại" };
    const html = render();
    expect(html).toContain("The download was interrupted");
    expect(html).toContain("Download and install");
    expect(html).not.toContain("Reconnecting…");
    expect(html).not.toContain('role="progressbar"');
  });
});
