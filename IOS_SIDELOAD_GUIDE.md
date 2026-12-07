# Hướng Dẫn Cài Đặt `Tele-Language-v1.0-iOS.ipa` Lên iPhone Từ Máy Windows (Miễn Phí 0đ)

Sau khi GitHub Actions chạy xong tiến trình **Build Tele Language iOS IPA**, bạn vào mục **Artifacts** tải gói **`Tele-Language-v1.0-iOS-IPA`**, giải nén lấy file **`Tele-Language-v1.0-iOS.ipa`** và làm theo 4 bước cực gọn sau trên máy tính Windows:

## Bước 1: Chuẩn bị trên Máy Tính Windows (Chỉ làm 1 lần đầu)
1. Tải và cài đặt **iTunes bản Win64** chính chủ của Apple (không dùng bản từ Microsoft Store) để máy Windows nhận driver cáp iPhone.
2. Tải phần mềm miễn phí **Sideloadly (64-bit)** tại trang chủ `https://sideloadly.io/` và mở lên.

## Bước 2: Ký bằng Apple ID Miễn Phí & Đẩy Vào iPhone
1. Cắm cáp kết nối iPhone vào máy tính Windows -> bấm **Tin cậy (Trust)** trên màn hình iPhone và nhập mật mã mở khóa.
2. Trên cửa sổ **Sideloadly**:
   - Ô **iDevice**: Chọn iPhone của bạn.
   - Ô **Apple Account**: Nhập email **Apple ID / iCloud miễn phí** của bạn.
   - Kéo thả file **`Tele-Language-v1.0-iOS.ipa`** vào ô biểu tượng **IPA** bên trái -> Bấm nút **Start** (nhập mật khẩu Apple ID và mã xác thực 6 số nếu là lần đầu).
3. Chờ khoảng 20–30 giây tới khi Sideloadly báo **`Done!`** — biểu tượng **Tele Language** sẽ xuất hiện ngay trên màn hình chính iPhone!

## Bước 3: Cấp Quyền Tin Cậy Trên iPhone (Chỉ làm 1 lần đầu)
1. Trên iPhone, mở **Cài đặt (Settings) -> Cài đặt chung (General) -> Quản lý VPN & Thiết bị (VPN & Device Management)** -> bấm vào email Apple ID của bạn -> chọn **Tin cậy (Trust)**.
2. *(Nếu iPhone chạy iOS 16 / 17 / 18+)*: Vào **Cài đặt -> Quyền riêng tư & Bảo mật (Privacy & Security)** -> kéo xuống cuối bật **Chế độ nhà phát triển (Developer Mode)** -> khởi động lại máy và bấm **Bật (Turn On)**.

## Bước 4: Mẹo Mở Nhanh Video YouTube Từ App YouTube Trên iPhone
Ứng dụng đã tích hợp sẵn Deep Link **`telelanguage://open?url=...`** và **`telelanguage://lookup?text=...`**:
- Bạn có thể mở app **Phím tắt (Shortcuts)** có sẵn trên iPhone -> tạo 1 phím tắt bật **Hiển thị trong Bảng chia sẻ (Show in Share Sheet)** gồm 2 hành động:
  1. **Mã hóa URL (URL Encode)** đầu vào *Mục nhập Phím tắt*.
  2. **Mở URL (Open URLs)**: `telelanguage://open?url=[Văn bản đã mã hóa URL]`.
- Đặt tên phím tắt là **`Học trên Tele Language`**. Từ giờ khi đang xem app YouTube hoặc Safari trên iPhone, bạn bấm **Chia sẻ -> Học trên Tele Language** là tự động mở thẳng video đó kèm **Phụ đề Song ngữ** ngay trong app!

*(Mẹo duy trì lâu dài: Trong Sideloadly có sẵn ô tích **Wi-Fi Sideloading / Auto Refresh** — khi bật lên, mỗi khi iPhone và laptop Windows bắt chung mạng Wi-Fi ở nhà, Sideloadly sẽ tự động gia hạn ngầm chứng chỉ 7 ngày mà bạn không cần cắm cáp và không bao giờ mất dữ liệu học).*
