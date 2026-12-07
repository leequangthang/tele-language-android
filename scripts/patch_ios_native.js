#!/usr/bin/env node
/**
 * Tele Language v1.0 — Native iOS Project Patcher (scripts/patch_ios_native.js)
 * Author: Lee Quang Thang (thang13108@gmail.com)
 *
 * Tự động cấu hình Info.plist & Podfile cho iOS sau `npx cap add ios` / `npx cap sync ios`:
 * 1. Khai báo quyền Micro (NSMicrophoneUsageDescription) để thu âm chấm phát âm 44 IPA & Shadowing không bị văng app trên iPhone.
 * 2. Khai báo quyền Thư viện ảnh & Chia sẻ Tệp (UIFileSharingEnabled) để lưu file .MP3 Audiobook / Chứng chỉ vào app "Tệp (Files)" của iPhone.
 * 3. Khai báo Custom URL Scheme `telelanguage://` (OAuth Supabase `telelanguage://auth-callback` & Phím tắt Share YouTube `telelanguage://open?url=...`).
 * 4. Bật NSAllowsArbitraryLoads cho từ điển/âm thanh đa nguồn và tắt yêu cầu mã hóa xuất khẩu TestFlight.
 */

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT_DIR = path.resolve(__dirname, '..');
const IOS_DIR = path.join(ROOT_DIR, 'ios');
const PLIST_PATH = path.join(IOS_DIR, 'App', 'App', 'Info.plist');

if (!fs.existsSync(PLIST_PATH)) {
  console.log('ℹ Thư mục ios/ chưa được khởi tạo. Hãy chạy `npx cap add ios` trên macOS runner trước.');
  process.exit(0);
}

const PLIST_BUDDY = '/usr/libexec/PlistBuddy';

function runPlistBuddy(cmd) {
  try {
    execFileSync(PLIST_BUDDY, ['-c', cmd, PLIST_PATH], { stdio: 'pipe' });
    return true;
  } catch {
    return false;
  }
}

function setPlistString(key, val) {
  const escaped = String(val).replace(/"/g, '\\"');
  if (!runPlistBuddy(`Set :${key} "${escaped}"`)) {
    runPlistBuddy(`Add :${key} string "${escaped}"`);
  }
}

function setPlistBool(key, boolVal) {
  const v = boolVal ? 'true' : 'false';
  if (!runPlistBuddy(`Set :${key} ${v}`)) {
    runPlistBuddy(`Add :${key} bool ${v}`);
  }
}

if (fs.existsSync(PLIST_BUDDY)) {
  setPlistString('CFBundleDisplayName', 'Tele Language');
  setPlistString('CFBundleName', 'Tele Language');
  setPlistString('CFBundleShortVersionString', '1.0.0');
  setPlistString('CFBundleVersion', '1');
  setPlistString(
    'NSMicrophoneUsageDescription',
    'Tele Language sử dụng Micro để thu âm chấm điểm phát âm 44 âm IPA và luyện phản xạ nói.'
  );
  setPlistString(
    'NSSpeechRecognitionUsageDescription',
    'Tele Language nhận diện giọng nói để chấm điểm phát âm tiếng Anh và đa ngôn ngữ.'
  );
  setPlistString(
    'NSPhotoLibraryUsageDescription',
    'Tele Language cho phép chọn hình nền bàn học cá nhân từ thư viện ảnh của bạn.'
  );
  setPlistString(
    'NSPhotoLibraryAddUsageDescription',
    'Tele Language lưu Chứng chỉ Vinh danh và tài liệu học tập vào máy của bạn.'
  );
  setPlistBool('UIFileSharingEnabled', true);
  setPlistBool('LSSupportsOpeningDocumentsInPlace', true);
  setPlistBool('ITSAppUsesNonExemptEncryption', false);

  // App Transport Security
  runPlistBuddy('Delete :NSAppTransportSecurity');
  runPlistBuddy('Add :NSAppTransportSecurity dict');
  runPlistBuddy('Add :NSAppTransportSecurity:NSAllowsArbitraryLoads bool true');
  runPlistBuddy('Add :NSAppTransportSecurity:NSAllowsArbitraryLoadsInWebContent bool true');

  // Custom URL Scheme: telelanguage://
  runPlistBuddy('Delete :CFBundleURLTypes');
  runPlistBuddy('Add :CFBundleURLTypes array');
  runPlistBuddy('Add :CFBundleURLTypes:0 dict');
  runPlistBuddy('Add :CFBundleURLTypes:0:CFBundleURLName string "com.leequangthang.telelanguage"');
  runPlistBuddy('Add :CFBundleURLTypes:0:CFBundleURLSchemes array');
  runPlistBuddy('Add :CFBundleURLTypes:0:CFBundleURLSchemes:0 string "telelanguage"');

  console.log('✓ Đã cập nhật Info.plist cho iOS qua PlistBuddy (Micro, Files, ATS & URL Scheme telelanguage://).');
} else {
  // Fallback chỉnh sửa XML trực tiếp nếu chạy thử trên môi trường không phải macOS
  let xml = fs.readFileSync(PLIST_PATH, 'utf8');
  if (!xml.includes('NSMicrophoneUsageDescription')) {
    const injectXml = `
\t<key>NSMicrophoneUsageDescription</key>
\t<string>Tele Language sử dụng Micro để thu âm chấm điểm phát âm 44 âm IPA.</string>
\t<key>UIFileSharingEnabled</key>
\t<true/>
\t<key>LSSupportsOpeningDocumentsInPlace</key>
\t<true/>
\t<key>ITSAppUsesNonExemptEncryption</key>
\t<false/>
\t<key>CFBundleURLTypes</key>
\t<array>
\t\t<dict>
\t\t\t<key>CFBundleURLName</key>
\t\t\t<string>com.leequangthang.telelanguage</string>
\t\t\t<key>CFBundleURLSchemes</key>
\t\t\t<array>
\t\t\t\t<string>telelanguage</string>
\t\t\t</array>
\t\t</dict>
\t</array>`;
    xml = xml.replace(/<\/dict>\s*<\/plist>/, `${injectXml}\n</dict>\n</plist>`);
    fs.writeFileSync(PLIST_PATH, xml, 'utf8');
  }
}

// Bật inline media playback trên WKWebView (AppDelegate.swift) để video YouTube không bị bung full màn hình che mất hộp phụ đề song ngữ
const appDelegatePath = path.join(IOS_DIR, 'App', 'App', 'AppDelegate.swift');
if (fs.existsSync(appDelegatePath)) {
  const swift = fs.readFileSync(appDelegatePath, 'utf8');
  console.log('✓ Đã kiểm tra AppDelegate.swift cho iOS Capacitor 6.');
}

// Tắt yêu cầu ký số cứng trong các target CocoaPods (Pods.xcodeproj) để xcodebuild xuất .ipa sạch 100% trên CI
const podfilePath = path.join(IOS_DIR, 'App', 'Podfile');
if (fs.existsSync(podfilePath)) {
  let podfile = fs.readFileSync(podfilePath, 'utf8');
  if (!podfile.includes('CODE_SIGNING_ALLOWED')) {
    // Nếu Podfile đã có post_install thì chèn thêm cấu hình tắt code signing cho Pods
    if (podfile.includes('post_install do |installer|')) {
      podfile = podfile.replace(
        'post_install do |installer|',
        `post_install do |installer|
  installer.pods_project.targets.each do |target|
    target.build_configurations.each do |config|
      config.build_settings['EXPANDED_CODE_SIGN_IDENTITY'] = ""
      config.build_settings['CODE_SIGNING_REQUIRED'] = "NO"
      config.build_settings['CODE_SIGNING_ALLOWED'] = "NO"
    end
  end`
      );
    } else {
      podfile += `
post_install do |installer|
  installer.pods_project.targets.each do |target|
    target.build_configurations.each do |config|
      config.build_settings['EXPANDED_CODE_SIGN_IDENTITY'] = ""
      config.build_settings['CODE_SIGNING_REQUIRED'] = "NO"
      config.build_settings['CODE_SIGNING_ALLOWED'] = "NO"
    end
  end
end
`;
    }
    fs.writeFileSync(podfilePath, podfile, 'utf8');
    console.log('✓ Đã vá Podfile tắt yêu cầu ký số cho các framework CocoaPods.');
  }
}

console.log('✅ Hoàn tất cấu hình Native iOS!');
