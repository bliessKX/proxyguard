# ProxyGuard — Bảo vệ mạng theo chương trình khi kết nối đầu ra bất thường

> [!NOTE]
> Community translation. The [Simplified Chinese README](../README.md) is the source of truth.
> 社区翻译，以简体中文原文为准。

ProxyGuard là dịch vụ nền trên Windows. Cứ 5 giây, công cụ kiểm tra quốc gia của IP công cộng. Nếu quốc gia không nằm trong danh sách cho phép (thường do mất VPN) hoặc không xác định được, ProxyGuard sẽ tạo quy tắc chặn kết nối đi trong Windows Firewall cho các chương trình mục tiêu và hiển thị thông báo. Khi kết nối khôi phục, quy tắc được xóa tự động. Từ 0.5.1 hỗ trợ cập nhật tự động có chữ ký.

## 快速入门 / Quick start

1. Tải `ProxyGuard_0.5.1_x64-setup.exe` từ [Releases](https://github.com/bliessKX/proxyguard/releases/latest) và chấp nhận yêu cầu UAC.
2. Chọn quốc gia đầu ra được phép trong bảng điều khiển (mặc định: US).
3. Chạy Codex / Claude một lần, hoặc thêm bất kỳ `.exe` nào trong mục Mục tiêu.

## 文档 / Documentation

- [完整文档（简体中文）](../README.md)
- [更新历史（CHANGELOG）](../CHANGELOG.md)
- [English](README.en.md)
