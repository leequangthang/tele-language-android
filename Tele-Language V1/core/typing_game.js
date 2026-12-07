/*! Tele Language v5.4.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
const root =typeof globalThis !=='undefined' ? globalThis :window;
root.TeleCore =root.TeleCore || {};
if (root.TeleCore.__TYPING_GAME_LOADED__) return;
root.TeleCore.__TYPING_GAME_LOADED__ =true;
const CURATED_LITERATURE_QUOTES =[
{word:'discover',phrase:'discover new perspectives',text:'To travel is to discover that everyone is wrong about other countries.',vi:'Đi du lịch là để nhận ra định kiến của ta về những vùng đất khác đều chưa đúng.' },
{word:'imagination',phrase:'inspire the imagination',text:'The ocean stirs the heart, inspires the imagination and brings eternal joy to the soul.',vi:'Đại dương lay động trái tim, khơi nguồn trí tưởng tượng và mang niềm vui bất tận cho tâm hồn.' },
{word:'corridor',phrase:'open every door',text:'One language sets you in a corridor for life. Two languages open every door along the way.',vi:'Một ngôn ngữ đặt bạn vào hành lang cuộc đời. Hai ngôn ngữ mở toang mọi cánh cửa trên đường đi.' },
{word:'figure out',phrase:'figure out what works best',text:'We can figure out what works best in the long run when we take small steps daily.',vi:'Chúng ta có thể tìm ra cách hiệu quả nhất về lâu dài khi bước từng bước nhỏ mỗi ngày.' },
{word:'second nature',phrase:'become second nature',text:'Once you get the hang of listening to natural rhythm, speaking becomes second nature.',vi:'Một khi bạn quen nhịp điệu nghe tự nhiên, việc cất lời sẽ trở thành phản xạ bản năng.' },
{word:'consistency',phrase:'building lasting fluency',text:'Consistency beats intensity when it comes to building lasting fluency from scratch.',vi:'Sự đều đặn luôn thắng sự bốc đồng nhất thời khi xây dựng độ trôi chảy bền vững từ đầu.' }
];
const CURATED_LITERATURE_QUOTES_BY_LANG = {
  en: CURATED_LITERATURE_QUOTES,
  zh: [
    { word: '千里之行', phrase: '始于足下', text: '千里之行，始于足下。', vi: 'Hành trình vạn dặm bắt đầu từ một bước chân.' },
    { word: '温故知新', phrase: '温故而知新', text: '温故而知新，可以为师矣。', vi: 'Ôn lại điều cũ mà hiểu thêm điều mới thì có thể làm thầy.' },
    { word: '坚持', phrase: '每天坚持积累', text: '每天坚持积累一点点，流利的中文自然水到渠成。', vi: 'Mỗi ngày kiên trì tích lũy một chút, tiếng Trung trôi chảy ắt tự nhiên thành.' },
    { word: '阅读', phrase: '养成阅读习惯', text: '读书破万卷，下笔如有神。', vi: 'Đọc sách thông vạn quyển, đặt bút viết như có thần.' },
    { word: '勇气', phrase: '开口表达的勇气', text: '学习语言最重要的不是完美，而是敢于开口表达的勇气。', vi: 'Điều quan trọng nhất khi học ngôn ngữ không phải sự hoàn hảo mà là dũng khí mở lời.' },
    { word: '习惯', phrase: '良好的学习习惯', text: '良好的学习习惯比一时的热情更能决定长远的进步。', vi: 'Thói quen học tốt quyết định sự tiến bộ lâu dài hơn nhiệt huyết nhất thời.' }
  ],
  ko: [
    { word: '시작', phrase: '시작이 반이다', text: '천 리 길도 한 걸음부터 시작된다.', vi: 'Đường xa ngàn dặm cũng bắt đầu từ một bước chân.' },
    { word: '꾸준함', phrase: '매일 꾸준한 연습', text: '매일 조금씩 꾸준히 연습하면 어느새 자연스럽게 말할 수 있어요.', vi: 'Mỗi ngày luyện tập đều đặn từng chút một, chẳng mấy chốc bạn sẽ nói thật tự nhiên.' },
    { word: '언어', phrase: '새로운 세상을 여는 열쇠', text: '새로운 언어를 배우는 것은 또 하나의 세상을 여는 열쇠입니다.', vi: 'Học một ngôn ngữ mới là chiếc chìa khóa mở ra thêm một thế giới mới.' },
    { word: '자신감', phrase: '자신감 있게 말하기', text: '실수를 두려워하지 말고 자신감 있게 한국어로 이야기해 보세요.', vi: 'Đừng sợ mắc lỗi, hãy tự tin trò chuyện bằng tiếng Hàn.' },
    { word: '습관', phrase: '작은 습관의 힘', text: '작은 습관이 모여서 흔들리지 않는 실력을 만듭니다.', vi: 'Những thói quen nhỏ góp lại tạo nên năng lực vững vàng.' },
    { word: '독서', phrase: '깊이 있는 독서', text: '좋은 글을 소리 내어 읽으면 어휘력과 발음이 함께 좋아집니다.', vi: 'Đọc to những câu văn hay giúp vốn từ và phát âm cùng tiến bộ.' }
  ],
  de: [
    { word: 'Übung', phrase: 'Übung macht den Meister', text: 'Übung macht den Meister, besonders beim täglichen Sprachenlernen.', vi: 'Có công mài sắt có ngày nên kim, nhất là khi học ngoại ngữ mỗi ngày.' },
    { word: 'Sprache', phrase: 'Grenzen meiner Sprache', text: 'Die Grenzen meiner Sprache bedeuten die Grenzen meiner Welt.', vi: 'Giới hạn ngôn ngữ của tôi cũng là giới hạn thế giới của tôi.' },
    { word: 'Schritt', phrase: 'Schritt für Schritt', text: 'Wer jeden Tag einen kleinen Schritt macht, erreicht sicher sein Ziel.', vi: 'Người bước từng bước nhỏ mỗi ngày chắc chắn sẽ tới đích.' },
    { word: 'Gewohnheit', phrase: 'eine gute Gewohnheit', text: 'Beständigkeit schlägt kurzfristige Intensität beim Aufbau echter Sprachsicherheit.', vi: 'Sự bền bỉ luôn thắng cường độ bốc đồng ngắn hạn khi xây dựng năng lực ngôn ngữ.' },
    { word: 'Geduld', phrase: 'mit Geduld und Freude', text: 'Mit Geduld und täglicher Neugier wird jede neue Struktur vertraut.', vi: 'Với lòng kiên nhẫn và sự tò mò mỗi ngày, mọi cấu trúc mới đều trở nên quen thuộc.' },
    { word: 'Mut', phrase: 'Mut zum Sprechen', text: 'Hab keine Angst vor kleinen Fehlern, sondern sprich mutig drauflos.', vi: 'Đừng ngại những lỗi nhỏ, hãy mạnh dạn cất lời.' }
  ],
  ja: [
    { word: '継続', phrase: '継続は力なり', text: '継続は力なり。毎日の小さな一歩が大きな自信になる。', vi: 'Kiên trì chính là sức mạnh. Bước nhỏ mỗi ngày tạo nên sự tự tin lớn.' },
    { word: '千里の道', phrase: '千里の道も一歩から', text: '千里の道も一歩から始まる。', vi: 'Con đường ngàn dặm cũng bắt đầu từ một bước chân.' },
    { word: '習慣', phrase: '毎日の音読習慣', text: '毎日十五分ずつ声に出して読むと、自然な日本語のリズムが身につく。', vi: 'Mỗi ngày đọc to 15 phút sẽ giúp bạn thấm nhịp điệu tiếng Nhật tự nhiên.' },
    { word: '挑戦', phrase: '新しい言葉への挑戦', text: '間違いを恐れずに話すことが、上達への一番の近道です。', vi: 'Không sợ sai và mạnh dạn nói chính là con đường ngắn nhất để tiến bộ.' },
    { word: '読書', phrase: '心と語彙を豊かにする', text: '良い文章に触れることで、表現の幅が少しずつ広がっていく。', vi: 'Tiếp xúc với văn hay giúp biên độ diễn đạt mở rộng từng chút một.' },
    { word: '工夫', phrase: '日々の小さな工夫', text: '復習のタイミングを工夫すれば、覚えた言葉が長く記憶に残る。', vi: 'Khéo léo sắp xếp thời điểm ôn tập sẽ giúp từ vựng lưu lại thật lâu.' }
  ]
};
function normalizeTypingWordForLang(rawWord, lang = 'en') {
  let w = String(rawWord || '').trim();
  if (!w) return '';
  if (lang === 'ja' || lang === 'zh' || lang === 'ko') {
    w = w.replace(/\s*\([^)]*\)/g, '').trim() || w;
  }
  return w;
}
function isTypingCharEquivalent(typed, expected) {
  if (typed === expected) return true;
  if (!typed || !expected) return false;
  const map = {
    '。': '.', '.': '。',
    '，': ',', ',': '，',
    '、': ',',
    '！': '!', '!': '！',
    '？': '?', '?': '？',
    '：': ':', ':': '：',
    '；': ';', ';': '；',
    '　': ' ', ' ': '　'
  };
  return map[typed] === expected || (expected === '、' && typed === ',');
}
const KEYBOARD_60_LAYOUT =[
[
{code:'Backquote',label:'`',zone:'lp',w:1 },
{code:'Digit1',label:'1',zone:'lp',w:1 },
{code:'Digit2',label:'2',zone:'lr',w:1 },
{code:'Digit3',label:'3',zone:'lm',w:1 },
{code:'Digit4',label:'4',zone:'li',w:1 },
{code:'Digit5',label:'5',zone:'li',w:1 },
{code:'Digit6',label:'6',zone:'ri',w:1 },
{code:'Digit7',label:'7',zone:'ri',w:1 },
{code:'Digit8',label:'8',zone:'rm',w:1 },
{code:'Digit9',label:'9',zone:'rr',w:1 },
{code:'Digit0',label:'0',zone:'rp',w:1 },
{code:'Minus',label:'-',zone:'rp',w:1 },
{code:'Equal',label:'=',zone:'rp',w:1 },
{code:'Backspace',label:'⌫',zone:'rp',w:1.8 }
],
[
{code:'Tab',label:'Tab',zone:'lp',w:1.4 },
{code:'KeyQ',label:'Q',zone:'lp',w:1 },
{code:'KeyW',label:'W',zone:'lr',w:1 },
{code:'KeyE',label:'E',zone:'lm',w:1 },
{code:'KeyR',label:'R',zone:'li',w:1 },
{code:'KeyT',label:'T',zone:'li',w:1 },
{code:'KeyY',label:'Y',zone:'ri',w:1 },
{code:'KeyU',label:'U',zone:'ri',w:1 },
{code:'KeyI',label:'I',zone:'rm',w:1 },
{code:'KeyO',label:'O',zone:'rr',w:1 },
{code:'KeyP',label:'P',zone:'rp',w:1 },
{code:'BracketLeft',label:'[',zone:'rp',w:1 },
{code:'BracketRight',label:']',zone:'rp',w:1 },
{code:'Backslash',label:'\\',zone:'rp',w:1.4 }
],
[
{code:'CapsLock',label:'Caps',zone:'lp',w:1.7 },
{code:'KeyA',label:'A',zone:'lp',w:1,home:true },
{code:'KeyS',label:'S',zone:'lr',w:1,home:true },
{code:'KeyD',label:'D',zone:'lm',w:1,home:true },
{code:'KeyF',label:'F',zone:'li',w:1,home:true },
{code:'KeyG',label:'G',zone:'li',w:1 },
{code:'KeyH',label:'H',zone:'ri',w:1 },
{code:'KeyJ',label:'J',zone:'ri',w:1,home:true },
{code:'KeyK',label:'K',zone:'rm',w:1,home:true },
{code:'KeyL',label:'L',zone:'rr',w:1,home:true },
{code:'Semicolon',label:';',zone:'rp',w:1,home:true },
{code:'Quote',label:"'",zone:'rp',w:1 },
{code:'Enter',label:'Enter ↵',zone:'rp',w:2.1 }
],
[
{code:'ShiftLeft',label:'Shift',zone:'lp',w:2.2 },
{code:'KeyZ',label:'Z',zone:'lp',w:1 },
{code:'KeyX',label:'X',zone:'lr',w:1 },
{code:'KeyC',label:'C',zone:'lm',w:1 },
{code:'KeyV',label:'V',zone:'li',w:1 },
{code:'KeyB',label:'B',zone:'li',w:1 },
{code:'KeyN',label:'N',zone:'ri',w:1 },
{code:'KeyM',label:'M',zone:'ri',w:1 },
{code:'Comma',label:',',zone:'rm',w:1 },
{code:'Period',label:'.',zone:'rr',w:1 },
{code:'Slash',label:'/',zone:'rp',w:1 },
{code:'ShiftRight',label:'Shift',zone:'rp',w:2.6 }
],
[
{code:'ControlLeft',label:'Ctrl',zone:'lp',w:1.4 },
{code:'AltLeft',label:'Alt',zone:'lp',w:1.4 },
{code:'Space',label:'SPACE — TELE STUDIO BAR',zone:'th',w:7.2 },
{code:'AltRight',label:'Alt',zone:'rp',w:1.4 },
{code:'ControlRight',label:'Ctrl',zone:'rp',w:1.4 }
]
];
class MechanicalSwitchSynth {
constructor() {
this.ctx =null;
this.noiseBuf =null;
this.profile ='thock';
}
ensureCtx() {
if (this.profile ==='mute') return false;
const AudioCtx =root.AudioContext || root.webkitAudioContext;
if (!AudioCtx) return false;
if (!this.ctx) {
this.ctx =new AudioCtx();
const len =Math.floor(this.ctx.sampleRate * 0.06);
this.noiseBuf =this.ctx.createBuffer(1,len,this.ctx.sampleRate);
const ch =this.noiseBuf.getChannelData(0);
for (let i =0;i < len;i++) {
ch[i] =(Math.random() * 2 - 1) * Math.exp(-i / (len * 0.28));
}
}
if (this.ctx.state ==='suspended') this.ctx.resume();
return true;
}
playKeystroke(isSpace =false,isError =false) {
if (!this.ensureCtx()) return;
const now =this.ctx.currentTime;
if (isError) {
const osc =this.ctx.createOscillator();
const g =this.ctx.createGain();
osc.type ='triangle';
osc.frequency.setValueAtTime(145,now);
osc.frequency.exponentialRampToValueAtTime(95,now + 0.065);
g.gain.setValueAtTime(0.08,now);
g.gain.exponentialRampToValueAtTime(0.001,now + 0.07);
osc.connect(g);
g.connect(this.ctx.destination);
osc.start(now);
osc.stop(now + 0.075);
return;
}
const pitchJitter =0.96 + Math.random() * 0.08;
const noiseSrc =this.ctx.createBufferSource();
noiseSrc.buffer =this.noiseBuf;
const filter =this.ctx.createBiquadFilter();
const nGain =this.ctx.createGain();
const bodyOsc =this.ctx.createOscillator();
const bGain =this.ctx.createGain();
if (this.profile ==='thock') {
filter.type ='lowpass';
filter.frequency.value =(isSpace ? 680 :940) * pitchJitter;
nGain.gain.setValueAtTime(0.16,now);
nGain.gain.exponentialRampToValueAtTime(0.001,now + 0.038);
bodyOsc.type ='sine';
bodyOsc.frequency.setValueAtTime((isSpace ? 128 :168) * pitchJitter,now);
bodyOsc.frequency.exponentialRampToValueAtTime(68,now + 0.042);
bGain.gain.setValueAtTime(0.14,now);
bGain.gain.exponentialRampToValueAtTime(0.001,now + 0.045);
} else if (this.profile ==='typewriter') {
filter.type ='bandpass';
filter.frequency.value =2450 * pitchJitter;
filter.Q.value =1.4;
nGain.gain.setValueAtTime(0.22,now);
nGain.gain.exponentialRampToValueAtTime(0.001,now + 0.028);
bodyOsc.type ='triangle';
bodyOsc.frequency.setValueAtTime(520 * pitchJitter,now);
bodyOsc.frequency.exponentialRampToValueAtTime(190,now + 0.025);
bGain.gain.setValueAtTime(0.08,now);
bGain.gain.exponentialRampToValueAtTime(0.001,now + 0.03);
} else {
filter.type ='bandpass';
filter.frequency.value =1300 * pitchJitter;
filter.Q.value =1.8;
nGain.gain.setValueAtTime(0.12,now);
nGain.gain.exponentialRampToValueAtTime(0.001,now + 0.032);
bodyOsc.type ='sine';
bodyOsc.frequency.setValueAtTime((isSpace ? 210 :275) * pitchJitter,now);
bodyOsc.frequency.exponentialRampToValueAtTime(140,now + 0.045);
bGain.gain.setValueAtTime(0.15,now);
bGain.gain.exponentialRampToValueAtTime(0.001,now + 0.048);
}
noiseSrc.connect(filter);
filter.connect(nGain);
nGain.connect(this.ctx.destination);
bodyOsc.connect(bGain);
bGain.connect(this.ctx.destination);
noiseSrc.start(now);
noiseSrc.stop(now + 0.05);
bodyOsc.start(now);
bodyOsc.stop(now + 0.055);
}
playCompletionChime() {
if (!this.ensureCtx()) return;
const now =this.ctx.currentTime;
[523.25,659.25,783.99,1046.5].forEach((freq,idx) => {
const osc =this.ctx.createOscillator();
const g =this.ctx.createGain();
osc.type ='sine';
osc.frequency.value =freq;
const t =now + idx * 0.065;
g.gain.setValueAtTime(0.001,t);
g.gain.linearRampToValueAtTime(0.09,t + 0.015);
g.gain.exponentialRampToValueAtTime(0.0008,t + 0.36);
osc.connect(g);
g.connect(this.ctx.destination);
osc.start(t);
osc.stop(t + 0.38);
});
}
}
const __TELE_BOOL_PROPS = { disabled: 'disabled', checked: 'checked', selected: 'selected', readonly: 'readOnly', readOnly: 'readOnly', multiple: 'multiple', required: 'required', hidden: 'hidden', autofocus: 'autofocus', open: 'open', novalidate: 'noValidate', noValidate: 'noValidate' };
function el(tag, attrs = {}, children = []) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === undefined || v === null) continue;
    if (k === 'className') { n.className = v; continue; }
    if (k === 'text') { n.textContent = String(v); continue; }
    if (k === 'value') { n.value = String(v); continue; }
    if (k.startsWith('on') && typeof v === 'function') {
      n.addEventListener(k.slice(2).toLowerCase(), v);
      continue;
    }
    const isStrAttr = k.startsWith('aria-') || k.startsWith('data-') || k === 'draggable' || k === 'spellcheck' || k === 'contenteditable';
    if (!isStrAttr && (Object.prototype.hasOwnProperty.call(__TELE_BOOL_PROPS, k) || typeof v === 'boolean')) {
      const bVal = Boolean(v) && v !== 'false';
      const prop = __TELE_BOOL_PROPS[k] || k;
      const attr = k.toLowerCase();
      if (prop in n) { try { n[prop] = bVal; } catch {} }
      if (bVal) n.setAttribute(attr, ''); else n.removeAttribute(attr);
      continue;
    }
    n.setAttribute(k, String(v));
  }
  const appendSafe = (parent, item) => {
    if (item === null || item === undefined || typeof item === 'boolean' || item === '') return;
    if (Array.isArray(item)) { item.forEach((sub) => appendSafe(parent, sub)); return; }
    if (typeof item === 'string' || typeof item === 'number') {
      parent.appendChild(document.createTextNode(String(item)));
    } else if (typeof Node !== 'undefined' && item instanceof Node) {
      parent.appendChild(item);
    } else if (item && typeof item === 'object' && typeof item.nodeType === 'number') {
      parent.appendChild(item);
    }
  };
  const list = Array.isArray(children) ? children : [children];
  for (const c of list) appendSafe(n, c);
  return n;
}
function charToKeyCode(ch) {
if (!ch) return '';
if (ch ===' ') return 'Space';
const upper =ch.toUpperCase();
if (upper >='A' && upper <='Z') return `Key${upper}`;
if (ch >='0' && ch <='9') return `Digit${ch}`;
const punct ={
',':'Comma',
'.':'Period',
';':'Semicolon',
"'":'Quote',
'-':'Minus',
'=':'Equal',
'/':'Slash',
'[':'BracketLeft',
']':'BracketRight'
};
return punct[ch] || '';
}
function derivePhraseChunk(word, sentence, lang = 'en') {
  const w = normalizeTypingWordForLang(word, lang);
  const sent = String(sentence || '').replace(/[.,!?;:"()。！？，、]/g, ' ').trim();
  if (lang === 'zh' || lang === 'ja') {
    const cleanSent = String(sentence || '').replace(/[。！？，、\s]/g, '');
    const idx = cleanSent.indexOf(w);
    if (idx >= 0) {
      const start = Math.max(0, idx - 2);
      const end = Math.min(cleanSent.length, idx + w.length + 3);
      return cleanSent.slice(start, end);
    }
    return lang === 'zh' ? `运用${w}` : `${w}を使う`;
  }
  if (!sent) {
    if (lang === 'ko') return `${w} 연습`;
    if (lang === 'de') return `${w} im Alltag`;
    return `practice ${w}`;
  }
  const tokens = sent.split(/\s+/).filter(Boolean);
  if (w.includes(' ')) return w;
  const pos = tokens.findIndex((t) => t.toLowerCase().includes(w.toLowerCase()));
  if (pos >= 0) {
    const start = Math.max(0, pos - 1);
    const end = Math.min(tokens.length, start + 3);
    return tokens.slice(start, end).join(' ');
  }
  if (lang === 'ko') return `매일 ${w} 연습`;
  if (lang === 'de') return `${w} sicher nutzen`;
  return `apply ${w} daily`;
}
function createTypingStudioController({getVocabList,getUserProfile,getDeskConfig,onRewardEarned }) {
const synth =new MechanicalSwitchSynth();
let container =null;
let mounted =false;
const st ={
source:'vocab',
sprintMode:'expansion',
showViHints:true,
showFingerZones:true,
soundProfile:'thock',
targetText:'',
segmentHints:[],
cursor:0,
typedChars:[],
startedAt:0,
timeLeftSec:30,
timerId:null,
finished:false,
totalKeystrokes:0,
correctKeystrokes:0,
combo:0,
maxCombo:0,
liveWpm:0,
isBlazeActive:false,
expansionRoundSeed:0
};
let charSpans =[];
let caretEl =null;
let tapeBoxEl =null;
let hiddenInputEl =null;
let hintBarEl =null;
let expansionStepperEl =null;
let wpmValEl =null;
let accValEl =null;
let timerValEl =null;
let comboValEl =null;
let mascotStageEl =null;
let mascotCaptionEl =null;
let summaryOverlayEl =null;
const keycapMap =new Map();
function getActiveLang() {
  const profile = typeof getUserProfile === 'function' ? getUserProfile() : {};
  return root.TeleCore?.LearningTracks?.normalizeLanguageId?.(profile?.studyLanguage || 'en') || 'en';
}
function getLangMeta() {
  const lang = getActiveLang();
  return root.TeleCore?.LearningTracks?.getLanguageMeta?.(lang) || { id: lang, nameVi: 'Tiếng Anh', ttsLang: 'en-US' };
}
function buildFallbackSentenceForWord(word, lang = 'en') {
  if (lang === 'zh') return `我们在日常交流中经常用${word}来清楚地表达想法。`;
  if (lang === 'ko') return `일상 대화에서 ${word} 표현을 자주 사용하면 실력이 빨리 늡니다.`;
  if (lang === 'de') return `Im Alltag nutzen wir ${word}, um unsere Gedanken klar auszudrücken.`;
  if (lang === 'ja') return `毎日の会話で${word}を自然に使ってみましょう。`;
  return `We often use ${word} to communicate clearly in real situations.`;
}
function countTypingUnits(str, lang = 'en') {
  if (lang === 'zh' || lang === 'ja') return Math.max(1, Math.ceil(String(str || '').replace(/\s+/g, '').length / 2));
  return String(str || '').trim().split(/\s+/).filter(Boolean).length;
}
function buildPassagePool() {
  const activeLang = getActiveLang();
  const rawVocab = typeof getVocabList === 'function' ? getVocabList() : [];
  const vocab = rawVocab.filter((v) => (v.lang || 'en') === activeLang);
  const vocabWordSet = new Set(vocab.map((v) => String(v.word || '').toLowerCase()));
  const profile = typeof getUserProfile === 'function' ? getUserProfile() : {};
  const rawWeak = root.TeleCore?.Adaptive?.getTopWeakWords ? root.TeleCore.Adaptive.getTopWeakWords(profile, 20) : [];
  const weakWords = rawWeak.filter((w) => {
    if (w.lang) return w.lang === activeLang;
    return vocabWordSet.has(String(w.word || '').toLowerCase());
  });
  const quotesPool = CURATED_LITERATURE_QUOTES_BY_LANG[activeLang] || CURATED_LITERATURE_QUOTES;
  const endPunct = (activeLang === 'zh' || activeLang === 'ja') ? '。' : '.';
  const isCjk = activeLang === 'zh' || activeLang === 'ja';

  if (st.sprintMode === 'expansion') {
    let baseItem = null;
    if (st.source === 'weak' && weakWords.length > 0) {
      const item = weakWords[st.expansionRoundSeed % weakWords.length];
      const wClean = normalizeTypingWordForLang(item.word, activeLang);
      const validCtx = item.context && (isCjk ? item.context.length >= 8 : item.context.split(/\s+/).length >= 5);
      baseItem = {
        word: wClean,
        vi: item.translation || 'Từ cần củng cố',
        sentence: validCtx ? item.context : buildFallbackSentenceForWord(wClean, activeLang)
      };
    } else if (vocab.length > 0 && (st.source === 'vocab' || st.source === 'video')) {
      const item = vocab[st.expansionRoundSeed % vocab.length];
      const wClean = normalizeTypingWordForLang(item.word, activeLang);
      const validCtx = item.context && (isCjk ? item.context.length >= 8 : item.context.split(/\s+/).length >= 5) && item.context.toLowerCase() !== wClean.toLowerCase();
      baseItem = {
        word: wClean,
        vi: item.translation || '',
        sentence: validCtx ? item.context : buildFallbackSentenceForWord(wClean, activeLang)
      };
    } else {
      const q = quotesPool[st.expansionRoundSeed % quotesPool.length];
      baseItem = { word: q.word, phrase: q.phrase, sentence: q.text, vi: q.vi };
    }
    const cleanWord = normalizeTypingWordForLang(baseItem.word, activeLang) || quotesPool[0].word;
    const cleanPhrase = baseItem.phrase || derivePhraseChunk(cleanWord, baseItem.sentence, activeLang);
    const cleanSent = /[.!?。！？]$/.test(baseItem.sentence.trim()) ? baseItem.sentence.trim() : `${baseItem.sentence.trim()}${endPunct}`;
    const stages = [
      { stageNum: 1, text: cleanWord, labelVi: `[Bậc 1 · Từ đơn] ${cleanWord} → ${baseItem.vi}` },
      { stageNum: 2, text: cleanPhrase, labelVi: `[Bậc 2 · Cụm từ] ${cleanPhrase} (${baseItem.vi})` },
      { stageNum: 3, text: cleanSent, labelVi: `[Bậc 3 · Cả câu hoàn chỉnh] ${baseItem.vi}` }
    ];
    let fullText = '';
    const hints = [];
    stages.forEach((sg) => {
      const startIdx = fullText.length ? fullText.length + 3 : 0;
      fullText = fullText ? `${fullText} · ${sg.text}` : sg.text;
      const endIdx = fullText.length;
      hints.push({ startIdx, endIdx, labelVi: sg.labelVi, stageNum: sg.stageNum });
    });
    st.targetText = fullText;
    st.segmentHints = hints;
    return;
  }

  const desiredWords = st.sprintMode === 'words_25' ? 25 : st.sprintMode === 'words_50' ? 50 : 48;
  const entries = [];
  if (st.source === 'weak' && weakWords.length > 0) {
    const shuffled = [...weakWords].sort(() => Math.random() - 0.5);
    while (entries.reduce((acc, e) => acc + countTypingUnits(e.en, activeLang), 0) < desiredWords) {
      for (const w of shuffled) {
        const wClean = normalizeTypingWordForLang(w.word, activeLang);
        entries.push({ en: wClean, vi: `${wClean}: ${w.translation || 'Từ cần củng cố'}` });
        if (entries.reduce((acc, e) => acc + countTypingUnits(e.en, activeLang), 0) >= desiredWords) break;
      }
    }
  } else if (st.source === 'vocab' && vocab.length > 0) {
    const shuffled = [...vocab].sort(() => Math.random() - 0.5);
    while (entries.reduce((acc, e) => acc + countTypingUnits(e.en, activeLang), 0) < desiredWords) {
      for (const v of shuffled) {
        const wClean = normalizeTypingWordForLang(v.word, activeLang);
        entries.push({ en: wClean, vi: `${wClean} → ${v.translation || ''}` });
        if (entries.reduce((acc, e) => acc + countTypingUnits(e.en, activeLang), 0) >= desiredWords) break;
      }
    }
  } else if (st.source === 'video') {
    const vidSentences = vocab
      .filter((v) => v.context && (isCjk ? v.context.length >= 6 : v.context.split(/\s+/).length >= 4))
      .map((v) => ({ en: v.context.trim(), vi: `${normalizeTypingWordForLang(v.word, activeLang)} → ${v.translation}` }));
    const catPool = (root.TeleCore?.VideoRecommender?.EXPLORE_VIDEO_CATALOG || [])
      .filter((c) => (c.lang || 'en') === activeLang)
      .map((c) => {
        const phrases = (c.previewPhrases || []).filter(Boolean);
        let line = phrases.join(isCjk ? '，' : ', ');
        if (!line) line = c.title.replace(/—/g, '-');
        else if (activeLang === 'en') line = `${c.title.replace(/—/g, '-')} helps you practice ${phrases.join(', ')}.`;
        else if (!/[.!?。！？]$/.test(line)) line += endPunct;
        return { en: line, vi: c.summaryVi || c.title };
      });
    const pool = [...vidSentences, ...catPool].sort(() => Math.random() - 0.5);
    for (const item of pool) {
      entries.push(item);
      if (entries.reduce((acc, e) => acc + countTypingUnits(e.en, activeLang), 0) >= desiredWords) break;
    }
  }
  if (entries.length === 0) {
    const shuffledQuotes = [...quotesPool].sort(() => Math.random() - 0.5);
    for (const q of shuffledQuotes) {
      entries.push({ en: q.text, vi: q.vi });
      if (entries.reduce((acc, e) => acc + countTypingUnits(e.en, activeLang), 0) >= desiredWords) break;
    }
  }
  let fullText = '';
  const hints = [];
  let wordCounter = 0;
  for (const seg of entries) {
    if (isCjk) {
      const remChars = Math.max(2, (desiredWords - wordCounter) * 2);
      if (st.sprintMode.startsWith('words_') && wordCounter >= desiredWords) break;
      const chunkStr = st.sprintMode.startsWith('words_') ? seg.en.trim().slice(0, remChars) : seg.en.trim();
      const startIdx = fullText.length ? fullText.length + 1 : 0;
      fullText = fullText ? `${fullText} ${chunkStr}` : chunkStr;
      const endIdx = fullText.length;
      hints.push({ startIdx, endIdx, labelVi: seg.vi, stageNum: 0 });
      wordCounter += countTypingUnits(chunkStr, activeLang);
    } else {
      const words = seg.en.replace(/\s+/g, ' ').trim().split(' ');
      let chunkWords = words;
      if (st.sprintMode.startsWith('words_')) {
        const rem = desiredWords - wordCounter;
        if (rem <= 0) break;
        chunkWords = words.slice(0, rem);
      }
      const chunkStr = chunkWords.join(' ');
      const startIdx = fullText.length ? fullText.length + 1 : 0;
      fullText = fullText ? `${fullText} ${chunkStr}` : chunkStr;
      const endIdx = fullText.length;
      hints.push({ startIdx, endIdx, labelVi: seg.vi, stageNum: 0 });
      wordCounter += chunkWords.length;
    }
  }
  st.targetText = fullText;
  st.segmentHints = hints;
}
function updateCaretPosition() {
if (!caretEl || !tapeBoxEl || charSpans.length ===0) return;
if (st.sprintMode ==='expansion' && st.cursor < st.targetText.length && st.targetText[st.cursor] ==='·') {
charSpans[st.cursor].className ='ty-char correct';
st.cursor +=1;
if (st.targetText[st.cursor] ===' ') {
charSpans[st.cursor].className ='ty-char correct';
st.cursor +=1;
}
}
const targetSpan =charSpans[Math.min(st.cursor,charSpans.length - 1)];
if (!targetSpan) return;
const x =st.cursor >=charSpans.length
? targetSpan.offsetLeft + targetSpan.offsetWidth
:targetSpan.offsetLeft;
const y =targetSpan.offsetTop;
caretEl.style.transform =`translate3d(${x}px, ${y}px, 0)`;
if (y > tapeBoxEl.scrollTop + 78) {
tapeBoxEl.scrollTop =y - 38;
} else if (st.cursor ===0) {
tapeBoxEl.scrollTop =0;
}
keycapMap.forEach((node) => node.classList.remove('next-expected'));
if (!st.finished && st.cursor < st.targetText.length) {
const nextCode =charToKeyCode(st.targetText[st.cursor]);
if (nextCode && keycapMap.has(nextCode)) {
keycapMap.get(nextCode).classList.add('next-expected');
}
}
const activeSeg =st.segmentHints.find((h) => st.cursor >=h.startIdx && st.cursor <=h.endIdx) || st.segmentHints[0];
if (expansionStepperEl) {
if (st.sprintMode !=='expansion') {
expansionStepperEl.classList.add('hidden');
} else {
expansionStepperEl.classList.remove('hidden');
const curStage =activeSeg?.stageNum || 1;
expansionStepperEl.replaceChildren(
...[
[1,'1. Từ đơn'],
[2,'2. Cụm từ (Collocation)'],
[3,'3. Cả câu hoàn chỉnh']
].map(([n,lbl]) =>
el('span',{
className:`pill-badge ${curStage === n ? 'emerald' : curStage > n ? 'teal' : ''}`,
style:`padding:4px 11px;font-size:12px;opacity:${curStage >= n ? '1' : '0.55'};`,
text:`${curStage > n ? '✓ ' : ''}${lbl}`
})
)
);
}
}
if (hintBarEl) {
if (!st.showViHints) {
hintBarEl.textContent ='💡 Đang ẩn gợi ý nghĩa Tiếng Việt để rèn tập trung tối đa';
} else {
hintBarEl.textContent =activeSeg ? `💡 ${activeSeg.labelVi}` :'';
}
}
}
function updateMascotComboMood(forceVariant =null) {
if (!mascotStageEl || !root.TeleCore?.Mascot?.mountMascot) return;
const shouldBlaze =forceVariant ? forceVariant ==='blaze' :(st.liveWpm >=50 || st.combo >=28);
if (shouldBlaze !==st.isBlazeActive || mascotStageEl.childNodes.length ===0) {
st.isBlazeActive =shouldBlaze;
const desk =typeof getDeskConfig ==='function' ? getDeskConfig() :{};
root.TeleCore.Mascot.mountMascot(mascotStageEl,{
variant:shouldBlaze ? 'blaze' :'puff',
outfit:desk?.mascotOutfit || 'none',
size:62,
eyeFollow:true,
bounceOnClick:true
});
root.TeleCore.Mascot.triggerSquishBounce(mascotStageEl.firstChild,shouldBlaze,false);
if (shouldBlaze) {
root.TeleCore?.Storage?.safeSendMessage?.({type:'SET_TOOLBAR_MASCOT',variant:'blaze' });
}
}
if (mascotCaptionEl) {
mascotCaptionEl.textContent =st.isBlazeActive
? `🔥 BLAZE MODE (${st.liveWpm} WPM)! Ngón tay bốc lửa!`
:`☁️ Puff đang cổ vũ • Đạt 50 WPM để hóa thân Blaze!`;
}
}
function computeLiveMetrics() {
const elapsedMin =st.startedAt ? Math.max(0.03,(Date.now() - st.startedAt) / 60000) :0;
st.liveWpm =elapsedMin > 0 ? Math.round((st.correctKeystrokes / 5) / elapsedMin) :0;
const acc =st.totalKeystrokes > 0
? Math.max(0,Math.round((st.correctKeystrokes / st.totalKeystrokes) * 100))
:100;
if (wpmValEl) wpmValEl.textContent =String(st.liveWpm);
if (accValEl) accValEl.textContent =`${acc}%`;
if (comboValEl) comboValEl.textContent =`${st.combo}x`;
updateMascotComboMood();
return {wpm:st.liveWpm,acc };
}
function finishSprint() {
if (st.finished) return;
st.finished =true;
clearInterval(st.timerId);
st.timerId =null;
const {wpm,acc } =computeLiveMetrics();
synth.playCompletionChime();
if (st.sprintMode ==='expansion') {
const lastSeg =st.segmentHints[st.segmentHints.length - 1];
if (lastSeg) {
const sentOnly =st.targetText.slice(lastSeg.startIdx).trim();
root.TeleCore?.VoiceStudio?.speak?.(sentOnly,{lang:getLangMeta().ttsLang || 'en-US',rate:0.96,allowHumanDictWord:false });
}
}
const xpBonus =Math.max(12,Math.min(65,Math.round(wpm * 0.55)));
root.TeleCore?.Storage?.safeSendMessage?.({
type:'RECORD_LEARNING_OUTCOME',
isCorrect:acc >=85,
skill:'reflex',
source:'typing_studio',
bonusXp:xpBonus,
typingWpm:wpm
}).then((res) => {
if (typeof onRewardEarned ==='function' && res?.profile) {
onRewardEarned(res.profile);
}
});
if (summaryOverlayEl) {
summaryOverlayEl.classList.remove('hidden');
summaryOverlayEl.replaceChildren(
el('div',{className:'tele-typing-summary-card' },[
el('span',{className:'tele-card-kicker',text:st.sprintMode ==='expansion' ? '📈 HOÀN THÀNH 3 BẬC GÕ MỞ RỘNG' :(wpm >=50 ? '🔥 BLAZE SPRINT MASTERED' :'✨ SPRINT COMPLETED') }),
el('h3',{text:`${wpm} WPM • Độ chính xác ${acc}%` }),
el('p',{className:'section-sub',text:`Combo dài nhất: ${st.maxCombo} ký tự • Đã cộng +${xpBonus + 12} XP Phản xạ!` }),
el('div',{style:'display:flex;gap:10px;justify-content:center;margin-top:8px;' },[
el('button',{
type:'button',
className:'emerald-action-btn',
text:st.sprintMode ==='expansion' ? '→ Từ tiếp theo (Enter)' :'↻ Gõ lượt mới (Enter)',
onClick:() => {
st.expansionRoundSeed +=1;
resetRound();
}
})
])
])
);
}
}
function startSprintClockIfNeeded() {
if (st.startedAt || st.finished) return;
st.startedAt =Date.now();
if (st.sprintMode.startsWith('time_')) {
const totalSec =Number(st.sprintMode.split('_')[1]) || 30;
st.timeLeftSec =totalSec;
st.timerId =setInterval(() => {
st.timeLeftSec =Math.max(0,st.timeLeftSec - 1);
if (timerValEl) timerValEl.textContent =`${st.timeLeftSec}s`;
computeLiveMetrics();
if (st.timeLeftSec <=0) {
finishSprint();
}
},1000);
} else {
st.timerId =setInterval(() => {
const sec =Math.floor((Date.now() - st.startedAt) / 1000);
if (timerValEl) timerValEl.textContent =`${sec}s`;
computeLiveMetrics();
},1000);
}
}
function renderPassageSpans() {
if (!tapeBoxEl) return;
charSpans =[];
const frag =document.createDocumentFragment();
caretEl =el('div',{className:'tele-gliding-caret' });
frag.appendChild(caretEl);
for (let i =0;i < st.targetText.length;i++) {
const ch =st.targetText[i];
const sp =document.createElement('span');
sp.className ='ty-char pending';
sp.textContent =ch;
charSpans.push(sp);
frag.appendChild(sp);
}
tapeBoxEl.replaceChildren(frag);
requestAnimationFrame(() => updateCaretPosition());
}
function resetRound() {
clearInterval(st.timerId);
st.timerId =null;
st.cursor =0;
st.typedChars =[];
st.startedAt =0;
st.finished =false;
st.totalKeystrokes =0;
st.correctKeystrokes =0;
st.combo =0;
st.maxCombo =0;
st.liveWpm =0;
st.isBlazeActive =false;
if (st.sprintMode.startsWith('time_')) {
st.timeLeftSec =Number(st.sprintMode.split('_')[1]) || 30;
if (timerValEl) timerValEl.textContent =`${st.timeLeftSec}s`;
} else if (st.sprintMode ==='expansion') {
if (timerValEl) timerValEl.textContent ='3 Bậc';
} else {
if (timerValEl) timerValEl.textContent =`${st.sprintMode.split('_')[1]} từ`;
}
if (wpmValEl) wpmValEl.textContent ='0';
if (accValEl) accValEl.textContent ='100%';
if (comboValEl) comboValEl.textContent ='0x';
if (summaryOverlayEl) summaryOverlayEl.classList.add('hidden');
buildPassagePool();
renderPassageSpans();
updateMascotComboMood('puff');
hiddenInputEl?.focus();
}
function animateKeycapPress(code,isErr =false) {
const cap =keycapMap.get(code);
if (!cap) return;
cap.classList.add('pressed');
if (isErr) cap.classList.add('err-flash');
setTimeout(() => {
cap.classList.remove('pressed','err-flash');
},95);
}
function commitTypedCharacter(ch, codeHint = '') {
  if (!ch || st.finished || st.cursor >= st.targetText.length) return;
  startSprintClockIfNeeded();
  const expected = st.targetText[st.cursor];
  const isCorrect = isTypingCharEquivalent(ch, expected);
  st.totalKeystrokes += 1;
  const span = charSpans[st.cursor];
  if (isCorrect) {
    st.correctKeystrokes += 1;
    st.combo += 1;
    if (st.combo > st.maxCombo) st.maxCombo = st.combo;
    if (span) span.className = 'ty-char correct';
    animateKeycapPress(codeHint || charToKeyCode(ch), false);
    synth.playKeystroke(ch === ' ', false);
  } else {
    st.combo = 0;
    if (span) span.className = 'ty-char wrong';
    animateKeycapPress(codeHint || charToKeyCode(ch), true);
    synth.playKeystroke(false, true);
  }
  st.cursor += 1;
  computeLiveMetrics();
  updateCaretPosition();
  if (st.cursor >= st.targetText.length) {
    finishSprint();
  }
}
function handleKeyDown(e) {
  if (!mounted || !container || container.closest('.hidden')) return;
  if (e.isComposing || e.keyCode === 229) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    if (hiddenInputEl) hiddenInputEl.value = '';
    st.expansionRoundSeed += 1;
    resetRound();
    return;
  }
  if (st.finished) {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (hiddenInputEl) hiddenInputEl.value = '';
      st.expansionRoundSeed += 1;
      resetRound();
    }
    return;
  }
  if (e.key === 'Backspace') {
    if (hiddenInputEl && hiddenInputEl.value) return;
    e.preventDefault();
    animateKeycapPress('Backspace', false);
    synth.playKeystroke(false, false);
    if (st.cursor > 0) {
      st.cursor -= 1;
      if (st.sprintMode === 'expansion' && (st.targetText[st.cursor] === '·' || st.targetText[st.cursor - 1] === '·')) {
        while (st.cursor > 0 && (st.targetText[st.cursor] === ' ' || st.targetText[st.cursor] === '·')) {
          st.cursor -= 1;
        }
      }
      const sp = charSpans[st.cursor];
      if (sp) sp.className = 'ty-char pending';
      updateCaretPosition();
    }
    return;
  }
  const activeLang = getActiveLang();
  const needsIme = activeLang === 'zh' || activeLang === 'ko' || activeLang === 'ja';
  if (needsIme && e.target === hiddenInputEl && /^[a-zA-Z]$/.test(e.key)) {
    // Allow OS IME (Pinyin / Hangul / Romaji) to compose naturally inside hiddenInputEl
    return;
  }
  if (Array.from(e.key || '').length !== 1) return;
  e.preventDefault();
  commitTypedCharacter(e.key, e.code);
}
function mount(targetNode) {
container =targetNode;
if (!container) return;
mounted =true;
keycapMap.clear();
const sources =[
['vocab','🗂 Kho Từ SM-2'],
['weak','⚠️ Từ Hay Quên'],
['video','🎬 Câu Video'],
['quotes','🌍 Danh Ngôn']
];
const modes =[
['expansion','📈 Từ → Cụm → Câu'],
['time_15','15s'],
['time_30','30s'],
['time_60','60s'],
['words_25','25 từ']
];
const switches =[
['thock','🧋 Cozy Thock'],
['typewriter','📜 Typewriter'],
['wood','🪵 Warm Wood'],
['mute','🔇 Tắt âm']
];
const sourceWrap =el('div',{className:'tele-pill-group' });
sources.forEach(([key,lbl]) => {
const b =el('button',{
type:'button',
className:`tele-filter-pill ${st.source === key ? 'active' : ''}`,
text:lbl,
onClick:() => {
st.source =key;
sourceWrap.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
b.classList.add('active');
resetRound();
}
});
sourceWrap.appendChild(b);
});
const modeWrap =el('div',{className:'tele-pill-group' });
modes.forEach(([key,lbl]) => {
const b =el('button',{
type:'button',
className:`tele-filter-pill ${st.sprintMode === key ? 'active' : ''}`,
text:lbl,
onClick:() => {
st.sprintMode =key;
modeWrap.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
b.classList.add('active');
resetRound();
}
});
modeWrap.appendChild(b);
});
const soundWrap =el('div',{className:'tele-pill-group' });
switches.forEach(([key,lbl]) => {
const b =el('button',{
type:'button',
className:`tele-filter-pill ${st.soundProfile === key ? 'active' : ''}`,
text:lbl,
onClick:() => {
st.soundProfile =key;
synth.profile =key;
soundWrap.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
b.classList.add('active');
synth.playKeystroke(false,false);
hiddenInputEl?.focus();
}
});
soundWrap.appendChild(b);
});
const hintToggleBtn =el('button',{
type:'button',
className:`outline-action-btn ${st.showViHints ? 'active' : ''}`,
style:'padding:5px 11px;font-size:12px;',
text:'🇻🇳 Gợi ý Nghĩa',
onClick:() => {
st.showViHints =!st.showViHints;
updateCaretPosition();
hiddenInputEl?.focus();
}
});
const zoneToggleBtn =el('button',{
type:'button',
className:'outline-action-btn',
style:'padding:5px 11px;font-size:12px;',
text:'🖐 Vùng Ngón Tay',
onClick:() => {
st.showFingerZones =!st.showFingerZones;
kbBoardEl.classList.toggle('zones-on',st.showFingerZones);
hiddenInputEl?.focus();
}
});
wpmValEl =el('strong',{className:'tele-ty-stat-num',text:'0' });
accValEl =el('strong',{className:'tele-ty-stat-num',text:'100%' });
timerValEl =el('strong',{className:'tele-ty-stat-num',text:'3 Bậc' });
comboValEl =el('strong',{className:'tele-ty-stat-num',text:'0x' });
mascotStageEl =el('div',{className:'tele-ty-mascot-box' });
mascotCaptionEl =el('div',{className:'tele-ty-mascot-cap',text:'☁️ Đạt 50 WPM để gọi Blaze!' });
const metricsRow =el('div',{className:'tele-ty-metrics-bar' },[
el('div',{className:'tele-ty-metric-card' },[el('span',{text:'TỐC ĐỘ (WPM)' }),wpmValEl]),
el('div',{className:'tele-ty-metric-card' },[el('span',{text:'CHÍNH XÁC' }),accValEl]),
el('div',{className:'tele-ty-metric-card' },[el('span',{text:'CHẾ ĐỘ' }),timerValEl]),
el('div',{className:'tele-ty-metric-card' },[el('span',{text:'COMBO' }),comboValEl]),
el('div',{className:'tele-ty-mascot-card' },[mascotStageEl,mascotCaptionEl])
]);
expansionStepperEl =el('div',{style:'display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;' });
hintBarEl =el('div',{className:'tele-ty-hint-bar' });
tapeBoxEl =el('div',{
className:'tele-ty-tape-stage',
tabindex:'0',
onClick:() => hiddenInputEl?.focus()
});
hiddenInputEl =el('input',{
type:'text',
className:'tele-ty-hidden-input',
autocomplete:'off',
autocorrect:'off',
autocapitalize:'off',
spellcheck:'false',
'aria-label':'Typing Studio Input'
});
let imeComposing = false;
hiddenInputEl.addEventListener('compositionstart', () => { imeComposing = true; });
hiddenInputEl.addEventListener('compositionend', (ev) => {
  imeComposing = false;
  const committed = String(ev.data || hiddenInputEl.value || '');
  hiddenInputEl.value = '';
  for (const ch of Array.from(committed)) {
    commitTypedCharacter(ch);
  }
});
hiddenInputEl.addEventListener('input', () => {
  if (imeComposing) return;
  const val = String(hiddenInputEl.value || '');
  if (!val) return;
  hiddenInputEl.value = '';
  for (const ch of Array.from(val)) {
    commitTypedCharacter(ch);
  }
});
hiddenInputEl.addEventListener('keydown', handleKeyDown);
tapeBoxEl.addEventListener('keydown', (ev) => {
  if (ev.target === tapeBoxEl) {
    hiddenInputEl?.focus();
    handleKeyDown(ev);
  }
});
summaryOverlayEl =el('div',{className:'tele-ty-summary-wrap hidden' });
const kbBoardEl =el('div',{className:`tele-mech-keyboard ${st.showFingerZones ? 'zones-on' : ''}` });
KEYBOARD_60_LAYOUT.forEach((row) => {
const rowEl =el('div',{className:'tele-kb-row' });
row.forEach((keyDef) => {
const cap =el(
'div',
{
className:`tele-keycap zone-${keyDef.zone}${keyDef.home ? ' is-home' : ''}`,
style:`flex:${keyDef.w};`
},
[
el('span',{text:keyDef.label }),
keyDef.home ? el('i',{className:'tele-home-bump' }) :null
]
);
keycapMap.set(keyDef.code,cap);
rowEl.appendChild(cap);
});
kbBoardEl.appendChild(rowEl);
});
container.replaceChildren(
el('div',{className:'tele-ty-toolbar-card' },[
el('div',{className:'tele-explore-filter-row' },[sourceWrap,modeWrap]),
el('div',{className:'tele-explore-filter-row' },[
soundWrap,
el('div',{style:'display:flex;gap:8px;flex-wrap:wrap;' },[
hintToggleBtn,
zoneToggleBtn,
el('button',{
type:'button',
className:'emerald-action-btn',
style:'padding:5px 12px;font-size:12px;',
text:'↻ Đổi từ / bài (Esc)',
onClick:() => {st.expansionRoundSeed +=1;resetRound();}
})
])
])
]),
metricsRow,
el('div',{className:'tele-ty-arena-card' },[
expansionStepperEl,
hintBarEl,
tapeBoxEl,
hiddenInputEl,
summaryOverlayEl
]),
kbBoardEl
);
resetRound();
}
function focusInput() {
setTimeout(() => hiddenInputEl?.focus(),60);
}
return {mount,resetRound,focusInput };
}
root.TeleCore.TypingStudio ={
createTypingStudioController
};
})();
