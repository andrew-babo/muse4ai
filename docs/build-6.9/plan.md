# Build 6.9 — Plan

1. Nâng phiên bản lên 2.1.1-beta.11, thêm `RELEASES[0]` chưa có liên kết tải, dựng lại `CHANGELOG.md`.
2. Chép bộ công cụ phòng thử beta.10 → beta.11, đổi đường dẫn/phiên bản/tác giả.
3. `prepare.py`: chờ GitHub kiểm nguồn → tạo tag → chờ lượt tag → tải bốn tệp nháp → kiểm SHA-256.
4. `upload.py` ba nền tảng → `verify_cdn.py` tải lại toàn bộ từ tên miền thật.
5. `win.py`: state → backup → install → start, đối chiếu kiểm kê trước/sao lưu/sau nâng cấp.
6. `setup_ar.py` chụp tiêu đề bộ cài Ả Rập; `packaged_regression.py` chạy 9 ca trên dữ liệu tạm.
7. `sync_content.py` điền liên kết + SHA thật, publish web, `check_web.py` local rồi live.
8. `publish_release.py` công bố pre-release GitHub; ghi sổ và đồng bộ kho công khai.
