/*! Tele Language v5.7 Studio — iOS Safari Standalone Bridge & Mobile Shell */
(() => {
  if (typeof window === 'undefined') return;
  if (window.chrome && window.chrome.runtime && window.location.protocol === 'chrome-extension:') return;

  const ROOT_URL = new URL('./', window.location.href).href;
  const DB_NAME = 'tele_pwa_chrome_storage_v1';
  const STORE_NAME = 'kv';

  function openDb() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbGetAllMap(ns) {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(ns);
      req.onsuccess = () => resolve(req.result && typeof req.result === 'object' ? req.result : {});
      req.onerror = () => reject(req.error);
    });
  }

  async function idbSetPatch(ns, patch) {
    const cur = await idbGetAllMap(ns);
    const changes = {};
    for (const [k, v] of Object.entries(patch || {})) {
      changes[k] = { oldValue: cur[k], newValue: v };
      cur[k] = v;
    }
    const db = await openDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(cur, ns);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    return changes;
  }

  async function idbRemoveKeys(ns, keys) {
    const cur = await idbGetAllMap(ns);
    const list = Array.isArray(keys) ? keys : [keys];
    const changes = {};
    for (const k of list) {
      if (Object.prototype.hasOwnProperty.call(cur, k)) {
        changes[k] = { oldValue: cur[k] };
        delete cur[k];
      }
    }
    const db = await openDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(cur, ns);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    return changes;
  }

  async function idbClearNamespace(ns) {
    const cur = await idbGetAllMap(ns);
    const changes = {};
    for (const [k, oldVal] of Object.entries(cur)) {
      changes[k] = { oldValue: oldVal };
    }
    const db = await openDb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put({}, ns);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    return changes;
  }

  const storageListeners = new Set();
  const uiMessageListeners = new Set();
  const pendingRpc = new Map();
  let rpcSeq = 1;

  const bgWorker = new Worker(new URL('bg_worker.js', ROOT_URL).href);
  bgWorker.addEventListener('message', (ev) => {
    const data = ev.data;
    if (!data || typeof data !== 'object') return;
    if (data.__teleBridge === 'BG_MSG_REPLY') {
      const resolver = pendingRpc.get(data.reqId);
      if (resolver) {
        pendingRpc.delete(data.reqId);
        resolver(data.reply);
      }
    } else if (data.__teleBridge === 'STORAGE_CHANGED') {
      for (const fn of storageListeners) {
        try { fn(data.changes, data.areaName); } catch {}
      }
    } else if (data.__teleBridge === 'BG_TO_UI_MSG') {
      for (const fn of uiMessageListeners) {
        try { fn(data.msg, {}, () => {}); } catch {}
      }
    } else if (data.__teleBridge === 'OPEN_URL' && data.url) {
      window.open(data.url, '_blank', 'noopener');
    } else if (data.__teleBridge === 'SHOW_NOTIFICATION' && data.options) {
      try {
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification(data.options.title || 'Tele Language', {
            body: data.options.message || '',
            icon: data.options.iconUrl || 'icons/icon128.png'
          });
        }
      } catch {}
    }
  });

  function makeArea(ns) {
    return {
      get(keys, cb) {
        const p = idbGetAllMap(ns).then((all) => {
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
        if (typeof cb === 'function') { p.then(cb); return; }
        return p;
      },
      set(items, cb) {
        const p = idbSetPatch(ns, items).then((changes) => {
          if (Object.keys(changes).length) {
            for (const fn of storageListeners) { try { fn(changes, ns); } catch {} }
            bgWorker.postMessage({ __teleBridge: 'STORAGE_CHANGED_FROM_UI', changes, areaName: ns });
          }
        });
        if (typeof cb === 'function') { p.then(() => cb()); return; }
        return p;
      },
      remove(keys, cb) {
        const p = idbRemoveKeys(ns, keys).then((changes) => {
          if (Object.keys(changes).length) {
            for (const fn of storageListeners) { try { fn(changes, ns); } catch {} }
            bgWorker.postMessage({ __teleBridge: 'STORAGE_CHANGED_FROM_UI', changes, areaName: ns });
          }
        });
        if (typeof cb === 'function') { p.then(() => cb()); return; }
        return p;
      },
      clear(cb) {
        const p = idbClearNamespace(ns).then((changes) => {
          if (Object.keys(changes).length) {
            for (const fn of storageListeners) { try { fn(changes, ns); } catch {} }
            bgWorker.postMessage({ __teleBridge: 'STORAGE_CHANGED_FROM_UI', changes, areaName: ns });
          }
        });
        if (typeof cb === 'function') { p.then(() => cb()); return; }
        return p;
      },
      getBytesInUse(keys, cb) {
        const p = this.get(keys).then((obj) => new Blob([JSON.stringify(obj)]).size);
        if (typeof cb === 'function') { p.then(cb); return; }
        return p;
      }
    };
  }

  window.chrome = {
    runtime: {
      id: 'fojkkfgjpiemiaidacgiagdpcjhhdnpg',
      lastError: null,
      getURL: (rel = '') => new URL(String(rel).replace(/^\/+/, ''), ROOT_URL).href,
      onMessage: { addListener: (fn) => uiMessageListeners.add(fn) },
      sendMessage(msg, cb) {
        const reqId = rpcSeq++;
        const p = new Promise((resolve) => {
          const timer = setTimeout(() => {
            if (pendingRpc.has(reqId)) {
              pendingRpc.delete(reqId);
              resolve({ ok: false, error: 'Quá thời gian phản hồi tác vụ nền.' });
            }
          }, 25000);
          pendingRpc.set(reqId, (reply) => {
            clearTimeout(timer);
            resolve(reply);
          });
          bgWorker.postMessage({ __teleBridge: 'UI_TO_BG_MSG', reqId, msg });
        });
        if (typeof cb === 'function') {
          p.then((res) => cb(res));
          return;
        }
        return p;
      }
    },
    storage: {
      local: makeArea('local'),
      sync: makeArea('sync'),
      session: makeArea('session'),
      onChanged: { addListener: (fn) => storageListeners.add(fn) }
    },
    notifications: {
      create(idOrOpts, maybeOpts, maybeCb) {
        const opts = typeof idOrOpts === 'object' ? idOrOpts : (maybeOpts || {});
        const cb = typeof idOrOpts === 'object' ? maybeOpts : maybeCb;
        const notifId = typeof idOrOpts === 'string' && idOrOpts ? idOrOpts : `n_${Date.now()}`;
        try {
          if ('Notification' in window) {
            if (Notification.permission === 'granted') {
              new Notification(opts.title || 'Tele Language', {
                body: opts.message || '',
                icon: opts.iconUrl || 'icons/icon128.png'
              });
            } else if (Notification.permission === 'default') {
              Notification.requestPermission().catch(() => {});
            }
          }
        } catch {}
        if (typeof cb === 'function') cb(notifId);
        return Promise.resolve(notifId);
      },
      clear(id, cb) {
        if (typeof cb === 'function') cb(true);
        return Promise.resolve(true);
      }
    },
    permissions: {
      contains: (_, cb) => { if (cb) cb(true); return Promise.resolve(true); },
      request: (_, cb) => { if (cb) cb(true); return Promise.resolve(true); }
    },
    sidePanel: { open: () => Promise.resolve() },
    declarativeNetRequest: {
      updateDynamicRules: () => Promise.resolve(),
      getDynamicRules: () => Promise.resolve([])
    },
    windows: {
      getCurrent: (cb) => { if (cb) cb({ id: 1 }); return Promise.resolve({ id: 1 }); },
      getLastFocused: () => Promise.resolve({ id: 1 })
    },
    tabs: {
      create: (opts) => {
        if (opts?.url) window.open(opts.url, '_blank', 'noopener');
        return Promise.resolve({ id: 2 });
      },
      query: (_, cb) => {
        const t = [{ id: 1, url: window.location.href, active: true }];
        if (cb) cb(t);
        return Promise.resolve(t);
      },
      sendMessage: (_, __, cb) => { if (cb) cb({ ok: false }); return Promise.resolve({ ok: false }); }
    }
  };

  if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.getElementById('leftSidebar');
    const topBarLeft = document.querySelector('.top-bar-left');
    if (!sidebar || !topBarLeft) return;

    const menuBtn = document.createElement('button');
    menuBtn.type = 'button';
    menuBtn.id = 'iosDrawerToggleBtn';
    menuBtn.className = 'icon-square-btn ios-only-btn';
    menuBtn.setAttribute('aria-label', 'Mở menu Tele Language');
    menuBtn.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>';
    topBarLeft.prepend(menuBtn);

    const backdrop = document.createElement('div');
    backdrop.id = 'iosDrawerBackdrop';
    backdrop.className = 'ios-drawer-backdrop';
    document.body.appendChild(backdrop);

    const closeDrawer = () => document.body.classList.remove('ios-drawer-open');
    menuBtn.addEventListener('click', () => document.body.classList.toggle('ios-drawer-open'));
    backdrop.addEventListener('click', closeDrawer);

    const tabs = [
      { pillar: 'today', label: 'Hôm nay', svg: '<path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z"/>' },
      { pillar: 'skills', label: 'Kỹ năng', svg: '<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12.5V17c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/>' },
      { pillar: 'vocab_ipa', label: 'Từ & IPA', svg: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-5-5L5 20"/>' },
      { pillar: 'library', label: 'Đọc/Video', svg: '<rect x="2" y="4" width="20" height="16" rx="3.5"/><polygon points="10 8.5 16.2 12 10 15.5 10 8.5"/>' },
      { pillar: 'atlas', label: 'Bản đồ', svg: '<circle cx="12" cy="12" r="9.5"/><path d="M2.6 12h18.8"/><path d="M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19z"/>' },
      { pillar: 'settings', label: 'Cài đặt', svg: '<circle cx="12" cy="12" r="3"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/>' }
    ];

    const bottomNav = document.createElement('nav');
    bottomNav.id = 'iosBottomTabBar';
    bottomNav.className = 'ios-bottom-tabbar';
    bottomNav.setAttribute('aria-label', 'Điều hướng nhanh iPhone');

    tabs.forEach((t, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ios-tab-btn' + (i === 0 ? ' active' : '');
      btn.dataset.targetPillar = t.pillar;
      btn.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${t.svg}</svg><span>${t.label}</span>`;
      btn.addEventListener('click', () => {
        const orig = document.querySelector(`#sidebarNavMenu .sb-nav-item[data-pillar="${t.pillar}"]`);
        if (orig) orig.click();
        closeDrawer();
      });
      bottomNav.appendChild(btn);
    });
    document.body.appendChild(bottomNav);

    const syncTabs = () => {
      const activeOrig = document.querySelector('#sidebarNavMenu .sb-nav-item.active');
      const activePillar = activeOrig?.dataset?.pillar || 'today';
      bottomNav.querySelectorAll('.ios-tab-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.targetPillar === activePillar);
      });
    };
    sidebar.addEventListener('click', () => {
      setTimeout(syncTabs, 30);
      if (window.innerWidth <= 860) closeDrawer();
    });
    const obs = new MutationObserver(syncTabs);
    const navMenu = document.getElementById('sidebarNavMenu');
    if (navMenu) obs.observe(navMenu, { subtree: true, attributes: true, attributeFilter: ['class'] });

    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const isStandalone = window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;
    if (isIos && !isStandalone && !localStorage.getItem('tele_ios_a2hs_dismissed')) {
      const tip = document.createElement('div');
      tip.className = 'ios-a2hs-banner';
      tip.innerHTML = `
        <img src="icons/icon48.png" alt="" width="34" height="34" />
        <div class="ios-a2hs-text">
          <strong>Cài Tele Language lên màn hình iPhone</strong>
          <span>Nhấn nút <b>Chia sẻ (↑)</b> trên Safari → chọn <b>Thêm vào MH chính</b> để mở toàn màn hình.</span>
        </div>
        <button type="button" class="ios-a2hs-close" aria-label="Đóng">✕</button>
      `;
      tip.querySelector('.ios-a2hs-close').addEventListener('click', () => {
        localStorage.setItem('tele_ios_a2hs_dismissed', '1');
        tip.remove();
      });
      document.body.appendChild(tip);
    }
  });
})();

document.addEventListener('touchstart', (e) => {
  if (!document.body.classList.contains('ios-drawer-open')) return;
  const sb = document.getElementById('leftSidebar');
  const btn = document.getElementById('iosDrawerToggleBtn');
  if (sb && !sb.contains(e.target) && (!btn || !btn.contains(e.target))) {
    document.body.classList.remove('ios-drawer-open');
  }
}, { passive: true });
