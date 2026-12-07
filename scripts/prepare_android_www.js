#!/usr/bin/env node
/**
 * Tele Language v1.0 — Smart Android Web Assets Builder (scripts/prepare_android_www.js)
 * Author: Lee Quang Thang (thang13108@gmail.com)
 *
 * Nhiệm vụ:
 * 1. Tự động nhận diện thư mục nguồn Chrome Extension (`Tele-Language V1/` hoặc thư mục gốc hiện tại)
 *    mà TUYỆT ĐỐI KHÔNG chỉnh sửa bất kỳ byte nào của thư mục gốc (giữ nguyên 100% chữ ký RSA-2048 cho Chrome Extension PC).
 * 2. Sao chép sạch toàn bộ tài nguyên cần thiết sang `www/`.
 * 3. Đóng gói `core/ai_prompts.js` + `background.js` thành In-Process Router `www/pwa/bg_inprocess_bundle.js` (0ms, không cần Web Worker, đi qua CapacitorHttp 100%).
 * 4. Tiêm `pwa/chrome_pwa_bridge.js`, `pwa/android_mobile.css`, `core/android_sanctuary.js`, `pwa/android_adapter.js` và `core/copyright_guard.js` vào `www/`.
 * 5. Sinh bộ Icon 1024x1024 & Splash Screen 2732x2732 từ `icons/icon.svg` chuẩn `@capacitor/assets`.
 */

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const ROOT_DIR = path.resolve(__dirname, '..');
const WWW_DIR = path.join(ROOT_DIR, 'www');
const OVERLAY_DIR = path.join(ROOT_DIR, 'android-src');
const RESOURCES_DIR = path.join(ROOT_DIR, 'resources');

function detectExtensionSourceDir() {
  const subFolder = path.join(ROOT_DIR, 'Tele-Language V1');
  if (fs.existsSync(path.join(subFolder, 'manifest.json')) && fs.existsSync(path.join(subFolder, 'flashcards.js'))) {
    return subFolder;
  }
  if (fs.existsSync(path.join(ROOT_DIR, 'manifest.json')) && fs.existsSync(path.join(ROOT_DIR, 'flashcards.js'))) {
    return ROOT_DIR;
  }
  throw new Error('Không tìm thấy thư mục nguồn Tele Language (manifest.json + flashcards.js).');
}

const EXCLUDED_ROOT_ENTRIES = new Set([
  'node_modules',
  'www',
  'android',
  'ios',
  'resources',
  'android-src',
  'scripts',
  '.git',
  '.github',
  'package.json',
  'package-lock.json',
  'capacitor.config.json',
  'capacitor.config.ts',
  'ANDROID_BUILD_GUIDE.md'
]);

function copyRecursiveSync(src, dest, isTopLevel = false) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      if (isTopLevel && EXCLUDED_ROOT_ENTRIES.has(entry)) continue;
      if (entry === '.DS_Store' || entry === 'Thumbs.db') continue;
      copyRecursiveSync(path.join(src, entry), path.join(dest, entry), false);
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

function buildInProcessBackgroundBundle(wwwDir) {
  const aiPromptsPath = path.join(wwwDir, 'core', 'ai_prompts.js');
  const bgPath = path.join(wwwDir, 'background.js');

  const aiPromptsCode = fs.existsSync(aiPromptsPath) ? fs.readFileSync(aiPromptsPath, 'utf8') : '';
  const rawBgCode = fs.readFileSync(bgPath, 'utf8');

  // Loại bỏ lệnh importScripts(...) đầu tệp background.js vì các mô-đun TeleCore đã nạp trên window
  const cleanBgCode = rawBgCode.replace(/importScripts\s*\([\s\S]*?\)\s*;?/m, '// [Android Capacitor] TeleCore modules preloaded on window');

  const bundleSource = `/*! Tele Language v1.0 — Precompiled In-Process Background Router for Android Capacitor */
${aiPromptsCode}
window.__TELE_MOUNT_INPROCESS_BG__ = function (chrome, self) {
  if (window.__TELE_INPROCESS_BG_MOUNTED__) return;
  window.__TELE_INPROCESS_BG_MOUNTED__ = true;
  const importScripts = function () {};
${cleanBgCode}
};
`;

  const outPath = path.join(wwwDir, 'pwa', 'bg_inprocess_bundle.js');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, bundleSource, 'utf8');
}

function injectMainAppHtml(htmlFilePath) {
  if (!fs.existsSync(htmlFilePath)) return;
  let html = fs.readFileSync(htmlFilePath, 'utf8');

  // Đảm bảo viewport hỗ trợ viewport-fit=cover cho tai thỏ / thanh điều hướng cử chỉ Android
  if (!html.includes('viewport-fit=cover')) {
    html = html.replace(
      /<meta\s+name=["']viewport["'][^>]*>/i,
      '<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />'
    );
  }

  // Tiêm pwa/ios_pwa.css (nếu flashcards.html chưa có) & pwa/android_mobile.css vào <head>
  if (!html.includes('pwa/ios_pwa.css')) {
    html = html.replace('</head>', '  <link rel="stylesheet" href="pwa/ios_pwa.css" />\n</head>');
  }
  if (!html.includes('pwa/android_mobile.css')) {
    html = html.replace('</head>', '  <link rel="stylesheet" href="pwa/android_mobile.css" />\n</head>');
  }

  // Đảm bảo pwa/chrome_pwa_bridge.js luôn nằm đầu tiên trước mọi script khác
  if (!html.includes('pwa/chrome_pwa_bridge.js')) {
    html = html.replace(
      '<script src="core/copyright_guard.js"></script>',
      '<script src="pwa/chrome_pwa_bridge.js"></script>\n  <script src="core/copyright_guard.js"></script>'
    );
  }

  // Tiêm pwa/bg_inprocess_bundle.js, core/android_sanctuary.js & pwa/android_adapter.js trước flashcards.js
  const mobileScripts = [
    '  <script src="pwa/bg_inprocess_bundle.js"></script>',
    '  <script src="core/android_sanctuary.js"></script>',
    '  <script src="pwa/android_adapter.js"></script>'
  ].join('\n');

  if (!html.includes('core/android_sanctuary.js')) {
    html = html.replace(
      '<script src="flashcards.js"></script>',
      `${mobileScripts}\n  <script src="flashcards.js"></script>`
    );
  }

  fs.writeFileSync(htmlFilePath, html, 'utf8');
}

function injectSubViewHtml(htmlFilePath) {
  if (!fs.existsSync(htmlFilePath)) return;
  let html = fs.readFileSync(htmlFilePath, 'utf8');
  if (!html.includes('pwa/chrome_pwa_bridge.js')) {
    html = html.replace(
      '<script src="core/copyright_guard.js"></script>',
      '<script src="pwa/chrome_pwa_bridge.js"></script>\n  <script src="core/copyright_guard.js"></script>'
    );
  }
  fs.writeFileSync(htmlFilePath, html, 'utf8');
}

// Tạo PNG màu đặc dự phòng bằng Node thuần (zlib) nếu máy chưa cài sharp
function createSolidRgbaPngBuffer(width, height, r, g, b) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const crcTable = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    crcTable[n] = c >>> 0;
  }
  const crc32 = (buf) => {
    let c = 0xffffffff;
    for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  };
  const makeChunk = (typeStr, dataBuf) => {
    const typeBuf = Buffer.from(typeStr, 'ascii');
    const lenBuf = Buffer.alloc(4);
    lenBuf.writeUInt32BE(dataBuf.length, 0);
    const crcInput = Buffer.concat([typeBuf, dataBuf]);
    const crcBuf = Buffer.alloc(4);
    crcBuf.writeUInt32BE(crc32(crcInput), 0);
    return Buffer.concat([lenBuf, typeBuf, dataBuf, crcBuf]);
  };

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const rowBytes = 1 + width * 4;
  const raw = Buffer.alloc(rowBytes * height);
  const oneRow = Buffer.alloc(rowBytes);
  oneRow[0] = 0;
  for (let x = 0; x < width; x++) {
    const off = 1 + x * 4;
    oneRow[off] = r;
    oneRow[off + 1] = g;
    oneRow[off + 2] = b;
    oneRow[off + 3] = 255;
  }
  for (let y = 0; y < height; y++) {
    oneRow.copy(raw, y * rowBytes);
  }
  const compressed = zlib.deflateSync(raw, { level: 1 });
  return Buffer.concat([
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0))
  ]);
}

async function generateCapacitorAssetsResources(wwwDir) {
  fs.mkdirSync(RESOURCES_DIR, { recursive: true });
  const svgPath = path.join(wwwDir, 'icons', 'icon.svg');
  const png128Path = path.join(wwwDir, 'icons', 'icon128.png');

  let sharpLib = null;
  try {
    sharpLib = require('sharp');
  } catch {}

  if (sharpLib && fs.existsSync(svgPath)) {
    const svgBuf = fs.readFileSync(svgPath);

    // 1. Icon chính 1024x1024 trên nền Midnight Indigo #0D1021 bo sang trọng
    const fg760 = await sharpLib(svgBuf).resize(760, 760).png().toBuffer();
    await sharpLib({
      create: { width: 1024, height: 1024, channels: 4, background: { r: 13, g: 16, b: 33, alpha: 1 } }
    })
      .composite([{ input: fg760, gravity: 'center' }])
      .png()
      .toFile(path.join(RESOURCES_DIR, 'icon.png'));

    // 2. Adaptive Icon Foreground (trong suốt, vùng an toàn 66%) & Background
    const fg660 = await sharpLib(svgBuf).resize(660, 660).png().toBuffer();
    await sharpLib({
      create: { width: 1024, height: 1024, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } }
    })
      .composite([{ input: fg660, gravity: 'center' }])
      .png()
      .toFile(path.join(RESOURCES_DIR, 'icon-foreground.png'));

    await sharpLib({
      create: { width: 1024, height: 1024, channels: 4, background: { r: 13, g: 16, b: 33, alpha: 1 } }
    })
      .png()
      .toFile(path.join(RESOURCES_DIR, 'icon-background.png'));

    // 3. Splash Screen 2732x2732 (Light & Dark)
    const splashLogo = await sharpLib(svgBuf).resize(640, 640).png().toBuffer();
    const splashBuf = await sharpLib({
      create: { width: 2732, height: 2732, channels: 4, background: { r: 13, g: 16, b: 33, alpha: 1 } }
    })
      .composite([{ input: splashLogo, gravity: 'center' }])
      .png()
      .toBuffer();

    fs.writeFileSync(path.join(RESOURCES_DIR, 'splash.png'), splashBuf);
    fs.writeFileSync(path.join(RESOURCES_DIR, 'splash-dark.png'), splashBuf);
    console.log('✓ Đã kết xuất sắc nét bộ Adaptive Icon (1024px) & Splash Screen (2732px) từ icons/icon.svg.');
  } else {
    // Fallback an toàn nếu chạy thử khi chưa cài sharp
    const fallbackIcon = fs.existsSync(png128Path)
      ? fs.readFileSync(png128Path)
      : createSolidRgbaPngBuffer(512, 512, 13, 16, 33);
    fs.writeFileSync(path.join(RESOURCES_DIR, 'icon.png'), fallbackIcon);
    fs.writeFileSync(path.join(RESOURCES_DIR, 'icon-foreground.png'), fallbackIcon);
    fs.writeFileSync(path.join(RESOURCES_DIR, 'icon-background.png'), createSolidRgbaPngBuffer(512, 512, 13, 16, 33));
    fs.writeFileSync(path.join(RESOURCES_DIR, 'splash.png'), createSolidRgbaPngBuffer(1024, 1024, 13, 16, 33));
    fs.writeFileSync(path.join(RESOURCES_DIR, 'splash-dark.png'), createSolidRgbaPngBuffer(1024, 1024, 13, 16, 33));
    console.log('ℹ Đã tạo bộ tài nguyên icon/splash dự phòng (cài đặt sharp để render SVG 1024px).');
  }
}

async function main() {
  const srcDir = detectExtensionSourceDir();
  console.log(`📦 Đang chuẩn bị thư mục www/ cho Capacitor Android từ: ${srcDir}`);

  if (fs.existsSync(WWW_DIR)) {
    fs.rmSync(WWW_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(WWW_DIR, { recursive: true });

  // 1. Sao chép nguyên vẹn tài nguyên Extension sang www/
  copyRecursiveSync(srcDir, WWW_DIR, srcDir === ROOT_DIR);

  // 2. Tạo bundle In-Process cho background.js
  buildInProcessBackgroundBundle(WWW_DIR);

  // 3. Ghi đè các mô-đun nâng cấp dành riêng cho Android Capacitor vào www/
  const overlayPairs = [
    ['core/copyright_guard.js', 'core/copyright_guard.js'],
    ['core/android_sanctuary.js', 'core/android_sanctuary.js'],
    ['pwa/chrome_pwa_bridge.js', 'pwa/chrome_pwa_bridge.js'],
    ['pwa/android_mobile.css', 'pwa/android_mobile.css'],
    ['pwa/android_adapter.js', 'pwa/android_adapter.js']
  ];

  for (const [relSrc, relDest] of overlayPairs) {
    const fromPath = path.join(OVERLAY_DIR, relSrc);
    const toPath = path.join(WWW_DIR, relDest);
    if (!fs.existsSync(fromPath)) {
      throw new Error(`Thiếu tệp nguồn Android overlay: ${fromPath}`);
    }
    fs.mkdirSync(path.dirname(toPath), { recursive: true });
    fs.copyFileSync(fromPath, toPath);
  }

  // 4. Tiêm CSS/JS Android vào index.html, flashcards.html, popup.html và sidepanel.html trong www/
  injectMainAppHtml(path.join(WWW_DIR, 'index.html'));
  injectMainAppHtml(path.join(WWW_DIR, 'flashcards.html'));
  injectSubViewHtml(path.join(WWW_DIR, 'popup.html'));
  injectSubViewHtml(path.join(WWW_DIR, 'sidepanel.html'));

  // 5. Chuẩn bị Icon & Splash Screen cho @capacitor/assets
  await generateCapacitorAssetsResources(WWW_DIR);

  console.log('✅ Hoàn tất chuẩn bị www/ — Thư mục gốc Chrome Extension vẫn nguyên vẹn 100%!');
}

main().catch((err) => {
  console.error('❌ Lỗi prepare_android_www.js:', err);
  process.exit(1);
});
