#!/usr/bin/env node
/**
 * Tele Language v1.0 — Native Android Project Patcher (scripts/patch_android_native.js)
 * Author: Lee Quang Thang (thang13108@gmail.com)
 *
 * Tự động áp dụng sau `npx cap add android` / `npx cap sync android`:
 * 1. Ghi đè `AndroidManifest.xml` chuẩn với quyền RECORD_AUDIO, VIBRATE, ACTION_SEND, ACTION_PROCESS_TEXT & Deep Link Supabase.
 * 2. Cài đặt `MainActivity.java` kèm `TeleNativePlugin` (xóa MainActivity.kt mặc định nếu có để tránh trùng class).
 * 3. Cập nhật `res/values/strings.xml` với nhãn menu ngữ cảnh "Tra từ (Tele Language)" và scheme "telelanguage".
 * 4. Tiêm cấu hình ký số Release tự động (`signingConfigs.release`) vào `android/app/build.gradle`.
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const ANDROID_DIR = path.join(ROOT_DIR, 'android');
const NATIVE_SRC_DIR = path.join(ROOT_DIR, 'android-src', 'native');

if (!fs.existsSync(ANDROID_DIR)) {
  console.log('ℹ Thư mục android/ chưa được khởi tạo. Hãy chạy `npx cap add android` trước.');
  process.exit(0);
}

// 1. Cập nhật AndroidManifest.xml
const manifestSrc = path.join(NATIVE_SRC_DIR, 'AndroidManifest.xml');
const manifestDest = path.join(ANDROID_DIR, 'app', 'src', 'main', 'AndroidManifest.xml');
fs.mkdirSync(path.dirname(manifestDest), { recursive: true });
fs.copyFileSync(manifestSrc, manifestDest);
console.log('✓ Đã áp dụng AndroidManifest.xml (SEND, PROCESS_TEXT, RECORD_AUDIO, Deep Link).');

// 2. Cài đặt MainActivity.java & dọn MainActivity.kt nếu Capacitor sinh mặc định
const pkgDir = path.join(ANDROID_DIR, 'app', 'src', 'main', 'java', 'com', 'leequangthang', 'telelanguage');
fs.mkdirSync(pkgDir, { recursive: true });
const ktDefault = path.join(pkgDir, 'MainActivity.kt');
if (fs.existsSync(ktDefault)) {
  fs.rmSync(ktDefault, { force: true });
}
fs.copyFileSync(
  path.join(NATIVE_SRC_DIR, 'MainActivity.java'),
  path.join(pkgDir, 'MainActivity.java')
);
console.log('✓ Đã cài đặt MainActivity.java + TeleNativePlugin.');

// 3. Cập nhật res/values/strings.xml
const stringsXmlPath = path.join(ANDROID_DIR, 'app', 'src', 'main', 'res', 'values', 'strings.xml');
const stringsXmlContent = `<?xml version='1.0' encoding='utf-8'?>
<resources>
    <string name="app_name">Tele Language</string>
    <string name="title_activity_main">Tele Language</string>
    <string name="package_name">com.leequangthang.telelanguage</string>
    <string name="custom_url_scheme">telelanguage</string>
    <string name="process_text_label">Tra từ (Tele Language)</string>
</resources>
`;
fs.mkdirSync(path.dirname(stringsXmlPath), { recursive: true });
fs.writeFileSync(stringsXmlPath, stringsXmlContent, 'utf8');
console.log('✓ Đã cập nhật strings.xml ("Tra từ (Tele Language)" & scheme telelanguage://).');

// 4. Vá android/app/build.gradle để hỗ trợ Ký số tự động qua biến môi trường CI/CD & tăng versionName = "1.0.0"
const appGradlePath = path.join(ANDROID_DIR, 'app', 'build.gradle');
if (fs.existsSync(appGradlePath)) {
  let gradle = fs.readFileSync(appGradlePath, 'utf8');

  gradle = gradle.replace(/versionName\s+"[^"]+"/, 'versionName "1.0.0"');

  if (!gradle.includes('TELE_KEYSTORE_FILE')) {
    const signingBlock = `
    signingConfigs {
        release {
            def ksFile = System.getenv("TELE_KEYSTORE_FILE")
            if (ksFile != null && !ksFile.isEmpty() && file(ksFile).exists()) {
                storeFile file(ksFile)
                storePassword System.getenv("TELE_KEYSTORE_PASSWORD")
                keyAlias System.getenv("TELE_KEY_ALIAS")
                keyPassword System.getenv("TELE_KEY_PASSWORD")
                enableV1Signing true
                enableV2Signing true
                enableV3Signing true
            }
        }
    }
`;
    // Chèn signingConfigs ngay trước buildTypes
    gradle = gradle.replace(/(\s+buildTypes\s*\{)/, `${signingBlock}$1`);

    // Gán signingConfig vào buildTypes.release nếu có biến môi trường keystore
    gradle = gradle.replace(
      /(buildTypes\s*\{\s*release\s*\{)/,
      `$1\n            if (System.getenv("TELE_KEYSTORE_FILE") != null && !System.getenv("TELE_KEYSTORE_FILE").isEmpty()) {\n                signingConfig signingConfigs.release\n            }`
    );

    fs.writeFileSync(appGradlePath, gradle, 'utf8');
    console.log('✓ Đã cấu hình Gradle signingConfigs.release (V1+V2+V3 APK & AAB Signing).');
  }
}

// 5. Tăng bộ nhớ JVM cho Gradle daemon trên GitHub Actions runner để build nhanh & mượt
const gradlePropsPath = path.join(ANDROID_DIR, 'gradle.properties');
if (fs.existsSync(gradlePropsPath)) {
  let props = fs.readFileSync(gradlePropsPath, 'utf8');
  if (!props.includes('android.enableJetifier')) {
    props += '\nandroid.enableJetifier=true\n';
  }
  props = props.replace(/org\.gradle\.jvmargs=.*/g, 'org.gradle.jvmargs=-Xmx3072m -Dfile.encoding=UTF-8');
  fs.writeFileSync(gradlePropsPath, props, 'utf8');
}

console.log('✅ Đã hoàn tất vá toàn bộ cấu hình Native Android!');
