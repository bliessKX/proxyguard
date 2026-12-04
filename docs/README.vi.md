<p align="center">
  <img src="../app-icon.png" alt="ProxyGuard" width="128" />
</p>

<p align="center">
  <a href="README.en.md">English</a> ·
  <a href="../README.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.tr.md">Türkçe</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.vi.md">Tiếng Việt</a> ·
  <a href="README.th.md">ไทย</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.uk.md">Українська</a> ·
  <a href="README.pl.md">Polski</a> ·
  <a href="README.pt-BR.md">Português (Brasil)</a> ·
  <a href="README.ar.md">العربية</a> ·
  <a href="README.fa.md">فارسی</a> ·
  <a href="README.id.md">Bahasa Indonesia</a> ·
  <a href="README.it.md">Italiano</a> ·
  <a href="README.el.md">Ελληνικά</a> ·
  <a href="README.ml.md">മലയാളം</a> ·
  <a href="README.ur-ROM.md">Roman Urdu</a> ·
  <a href="README.ro.md">Română</a> ·
  <a href="README.bg.md">Български</a>
</p>

<p align="center">
  <a href="https://github.com/bliessKX/proxyguard/releases"><img src="https://img.shields.io/github/v/release/bliessKX/proxyguard?style=flat-square" alt="Latest release" /></a>
  <img src="https://img.shields.io/github/stars/bliessKX/proxyguard?style=flat-square" alt="Stars" />
  <img src="https://img.shields.io/badge/platform-Windows-0078D6?style=flat-square&logo=windows" alt="Platform: Windows" />
  <img src="https://img.shields.io/badge/stack-Tauri%202%20%7C%20Rust%20%7C%20React-orange?style=flat-square" alt="Tech stack" />
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="License: MIT" />
</p>

> [!NOTE]
> Community translation. The [Simplified Chinese README](../README.md) is the source of truth.
> 社区翻译，以简体中文原文为准。

# ProxyGuard

**Rào chắn mạng cấp chương trình khi các lối thoát bất thường. **

ProxyGuard là một daemon máy tính để bàn Windows. Nó liên tục phát hiện quốc gia xuất khẩu mạng công cộng địa phương. Khi phát hiện thấy quá trình xuất không nằm trong phạm vi cho phép (thường là do ngắt kết nối VPN hoặc lỗi phát hiện), nó sẽ ngay lập tức ghi các quy tắc chặn đi của Tường lửa Windows cho chương trình mục tiêu đã chỉ định và bật lên lời nhắc; sau khi quá trình xuất được khôi phục, các quy tắc sẽ tự động bị thu hồi và chương trình được kết nối lại với Internet.

`codex.exe` và `claude.exe` được bảo vệ theo mặc định. Bắt đầu từ 0.5.0, mọi `.exe` đều có thể được thêm vào và "khởi động tính nhất quán múi giờ" được cung cấp; bắt đầu từ 0.5.1, hỗ trợ cập nhật tự động với xác minh chữ ký.

> [! QUAN TRỌNG]
> Đây là lan can bảo vệ **cấp chương trình** đóng không thành công, không phải là công tắc cấp hạt nhân không rò rỉ. Khoảng thời gian phát hiện là 5 giây, việc viết quy tắc cần có thời gian và các kết nối đã thiết lập có thể không bị gián đoạn ngay lập tức. Vui lòng đọc các ranh giới đã biết trước khi sử dụng.

---

## Tính năng

- **Thoát giám sát và chặn tự động** — Phát hiện IP xuất mạng công cộng cứ sau 5 giây và chỉ truy vấn quốc gia khi IP thay đổi. Nếu việc xuất khẩu không phải từ một quốc gia được phép hoặc không thể được xác nhận hai lần liên tiếp, việc xuất khẩu đó sẽ bị coi là thất bại và chương trình mục tiêu sẽ bị chặn.
- **Quy tắc tường lửa cấp chương trình** - Viết quy tắc chặn gửi đi cho `codex.exe`, `claude.exe` và các chương trình tùy chọn theo đường dẫn tệp thực thi; tự động xóa chúng sau khi quá trình xuất được khôi phục để tránh tình trạng ngắt kết nối mạng "một kích cỡ phù hợp cho tất cả".
- **Chương trình mục tiêu tự chọn** - Thêm bất kỳ `.exe` nào thông qua bộ chọn tệp, danh sách quy trình đang chạy hoặc nhập thủ công. Mỗi chương trình có thể chuyển đổi độc lập "Chặn khi ngắt kết nối" và "Khởi động ngụy trang múi giờ".
- **Bắt đầu nhất quán theo múi giờ** — Sau khi đầu ra ổn định, khi khởi động chương trình đích thông qua ProxyGuard, chỉ biến môi trường `TZ` được đặt cho quy trình con của nó, để múi giờ địa phương nhất quán với vị trí của IP đầu ra. Không sửa đổi múi giờ hệ thống, chèn DLL hoặc ghi lại lưu lượng mạng.
- **Vĩnh viễn nhiễu thấp** — Ủy quyền UAC một lần trong khi cài đặt, chạy ở chế độ nền bởi tác vụ được lên lịch có đặc quyền cao nhất; đóng cửa sổ chỉ ẩn nó trong khay.
- **Cập nhật tự động chữ ký** — Bắt đầu kiểm tra các bản phát hành GitHub một cách âm thầm. Sau khi tìm thấy phiên bản mới, hãy tải xuống, xác minh, cài đặt và khởi động lại chỉ bằng một cú nhấp chuột; giữ không đóng trong quá trình nâng cấp.

## Bắt đầu nhanh

### 1. Cài đặt

Tải xuống `ProxyGuard_0.5.1_x64-setup.exe` từ [Bản phát hành](https://github.com/bliessKX/proxyguard/releases/latest) và chạy nó, nhấp vào "Có" trong cửa sổ bật lên UAC. Đây là ủy quyền quản trị viên duy nhất cần thiết để viết các quy tắc tường lửa và đăng ký các tác vụ theo lịch trình tự động bắt đầu.

Sau khi cài đặt hoàn tất, quy trình daemon sẽ tự động chạy và biểu tượng trên khay sẽ tồn tại vĩnh viễn.

> Người dùng đã cài đặt 0.5.0: 0.5.0 **không có trình cập nhật tích hợp**, vui lòng cài đặt thủ công 0.5.1 một lần và sau đó nó sẽ tự động cập nhật. Gỡ bản cũ ra sẽ không bị mất cấu hình (`guard.json` nằm trong AppData).

### 2. Đặt quốc gia xuất khẩu được phép

Chọn "Các quốc gia xuất khẩu được phép" trong bảng (`US` mặc định). Nếu IP đầu ra không có trong danh sách này thì được coi là ngoại lệ.

### 3. Đăng ký chương trình mục tiêu

Khi bạn khởi động Codex hoặc Claude, các đường dẫn chương trình sẽ được đăng ký tự động và sau đó các quy tắc chặn sẽ có hiệu lực ngay cả khi chúng không chạy.

Khi bạn cần bảo vệ các chương trình khác, trong bảng "Target Program":

- Bấm vào **Duyệt...** để chọn exe;
- Hoặc nhấp vào **Chọn từ các tiến trình đang chạy**, lọc và nhấp vào;
- Hoặc nhập trực tiếp đường dẫn đầy đủ rồi nhấn Enter.

Mỗi chương trình tùy chọn có thể được thiết lập độc lập:

| chuyển đổi | chức năng |
| --- | --- |
| Chặn khi mất mạng | Viết quy tắc chặn tường lửa gửi đi khi xuất khẩu không phải từ quốc gia được phép (hoặc không thể xác nhận); nó sẽ tự động bị xóa sau khi phục hồi. Việc tắt công tắc hoặc gỡ bỏ chương trình sẽ ngay lập tức thu hồi các quy tắc của nó. |
| Ra mắt Múi giờ hóa trang | Cho phép khởi chạy chương trình với múi giờ thoát thông qua ProxyGuard. |

`codex.exe` / `claude.exe` tích hợp luôn bị chặn và không thể xóa được. Đường dẫn phải là đường dẫn tuyệt đối hiện có `.exe` và không được chứa các ký tự như `" % & | < > ^ !` sẽ làm hỏng dòng lệnh.

### 4. (Tùy chọn) Khởi động chương trình với múi giờ thoát

Sau khi xác định độ ổn định xuất khẩu được thông qua, bảng điều khiển hiển thị "Sẵn sàng ngụy trang múi giờ". Tại thời điểm này, nút "Bắt đầu với xxx" có thể được sử dụng để khởi động chương trình mục tiêu. Xem nguyên tắc làm việc để biết chi tiết.

## Nguyên tắc làm việc

**Xác định xuất khẩu. ** Yêu cầu `api.ipify.org` cứ sau 5 giây để lấy IP công khai; chỉ yêu cầu `ipwho.is` truy vấn quốc gia và múi giờ IANA khi IP thay đổi. Khi quốc gia xuất khẩu không nằm trong danh sách được phép hoặc truy vấn không thành công hai lần liên tiếp, các quy tắc chặn đi của Tường lửa Windows sẽ ngay lập tức được ghi cho chương trình đích; các quy tắc sẽ tự động bị xóa sau khi phục hồi. GeoIP là một thuộc tính cơ sở dữ liệu, không giống như một vị trí thực tế.

** Xuất khẩu ổn định. ** Tính nhất quán của múi giờ chỉ được bật sau khi phát hiện IP xuất của cùng một quốc gia được phép ba lần liên tiếp. Số đếm được đặt lại khi đầu ra nằm ngoài phạm vi cho phép, phát hiện không thành công hoặc IP thay đổi.

** Đã bật tính nhất quán của múi giờ. ** Khi khởi động chương trình mục tiêu thông qua ProxyGuard, chỉ đặt biến môi trường `TZ` cho quy trình phụ và giá trị là múi giờ nơi đặt IP thoát (`timezone.id` của `ipwho.is`; nếu thiếu, nó sẽ quay về múi giờ chính của quốc gia, chẳng hạn như US → `America/New_York`). Trình nền chạy với các đặc quyền cao nhất, do đó chương trình đích được bắt đầu với `runas /trustlevel:0x20000` (quyền người dùng cơ bản) và sẽ không kế thừa quyền quản trị viên; nó sẽ không âm thầm quay trở lại trạng thái khởi động đặc quyền khi thất bại. Các chương trình đã được khởi động sau khi thay đổi IP sẽ không bị thay đổi thụ động và danh sách sẽ được đánh dấu "Thoát đã thay đổi và cần phải khởi động lại".

** Vòng đời. ** Đóng cửa sổ chỉ ẩn nó trong khay và daemon tiếp tục chạy. "Thoát" khay sẽ ngừng bảo vệ, nhưng các quy tắc chặn bằng văn bản sẽ được giữ lại cho đến khi bắt đầu xác định lại vào lần tiếp theo. Khi gỡ cài đặt, trước tiên trình cài đặt sẽ xóa tất cả các quy tắc tường lửa do chương trình này tạo ra, sau đó xóa các tác vụ đã lên lịch.

## Cập nhật tự động

Bắt đầu từ 0.5.1, ứng dụng sẽ âm thầm kiểm tra các bản cập nhật khi khởi động và bạn cũng có thể nhấp vào "Kiểm tra cập nhật" theo cách thủ công ở đầu bảng điều khiển. Sau khi phát hiện phiên bản mới, hãy nhấp vào "Cập nhật ngay" để tự động hoàn tất quá trình tải xuống, xác minh chữ ký, cài đặt và khởi động lại.

- Nguồn cập nhật: `https://github.com/bliessKX/proxyguard/releases/latest/download/latest.json`
- Sử dụng xác minh chữ ký minisign của trình cập nhật Tauri, khóa chung được tích hợp trong `src-tauri/tauri.conf.json`.
- Quá trình cài đặt bản cập nhật được kích hoạt bởi quy trình daemon nâng cao, hook NSIS sẽ được xây dựng lại và tác vụ đã lên lịch sẽ được bắt đầu ngay lập tức; các quy tắc tường lửa sẽ vẫn còn nguyên (đóng không thành công) trong quá trình nâng cấp và cửa sổ "đã gỡ cài đặt nhưng không được bảo vệ" sẽ không còn sót lại.

Nhà bảo trì phát hành phiên bản mới: sửa đổi đồng bộ ba số phiên bản `package.json`, `src-tauri/tauri.conf.json` và `src-tauri/Cargo.toml`, định cấu hình Bí mật hành động GitHub `TAURI_SIGNING_PRIVATE_KEY`, sau đó đẩy thẻ chữ thường `vX.Y.Z`. CI sẽ ký và tải lên `.exe`, `.sig` và `latest.json`. Khóa riêng phải được sao lưu ngoại tuyến và **không bao giờ được gửi vào kho**.

## Tài liệu

- [Lịch sử cập nhật (CHANGELOG)](../CHANGELOG.md) — Toàn văn của README gốc, ghi lại mô tả chi tiết và các thay đổi của từng phiên bản 0.3.0 / 0.4.0 / 0.5.0 / 0.5.1
- [Tài liệu đa ngôn ngữ](README.md) — Bản dịch bằng 23 ngôn ngữ bao gồm tiếng Anh, tiếng Trung phồn thể và tiếng Nhật
- Xây dựng từ nguồn
- ranh giới đã biết

### Xây dựng từ nguồn

Yêu cầu Windows, Node.js LTS, Rust (chuỗi công cụ MSVC), Công cụ xây dựng Microsoft C++ và Thời gian chạy WebView2.

```powershell
npm install
npx tauri icon .\app-icon.png   # 首次构建前生成 src-tauri/icons，源码包未包含图标
npm run desktop:build           # 产物位于 src-tauri\target\release\bundle\nsis\
```

Tạo khóa ký cục bộ và xây dựng bằng chữ ký:

```powershell
npx tauri signer generate -w ~/.tauri/proxyguard.key --ci
$env:TAURI_SIGNING_PRIVATE_KEY = (Get-Content ~/.tauri/proxyguard.key -Raw)
npm run desktop:build
```

### Ranh giới đã biết

- **Không phải là công tắc cấp độ hạt nhân không bị rò rỉ. ** Có khoảng thời gian 5 giây để phát hiện và việc viết quy tắc mất hàng trăm mili giây. Giao thông có thể đi qua trong thời gian này; kết nối TCP đã thiết lập thường không có hiệu lực cho đến khi được thiết lập lại.
- **Chặn theo đường dẫn chương trình. ** Chỉ có thể ghi đè phần exe đã đăng ký. Nếu Claude Code chạy CLI (phương thức cài đặt npm) với `node.exe` thì nó không thể bị chặn một cách chính xác; nếu quy trình con của phiên bản máy tính để bàn Claude có các đường dẫn khác nhau, nó sẽ không bị ghi đè.
- **Những gì được phát hiện là lối thoát hệ thống cục bộ**, không phải lối thoát thực tế của từng quy trình. Nếu chương trình mục tiêu bỏ qua định tuyến hệ thống (ví dụ: đi kèm với proxy riêng của nó), thì kết quả phát hiện không thể thể hiện lối ra thực sự của nó.
- **Ngụy trang múi giờ chỉ có thể ngụy trang múi giờ chứ không thể ngụy trang IP. ** Chương trình đích vẫn sử dụng IP thoát thực. Dự án này không đóng vai trò là người trung gian HTTPS, cũng không thay đổi các quy tắc đánh giá khu vực của dịch vụ mục tiêu và không đảm bảo vượt qua bất kỳ cuộc kiểm tra khu vực nào.
- **`TZ` không được tất cả các chương trình công nhận. ** Node.js, Python, Go và hầu hết các chương trình đa nền tảng sẽ đọc nó; các chương trình gốc gọi trực tiếp API Windows hoặc một số chương trình Chrome/Electron sẽ bỏ qua nó. Chỉ có hiệu lực khi khởi động qua ProxyGuard.
- **Yêu cầu quyền quản trị viên để chạy. ** Khi bắt đầu với tư cách người dùng bình thường, việc ghi vào tường lửa sẽ không thành công và giao diện sẽ hiển thị lỗi và không bị báo nhầm là bị chặn.
- **Dịch vụ của bên thứ ba. ** Các truy vấn IP công cộng và quốc gia/múi giờ lần lượt được gửi tới `api.ipify.org` và `ipwho.is`; vui lòng xác nhận chính sách tổ chức trước khi sử dụng trên các thiết bị được quản lý.
- Công cụ này không sửa đổi WDAC, Defender hay bất kỳ chính sách bảo mật hệ thống nào.

## Xem trước giao diện

| Đang bị phát hiện | Phát hành | Ngắt kết nối |
| --- | --- | --- |
| <img src="https://github.com/user-attachments/assets/0e37858d-1d69-4dd6-b1eb-e6093a2bf8a4" alt="检测中" width="420" /> | <img src="https://github.com/user-attachments/assets/f5079db3-a953-4584-9434-a560ad793ae3" alt="放行" width="420" /> | <img src="https://github.com/user-attachments/assets/df563efb-c394-4736-b8c6-131ecfc11f0c" alt="断开" width="420" /> |

## Câu hỏi thường gặp

<details>
<summary>0.5.0 có thể tự động được nâng cấp lên 0.5.1 không?</summary>

Số 0.5.0 không có trình cập nhật tích hợp. Vui lòng cài đặt thủ công 0.5.1 một lần và nó sẽ tự động kiểm tra các bản cập nhật sau đó. Các phiên bản bắt đầu từ 0.5.1 hỗ trợ cập nhật tự động.

</details>

<details>
<summary>Nó vẫn được bảo vệ sau khi đóng cửa sổ phải không?</summary>

Vào. Việc đóng cửa sổ chỉ đơn giản là ẩn nó vào khay và daemon tiếp tục phát hiện và duy trì các quy tắc tường lửa. Người bảo vệ sẽ chỉ dừng lại bằng cách "Thoát" trong menu khay, nhưng các quy tắc bằng văn bản sẽ được giữ lại cho đến lần khởi động tiếp theo để đánh giá lại.

</details>

<details>
<summary>Việc giả mạo múi giờ có làm thay đổi việc xác định IP hoặc khu vực dịch vụ của tôi không?</summary>

Sẽ không. Nó chỉ đặt biến môi trường `TZ` cho tiến trình con mục tiêu để làm cho múi giờ địa phương nhất quán với IP thoát. IP xuất khẩu thực sự không thay đổi và mọi quy tắc khu vực phía máy chủ không thay đổi. Vui lòng tự mình xác nhận các điều khoản sử dụng của dịch vụ mục tiêu.

</details>

<details>
<summary>Tại sao Claude Code (node.exe) không bị chặn?</summary>

Chặn ProxyGuard theo đường dẫn tệp thực thi. Mã Claude được npm cài đặt chạy dưới dạng `node.exe` và không thể xác định chính xác; để không vô tình làm hỏng các chương trình Node khác, dự án này sẽ không chặn `node.exe` trên toàn cầu. Nếu bạn cần bảo vệ, vui lòng sử dụng phiên bản dành cho máy tính để bàn có đường dẫn exe độc ​​lập hoặc tự thêm exe tương ứng.

</details>

<details>
<summary>Bản cập nhật có an toàn không? Tôi có cần tải xuống bằng tay không?</summary>

Sau khi khám phá phiên bản mới, hãy nhấp vào "Cập nhật ngay" để tải xuống, xác minh, cài đặt và tự động khởi động lại. Các gói cập nhật được ký bằng minisign và khóa chung được tích hợp vào ứng dụng; chữ ký không khớp sẽ từ chối cài đặt. `.sig` và `latest.json` được trình cập nhật tự động sử dụng và không yêu cầu tải xuống thủ công.

</details>

<details>
<summary>Tôi có cần tiếp tục chạy với quyền quản trị viên không?</summary>

Chỉ cần ủy quyền một lần trong khi cài đặt. Việc ghi tường lửa và khởi động tự động được hoàn thành bởi các tác vụ được lên lịch có đặc quyền cao nhất và UAC sẽ không còn được kích hoạt trong quá trình hoạt động hàng ngày nữa. Chương trình mục tiêu được khởi chạy với các quyền người dùng cơ bản thông qua `runas /trustlevel:0x20000` và không kế thừa quyền quản trị viên.

</details>

<details>
<summary>Cấu hình có bị mất không?</summary>

Số `guard.json` được lưu trong AppData và sẽ không bị xóa bằng cách nâng cấp, gỡ cài đặt và cài đặt lại. Các cấu hình bắt đầu từ 0.4.0 có thể được 0.5.x đọc trực tiếp mà không cần di chuyển.

</details>

## Đóng góp

Vui lòng báo cáo sự cố hoặc đưa ra đề xuất thông qua [Vấn đề](https://github.com/bliessKX/proxyguard/issues) hoặc cải thiện mã và tài liệu thông qua [Yêu cầu kéo](https://github.com/bliessKX/proxyguard/pulls).

Vui lòng xác nhận trước khi gửi:

- `npm run build` đã được thông qua;
- Đối với những thay đổi liên quan đến quy tắc tường lửa, tác vụ theo lịch trình hoặc móc cài đặt, vui lòng hoàn thành quá trình kiểm tra cài đặt/gỡ cài đặt/nâng cấp thực tế trên Windows;
- Không cam kết khóa riêng ký với cấu hình cục bộ IDE.

Vui lòng bắt đầu từ [docs/README.en.md](README.en.md) hoặc tệp này khi dịch tài liệu, giữ cấu trúc chương nhất quán.

## Tuyên bố từ chối trách nhiệm

Dự án này chỉ được sử dụng để quản lý cấu hình hệ thống pháp lý, chẩn đoán lỗi mạng và phát triển công cụ cá nhân. Vui lòng sử dụng nó một cách tuân thủ và tự mình xác nhận chương trình mục tiêu và các điều khoản dịch vụ. Tác giả không đảm bảo rằng công cụ này phù hợp với bất kỳ tình huống cụ thể nào và cũng không chịu trách nhiệm về bất kỳ tổn thất nào do việc sử dụng công cụ này gây ra.

Dự án này không cung cấp giấy phép, khóa hoặc quyền kích hoạt cho bất kỳ phần mềm của bên thứ ba nào và cũng không khuyến khích bỏ qua các cơ chế ủy quyền hoặc hạn chế khu vực của nhà cung cấp dịch vụ. Để biết các ranh giới về việc sử dụng có trách nhiệm, hãy đọc Các ranh giới đã biết.

## Giấy phép

Dự án này được cấp phép theo [Giấy phép MIT](../LICENSE).
