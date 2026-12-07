/*! Tele Language v1.0 (Build 5.7.1) — Full Chrome Extension Runtime Emulator & Capacitor 6 Native Bridge | Copyright (c) Lee Quang Thang (thang13108@gmail.com) */
(() => {
  if (typeof window === 'undefined') return;
  if (window.chrome && window.chrome.runtime && window.location.protocol === 'chrome-extension:') {
    return;
  }
  if (window.__TELE_CAPACITOR_BRIDGE_ACTIVE__) return;
  window.__TELE_CAPACITOR_BRIDGE_ACTIVE__ = true;

  try {
    if (
      window.parent &&
      window.parent !== window &&
      window.parent.__TELE_CAPACITOR_BRIDGE_ACTIVE__ &&
      window.parent.chrome?.runtime?.sendMessage
    ) {
      window.chrome = window.parent.chrome;
      window.__TELE_RAW_LOCAL_FETCH__ = window.parent.__TELE_RAW_LOCAL_FETCH__ || window.fetch.bind(window);
      return;
    }
  } catch {}

  const ROOT_URL = new URL('./', window.location.href).href;
  const EXTENSION_FIXED_ID = 'fojkkfgjpiemiaidacgiagdpcjhhdnpg';
  const DB_NAME = 'tele_pwa_chrome_storage_v1';
  const LEGACY_STORE = 'kv';
  const GRANULAR_STORE = 'kv_items_v2';
  const DB_VERSION = 2;
  const STORAGE_BUS_NAME = 'tele_chrome_storage_bus_v1';

  const FAST_PREF_KEYS = new Set([
    'theme',
    'targetLang',
    'extensionEnabled',
    'cefrFilter',
    'phraseChunkingEnabled',
    'directSubTranslate',
    'doubleClickTranslate',
    'selectionTooltip',
    'highlightSavedWords',
    'pauseOnSubLookup',
    'blindListeningMode',
    'userLearningProfile',
    'deskCustomization',
    'subtitleStyleConfig',
    'smartTimerState',
    'teleVoiceStudioPrefsV1',
    'teleCloudAuthV1',
    'teleCloudSyncStatusV1',
    'aiProvider',
    'aiModel',
    'aiBaseUrl',
    '__teleMetaV54',
    '__teleDeviceIdV54'
  ]);

  const isNativeCapacitor = () => {
    try {
      const pf = window.Capacitor?.getPlatform?.();
      return Boolean(window.Capacitor?.isNativePlatform?.() || pf === 'android' || pf === 'ios');
    } catch {
      return false;
    }
  };

  const getCapPlugin = (name) => {
    try {
      return window.Capacitor?.Plugins?.[name] || null;
    } catch {
      return null;
    }
  };

  // ============================================================================
  // 1. ZERO-LATENCY AUDIOCONTEXT UNLOCKER (0ms)
  // ============================================================================
  const trackedAudioContexts = new Set();
  const NativeAudioCtx = window.AudioContext || window.webkitAudioContext;
  if (NativeAudioCtx && !NativeAudioCtx.__teleWrapped) {
    const PatchedAudioContext = function (...args) {
      const ctx = new NativeAudioCtx(...args);
      trackedAudioContexts.add(ctx);
      return ctx;
    };
    PatchedAudioContext.prototype = NativeAudioCtx.prototype;
    Object.setPrototypeOf(PatchedAudioContext, NativeAudioCtx);
    PatchedAudioContext.__teleWrapped = true;
    window.AudioContext = PatchedAudioContext;
    if (window.webkitAudioContext) window.webkitAudioContext = PatchedAudioContext;
  }

  let audioUnlockedOnce = false;
  function unlockAllWebAudio() {
    try {
      if (!audioUnlockedOnce && NativeAudioCtx) {
        audioUnlockedOnce = true;
        const warmCtx = new window.AudioContext();
        const buf = warmCtx.createBuffer(1, 1, 22050);
        const src = warmCtx.createBufferSource();
        src.buffer = buf;
        src.connect(warmCtx.destination);
        if (typeof src.start === 'function') src.start(0);
        if (warmCtx.state === 'suspended') warmCtx.resume().catch(() => {});
      }
      for (const ctx of trackedAudioContexts) {
        if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
      }
    } catch {}
  }

  window.addEventListener('touchstart', unlockAllWebAudio, { capture: true, passive: true });
  window.addEventListener('pointerdown', unlockAllWebAudio, { capture: true, passive: true });
  window.addEventListener('keydown', unlockAllWebAudio, { capture: true, passive: true });

  // ============================================================================
  // 2. HYBRID FAST FETCH + CAPACITOR NATIVE HTTP CORS BYPASS
  //    (Ưu tiên Chromium C++ fetch cho API có CORS như GTX/Supabase để không bao giờ
  //     bị mã hóa kép tham số q=..., và tự động dùng CapacitorHttp cho YouTube/Báo chí!)
  // ============================================================================
  const rawBrowserFetch = window.fetch.bind(window);
  window.__TELE_RAW_LOCAL_FETCH__ = rawBrowserFetch;

  function base64ToUint8Array(b64) {
    const clean = String(b64 || '').replace(/^data:[^;]+;base64,/, '').replace(/\s+/g, '');
    const bin = atob(clean);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function isLocalOrBlobUrl(urlStr) {
    if (!urlStr) return true;
    if (urlStr.startsWith('blob:') || urlStr.startsWith('data:') || urlStr.startsWith('capacitor:')) return true;
    if (!/^https?:\/\//i.test(urlStr)) return true;
    if (urlStr.startsWith(ROOT_URL)) return true;
    try {
      const u = new URL(urlStr);
      if (u.hostname === 'localhost' || u.hostname === '127.0.0.1') return true;
    } catch {}
    return false;
  }

  // Các API đã mở sẵn CORS: gọi trực tiếp bằng WebView C++ fetch nhanh gấp 10 lần và không bị sửa query string!
  function isCorsFriendlyApi(urlStr) {
    return (
      urlStr.includes('.supabase.co/') ||
      urlStr.includes('translate.googleapis.com/translate_a/') ||
      urlStr.includes('api.dictionaryapi.dev/') ||
      urlStr.includes('api.datamuse.com/') ||
      urlStr.includes('api.mymemory.translated.net/') ||
      urlStr.includes('generativelanguage.googleapis.com/') ||
      urlStr.includes('api.openai.com/') ||
      urlStr.includes('nominatim.openstreetmap.org/') ||
      urlStr.includes('en.wikipedia.org/w/api.php') ||
      urlStr.includes('commons.wikimedia.org/w/api.php')
    );
  }

  function looksLikeBinaryRequest(urlStr, headersObj = {}) {
    const low = urlStr.toLowerCase();
    if (
      low.includes('translate_tts') ||
      /\.(mp3|wav|ogg|m4a|aac|webm|png|jpe?g|webp|gif|woff2?|ttf|otf)(\?|$)/i.test(low)
    ) {
      return true;
    }
    const accept = String(headersObj.Accept || headersObj.accept || '').toLowerCase();
    return accept.includes('audio/') || accept.includes('image/') || accept.includes('application/octet-stream');
  }

  async function fetchViaCapacitorHttpPlugin(urlStr, input, init = {}) {
    const capHttp = getCapPlugin('CapacitorHttp');
    if (!isNativeCapacitor() || !capHttp || typeof capHttp.request !== 'function') {
      return rawBrowserFetch(input, init);
    }

    const method = String(init?.method || (typeof input === 'object' && input?.method) || 'GET').toUpperCase();
    const rawHeaders = init?.headers || (typeof input === 'object' ? input.headers : undefined) || {};
    const headers = {};
    if (rawHeaders instanceof Headers) {
      rawHeaders.forEach((v, k) => { headers[k] = v; });
    } else if (Array.isArray(rawHeaders)) {
      for (const [k, v] of rawHeaders) headers[k] = v;
    } else if (typeof rawHeaders === 'object') {
      Object.assign(headers, rawHeaders);
    }

    if (!headers['User-Agent'] && !headers['user-agent']) {
      if (urlStr.includes('youtube.com') && !urlStr.includes('youtubei/v1/player')) {
        headers['User-Agent'] = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
        headers['Accept-Language'] = 'en-US,en;q=0.9,vi;q=0.8';
      }
    }

    const wantBinary = looksLikeBinaryRequest(urlStr, headers);
    let reqData = undefined;
    if (init?.body !== undefined && init?.body !== null && method !== 'GET' && method !== 'HEAD') {
      if (typeof init.body === 'string') {
        const ct = String(headers['Content-Type'] || headers['content-type'] || '').toLowerCase();
        if (ct.includes('application/json')) {
          try { reqData = JSON.parse(init.body); } catch { reqData = init.body; }
        } else {
          reqData = init.body;
        }
      } else if (init.body instanceof URLSearchParams) {
        reqData = init.body.toString();
      } else {
        reqData = init.body;
      }
    }

    const res = await capHttp.request({
      url: urlStr,
      method,
      headers,
      data: reqData,
      responseType: wantBinary ? 'arraybuffer' : 'text',
      connectTimeout: 15000,
      readTimeout: 20000
    });

    const resHeaders = new Headers();
    if (res?.headers && typeof res.headers === 'object') {
      for (const [hk, hv] of Object.entries(res.headers)) {
        if (hv !== undefined && hv !== null) {
          try { resHeaders.set(hk, Array.isArray(hv) ? hv.join(', ') : String(hv)); } catch {}
        }
      }
    }

    const status = Number(res?.status) || 200;
    if (wantBinary && typeof res?.data === 'string') {
      const bytes = base64ToUint8Array(res.data);
      return new Response(bytes.buffer, { status, headers: resHeaders });
    }

    let bodyPayload = '';
    if (typeof res?.data === 'string') {
      bodyPayload = res.data;
    } else if (res?.data !== undefined && res?.data !== null) {
      bodyPayload = JSON.stringify(res.data);
      if (!resHeaders.has('Content-Type')) {
        resHeaders.set('Content-Type', 'application/json; charset=utf-8');
      }
    }
    return new Response(bodyPayload, { status, headers: resHeaders });
  }

  async function gtxFallbackViaMyMemory(urlStr) {
    const u = new URL(urlStr);
    const q = u.searchParams.get('q') || '';
    const sl = u.searchParams.get('sl') || 'en';
    const tl = u.searchParams.get('tl') || 'vi';
    const pair = `${sl === 'auto' ? 'en' : sl}|${tl}`;
    const fbRes = await rawBrowserFetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=${encodeURIComponent(pair)}`
    );
    const fbJson = await fbRes.json();
    const trText = fbJson?.responseData?.translatedText || q;
    const gtxShape = [[[trText, q, null, null, 10]], null, sl === 'auto' ? 'en' : sl];
    return new Response(JSON.stringify(gtxShape), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  async function nativeCorsFreeFetch(input, init = {}) {
    const urlStr = typeof input === 'string' ? input : (input?.url || String(input));
    if (isLocalOrBlobUrl(urlStr)) {
      return rawBrowserFetch(input, init);
    }

    // 1. Với API có sẵn CORS (Google Translate GTX, Supabase, Dictionary...), dùng thẳng C++ fetch siêu tốc
    if (isCorsFriendlyApi(urlStr)) {
      try {
        const directRes = await rawBrowserFetch(input, init);
        if (directRes.ok || directRes.status < 500) return directRes;
      } catch {}
    }

    // 2. Với YouTube (watch, timedtext, innertube), translate_tts, BBC, Wikipedia HTML... đi thẳng qua Native Android HTTP!
    if (isNativeCapacitor()) {
      try {
        return await fetchViaCapacitorHttpPlugin(urlStr, input, init);
      } catch (err) {
        if (urlStr.includes('translate.googleapis.com/translate_a/single')) {
          return gtxFallbackViaMyMemory(urlStr);
        }
        return rawBrowserFetch(input, init);
      }
    }

    try {
      return await rawBrowserFetch(input, init);
    } catch (err) {
      if (urlStr.includes('translate.googleapis.com/translate_a/single')) {
        return gtxFallbackViaMyMemory(urlStr);
      }
      throw err;
    }
  }

  window.fetch = nativeCorsFreeFetch;
  window.__TELE_NATIVE_FETCH__ = nativeCorsFreeFetch;

  // ============================================================================
  // 3. HAI TẦNG LƯU TRỮ: INDEXEDDB (>50MB) + @CAPACITOR/PREFERENCES
  // ============================================================================
  let dbPromise = null;
  const memCache = { local: null, sync: null, session: {} };
  const hydrationPromises = {};

  function openDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(LEGACY_STORE)) db.createObjectStore(LEGACY_STORE);
        if (!db.objectStoreNames.contains(GRANULAR_STORE)) db.createObjectStore(GRANULAR_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => { dbPromise = null; reject(req.error); };
    });
    return dbPromise;
  }

  async function readFastPrefsBootstrap() {
    const prefs = getCapPlugin('Preferences');
    if (!prefs || typeof prefs.get !== 'function') return {};
    const out = {};
    await Promise.all(
      Array.from(FAST_PREF_KEYS).map(async (k) => {
        try {
          const r = await prefs.get({ key: `tele_fast_${k}` });
          if (r && typeof r.value === 'string') out[k] = JSON.parse(r.value);
        } catch {}
      })
    );
    return out;
  }

  function syncFastPrefsInBackground(ns, patch, removedKeys = []) {
    if (ns !== 'local') return;
    const prefs = getCapPlugin('Preferences');
    if (!prefs) return;
    if (patch && typeof patch === 'object') {
      for (const [k, v] of Object.entries(patch)) {
        if (FAST_PREF_KEYS.has(k)) {
          try {
            const serialized = JSON.stringify(v);
            if (serialized && serialized.length < 250000) {
              prefs.set({ key: `tele_fast_${k}`, value: serialized }).catch(() => {});
            }
          } catch {}
        }
      }
    }
    for (const rk of removedKeys) {
      if (FAST_PREF_KEYS.has(rk)) {
        try { prefs.remove({ key: `tele_fast_${rk}` }).catch(() => {}); } catch {}
      }
    }
  }

  async function ensureAreaHydrated(ns) {
    if (ns === 'session') {
      memCache.session = memCache.session || {};
      return memCache.session;
    }
    if (memCache[ns]) return memCache[ns];
    if (hydrationPromises[ns]) return hydrationPromises[ns];

    hydrationPromises[ns] = (async () => {
      const assembled = {};
      if (ns === 'local' && isNativeCapacitor()) {
        Object.assign(assembled, await readFastPrefsBootstrap());
      }
      try {
        const db = await openDb();
        const legacyMap = await new Promise((resolve) => {
          const tx = db.transaction(LEGACY_STORE, 'readonly');
          const req = tx.objectStore(LEGACY_STORE).get(ns);
          req.onsuccess = () => resolve(req.result && typeof req.result === 'object' ? req.result : {});
          req.onerror = () => resolve({});
        });
        Object.assign(assembled, legacyMap);

        const prefix = `${ns}::`;
        await new Promise((resolve) => {
          const tx = db.transaction(GRANULAR_STORE, 'readonly');
          const cursorReq = tx.objectStore(GRANULAR_STORE).openCursor();
          cursorReq.onsuccess = (e) => {
            const cursor = e.target.result;
            if (!cursor) { resolve(); return; }
            const fullKey = String(cursor.key || '');
            if (fullKey.startsWith(prefix)) assembled[fullKey.slice(prefix.length)] = cursor.value;
            cursor.continue();
          };
          cursorReq.onerror = () => resolve();
        });
      } catch {}

      memCache[ns] = assembled;
      return assembled;
    })();

    return hydrationPromises[ns];
  }

  async function persistGranularPatch(ns, patchObj) {
    if (ns === 'session') return;
    const db = await openDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(GRANULAR_STORE, 'readwrite');
      const store = tx.objectStore(GRANULAR_STORE);
      for (const [k, v] of Object.entries(patchObj)) store.put(v, `${ns}::${k}`);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    syncFastPrefsInBackground(ns, patchObj, []);
  }

  async function persistGranularRemove(ns, keysArr) {
    if (ns === 'session') return;
    const db = await openDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction([GRANULAR_STORE, LEGACY_STORE], 'readwrite');
      const gStore = tx.objectStore(GRANULAR_STORE);
      for (const k of keysArr) gStore.delete(`${ns}::${k}`);
      const lStore = tx.objectStore(LEGACY_STORE);
      const getReq = lStore.get(ns);
      getReq.onsuccess = () => {
        const oldObj = getReq.result;
        if (oldObj && typeof oldObj === 'object') {
          let touched = false;
          for (const k of keysArr) {
            if (k in oldObj) { delete oldObj[k]; touched = true; }
          }
          if (touched) lStore.put(oldObj, ns);
        }
      };
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    syncFastPrefsInBackground(ns, null, keysArr);
  }

  async function persistGranularClear(ns) {
    if (ns === 'session') return;
    const db = await openDb();
    const prefix = `${ns}::`;
    await new Promise((resolve, reject) => {
      const tx = db.transaction([GRANULAR_STORE, LEGACY_STORE], 'readwrite');
      tx.objectStore(LEGACY_STORE).put({}, ns);
      const cursorReq = tx.objectStore(GRANULAR_STORE).openCursor();
      cursorReq.onsuccess = (e) => {
        const cursor = e.target.result;
        if (!cursor) return;
        if (String(cursor.key || '').startsWith(prefix)) cursor.delete();
        cursor.continue();
      };
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    if (ns === 'local') {
      const prefs = getCapPlugin('Preferences');
      if (prefs) {
        for (const k of FAST_PREF_KEYS) {
          try { prefs.remove({ key: `tele_fast_${k}` }).catch(() => {}); } catch {}
        }
      }
    }
  }

  const uiStorageListeners = new Set();
  const bgStorageListeners = new Set();
  const storageBus = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(STORAGE_BUS_NAME) : null;
  const INSTANCE_ID = `view_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  function notifyAllStorageListeners(changes, areaName, broadcastExternal = true) {
    if (!changes || !Object.keys(changes).length) return;
    for (const fn of uiStorageListeners) { try { fn(changes, areaName); } catch {} }
    for (const fn of bgStorageListeners) { try { fn(changes, areaName); } catch {} }
    if (broadcastExternal && storageBus) {
      try { storageBus.postMessage({ senderId: INSTANCE_ID, changes, areaName }); } catch {}
    }
  }

  if (storageBus) {
    storageBus.addEventListener('message', (ev) => {
      const d = ev.data;
      if (!d || d.senderId === INSTANCE_ID || !d.changes) return;
      const targetArea = memCache[d.areaName];
      if (targetArea) {
        for (const [k, diff] of Object.entries(d.changes)) {
          if ('newValue' in diff && diff.newValue !== undefined) targetArea[k] = diff.newValue;
          else delete targetArea[k];
        }
      }
      notifyAllStorageListeners(d.changes, d.areaName, false);
    });
  }

  function makeStorageArea(ns) {
    return {
      QUOTA_BYTES: ns === 'sync' ? 102400 : 536870912,
      QUOTA_BYTES_PER_ITEM: ns === 'sync' ? 8192 : 104857600,
      get(keys, cb) {
        const p = ensureAreaHydrated(ns).then((all) => {
          if (keys === null || keys === undefined) return { ...all };
          if (typeof keys === 'string') return keys in all ? { [keys]: all[keys] } : {};
          if (Array.isArray(keys)) {
            const out = {};
            for (const k of keys) if (k in all) out[k] = all[k];
            return out;
          }
          if (typeof keys === 'object') {
            const out = { ...keys };
            for (const k of Object.keys(keys)) if (k in all) out[k] = all[k];
            return out;
          }
          return {};
        });
        if (typeof cb === 'function') { p.then((res) => cb(res)); return; }
        return p;
      },
      set(items, cb) {
        const p = ensureAreaHydrated(ns).then(async (all) => {
          const patch = items && typeof items === 'object' ? items : {};
          const changes = {};
          for (const [k, v] of Object.entries(patch)) {
            changes[k] = { oldValue: all[k], newValue: v };
            all[k] = v;
          }
          await persistGranularPatch(ns, patch);
          notifyAllStorageListeners(changes, ns, true);
        });
        if (typeof cb === 'function') { p.then(() => cb()); return; }
        return p;
      },
      remove(keys, cb) {
        const p = ensureAreaHydrated(ns).then(async (all) => {
          const list = Array.isArray(keys) ? keys : [keys];
          const changes = {};
          const removed = [];
          for (const k of list) {
            if (Object.prototype.hasOwnProperty.call(all, k)) {
              changes[k] = { oldValue: all[k] };
              delete all[k];
              removed.push(k);
            }
          }
          if (removed.length) {
            await persistGranularRemove(ns, removed);
            notifyAllStorageListeners(changes, ns, true);
          }
        });
        if (typeof cb === 'function') { p.then(() => cb()); return; }
        return p;
      },
      clear(cb) {
        const p = ensureAreaHydrated(ns).then(async (all) => {
          const changes = {};
          for (const [k, oldVal] of Object.entries(all)) {
            changes[k] = { oldValue: oldVal };
            delete all[k];
          }
          await persistGranularClear(ns);
          notifyAllStorageListeners(changes, ns, true);
        });
        if (typeof cb === 'function') { p.then(() => cb()); return; }
        return p;
      },
      getBytesInUse(keys, cb) {
        const p = this.get(keys).then((obj) => {
          try { return new Blob([JSON.stringify(obj)]).size; } catch { return 0; }
        });
        if (typeof cb === 'function') { p.then((n) => cb(n)); return; }
        return p;
      }
    };
  }

  const sharedStorageAreas = {
    local: makeStorageArea('local'),
    sync: makeStorageArea('sync'),
    session: makeStorageArea('session')
  };

  // ============================================================================
  // 4. CHROME.TTS & WINDOW.SPEECHSYNTHESIS POLYFILL QUA ANDROID NATIVE TTS
  // ============================================================================
  let nativeTtsSpeaking = false;

  async function speakViaAndroidOrWebSpeech(utteranceText, options = {}, onDone) {
    const cleanText = String(utteranceText || '').trim();
    if (!cleanText) { if (typeof onDone === 'function') onDone(); return; }
    const lang = String(options.lang || 'en-US');
    const rate = Number(options.rate) || 1.0;
    const pitch = Number(options.pitch) || 1.0;
    const teleNative = getCapPlugin('TeleNative');

    if (isNativeCapacitor() && teleNative && typeof teleNative.speakNativeTts === 'function') {
      try {
        nativeTtsSpeaking = true;
        if (typeof options.onEvent === 'function') options.onEvent({ type: 'start', charIndex: 0 });
        await teleNative.speakNativeTts({ text: cleanText, lang, rate, pitch });
        nativeTtsSpeaking = false;
        if (typeof options.onEvent === 'function') options.onEvent({ type: 'end', charIndex: cleanText.length });
        if (typeof onDone === 'function') onDone();
        return;
      } catch {
        nativeTtsSpeaking = false;
      }
    }

    if (typeof window.speechSynthesis !== 'undefined' && !window.speechSynthesis.__telePolyfilled) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(cleanText);
        u.lang = lang;
        u.rate = rate;
        u.pitch = pitch;
        u.onstart = () => {
          nativeTtsSpeaking = true;
          if (typeof options.onEvent === 'function') options.onEvent({ type: 'start', charIndex: 0 });
        };
        u.onend = () => {
          nativeTtsSpeaking = false;
          if (typeof options.onEvent === 'function') options.onEvent({ type: 'end', charIndex: cleanText.length });
          if (typeof onDone === 'function') onDone();
        };
        u.onerror = () => {
          nativeTtsSpeaking = false;
          if (typeof options.onEvent === 'function') options.onEvent({ type: 'error' });
          if (typeof onDone === 'function') onDone();
        };
        window.speechSynthesis.speak(u);
        return;
      } catch {}
    }

    if (typeof onDone === 'function') onDone();
  }

  function stopAndroidOrWebSpeech() {
    nativeTtsSpeaking = false;
    const teleNative = getCapPlugin('TeleNative');
    if (isNativeCapacitor() && teleNative && typeof teleNative.stopNativeTts === 'function') {
      teleNative.stopNativeTts().catch(() => {});
    }
    if (typeof window.speechSynthesis !== 'undefined' && !window.speechSynthesis.__telePolyfilled) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
  }

  if (typeof window.speechSynthesis === 'undefined') {
    window.SpeechSynthesisUtterance = window.SpeechSynthesisUtterance || function (text = '') {
      this.text = String(text || '');
      this.lang = 'en-US';
      this.rate = 1.0;
      this.pitch = 1.0;
      this.volume = 1.0;
      this.voice = null;
      this.onstart = null;
      this.onend = null;
      this.onerror = null;
    };
    window.speechSynthesis = {
      __telePolyfilled: true,
      get speaking() { return nativeTtsSpeaking; },
      get pending() { return false; },
      get paused() { return false; },
      getVoices: () => [
        { name: 'Android Native English (US)', lang: 'en-US', default: true, localService: true, voiceURI: 'android-en-us' },
        { name: 'Android Native English (UK)', lang: 'en-GB', default: false, localService: true, voiceURI: 'android-en-gb' },
        { name: 'Android Native Tiếng Việt', lang: 'vi-VN', default: false, localService: true, voiceURI: 'android-vi-vn' },
        { name: 'Android Native 中文', lang: 'zh-CN', default: false, localService: true, voiceURI: 'android-zh-cn' },
        { name: 'Android Native 한국어', lang: 'ko-KR', default: false, localService: true, voiceURI: 'android-ko-kr' },
        { name: 'Android Native Deutsch', lang: 'de-DE', default: false, localService: true, voiceURI: 'android-de-de' },
        { name: 'Android Native 日本語', lang: 'ja-JP', default: false, localService: true, voiceURI: 'android-ja-jp' }
      ],
      speak(utter) {
        if (!utter) return;
        speakViaAndroidOrWebSpeech(utter.text, {
          lang: utter.lang || 'en-US',
          rate: utter.rate || 1.0,
          pitch: utter.pitch || 1.0,
          onEvent: (ev) => {
            if (ev.type === 'start' && typeof utter.onstart === 'function') utter.onstart(ev);
            if (ev.type === 'end' && typeof utter.onend === 'function') utter.onend(ev);
            if (ev.type === 'error' && typeof utter.onerror === 'function') utter.onerror(ev);
          }
        });
      },
      cancel() { stopAndroidOrWebSpeech(); },
      pause() {},
      resume() {},
      addEventListener() {},
      removeEventListener() {}
    };
  }

  const chromeTtsApi = {
    speak(utteranceText, optionsOrCb, maybeCb) {
      const opts = typeof optionsOrCb === 'object' && optionsOrCb ? optionsOrCb : {};
      const cb = typeof optionsOrCb === 'function' ? optionsOrCb : maybeCb;
      speakViaAndroidOrWebSpeech(utteranceText, opts, cb);
      return Promise.resolve();
    },
    stop() { stopAndroidOrWebSpeech(); },
    pause() {},
    resume() {},
    isSpeaking(cb) {
      if (typeof cb === 'function') cb(nativeTtsSpeaking);
      return Promise.resolve(nativeTtsSpeaking);
    },
    getVoices(cb) {
      const list = (window.speechSynthesis?.getVoices?.() || []).map((v) => ({
        voiceName: v.name,
        lang: v.lang,
        remote: !v.localService
      }));
      if (typeof cb === 'function') cb(list);
      return Promise.resolve(list);
    }
  };

  // ============================================================================
  // 5. ALARMS, NOTIFICATIONS & IN-PROCESS BACKGROUND ROUTER
  // ============================================================================
  const uiMessageListeners = new Set();
  const bgMessageListeners = new Set();
  const bgInstalledListeners = new Set();
  const alarmListeners = new Set();
  const activeAlarms = new Map();

  function clearAlarmByName(name) {
    const entry = activeAlarms.get(name);
    if (entry) {
      if (entry.timeoutId) clearTimeout(entry.timeoutId);
      if (entry.intervalId) clearInterval(entry.intervalId);
      activeAlarms.delete(name);
      return true;
    }
    return false;
  }

  function fireAlarm(name) {
    const entry = activeAlarms.get(name);
    const alarmObj = { name, scheduledTime: entry?.scheduledTime || Date.now(), periodInMinutes: entry?.periodInMinutes };
    if (entry && !entry.periodInMinutes) activeAlarms.delete(name);
    for (const fn of alarmListeners) { try { fn(alarmObj); } catch {} }
  }

  const sharedAlarmsApi = {
    create(nameOrInfo, maybeInfo) {
      const name = typeof nameOrInfo === 'string' ? nameOrInfo : '';
      const info = typeof nameOrInfo === 'object' ? nameOrInfo : (maybeInfo || {});
      clearAlarmByName(name);
      const now = Date.now();
      let delayMs = 1000;
      if (typeof info.when === 'number') delayMs = Math.max(50, info.when - now);
      else if (typeof info.delayInMinutes === 'number') delayMs = Math.max(50, info.delayInMinutes * 60 * 1000);
      else if (typeof info.periodInMinutes === 'number') delayMs = Math.max(50, info.periodInMinutes * 60 * 1000);
      const entry = { name, scheduledTime: now + delayMs, periodInMinutes: info.periodInMinutes, timeoutId: null, intervalId: null };
      entry.timeoutId = setTimeout(() => {
        fireAlarm(name);
        if (info.periodInMinutes && activeAlarms.has(name)) {
          entry.intervalId = setInterval(() => fireAlarm(name), Math.max(1000, info.periodInMinutes * 60 * 1000));
        }
      }, delayMs);
      activeAlarms.set(name, entry);
    },
    clear(name, cb) {
      const cleared = clearAlarmByName(String(name || ''));
      if (typeof cb === 'function') cb(cleared);
      return Promise.resolve(cleared);
    },
    clearAll(cb) {
      for (const k of Array.from(activeAlarms.keys())) clearAlarmByName(k);
      if (typeof cb === 'function') cb(true);
      return Promise.resolve(true);
    },
    get(name, cb) {
      const entry = activeAlarms.get(String(name || '')) || undefined;
      const res = entry ? { name: entry.name, scheduledTime: entry.scheduledTime, periodInMinutes: entry.periodInMinutes } : undefined;
      if (typeof cb === 'function') cb(res);
      return Promise.resolve(res);
    },
    onAlarm: { addListener: (fn) => alarmListeners.add(fn), removeListener: (fn) => alarmListeners.delete(fn) }
  };

  const sharedNotificationsApi = {
    create(idOrOpts, maybeOpts, maybeCb) {
      const opts = typeof idOrOpts === 'object' ? idOrOpts : (maybeOpts || {});
      const cb = typeof idOrOpts === 'object' ? maybeOpts : maybeCb;
      const notifId = typeof idOrOpts === 'string' && idOrOpts ? idOrOpts : `n_${Date.now()}`;
      if (typeof cb === 'function') cb(notifId);
      return Promise.resolve(notifId);
    },
    clear(id, cb) {
      if (typeof cb === 'function') cb(true);
      return Promise.resolve(true);
    }
  };

  function resolveTabNavigationInApp(targetUrl) {
    if (!targetUrl) return;
    const str = String(targetUrl);
    if (str.includes('flashcards.html') || str.includes('index.html')) {
      try {
        const u = new URL(str, ROOT_URL);
        const navTarget = u.searchParams.get('nav');
        if (navTarget) {
          const navBtn = document.querySelector(`[data-nav="${navTarget}"]`);
          if (navBtn) { navBtn.click(); return; }
        }
      } catch {}
    }
    if (/^https?:\/\//i.test(str)) {
      if (window.TeleCore?.AndroidSanctuary?.openExternalUrlInSanctuary) {
        window.TeleCore.AndroidSanctuary.openExternalUrlInSanctuary(str);
        return;
      }
      window.open(str, '_blank', 'noopener');
    }
  }

  let bgBootPromise = null;

  const bgChrome = {
    runtime: {
      id: EXTENSION_FIXED_ID,
      lastError: null,
      getURL: (rel = '') => new URL(String(rel).replace(/^\/+/, ''), ROOT_URL).href,
      getManifest: () => ({ version: '5.7.1', name: 'Tele Language', author: 'Lee Quang Thang (thang13108@gmail.com)' }),
      onInstalled: { addListener: (fn) => bgInstalledListeners.add(fn) },
      onStartup: { addListener: () => {} },
      onMessage: { addListener: (fn) => bgMessageListeners.add(fn), removeListener: (fn) => bgMessageListeners.delete(fn) },
      sendMessage(msg, cb) {
        for (const fn of uiMessageListeners) { try { fn(msg, { id: EXTENSION_FIXED_ID, url: ROOT_URL }, () => {}); } catch {} }
        if (typeof cb === 'function') cb({ ok: true });
        return Promise.resolve({ ok: true });
      }
    },
    storage: {
      ...sharedStorageAreas,
      onChanged: { addListener: (fn) => bgStorageListeners.add(fn), removeListener: (fn) => bgStorageListeners.delete(fn) }
    },
    tts: chromeTtsApi,
    alarms: sharedAlarmsApi,
    notifications: sharedNotificationsApi,
    action: { setBadgeText: () => Promise.resolve(), setBadgeBackgroundColor: () => Promise.resolve(), setIcon: () => Promise.resolve() },
    commands: { onCommand: { addListener: () => {} } },
    sidePanel: {
      open: () => {
        window.dispatchEvent(new CustomEvent('teleOpenQuickDrawer', { detail: { mode: 'sidepanel' } }));
        return Promise.resolve();
      }
    },
    declarativeNetRequest: { updateDynamicRules: () => Promise.resolve(), getDynamicRules: () => Promise.resolve([]) },
    permissions: { contains: (_, cb) => { if (cb) cb(true); return Promise.resolve(true); }, request: (_, cb) => { if (cb) cb(true); return Promise.resolve(true); } },
    scripting: { executeScript: () => Promise.resolve([]), insertCSS: () => Promise.resolve() },
    windows: { getLastFocused: () => Promise.resolve({ id: 1 }), getCurrent: (cb) => { if (cb) cb({ id: 1 }); return Promise.resolve({ id: 1 }); } },
    tabs: {
      query: (_, cb) => {
        const activeSanctuaryUrl = window.TeleCore?.AndroidSanctuary?.getActiveUrl?.() || window.location.href;
        const t = [{ id: 1, windowId: 1, url: activeSanctuaryUrl, active: true }];
        if (cb) cb(t);
        return Promise.resolve(t);
      },
      create: (opts) => { resolveTabNavigationInApp(opts?.url); return Promise.resolve({ id: 2, url: opts?.url || '' }); },
      update: (_, opts) => { if (opts?.url) resolveTabNavigationInApp(opts.url); return Promise.resolve({ id: 1 }); },
      sendMessage: (_, msg, cb) => {
        for (const fn of uiMessageListeners) { try { fn(msg, { id: EXTENSION_FIXED_ID }, cb || (() => {})); } catch {} }
        if (cb) cb({ ok: true });
        return Promise.resolve({ ok: true });
      },
      onUpdated: { addListener: () => {} }
    }
  };

  function patchVoiceStudioForAndroidNativeWebSocket() {
    const vs = window.TeleCore?.VoiceStudio;
    if (!vs || vs.__teleAndroidWsPatched) return;
    const teleNative = getCapPlugin('TeleNative');
    if (!isNativeCapacitor() || !teleNative || typeof teleNative.synthesizeEdgeNeural !== 'function') return;

    const origSynthesize = vs.synthesizeEdgeNeuralDirect;
    if (typeof origSynthesize !== 'function') return;

    vs.__teleAndroidWsPatched = true;
    vs.synthesizeEdgeNeuralDirect = async function (params = {}) {
      const clean = String(params.text || '').trim();
      if (!clean) throw new Error('Empty text');
      try {
        const res = await teleNative.synthesizeEdgeNeural({
          text: clean,
          voiceName: String(params.voiceName || 'en-US-AvaMultilingualNeural'),
          rate: Number(params.rate) || 1.0,
          pitch: Number(params.pitch) || 1.0,
          style: String(params.style || 'clear'),
          timeoutMs: Number(params.timeoutMs) || 16000
        });
        if (res?.ok && res?.audioBase64) {
          const u8 = base64ToUint8Array(res.audioBase64);
          if (u8.byteLength > 100) return u8.buffer;
        }
      } catch {}
      return origSynthesize.call(vs, params);
    };
  }

  async function ensureInProcessBackgroundReady() {
    if (bgMessageListeners.size > 0) return 'inprocess';
    if (bgBootPromise) return bgBootPromise;

    bgBootPromise = (async () => {
      await ensureAreaHydrated('local');
      patchVoiceStudioForAndroidNativeWebSocket();

      if (typeof window.__TELE_MOUNT_INPROCESS_BG__ === 'function') {
        window.__TELE_MOUNT_INPROCESS_BG__(bgChrome, window);
        for (const fn of bgInstalledListeners) {
          setTimeout(() => { try { fn({ reason: 'install' }); } catch {} }, 20);
        }
      }
      return 'inprocess';
    })();
    return bgBootPromise;
  }

  async function dispatchMessageToBackground(msg) {
    if (msg && msg.type === 'OPEN_SIDE_PANEL') {
      window.dispatchEvent(new CustomEvent('teleOpenQuickDrawer', { detail: { mode: 'sidepanel' } }));
      return { ok: true };
    }
    await ensureInProcessBackgroundReady();
    patchVoiceStudioForAndroidNativeWebSocket();

    return new Promise((resolve) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (!settled) { settled = true; resolve({ ok: false, error: 'Timeout (25s).' }); }
      }, 25000);

      const sendResponse = (reply) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(reply);
      };

      const activeUrl = window.TeleCore?.AndroidSanctuary?.getActiveUrl?.() || window.location.href;
      const sender = { id: EXTENSION_FIXED_ID, url: activeUrl, tab: { id: 1, windowId: 1, url: activeUrl, active: true } };

      let asyncPending = false;
      for (const fn of bgMessageListeners) {
        try {
          const ret = fn(msg, sender, sendResponse);
          if (ret === true || (ret && typeof ret.then === 'function')) asyncPending = true;
        } catch (err) {
          sendResponse({ ok: false, error: err?.message || 'In-process router error' });
        }
      }
      if (!asyncPending && !settled) {
        clearTimeout(timer);
        settled = true;
        resolve({ ok: false, error: 'No handler registered' });
      }
    });
  }

  window.chrome = {
    runtime: {
      id: EXTENSION_FIXED_ID,
      lastError: null,
      getURL: (rel = '') => new URL(String(rel).replace(/^\/+/, ''), ROOT_URL).href,
      getManifest: () => ({ version: '5.7.1', name: 'Tele Language', author: 'Lee Quang Thang (thang13108@gmail.com)' }),
      onMessage: { addListener: (fn) => uiMessageListeners.add(fn), removeListener: (fn) => uiMessageListeners.delete(fn) },
      sendMessage(msg, cb) {
        const p = dispatchMessageToBackground(msg);
        if (typeof cb === 'function') { p.then((res) => cb(res)); return; }
        return p;
      }
    },
    storage: {
      ...sharedStorageAreas,
      onChanged: { addListener: (fn) => uiStorageListeners.add(fn), removeListener: (fn) => uiStorageListeners.delete(fn) }
    },
    tts: chromeTtsApi,
    alarms: sharedAlarmsApi,
    notifications: sharedNotificationsApi,
    permissions: { contains: (_, cb) => { if (cb) cb(true); return Promise.resolve(true); }, request: (_, cb) => { if (cb) cb(true); return Promise.resolve(true); } },
    sidePanel: {
      open: () => {
        window.dispatchEvent(new CustomEvent('teleOpenQuickDrawer', { detail: { mode: 'sidepanel' } }));
        return Promise.resolve();
      }
    },
    declarativeNetRequest: { updateDynamicRules: () => Promise.resolve(), getDynamicRules: () => Promise.resolve([]) },
    windows: { getCurrent: (cb) => { if (cb) cb({ id: 1 }); return Promise.resolve({ id: 1 }); }, getLastFocused: () => Promise.resolve({ id: 1 }) },
    tabs: {
      create: (opts) => { resolveTabNavigationInApp(opts?.url); return Promise.resolve({ id: 2, url: opts?.url || '' }); },
      update: (_, opts) => { if (opts?.url) resolveTabNavigationInApp(opts.url); return Promise.resolve({ id: 1 }); },
      query: (_, cb) => {
        const activeSanctuaryUrl = window.TeleCore?.AndroidSanctuary?.getActiveUrl?.() || window.location.href;
        const t = [{ id: 1, windowId: 1, url: activeSanctuaryUrl, active: true, title: document.title }];
        if (cb) cb(t);
        return Promise.resolve(t);
      },
      sendMessage: (_, msg, cb) => {
        if (window.TeleCore?.AndroidSanctuary?.handleTabMessage) {
          const p = Promise.resolve(window.TeleCore.AndroidSanctuary.handleTabMessage(msg));
          if (cb) { p.then(cb); return; }
          return p;
        }
        if (cb) cb({ ok: false });
        return Promise.resolve({ ok: false });
      }
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { ensureInProcessBackgroundReady().catch(() => {}); }, { once: true });
  } else {
    ensureInProcessBackgroundReady().catch(() => {});
  }

  // ============================================================================
  // 7. MOBILE APP SHELL: CLEAN TOPBAR + SLIDE-OVER DRAWER + 7-TAB BOTTOM NAV
  // ============================================================================
  document.addEventListener('DOMContentLoaded', () => {
    if (isNativeCapacitor()) {
      document.documentElement.classList.add('tele-capacitor-native', 'tele-android-app');
    }

    const sidebar = document.getElementById('leftSidebar');
    const topBarLeft = document.querySelector('.top-bar-left');
    if (!sidebar || !topBarLeft) return;

    // Rút gọn placeholder ô tìm kiếm và nút "+ Từ" trên màn hình điện thoại hẹp
    const applyCompactMobileText = () => {
      const searchInp = document.getElementById('globalSearchInput');
      const quickAddBtn = document.getElementById('quickAddModalBtn');
      if (window.innerWidth <= 920) {
        if (searchInp) searchInp.placeholder = 'Tìm từ vựng, chủ đề...';
        if (quickAddBtn) quickAddBtn.textContent = '+ Từ';
      } else {
        if (searchInp) searchInp.placeholder = 'Tìm kiếm toàn cục từ vựng, chủ đề...';
        if (quickAddBtn) quickAddBtn.textContent = '+ Thêm từ';
      }
    };
    applyCompactMobileText();
    window.addEventListener('resize', applyCompactMobileText);

    let menuBtn = document.getElementById('iosDrawerToggleBtn');
    if (!menuBtn) {
      menuBtn = document.createElement('button');
      menuBtn.type = 'button';
      menuBtn.id = 'iosDrawerToggleBtn';
      menuBtn.className = 'icon-square-btn ios-only-btn tele-mobile-menu-btn';
      menuBtn.setAttribute('aria-label', 'Mở menu điều hướng');
      menuBtn.innerHTML = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>';
      topBarLeft.prepend(menuBtn);
    }

    const topBarActions = document.querySelector('.top-bar-actions');
    if (topBarActions && !document.getElementById('androidQuickToolsTopBtn')) {
      const quickToolsBtn = document.createElement('button');
      quickToolsBtn.type = 'button';
      quickToolsBtn.id = 'androidQuickToolsTopBtn';
      quickToolsBtn.className = 'icon-square-btn tele-mobile-quicktools-btn';
      quickToolsBtn.title = 'Mở Ngăn kéo Tra từ & Giải đề nhanh';
      quickToolsBtn.setAttribute('aria-label', 'Mở Ngăn kéo Công cụ nhanh');
      quickToolsBtn.innerHTML = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><line x1="15" y1="3" x2="15" y2="21"/></svg>';
      quickToolsBtn.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('teleOpenQuickDrawer', { detail: { mode: 'sidepanel' } }));
      });
      topBarActions.prepend(quickToolsBtn);
    }

    let backdrop = document.getElementById('androidDrawerBackdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'androidDrawerBackdrop';
      backdrop.className = 'tele-android-drawer-backdrop';
      document.body.appendChild(backdrop);
    }

    const closeDrawer = () => document.body.classList.remove('ios-drawer-open', 'android-drawer-open');
    const toggleDrawer = () => {
      const willOpen = !document.body.classList.contains('ios-drawer-open');
      document.body.classList.toggle('ios-drawer-open', willOpen);
      document.body.classList.toggle('android-drawer-open', willOpen);
    };

    menuBtn.addEventListener('click', (e) => { e.stopPropagation(); toggleDrawer(); });
    backdrop.addEventListener('click', closeDrawer);

    const navMenu = document.getElementById('sidebarNavMenu');
    if (navMenu && !navMenu.querySelector('[data-pillar="sanctuary"]')) {
      const sancSidebarBtn = document.createElement('button');
      sancSidebarBtn.type = 'button';
      sancSidebarBtn.className = 'sb-nav-item';
      sancSidebarBtn.dataset.pillar = 'sanctuary';
      sancSidebarBtn.dataset.nav = 'sanctuary';
      sancSidebarBtn.innerHTML = `
        <span class="sb-nav-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2.5"/><polygon points="10 7.5 15.5 10 10 12.5 10 7.5"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
        </span>
        <span class="sb-nav-label hide-on-collapse">Video &amp; Web</span>
        <span class="sb-count-pill emerald hide-on-collapse">LIVE</span>
      `;
      const libraryItem = navMenu.querySelector('[data-pillar="library"]');
      if (libraryItem && libraryItem.nextSibling) navMenu.insertBefore(sancSidebarBtn, libraryItem.nextSibling);
      else navMenu.appendChild(sancSidebarBtn);
    }

    // Nhãn gọn <= 9 ký tự để vừa khít 100% trên mọi màn hình 360px không bao giờ mất chữ!
    const tabs = [
      { pillar: 'today', label: 'Hôm nay', svg: '<path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z"/>' },
      { pillar: 'skills', label: 'Kỹ năng', svg: '<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12.5V17c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/>' },
      { pillar: 'vocab_ipa', label: 'Từ vựng', svg: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-5-5L5 20"/>' },
      { pillar: 'sanctuary', label: 'Video/Web', svg: '<rect x="2" y="3" width="20" height="14" rx="2.5"/><polygon points="10 7.5 15.5 10 10 12.5 10 7.5"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>' },
      { pillar: 'library', label: 'Sách/TTS', svg: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>' },
      { pillar: 'atlas', label: 'Bản đồ', svg: '<circle cx="12" cy="12" r="9.5"/><path d="M2.6 12h18.8"/><path d="M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19z"/>' },
      { pillar: 'settings', label: 'Cài đặt', svg: '<circle cx="12" cy="12" r="3"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/>' }
    ];

    const oldBottom = document.getElementById('iosBottomTabBar');
    if (oldBottom) oldBottom.remove();

    const bottomNav = document.createElement('nav');
    bottomNav.id = 'iosBottomTabBar';
    bottomNav.className = 'ios-bottom-tabbar tele-android-bottom-nav';
    bottomNav.setAttribute('aria-label', 'Điều hướng nhanh Tele Language');

    const mainScroll = document.getElementById('mainContentScroll');

    tabs.forEach((t, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ios-tab-btn' + (i === 0 ? ' active' : '');
      btn.dataset.targetPillar = t.pillar;
      btn.innerHTML = `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round">${t.svg}</svg><span>${t.label}</span>`;
      btn.addEventListener('click', () => {
        if (mainScroll) mainScroll.scrollTop = 0;
        if (t.pillar === 'sanctuary' && window.TeleCore?.AndroidSanctuary?.activateSanctuaryTab) {
          window.TeleCore.AndroidSanctuary.activateSanctuaryTab();
        } else {
          window.TeleCore?.AndroidSanctuary?.deactivateSanctuaryTab?.();
          const orig = document.querySelector(`#sidebarNavMenu .sb-nav-item[data-pillar="${t.pillar}"]`);
          if (orig) orig.click();
          if (t.pillar === 'atlas') {
            setTimeout(() => window.dispatchEvent(new Event('resize')), 120);
            setTimeout(() => window.dispatchEvent(new Event('resize')), 400);
          }
        }
        closeDrawer();
      });
      bottomNav.appendChild(btn);
    });
    document.body.appendChild(bottomNav);

    const syncTabs = () => {
      const sancActive = document.body.classList.contains('tele-sanctuary-active');
      const activeOrig = document.querySelector('#sidebarNavMenu .sb-nav-item.active');
      const activePillar = sancActive ? 'sanctuary' : (activeOrig?.dataset?.pillar || 'today');
      bottomNav.querySelectorAll('.ios-tab-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.targetPillar === activePillar);
      });
    };

    sidebar.addEventListener('click', (ev) => {
      const clickedItem = ev.target.closest('.sb-nav-item');
      if (clickedItem) {
        if (mainScroll) mainScroll.scrollTop = 0;
        if (clickedItem.dataset.pillar === 'sanctuary') {
          ev.stopPropagation();
          window.TeleCore?.AndroidSanctuary?.activateSanctuaryTab?.();
        } else {
          window.TeleCore?.AndroidSanctuary?.deactivateSanctuaryTab?.();
        }
      }
      setTimeout(syncTabs, 30);
      if (window.innerWidth <= 920 && clickedItem) closeDrawer();
    });

    if (navMenu) {
      const obs = new MutationObserver(syncTabs);
      obs.observe(navMenu, { subtree: true, attributes: true, attributeFilter: ['class'] });
    }
    window.addEventListener('teleSanctuaryStateChanged', syncTabs);
  });
})();
