# Build 6.9 — 2.1.1-beta.11: đưa bản đã nhận PR cộng đồng lên web làm bản tải về

Nguồn: `main` sau khi nhận PR #59, #61, #62, #64, #66, #67, #68 (Build 6.8).
Website đang công bố 2.1.1-beta.10, dựng từ mã trước đợt nhận PR.

## Quy tắc
- R69.1 Một phiên bản duy nhất: `desktop/package.json`, `desktop/cli/muse4ai.mjs`, `RELEASES[0]` và `CHANGELOG.md` phải cùng một số.
- R69.2 Ghi chú phát hành đủ 5 ngôn ngữ (en, vi, zh, ja, ar) và ghi công đúng tác giả PR.
- R69.3 Chỉ công bố khi bộ cài đã được dựng từ chính nguồn đã kiểm, tải về kiểm lại SHA-256, và máy Windows thật nâng cấp không mất dữ liệu.
- R69.4 Website, `latest.json`, CDN và bản phát hành GitHub phải cùng trỏ một bản.

## AC
- AC-R69-01 Phiên bản 2.1.1-beta.11 đồng bộ ở bốn nơi (package.json, CLI, RELEASES, CHANGELOG).
- AC-R69-02 Ghi chú 5 ngôn ngữ ghi công xcdr-123 (#59, #61), bigxinyuan222 (#62), 20241714221 (#64), dependabot (#66–#68).
- AC-R69-03 Nguồn `main` đạt Windows/Linux/macOS + Audit; tag `v2.1.1-beta.11`; lượt tag đạt; bốn tệp nháp khớp SHA-256.
- AC-R69-04 Máy Windows thật: sao lưu khớp kiểm kê, nâng cấp beta.10 → beta.11 giữ nguyên nhân viên/tài khoản/kho bí mật/schema, health OK, tiêu đề Ả Rập đúng.
- AC-R69-05 Hồi quy trên bản đóng gói Windows 9/9 ca, bundle SHA khớp ZIP đã kiểm.
- AC-R69-06 Website 5 ngôn ngữ × 2 cỡ, `latest.json`, CDN 3 nền tảng và GitHub pre-release khớp nhau.
