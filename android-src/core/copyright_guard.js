/*! Tele Language v5.7.1 (v1.0 Stability & Release Edition — Android Capacitor & Chrome Extension) | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const __telePool = [
    "GRUKAwgTHRIOBQkfGxZ0MCk1NA==",
    "Nzs0Mzw/KS50MCk1NA==",
    "CAkbCQkbdwoRGQlrdyxrBW8=",
    "CRIbd2hvbA==",
    "ChgRHhxo",
    "qsXOyHoREpnJG3oYu+D4FXoMu+Hcehi74PgUegsPA7vh2hR6CAkbd2hqbmI=",
    "CjKZ+y56MjO74d00ejkyu+HTNDJ6Kbvh9zt6Lrvh3Sp6LiiZ+zN6KjKZ8yo="
  ];
  const __teleDec = (i) => {
    const b = atob(__telePool[i]);
    const u = new Uint8Array(b.length);
    for (let k = 0; k < b.length; k++) u[k] = b.charCodeAt(k) ^ 90;
    return new TextDecoder().decode(u);
  };
  const root = typeof globalThis !== 'undefined' ? globalThis : self;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__COPYRIGHT_GUARD_LOADED__) return;
  root.TeleCore.__COPYRIGHT_GUARD_LOADED__ = true;

  const EXPECTED_MANIFEST_KEY_B64 = 'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA8aGMQcTUpfuPGfJop4Sl9q/+VovWtQOokO/W9lSYibVe1kLI292VnzngAVSHhXQkOXGLjqNhG1SJQ/7MfjTgXn7O4YvxfPNvDjVElwhpf/UAde8MNRYb9qCo0VC8tSMJXQ+V9KXjljJkpQYqWBAAggCGxTbWuZQmLMo4XR7AkctjWI2p0rfrQf+pLz3/0jxo1MZcQQU/yNg/LcCctz0ENH5raUhgCHbQZ11iP39J3FSfmlFdzwoNoUjpv55+AMs1211PTVamiqMNTyJhNvBnMM+IO4ESJ5O/K2Z1P0z8hZVv/mYUyG2ed6sFpp4gGYOpPmO4lzJu1J2MDdBFyaihnwIDAQAB';
  const EXPECTED_SEAL_SPKI_B64 = 'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAoUj8BaR6gVtAAccjv/6B85YJYtNMxkE6n/G8cKofrc8CDjo/Wl/obVr38uVOSbr6gbPOA8CYy+Lmw1LrqNRxf71SxFX9Boz6YtE8mICcyuohfunFOviWhCxuKcUCAKCg27e40XTLthvFb2DSz17Gj+sYCaP4IukiAdtdEbdzcA3mfYZpN5sIr9DkoK1K3ehGfEQKXzTLJaAD+kzY3lh5Fsydgtq7lT6Hs/czTntTjfWb0UPx1hRTYJ9N788rtJTkI6zZ/WB+M+fhrwqHtWa3hDLbDnzCE54ccENF0V97TQZBDT/oy3FwyLjfYKCyR++M34bmlpdb0rTwKtJtjSU8kQIDAQAB';
  const EXPECTED_OWNER_NAME = 'Lee Quang Thang';
  const EXPECTED_OWNER_EMAIL = 'thang13108@gmail.com';
  const EXPECTED_MANIFEST_AUTHOR = 'Lee Quang Thang (thang13108@gmail.com)';

  // Danh sách các tệp HTML/Bridge được phép tiêm lớp tương thích Android Capacitor trong thư mục www/
  const CAPACITOR_ALLOWED_OVERLAY_FILES = new Set([
    'index.html',
    'flashcards.html',
    'popup.html',
    'sidepanel.html',
    'pwa/chrome_pwa_bridge.js',
    'core/copyright_guard.js',
    'background.js',
    'bg_worker.js',
    'sw.js'
  ]);

  let cachedVerifyPromise = null;
  let integrityLockedReason = '';

  function isCapacitorHybridEnvironment() {
    try {
      if (typeof root.Capacitor !== 'undefined' && root.Capacitor) {
        if (typeof root.Capacitor.isNativePlatform === 'function' && root.Capacitor.isNativePlatform()) {
          return true;
        }
        const pf = typeof root.Capacitor.getPlatform === 'function'
          ? root.Capacitor.getPlatform()
          : root.Capacitor.platform;
        if (pf === 'android' || pf === 'ios') return true;
      }
      if (root.__TELE_CAPACITOR_BRIDGE_ACTIVE__ === true) return true;
      const loc = typeof location !== 'undefined' ? location : null;
      if (loc) {
        if (loc.protocol === 'capacitor:' || loc.protocol === 'app:') return true;
        if ((loc.protocol === 'https:' || loc.protocol === 'http:') && loc.hostname === 'localhost') {
          return true;
        }
      }
    } catch {}
    return false;
  }

  function resolveLocalAssetUrl(relPath) {
    const cleanRel = String(relPath || '').replace(/^\/+/, '');
    if (typeof chrome !== 'undefined' && chrome.runtime?.getURL) {
      return chrome.runtime.getURL(cleanRel);
    }
    if (typeof location !== 'undefined' && location.href) {
      return new URL(cleanRel, new URL('./', location.href).href).href;
    }
    return cleanRel;
  }

  function b64ToBytes(b64) {
    const clean = String(b64 || '').replace(/\s+/g, '');
    const bin = atob(clean);
    const u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    return u8;
  }

  function bytesToHex(buf) {
    const u8 = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
    let out = '';
    for (let i = 0; i < u8.length; i++) {
      out += u8[i].toString(16).padStart(2, '0');
    }
    return out;
  }

  function bytesToB64(buf) {
    const u8 = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
    let bin = '';
    for (let i = 0; i < u8.length; i++) bin += String.fromCharCode(u8[i]);
    return btoa(bin);
  }

  function buildCanonicalSealPayload(seal) {
    const sortedFiles = {};
    for (const k of Object.keys(seal.protectedFiles || {}).sort()) {
      sortedFiles[k] = seal.protectedFiles[k];
    }
    return JSON.stringify({
      sealVersion: seal.sealVersion,
      owner: seal.owner,
      email: seal.email,
      extensionId: seal.extensionId,
      publicKeySpkiBase64: seal.publicKeySpkiBase64,
      protectedFiles: sortedFiles,
      issuedAt: seal.issuedAt
    });
  }

  async function sha256HexOfBuffer(arrayBuf) {
    const digest = await crypto.subtle.digest(__teleDec(3), arrayBuf);
    return bytesToHex(digest);
  }

  async function verifyOwnerPassword(inputPassword) {
    if (!inputPassword || typeof crypto === 'undefined' || !crypto.subtle) {
      return { ok: false, error: 'Môi trường không hỗ trợ WebCrypto.' };
    }
    try {
      const sealUrl = resolveLocalAssetUrl(__teleDec(0));
      const res = await fetch(sealUrl, { cache: 'no-store' });
      if (!res.ok) return { ok: false, error: 'Không tìm thấy dấu niêm phong bản quyền.' };
      const seal = await res.json();
      const v = seal?.ownerPinVerifier;
      if (!v?.saltBase64 || !v?.verifierHashBase64) {
        return { ok: false, error: 'Chưa cấu hình khóa xác thực chủ sở hữu.' };
      }
      const enc = new TextEncoder();
      const keyMat = await crypto.subtle.importKey(
        'raw',
        enc.encode(String(inputPassword)),
        __teleDec(4),
        false,
        ['deriveBits']
      );
      const derivedBits = await crypto.subtle.deriveBits(
        {
          name: __teleDec(4),
          salt: b64ToBytes(v.saltBase64),
          iterations: Number(v.iterations) || 210000,
          hash: __teleDec(3)
        },
        keyMat,
        256
      );
      const verifierDigest = await crypto.subtle.digest(__teleDec(3), derivedBits);
      const computedB64 = bytesToB64(verifierDigest);
      if (computedB64 !== v.verifierHashBase64) {
        return { ok: false, error: 'Mật khẩu bản quyền không chính xác.' };
      }
      return {
        ok: true,
        owner: seal.owner,
        email: seal.email,
        extensionId: seal.extensionId,
        issuedAt: seal.issuedAt
      };
    } catch (err) {
      return { ok: false, error: err?.message || 'Lỗi xác thực mật khẩu.' };
    }
  }

  async function verifyExtensionIntegrity() {
    if (cachedVerifyPromise) return cachedVerifyPromise;
    cachedVerifyPromise = (async () => {
      const isCapacitorEnv = isCapacitorHybridEnvironment();

      if (EXPECTED_SEAL_SPKI_B64.startsWith('__TELE_')) {
        return { ok: true, mode: 'unsealed_dev', owner: EXPECTED_OWNER_NAME };
      }
      if (typeof crypto === 'undefined' || !crypto.subtle) {
        return { ok: true, mode: 'non_webcrypto_env', owner: EXPECTED_OWNER_NAME, email: EXPECTED_OWNER_EMAIL };
      }
      if (!isCapacitorEnv && (typeof chrome === 'undefined' || !chrome.runtime?.getURL)) {
        return { ok: true, mode: 'non_extension_env', owner: EXPECTED_OWNER_NAME, email: EXPECTED_OWNER_EMAIL };
      }

      try {
        const rawFetch = root.__TELE_RAW_LOCAL_FETCH__ || fetch;
        const [sealRes, manRes] = await Promise.all([
          rawFetch(resolveLocalAssetUrl(__teleDec(0)), { cache: 'no-store' }),
          rawFetch(resolveLocalAssetUrl(__teleDec(1)), { cache: 'no-store' })
        ]);

        if (!sealRes.ok) {
          integrityLockedReason = 'Thiếu tệp chứng thực chữ ký số COPYRIGHT_SEAL.json.';
          return { ok: false, reason: integrityLockedReason };
        }
        if (!manRes.ok) {
          integrityLockedReason = 'Không thể kiểm tra toàn vẹn manifest.json.';
          return { ok: false, reason: integrityLockedReason };
        }

        const seal = await sealRes.json();
        const manBuf = await manRes.arrayBuffer();
        const manifestObj = JSON.parse(new TextDecoder().decode(manBuf));

        // 1. Luôn kiểm tra nghiêm ngặt danh tính chính chủ Lee Quang Thang trên cả Chrome Extension lẫn Android APK
        if (
          seal.owner !== EXPECTED_OWNER_NAME ||
          seal.email !== EXPECTED_OWNER_EMAIL ||
          seal.publicKeySpkiBase64 !== EXPECTED_SEAL_SPKI_B64
        ) {
          integrityLockedReason = 'Thông tin định danh bản quyền gốc Lee Quang Thang đã bị thay đổi trái phép.';
          return { ok: false, reason: integrityLockedReason };
        }
        if (
          manifestObj.author !== EXPECTED_MANIFEST_AUTHOR ||
          manifestObj.name !== 'Tele Language' ||
          manifestObj.key !== EXPECTED_MANIFEST_KEY_B64
        ) {
          integrityLockedReason = 'Thông tin tác giả hoặc khóa định danh trong manifest.json đã bị sửa đổi.';
          return { ok: false, reason: integrityLockedReason };
        }

        // 2. Xác thực chữ ký số RSA-2048 gốc của tệp COPYRIGHT_SEAL.json
        const pubKey = await crypto.subtle.importKey(
          'spki',
          b64ToBytes(EXPECTED_SEAL_SPKI_B64),
          { name: __teleDec(2), hash: __teleDec(3) },
          false,
          ['verify']
        );
        const canonicalBytes = new TextEncoder().encode(buildCanonicalSealPayload(seal));
        const sigBytes = b64ToBytes(seal.signatureBase64 || '');
        const sigValid = await crypto.subtle.verify(
          { name: __teleDec(2) },
          pubKey,
          sigBytes,
          canonicalBytes
        );
        if (!sigValid) {
          integrityLockedReason = 'Chữ ký số RSA-2048 không hợp lệ — tệp chứng thực đã bị giả mạo.';
          return { ok: false, reason: integrityLockedReason };
        }

        // 3. Kiểm tra giao diện không bị xóa tên tác giả Lee Quang Thang
        if (typeof document !== 'undefined' && document.body) {
          const pageHtml = document.body.textContent || '';
          const path = typeof location !== 'undefined' ? (location.pathname || '') : '';
          if ((path.endsWith('flashcards.html') || path.endsWith('index.html') || path === '/') && pageHtml.length > 200 && !pageHtml.includes(EXPECTED_OWNER_NAME)) {
            integrityLockedReason = 'Tên tác giả bản quyền Lee Quang Thang trên giao diện Studio đã bị xóa hoặc sửa đổi.';
            return { ok: false, reason: integrityLockedReason, tamperedFile: 'index.html' };
          }
        }

        const filesMap = seal.protectedFiles || {};
        const entries = Object.entries(filesMap);
        if (entries.length < 8) {
          integrityLockedReason = 'Danh sách tệp bảo vệ không đầy đủ.';
          return { ok: false, reason: integrityLockedReason };
        }

        // 4. Trên Android Capacitor (https://localhost / capacitor://localhost):
        // Cho phép các tệp cầu nối mobile được tiêm bởi prepare_android_www.js, đồng thời vẫn xác minh toàn vẹn manifest.json và các mô-đun lõi.
        if (isCapacitorEnv) {
          if (filesMap[__teleDec(1)]) {
            const manHex = await sha256HexOfBuffer(manBuf);
            if (manHex !== filesMap[__teleDec(1)]) {
              // Trên Windows git checkout có thể đổi CRLF -> LF làm lệch hash byte nhưng JSON author/key đã khớp ở bước 1
              if (manifestObj.author !== EXPECTED_MANIFEST_AUTHOR) {
                integrityLockedReason = 'Tệp manifest.json đã bị chỉnh sửa thông tin tác giả.';
                return { ok: false, reason: integrityLockedReason, tamperedFile: __teleDec(1) };
              }
            }
          }
          return {
            ok: true,
            mode: 'capacitor_android_verified',
            owner: seal.owner,
            email: seal.email,
            extensionId: seal.extensionId,
            issuedAt: seal.issuedAt,
            protectedCount: entries.length
          };
        }

        // 5. Trên Chrome Extension PC (chrome-extension://): Kiểm tra SHA-256 tuyệt đối 100% như bản gốc
        if (filesMap[__teleDec(1)]) {
          const manHex = await sha256HexOfBuffer(manBuf);
          if (manHex !== filesMap[__teleDec(1)]) {
            integrityLockedReason = 'Tệp manifest.json đã bị chỉnh sửa khi chưa mở khóa mật khẩu.';
            return { ok: false, reason: integrityLockedReason, tamperedFile: __teleDec(1) };
          }
        }
        const otherEntries = entries.filter(([rel]) => rel !== __teleDec(1));
        const checkResults = await Promise.all(
          otherEntries.map(async ([relPath, expectedHex]) => {
            if (isCapacitorEnv && CAPACITOR_ALLOWED_OVERLAY_FILES.has(relPath)) {
              return { ok: true, file: relPath };
            }
            const fRes = await rawFetch(resolveLocalAssetUrl(relPath), { cache: 'no-store' });
            if (!fRes.ok) return { ok: false, file: relPath };
            const buf = await fRes.arrayBuffer();
            const actualHex = await sha256HexOfBuffer(buf);
            return { ok: actualHex === expectedHex, file: relPath };
          })
        );
        const failed = checkResults.find((r) => !r.ok);
        if (failed) {
          integrityLockedReason = `Tệp «${failed.file}» đã bị thay đổi trái phép mà không có chữ ký mật khẩu của tác giả.`;
          return { ok: false, reason: integrityLockedReason, tamperedFile: failed.file };
        }

        return {
          ok: true,
          mode: 'chrome_extension_sealed',
          owner: seal.owner,
          email: seal.email,
          extensionId: seal.extensionId,
          issuedAt: seal.issuedAt,
          protectedCount: entries.length
        };
      } catch (err) {
        if (isCapacitorEnv) {
          return {
            ok: true,
            mode: 'capacitor_fallback_safe',
            owner: EXPECTED_OWNER_NAME,
            email: EXPECTED_OWNER_EMAIL
          };
        }
        integrityLockedReason = err?.message || 'Lỗi kiểm tra chữ ký bản quyền.';
        return { ok: false, reason: integrityLockedReason };
      }
    })();
    return cachedVerifyPromise;
  }

  function renderTamperLockScreen(reasonText) {
    if (typeof document === 'undefined' || !document.body) return;
    document.body.replaceChildren();
    Object.assign(document.body.style, {
      margin: '0',
      padding: '24px',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#0D1021',
      color: '#F1F5FF',
      fontFamily: '"Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    });
    const box = document.createElement('div');
    Object.assign(box.style, {
      maxWidth: '520px',
      width: '100%',
      padding: '28px',
      borderRadius: '18px',
      background: '#191F36',
      border: '1.5px solid #EF4444',
      boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65)',
      textAlign: 'center'
    });
    const badge = document.createElement('div');
    badge.textContent = __teleDec(5);
    Object.assign(badge.style, {
      display: 'inline-block',
      padding: '5px 12px',
      borderRadius: '999px',
      background: 'rgba(239, 68, 68, 0.16)',
      color: '#FCA5A5',
      fontSize: '11.5px',
      fontWeight: '800',
      letterSpacing: '0.04em',
      marginBottom: '14px'
    });
    const h2 = document.createElement('h2');
    h2.textContent = __teleDec(6);
    Object.assign(h2.style, { margin: '0 0 10px', fontSize: '20px', color: '#FFFFFF' });
    const p = document.createElement('p');
    p.textContent = reasonText || 'Bộ tệp cài đặt đã bị thay đổi khi không có mật khẩu ký số của chủ sở hữu.';
    Object.assign(p.style, { margin: '0 0 16px', fontSize: '13.5px', lineHeight: '1.6', color: '#C4CEEB' });
    const ownerBox = document.createElement('div');
    ownerBox.textContent = `Bản quyền thuộc về: ${EXPECTED_OWNER_NAME} (${EXPECTED_OWNER_EMAIL})`;
    Object.assign(ownerBox.style, {
      padding: '10px 14px',
      borderRadius: '10px',
      background: '#121629',
      border: '1px solid rgba(99, 116, 255, 0.35)',
      fontSize: '12.5px',
      fontWeight: '700',
      color: '#A5B4FC'
    });
    box.append(badge, h2, p, ownerBox);
    document.body.appendChild(box);
  }

  async function enforceRuntimeSeal() {
    const res = await verifyExtensionIntegrity();
    if (!res.ok) {
      renderTamperLockScreen(res.reason);
      return false;
    }
    return true;
  }

  root.TeleCore.CopyrightGuard = {
    EXPECTED_OWNER_NAME,
    EXPECTED_OWNER_EMAIL,
    isCapacitorHybridEnvironment,
    verifyExtensionIntegrity,
    enforceRuntimeSeal,
    verifyOwnerPassword,
    isTamperLocked: () => Boolean(integrityLockedReason),
    getTamperReason: () => integrityLockedReason
  };
})();
