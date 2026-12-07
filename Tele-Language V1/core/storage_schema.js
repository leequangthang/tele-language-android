/*! Tele Language v5.4.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
const root =typeof globalThis !=='undefined' ? globalThis :self;
root.TeleCore =root.TeleCore || {};
if (root.TeleCore.__SCHEMA_LOADED__) return;
root.TeleCore.__SCHEMA_LOADED__ =true;
const DAY_MS =24 * 60 * 60 * 1000;
const SCHEMA_VERSION_V54 =10;
const SUPPORTED_STUDY_LANGS =Object.freeze(['en','zh','ko','de','ja']);
function normalizeStudyLang(raw) {
const s =String(raw || '').trim().toLowerCase();
if (s ==='zh' || s.startsWith('zh-') || s ==='cn') return 'zh';
if (s ==='ko' || s.startsWith('ko-') || s ==='kr') return 'ko';
if (s ==='de' || s.startsWith('de-')) return 'de';
if (s ==='ja' || s.startsWith('ja-') || s ==='jp') return 'ja';
return 'en';
}
const DEFAULT_LANG_BAND ={
en:'A1–A2',
zh:'HSK 1–2',
ko:'TOPIK I (1–2)',
de:'Goethe A1–A2',
ja:'JLPT N5'
};
const DEFAULT_LANG_CARD_LEVEL ={
en:'B1',
zh:'HSK 2',
ko:'TOPIK 2',
de:'A2',
ja:'N4'
};
const DEFAULT_LANG_GOAL_NOTE ={
en:'Sử dụng thành thạo từ vựng, ngữ pháp và phản xạ viết - nói tiếng Anh tự nhiên mỗi ngày',
zh:'Nắm chắc Pinyin, chữ Hán cốt lõi, ngữ pháp HSK và giao tiếp tiếng Trung tự nhiên mỗi ngày',
ko:'Làm chủ Hangul, từ vựng - ngữ pháp TOPIK và phản xạ giao tiếp tiếng Hàn chuẩn mực mỗi ngày',
de:'Nắm chắc giống danh từ der/die/das, ngữ pháp Goethe A1–C1 và giao tiếp tiếng Đức tự tin',
ja:'Thành thạo Kana, Kanji, mẫu ngữ pháp JLPT N5–N1 và hội thoại tiếng Nhật tự nhiên mỗi ngày'
};
function sanitizeCardLevelBadge(rawLevel,langId ='en') {
const normLang =normalizeStudyLang(langId);
const s =sanitizePlainText(rawLevel || '',24);
if (!s) return DEFAULT_LANG_CARD_LEVEL[normLang] || 'B1';
const validRe =/^(?:A1|A2|B1|B2|C1|C2|A1-A2|A1–A2|A2-B1|B1-B2|C1-C2|C1–C2|HSK\s*[1-6](?:[-–][1-6])?|TOPIK\s*(?:I|II|[1-6])(?:\s*\([^)]+\))?|Goethe\s*(?:A1|A2|B1|B2|C1|C2)(?:[-–](?:A2|C2))?|(?:JLPT\s*)?N[1-5](?:[-–]N[1-5])?)$/i;
return validRe.test(s) ? s :(DEFAULT_LANG_CARD_LEVEL[normLang] || 'B1');
}
function normalizeLangTaggedArray(arr,fallbackLang ='en') {
if (!Array.isArray(arr)) return [];
const defL =normalizeStudyLang(fallbackLang);
return arr.map((it) => {
if (!it || typeof it !=='object') return it;
return {...it,lang:normalizeStudyLang(it.lang || defL) };
});
}
const META_STORAGE_KEY ='__teleMetaV54';
const DEVICE_ID_STORAGE_KEY ='__teleDeviceIdV54';
const SNAPSHOT_FALLBACK_KEY ='__teleLastSnapshotV54';
const SYNC_QUOTA_TOTAL_BYTES =102400;
const SYNC_QUOTA_ITEM_BYTES =8192;
const SYNC_SAFE_ITEM_BUDGET =7400;
const safeNum =(val,fallback =0) => {
if (val ===null || val ===undefined || val ==='' || typeof val ==='boolean') return fallback;
const n =Number(val);
return Number.isFinite(n) ? n :fallback;
};
function toUtcMs(val,fallback =0) {
if (typeof val ==='number' && Number.isFinite(val) && val > 0) return Math.floor(val);
if (typeof val ==='string' && val.trim()) {
const asNum =Number(val);
if (Number.isFinite(asNum) && asNum > 0) return Math.floor(asNum);
const parsed =Date.parse(val);
if (Number.isFinite(parsed) && parsed > 0) return parsed;
}
return fallback;
}
function normalizeNfc(val) {
if (typeof val !=='string') return val ===undefined || val ===null ? '' :String(val);
try {
return val.normalize('NFC');
} catch {
return val;
}
}
function sanitizePlainText(raw,maxLen =4000) {
const str =normalizeNfc(raw)
.replace(/\u0000/g,'')
.replace(/[\u202A-\u202E\u2066-\u2069]/g,'')
.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi,' ')
.replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi,' ')
.replace(/<[^>]*>/g,' ')
.replace(/\s+/g,' ')
.trim();
return str.length > maxLen ? str.slice(0,maxLen) :str;
}
function sanitizeMultilineText(raw,maxLen =12000) {
const str =normalizeNfc(raw)
.replace(/\u0000/g,'')
.replace(/[\u202A-\u202E\u2066-\u2069]/g,'')
.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi,'')
.replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi,'')
.replace(/<\/?[a-z][^>]*>/gi,'')
.trim();
return str.length > maxLen ? str.slice(0,maxLen) :str;
}
function sanitizeForAiPrompt(raw,maxLen =16000) {
const safeMax =Math.max(500,Number(maxLen) || 16000);
const redactor =root.TeleCore?.ErrorHandler?.redactSecrets || ((s) => String(s ?? ''));
const redacted =redactor(sanitizeMultilineText(raw,Math.max(36000,safeMax * 2)))
.replace(/\b(?:\d[ -]*?){13,19}\b/g,'[REDACTED_CARD]')
.trim();
return redacted.length > safeMax ? `${redacted.slice(0, safeMax)}…` :redacted;
}
 
function sanitizeExternalHttpUrl(rawUrl,requireHttps =false) {
if (!rawUrl || typeof rawUrl !=='string') return '';
const trimmed =rawUrl.trim();
if (!trimmed) return '';
try {
const parsed =new URL(trimmed);
if (parsed.protocol ==='https:') return parsed.toString();
if (!requireHttps && parsed.protocol ==='http:') return parsed.toString();
return '';
} catch {
return '';
}
}
 
function sanitizeHttpsUrl(rawUrl) {
if (!rawUrl || typeof rawUrl !=='string') return '';
const trimmed =rawUrl.trim();
if (!trimmed) return '';
if (/^(?:assets|icons|fonts)\/[A-Za-z0-9_./-]+$/i.test(trimmed) && !trimmed.includes('..')) {
try {
if (typeof chrome !=='undefined' && chrome.runtime?.getURL) {
return chrome.runtime.getURL(trimmed);
}
} catch {}
return trimmed;
}
if (trimmed.startsWith('chrome-extension://')) {
try {
const myOrigin =typeof chrome !=='undefined' && chrome.runtime?.id
? `chrome-extension://${chrome.runtime.id}/`
:'chrome-extension://';
if (trimmed.startsWith(myOrigin)) return trimmed;
} catch {}
return '';
}
try {
const parsed =new URL(trimmed);
if (parsed.protocol ==='https:') return parsed.toString();
return '';
} catch {
return '';
}
}
function resolveAssetOrHttpsUrl(rawUrl) {
return sanitizeHttpsUrl(rawUrl);
}
function getTodayIsoKey(date =new Date()) {
const dObj =date instanceof Date && !Number.isNaN(date.getTime()) ? date :new Date();
const y =dObj.getFullYear();
const m =String(dObj.getMonth() + 1).padStart(2,'0');
const d =String(dObj.getDate()).padStart(2,'0');
return `${y}-${m}-${d}`;
}
function utf8ByteLength(str) {
try {
return new TextEncoder().encode(String(str ?? '')).length;
} catch {
return String(str ?? '').length * 2;
}
}
const SYSTEM_BLOCKED_PROTOCOLS =new Set([
'chrome:',
'chrome-extension:',
'edge:',
'about:',
'view-source:',
'devtools:',
'moz-extension:',
'file:',
'javascript:',
'data:'
]);
const BUILTIN_SENSITIVE_HOST_PATTERNS =[
/^chromewebstore\.google\.com$/i,
/^chrome\.google\.com$/i,
/^microsoftedge\.microsoft\.com$/i,
/^accounts\.google\.com$/i,
/^myaccount\.google\.com$/i,
/(?:^|\.)paypal\.com$/i,
/(?:^|\.)stripe\.com$/i,
/(?:^|\.)(?:vietcombank|techcombank|bidv|vietinbank|mbbank|acb|vpbank|tpbank|sacombank|agribank|vib|hdbank|ocb|msb|seabank|lpbank|shinhan|hsbc|citibank|chase|bankofamerica|wellsfargo)\.(?:com|vn|com\.vn)$/i,
/^127\.0\.0\.1$/i,
/^192\.168\.\d+\.\d+$/i,
/^10\.\d+\.\d+\.\d+$/i
];
const CORE_SUPPORTED_MEDIA_PATTERNS =[
/(?:^|\.)youtube\.com$/i,
/(?:^|\.)netflix\.com$/i,
/(?:^|\.)ted\.com$/i,
/(?:^|\.)coursera\.org$/i
];
function normalizeDomainRule(rawRule) {
const s =String(rawRule || '').trim().toLowerCase();
if (!s) return '';
try {
if (s.includes('://')) return new URL(s).hostname.toLowerCase().replace(/^www\./,'');
} catch {}
return s.replace(/^\*\./,'').replace(/^www\./,'').replace(/\/.*$/,'').trim();
}
function hostMatchesRule(hostname,rule) {
const h =String(hostname || '').toLowerCase().replace(/^www\./,'');
const r =normalizeDomainRule(rule);
if (!h || !r) return false;
return h ===r || h.endsWith(`.${r}`);
}
function evaluateUrlPolicy(urlStr,allowlist =[],blocklist =[]) {
if (!urlStr || typeof urlStr !=='string') {
return {allowed:false,reason:'empty_url',category:'UnsupportedWebsite',originPattern:'' };
}
let parsed;
try {
parsed =new URL(urlStr);
} catch {
return {allowed:false,reason:'invalid_url',category:'UnsupportedWebsite',originPattern:'' };
}
if (SYSTEM_BLOCKED_PROTOCOLS.has(parsed.protocol)) {
return {
allowed:false,
reason:'browser_protected_protocol',
category:'UnsupportedWebsite',
hostname:parsed.hostname || parsed.protocol,
originPattern:''
};
}
if (parsed.protocol !=='https:' && parsed.protocol !=='http:') {
return {
allowed:false,
reason:'unsupported_protocol',
category:'UnsupportedWebsite',
hostname:parsed.hostname,
originPattern:''
};
}
const host =parsed.hostname.toLowerCase();
const originPattern =`${parsed.protocol}//${host}/*`;
const userAllow =Array.isArray(allowlist) ? allowlist :[];
const userBlock =Array.isArray(blocklist) ? blocklist :[];
if (userBlock.some((r) => hostMatchesRule(host,r))) {
return {
allowed:false,
reason:'user_blocklist',
category:'UnsupportedWebsite',
hostname:host,
originPattern
};
}
const explicitlyAllowed =userAllow.some((r) => hostMatchesRule(host,r));
if (!explicitlyAllowed && BUILTIN_SENSITIVE_HOST_PATTERNS.some((re) => re.test(host))) {
return {
allowed:false,
reason:'sensitive_financial_or_auth_site',
category:'UnsupportedWebsite',
hostname:host,
originPattern
};
}
const isCoreMedia =CORE_SUPPORTED_MEDIA_PATTERNS.some((re) => re.test(host));
return {
allowed:true,
reason:explicitlyAllowed ? 'user_allowlist' :(isCoreMedia ? 'core_media' :'standard_web'),
isCoreMedia,
explicitlyAllowed,
hostname:host,
originPattern
};
}
async function hasOriginPermission(urlStr) {
const policy =evaluateUrlPolicy(urlStr);
if (!policy.allowed || !policy.originPattern) return false;
if (policy.isCoreMedia) return true;
if (typeof chrome ==='undefined' || !chrome.permissions?.contains) return true;
try {
return await chrome.permissions.contains({origins:[policy.originPattern] });
} catch {
return false;
}
}
async function requestOriginPermission(urlStr) {
const policy =evaluateUrlPolicy(urlStr);
if (!policy.allowed || !policy.originPattern) {
return {ok:false,granted:false,reason:policy.reason };
}
if (typeof chrome ==='undefined' || !chrome.permissions?.request) {
return {ok:true,granted:true,originPattern:policy.originPattern };
}
try {
const granted =await chrome.permissions.request({origins:[policy.originPattern] });
return {ok:granted,granted,originPattern:policy.originPattern,hostname:policy.hostname };
} catch (err) {
const eh =root.TeleCore?.ErrorHandler;
const classified =eh?.classifyError
? eh.classifyError(err,'Cấp quyền trang web','PermissionError')
:err;
return {ok:false,granted:false,error:classified?.message || 'Không thể cấp quyền trên trang này.' };
}
}
const DB_NAME ='TeleLanguageCompanionDB';
const DB_VERSION =4;
let dbPromise =null;
function openTeleDB() {
if (typeof indexedDB ==='undefined') return Promise.resolve(null);
if (dbPromise) return dbPromise;
dbPromise =new Promise((resolve) => {
try {
const req =indexedDB.open(DB_NAME,DB_VERSION);
req.onupgradeneeded =(ev) => {
const db =ev.target.result;
if (!db.objectStoreNames.contains('error_events')) {
const s1 =db.createObjectStore('error_events',{keyPath:'id' });
s1.createIndex?.('by_createdAt','createdAt',{unique:false });
}
if (!db.objectStoreNames.contains('sentence_attempts')) {
const s2 =db.createObjectStore('sentence_attempts',{keyPath:'id' });
s2.createIndex?.('by_word','word',{unique:false });
}
if (!db.objectStoreNames.contains('shadowing_clips')) {
const s3 =db.createObjectStore('shadowing_clips',{keyPath:'id' });
s3.createIndex?.('by_createdAt','createdAt',{unique:false });
}
if (!db.objectStoreNames.contains('wallpapers')) {
db.createObjectStore('wallpapers',{keyPath:'id' });
}
if (!db.objectStoreNames.contains('polaroids')) {
db.createObjectStore('polaroids',{keyPath:'id' });
}
if (!db.objectStoreNames.contains('custom_books')) {
const sb =db.createObjectStore('custom_books',{keyPath:'id' });
sb.createIndex?.('by_createdAt','createdAt',{unique:false });
}
if (!db.objectStoreNames.contains('backup_snapshots')) {
const snap =db.createObjectStore('backup_snapshots',{keyPath:'id' });
snap.createIndex?.('by_createdAt','createdAt',{unique:false });
}
};
req.onsuccess =() => resolve(req.result);
req.onerror =() => {dbPromise =null;resolve(null);};
} catch {
dbPromise =null;
resolve(null);
}
});
return dbPromise;
}
async function idbPut(storeName,record) {
const db =await openTeleDB();
if (!db) return false;
return new Promise((resolve) => {
try {
const tx =db.transaction(storeName,'readwrite');
tx.objectStore(storeName).put(record);
if ('oncomplete' in tx) {
tx.oncomplete =() => resolve(true);
tx.onerror =() => resolve(false);
} else {
resolve(true);
}
} catch {
resolve(false);
}
});
}
async function idbGet(storeName,id) {
const db =await openTeleDB();
if (!db || !id) return null;
return new Promise((resolve) => {
try {
const tx =db.transaction(storeName,'readonly');
const req =tx.objectStore(storeName).get(id);
if (req && 'onsuccess' in req) {
req.onsuccess =() => resolve(req.result || null);
req.onerror =() => resolve(null);
} else {
resolve(null);
}
} catch {
resolve(null);
}
});
}
async function idbGetAll(storeName,maxItems =40) {
const db =await openTeleDB();
if (!db) return [];
return new Promise((resolve) => {
try {
const tx =db.transaction(storeName,'readonly');
const store =tx.objectStore(storeName);
if (typeof store.getAll !=='function') {
resolve([]);
return;
}
const req =store.getAll();
if (req && 'onsuccess' in req) {
req.onsuccess =() => {
const arr =Array.isArray(req.result) ? req.result :[];
arr.sort((a,b) => safeNum(b.createdAtMs,0) - safeNum(a.createdAtMs,0) || String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
resolve(arr.slice(0,maxItems));
};
req.onerror =() => resolve([]);
} else {
resolve([]);
}
} catch {
resolve([]);
}
});
}
async function idbDelete(storeName,id) {
const db =await openTeleDB();
if (!db) return false;
return new Promise((resolve) => {
try {
const tx =db.transaction(storeName,'readwrite');
tx.objectStore(storeName).delete(id);
if ('oncomplete' in tx) {
tx.oncomplete =() => resolve(true);
tx.onerror =() => resolve(false);
} else {
resolve(true);
}
} catch {
resolve(false);
}
});
}
async function idbClearAllStores() {
const db =await openTeleDB();
if (!db) return false;
const stores =['error_events','sentence_attempts','shadowing_clips','wallpapers','polaroids','custom_books','backup_snapshots'];
await Promise.all(stores.map((st) => new Promise((resolve) => {
try {
if (!db.objectStoreNames.contains(st)) { resolve(true); return; }
const tx =db.transaction(st,'readwrite');
tx.objectStore(st).clear();
if ('oncomplete' in tx) {
tx.oncomplete =() => resolve(true);
tx.onerror =() => resolve(false);
} else {
resolve(true);
}
} catch {
resolve(false);
}
})));
return true;
}
const TRACKED_PARTITIONS =new Set([
'vocabList',
'vocabClearedIntentionally',
'smartTimerState',
'manualLookupHistory',
'vocabDecks',
'savedVideos',
'savedStructures',
'studyActivityDays',
'userLearningProfile',
'dailyStudySession',
'deskCustomization',
'subtitleStyleConfig',
'teleWritingStudioV4',
'teleIpaProgressV52',
'teleGrammarMasteryV1',
'knownSubtitleTerms',
'customShortcuts',
'siteAllowlist',
'siteBlocklist',
'theme',
'targetLang'
]);
const PROTECTED_NON_EMPTY_PARTITIONS =new Set([
'vocabList',
'userLearningProfile',
'studyActivityDays',
'savedVideos',
'deskCustomization'
]);
const namespaceQueues =new Map();
let cachedDeviceId ='';
let lastReadFailureAt =0;
function isExtensionContextValid() {
try {
return Boolean(typeof chrome !=='undefined' && chrome.runtime && chrome.runtime.id);
} catch {
return false;
}
}
function makeStorageError(message,code ='STORAGE_ERROR') {
const EH =root.TeleCore?.ErrorHandler;
if (EH?.TeleError) {
return new EH.TeleError(EH.ERROR_CATEGORIES.STORAGE,message,{
code,
location:'Bộ nhớ cục bộ'
});
}
const err =new Error(message);
err.name ='StorageError';
err.category ='StorageError';
err.code =code;
return err;
}
function enqueueWrite(namespace,taskFn) {
const ns =String(namespace || 'global');
const prev =namespaceQueues.get(ns) || Promise.resolve();
const next =prev
.catch(() => {})
.then(() => taskFn());
namespaceQueues.set(
ns,
next.finally(() => {
if (namespaceQueues.get(ns) ===next) {
namespaceQueues.delete(ns);
}
})
);
return next;
}
async function ensureDeviceId() {
if (cachedDeviceId) return cachedDeviceId;
if (!isExtensionContextValid()) {
cachedDeviceId ='ephemeral_ctx';
return cachedDeviceId;
}
try {
const got =await chrome.storage.local.get([DEVICE_ID_STORAGE_KEY]);
if (typeof got?.[DEVICE_ID_STORAGE_KEY] ==='string' && got[DEVICE_ID_STORAGE_KEY]) {
cachedDeviceId =got[DEVICE_ID_STORAGE_KEY];
return cachedDeviceId;
}
const rand =typeof crypto !=='undefined' && crypto.randomUUID
? crypto.randomUUID().slice(0,12)
:`${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
cachedDeviceId =`dev_${rand}`;
await chrome.storage.local.set({[DEVICE_ID_STORAGE_KEY]:cachedDeviceId });
return cachedDeviceId;
} catch {
cachedDeviceId ='dev_fallback';
return cachedDeviceId;
}
}
 
async function safeStorageGetResult(keys,options ={}) {
const {includeMeta =false,throwOnError =false } =options;
if (!isExtensionContextValid()) {
lastReadFailureAt =Date.now();
const EH =root.TeleCore?.ErrorHandler;
EH?.triggerContextInvalidTeardown?.(false);
const err =EH?.TeleError
? new EH.TeleError(EH.ERROR_CATEGORIES.CONTEXT_INVALID,'Ngữ cảnh tiện ích đã hết hiệu lực',{location:'Đọc dữ liệu' })
:makeStorageError('Extension context invalidated','CONTEXT_INVALID');
if (throwOnError) throw err;
return {ok:false,data:null,initializedKeys:[],uninitializedKeys:[],error:err };
}
try {
const reqKeys =Array.isArray(keys)
? (includeMeta ? Array.from(new Set([...keys,META_STORAGE_KEY])) :keys)
:keys;
const rawData =await chrome.storage.local.get(reqKeys);
if (chrome.runtime?.lastError) {
throw makeStorageError(chrome.runtime.lastError.message || 'chrome.storage.local.get lỗi','CHROME_LAST_ERROR');
}
const dataObj =rawData && typeof rawData ==='object' ? rawData :{};
const keyList =Array.isArray(keys)
? keys
:(keys && typeof keys ==='object' ? Object.keys(keys) :Object.keys(dataObj));
const initializedKeys =keyList.filter((k) => Object.prototype.hasOwnProperty.call(dataObj,k) && dataObj[k] !==undefined);
const uninitializedKeys =keyList.filter((k) => !Object.prototype.hasOwnProperty.call(dataObj,k) || dataObj[k] ===undefined);
return {
ok:true,
data:dataObj,
initializedKeys,
uninitializedKeys,
meta:dataObj[META_STORAGE_KEY] || {},
error:null
};
} catch (rawErr) {
lastReadFailureAt =Date.now();
const err =rawErr?.category ? rawErr :makeStorageError(rawErr?.message || 'Lỗi đọc chrome.storage.local','LOCAL_READ_FAILED');
if (throwOnError) throw err;
return {ok:false,data:null,initializedKeys:[],uninitializedKeys:[],error:err };
}
}
 
async function safeStorageGet(keys) {
const res =await safeStorageGetResult(keys);
if (res.ok && res.data) return res.data;
const failedSentinel ={};
Object.defineProperty(failedSentinel,'__storageReadFailed__',{value:true,enumerable:false });
Object.defineProperty(failedSentinel,'__storageError__',{value:res.error,enumerable:false });
return failedSentinel;
}
async function safeStorageGetOrThrow(keys) {
const res =await safeStorageGetResult(keys,{throwOnError:true });
return res.data;
}
function stampVocabItemsUpdatedAt(list,nowMs =Date.now(),prevList =null) {
if (!Array.isArray(list)) return [];
const prevByWord =new Map();
if (Array.isArray(prevList)) {
for (const oldItem of prevList) {
const lg =normalizeStudyLang(oldItem?.lang || 'en');
const wk =normalizeNfc(String(oldItem?.word || '')).trim().toLowerCase();
if (wk) prevByWord.set(`${lg}::${wk}`,oldItem);
}
}
return list.map((item) => {
if (!item || typeof item !=='object') return item;
const lg =normalizeStudyLang(item.lang || 'en');
const wk =normalizeNfc(String(item.word || '')).trim().toLowerCase();
const prev =wk ? prevByWord.get(`${lg}::${wk}`) :null;
let itemTs =Math.max(
toUtcMs(item.updatedAt,0),
toUtcMs(item.lastReviewedAt,0),
toUtcMs(item.createdAt,0)
) || nowMs;
if (prev) {
const changed =
prev.translation !==item.translation ||
safeNum(prev.reviewCount,0) !==safeNum(item.reviewCount,0) ||
safeNum(prev.nextReviewAt,0) !==safeNum(item.nextReviewAt,0) ||
Boolean(prev.mastered) !==Boolean(item.mastered) ||
safeNum(prev.interval,0) !==safeNum(item.interval,0) ||
safeNum(prev.easeFactor,2.5) !==safeNum(item.easeFactor,2.5) ||
prev.nuanceNote !==item.nuanceNote ||
prev.context !==item.context ||
prev.deckId !==item.deckId;
if (changed && itemTs <=toUtcMs(prev.updatedAt,0)) {
itemTs =nowMs;
}
}
return {
...item,
lang:lg,
updatedAt:itemTs
};
});
}
 
async function writeLocalManaged(patch,options ={}) {
if (!patch || typeof patch !=='object') {
return {ok:false,error:makeStorageError('Dữ liệu ghi không hợp lệ','INVALID_PATCH') };
}
if (!isExtensionContextValid()) {
root.TeleCore?.ErrorHandler?.triggerContextInvalidTeardown?.(false);
return {ok:false,error:makeStorageError('Ngữ cảnh tiện ích đã hết hiệu lực','CONTEXT_INVALID') };
}
const ns =options.namespace || 'local';
return enqueueWrite(ns,async () => {
try {
const patchKeys =Object.keys(patch);
const trackedInPatch =patchKeys.filter((k) => TRACKED_PARTITIONS.has(k));
const recentReadFault =Date.now() - lastReadFailureAt < 5000;
if (recentReadFault && !options.allowOverwriteOnFault) {
const riskyKeys =patchKeys.filter((k) => PROTECTED_NON_EMPTY_PARTITIONS.has(k));
if (riskyKeys.length > 0) {
const checkExisting =await chrome.storage.local.get(riskyKeys);
for (const rk of riskyKeys) {
const curVal =checkExisting?.[rk];
const nextVal =patch[rk];
const curHasData =Array.isArray(curVal) ? curVal.length > 0 :Boolean(curVal && Object.keys(curVal).length > 0);
const nextIsEmpty =Array.isArray(nextVal) ? nextVal.length ===0 :(!nextVal || Object.keys(nextVal).length ===0);
if (curHasData && nextIsEmpty) {
throw makeStorageError(`Chặn ghi đè rỗng lên phân vùng bảo vệ «${rk}» sau lỗi đọc tạm thời`,'PROTECTED_OVERWRITE_BLOCKED');
}
}
}
}
const nowMs =Date.now();
const finalPatch ={...patch };
if (Array.isArray(finalPatch.vocabList)) {
let prevVocab =null;
let prevTombs ={};
if (!options.isInitialSeed) {
try {
const prevRead =await chrome.storage.local.get(['vocabList','deletedVocabTombstones']);
prevVocab =Array.isArray(prevRead?.vocabList) ? prevRead.vocabList :null;
prevTombs =(prevRead?.deletedVocabTombstones && typeof prevRead.deletedVocabTombstones ==='object')
? {...prevRead.deletedVocabTombstones }
:{};
} catch {}
}
finalPatch.vocabList =stampVocabItemsUpdatedAt(finalPatch.vocabList,nowMs,prevVocab);
if (Array.isArray(prevVocab) && !options.skipTombstoneTracking) {
const nextWordSet =new Set(
finalPatch.vocabList
.map((v) => {
const w =normalizeNfc(String(v?.word || '')).trim().toLowerCase();
return w ? `${normalizeStudyLang(v?.lang || 'en')}::${w}` :'';
})
.filter(Boolean)
);
let tombChanged =false;
for (const oldCard of prevVocab) {
const w =normalizeNfc(String(oldCard?.word || '')).trim().toLowerCase();
const lg =normalizeStudyLang(oldCard?.lang || 'en');
const tk =w ? `${lg}::${w}` :'';
if (tk && !nextWordSet.has(tk)) {
prevTombs[tk] =nowMs;
if (lg ==='en' && w in prevTombs) delete prevTombs[w];
tombChanged =true;
}
}
for (const tk of nextWordSet) {
if (tk in prevTombs) {
delete prevTombs[tk];
tombChanged =true;
}
if (tk.startsWith('en::')) {
const bare =tk.slice(4);
if (bare in prevTombs) {
delete prevTombs[bare];
tombChanged =true;
}
}
}
if (tombChanged && !('deletedVocabTombstones' in finalPatch)) {
const pruned =Object.entries(prevTombs)
.sort((a,b) => safeNum(b[1],0) - safeNum(a[1],0))
.slice(0,500);
finalPatch.deletedVocabTombstones =Object.fromEntries(pruned);
}
}
}
if (Array.isArray(finalPatch.vocabDecks)) {
finalPatch.vocabDecks =normalizeLangTaggedArray(finalPatch.vocabDecks,'en');
}
if (Array.isArray(finalPatch.savedVideos)) {
finalPatch.savedVideos =normalizeLangTaggedArray(finalPatch.savedVideos,'en');
}
if (Array.isArray(finalPatch.savedStructures)) {
finalPatch.savedStructures =normalizeLangTaggedArray(finalPatch.savedStructures,'en');
}
if (trackedInPatch.length > 0) {
const deviceId =await ensureDeviceId();
const metaRead =await chrome.storage.local.get([META_STORAGE_KEY]);
const prevMeta =(metaRead?.[META_STORAGE_KEY] && typeof metaRead[META_STORAGE_KEY] ==='object')
? {...metaRead[META_STORAGE_KEY] }
:{};
for (const pk of trackedInPatch) {
const prevEntry =prevMeta[pk] || {};
if (options.isInitialSeed && !prevMeta[pk]) {
prevMeta[pk] ={
schemaVersion:SCHEMA_VERSION_V54,
updatedAt:0,
revision:0,
deviceId
};
} else {
prevMeta[pk] ={
schemaVersion:SCHEMA_VERSION_V54,
updatedAt:nowMs,
revision:safeNum(prevEntry.revision,0) + 1,
deviceId
};
}
}
finalPatch[META_STORAGE_KEY] =prevMeta;
}
await chrome.storage.local.set(finalPatch);
if (chrome.runtime?.lastError) {
throw makeStorageError(chrome.runtime.lastError.message || 'Lỗi ghi chrome.storage.local','LOCAL_WRITE_FAILED');
}
return {ok:true,updatedAt:nowMs };
} catch (rawErr) {
const err =rawErr?.category ? rawErr :makeStorageError(rawErr?.message || 'Không thể ghi bộ nhớ cục bộ','LOCAL_WRITE_FAILED');
if (options.throwOnError) throw err;
return {ok:false,error:err };
}
});
}
async function safeStorageSet(patch) {
const res =await writeLocalManaged(patch,{namespace:'local' });
return Boolean(res.ok);
}
async function removeLocalManaged(keys,namespace ='local') {
if (!isExtensionContextValid()) return {ok:false };
return enqueueWrite(namespace,async () => {
try {
await chrome.storage.local.remove(keys);
return {ok:true };
} catch (err) {
return {ok:false,error:makeStorageError(err?.message || 'Lỗi xóa khóa bộ nhớ','LOCAL_REMOVE_FAILED') };
}
});
}
 
async function transactLocal(namespace,keys,mutatorFn) {
return enqueueWrite(namespace || 'local',async () => {
const readRes =await safeStorageGetResult(keys,{includeMeta:true,throwOnError:false });
if (!readRes.ok || !readRes.data) {
return {ok:false,error:readRes.error || makeStorageError('Không đọc được trạng thái trước khi cập nhật','TRANSACT_READ_FAILED') };
}
const nextPatch =await mutatorFn(readRes.data,readRes.meta || {});
if (!nextPatch || typeof nextPatch !=='object' || Object.keys(nextPatch).length ===0) {
return {ok:true,skipped:true,data:readRes.data };
}
const nowMs =Date.now();
const finalPatch ={...nextPatch };
if (Array.isArray(finalPatch.vocabList)) {
finalPatch.vocabList =stampVocabItemsUpdatedAt(finalPatch.vocabList,nowMs);
}
const tracked =Object.keys(finalPatch).filter((k) => TRACKED_PARTITIONS.has(k));
if (tracked.length > 0) {
const deviceId =await ensureDeviceId();
const nextMeta ={...(readRes.meta || {}) };
for (const tk of tracked) {
const prevEntry =nextMeta[tk] || {};
nextMeta[tk] ={
schemaVersion:SCHEMA_VERSION_V54,
updatedAt:nowMs,
revision:safeNum(prevEntry.revision,0) + 1,
deviceId
};
}
finalPatch[META_STORAGE_KEY] =nextMeta;
}
await chrome.storage.local.set(finalPatch);
if (chrome.runtime?.lastError) {
return {ok:false,error:makeStorageError(chrome.runtime.lastError.message,'TRANSACT_WRITE_FAILED') };
}
return {ok:true,data:{...readRes.data,...finalPatch },updatedAt:nowMs };
});
}
const memSessionFallback ={};
async function getSessionState(keys) {
if (isExtensionContextValid() && chrome.storage?.session?.get) {
try {
return await chrome.storage.session.get(keys);
} catch {}
}
if (Array.isArray(keys)) {
const out ={};
keys.forEach((k) => {if (k in memSessionFallback) out[k] =memSessionFallback[k];});
return out;
}
return {...memSessionFallback };
}
async function setSessionState(patch) {
if (!patch || typeof patch !=='object') return false;
Object.assign(memSessionFallback,patch);
if (isExtensionContextValid() && chrome.storage?.session?.set) {
try {
await chrome.storage.session.set(patch);
return true;
} catch {}
}
return true;
}
async function safeSyncGetResult(keys) {
if (!isExtensionContextValid() || !chrome.storage?.sync) {
return {ok:false,data:null,error:makeStorageError('Chrome Sync không khả dụng','SYNC_UNAVAILABLE') };
}
try {
const data =await chrome.storage.sync.get(keys);
if (chrome.runtime?.lastError) {
throw makeStorageError(chrome.runtime.lastError.message,'SYNC_READ_FAILED');
}
return {ok:true,data:data || {},error:null };
} catch (err) {
return {ok:false,data:null,error:makeStorageError(err?.message || 'Lỗi đọc Chrome Sync','SYNC_READ_FAILED') };
}
}
async function safeSyncGet(keys) {
const res =await safeSyncGetResult(keys);
return res.ok && res.data ? res.data :{};
}
async function safeSyncSetResult(patch) {
if (!isExtensionContextValid() || !chrome.storage?.sync) {
return {ok:false,error:makeStorageError('Chrome Sync không khả dụng','SYNC_UNAVAILABLE') };
}
return enqueueWrite('sync',async () => {
try {
let totalNewBytes =0;
for (const [k,v] of Object.entries(patch || {})) {
const itemBytes =utf8ByteLength(k) + utf8ByteLength(JSON.stringify(v));
totalNewBytes +=itemBytes;
if (itemBytes > SYNC_QUOTA_ITEM_BYTES) {
throw makeStorageError(
`Mục đồng bộ «${k}» (${itemBytes}B) vượt ngưỡng QUOTA_BYTES_PER_ITEM (${SYNC_QUOTA_ITEM_BYTES}B)`,
'SYNC_ITEM_QUOTA_EXCEEDED'
);
}
}
let existingBytes =0;
if (typeof chrome.storage.sync.getBytesInUse ==='function') {
try {
existingBytes =await chrome.storage.sync.getBytesInUse(null);
} catch {}
}
if (existingBytes + totalNewBytes > SYNC_QUOTA_TOTAL_BYTES) {
const patchKeysBytes =typeof chrome.storage.sync.getBytesInUse ==='function'
? await chrome.storage.sync.getBytesInUse(Object.keys(patch)).catch(() => 0)
:0;
if (existingBytes - patchKeysBytes + totalNewBytes > SYNC_QUOTA_TOTAL_BYTES) {
throw makeStorageError(
`Tổng dung lượng Chrome Sync vượt ngưỡng QUOTA_BYTES (${SYNC_QUOTA_TOTAL_BYTES}B)`,
'SYNC_TOTAL_QUOTA_EXCEEDED'
);
}
}
await chrome.storage.sync.set(patch);
if (chrome.runtime?.lastError) {
throw makeStorageError(chrome.runtime.lastError.message,'SYNC_WRITE_FAILED');
}
return {ok:true,bytesWritten:totalNewBytes };
} catch (rawErr) {
const err =rawErr?.category ? rawErr :makeStorageError(rawErr?.message || 'Lỗi ghi Chrome Sync','SYNC_WRITE_FAILED');
return {ok:false,error:err };
}
});
}
async function safeSyncSet(patch) {
const res =await safeSyncSetResult(patch);
return Boolean(res.ok);
}
function safeSendMessage(payload,timeoutMs =24000) {
return new Promise((resolve) => {
const EH =root.TeleCore?.ErrorHandler;
if (!isExtensionContextValid()) {
EH?.triggerContextInvalidTeardown?.(false);
resolve({
ok:false,
errorCategory:'ExtensionContextInvalid',
error:'Tiện ích vừa được cập nhật — hãy nhấn F5 tải lại trang để tiếp tục.'
});
return;
}
let settled =false;
const timer =setTimeout(() => {
if (!settled) {
settled =true;
resolve({
ok:false,
errorCategory:'NetworkError',
retryable:true,
error:'Quá thời gian phản hồi từ tiến trình nền. Hãy thử lại.'
});
}
},timeoutMs);
try {
chrome.runtime.sendMessage(payload,(resp) => {
if (settled) return;
settled =true;
clearTimeout(timer);
if (chrome.runtime.lastError) {
const msg =chrome.runtime.lastError.message || 'Không thể kết nối Service Worker.';
if (EH?.isContextInvalidError?.(msg)) {
EH.triggerContextInvalidTeardown(false);
}
resolve({
ok:false,
errorCategory:EH?.isContextInvalidError?.(msg) ? 'ExtensionContextInvalid' :'NetworkError',
error:EH?.redactSecrets ? EH.redactSecrets(msg) :msg
});
return;
}
resolve(resp || {ok:false,error:'Phản hồi rỗng từ tiến trình nền.' });
});
} catch (err) {
if (!settled) {
settled =true;
clearTimeout(timer);
if (EH?.isContextInvalidError?.(err)) {
EH.triggerContextInvalidTeardown(false);
}
resolve(EH?.toUserFeedback ? EH.toUserFeedback(err,'Giao tiếp nền') :{ok:false,error:err?.message || 'Lỗi kết nối tiện ích.' });
}
}
});
}
function isIncomingPartitionNewer(localMeta ={},incomingMeta ={}) {
const localTs =safeNum(localMeta?.updatedAt,0);
const incTs =safeNum(incomingMeta?.updatedAt,0);
if (incTs > localTs) return true;
if (incTs < localTs) return false;
const localRev =safeNum(localMeta?.revision,0);
const incRev =safeNum(incomingMeta?.revision,0);
return incRev >=localRev;
}
 
function mergeVocabListsByUpdatedAt(localList =[],incomingList =[]) {
const safeLocal =Array.isArray(localList) ? localList :[];
const safeInc =Array.isArray(incomingList) ? incomingList :[];
const mapByKey =new Map();
const orderKeys =[];
const getCardKey =(card) => {
const lg =normalizeStudyLang(card?.lang || 'en');
const w =normalizeNfc(String(card?.word || '')).trim().toLowerCase();
if (w) return `w::${lg}::${w}`;
const id =String(card?.id || '').trim();
return id ? `id::${lg}::${id}` :'';
};
const sanitizeCard =(rawCard) => {
const nowMs =Date.now();
const cardLang =normalizeStudyLang(rawCard?.lang || 'en');
const updatedMs =toUtcMs(rawCard?.updatedAt,toUtcMs(rawCard?.createdAt,0));
return {
...rawCard,
lang:cardLang,
id:sanitizePlainText(rawCard?.id || `v_${nowMs}_${Math.random().toString(36).slice(2, 6)}`,80),
deckId:sanitizePlainText(rawCard?.deckId || 'default',64),
deckName:sanitizePlainText(rawCard?.deckName || 'Kho từ vựng',80),
word:sanitizePlainText(rawCard?.word || '',160),
translation:sanitizePlainText(rawCard?.translation || rawCard?.word || '',320),
allMeanings:sanitizePlainText(rawCard?.allMeanings || rawCard?.translation || '',500),
phonetic:sanitizePlainText(rawCard?.phonetic || '',160),
grammarTag:sanitizePlainText(rawCard?.grammarTag || 'Vocabulary',48),
cefrLevel:sanitizeCardLevelBadge(rawCard?.cefrLevel,cardLang),
nuanceNote:sanitizePlainText(rawCard?.nuanceNote || '',420),
context:sanitizePlainText(rawCard?.context || rawCard?.word || '',500),
imageUrl:sanitizeHttpsUrl(rawCard?.imageUrl || ''),
url:sanitizeExternalHttpUrl(rawCard?.url || '') || sanitizeHttpsUrl(rawCard?.url || ''),
sourceType:sanitizePlainText(rawCard?.sourceType || 'manual',32),
mastered:Boolean(rawCard?.mastered),
reviewCount:Math.max(0,Math.floor(safeNum(rawCard?.reviewCount,0))),
interval:Math.max(0,safeNum(rawCard?.interval,0)),
easeFactor:Math.max(1.3,safeNum(rawCard?.easeFactor,2.5)),
nextReviewAt:Math.max(0,Math.floor(safeNum(rawCard?.nextReviewAt,0))),
createdAt:rawCard?.createdAt || new Date(updatedMs || nowMs).toISOString(),
updatedAt:updatedMs || nowMs
};
};
for (const item of safeLocal) {
const k =getCardKey(item);
if (!k) continue;
const clean =sanitizeCard(item);
mapByKey.set(k,clean);
orderKeys.push(k);
}
let addedCount =0;
let updatedCount =0;
for (const item of safeInc) {
const k =getCardKey(item);
if (!k) continue;
const incClean =sanitizeCard(item);
if (!mapByKey.has(k)) {
mapByKey.set(k,incClean);
orderKeys.unshift(k);
addedCount +=1;
} else {
const cur =mapByKey.get(k);
const curTs =toUtcMs(cur.updatedAt,0);
const incTs =toUtcMs(incClean.updatedAt,0);
const incWins =
incTs > curTs ||
(incTs ===curTs && safeNum(incClean.reviewCount,0) > safeNum(cur.reviewCount,0));
if (incWins) {
mapByKey.set(k,{
...cur,
...incClean,
id:cur.id || incClean.id
});
updatedCount +=1;
}
}
}
const merged =[];
const emitted =new Set();
for (const k of orderKeys) {
if (emitted.has(k)) continue;
emitted.add(k);
const v =mapByKey.get(k);
if (v && v.word) merged.push(v);
}
return {merged,addedCount,updatedCount };
}
const FULL_BACKUP_KEYS =[
'vocabList',
'vocabClearedIntentionally',
'smartTimerState',
'manualLookupHistory',
'vocabDecks',
'savedVideos',
'savedStructures',
'studyActivityDays',
'userLearningProfile',
'dailyStudySession',
'deskCustomization',
'subtitleStyleConfig',
'teleWritingStudioV4',
'teleIpaProgressV52',
'customShortcuts',
'siteAllowlist',
'siteBlocklist',
'theme',
'targetLang',
'teleVoiceStudioPrefsV1',
'teleGrammarExamsV1',
'teleGrammarMasteryV1',
'knownSubtitleTerms',
'teleAtlasQuizCooldownsV1',
'deletedVocabTombstones'
];
async function createRestoreSnapshot(reason ='auto_pre_operation') {
const readRes =await safeStorageGetResult([...FULL_BACKUP_KEYS,META_STORAGE_KEY]);
if (!readRes.ok || !readRes.data) {
return {ok:false,error:readRes.error };
}
const nowMs =Date.now();
const snapshotId =`snap_${nowMs}_${Math.random().toString(36).slice(2, 6)}`;
const cleanPayload ={...readRes.data };
if (cleanPayload.deskCustomization && typeof cleanPayload.deskCustomization ==='object') {
cleanPayload.deskCustomization ={...cleanPayload.deskCustomization };
delete cleanPayload.deskCustomization.unsplashApiKey;
}
const record ={
id:snapshotId,
reason:sanitizePlainText(reason,80),
schemaVersion:SCHEMA_VERSION_V54,
createdAtMs:nowMs,
createdAt:new Date(nowMs).toISOString(),
vocabCount:Array.isArray(cleanPayload.vocabList) ? cleanPayload.vocabList.length :0,
payload:cleanPayload
};
const savedIdb =await idbPut('backup_snapshots',record);
try {
const allSnaps =await idbGetAll('backup_snapshots',30);
if (allSnaps.length > 8) {
for (const old of allSnaps.slice(8)) {
await idbDelete('backup_snapshots',old.id);
}
}
} catch {}
try {
await chrome.storage.local.set({[SNAPSHOT_FALLBACK_KEY]:record });
} catch {}
return {ok:true,snapshotId,savedIdb,vocabCount:record.vocabCount,createdAt:record.createdAt };
}
async function rollbackToSnapshot(snapshotId ='') {
let record =null;
if (snapshotId) {
record =await idbGet('backup_snapshots',snapshotId);
}
if (!record) {
const all =await idbGetAll('backup_snapshots',1);
if (all.length > 0) record =all[0];
}
if (!record && isExtensionContextValid()) {
const fb =await safeStorageGetResult([SNAPSHOT_FALLBACK_KEY]);
if (fb.ok && fb.data?.[SNAPSHOT_FALLBACK_KEY]?.payload) {
if (!snapshotId || fb.data[SNAPSHOT_FALLBACK_KEY].id ===snapshotId) {
record =fb.data[SNAPSHOT_FALLBACK_KEY];
}
}
}
if (!record || !record.payload || typeof record.payload !=='object') {
return {ok:false,error:makeStorageError('Không tìm thấy bản sao lưu tự động để khôi phục','SNAPSHOT_NOT_FOUND') };
}
const res =await writeLocalManaged(record.payload,{
namespace:'local',
allowOverwriteOnFault:true
});
if (!res.ok) return res;
return {
ok:true,
restoredSnapshotId:record.id,
restoredAt:new Date().toISOString(),
vocabCount:Array.isArray(record.payload.vocabList) ? record.payload.vocabList.length :0
};
}
async function listRestoreSnapshots(limit =6) {
const list =await idbGetAll('backup_snapshots',limit);
if (list.length > 0) {
return list.map(({id,reason,createdAt,vocabCount }) => ({id,reason,createdAt,vocabCount }));
}
const fb =await safeStorageGetResult([SNAPSHOT_FALLBACK_KEY]);
const rec =fb.ok ? fb.data?.[SNAPSHOT_FALLBACK_KEY] :null;
return rec ? [{id:rec.id,reason:rec.reason,createdAt:rec.createdAt,vocabCount:rec.vocabCount }] :[];
}
function bytesToBase64(bytes) {
let bin ='';
const u8 =bytes instanceof Uint8Array ? bytes :new Uint8Array(bytes);
for (let i =0;i < u8.length;i++) bin +=String.fromCharCode(u8[i]);
return btoa(bin);
}
function base64ToBytes(b64) {
const bin =atob(String(b64 || ''));
const out =new Uint8Array(bin.length);
for (let i =0;i < bin.length;i++) out[i] =bin.charCodeAt(i);
return out;
}
async function deriveAesGcmKey(passphrase,saltBytes) {
const enc =new TextEncoder();
const baseKey =await crypto.subtle.importKey(
'raw',
enc.encode(String(passphrase)),
'PBKDF2',
false,
['deriveKey']
);
return crypto.subtle.deriveKey(
{name:'PBKDF2',salt:saltBytes,iterations:100000,hash:'SHA-256' },
baseKey,
{name:'AES-GCM',length:256 },
false,
['encrypt','decrypt']
);
}
async function encryptSecretsAesGcm(secretObj,passphrase) {
if (!passphrase || typeof crypto ==='undefined' || !crypto.subtle) return null;
const salt =crypto.getRandomValues(new Uint8Array(16));
const iv =crypto.getRandomValues(new Uint8Array(12));
const key =await deriveAesGcmKey(passphrase,salt);
const plainBytes =new TextEncoder().encode(JSON.stringify(secretObj || {}));
const cipherBuf =await crypto.subtle.encrypt({name:'AES-GCM',iv },key,plainBytes);
return {
kdf:'PBKDF2-SHA256-100000',
cipher:'AES-256-GCM',
salt:bytesToBase64(salt),
iv:bytesToBase64(iv),
ciphertext:bytesToBase64(new Uint8Array(cipherBuf))
};
}
async function decryptSecretsAesGcm(envelope,passphrase) {
if (!envelope?.ciphertext || !passphrase || typeof crypto ==='undefined' || !crypto.subtle) return null;
const salt =base64ToBytes(envelope.salt);
const iv =base64ToBytes(envelope.iv);
const cipherBytes =base64ToBytes(envelope.ciphertext);
const key =await deriveAesGcmKey(passphrase,salt);
const plainBuf =await crypto.subtle.decrypt({name:'AES-GCM',iv },key,cipherBytes);
return JSON.parse(new TextDecoder().decode(plainBuf));
}
const CURATED_DISCOVERY_VIDEOS =[
{
videoId:'0R9NLQM4ZKA',
title:'Training artificial intelligence — 6 Minute English',
category:'tech',
categoryLabel:'Công nghệ',
durationSec:395,
durationLabel:'06:35',
cefr:'A2-B1',
url:'https://www.youtube.com/watch?v=0R9NLQM4ZKA',
thumbnail:'https://i.ytimg.com/vi/0R9NLQM4ZKA/hqdefault.jpg'
},
{
videoId:'X5YjfOKBffU',
title:'Songwriting: The secret behind catchy hit songs',
category:'music',
categoryLabel:'Âm nhạc',
durationSec:381,
durationLabel:'06:21',
cefr:'A2-B1',
url:'https://www.youtube.com/watch?v=X5YjfOKBffU',
thumbnail:'https://i.ytimg.com/vi/X5YjfOKBffU/hqdefault.jpg'
},
{
videoId:'sJ7sRSK2in4',
title:'Talking about daily routines — Real Easy English',
category:'life',
categoryLabel:'Đời sống',
durationSec:342,
durationLabel:'05:42',
cefr:'A2',
url:'https://www.youtube.com/watch?v=sJ7sRSK2in4',
thumbnail:'https://i.ytimg.com/vi/sJ7sRSK2in4/hqdefault.jpg'
}
];
const BUNDLED_STUDIO_WALLPAPERS =[
{
id:'wp_studio_indigo_aurora',
tags:['studio','indigo','aurora','night','nordic','lake','stars','mountain','cozy'],
title:'Cực Quang Midnight Indigo Trên Hồ Bắc Âu (Studio 2K)',
author:'Tele Studio QHD Offline',
imageUrl:'assets/wallpapers/studio-indigo-aurora.jpg',
thumbUrl:'assets/wallpapers/thumbs/studio-indigo-aurora.jpg',
sourceUrl:'assets/wallpapers/studio-indigo-aurora.jpg',
source:'offline',
sourceBadge:'⚡ 2K Offline'
},
{
id:'wp_vn_archipelago_sunrise',
tags:['hoang sa','hoàng sa','truong sa','trường sa','bien dong','vietnam','island','ocean','lighthouse','sunset'],
title:'Bình Minh Hải Đăng & Biển Ngọc Tổ Quốc (Hoàng Sa · Trường Sa · VN)',
author:'Tele Studio QHD Offline',
imageUrl:'assets/wallpapers/vn-archipelago-sunrise.jpg',
thumbUrl:'assets/wallpapers/thumbs/vn-archipelago-sunrise.jpg',
sourceUrl:'https://www.google.com/maps/place/16.5322,111.6152/@16.5322,111.6152,9z?hl=vi&gl=VN',
source:'offline',
sourceBadge:'🇻🇳 2K Offline'
},
{
id:'wp_vn_halong_dawn',
tags:['halong','hạ long','vietnam','bay','ocean','dawn','sunset','aerial','landscape'],
title:'Vịnh Hạ Long Sương Sớm Bình Minh Vàng (Việt Nam 2K)',
author:'Tele Studio QHD Offline',
imageUrl:'assets/wallpapers/vn-halong-dawn.jpg',
thumbUrl:'assets/wallpapers/thumbs/vn-halong-dawn.jpg',
sourceUrl:'assets/wallpapers/vn-halong-dawn.jpg',
source:'offline',
sourceBadge:'🇻🇳 2K Offline'
},
{
id:'wp_cozy_rainy_sanctuary',
tags:['cozy','rain','rainy','study','desk','cafe','window','forest','night','lofi'],
title:'Góc Học Tập Gỗ Ấm Bên Khung Cửa Mưa Rừng Thông (2K)',
author:'Tele Studio QHD Offline',
imageUrl:'assets/wallpapers/cozy-rainy-sanctuary.jpg',
thumbUrl:'assets/wallpapers/thumbs/cozy-rainy-sanctuary.jpg',
sourceUrl:'assets/wallpapers/cozy-rainy-sanctuary.jpg',
source:'offline',
sourceBadge:'⚡ 2K Offline'
},
{
id:'wp_kyoto_autumn_mist',
tags:['kyoto','japan','autumn','maple','zen','pavilion','pond','cozy','landscape'],
title:'Thủy Đình Mùa Thu Lá Đỏ Kyoto Sương Mai (2K)',
author:'Tele Studio QHD Offline',
imageUrl:'assets/wallpapers/kyoto-autumn-mist.jpg',
thumbUrl:'assets/wallpapers/thumbs/kyoto-autumn-mist.jpg',
sourceUrl:'assets/wallpapers/kyoto-autumn-mist.jpg',
source:'offline',
sourceBadge:'⚡ 2K Offline'
},
{
id:'wp_alpine_hallstatt_glow',
tags:['alps','hallstatt','swiss','mountain','lake','village','sunrise','landscape','cozy'],
title:'Làng Ven Hồ Hallstatt & Đỉnh Tuyết Bình Minh Dãy Alps (2K)',
author:'Tele Studio QHD Offline',
imageUrl:'assets/wallpapers/alpine-hallstatt-glow.jpg',
thumbUrl:'assets/wallpapers/thumbs/alpine-hallstatt-glow.jpg',
sourceUrl:'assets/wallpapers/alpine-hallstatt-glow.jpg',
source:'offline',
sourceBadge:'⚡ 2K Offline'
},
{
id:'wp_studio_silk_indigo_mesh',
tags:['studio','abstract','silk','mesh','indigo','minimal','gradient','night'],
title:'Dải Lụa Ánh Sáng Studio Indigo Silk Mesh (2K QHD)',
author:'Tele Studio QHD Offline',
imageUrl:'assets/wallpapers/studio-silk-indigo-mesh.png',
thumbUrl:'assets/wallpapers/thumbs/studio-silk-indigo-mesh.jpg',
sourceUrl:'assets/wallpapers/studio-silk-indigo-mesh.png',
source:'offline',
sourceBadge:'✨ Studio Mesh'
},
{
id:'wp_studio_daylight_prism',
tags:['studio','daylight','prism','light','minimal','slate','clean'],
title:'Lăng Kính Sáng Frosted Slate & Royal Indigo (2K QHD)',
author:'Tele Studio QHD Offline',
imageUrl:'assets/wallpapers/studio-daylight-prism.png',
thumbUrl:'assets/wallpapers/thumbs/studio-daylight-prism.jpg',
sourceUrl:'assets/wallpapers/studio-daylight-prism.png',
source:'offline',
sourceBadge:'✨ Studio Light'
}
];
const SUPPORTED_TRANSLATE_LANGS =[
{code:'vi',label:'Tiếng Việt',flag:'🇻🇳',short:'VI' },
{code:'en',label:'Tiếng Anh (English)',flag:'🇬🇧',short:'EN' },
{code:'zh-CN',label:'Tiếng Trung (中文)',flag:'🇨🇳',short:'ZH' },
{code:'ja',label:'Tiếng Nhật (日本語)',flag:'🇯🇵',short:'JA' },
{code:'ko',label:'Tiếng Hàn (한국어)',flag:'🇰🇷',short:'KO' },
{code:'fr',label:'Tiếng Pháp (Français)',flag:'🇫🇷',short:'FR' },
{code:'de',label:'Tiếng Đức (Deutsch)',flag:'🇩🇪',short:'DE' },
{code:'es',label:'Tiếng Tây Ban Nha (Español)',flag:'🇪🇸',short:'ES' },
{code:'ru',label:'Tiếng Nga (Русский)',flag:'🇷🇺',short:'RU' },
{code:'th',label:'Tiếng Thái (ไทย)',flag:'🇹🇭',short:'TH' }
];
const DETECTED_LANG_NAMES_VI ={
vi:'Tiếng Việt',
en:'Tiếng Anh',
zh:'Tiếng Trung',
'zh-cn':'Tiếng Trung',
'zh-tw':'Tiếng Trung',
ja:'Tiếng Nhật',
ko:'Tiếng Hàn',
fr:'Tiếng Pháp',
de:'Tiếng Đức',
es:'Tiếng Tây Ban Nha',
ru:'Tiếng Nga',
th:'Tiếng Thái',
it:'Tiếng Ý',
pt:'Tiếng Bồ Đào Nha',
id:'Tiếng Indonesia',
ar:'Tiếng Ả Rập'
};
function createDefaultLanguageProfileSlot(langId ='en') {
const norm =normalizeStudyLang(langId);
return {
lang:norm,
learningTrack:'communicative',
levelTier:'A1_A2',
customGoalNote:DEFAULT_LANG_GOAL_NOTE[norm] || DEFAULT_LANG_GOAL_NOTE.en,
roadmapConfigured:false,
currentCefr:'A2',
targetBand:DEFAULT_LANG_BAND[norm] || 'A1–A2',
proficiencyScore:38,
dictationMaskRatio:0.3,
recentAccuracyWindow:[],
weakWords:{},
grammarWeaknesses:{},
masteredGrammarIds:[],
masteredIpaSymbols:[],
completedCourseLessons:[],
enrolledCourseId:'',
customCourseConfig:null,
explorePrefs:{category:'all',levelDeck:'',trackFilter:'all',cefrFilter:'',strictDuration5to10:false,rotationSeed:0,keyword:'' },
skillRadar:{
listening:42,
vocab:46,
grammar:40,
reflex:38,
writing:40
},
updatedAt:Date.now()
};
}
function createDefaultLearningProfile(initialLang ='en') {
const norm =normalizeStudyLang(initialLang);
const languageProfiles ={};
for (const lid of SUPPORTED_STUDY_LANGS) {
languageProfiles[lid] =createDefaultLanguageProfileSlot(lid);
}
const activeSlot =languageProfiles[norm];
return {
schemaVersion:SCHEMA_VERSION_V54,
studyLanguage:norm,
learningTrack:activeSlot.learningTrack,
levelTier:activeSlot.levelTier,
customGoalNote:activeSlot.customGoalNote,
roadmapConfigured:false,
currentCefr:activeSlot.currentCefr,
targetBand:activeSlot.targetBand,
proficiencyScore:activeSlot.proficiencyScore,
level:1,
xp:0,
totalXpEarned:0,
xpToNextLevel:100,
bestTypingWpm:0,
dictationMaskRatio:activeSlot.dictationMaskRatio,
showVocabImages:true,
preferredTopics:['tech','music','life','discovery'],
recentAccuracyWindow:[],
weakWords:{},
grammarWeaknesses:{},
masteredGrammarIds:[],
masteredIpaSymbols:[],
completedCourseLessons:[],
enrolledCourseId:'',
customCourseConfig:null,
skillRadar:{...activeSlot.skillRadar },
languageProfiles,
totalSessionsCompleted:0,
totalStudyMinutes:0,
lastMicroLesson:null,
updatedAt:Date.now()
};
}
function createDailyStudySession(dateKey =getTodayIsoKey(),targetMinutes =15) {
const safeTarget =Math.max(1,Math.min(180,Math.round(safeNum(targetMinutes,15)) || 15));
return {
schemaVersion:SCHEMA_VERSION_V54,
dateKey,
sessionId:`tele_sess_${dateKey}`,
targetMinutes:safeTarget,
elapsedSeconds:0,
status:'idle',
startedAt:null,
completedAt:null,
currentStep:1,
unlockedStep:1,
selectedVideo:CURATED_DISCOVERY_VIDEOS[0],
explorePrefs:{category:'all',levelDeck:'',trackFilter:'all',cefrFilter:'',strictDuration5to10:false,rotationSeed:0,keyword:'' },
curatedWordIds:[],
steps:{
1:{step:1,key:'explore',title:'Khám phá',estMin:1,done:false,desc:'Chọn video tiếng Anh đúng cấp độ' },
2:{step:2,key:'comprehend',title:'Hiểu nội dung',estMin:3,done:false,desc:'Phụ đề song ngữ & tách cụm' },
3:{step:3,key:'listen',title:'Luyện nghe',estMin:3,done:false,dictationCompleted:0,dictationGoal:3,desc:'Chép chính tả & Sắp xếp từ' },
4:{step:4,key:'curate',title:'Chọn lọc',estMin:1,done:false,curatedCount:0,desc:'Chốt 5–7 cụm từ kèm ảnh' },
5:{step:5,key:'apply',title:'Vận dụng',estMin:3,done:false,completedWords:0,goalWords:5,desc:'Nghe đoán từ & Đặt câu chủ động' },
6:{step:6,key:'evaluate',title:'Đánh giá',estMin:2,done:false,quizScore:0,quizTotal:0,desc:'Mini-quiz & Lịch nhớ SM-2' }
},
updatedAt:Date.now()
};
}
function createDefaultActiveRecallQueue() {
return {
schemaVersion:SCHEMA_VERSION_V54,
updatedAt:Date.now(),
activeIndex:0,
currentStage:'audio',
items:[]
};
}
const DEFAULT_HALLSTATT_POLAROID_URL ='assets/wallpapers/alpine-hallstatt-glow.jpg';
const HALLSTATT_SCENIC_FALLBACK_SVG ='assets/wallpapers/vn-halong-dawn.jpg';
function createDefaultDeskCustomization() {
return {
schemaVersion:SCHEMA_VERSION_V54,
worldTheme:'studio-indigo',
plaqueTitle:'Tele Language',
nickname:'Bạn học',
dailyMotto:'Học tiếng Anh thực chất qua ngữ cảnh sống động, phát âm IPA chuẩn và phản xạ chủ động mỗi ngày.',
sessionGoalMins:15,
customWallpaperSource:'none',
customWallpaperUrl:'',
customWallpaperIdbKey:'',
bgPresetId:'',
customSolidHex:'#EAE6DC',
backdropBlurPx:0,
backdropDimPct:14,
framedShell:false,
framedShellUserSet:false,
customAccentHex:'',
paperTexture:'matte',
typographyPair:'public-sans',
cornerRadiusPx:16,
weatherOverlay:'none',
mascotOutfit:'none',
mascotOverride:'auto',
widgetsVisible:{
polaroid:true,
stickyNote:true,
countdown:true
},
widgetOrder:['polaroid','stickyNote','countdown'],
polaroidData:{
imageUrl:DEFAULT_HALLSTATT_POLAROID_URL,
idbKey:'',
caption:'Thung lũng bình minh — Mỗi ngày tiến bộ 1% bền bỉ',
locationTag:'Hallstatt · Austrian Alps',
pinnedDate:getTodayIsoKey()
},
stickyNoteText:'Kế hoạch hôm nay:\n• Ôn thẻ SM-2 & Truyện\n• Luyện 2 âm chuẩn trong Bảng 44 IPA\n• Viết 1 bài Dịch / Paraphrase 4 tiêu chí',
goalCountdown:{
title:'Chinh phục B2–C1 Tiếng Anh Toàn Diện',
targetDate:'2027-06-01'
},
nordicReminders:[
{id:'rem_1',text:'Ôn thẻ từ vựng SM-2 hôm nay',done:false },
{id:'rem_2',text:'Làm 1 bài Luyện viết / Paraphrase',done:false }
],
customImageFeedUrl:'',
unsplashApiKey:'',
updatedAt:Date.now()
};
}
function createDefaultSubtitleStyleConfig() {
return {
presetId:'late-night-mint',
enColor:'#FFFFFF',
enOpacity:100,
enFontSize:22,
viColor:'#A5B4FC',
viOpacity:95,
viScalePct:80,
highlightColor:'#6374FF',
highlightBgOpacity:26,
dictationBlankColor:'#FBBF24',
boxBgColor:'#0D1021',
boxBgOpacity:84,
edgeMode:'shadow',
fontFamily:'humanist',
verticalOffsetPx:66,
previewScene:'dark',
autoPauseSuggestEnabled:false,
autoPauseCooldownSec:45
};
}
function createDefaultBgmDockState() {
return {disabled:true };
}
function createDefaultSmartTimerState(studyMins =15,restMins =5) {
const sm =Math.max(1,Math.min(180,Math.round(safeNum(studyMins,15)) || 15));
const rm =Math.max(1,Math.min(60,Math.round(safeNum(restMins,5)) || 5));
return {
schemaVersion:SCHEMA_VERSION_V54,
phase:'study',
running:false,
studyMinutes:sm,
restMinutes:rm,
remainingSeconds:sm * 60,
endTimeMs:0,
muted:false,
completedCycles:0,
lastTransitionEvent:null,
updatedAt:Date.now()
};
}
function ensureValidSmartTimerState(raw,fallbackStudyMins =15) {
const defStudy =Math.max(1,Math.min(180,Math.round(safeNum(fallbackStudyMins,15)) || 15));
const def =createDefaultSmartTimerState(defStudy,5);
if (!raw || typeof raw !=='object') return def;
const studyMinutes =Math.max(1,Math.min(180,Math.round(safeNum(raw.studyMinutes,defStudy)) || defStudy));
const restMinutes =Math.max(1,Math.min(60,Math.round(safeNum(raw.restMinutes,5)) || 5));
const phase =raw.phase ==='rest' ? 'rest' :'study';
const maxPhaseSec =(phase ==='rest' ? restMinutes :studyMinutes) * 60;
const running =Boolean(raw.running);
const endTimeMs =running ? Math.max(0,Math.floor(safeNum(raw.endTimeMs,0))) :0;
let remainingSeconds =Math.max(0,Math.floor(safeNum(raw.remainingSeconds,maxPhaseSec)));
if (running && endTimeMs > 0) {
remainingSeconds =Math.max(0,Math.ceil((endTimeMs - Date.now()) / 1000));
} else if (remainingSeconds <=0 || remainingSeconds > 180 * 60) {
remainingSeconds =maxPhaseSec;
}
return {
schemaVersion:SCHEMA_VERSION_V54,
phase,
running:running && endTimeMs > Date.now(),
studyMinutes,
restMinutes,
remainingSeconds,
endTimeMs:running && endTimeMs > Date.now() ? endTimeMs :0,
muted:Boolean(raw.muted),
completedCycles:Math.max(0,Math.floor(safeNum(raw.completedCycles,0))),
lastTransitionEvent:raw.lastTransitionEvent && typeof raw.lastTransitionEvent ==='object' ? raw.lastTransitionEvent :null,
updatedAt:toUtcMs(raw.updatedAt,Date.now())
};
}
function createDefaultVoiceStudioPrefs() {
return {
schemaVersion:SCHEMA_VERSION_V54,
gender:'female',
accent:'en-US',
rate:1.0,
pitch:1.0,
style:'clear',
preferHumanDictWord:true,
selectedVoicesByLang:{},
updatedAt:Date.now()
};
}
function ensureValidVoiceStudioPrefs(raw) {
const def =createDefaultVoiceStudioPrefs();
if (!raw || typeof raw !=='object') return def;
const gender =['female','male','dialogue'].includes(raw.gender) ? raw.gender :'female';
const accent =sanitizePlainText(raw.accent || 'en-US',16) || 'en-US';
const rate =Math.max(0.6,Math.min(1.8,Number(safeNum(raw.rate,1.0).toFixed(2))));
const pitch =Math.max(0.8,Math.min(1.2,Number(safeNum(raw.pitch,1.0).toFixed(2))));
const style =['clear','podcast','shadowing'].includes(raw.style) ? raw.style :'clear';
const selectedVoicesByLang =raw.selectedVoicesByLang && typeof raw.selectedVoicesByLang ==='object'
? {...raw.selectedVoicesByLang }
:{};
return {
schemaVersion:SCHEMA_VERSION_V54,
gender,
accent,
rate,
pitch,
style,
preferHumanDictWord:raw.preferHumanDictWord !==false,
selectedVoicesByLang,
updatedAt:toUtcMs(raw.updatedAt,Date.now())
};
}
function createDefaultGrammarExamStore() {
return {
schemaVersion:SCHEMA_VERSION_V54,
attempts:{},
drafts:{},
generatedExams:{},
updatedAt:Date.now()
};
}
function ensureValidGrammarExamStore(raw) {
const def =createDefaultGrammarExamStore();
if (!raw || typeof raw !=='object') return def;
const attempts =raw.attempts && typeof raw.attempts ==='object' ? {...raw.attempts } :{};
const drafts =raw.drafts && typeof raw.drafts ==='object' ? {...raw.drafts } :{};
const generatedExams =raw.generatedExams && typeof raw.generatedExams ==='object' ? {...raw.generatedExams } :{};
return {
schemaVersion:SCHEMA_VERSION_V54,
attempts,
drafts,
generatedExams,
updatedAt:toUtcMs(raw.updatedAt,Date.now())
};
}

function createDefaultGrammarMasteryLangSlot(langId ='en') {
const norm =normalizeStudyLang(langId);
return {
lang:norm,
placementCompleted:false,
placementSkipped:false,
placementScore:0,
placementTotal:20,
placementTierIndex:0,
unlockedTierIndex:0,
certifiedTiers:{},
unlockedTopicIds:[],
passedTopics:{},
topicDeadlines:{},
tierDeadlines:{},
disciplineBadges:[],
overdueResets:{},
lastPeriodicRecallAt:0,
nextPeriodicRecallAt:0,
periodicRecallHistory:[],
certificates:[],
updatedAt:Date.now()
};
}
function createDefaultGrammarMasteryStore() {
const languages ={};
for (const lid of SUPPORTED_STUDY_LANGS) {
languages[lid] =createDefaultGrammarMasteryLangSlot(lid);
}
return {
schemaVersion:SCHEMA_VERSION_V54,
languages,
updatedAt:Date.now()
};
}
function ensureValidGrammarMasteryStore(raw) {
const def =createDefaultGrammarMasteryStore();
if (!raw || typeof raw !=='object') return def;
const rawLangs =raw.languages && typeof raw.languages ==='object' ? raw.languages :{};
const languages ={};
for (const lid of SUPPORTED_STUDY_LANGS) {
const baseSlot =createDefaultGrammarMasteryLangSlot(lid);
const src =rawLangs[lid] && typeof rawLangs[lid] ==='object' ? rawLangs[lid] :{};
languages[lid] ={
...baseSlot,
...src,
lang:lid,
placementCompleted:Boolean(src.placementCompleted),
placementSkipped:Boolean(src.placementSkipped),
placementScore:Math.max(0,Math.min(20,Math.round(safeNum(src.placementScore,0)))),
placementTotal:20,
placementTierIndex:Math.max(0,Math.min(4,Math.floor(safeNum(src.placementTierIndex,0)))),
unlockedTierIndex:Math.max(0,Math.min(4,Math.floor(safeNum(src.unlockedTierIndex,0)))),
certifiedTiers:src.certifiedTiers && typeof src.certifiedTiers ==='object' ? {...src.certifiedTiers } :{},
unlockedTopicIds:Array.isArray(src.unlockedTopicIds) ? Array.from(new Set(src.unlockedTopicIds.map((x) => sanitizePlainText(x,80)).filter(Boolean))) :[],
passedTopics:src.passedTopics && typeof src.passedTopics ==='object' ? {...src.passedTopics } :{},
topicDeadlines:src.topicDeadlines && typeof src.topicDeadlines ==='object' ? {...src.topicDeadlines } :{},
tierDeadlines:src.tierDeadlines && typeof src.tierDeadlines ==='object' ? {...src.tierDeadlines } :{},
disciplineBadges:Array.isArray(src.disciplineBadges) ? Array.from(new Set(src.disciplineBadges.map((x) => sanitizePlainText(x,80)).filter(Boolean))) :[],
overdueResets:src.overdueResets && typeof src.overdueResets ==='object' ? {...src.overdueResets } :{},
lastPeriodicRecallAt:Math.max(0,Math.floor(safeNum(src.lastPeriodicRecallAt,0))),
nextPeriodicRecallAt:Math.max(0,Math.floor(safeNum(src.nextPeriodicRecallAt,0))),
periodicRecallHistory:Array.isArray(src.periodicRecallHistory) ? src.periodicRecallHistory.slice(-30) :[],
certificates:Array.isArray(src.certificates) ? src.certificates.slice(-25) :[],
updatedAt:toUtcMs(src.updatedAt,Date.now())
};
}
return {
schemaVersion:SCHEMA_VERSION_V54,
languages,
updatedAt:toUtcMs(raw.updatedAt,Date.now())
};
}
function createDefaultKnownSubtitleTerms() {
return {en:{},zh:{},ko:{},de:{},ja:{},updatedAt:Date.now() };
}
function ensureValidKnownSubtitleTerms(raw) {
const out =createDefaultKnownSubtitleTerms();
if (!raw || typeof raw !=='object') return out;
for (const lid of SUPPORTED_STUDY_LANGS) {
const bucket =raw[lid];
if (Array.isArray(bucket)) {
const map ={};
bucket.slice(0,5000).forEach((w) => {
const k =sanitizePlainText(w,120).toLowerCase();
if (k) map[k] =Date.now();
});
out[lid] =map;
} else if (bucket && typeof bucket ==='object') {
const map ={};
for (const [w,ts] of Object.entries(bucket).slice(0,5000)) {
const k =sanitizePlainText(w,120).toLowerCase();
if (k) map[k] =toUtcMs(ts,Date.now());
}
out[lid] =map;
}
}
out.updatedAt =toUtcMs(raw.updatedAt,Date.now());
return out;
}
function createDefaultAtlasQuizCooldowns() {
return {};
}
function ensureValidAtlasQuizCooldowns(raw) {
if (!raw || typeof raw !=='object') return {};
const out ={};
for (const [k,v] of Object.entries(raw)) {
if (!k || !v || typeof v !=='object') continue;
const nextAvailableAt =Math.max(0,Math.floor(safeNum(v.nextAvailableAt,0)));
const cycleCount =Math.max(0,Math.floor(safeNum(v.cycleCount,0)));
const lastCompletedAt =Math.max(0,Math.floor(safeNum(v.lastCompletedAt,0)));
out[sanitizePlainText(k,120)] ={
nextAvailableAt,
cycleCount,
lastCompletedAt,
updatedAt:toUtcMs(v.updatedAt,Date.now())
};
}
return out;
}
async function wipeAllPersonalDataLocal() {
for (const k of Object.keys(memSessionFallback)) {
delete memSessionFallback[k];
}
cachedDeviceId ='';
lastReadFailureAt =0;
await idbClearAllStores().catch(() => {});
if (typeof chrome !=='undefined') {
try { await chrome.storage?.local?.clear?.(); } catch {}
try { await chrome.storage?.sync?.clear?.(); } catch {}
try { await chrome.storage?.session?.clear?.(); } catch {}
}
try {
if (typeof localStorage !=='undefined' && localStorage?.clear) localStorage.clear();
} catch {}
try {
if (typeof sessionStorage !=='undefined' && sessionStorage?.clear) sessionStorage.clear();
} catch {}
return {ok:true,wipedAtMs:Date.now() };
}
function sanitizeLanguageSlot(rawSlot,langId ='en') {
const norm =normalizeStudyLang(langId);
const defSlot =createDefaultLanguageProfileSlot(norm);
if (!rawSlot || typeof rawSlot !=='object') return defSlot;
const rRadar =rawSlot.skillRadar && typeof rawSlot.skillRadar ==='object' ? rawSlot.skillRadar :{};
const tier =['A1_A2','B1','B2','C1'].includes(rawSlot.levelTier) ? rawSlot.levelTier :'A1_A2';
const bandRaw =sanitizePlainText(rawSlot.targetBand || '',32);
return {
...defSlot,
...rawSlot,
lang:norm,
learningTrack:sanitizePlainText(rawSlot.learningTrack || 'communicative',32) || 'communicative',
levelTier:tier,
customGoalNote:sanitizePlainText(rawSlot.customGoalNote || defSlot.customGoalNote,240) || defSlot.customGoalNote,
roadmapConfigured:Boolean(rawSlot.roadmapConfigured),
currentCefr:['A1','A2','B1','B2','C1','C2'].includes(rawSlot.currentCefr) ? rawSlot.currentCefr :'A2',
targetBand:bandRaw || DEFAULT_LANG_BAND[norm] || 'A1–A2',
proficiencyScore:Math.max(10,Math.min(100,safeNum(rawSlot.proficiencyScore,38))),
dictationMaskRatio:Math.max(0.15,Math.min(0.92,safeNum(rawSlot.dictationMaskRatio,0.3))),
recentAccuracyWindow:Array.isArray(rawSlot.recentAccuracyWindow) ? rawSlot.recentAccuracyWindow.slice(-20).map((x) => safeNum(x,0)) :[],
weakWords:rawSlot.weakWords && typeof rawSlot.weakWords ==='object' ? {...rawSlot.weakWords } :{},
grammarWeaknesses:rawSlot.grammarWeaknesses && typeof rawSlot.grammarWeaknesses ==='object' ? {...rawSlot.grammarWeaknesses } :{},
masteredGrammarIds:Array.isArray(rawSlot.masteredGrammarIds) ? rawSlot.masteredGrammarIds :[],
masteredIpaSymbols:Array.isArray(rawSlot.masteredIpaSymbols) ? rawSlot.masteredIpaSymbols :[],
completedCourseLessons:Array.isArray(rawSlot.completedCourseLessons) ? rawSlot.completedCourseLessons :[],
enrolledCourseId:sanitizePlainText(rawSlot.enrolledCourseId || '',80),
customCourseConfig:rawSlot.customCourseConfig && typeof rawSlot.customCourseConfig ==='object' ? {...rawSlot.customCourseConfig } :null,
explorePrefs:rawSlot.explorePrefs && typeof rawSlot.explorePrefs ==='object'
? {...defSlot.explorePrefs,...rawSlot.explorePrefs }
:{...defSlot.explorePrefs },
skillRadar:{
listening:Math.max(10,Math.min(100,Math.round(safeNum(rRadar.listening,42)))),
vocab:Math.max(10,Math.min(100,Math.round(safeNum(rRadar.vocab,46)))),
grammar:Math.max(10,Math.min(100,Math.round(safeNum(rRadar.grammar,40)))),
reflex:Math.max(10,Math.min(100,Math.round(safeNum(rRadar.reflex,38)))),
writing:Math.max(10,Math.min(100,Math.round(safeNum(rRadar.writing,safeNum(rRadar.pronunciation,40)))))
},
updatedAt:toUtcMs(rawSlot.updatedAt,Date.now())
};
}
function ensureValidProfile(raw) {
const activeLang =normalizeStudyLang(raw?.studyLanguage || 'en');
const def =createDefaultLearningProfile(activeLang);
if (!raw || typeof raw !=='object') return def;
const lvl =Math.max(1,Math.floor(safeNum(raw.level,1)));
const curXp =Math.max(0,Math.round(safeNum(raw.xp,0)));
const inferredPastXp =((lvl - 1) * lvl * 50) + curXp;
const totalXpEarned =Math.max(inferredPastXp,Math.round(safeNum(raw.totalXpEarned,0)));
const rawRadar =raw.skillRadar && typeof raw.skillRadar ==='object' ? raw.skillRadar :{};
const mergedRadar ={
listening:Math.max(10,Math.min(100,Math.round(safeNum(rawRadar.listening,42)))),
vocab:Math.max(10,Math.min(100,Math.round(safeNum(rawRadar.vocab,46)))),
grammar:Math.max(10,Math.min(100,Math.round(safeNum(rawRadar.grammar,40)))),
reflex:Math.max(10,Math.min(100,Math.round(safeNum(rawRadar.reflex,38)))),
writing:Math.max(10,Math.min(100,Math.round(safeNum(rawRadar.writing,safeNum(rawRadar.pronunciation,40)))))
};
const rawLangProfiles =raw.languageProfiles && typeof raw.languageProfiles ==='object' ? raw.languageProfiles :null;
const languageProfiles ={};
for (const lid of SUPPORTED_STUDY_LANGS) {
if (rawLangProfiles && rawLangProfiles[lid]) {
languageProfiles[lid] =sanitizeLanguageSlot(rawLangProfiles[lid],lid);
} else if (!rawLangProfiles && lid ===activeLang) {
languageProfiles[lid] =sanitizeLanguageSlot({
learningTrack:raw.learningTrack,
levelTier:raw.levelTier,
customGoalNote:raw.customGoalNote,
roadmapConfigured:raw.roadmapConfigured,
currentCefr:raw.currentCefr,
targetBand:raw.targetBand,
proficiencyScore:raw.proficiencyScore,
dictationMaskRatio:raw.dictationMaskRatio,
recentAccuracyWindow:raw.recentAccuracyWindow,
weakWords:raw.weakWords,
grammarWeaknesses:raw.grammarWeaknesses,
masteredGrammarIds:raw.masteredGrammarIds,
masteredIpaSymbols:raw.masteredIpaSymbols,
completedCourseLessons:raw.completedCourseLessons,
enrolledCourseId:raw.enrolledCourseId,
customCourseConfig:raw.customCourseConfig,
skillRadar:mergedRadar,
updatedAt:raw.updatedAt
},lid);
} else {
languageProfiles[lid] =createDefaultLanguageProfileSlot(lid);
}
}
const bandText =sanitizePlainText(raw.targetBand || '',32) || languageProfiles[activeLang].targetBand || DEFAULT_LANG_BAND[activeLang];
const syncedActiveSlot =sanitizeLanguageSlot({
...languageProfiles[activeLang],
learningTrack:raw.learningTrack || languageProfiles[activeLang].learningTrack,
levelTier:['A1_A2','B1','B2','C1'].includes(raw.levelTier) ? raw.levelTier :languageProfiles[activeLang].levelTier,
customGoalNote:raw.customGoalNote || languageProfiles[activeLang].customGoalNote,
roadmapConfigured:raw.roadmapConfigured !==undefined ? Boolean(raw.roadmapConfigured) :languageProfiles[activeLang].roadmapConfigured,
currentCefr:['A1','A2','B1','B2','C1','C2'].includes(raw.currentCefr) ? raw.currentCefr :languageProfiles[activeLang].currentCefr,
targetBand:bandText,
proficiencyScore:safeNum(raw.proficiencyScore,languageProfiles[activeLang].proficiencyScore),
dictationMaskRatio:safeNum(raw.dictationMaskRatio,languageProfiles[activeLang].dictationMaskRatio),
recentAccuracyWindow:Array.isArray(raw.recentAccuracyWindow) ? raw.recentAccuracyWindow :languageProfiles[activeLang].recentAccuracyWindow,
weakWords:raw.weakWords && typeof raw.weakWords ==='object' ? raw.weakWords :languageProfiles[activeLang].weakWords,
grammarWeaknesses:raw.grammarWeaknesses && typeof raw.grammarWeaknesses ==='object' ? raw.grammarWeaknesses :languageProfiles[activeLang].grammarWeaknesses,
masteredGrammarIds:Array.isArray(raw.masteredGrammarIds) ? raw.masteredGrammarIds :languageProfiles[activeLang].masteredGrammarIds,
masteredIpaSymbols:Array.isArray(raw.masteredIpaSymbols) ? raw.masteredIpaSymbols :languageProfiles[activeLang].masteredIpaSymbols,
completedCourseLessons:Array.isArray(raw.completedCourseLessons) ? raw.completedCourseLessons :languageProfiles[activeLang].completedCourseLessons,
enrolledCourseId:raw.enrolledCourseId !==undefined ? raw.enrolledCourseId :languageProfiles[activeLang].enrolledCourseId,
customCourseConfig:raw.customCourseConfig !==undefined ? raw.customCourseConfig :languageProfiles[activeLang].customCourseConfig,
skillRadar:mergedRadar
},activeLang);
languageProfiles[activeLang] =syncedActiveSlot;
return {
...def,
...raw,
schemaVersion:SCHEMA_VERSION_V54,
studyLanguage:activeLang,
learningTrack:syncedActiveSlot.learningTrack,
levelTier:syncedActiveSlot.levelTier,
customGoalNote:syncedActiveSlot.customGoalNote,
roadmapConfigured:syncedActiveSlot.roadmapConfigured,
currentCefr:syncedActiveSlot.currentCefr,
targetBand:syncedActiveSlot.targetBand,
proficiencyScore:syncedActiveSlot.proficiencyScore,
dictationMaskRatio:syncedActiveSlot.dictationMaskRatio,
showVocabImages:raw.showVocabImages !==false,
level:lvl,
xp:curXp,
totalXpEarned,
xpToNextLevel:Math.max(100,lvl * 100),
bestTypingWpm:Math.max(0,Math.round(safeNum(raw.bestTypingWpm,0))),
totalSessionsCompleted:Math.max(0,Math.floor(safeNum(raw.totalSessionsCompleted,0))),
totalStudyMinutes:Math.max(0,Math.round(safeNum(raw.totalStudyMinutes,0))),
masteredGrammarIds:syncedActiveSlot.masteredGrammarIds,
masteredIpaSymbols:syncedActiveSlot.masteredIpaSymbols,
completedCourseLessons:syncedActiveSlot.completedCourseLessons,
enrolledCourseId:syncedActiveSlot.enrolledCourseId,
customCourseConfig:syncedActiveSlot.customCourseConfig,
recentAccuracyWindow:syncedActiveSlot.recentAccuracyWindow,
weakWords:syncedActiveSlot.weakWords,
grammarWeaknesses:syncedActiveSlot.grammarWeaknesses,
skillRadar:syncedActiveSlot.skillRadar,
languageProfiles,
updatedAt:toUtcMs(raw.updatedAt,Date.now())
};
}
function switchProfileLanguage(rawProfile,nextLangId,currentExplorePrefs =null) {
const p =ensureValidProfile(rawProfile);
const prevLang =normalizeStudyLang(p.studyLanguage || 'en');
const targetLang =normalizeStudyLang(nextLangId || 'en');
const nowMs =Date.now();
const savedPrevSlot =sanitizeLanguageSlot({
...p.languageProfiles[prevLang],
learningTrack:p.learningTrack,
levelTier:p.levelTier,
customGoalNote:p.customGoalNote,
roadmapConfigured:p.roadmapConfigured,
currentCefr:p.currentCefr,
targetBand:p.targetBand,
proficiencyScore:p.proficiencyScore,
dictationMaskRatio:p.dictationMaskRatio,
recentAccuracyWindow:p.recentAccuracyWindow,
weakWords:p.weakWords,
grammarWeaknesses:p.grammarWeaknesses,
masteredGrammarIds:p.masteredGrammarIds,
masteredIpaSymbols:p.masteredIpaSymbols,
completedCourseLessons:p.completedCourseLessons,
enrolledCourseId:p.enrolledCourseId,
customCourseConfig:p.customCourseConfig,
explorePrefs:currentExplorePrefs && typeof currentExplorePrefs ==='object'
? {...p.languageProfiles[prevLang]?.explorePrefs,...currentExplorePrefs }
:p.languageProfiles[prevLang]?.explorePrefs,
skillRadar:p.skillRadar,
updatedAt:nowMs
},prevLang);
const nextSlots ={
...p.languageProfiles,
[prevLang]:savedPrevSlot
};
const targetSlot =sanitizeLanguageSlot(nextSlots[targetLang],targetLang);
nextSlots[targetLang] =targetSlot;
return {
...p,
studyLanguage:targetLang,
learningTrack:targetSlot.learningTrack,
levelTier:targetSlot.levelTier,
customGoalNote:targetSlot.customGoalNote,
roadmapConfigured:targetSlot.roadmapConfigured,
currentCefr:targetSlot.currentCefr,
targetBand:targetSlot.targetBand,
proficiencyScore:targetSlot.proficiencyScore,
dictationMaskRatio:targetSlot.dictationMaskRatio,
recentAccuracyWindow:[...targetSlot.recentAccuracyWindow],
weakWords:{...targetSlot.weakWords },
grammarWeaknesses:{...targetSlot.grammarWeaknesses },
masteredGrammarIds:[...targetSlot.masteredGrammarIds],
masteredIpaSymbols:[...targetSlot.masteredIpaSymbols],
completedCourseLessons:[...targetSlot.completedCourseLessons],
enrolledCourseId:targetSlot.enrolledCourseId,
customCourseConfig:targetSlot.customCourseConfig,
skillRadar:{...targetSlot.skillRadar },
languageProfiles:nextSlots,
updatedAt:nowMs
};
}
function ensureTodaySession(raw,preferredTargetMins =null) {
const today =getTodayIsoKey();
const targetMins =Math.max(1,Math.min(180,Math.round(safeNum(preferredTargetMins,safeNum(raw?.targetMinutes,15))) || 15));
if (!raw || typeof raw !=='object' || raw.dateKey !==today) {
return createDailyStudySession(today,targetMins);
}
const def =createDailyStudySession(today,targetMins);
const mergedSteps ={};
for (let i =1;i <=6;i++) {
mergedSteps[i] ={...def.steps[i],...(raw.steps?.[i] || {}) };
}
return {
...def,
...raw,
targetMinutes:targetMins,
elapsedSeconds:Math.max(0,Math.floor(safeNum(raw.elapsedSeconds,0))),
currentStep:Math.min(6,Math.max(1,Math.floor(safeNum(raw.currentStep,1)))),
unlockedStep:Math.min(6,Math.max(1,Math.floor(safeNum(raw.unlockedStep,1)))),
steps:mergedSteps,
updatedAt:toUtcMs(raw.updatedAt,Date.now())
};
}
function ensureValidDesk(raw) {
const def =createDefaultDeskCustomization();
if (!raw || typeof raw !=='object') return def;
const framedShell =raw.framedShellUserSet ===true ? Boolean(raw.framedShell) :false;
const migratedWorld =(!raw.schemaVersion || safeNum(raw.schemaVersion,0) < 7)
? 'studio-indigo'
:(raw.worldTheme || 'studio-indigo');
const migratedNick =raw.nickname ==='Nhà Thám Hiểm' ? 'Bạn học' :sanitizePlainText(raw.nickname || 'Bạn học',48);
const radiusNum =safeNum(raw.cornerRadiusPx,16);
return {
...def,
...raw,
schemaVersion:SCHEMA_VERSION_V54,
worldTheme:migratedWorld,
plaqueTitle:sanitizePlainText(raw.plaqueTitle || def.plaqueTitle,42) || 'Tele Language',
nickname:migratedNick || 'Bạn học',
dailyMotto:sanitizePlainText(raw.dailyMotto || def.dailyMotto,220),
sessionGoalMins:Math.max(1,Math.min(180,Math.round(safeNum(raw.sessionGoalMins,15)) || 15)),
customWallpaperSource:['none','url','idb','solid','mesh'].includes(raw.customWallpaperSource) ? raw.customWallpaperSource :'none',
bgPresetId:sanitizePlainText(raw.bgPresetId || '',64),
customSolidHex:/^#[0-9a-fA-F]{6}$/.test(raw.customSolidHex || '') ? raw.customSolidHex :'#EAE6DC',
backdropBlurPx:Math.max(0,Math.min(28,Math.round(safeNum(raw.backdropBlurPx,0)))),
backdropDimPct:Math.max(0,Math.min(80,Math.round(safeNum(raw.backdropDimPct,14)))),
typographyPair:['public-sans','rounded','studio','editorial','classic'].includes(raw.typographyPair) ? raw.typographyPair :'public-sans',
framedShell,
framedShellUserSet:Boolean(raw.framedShellUserSet),
cornerRadiusPx:[12,16,20,22,24].includes(radiusNum) ? radiusNum :16,
paperTexture:['matte','warm-grain','dot-grid','lined'].includes(raw.paperTexture) ? raw.paperTexture :'matte',
customWallpaperUrl:String(raw.customWallpaperUrl || '').startsWith('data:image/') ? String(raw.customWallpaperUrl) :sanitizeHttpsUrl(raw.customWallpaperUrl || ''),
customImageFeedUrl:sanitizeHttpsUrl(raw.customImageFeedUrl || ''),
widgetsVisible:{...def.widgetsVisible,...(raw.widgetsVisible || {}) },
widgetOrder:Array.isArray(raw.widgetOrder) && raw.widgetOrder.length ===3 ? raw.widgetOrder :def.widgetOrder,
polaroidData:(() => {
const rawUrl =sanitizeHttpsUrl(raw.polaroidData?.imageUrl || '');
const isBrokenLegacy =!rawUrl || rawUrl.includes('Hallstatt_300.jpg/');
return {
...def.polaroidData,
...(raw.polaroidData || {}),
caption:sanitizePlainText(raw.polaroidData?.caption || def.polaroidData.caption,140),
locationTag:sanitizePlainText(raw.polaroidData?.locationTag || def.polaroidData.locationTag,60),
imageUrl:isBrokenLegacy ? DEFAULT_HALLSTATT_POLAROID_URL :rawUrl
};
})(),
goalCountdown:{...def.goalCountdown,...(raw.goalCountdown || {}) },
nordicReminders:Array.isArray(raw.nordicReminders) ? raw.nordicReminders :def.nordicReminders,
updatedAt:toUtcMs(raw.updatedAt,Date.now())
};
}
function ensureValidSubtitleConfig(raw,legacy ={}) {
const def =createDefaultSubtitleStyleConfig();
const base ={...def };
if (Number.isFinite(Number(legacy?.subFontSize))) base.enFontSize =safeNum(legacy.subFontSize,22);
if (Number.isFinite(Number(legacy?.subBgOpacity))) base.boxBgOpacity =Math.min(95,Math.max(0,safeNum(legacy.subBgOpacity,84)));
if (!raw || typeof raw !=='object') return base;
return {
...base,
...raw,
enOpacity:Math.min(100,Math.max(40,safeNum(raw.enOpacity,base.enOpacity))),
viOpacity:Math.min(100,Math.max(40,safeNum(raw.viOpacity,base.viOpacity))),
viScalePct:Math.min(100,Math.max(60,safeNum(raw.viScalePct,base.viScalePct))),
enFontSize:Math.min(38,Math.max(14,safeNum(raw.enFontSize,base.enFontSize))),
boxBgOpacity:Math.min(95,Math.max(0,safeNum(raw.boxBgOpacity,base.boxBgOpacity))),
verticalOffsetPx:Math.min(200,Math.max(20,safeNum(raw.verticalOffsetPx,66))),
autoPauseSuggestEnabled:Boolean(raw.autoPauseSuggestEnabled),
autoPauseCooldownSec:[25,45,90].includes(Number(raw.autoPauseCooldownSec)) ? Number(raw.autoPauseCooldownSec) :45
};
}
function scoreToCefrAndMask(score,langId ='en') {
const s =Math.max(10,Math.min(100,safeNum(score,38)));
const lg =normalizeStudyLang(langId);
const bandsByTier ={
en:{t1:'A1–A2',t2:'B1',t3:'B2',t4:'C1–C2' },
zh:{t1:'HSK 1–2',t2:'HSK 3',t3:'HSK 4',t4:'HSK 5–6' },
ko:{t1:'TOPIK I (1–2)',t2:'TOPIK II (Cấp 3)',t3:'TOPIK II (Cấp 4)',t4:'TOPIK II (5–6)' },
de:{t1:'Goethe A1–A2',t2:'Goethe B1',t3:'Goethe B2',t4:'Goethe C1–C2' },
ja:{t1:'JLPT N5',t2:'JLPT N4',t3:'JLPT N3',t4:'JLPT N2–N1' }
}[lg] || {t1:'A1–A2',t2:'B1',t3:'B2',t4:'C1–C2' };
if (s < 40) return {cefr:'A2',tier:'A1_A2',band:bandsByTier.t1,maskRatio:0.28 };
if (s < 63) return {cefr:'B1',tier:'B1',band:bandsByTier.t2,maskRatio:0.44 };
if (s < 82) return {cefr:'B2',tier:'B2',band:bandsByTier.t3,maskRatio:0.65 };
return {cefr:'C1',tier:'C1',band:bandsByTier.t4,maskRatio:0.88 };
}
function awardXp(profile,xpGain) {
const p =ensureValidProfile(profile);
const gain =Math.max(0,Math.round(safeNum(xpGain,0)));
let totalXp =safeNum(p.xp,0) + gain;
p.totalXpEarned =safeNum(p.totalXpEarned,0) + gain;
let lvl =Math.max(1,Math.floor(safeNum(p.level,1)));
let cap =Math.max(100,lvl * 100);
while (totalXp >=cap) {
totalXp -=cap;
lvl +=1;
cap =lvl * 100;
}
p.xp =totalXp;
p.level =lvl;
p.xpToNextLevel =cap;
p.updatedAt =Date.now();
return p;
}
function recordExerciseOutcome(profile,{isCorrect,skill ='vocab',wordItem =null,source ='recall',grammarErrors =[],bonusXp =0 }) {
const p =ensureValidProfile(profile);
const win =[...p.recentAccuracyWindow,isCorrect ? 1 :0].slice(-20);
p.recentAccuracyWindow =win;
const delta =isCorrect ? 1.8 :-2.2;
p.proficiencyScore =safeNum(Math.max(15,Math.min(98,safeNum(p.proficiencyScore,38) + delta)).toFixed(1),38);
if (win.length >=6) {
const avg =win.reduce((a,b) => a + safeNum(b,0),0) / win.length;
if (avg >=0.84) p.proficiencyScore =Math.min(98,safeNum((p.proficiencyScore + 1.2).toFixed(1),p.proficiencyScore));
else if (avg <=0.50) p.proficiencyScore =Math.max(18,safeNum((p.proficiencyScore - 1.5).toFixed(1),p.proficiencyScore));
}
const mapped =scoreToCefrAndMask(p.proficiencyScore,p.studyLanguage);
p.currentCefr =mapped.cefr;
p.targetBand =mapped.band;
p.dictationMaskRatio =mapped.maskRatio;
const mappedSkill =skill ==='pronunciation' ? 'reflex' :skill;
if (mappedSkill in p.skillRadar) {
p.skillRadar[mappedSkill] =Math.max(15,Math.min(100,Math.round(safeNum(p.skillRadar[mappedSkill],40) + (isCorrect ? 2 :-1))));
}
if (wordItem && wordItem.word) {
const key =sanitizePlainText(wordItem.word,120).toLowerCase();
const prev =p.weakWords[key] || {
word:sanitizePlainText(wordItem.word,120),
translation:sanitizePlainText(wordItem.translation || '',240),
cefrLevel:wordItem.cefrLevel || p.currentCefr,
errorCount:0,
sm2Fails:0,
dictationMisses:0,
context:sanitizePlainText(wordItem.context || '',320),
lastMissedAt:null
};
if (!isCorrect) {
prev.errorCount =safeNum(prev.errorCount,0) + 1;
if (source ==='dictation') prev.dictationMisses =safeNum(prev.dictationMisses,0) + 1;
else prev.sm2Fails =safeNum(prev.sm2Fails,0) + 1;
if (wordItem.translation) prev.translation =sanitizePlainText(wordItem.translation,240);
if (wordItem.context) prev.context =sanitizePlainText(wordItem.context,320);
prev.lastMissedAt =new Date().toISOString();
p.weakWords[key] =prev;
} else if (p.weakWords[key]) {
p.weakWords[key].errorCount =Math.max(0,safeNum(p.weakWords[key].errorCount,1) - 1);
if (p.weakWords[key].errorCount ===0) {
delete p.weakWords[key];
}
}
}
if (Array.isArray(grammarErrors) && grammarErrors.length > 0) {
for (const ge of grammarErrors) {
const code =String(ge.errorCode || 'grammar_usage').toLowerCase().replace(/[^a-z0-9_]/g,'_');
const prevG =p.grammarWeaknesses[code] || {
code,
labelVi:sanitizePlainText(ge.labelVi || 'Lỗi cấu trúc & diễn đạt',120),
count:0,
tipVi:sanitizePlainText(ge.explanationVi || '',260),
lastExample:''
};
prevG.count =safeNum(prevG.count,0) + 1;
if (ge.explanationVi) prevG.tipVi =sanitizePlainText(ge.explanationVi,260);
if (ge.span) prevG.lastExample =sanitizePlainText(ge.span,180);
prevG.updatedAt =Date.now();
p.grammarWeaknesses[code] =prevG;
}
}
const updated =awardXp(p,(isCorrect ? 12 :4) + Math.max(0,safeNum(bonusXp,0)));
return ensureValidProfile(updated);
}
function getTopWeakWords(profile,limit =7) {
const p =ensureValidProfile(profile);
return Object.values(p.weakWords || {})
.filter((w) => w && w.word && safeNum(w.errorCount,0) > 0)
.sort((a,b) => safeNum(b.errorCount,0) - safeNum(a.errorCount,0))
.slice(0,limit);
}
function getTopGrammarWeaknesses(profile,limit =5) {
const p =ensureValidProfile(profile);
return Object.values(p.grammarWeaknesses || {})
.filter((g) => g && safeNum(g.count,0) > 0)
.sort((a,b) => safeNum(b.count,0) - safeNum(a.count,0))
.slice(0,limit);
}
async function buildFullBackupJsonString(options ={}) {
const {includeEncryptedSecrets =false,passphrase ='' } =options;
const readRes =await safeStorageGetResult([
...FULL_BACKUP_KEYS,
META_STORAGE_KEY,
...(includeEncryptedSecrets ? ['aiProvider','aiModel','aiBaseUrl','aiApiKey'] :[])
]);
if (!readRes.ok || !readRes.data) {
throw readRes.error || makeStorageError('Không thể đọc dữ liệu để xuất bản sao lưu','EXPORT_READ_FAILED');
}
const store =readRes.data;
const cleanDesk =store.deskCustomization && typeof store.deskCustomization ==='object'
? {...store.deskCustomization }
:undefined;
const rawUnsplashKey =cleanDesk?.unsplashApiKey || '';
if (cleanDesk) delete cleanDesk.unsplashApiKey;
const payload ={
app:'Tele Language Studio Edition',
version:'5.4.0',
schemaVersion:SCHEMA_VERSION_V54,
author:'Lee Quang Thang (thang13108@gmail.com)',
exportedAt:new Date().toISOString(),
exportedAtMs:Date.now(),
vocabList:Array.isArray(store.vocabList) ? store.vocabList :[],
vocabDecks:Array.isArray(store.vocabDecks) ? store.vocabDecks :[],
savedVideos:normalizeLangTaggedArray(store.savedVideos,'en'),
savedStructures:normalizeLangTaggedArray(store.savedStructures,'en'),
studyActivityDays:store.studyActivityDays || {},
userLearningProfile:ensureValidProfile(store.userLearningProfile),
dailyStudySession:store.dailyStudySession || null,
deskCustomization:cleanDesk ? ensureValidDesk(cleanDesk) :createDefaultDeskCustomization(),
subtitleStyleConfig:ensureValidSubtitleConfig(store.subtitleStyleConfig),
teleWritingStudioV4:store.teleWritingStudioV4 || null,
teleIpaProgressV52:store.teleIpaProgressV52 || null,
customShortcuts:store.customShortcuts || null,
siteAllowlist:Array.isArray(store.siteAllowlist) ? store.siteAllowlist :[],
siteBlocklist:Array.isArray(store.siteBlocklist) ? store.siteBlocklist :[],
theme:store.theme || 'light',
targetLang:store.targetLang || 'vi',
teleVoiceStudioPrefsV1:ensureValidVoiceStudioPrefs(store.teleVoiceStudioPrefsV1),
teleGrammarExamsV1:ensureValidGrammarExamStore(store.teleGrammarExamsV1),
teleGrammarMasteryV1:ensureValidGrammarMasteryStore(store.teleGrammarMasteryV1),
knownSubtitleTerms:ensureValidKnownSubtitleTerms(store.knownSubtitleTerms),
teleAtlasQuizCooldownsV1:ensureValidAtlasQuizCooldowns(store.teleAtlasQuizCooldownsV1),
__teleMetaV54:store[META_STORAGE_KEY] || {}
};
if (includeEncryptedSecrets && passphrase) {
const enc =await encryptSecretsAesGcm(
{
aiProvider:store.aiProvider || 'gemini',
aiModel:store.aiModel || '',
aiBaseUrl:store.aiBaseUrl || '',
aiApiKey:store.aiApiKey || '',
unsplashApiKey:rawUnsplashKey
},
passphrase
);
if (enc) payload.encryptedSecretsV54 =enc;
}
return JSON.stringify(payload,null,2);
}
function buildAnkiQuizletCsvString(vocabList =[]) {
const list =Array.isArray(vocabList) ? vocabList :[];
const esc =(v) => {
let s =sanitizePlainText(String(v ?? ''),1000).replace(/\r?\n/g,' ');
if (/^[=+\-@]/.test(s)) s =`'${s}`;
return `"${s.replace(/"/g, '""')}"`;
    };
    const header = ['Word', 'Phonetic', 'Meaning_VI', 'PartOfSpeech', 'Level', 'Example', 'Deck', 'SourceURL', 'Language'].map(esc).join(',');
    const rows = list.map((v) =>
      [
        v.word || '',
        v.phonetic || '',
        v.translation || '',
        v.grammarTag || v.pos || 'Vocabulary',
        v.cefrLevel || 'B1',
        v.context || '',
        v.deckName || 'Tele Language',
        sanitizeExternalHttpUrl(v.url || ''),
        normalizeStudyLang(v.lang || 'en')
      ].map(esc).join(',')
    );
    return '\uFEFF' + [header, ...rows].join('\n');
  }

  function parseCsvLine(line, delimiter = ',') {
    const out = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          cur += '"';
          i += 1;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === delimiter && !inQuotes) {
        out.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    out.push(cur.trim());
    return out;
  }

  function parseImportedDataPayload(rawText, fileName = '') {
    const rawStr = String(rawText || '');
    if (rawStr.length > 15 * 1024 * 1024) {
      return { ok: false, errorCategory: 'StorageError', error: 'Tệp nhập vào vượt quá giới hạn an toàn (15 MB).' };
    }
    const cleaned = normalizeNfc(rawStr.replace(/^\uFEFF/, '').trim());
    if (!cleaned) return { ok: false, errorCategory: 'StorageError', error: 'Tệp nhập vào đang trống.' };

    const isJsonCandidate = fileName.toLowerCase().endsWith('.json') || cleaned.startsWith('{') || cleaned.startsWith('[');
    if (isJsonCandidate) {
      try {
        const parsed = JSON.parse(cleaned);
        if (Array.isArray(parsed)) {
          return { ok: true, kind: 'vocab_only', vocabItems: parsed.slice(0, 20000) };
        }
        if (parsed && typeof parsed === 'object') {
          return {
            ok: true,
            kind: 'full_backup',
            backup: parsed,
            vocabItems: Array.isArray(parsed.vocabList) ? parsed.vocabList.slice(0, 20000) : []
          };
        }
      } catch (err) {
        return { ok: false, errorCategory: 'StorageError', error: `Lỗi đọc file JSON: ${err?.message || 'Cú pháp không hợp lệ'}` };
      }
    }

    const lines = cleaned.split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
    if (!lines.length) return { ok: false, errorCategory: 'StorageError', error: 'Không tìm thấy dòng từ vựng nào trong tệp CSV.' };

    const delimiter = lines[0].includes('\t') && !lines[0].includes(',') ? '\t' : ',';
    const vocabItems = [];
    const nowMs = Date.now();
    lines.slice(0, 20000).forEach((line, idx) => {
      const cols = parseCsvLine(line, delimiter);
      if (cols.length < 2) return;
      if (idx === 0 && /^(word|term|front|từ vựng)$/i.test(cols[0])) return;

      let word = sanitizePlainText(cols[0], 160);
      let phonetic = '';
      let translation = sanitizePlainText(cols[1], 320);
      let grammarTag = 'Vocabulary';
      let cefrLevel = 'B1';
      let context = '';
      let deckName = 'Nhập từ Anki/CSV';
      let url = '';

      if (cols.length >= 6) {
        phonetic = sanitizePlainText(cols[1] || '', 120);
        translation = sanitizePlainText(cols[2] || '', 320);
        grammarTag = sanitizePlainText(cols[3] || 'Vocabulary', 48);
        const rowLang = normalizeStudyLang(cols[8] || 'en');
        cefrLevel = sanitizeCardLevelBadge(cols[4], rowLang);
        context = sanitizePlainText(cols[5] || '', 500);
        deckName = sanitizePlainText(cols[6] || deckName, 80);
        url = sanitizeExternalHttpUrl(cols[7] || '');
      } else if (cols.length >= 3) {
        context = sanitizePlainText(cols[2] || '', 500);
        if (cols[3]) grammarTag = sanitizePlainText(cols[3], 48);
        if (cols[4]) url = sanitizeExternalHttpUrl(cols[4]);
      }

      if (word && translation) {
        vocabItems.push({
          id: `imp_${nowMs}_${idx}_${Math.random().toString(36).slice(2, 5)}`,
          lang: normalizeStudyLang(cols[8] || 'en'),
          deckId: 'imported_csv',
          deckName,
          word,
          translation,
          allMeanings: translation,
          phonetic,
          grammarTag,
          cefrLevel,
          context: context || word,
          url,
          sourceType: 'manual',
          mastered: false,
          reviewCount: 0,
          interval: 0,
          easeFactor: 2.5,
          nextReviewAt: 0,
          createdAt: new Date(nowMs).toISOString(),
          updatedAt: nowMs
        });
      }
    });

    return { ok: true, kind: 'csv_vocab', vocabItems };
  }

  /**
   * Safe Import with Automatic Pre-Import Snapshot Backup, Item-Level Conflict Merge & Auto-Rollback on Error!
   */
  async function applyImportedDataPayload(parsedResult, options = {}) {
    if (!parsedResult?.ok) return parsedResult;

    const snap = await createRestoreSnapshot(`pre_import_${parsedResult.kind || 'data'}`);
    const snapshotId = snap.ok ? snap.snapshotId : '';

    try {
      const txRes = await transactLocal('local', [...FULL_BACKUP_KEYS], async (current, currentMeta) => {
        const { merged, addedCount, updatedCount } = mergeVocabListsByUpdatedAt(
          current.vocabList || [],
          parsedResult.vocabItems || []
        );

        const patch = { vocabList: merged, vocabClearedIntentionally: merged.length > 0 ? false : Boolean(current.vocabClearedIntentionally) };
        if (parsedResult.kind === 'full_backup' && parsedResult.backup) {
          const b = parsedResult.backup;
          const incMeta = b.__teleMetaV54 && typeof b.__teleMetaV54 === 'object' ? b.__teleMetaV54 : {};

          if (Array.isArray(b.vocabDecks)) patch.vocabDecks = normalizeLangTaggedArray(b.vocabDecks.slice(0, 500), 'en');
          if (Array.isArray(b.savedVideos)) patch.savedVideos = normalizeLangTaggedArray(b.savedVideos.slice(0, 1000), 'en');
          if (Array.isArray(b.savedStructures)) patch.savedStructures = normalizeLangTaggedArray(b.savedStructures.slice(0, 1000), 'en');

          if (b.studyActivityDays && typeof b.studyActivityDays === 'object') {
            const mergedDays = { ...(current.studyActivityDays || {}) };
            for (const [dk, dv] of Object.entries(b.studyActivityDays)) {
              if (/^\d{4}-\d{2}-\d{2}$/.test(dk)) {
                mergedDays[dk] = Math.max(safeNum(mergedDays[dk], 0), safeNum(dv, 0));
              }
            }
            patch.studyActivityDays = mergedDays;
          }

          if (b.userLearningProfile) {
            const localProf = ensureValidProfile(current.userLearningProfile);
            const incProf = ensureValidProfile(b.userLearningProfile);
            const useInc =
              isIncomingPartitionNewer(currentMeta?.userLearningProfile, incMeta?.userLearningProfile) ||
              safeNum(incProf.totalXpEarned, 0) >= safeNum(localProf.totalXpEarned, 0);
            if (useInc) {
              patch.userLearningProfile = ensureValidProfile({
                ...localProf,
                ...incProf,
                totalXpEarned: Math.max(safeNum(localProf.totalXpEarned, 0), safeNum(incProf.totalXpEarned, 0)),
                completedCourseLessons: Array.from(new Set([...(localProf.completedCourseLessons || []), ...(incProf.completedCourseLessons || [])])),
                masteredGrammarIds: Array.from(new Set([...(localProf.masteredGrammarIds || []), ...(incProf.masteredGrammarIds || [])])),
                masteredIpaSymbols: Array.from(new Set([...(localProf.masteredIpaSymbols || []), ...(incProf.masteredIpaSymbols || [])]))
              });
            }
          }

          if (b.deskCustomization) {
            const cleanIncDesk = { ...b.deskCustomization };
            // Never import raw unencrypted API keys accidentally
            delete cleanIncDesk.unsplashApiKey;
            const curUnsplash = current.deskCustomization?.unsplashApiKey || '';
            const validDesk = ensureValidDesk(cleanIncDesk);
            if (curUnsplash) validDesk.unsplashApiKey = curUnsplash;
            patch.deskCustomization = validDesk;
          }
          if (b.subtitleStyleConfig) patch.subtitleStyleConfig = ensureValidSubtitleConfig(b.subtitleStyleConfig);
          if (b.teleWritingStudioV4 && typeof b.teleWritingStudioV4 === 'object') patch.teleWritingStudioV4 = b.teleWritingStudioV4;
          if (b.teleIpaProgressV52 && typeof b.teleIpaProgressV52 === 'object') patch.teleIpaProgressV52 = b.teleIpaProgressV52;
          if (b.teleVoiceStudioPrefsV1 && typeof b.teleVoiceStudioPrefsV1 === 'object') patch.teleVoiceStudioPrefsV1 = ensureValidVoiceStudioPrefs(b.teleVoiceStudioPrefsV1);
          if (b.teleGrammarExamsV1 && typeof b.teleGrammarExamsV1 === 'object') patch.teleGrammarExamsV1 = ensureValidGrammarExamStore(b.teleGrammarExamsV1);
          if (b.teleGrammarMasteryV1 && typeof b.teleGrammarMasteryV1 === 'object') patch.teleGrammarMasteryV1 = ensureValidGrammarMasteryStore(b.teleGrammarMasteryV1);
          if (b.knownSubtitleTerms && typeof b.knownSubtitleTerms === 'object') patch.knownSubtitleTerms = ensureValidKnownSubtitleTerms(b.knownSubtitleTerms);
          if (b.teleAtlasQuizCooldownsV1 && typeof b.teleAtlasQuizCooldownsV1 === 'object') patch.teleAtlasQuizCooldownsV1 = ensureValidAtlasQuizCooldowns(b.teleAtlasQuizCooldownsV1);
          if (Array.isArray(b.siteAllowlist)) patch.siteAllowlist = b.siteAllowlist.map(normalizeDomainRule).filter(Boolean);
          if (Array.isArray(b.siteBlocklist)) patch.siteBlocklist = b.siteBlocklist.map(normalizeDomainRule).filter(Boolean);
          if (b.theme === 'dark' || b.theme === 'light') patch.theme = b.theme;
          if (b.targetLang) patch.targetLang = sanitizePlainText(b.targetLang, 12);

          if (b.encryptedSecretsV54 && options.passphrase) {
            const dec = await decryptSecretsAesGcm(b.encryptedSecretsV54, options.passphrase).catch(() => null);
            if (dec) {
              if (dec.aiProvider) patch.aiProvider = dec.aiProvider;
              if (dec.aiModel) patch.aiModel = dec.aiModel;
              if (dec.aiBaseUrl) patch.aiBaseUrl = sanitizeExternalHttpUrl(dec.aiBaseUrl, true);
              if (dec.aiApiKey) patch.aiApiKey = String(dec.aiApiKey).trim();
              if (dec.unsplashApiKey && patch.deskCustomization) {
                patch.deskCustomization.unsplashApiKey = String(dec.unsplashApiKey).trim();
              }
            }
          }
        }

        patch.__lastImportStats = { addedCount, updatedCount, totalWords: merged.length };
        return patch;
      });

      if (!txRes.ok) {
        if (snapshotId) await rollbackToSnapshot(snapshotId);
        return { ok: false, rolledBack: Boolean(snapshotId), error: txRes.error?.message || 'Lỗi lưu dữ liệu nhập vào.' };
      }

      const stats = txRes.data?.__lastImportStats || { addedCount: 0, updatedCount: 0, totalWords: 0 };
      await removeLocalManaged(['__lastImportStats']);
      await syncCoreProgressToCloud().catch(() => {});
      return {
        ok: true,
        addedWords: stats.addedCount,
        updatedWords: stats.updatedCount,
        totalWords: stats.totalWords,
        snapshotId,
        kind: parsedResult.kind
      };
    } catch (err) {
      if (snapshotId) await rollbackToSnapshot(snapshotId);
      return {
        ok: false,
        rolledBack: Boolean(snapshotId),
        error: err?.message || 'Đã khôi phục dữ liệu tự động do lỗi nhập tệp.'
      };
    }
  }

  /**
   * Quota-Protected Chrome Sync (`QUOTA_BYTES` = 102,400B, `QUOTA_BYTES_PER_ITEM` = 8,192B)
   * with `updatedAt` (UTC ms), `revision`, and `deviceId`.
   */
  async function syncCoreProgressToCloud() {
    const readRes = await safeStorageGetResult([
      'userLearningProfile',
      'studyActivityDays',
      'vocabList',
      'theme',
      'targetLang',
      META_STORAGE_KEY
    ]);
    if (!readRes.ok || !readRes.data) {
      return { ok: false, error: readRes.error?.message || 'Không thể đọc tiến độ cục bộ.' };
    }

    const store = readRes.data;
    const p = ensureValidProfile(store.userLearningProfile);
    const metaProf = store[META_STORAGE_KEY]?.userLearningProfile || {};
    const deviceId = await ensureDeviceId();
    const nowMs = Date.now();

    const buildCompactPayload = (maxLessons, maxDays) => {
      const daysObj = store.studyActivityDays || {};
      const recentDays = {};
      Object.keys(daysObj)
        .filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k))
        .sort()
        .slice(-maxDays)
        .forEach((k) => { recentDays[k] = Math.max(1, Math.round(safeNum(daysObj[k], 1))); });

      return {
        v: '5.4',
        schemaVersion: SCHEMA_VERSION_V54,
        updatedAt: Math.max(nowMs, safeNum(metaProf.updatedAt, nowMs)),
        revision: safeNum(metaProf.revision, 1),
        deviceId,
        level: safeNum(p.level, 1),
        xp: safeNum(p.xp, 0),
        totalXpEarned: safeNum(p.totalXpEarned, 0),
        proficiencyScore: safeNum(p.proficiencyScore, 38),
        totalStudyMinutes: safeNum(p.totalStudyMinutes, 0),
        currentCefr: p.currentCefr || 'A2',
        targetBand: p.targetBand || 'A2-B1',
        learningTrack: p.learningTrack || 'communicative',
        completedCourseLessons: (p.completedCourseLessons || []).slice(-maxLessons),
        masteredGrammarIds: (p.masteredGrammarIds || []).slice(-maxLessons),
        masteredIpaSymbols: (p.masteredIpaSymbols || []).slice(0, 44),
        vocabCount: Array.isArray(store.vocabList) ? store.vocabList.length : 0,
        recentDays,
        theme: store.theme || 'light',
        targetLang: store.targetLang || 'vi',
        syncedAt: new Date(nowMs).toISOString()
      };
    };

    // Progressive compaction to guarantee strict compliance with QUOTA_BYTES_PER_ITEM (8,192 bytes)
    let compactCloudState = buildCompactPayload(60, 35);
    if (utf8ByteLength(JSON.stringify(compactCloudState)) > SYNC_SAFE_ITEM_BUDGET) {
      compactCloudState = buildCompactPayload(25, 14);
    }
    if (utf8ByteLength(JSON.stringify(compactCloudState)) > SYNC_SAFE_ITEM_BUDGET) {
      compactCloudState = buildCompactPayload(0, 7);
    }

    const syncWrite = await safeSyncSetResult({ teleSyncV54: compactCloudState });
    return {
      ok: syncWrite.ok,
      bytesWritten: syncWrite.bytesWritten || 0,
      syncedAt: compactCloudState.syncedAt,
      state: compactCloudState,
      error: syncWrite.error?.message
    };
  }

  /**
   * Conflict-Resolving Multi-Device Cloud Pull (Fixes `NaN` XP bug & compares `updatedAt`/`revision`!)
   */
  async function pullCoreProgressFromCloud() {
    const syncRes = await safeSyncGetResult(['teleSyncV54', 'teleSyncV52']);
    if (!syncRes.ok || !syncRes.data) {
      return { ok: false, reason: syncRes.error?.message || 'Không thể kết nối Chrome Sync.' };
    }
    const cloud = syncRes.data.teleSyncV54 || syncRes.data.teleSyncV52;
    if (!cloud || typeof cloud !== 'object') {
      return { ok: false, reason: 'Chưa có bản đồng bộ trên tài khoản Chrome này.' };
    }

    const txRes = await transactLocal('local', ['userLearningProfile', 'studyActivityDays'], async (local, localMeta) => {
      const p = ensureValidProfile(local.userLearningProfile);
      const localProfMeta = localMeta?.userLearningProfile || { updatedAt: toUtcMs(p.updatedAt, 0), revision: 0 };
      const cloudMeta = {
        updatedAt: toUtcMs(cloud.updatedAt, toUtcMs(cloud.syncedAt, 0)),
        revision: safeNum(cloud.revision, 0)
      };

      const cloudIsNewer = isIncomingPartitionNewer(localProfMeta, cloudMeta);
      const cloudTotalXp = safeNum(cloud.totalXpEarned, 0);
      const localTotalXp = safeNum(p.totalXpEarned, 0);

      // Never overwrite newer/higher progress with stale or NaN values!
      if (cloudIsNewer && cloudTotalXp >= localTotalXp) {
        p.level = Math.max(safeNum(p.level, 1), Math.max(1, Math.floor(safeNum(cloud.level, 1))));
        p.xp = Math.max(0, Math.round(safeNum(cloud.xp, p.xp)));
        p.totalXpEarned = Math.max(localTotalXp, cloudTotalXp);
        p.proficiencyScore = Math.max(10, Math.min(100, safeNum(cloud.proficiencyScore, p.proficiencyScore)));
        p.totalStudyMinutes = Math.max(safeNum(p.totalStudyMinutes, 0), safeNum(cloud.totalStudyMinutes, 0));
        if (cloud.currentCefr) p.currentCefr = cloud.currentCefr;
        if (cloud.targetBand) p.targetBand = cloud.targetBand;
        if (cloud.learningTrack) p.learningTrack = cloud.learningTrack;
        p.xpToNextLevel = Math.max(100, p.level * 100);
        p.updatedAt = Math.max(Date.now(), cloudMeta.updatedAt);
      } else if (cloudTotalXp > localTotalXp) {
        p.level = Math.max(safeNum(p.level, 1), Math.max(1, Math.floor(safeNum(cloud.level, 1))));
        p.xp = Math.max(0, Math.round(safeNum(cloud.xp, p.xp)));
        p.totalXpEarned = cloudTotalXp;
        p.xpToNextLevel = Math.max(100, p.level * 100);
      }

      // Additive set union on mastered milestones so progress from both devices is preserved
      p.completedCourseLessons = Array.from(new Set([...(p.completedCourseLessons || []), ...(Array.isArray(cloud.completedCourseLessons) ? cloud.completedCourseLessons : [])]));
      p.masteredGrammarIds = Array.from(new Set([...(p.masteredGrammarIds || []), ...(Array.isArray(cloud.masteredGrammarIds) ? cloud.masteredGrammarIds : [])]));
      p.masteredIpaSymbols = Array.from(new Set([...(p.masteredIpaSymbols || []), ...(Array.isArray(cloud.masteredIpaSymbols) ? cloud.masteredIpaSymbols : [])]));

      const mergedDays = { ...(local.studyActivityDays || {}) };
      if (cloud.recentDays && typeof cloud.recentDays === 'object') {
        for (const [dk, dv] of Object.entries(cloud.recentDays)) {
          if (/^\d{4}-\d{2}-\d{2}$/.test(dk)) {
            mergedDays[dk] = Math.max(safeNum(mergedDays[dk], 0), safeNum(dv, 0));
          }
        }
      }

      return {
        userLearningProfile: p,
        studyActivityDays: mergedDays
      };
    });

    if (!txRes.ok) {
      return { ok: false, reason: txRes.error?.message || 'Không thể gộp dữ liệu đồng bộ.' };
    }
    return { ok: true, syncedAt: cloud.syncedAt, profile: txRes.data?.userLearningProfile };
  }

  /**
   * Safe v5.4 -> v5.4 Schema Migration with Pre-Migration Snapshot & Auto-Rollback!
   */
  async function migrateSchemaToV54(defaultSettings = {}) {
    const readRes = await safeStorageGetResult([
      ...Object.keys(defaultSettings),
      ...FULL_BACKUP_KEYS,
      META_STORAGE_KEY
    ]);
    if (!readRes.ok || !readRes.data) {
      return { ok: false, error: readRes.error };
    }

    const stored = readRes.data;
    const currentProfVer = safeNum(stored.userLearningProfile?.schemaVersion, 0);
    const hasExistingData = Array.isArray(stored.vocabList) && stored.vocabList.length > 0 || currentProfVer > 0;

    let snapshotId = '';
    if (hasExistingData && currentProfVer < SCHEMA_VERSION_V54) {
      const snap = await createRestoreSnapshot('pre_migration_v53_to_v54');
      if (snap.ok) snapshotId = snap.snapshotId;
    }

    try {
      const patch = {};
      for (const [k, defVal] of Object.entries(defaultSettings)) {
        if (!Object.prototype.hasOwnProperty.call(stored, k) || stored[k] === undefined) {
          patch[k] = defVal;
        }
      }

      patch.userLearningProfile = ensureValidProfile(stored.userLearningProfile);
      patch.deskCustomization = ensureValidDesk(stored.deskCustomization);
      patch.subtitleStyleConfig = ensureValidSubtitleConfig(stored.subtitleStyleConfig, stored);
      patch.dailyStudySession = ensureTodaySession(
        stored.dailyStudySession,
        patch.deskCustomization.sessionGoalMins
      );
      patch.teleVoiceStudioPrefsV1 = ensureValidVoiceStudioPrefs(stored.teleVoiceStudioPrefsV1);
      patch.teleGrammarExamsV1 = ensureValidGrammarExamStore(stored.teleGrammarExamsV1);
      patch.teleGrammarMasteryV1 = ensureValidGrammarMasteryStore(stored.teleGrammarMasteryV1);
      patch.knownSubtitleTerms = ensureValidKnownSubtitleTerms(stored.knownSubtitleTerms);
      patch.teleAtlasQuizCooldownsV1 = ensureValidAtlasQuizCooldowns(stored.teleAtlasQuizCooldownsV1);
      if (!Array.isArray(stored.siteAllowlist)) patch.siteAllowlist = [];
      if (!Array.isArray(stored.siteBlocklist)) patch.siteBlocklist = [];

      if (Array.isArray(stored.vocabList)) {
        patch.vocabList = stampVocabItemsUpdatedAt(stored.vocabList, Date.now());
      }
      if (Array.isArray(stored.vocabDecks)) {
        patch.vocabDecks = normalizeLangTaggedArray(stored.vocabDecks, 'en');
      }
      if (Array.isArray(stored.savedVideos)) {
        patch.savedVideos = normalizeLangTaggedArray(stored.savedVideos, 'en');
      }
      patch.savedStructures = Array.isArray(stored.savedStructures)
        ? normalizeLangTaggedArray(stored.savedStructures, 'en')
        : [];

      const wr = await writeLocalManaged(patch, { namespace: 'local', isInitialSeed: !hasExistingData, skipTombstoneTracking: true });
      if (!wr.ok) throw wr.error;
      return { ok: true, migrated: true, snapshotId };
    } catch (err) {
      if (snapshotId) await rollbackToSnapshot(snapshotId);
      return { ok: false, rolledBack: Boolean(snapshotId), error: err };
    }
  }

  // =========================================================================
  // 10. PUBLIC MODULE EXPORTS
  // =========================================================================
  root.TeleCore.Schema = {
    SCHEMA_VERSION_V54,
    SUPPORTED_STUDY_LANGS,
    META_STORAGE_KEY,
    normalizeStudyLang,
    sanitizeCardLevelBadge,
    normalizeLangTaggedArray,
    createDefaultLanguageProfileSlot,
    switchProfileLanguage,
    SYNC_QUOTA_TOTAL_BYTES,
    SYNC_QUOTA_ITEM_BYTES,
    SUPPORTED_TRANSLATE_LANGS,
    DETECTED_LANG_NAMES_VI,
    DAY_MS,
    CURATED_DISCOVERY_VIDEOS,
    DEFAULT_HALLSTATT_POLAROID_URL,
    HALLSTATT_SCENIC_FALLBACK_SVG,
    BUNDLED_STUDIO_WALLPAPERS,
    safeNum,
    toUtcMs,
    normalizeNfc,
    sanitizePlainText,
    sanitizeMultilineText,
    sanitizeForAiPrompt,
    sanitizeExternalHttpUrl,
    sanitizeHttpsUrl,
    resolveAssetOrHttpsUrl,
    getTodayIsoKey,
    createDefaultLearningProfile,
    createDailyStudySession,
    createDefaultActiveRecallQueue,
    createDefaultDeskCustomization,
    createDefaultSubtitleStyleConfig,
    createDefaultBgmDockState,
    createDefaultSmartTimerState,
    ensureValidSmartTimerState,
    createDefaultVoiceStudioPrefs,
    ensureValidVoiceStudioPrefs,
    createDefaultGrammarExamStore,
    ensureValidGrammarExamStore,
    createDefaultGrammarMasteryLangSlot,
    createDefaultGrammarMasteryStore,
    ensureValidGrammarMasteryStore,
    createDefaultKnownSubtitleTerms,
    ensureValidKnownSubtitleTerms,
    createDefaultAtlasQuizCooldowns,
    ensureValidAtlasQuizCooldowns,
    ensureValidProfile,
    ensureTodaySession,
    ensureValidDesk,
    ensureValidSubtitleConfig
  };

  root.TeleCore.Security = {
    safeNum,
    sanitizePlainText,
    sanitizeMultilineText,
    sanitizeForAiPrompt,
    sanitizeExternalHttpUrl,
    sanitizeHttpsUrl,
    encryptSecretsAesGcm,
    decryptSecretsAesGcm
  };

  root.TeleCore.SitePolicy = {
    SYSTEM_BLOCKED_PROTOCOLS,
    BUILTIN_SENSITIVE_HOST_PATTERNS,
    CORE_SUPPORTED_MEDIA_PATTERNS,
    normalizeDomainRule,
    hostMatchesRule,
    evaluateUrlPolicy,
    hasOriginPermission,
    requestOriginPermission
  };

  root.TeleCore.StorageManager = {
    SCHEMA_VERSION_V54,
    SYNC_QUOTA_TOTAL_BYTES,
    SYNC_QUOTA_ITEM_BYTES,
    ensureDeviceId,
    enqueueWrite,
    readLocal: safeStorageGetResult,
    readLocalOrThrow: safeStorageGetOrThrow,
    writeLocal: writeLocalManaged,
    removeLocal: removeLocalManaged,
    transact: transactLocal,
    readSync: safeSyncGetResult,
    writeSync: safeSyncSetResult,
    getSession: getSessionState,
    setSession: setSessionState,
    isIncomingPartitionNewer,
    mergeVocabListsByUpdatedAt,
    createRestoreSnapshot,
    rollbackToSnapshot,
    listRestoreSnapshots,
    migrateSchemaToV54,
    idbPut,
    idbGet,
    idbGetAll,
    idbDelete,
    idbClearAllStores,
    wipeAllPersonalDataLocal
  };

  root.TeleCore.Storage = {
    isExtensionContextValid,
    safeStorageGetResult,
    safeStorageGetOrThrow,
    safeStorageGet,
    safeStorageSet,
    safeSyncGetResult,
    safeSyncSetResult,
    safeSyncGet,
    safeSyncSet,
    safeSendMessage,
    transactLocal,
    wipeAllPersonalDataLocal
  };

  root.TeleCore.Portability = {
    FULL_BACKUP_KEYS,
    buildFullBackupJsonString,
    buildAnkiQuizletCsvString,
    parseImportedDataPayload,
    applyImportedDataPayload,
    syncCoreProgressToCloud,
    pullCoreProgressFromCloud,
    createRestoreSnapshot,
    rollbackToSnapshot,
    listRestoreSnapshots
  };

  root.TeleCore.Adaptive = {
    scoreToCefrAndMask,
    awardXp,
    recordExerciseOutcome,
    getTopWeakWords,
    getTopGrammarWeaknesses
  };

  root.TeleCore.IDB = {
    openTeleDB,
    idbPut,
    idbGet,
    idbGetAll,
    idbDelete,
    idbClearAllStores
  };
})();
