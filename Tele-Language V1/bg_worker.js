/*! Tele Language v5.7 Studio — iOS PWA Background Worker Host */
(() => {
  const ROOT_URL = new URL('./', self.location.href).href;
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
  const messageListeners = new Set();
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
    const alarmObj = {
      name,
      scheduledTime: entry?.scheduledTime || Date.now(),
      periodInMinutes: entry?.periodInMinutes
    };
    if (entry && !entry.periodInMinutes) {
      activeAlarms.delete(name);
    }
    for (const fn of alarmListeners) {
      try { fn(alarmObj); } catch {}
    }
  }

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
            self.postMessage({ __teleBridge: 'STORAGE_CHANGED', changes, areaName: ns });
          }
        });
        if (typeof cb === 'function') { p.then(() => cb()); return; }
        return p;
      },
      remove(keys, cb) {
        const p = idbRemoveKeys(ns, keys).then((changes) => {
          if (Object.keys(changes).length) {
            for (const fn of storageListeners) { try { fn(changes, ns); } catch {} }
            self.postMessage({ __teleBridge: 'STORAGE_CHANGED', changes, areaName: ns });
          }
        });
        if (typeof cb === 'function') { p.then(() => cb()); return; }
        return p;
      },
      clear(cb) {
        const p = idbClearNamespace(ns).then((changes) => {
          if (Object.keys(changes).length) {
            for (const fn of storageListeners) { try { fn(changes, ns); } catch {} }
            self.postMessage({ __teleBridge: 'STORAGE_CHANGED', changes, areaName: ns });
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

  const nativeFetch = self.fetch.bind(self);
  self.fetch = async function(input, init) {
    const urlStr = typeof input === 'string' ? input : (input?.url || String(input));
    if (urlStr.startsWith(ROOT_URL) || !/^https?:\/\//i.test(urlStr)) {
      return nativeFetch(input, init);
    }
    try {
      return await nativeFetch(input, init);
    } catch (err) {
      if (urlStr.includes('translate.googleapis.com/translate_a/single')) {
        const u = new URL(urlStr);
        const q = u.searchParams.get('q') || '';
        const sl = u.searchParams.get('sl') || 'en';
        const tl = u.searchParams.get('tl') || 'vi';
        const pair = `${sl === 'auto' ? 'en' : sl}|${tl}`;
        const fbRes = await nativeFetch(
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
      throw err;
    }
  };

  self.chrome = {
    runtime: {
      id: 'fojkkfgjpiemiaidacgiagdpcjhhdnpg',
      lastError: null,
      getURL: (rel = '') => new URL(String(rel).replace(/^\/+/, ''), ROOT_URL).href,
      onInstalled: { addListener: (fn) => setTimeout(() => { try { fn({ reason: 'install' }); } catch {} }, 50) },
      onStartup: { addListener: () => {} },
      onMessage: { addListener: (fn) => messageListeners.add(fn) },
      sendMessage: (msg, cb) => {
        self.postMessage({ __teleBridge: 'BG_TO_UI_MSG', msg });
        if (typeof cb === 'function') cb({ ok: true });
        return Promise.resolve({ ok: true });
      }
    },
    storage: {
      local: makeArea('local'),
      sync: makeArea('sync'),
      session: makeArea('session'),
      onChanged: { addListener: (fn) => storageListeners.add(fn) }
    },
    alarms: {
      create(nameOrInfo, maybeInfo) {
        const name = typeof nameOrInfo === 'string' ? nameOrInfo : '';
        const info = typeof nameOrInfo === 'object' ? nameOrInfo : (maybeInfo || {});
        clearAlarmByName(name);
        const now = Date.now();
        let delayMs = 1000;
        if (typeof info.when === 'number') {
          delayMs = Math.max(50, info.when - now);
        } else if (typeof info.delayInMinutes === 'number') {
          delayMs = Math.max(50, info.delayInMinutes * 60 * 1000);
        } else if (typeof info.periodInMinutes === 'number') {
          delayMs = Math.max(50, info.periodInMinutes * 60 * 1000);
        }
        const entry = {
          name,
          scheduledTime: now + delayMs,
          periodInMinutes: info.periodInMinutes,
          timeoutId: null,
          intervalId: null
        };
        entry.timeoutId = setTimeout(() => {
          fireAlarm(name);
          if (info.periodInMinutes && activeAlarms.has(name)) {
            const periodMs = Math.max(1000, info.periodInMinutes * 60 * 1000);
            entry.intervalId = setInterval(() => fireAlarm(name), periodMs);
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
      onAlarm: { addListener: (fn) => alarmListeners.add(fn) }
    },
    notifications: {
      create(idOrOpts, maybeOpts, maybeCb) {
        const opts = typeof idOrOpts === 'object' ? idOrOpts : (maybeOpts || {});
        const cb = typeof idOrOpts === 'object' ? maybeOpts : maybeCb;
        const notifId = typeof idOrOpts === 'string' && idOrOpts ? idOrOpts : `n_${Date.now()}`;
        self.postMessage({ __teleBridge: 'SHOW_NOTIFICATION', id: notifId, options: opts });
        if (typeof cb === 'function') cb(notifId);
        return Promise.resolve(notifId);
      },
      clear(id, cb) {
        if (typeof cb === 'function') cb(true);
        return Promise.resolve(true);
      }
    },
    action: {
      setBadgeText: () => Promise.resolve(),
      setBadgeBackgroundColor: () => Promise.resolve(),
      setIcon: () => Promise.resolve()
    },
    commands: { onCommand: { addListener: () => {} } },
    sidePanel: { open: () => Promise.resolve() },
    declarativeNetRequest: {
      updateDynamicRules: () => Promise.resolve(),
      getDynamicRules: () => Promise.resolve([])
    },
    permissions: {
      contains: (_, cb) => { if (cb) cb(true); return Promise.resolve(true); },
      request: (_, cb) => { if (cb) cb(true); return Promise.resolve(true); }
    },
    scripting: {
      executeScript: () => Promise.resolve([]),
      insertCSS: () => Promise.resolve()
    },
    windows: {
      getLastFocused: () => Promise.resolve({ id: 1 }),
      getCurrent: (cb) => { if (cb) cb({ id: 1 }); return Promise.resolve({ id: 1 }); }
    },
    tabs: {
      query: (_, cb) => { const t = [{ id: 1, url: ROOT_URL, active: true }]; if (cb) cb(t); return Promise.resolve(t); },
      create: (opts) => { self.postMessage({ __teleBridge: 'OPEN_URL', url: opts?.url }); return Promise.resolve({ id: 2 }); },
      update: () => Promise.resolve({}),
      sendMessage: (_, __, cb) => { if (cb) cb({ ok: false }); return Promise.resolve({ ok: false }); },
      onUpdated: { addListener: () => {} }
    }
  };

  self.addEventListener('message', (ev) => {
    const data = ev.data;
    if (!data || typeof data !== 'object') return;
    if (data.__teleBridge === 'STORAGE_CHANGED_FROM_UI') {
      for (const fn of storageListeners) {
        try { fn(data.changes, data.areaName); } catch {}
      }
      return;
    }
    if (data.__teleBridge === 'UI_TO_BG_MSG') {
      const { reqId, msg } = data;
      let responded = false;
      const sendResponse = (reply) => {
        if (responded) return;
        responded = true;
        self.postMessage({ __teleBridge: 'BG_MSG_REPLY', reqId, reply });
      };
      let asyncKeepChannel = false;
      for (const fn of messageListeners) {
        try {
          const ret = fn(msg, { id: 'fojkkfgjpiemiaidacgiagdpcjhhdnpg', url: ROOT_URL }, sendResponse);
          if (ret === true) asyncKeepChannel = true;
        } catch (err) {
          sendResponse({ ok: false, error: err?.message || 'Worker error' });
        }
      }
      if (!asyncKeepChannel && !responded) {
        sendResponse({ ok: false, error: 'No handler registered' });
      }
    }
  });

  importScripts('background.js');
})();
