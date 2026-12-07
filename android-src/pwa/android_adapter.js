/*! Tele Language v1.0 — Android & iOS Native Hardware Adapter (Multi-Touch Haptic/Taptic Keyboard, Native PDF/MP3 Export, Back Button, Share Intent, PROCESS_TEXT & Deep Links) | Copyright (c) Lee Quang Thang (thang13108@gmail.com) */
(() => {
  if (typeof window === 'undefined') return;
  if (window.chrome && window.chrome.runtime && window.location.protocol === 'chrome-extension:') return;
  if (window.__TELE_ANDROID_ADAPTER_LOADED__) return;
  window.__TELE_ANDROID_ADAPTER_LOADED__ = true;

  const getCapPlugin = (name) => {
    try { return window.Capacitor?.Plugins?.[name] || null; } catch { return null; }
  };
  const getCapPlatform = () => {
    try { return window.Capacitor?.getPlatform?.() || ''; } catch { return ''; }
  };
  const isNativeCapacitor = () => {
    try {
      const pf = getCapPlatform();
      return Boolean(window.Capacitor?.isNativePlatform?.() || pf === 'android' || pf === 'ios');
    } catch {
      return false;
    }
  };

  function showMobileToast(text, durationMs = 2400) {
    const prev = document.getElementById('teleAndroidToastBanner');
    if (prev) prev.remove();
    const el = document.createElement('div');
    el.id = 'teleAndroidToastBanner';
    el.className = 'tele-android-toast';
    el.textContent = text;
    document.body.appendChild(el);
    setTimeout(() => { try { el.remove(); } catch {} }, durationMs);
  }

  function triggerKeyHaptic(duration = 12) {
    try {
      const haptics = getCapPlugin('Haptics');
      const pf = getCapPlatform();
      // Trên iPhone dùng Taptic Engine impact LIGHT siêu sắc nét (1ms), trên Android dùng vibrate 12ms
      if (pf === 'ios' && haptics && typeof haptics.impact === 'function') {
        haptics.impact({ style: 'LIGHT' }).catch(() => {});
        return;
      }
      if (haptics && typeof haptics.vibrate === 'function') {
        haptics.vibrate({ duration }).catch(() => {});
        return;
      }
      if (navigator.vibrate) navigator.vibrate(duration);
    } catch {}
  }

  // ============================================================================
  // 1. MULTI-TOUCH VIRTUAL KEYBOARD + TAPTIC/HAPTIC CHO CORE/TYPING_GAME.JS
  // ============================================================================
  const KEY_LABEL_TO_CHAR = {
    'space — tele studio bar': ' ',
    'space': ' ',
    'enter ↵': '\n',
    'enter': '\n',
    'tab': '\t'
  };

  let virtualShiftActive = false;

  function enhanceTypingStudioTouch() {
    const typingMount = document.getElementById('typingStudioMount');
    if (!typingMount) return;

    const bindTouchToKeyboard = () => {
      const hiddenInput = typingMount.querySelector('.tele-ty-hidden-input');
      const kbBoard = typingMount.querySelector('.tele-mech-keyboard');
      if (!hiddenInput || !kbBoard) return;

      if (!hiddenInput.dataset.teleAndroidInputGuarded) {
        hiddenInput.dataset.teleAndroidInputGuarded = '1';
        hiddenInput.setAttribute('inputmode', 'none');

        const toolbar = typingMount.querySelector('.tele-ty-toolbar-card .tele-explore-filter-row:last-child');
        if (toolbar && !toolbar.querySelector('.tele-os-kb-toggle')) {
          const toggleOsKbBtn = document.createElement('button');
          toggleOsKbBtn.type = 'button';
          toggleOsKbBtn.className = 'outline-action-btn tele-os-kb-toggle';
          toggleOsKbBtn.style.cssText = 'padding:5px 11px;font-size:12px;';
          toggleOsKbBtn.textContent = '📱 Phím máy: Tắt';
          toggleOsKbBtn.addEventListener('click', () => {
            const cur = hiddenInput.getAttribute('inputmode');
            const enableOs = cur === 'none';
            hiddenInput.setAttribute('inputmode', enableOs ? 'text' : 'none');
            toggleOsKbBtn.textContent = enableOs ? '📱 Phím máy: Bật' : '📱 Phím máy: Tắt';
            toggleOsKbBtn.classList.toggle('active', enableOs);
            if (enableOs) hiddenInput.focus();
          });
          toolbar.appendChild(toggleOsKbBtn);
        }

        const firstRow = kbBoard.querySelector('.tele-kb-row');
        if (firstRow && !firstRow.querySelector('[data-tele-virtual-key="Backspace"]')) {
          const bsCap = document.createElement('div');
          bsCap.className = 'tele-keycap zone-rp';
          bsCap.style.flex = '1.5';
          bsCap.dataset.teleVirtualKey = 'Backspace';
          bsCap.innerHTML = '<span>⌫</span>';
          firstRow.appendChild(bsCap);
        }
      }

      if (kbBoard.dataset.teleTouchBound) return;
      kbBoard.dataset.teleTouchBound = '1';

      kbBoard.addEventListener('pointerdown', (ev) => {
        const cap = ev.target.closest('.tele-keycap');
        if (!cap) return;
        ev.preventDefault();
        ev.stopPropagation();

        triggerKeyHaptic(12);
        cap.classList.add('pressed');
        setTimeout(() => cap.classList.remove('pressed'), 95);

        const rawLabel = String(cap.dataset.teleVirtualKey || cap.querySelector('span')?.textContent || '').trim();
        if (!rawLabel) return;
        const low = rawLabel.toLowerCase();

        if (low === 'shift' || low === 'caps') {
          virtualShiftActive = !virtualShiftActive;
          kbBoard.classList.toggle('shift-held', virtualShiftActive);
          return;
        }
        if (low === 'ctrl' || low === 'alt' || low === 'tab') return;
        if (rawLabel === 'Backspace' || rawLabel === '⌫') {
          hiddenInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', code: 'Backspace', bubbles: true, cancelable: true }));
          return;
        }
        if (low.startsWith('enter')) {
          hiddenInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', bubbles: true, cancelable: true }));
          return;
        }

        let ch = KEY_LABEL_TO_CHAR[low] || rawLabel;
        if (ch.length === 1 && /[a-z]/i.test(ch)) {
          ch = virtualShiftActive ? ch.toUpperCase() : ch.toLowerCase();
          if (virtualShiftActive) {
            virtualShiftActive = false;
            kbBoard.classList.remove('shift-held');
          }
        }

        hiddenInput.value = ch;
        hiddenInput.dispatchEvent(new Event('input', { bubbles: true }));
      }, { passive: false });
    };

    bindTouchToKeyboard();
    const obs = new MutationObserver(bindTouchToKeyboard);
    obs.observe(typingMount, { childList: true, subtree: true });
  }

  // ============================================================================
  // 2. XUẤT CHỨNG CHỈ PDF/HTML & FILE ÂM THANH TTS .MP3 NATIVE (ANDROID & IOS)
  // ============================================================================
  const trackedBlobMap = new Map();
  const origCreateObjectURL = URL.createObjectURL.bind(URL);
  URL.createObjectURL = function (obj) {
    const url = origCreateObjectURL(obj);
    if (obj instanceof Blob) {
      trackedBlobMap.set(url, obj);
      setTimeout(() => trackedBlobMap.delete(url), 180000);
    }
    return url;
  };

  function arrayBufferToBase64(buffer) {
    const bytes = new Uint8Array(buffer);
    let binary = '';
    const chunkSize = 0x8000;
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
  }

  async function saveAndShareBlobNative(blob, suggestedFilename) {
    const fsPlugin = getCapPlugin('Filesystem');
    const sharePlugin = getCapPlugin('Share');
    if (!isNativeCapacitor() || !fsPlugin) return false;

    try {
      const cleanName = String(suggestedFilename || `Tele-Language-${Date.now()}.bin`).replace(/[^a-zA-Z0-9._-]/g, '_');
      const ab = await blob.arrayBuffer();
      const b64 = arrayBufferToBase64(ab);

      const writeRes = await fsPlugin.writeFile({
        path: cleanName,
        data: b64,
        directory: 'CACHE'
      });

      // Lưu bản sao cố định vào thư mục Documents (trên iPhone hiện trực tiếp trong app "Tệp -> Trên iPhone của tôi -> Tele Language")
      try {
        await fsPlugin.writeFile({
          path: `TeleLanguage/${cleanName}`,
          data: b64,
          directory: 'DOCUMENTS',
          recursive: true
        });
      } catch {}

      showMobileToast(`✓ Đã xuất tệp: ${cleanName}`);

      if (sharePlugin && typeof sharePlugin.share === 'function' && writeRes?.uri) {
        await sharePlugin.share({
          title: cleanName,
          text: `Tệp xuất từ Tele Language v1.0 (${cleanName})`,
          url: writeRes.uri,
          dialogTitle: 'Lưu hoặc Chia sẻ tệp Tele Language'
        });
      }
      return true;
    } catch (err) {
      showMobileToast(`⚠️ Không thể lưu tệp: ${err?.message || 'Lỗi Filesystem'}`);
      return false;
    }
  }

  const origAnchorClick = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    const dlName = this.getAttribute('download');
    const href = this.getAttribute('href') || this.href || '';
    if (isNativeCapacitor() && dlName && href.startsWith('blob:')) {
      const blob = trackedBlobMap.get(href);
      if (blob) {
        saveAndShareBlobNative(blob, dlName);
        return;
      }
      fetch(href)
        .then((r) => r.blob())
        .then((b) => saveAndShareBlobNative(b, dlName))
        .catch(() => origAnchorClick.call(this));
      return;
    }
    return origAnchorClick.call(this);
  };

  async function openNativePrintablePreviewSheet(htmlString, docTitle = 'Tele-Language-Certificate') {
    const existing = document.getElementById('teleNativeDocPreviewModal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'teleNativeDocPreviewModal';
    modal.className = 'tele-native-doc-modal';
    modal.innerHTML = `
      <div class="tele-native-doc-bar">
        <strong style="font-size:13.5px;">🏆 Xem trước &amp; Xuất Chứng Chỉ / Đề PDF (A4)</strong>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" id="teleNativePrintPdfBtn" class="emerald-action-btn" style="min-height:38px;padding:0 12px;font-size:12.5px;">🖨️ In / Lưu PDF</button>
          <button type="button" id="teleNativeShareHtmlBtn" class="outline-action-btn" style="min-height:38px;padding:0 12px;font-size:12.5px;color:#fff;border-color:rgba(255,255,255,0.3);">📤 Lưu vào Tệp</button>
          <button type="button" id="teleNativeCloseDocBtn" class="icon-square-btn" style="min-width:38px;min-height:38px;width:38px;height:38px;color:#fff;">✕</button>
        </div>
      </div>
      <iframe id="teleNativeDocIframe" class="tele-native-doc-frame" title="Document Preview"></iframe>
    `;
    document.body.appendChild(modal);

    const frame = modal.querySelector('#teleNativeDocIframe');
    frame.srcdoc = htmlString;

    modal.querySelector('#teleNativeCloseDocBtn')?.addEventListener('click', () => modal.remove());
    modal.querySelector('#teleNativePrintPdfBtn')?.addEventListener('click', async () => {
      const teleNative = getCapPlugin('TeleNative');
      if (getCapPlatform() === 'android' && teleNative && typeof teleNative.printHtml === 'function') {
        await teleNative.printHtml({ html: htmlString, jobName: docTitle });
      } else {
        try {
          frame.contentWindow?.focus();
          frame.contentWindow?.print();
        } catch {
          const safeSlug = docTitle.replace(/[^a-zA-Z0-9_-]/g, '_') || 'Tele-Language-Certificate';
          await saveAndShareBlobNative(new Blob([htmlString], { type: 'text/html;charset=utf-8' }), `${safeSlug}.html`);
        }
      }
    });
    modal.querySelector('#teleNativeShareHtmlBtn')?.addEventListener('click', async () => {
      const safeSlug = docTitle.replace(/[^a-zA-Z0-9_-]/g, '_') || 'Tele-Language-Certificate';
      const blob = new Blob([htmlString], { type: 'text/html;charset=utf-8' });
      await saveAndShareBlobNative(blob, `${safeSlug}.html`);
    });
  }

  const origWindowOpen = window.open.bind(window);
  window.open = function (url, target, features) {
    const urlStr = String(url || '');
    if (urlStr.startsWith('blob:')) {
      const blob = trackedBlobMap.get(urlStr);
      if (blob && String(blob.type || '').includes('text/html')) {
        blob.text().then((html) => {
          const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
          openNativePrintablePreviewSheet(html, titleMatch ? titleMatch[1] : 'Tele-Language-Document');
        });
        return null;
      }
    }
    if (isNativeCapacitor() && /^https?:\/\//i.test(urlStr) && window.TeleCore?.AndroidSanctuary?.openExternalUrlInSanctuary) {
      window.TeleCore.AndroidSanctuary.openExternalUrlInSanctuary(urlStr);
      return null;
    }
    return origWindowOpen(url, target, features);
  };

  const origWindowPrint = window.print ? window.print.bind(window) : () => {};
  window.print = function () {
    const teleNative = getCapPlugin('TeleNative');
    if (getCapPlatform() === 'android' && teleNative && typeof teleNative.printCurrentWebView === 'function') {
      teleNative.printCurrentWebView({ jobName: document.title || 'Tele-Language-Print' }).catch(() => {});
      return;
    }
    origWindowPrint();
  };

  // ============================================================================
  // 3. NÚT BACK VẬT LÝ ANDROID & VUỐT CẠNH TRÁI MỞ MENU (ANDROID & IOS)
  // ============================================================================
  let lastBackExitTapMs = 0;

  function handleHardwareBackAction() {
    const docModal = document.getElementById('teleNativeDocPreviewModal');
    if (docModal) { docModal.remove(); return; }

    const honorBackdrop = document.getElementById('teleHonorCertBackdrop');
    if (honorBackdrop) { honorBackdrop.remove(); return; }

    if (window.TeleCore?.AndroidSanctuary?.isQuickDrawerOpen?.()) {
      window.TeleCore.AndroidSanctuary.closeQuickDrawer();
      return;
    }

    const actionModal = document.getElementById('actionModal');
    if (actionModal && !actionModal.classList.contains('hidden')) {
      document.getElementById('closeModalBtn')?.click();
      actionModal.classList.add('hidden');
      return;
    }

    const cornerDrawer = document.getElementById('cornerLookupDrawer');
    if (cornerDrawer && !cornerDrawer.classList.contains('hidden')) {
      document.getElementById('cornerLookupCloseBtn')?.click();
      cornerDrawer.classList.add('hidden');
      return;
    }

    if (document.body.classList.contains('ios-drawer-open') || document.body.classList.contains('android-drawer-open')) {
      document.body.classList.remove('ios-drawer-open', 'android-drawer-open');
      return;
    }

    if (window.TeleCore?.AndroidSanctuary?.canWebReaderGoBack?.()) {
      window.TeleCore.AndroidSanctuary.goBackInWebReader();
      return;
    }

    const activeHomeBtn = document.querySelector('#sidebarNavMenu .sb-nav-item[data-pillar="today"]');
    const isAtHome = activeHomeBtn?.classList.contains('active') && !window.TeleCore?.AndroidSanctuary?.isSanctuaryActive?.();
    if (!isAtHome && activeHomeBtn) {
      window.TeleCore?.AndroidSanctuary?.deactivateSanctuaryTab?.();
      activeHomeBtn.click();
      return;
    }

    const now = Date.now();
    if (now - lastBackExitTapMs < 2000) {
      const appPlugin = getCapPlugin('App');
      if (appPlugin?.minimizeApp) appPlugin.minimizeApp().catch(() => {});
      else if (appPlugin?.exitApp) appPlugin.exitApp().catch(() => {});
    } else {
      lastBackExitTapMs = now;
      showMobileToast('Nhấn Back lần nữa để thoát Tele Language', 1800);
    }
  }

  // ============================================================================
  // 4. INTENT ANDROID + DEEP LINK ĐA NỀN TẢNG (ANDROID & IPHONE SHORTCUTS)
  //    - telelanguage://auth-callback#access_token=...
  //    - telelanguage://open?url=https://youtu.be/...
  //    - telelanguage://lookup?text=serendipity
  // ============================================================================
  function openCornerDeepLookupWithWord(rawText) {
    const clean = String(rawText || '').trim();
    if (!clean) return;

    if (clean.length > 65 || /\b[A-D][.)]\s+/.test(clean)) {
      window.TeleCore?.AndroidSanctuary?.openQuickDrawer?.('sidepanel', clean);
      return;
    }

    const drawer = document.getElementById('cornerLookupDrawer');
    const inp = document.getElementById('cornerLookupInput');
    const goBtn = document.getElementById('cornerLookupBtn');
    if (drawer && inp && goBtn) {
      drawer.classList.remove('hidden');
      inp.value = clean;
      goBtn.click();
      if (window.TeleCore?.VoiceStudio?.speakTextSmart) {
        window.TeleCore.VoiceStudio.speakTextSmart(clean, { lang: 'en-US' });
      } else {
        window.chrome?.tts?.speak?.(clean, { lang: 'en-US' });
      }
      showMobileToast(`🔍 Đang tra từ: "${clean}"`);
    } else {
      window.TeleCore?.AndroidSanctuary?.openQuickDrawer?.('sidepanel', clean);
    }
  }

  async function handleCustomSchemeDeepLink(urlStr) {
    try {
      const raw = String(urlStr || '').trim();
      const u = new URL(raw.replace('#', '?'));
      const hostOrPath = (u.hostname || u.pathname || '').replace(/^\/+/, '').toLowerCase();

      // 1. iPhone Shortcut Share YouTube / Web URL: telelanguage://open?url=...
      if (hostOrPath.startsWith('open')) {
        const targetUrl = u.searchParams.get('url') || u.searchParams.get('q') || '';
        if (targetUrl) {
          routeIncomingNativeIntent({ kind: 'SEND', text: targetUrl, url: targetUrl });
        }
        return;
      }

      // 2. iPhone Shortcut Tra từ nhanh: telelanguage://lookup?text=...
      if (hostOrPath.startsWith('lookup')) {
        const word = u.searchParams.get('text') || u.searchParams.get('q') || '';
        if (word) openCornerDeepLookupWithWord(word);
        return;
      }

      // 3. Supabase OAuth Callback: telelanguage://auth-callback
      const accessToken = u.searchParams.get('access_token') || '';
      const refreshToken = u.searchParams.get('refresh_token') || '';
      const expiresIn = Number(u.searchParams.get('expires_in') || 3600);

      if (accessToken && refreshToken) {
        const now = Date.now();
        let userId = '';
        let email = u.searchParams.get('email') || 'oauth_user@telelang.app';
        try {
          const jwtPayload = JSON.parse(atob(accessToken.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
          userId = jwtPayload.sub || '';
          email = jwtPayload.email || email;
        } catch {}

        if (userId) {
          await window.chrome.storage.local.set({
            teleCloudAuthV1: {
              userId,
              email,
              username: email.split('@')[0],
              displayUsername: email.split('@')[0],
              isVirtualEmail: email.endsWith('@telelang.app'),
              accessToken,
              refreshToken,
              expiresAtMs: now + expiresIn * 1000,
              loggedInAtMs: now,
              lastActiveAtMs: now,
              lastSyncAtMs: 0,
              needsReauth: false
            }
          });
          await window.chrome.runtime.sendMessage({ type: 'CLOUD_SYNC_NOW', reason: 'mobile_oauth_deeplink' });
          showMobileToast('☁ Đã đăng nhập & đồng bộ tài khoản đám mây thành công!');
        }
      }
    } catch (err) {
      console.warn('[TeleMobile] Deep link parse error:', err);
    }
  }

  function routeIncomingNativeIntent(payload) {
    if (!payload || typeof payload !== 'object') return;
    const kind = String(payload.kind || '').toUpperCase();
    const text = String(payload.text || '').trim();
    const url = String(payload.url || '').trim();

    if (kind === 'VIEW' && (url.startsWith('telelanguage://') || text.startsWith('telelanguage://'))) {
      handleCustomSchemeDeepLink(url || text);
      return;
    }

    if (kind === 'PROCESS_TEXT' && text) {
      openCornerDeepLookupWithWord(text);
      return;
    }

    if (kind === 'SEND') {
      const combined = `${url} ${text}`.trim();
      const urlMatch = combined.match(/https?:\/\/[^\s"'<>]+/i);
      if (urlMatch) {
        showMobileToast('🌐 Đang mở liên kết chia sẻ trong Tele Language...');
        window.TeleCore?.AndroidSanctuary?.openExternalUrlInSanctuary?.(urlMatch[0]);
        return;
      }
      if (text) openCornerDeepLookupWithWord(text);
    }
  }

  function setupEdgeSwipeDrawerGesture() {
    let startX = 0;
    let startY = 0;
    let trackingEdge = false;

    document.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      trackingEdge = startX <= 22 && !document.body.classList.contains('ios-drawer-open');
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
      if (!trackingEdge || !e.changedTouches.length) return;
      trackingEdge = false;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = Math.abs(e.changedTouches[0].clientY - startY);
      if (dx > 58 && dy < 45) {
        document.body.classList.add('ios-drawer-open', 'android-drawer-open');
      }
    }, { passive: true });
  }

  document.addEventListener('DOMContentLoaded', async () => {
    enhanceTypingStudioTouch();
    setupEdgeSwipeDrawerGesture();

    const appPlugin = getCapPlugin('App');
    if (appPlugin && typeof appPlugin.addListener === 'function') {
      appPlugin.addListener('backButton', () => handleHardwareBackAction());
      appPlugin.addListener('appUrlOpen', (data) => {
        if (data?.url) {
          if (data.url.startsWith('telelanguage://')) handleCustomSchemeDeepLink(data.url);
          else routeIncomingNativeIntent({ kind: 'SEND', url: data.url });
        }
      });
    }

    window.addEventListener('teleNativeIntent', (ev) => {
      try {
        const data = typeof ev.detail === 'string' ? JSON.parse(ev.detail) : ev.detail;
        routeIncomingNativeIntent(data);
      } catch {}
    });

    const teleNative = getCapPlugin('TeleNative');
    if (getCapPlatform() === 'android' && teleNative && typeof teleNative.consumePendingIntent === 'function') {
      setTimeout(async () => {
        try {
          const pending = await teleNative.consumePendingIntent();
          if (pending?.hasIntent) routeIncomingNativeIntent(pending);
        } catch {}
      }, 450);
    }

    const statusBar = getCapPlugin('StatusBar');
    if (isNativeCapacitor() && statusBar) {
      try {
        if (getCapPlatform() === 'android') {
          statusBar.setOverlaysWebView({ overlay: false }).catch(() => {});
          statusBar.setBackgroundColor({ color: '#0D1021' }).catch(() => {});
        }
      } catch {}
    }
  });
})();
