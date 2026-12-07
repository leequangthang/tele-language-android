# Hướng Dẫn Đóng Gói & Tải APK Tele Language v1.0 (Windows PowerShell — Ổ D)

Không cần cài đặt Android Studio hay Java/Gradle trên máy Windows. Toàn bộ quá trình biên dịch và ký số **`Tele-Language-v1.0-Full-Android.apk`** chạy tự động 100% trên máy chủ GitHub Actions trong ~3 phút, đồng thời thư mục **`Tele-Language V1/`** vẫn giữ nguyên 100% để nạp làm **Chrome Extension** trên máy tính bình thường.

## Bước 1: Tạo Repository trống trên GitHub
1. Truy cập `https://github.com/new`
2. Đặt tên repository: `tele-language-android`
3. Chọn **Private** (Khuyên dùng để bảo mật mã nguồn bản quyền) -> Bấm **Create repository**.

## Bước 2: Mở Windows PowerShell và Đẩy Dự Án từ Ổ `D:` lên GitHub
Giải nén gói dự án vào `D:\Tele-Language-Android` (hoặc đặt `package.json`, `capacitor.config.json`, `scripts/`, `android-src/`, `.github/` ngay cạnh thư mục `Tele-Language V1` trên ổ `D:`), mở **Windows PowerShell** và dán cụm lệnh sau (thay `<TEN_GITHUB_CUA_BAN>` bằng username GitHub của bạn):

```powershell
# 1. Di chuyển tới thư mục dự án trên ổ D:
cd "D:\Tele-Language-Android"

# 2. Khởi tạo Git và giữ nguyên định dạng dòng (tránh lệch mã băm SHA-256 của Chrome Extension)
git init
git config core.autocrlf false
git branch -M main

# 3. Đưa toàn bộ mã nguồn vào Git và tạo commit đầu tiên
git add .
git commit -m "feat: Tele Language v1.0 Full-Feature Android Native APK + Chrome Extension MV3"

# 4. Kết nối với GitHub Repository của bạn và đẩy lên để kích hoạt Auto-Build APK
git remote add origin https://github.com/<TEN_GITHUB_CUA_BAN>/tele-language-android.git
git push -u origin main
```

*(Tùy chọn: Nếu muốn GitHub tự động xuất bản luôn sang mục **Releases**, chạy thêm 2 lệnh sau):*

```powershell
git tag v1.0.0
git push origin v1.0.0
```

## Bước 3: Tải File `Tele-Language-v1.0-Full-Android.apk` Cài Lên Điện Thoại
1. Mở trang GitHub repository của bạn -> bấm tab **Actions** ở thanh trên cùng.
2. Bạn sẽ thấy tiến trình **Build Signed Tele Language Android APK** đang chạy (khoảng **2.5 – 3.5 phút** cho tới khi hiện dấu tích xanh ✅).
3. Bấm vào tiến trình vừa chạy xong -> kéo xuống mục **Artifacts** ở cuối trang:
   - Tải **`Tele-Language-v1.0-Full-Android-APK`** -> giải nén lấy file **`Tele-Language-v1.0-Full-Android.apk`** gửi qua Zalo / Telegram / Google Drive sang điện thoại Android và bấm cài đặt ngay (đã được ký số chuẩn RSA-2048 V1+V2+V3 nên cài mượt 100%, không bao giờ báo lỗi *"Gói không hợp lệ / App not installed"*).
   - Tải thêm **`Tele-Language-Keystore-Backup`** cất giữ trên máy: bên trong có sẵn file `KEYSTORE_INFO.txt` hướng dẫn dán chuỗi Base64 vào **GitHub Secrets** (`ANDROID_KEYSTORE_BASE64`) nếu sau này bạn muốn mọi bản cập nhật cài đè trực tiếp không cần gỡ bản cũ.

## Vẫn Dùng Song Song Chrome Extension Trên Máy Tính Như Bình Thường
- Mở `chrome://extensions` trên Chrome / Edge máy tính -> Bật **Chế độ dành cho nhà phát triển (Developer mode)** -> Bấm **Tải tiện ích đã giải nén (Load unpacked)** -> Chọn thư mục **`D:\Tele-Language-Android\Tele-Language V1`**.
- Toàn bộ chữ ký số RSA-2048 trong `COPYRIGHT_SEAL.json` của `Tele-Language V1/` được giữ nguyên tuyệt đối 100%!
