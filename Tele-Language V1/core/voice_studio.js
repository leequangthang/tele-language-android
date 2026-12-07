/*! Tele Language v5.7.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : self;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__VOICE_STUDIO_LOADED__) return;
  root.TeleCore.__VOICE_STUDIO_LOADED__ = true;

  const PREFS_STORAGE_KEY = 'teleVoiceStudioPrefsV1';
  const EDGE_TRUSTED_TOKEN = '6A5AA1D4EAFF4E9FB37E23D68491D6F4';
  const EDGE_GEC_VERSION = '1-130.0.2849.68';
  const EDGE_WS_BASE = 'wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1';
  const EDGE_WS_CIRCUIT_COOLDOWN_MS = 10 * 60 * 1000; // 10-minute Circuit-Breaker when DNR unavailable (e.g. Web/PWA 403)
  const MAX_AUDIO_LRU = 160;
  let edgeWsCircuitOpenUntilMs = 0;

  // Curated Next-Gen Neural Voices (Female & Male) across 15+ languages
  const NEURAL_VOICE_CATALOG = Object.freeze({
    'en-US': {
      code: 'en-US',
      flag: '[US]',
      nameVi: 'Tiếng Anh – Mỹ (US)',
      sampleText: 'Consistency beats intensity. Reading aloud every day builds natural fluency.',
      female: [
        { id: 'en-US-AvaMultilingualNeural', label: 'Ava Multilingual (Nữ Mỹ · Siêu tự nhiên)' },
        { id: 'en-US-AriaNeural', label: 'Aria Neural (Nữ Mỹ · Truyền cảm)' }
      ],
      male: [
        { id: 'en-US-AndrewMultilingualNeural', label: 'Andrew Multilingual (Nam Mỹ · Trầm ấm)' },
        { id: 'en-US-BrianMultilingualNeural', label: 'Brian Multilingual (Nam Mỹ · Hiện đại)' },
        { id: 'en-US-GuyNeural', label: 'Guy Neural (Nam Mỹ · Podcast)' }
      ]
    },
    'en-GB': {
      code: 'en-GB',
      flag: '[UK]',
      nameVi: 'Tiếng Anh – Anh (UK)',
      sampleText: 'Shall we grab a cup of tea and review today’s vocabulary together?',
      female: [
        { id: 'en-GB-SoniaNeural', label: 'Sonia Neural (Nữ Anh · Chuẩn BBC)' },
        { id: 'en-GB-LibbyNeural', label: 'Libby Neural (Nữ Anh · Thanh lịch)' }
      ],
      male: [
        { id: 'en-GB-RyanNeural', label: 'Ryan Neural (Nam Anh · Lịch lãm)' },
        { id: 'en-GB-ThomasNeural', label: 'Thomas Neural (Nam Anh · Học thuật)' }
      ]
    },
    'en-AU': {
      code: 'en-AU',
      flag: '[AU]',
      nameVi: 'Tiếng Anh – Úc (AU)',
      sampleText: 'Exploring the coastal horizon at sunrise is an unforgettable experience.',
      female: [
        { id: 'en-AU-NatashaNeural', label: 'Natasha Neural (Nữ Úc · Tự nhiên)' }
      ],
      male: [
        { id: 'en-AU-WilliamNeural', label: 'William Neural (Nam Úc · Ấm áp)' }
      ]
    },
    'vi-VN': {
      code: 'vi-VN',
      flag: '[VI]',
      nameVi: 'Tiếng Việt (Bản xứ)',
      sampleText: 'Chào bạn! Mỗi ngày luyện nghe và đọc to mười lăm phút sẽ giúp phản xạ ngoại ngữ tiến bộ vượt bậc.',
      female: [
        { id: 'vi-VN-HoaiMyNeural', label: 'Hoài My Neural (Nữ Việt · Truyền cảm)' }
      ],
      male: [
        { id: 'vi-VN-NamMinhNeural', label: 'Nam Minh Neural (Nam Việt · Trầm ấm)' }
      ]
    },
    'ja-JP': {
      code: 'ja-JP',
      flag: '[JP]',
      nameVi: 'Tiếng Nhật (日本語)',
      sampleText: '毎日少しずつ練習すれば、自然に話せるようになります。',
      female: [
        { id: 'ja-JP-NanamiNeural', label: 'Nanami Neural (Nữ Nhật · Tự nhiên)' }
      ],
      male: [
        { id: 'ja-JP-KeitaNeural', label: 'Keita Neural (Nam Nhật · Rõ nét)' }
      ]
    },
    'ko-KR': {
      code: 'ko-KR',
      flag: '[KR]',
      nameVi: 'Tiếng Hàn (한국어)',
      sampleText: '매일 조금씩 꾸준히 연습하면 자연스럽게 말할 수 있습니다.',
      female: [
        { id: 'ko-KR-SunHiNeural', label: 'SunHi Neural (Nữ Hàn · Tự nhiên)' }
      ],
      male: [
        { id: 'ko-KR-InJoonNeural', label: 'InJoon Neural (Nam Hàn · Trầm ấm)' }
      ]
    },
    'zh-CN': {
      code: 'zh-CN',
      flag: '[ZH]',
      nameVi: 'Tiếng Trung (普通话)',
      sampleText: '每天坚持朗读十五分钟，你的语感会越来越自然。',
      female: [
        { id: 'zh-CN-XiaoxiaoNeural', label: 'Xiaoxiao Neural (Nữ Trung · Siêu thực)' }
      ],
      male: [
        { id: 'zh-CN-YunxiNeural', label: 'Yunxi Neural (Nam Trung · Kể chuyện)' }
      ]
    },
    'fr-FR': {
      code: 'fr-FR',
      flag: '[FR]',
      nameVi: 'Tiếng Pháp (Français)',
      sampleText: 'La régularité quotidienne est le secret pour maîtriser une nouvelle langue.',
      female: [
        { id: 'fr-FR-VivienneMultilingualNeural', label: 'Vivienne Multilingual (Nữ Pháp)' },
        { id: 'fr-FR-DeniseNeural', label: 'Denise Neural (Nữ Pháp · Chuẩn Paris)' }
      ],
      male: [
        { id: 'fr-FR-RemyMultilingualNeural', label: 'Rémy Multilingual (Nam Pháp)' },
        { id: 'fr-FR-HenriNeural', label: 'Henri Neural (Nam Pháp · Trầm ấm)' }
      ]
    },
    'de-DE': {
      code: 'de-DE',
      flag: '[DE]',
      nameVi: 'Tiếng Đức (Deutsch)',
      sampleText: 'Mit täglicher Übung wird jede neue Sprache Schritt für Schritt vertrauter.',
      female: [
        { id: 'de-DE-SeraphinaMultilingualNeural', label: 'Seraphina Multilingual (Nữ Đức)' },
        { id: 'de-DE-KatjaNeural', label: 'Katja Neural (Nữ Đức · Rõ nét)' }
      ],
      male: [
        { id: 'de-DE-FlorianMultilingualNeural', label: 'Florian Multilingual (Nam Đức)' },
        { id: 'de-DE-ConradNeural', label: 'Conrad Neural (Nam Đức · Trầm ấm)' }
      ]
    },
    'es-ES': {
      code: 'es-ES',
      flag: '[ES]',
      nameVi: 'Tiếng Tây Ban Nha (Español)',
      sampleText: 'Practicar en voz alta todos los días mejora tu pronunciación con rapidez.',
      female: [
        { id: 'es-ES-ElviraNeural', label: 'Elvira Neural (Nữ Tây Ban Nha)' }
      ],
      male: [
        { id: 'es-ES-AlvaroNeural', label: 'Álvaro Neural (Nam Tây Ban Nha)' }
      ]
    },
    'ru-RU': {
      code: 'ru-RU',
      flag: '[RU]',
      nameVi: 'Tiếng Nga (Русский)',
      sampleText: 'Ежедневная практика чтения вслух помогает говорить свободно и уверенно.',
      female: [
        { id: 'ru-RU-SvetlanaNeural', label: 'Svetlana Neural (Nữ Nga)' }
      ],
      male: [
        { id: 'ru-RU-DmitryNeural', label: 'Dmitry Neural (Nam Nga)' }
      ]
    },
    'th-TH': {
      code: 'th-TH',
      flag: '[TH]',
      nameVi: 'Tiếng Thái (ไทย)',
      sampleText: 'การฝึกฟังและพูดทุกวันช่วยให้เก่งภาษาได้อย่างเป็นธรรมชาติ',
      female: [
        { id: 'th-TH-PremwadeeNeural', label: 'Premwadee Neural (Nữ Thái)' }
      ],
      male: [
        { id: 'th-TH-NiwatNeural', label: 'Niwat Neural (Nam Thái)' }
      ]
    },
    'id-ID': {
      code: 'id-ID',
      flag: '[ID]',
      nameVi: 'Tiếng Indonesia',
      sampleText: 'Latihan membaca dengan suara lantang setiap hari membangun kelancaran berbicara.',
      female: [
        { id: 'id-ID-GadisNeural', label: 'Gadis Neural (Nữ Indonesia)' }
      ],
      male: [
        { id: 'id-ID-ArdiNeural', label: 'Ardi Neural (Nam Indonesia)' }
      ]
    },
    'it-IT': {
      code: 'it-IT',
      flag: '[IT]',
      nameVi: 'Tiếng Ý (Italiano)',
      sampleText: 'Ascoltare e ripetere ad alta voce rende la pronuncia molto più naturale.',
      female: [
        { id: 'it-IT-ElsaNeural', label: 'Elsa Neural (Nữ Ý)' }
      ],
      male: [
        { id: 'it-IT-DiegoNeural', label: 'Diego Neural (Nam Ý)' }
      ]
    },
    'pt-BR': {
      code: 'pt-BR',
      flag: '[PT]',
      nameVi: 'Tiếng Bồ Đào Nha (Português)',
      sampleText: 'A prática constante transforma o aprendizado de idiomas em um hábito prazeroso.',
      female: [
        { id: 'pt-BR-FranciscaNeural', label: 'Francisca Neural (Nữ Bồ Đào Nha)' }
      ],
      male: [
        { id: 'pt-BR-AntonioNeural', label: 'Antônio Neural (Nam Bồ Đào Nha)' }
      ]
    }
  });

  const SPEAKING_STYLES = Object.freeze({
    clear: {
      id: 'clear',
      labelVi: '📖 Đọc bài học / Tin tức rõ nét',
      rateDeltaPct: 0,
      pitchDeltaHz: 0,
      sentenceBreakMs: 250,
      paragraphBreakMs: 550
    },
    podcast: {
      id: 'podcast',
      labelVi: '🎙️ Kể chuyện / Podcast ấm áp',
      rateDeltaPct: -4,
      pitchDeltaHz: -2,
      sentenceBreakMs: 320,
      paragraphBreakMs: 650
    },
    shadowing: {
      id: 'shadowing',
      labelVi: '🐢 Luyện nghe chậm & Shadowing',
      rateDeltaPct: -18,
      pitchDeltaHz: 0,
      sentenceBreakMs: 420,
      paragraphBreakMs: 750
    }
  });

  const SHORT_LANG_TO_LOCALE = {
    en: 'en-US',
    'en-us': 'en-US',
    'en-gb': 'en-GB',
    'en-au': 'en-AU',
    uk: 'en-GB',
    us: 'en-US',
    au: 'en-AU',
    vi: 'vi-VN',
    'vi-vn': 'vi-VN',
    ja: 'ja-JP',
    'ja-jp': 'ja-JP',
    ko: 'ko-KR',
    'ko-kr': 'ko-KR',
    zh: 'zh-CN',
    'zh-cn': 'zh-CN',
    'zh-tw': 'zh-CN',
    fr: 'fr-FR',
    'fr-fr': 'fr-FR',
    de: 'de-DE',
    'de-de': 'de-DE',
    es: 'es-ES',
    'es-es': 'es-ES',
    ru: 'ru-RU',
    'ru-ru': 'ru-RU',
    th: 'th-TH',
    'th-th': 'th-TH',
    id: 'id-ID',
    'id-id': 'id-ID',
    it: 'it-IT',
    'it-it': 'it-IT',
    pt: 'pt-BR',
    'pt-br': 'pt-BR',
    'pt-pt': 'pt-BR'
  };

  let currentPrefs = {
    gender: 'female',
    accent: 'en-US',
    rate: 1.0,
    pitch: 1.0,
    style: 'clear',
    preferHumanDictWord: true,
    selectedVoicesByLang: {},
    updatedAt: 0
  };

  const audioBufferLru = new Map();
  const dictUrlCache = new Map();
  const prefsListeners = new Set();
  let activeHtmlAudio = null;
  let activePlayToken = 0;
  let sharedAudioCtx = null;
  let audioUnlocked = false;
  let activeHeaderPopover = null;

  function lruGetBuffer(key) {
    if (!audioBufferLru.has(key)) return null;
    const val = audioBufferLru.get(key);
    audioBufferLru.delete(key);
    audioBufferLru.set(key, val);
    return val;
  }

  function lruSetBuffer(key, arrayBuf) {
    if (!key || !arrayBuf || !(arrayBuf.byteLength > 100)) return;
    if (audioBufferLru.has(key)) audioBufferLru.delete(key);
    audioBufferLru.set(key, arrayBuf);
    while (audioBufferLru.size > MAX_AUDIO_LRU) {
      const oldest = audioBufferLru.keys().next().value;
      if (oldest === undefined) break;
      audioBufferLru.delete(oldest);
    }
  }

  function bytesToBase64(u8) {
    const arr = u8 instanceof Uint8Array ? u8 : new Uint8Array(u8);
    let binary = '';
    const chunk = 0x8000;
    for (let i = 0; i < arr.length; i += chunk) {
      binary += String.fromCharCode.apply(null, arr.subarray(i, i + chunk));
    }
    return btoa(binary);
  }

  function base64ToArrayBuffer(b64) {
    const clean = String(b64 || '').replace(/\s+/g, '');
    const bin = atob(clean);
    const len = bin.length;
    const u8 = new Uint8Array(len);
    for (let i = 0; i < len; i++) u8[i] = bin.charCodeAt(i);
    return u8.buffer;
  }

  function escapeXml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function randomHexId(len = 32) {
    const bytes = new Uint8Array(Math.ceil(len / 2));
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
    }
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('').slice(0, len);
  }

  async function generateSecMsGec() {
    const winEpochSec = Math.floor(Date.now() / 1000) + 11644473600;
    const rounded = winEpochSec - (winEpochSec % 300);
    const rawStr = `${rounded}0000000${EDGE_TRUSTED_TOKEN}`;
    const data = new TextEncoder().encode(rawStr);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase();
  }

  /**
   * Accurate 15-language text detector so Vietnamese is NEVER spoken by an English voice
   */
  function detectTextLanguage(rawText, explicitLangHint = '') {
    const text = String(rawText || '').trim();
    const normHint = SHORT_LANG_TO_LOCALE[String(explicitLangHint || '').trim().toLowerCase()] || '';

    if (text) {
      // 1. Distinct scripts always take precedence over generic defaults
      if (/[\u3040-\u30ff]/.test(text)) return 'ja-JP';
      if (/[\uac00-\ud7af\u1100-\u11ff]/.test(text)) return 'ko-KR';
      if (/[\u0e00-\u0e7f]/.test(text)) return 'th-TH';
      if (/[\u4e00-\u9fff]/.test(text)) return 'zh-CN';
      if (/[\u0400-\u04ff]/.test(text)) return 'ru-RU';

      // 2. Vietnamese specific diacritics & horn/breve vowels
      if (/[ăâđêôơưáàảãạấầẩẫậắằẳẵặéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i.test(text)) {
        // Distinguish Vietnamese from French/Spanish/Portuguese if no uniquely Vietnamese letters appear
        if (/[ăâđơưảãạấầẩẫậắằẳẵặẻẽẹếềểễệỉĩịỏõọốồổỗộớờởỡợủũụứừửữựỷỹỵ]/i.test(text)) {
          return 'vi-VN';
        }
        if (/\b(của|những|không|được|trong|người|chúng|mình|bạn|việc|như|này|khi|với|cho|một)\b/i.test(text)) {
          return 'vi-VN';
        }
      }

      if (normHint && normHint !== 'auto') {
        if (normHint.startsWith('en') && currentPrefs.accent?.startsWith('en-') && explicitLangHint === 'en') {
          return currentPrefs.accent;
        }
        return normHint;
      }

      // 3. European & Indonesian lexical / diacritic cues when auto-detecting
      if (/[ßäöüÄÖÜ]/.test(text) || /\b(und|nicht|ist|ich|sie|wir|mit|auf|für|eine|einer)\b/i.test(text)) {
        if (/\b(und|nicht|ich|wir|mit|für|eine)\b/i.test(text) || /ß/.test(text)) return 'de-DE';
      }
      if (/[¿¡ñÑ]/.test(text) || /\b(el|la|los|las|que|para|con|una|está|pero|como|más)\b/i.test(text)) {
        if (/[¿¡ñÑ]/.test(text) || /\b(para|está|pero|también|porque)\b/i.test(text)) return 'es-ES';
      }
      if (/[ãõçÃÕÇ]/.test(text) && /\b(não|você|para|com|uma|está|muito|mais|são|então)\b/i.test(text)) {
        return 'pt-BR';
      }
      if (/[œæç]/i.test(text) || /\b(les|des|est|une|dans|pour|pas|que|plus|avec|sur|nous|vous)\b/i.test(text)) {
        if (/\b(les|des|une|dans|pour|avec|nous|vous|c'est|qu'il)\b/i.test(text)) return 'fr-FR';
      }
      if (/\b(che|non|per|una|sono|della|questo|anche|più|degli|nella)\b/i.test(text)) {
        return 'it-IT';
      }
      if (/\b(yang|dan|tidak|untuk|dengan|dalam|adalah|dari|pada|saya|anda)\b/i.test(text)) {
        return 'id-ID';
      }
    }

    if (normHint && NEURAL_VOICE_CATALOG[normHint]) return normHint;
    if (currentPrefs.accent && currentPrefs.accent.startsWith('en-')) return currentPrefs.accent;
    return 'en-US';
  }

  function resolveVoiceForLocale(locale, gender = 'female', explicitVoiceId = '') {
    if (explicitVoiceId && /^[a-z]{2,3}-[A-Z]{2}-.+Neural$/i.test(explicitVoiceId)) {
      return explicitVoiceId;
    }
    const langEntry = NEURAL_VOICE_CATALOG[locale] || NEURAL_VOICE_CATALOG['en-US'];
    const customSaved = currentPrefs.selectedVoicesByLang?.[langEntry.code];
    if (customSaved) {
      const allVoices = [...(langEntry.female || []), ...(langEntry.male || [])];
      const matchSaved = allVoices.find((v) => v.id === customSaved);
      if (matchSaved && (gender === 'dialogue' || (gender === 'male' ? langEntry.male.some((m) => m.id === customSaved) : langEntry.female.some((f) => f.id === customSaved)))) {
        return customSaved;
      }
    }
    const effectiveGender = gender === 'male' ? 'male' : 'female';
    const list = langEntry[effectiveGender] || langEntry.female || langEntry.male || [];
    return list[0]?.id || 'en-US-AvaMultilingualNeural';
  }

  /**
   * Builds expressive SSML with natural breath pauses between sentences and paragraphs
   */
  function buildNaturalSsml({ text, voiceName, rate = 1.0, pitch = 1.0, style = 'clear', insertBreaks = true }) {
    const styleSpec = SPEAKING_STYLES[style] || SPEAKING_STYLES.clear;
    const clampedRate = Math.max(0.55, Math.min(1.9, Number(rate) || 1.0));
    const ratePct = Math.round((clampedRate - 1.0) * 100) + styleSpec.rateDeltaPct;
    const clampedPitch = Math.max(0.8, Math.min(1.25, Number(pitch) || 1.0));
    const pitchHz = Math.round((clampedPitch - 1.0) * 50) + styleSpec.pitchDeltaHz;

    const rateStr = `${ratePct >= 0 ? '+' : ''}${ratePct}%`;
    const pitchStr = `${pitchHz >= 0 ? '+' : ''}${pitchHz}Hz`;
    const xmlLang = (voiceName.match(/^([a-z]{2,3}-[A-Z]{2})/i)?.[1]) || 'en-US';

    const cleanRaw = String(text || '').replace(/\u0000/g, '').trim();
    let innerBody = '';

    if (!insertBreaks || cleanRaw.length < 95) {
      innerBody = escapeXml(cleanRaw);
    } else {
      const paragraphs = cleanRaw.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
      const renderedParas = paragraphs.map((para) => {
        const sents = para
          .replace(/([.!?…।।。！？]+)\s+/g, '$1\u0001')
          .split('\u0001')
          .map((s) => s.trim())
          .filter(Boolean);
        return sents.map((s) => escapeXml(s)).join(` <break time="${styleSpec.sentenceBreakMs}ms"/> `);
      });
      innerBody = renderedParas.join(` <break time="${styleSpec.paragraphBreakMs}ms"/> `);
    }

    return `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='${xmlLang}'><voice name='${voiceName}'><prosody pitch='${pitchStr}' rate='${rateStr}' volume='+0%'>${innerBody}</prosody></voice></speak>`;
  }

  /**
   * Direct Edge Read-Aloud Neural WebSocket Synthesizer (`audio-24khz-48kbitrate-mono-mp3`)
   * Works seamlessly in both Service Worker (`background.js`) and Window / iOS PWA contexts!
   */
  async function synthesizeEdgeNeuralDirect({
    text,
    voiceName = 'en-US-AvaMultilingualNeural',
    rate = 1.0,
    pitch = 1.0,
    style = 'clear',
    insertBreaks = true,
    timeoutMs = 16000
  }) {
    const clean = String(text || '').trim();
    if (!clean) throw new Error('Empty text');
    if (typeof WebSocket === 'undefined') throw new Error('WebSocket unavailable');
    if (Date.now() < edgeWsCircuitOpenUntilMs) {
      throw new Error('Edge Neural WebSocket circuit-breaker active (10m cooldown)');
    }

    const connId = randomHexId(32);
    const reqId = randomHexId(32);
    const secMsGec = await generateSecMsGec();
    const wsUrl = `${EDGE_WS_BASE}?TrustedClientToken=${EDGE_TRUSTED_TOKEN}&ConnectionId=${connId}&Sec-MS-GEC=${secMsGec}&Sec-MS-GEC-Version=${EDGE_GEC_VERSION}`;
    const ssml = buildNaturalSsml({ text: clean, voiceName, rate, pitch, style, insertBreaks });

    return new Promise((resolve, reject) => {
      let settled = false;
      const chunks = [];
      let totalLen = 0;
      let ws = null;

      const finishErr = (err) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        try { ws?.close(); } catch {}
        reject(err instanceof Error ? err : new Error(String(err || 'Neural WS failed')));
      };

      const finishOk = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        try { ws?.close(); } catch {}
        if (totalLen === 0) {
          reject(new Error('No audio bytes returned'));
          return;
        }
        edgeWsCircuitOpenUntilMs = 0;
        const merged = new Uint8Array(totalLen);
        let offset = 0;
        for (const c of chunks) {
          merged.set(c, offset);
          offset += c.byteLength;
        }
        resolve(merged.buffer);
      };

      const timer = setTimeout(() => finishErr(new Error('Neural TTS timeout')), timeoutMs);

      try {
        ws = new WebSocket(wsUrl);
        ws.binaryType = 'arraybuffer';
      } catch (e) {
        finishErr(e);
        return;
      }

      ws.onopen = () => {
        try {
          const ts = new Date().toString();
          const configMsg =
            `X-Timestamp:${ts}\r\n` +
            `Content-Type:application/json; charset=utf-8\r\n` +
            `Path:speech.config\r\n\r\n` +
            `{"context":{"synthesis":{"audio":{"metadataoptions":{"sentenceBoundaryEnabled":"false","wordBoundaryEnabled":"false"},"outputFormat":"audio-24khz-48kbitrate-mono-mp3"}}}}`;
          ws.send(configMsg);

          const ssmlMsg =
            `X-RequestId:${reqId}\r\n` +
            `Content-Type:application/ssml+xml\r\n` +
            `X-Timestamp:${ts}Z\r\n` +
            `Path:ssml\r\n\r\n` +
            ssml;
          ws.send(ssmlMsg);
        } catch (err) {
          finishErr(err);
        }
      };

      ws.onmessage = (event) => {
        if (settled) return;
        if (typeof event.data === 'string') {
          if (event.data.includes('Path:turn.end')) {
            finishOk();
          }
          return;
        }
        if (event.data instanceof ArrayBuffer) {
          const buf = event.data;
          if (buf.byteLength < 2) return;
          const headerLen = new DataView(buf).getUint16(0, false);
          if (buf.byteLength <= 2 + headerLen) return;
          const headerTxt = new TextDecoder().decode(new Uint8Array(buf, 2, headerLen));
          if (headerTxt.includes('Path:audio')) {
            const audioSlice = new Uint8Array(buf, 2 + headerLen);
            if (audioSlice.byteLength > 0) {
              chunks.push(audioSlice);
              totalLen += audioSlice.byteLength;
            }
          }
        }
      };

      ws.onerror = () => {
        if (totalLen === 0 && (typeof navigator === 'undefined' || navigator.onLine !== false)) {
          edgeWsCircuitOpenUntilMs = Date.now() + EDGE_WS_CIRCUIT_COOLDOWN_MS;
        }
        finishErr(new Error('Neural WebSocket handshake rejected (circuit-breaker armed for 10m)'));
      };
      ws.onclose = (ev) => {
        if (!settled) {
          if (totalLen > 0) {
            finishOk();
          } else {
            if ((typeof navigator === 'undefined' || navigator.onLine !== false) && (!ev || ev.code !== 1000)) {
              edgeWsCircuitOpenUntilMs = Date.now() + EDGE_WS_CIRCUIT_COOLDOWN_MS;
            }
            finishErr(new Error('Neural WebSocket closed prematurely'));
          }
        }
      };
    });
  }

  /**
   * Fetches human dictionary pronunciation MP3 (Oxford / Lexico via Free Dictionary API) for single English words
   */
  async function fetchHumanWordMp3Buffer(rawWord, accent = 'en-US') {
    const cleanWord = String(rawWord || '').trim().toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '');
    if (!cleanWord || cleanWord.includes(' ') || cleanWord.length > 28 || !/^[a-z'-]+$/.test(cleanWord)) {
      return null;
    }
    const wantUk = accent === 'en-GB';
    const cacheKey = `dict_mp3::${wantUk ? 'uk' : 'us'}::${cleanWord}`;
    const cachedBuf = lruGetBuffer(cacheKey);
    if (cachedBuf) return cachedBuf;

    try {
      // Delegate via background.js if in content script to avoid page CORS
      if (typeof chrome !== 'undefined' && chrome.runtime?.sendMessage && typeof window !== 'undefined' && window.location?.protocol !== 'chrome-extension:') {
        const res = await new Promise((resolve) => {
          try {
            chrome.runtime.sendMessage({ type: 'FETCH_HUMAN_WORD_AUDIO', word: cleanWord, accent }, (r) => {
              if (chrome.runtime.lastError) resolve(null);
              else resolve(r);
            });
          } catch {
            resolve(null);
          }
        });
        if (res?.ok && res.audioBase64) {
          const buf = base64ToArrayBuffer(res.audioBase64);
          lruSetBuffer(cacheKey, buf);
          return buf;
        }
        return null;
      }

      let audioUrl = dictUrlCache.get(`${wantUk ? 'uk' : 'us'}::${cleanWord}`) || '';
      if (!audioUrl) {
        const apiRes = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(cleanWord)}`);
        if (!apiRes.ok) return null;
        const json = await apiRes.json();
        const phonetics = [];
        if (Array.isArray(json)) {
          for (const entry of json) {
            if (Array.isArray(entry?.phonetics)) phonetics.push(...entry.phonetics);
          }
        }
        const urls = phonetics.map((p) => String(p?.audio || '').trim()).filter((u) => u.startsWith('https://'));
        if (!urls.length) return null;
        const preferred = urls.find((u) => wantUk ? /-uk\.mp3|_gb_/i.test(u) : /-us\.mp3|_us_/i.test(u)) || urls[0];
        audioUrl = preferred;
        dictUrlCache.set(`${wantUk ? 'uk' : 'us'}::${cleanWord}`, audioUrl);
      }
      if (!audioUrl) return null;
      const mp3Res = await fetch(audioUrl);
      if (!mp3Res.ok) return null;
      const buf = await mp3Res.arrayBuffer();
      if (buf.byteLength > 400) {
        lruSetBuffer(cacheKey, buf);
        return buf;
      }
    } catch {}
    return null;
  }

  /**
   * Synthesizes neural MP3 ArrayBuffer with LRU cache + background.js bridge + direct WS fallback
   */

  async function fetchCloudFallbackMp3Buffer(cleanText, effectiveLocale) {
    const cacheKey = `cloud_fb_mp3::${effectiveLocale}::${cleanText}`;
    const cached = lruGetBuffer(cacheKey);
    if (cached) return cached;

    // 1. Via background.js service worker (works across content scripts, popup, sidepanel, dashboard)
    if (typeof chrome !== 'undefined' && chrome.runtime?.sendMessage) {
      const bgRes = await new Promise((resolve) => {
        try {
          chrome.runtime.sendMessage(
            { type: 'FALLBACK_CLOUD_TTS_AUDIO', text: cleanText, locale: effectiveLocale },
            (r) => {
              if (chrome.runtime.lastError) resolve(null);
              else resolve(r);
            }
          );
        } catch {
          resolve(null);
        }
      });
      if (bgRes?.ok && bgRes.audioBase64) {
        const buf = base64ToArrayBuffer(bgRes.audioBase64);
        if (buf.byteLength > 200) {
          lruSetBuffer(cacheKey, buf);
          return buf;
        }
      }
    }

    // 2. Direct fetch fallback when in extension worker / permissive origin
    try {
      const tlMap = { 'en-US': 'en', 'en-GB': 'en-GB', 'en-AU': 'en-AU', 'zh-CN': 'zh-CN', 'ko-KR': 'ko', 'de-DE': 'de', 'ja-JP': 'ja', 'vi-VN': 'vi' };
      const tl = tlMap[effectiveLocale] || effectiveLocale.split('-')[0] || 'en';
      if (cleanText.length <= 180) {
        const resp = await fetch(`https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(tl)}&q=${encodeURIComponent(cleanText)}`);
        if (resp.ok) {
          const buf = await resp.arrayBuffer();
          if (buf.byteLength > 200) {
            lruSetBuffer(cacheKey, buf);
            return buf;
          }
        }
      }
    } catch {}
    return null;
  }

  async function synthesizeToArrayBuffer({
    text,
    lang = '',
    voiceName = '',
    gender = '',
    rate = null,
    pitch = null,
    style = '',
    insertBreaks = true,
    allowHumanDictWord = false
  }) {
    const cleanText = String(text || '').replace(/\s+/g, (m) => (m.includes('\n') ? '\n\n' : ' ')).trim();
    if (!cleanText) throw new Error('Empty text');

    const effectiveGender = gender || (currentPrefs.gender === 'male' ? 'male' : 'female');
    const effectiveLocale = detectTextLanguage(cleanText, lang);
    const effectiveVoice = resolveVoiceForLocale(effectiveLocale, effectiveGender, voiceName);
    const effectiveRate = rate !== null && rate !== undefined ? Number(rate) : Number(currentPrefs.rate || 1.0);
    const effectivePitch = pitch !== null && pitch !== undefined ? Number(pitch) : Number(currentPrefs.pitch || 1.0);
    const effectiveStyle = style || currentPrefs.style || 'clear';

    // Optional real Oxford/Cambridge human recording for single English words at normal speed when Female/default
    const isSingleEnWord =
      allowHumanDictWord &&
      currentPrefs.preferHumanDictWord !== false &&
      effectiveLocale.startsWith('en-') &&
      effectiveGender !== 'male' &&
      Math.abs(effectiveRate - 1.0) <= 0.12 &&
      !/\s/.test(cleanText) &&
      /^[A-Za-z'-]{2,24}$/.test(cleanText);

    if (isSingleEnWord) {
      const humanBuf = await fetchHumanWordMp3Buffer(cleanText, effectiveLocale);
      if (humanBuf && humanBuf.byteLength > 400) {
        return { buffer: humanBuf, voiceName: 'human-dictionary', locale: effectiveLocale };
      }
    }

    const cacheKey = `neural::${effectiveVoice}::${effectiveRate.toFixed(2)}::${effectivePitch.toFixed(2)}::${effectiveStyle}::${cleanText}`;
    const cached = lruGetBuffer(cacheKey);
    if (cached) {
      return { buffer: cached, voiceName: effectiveVoice, locale: effectiveLocale, fromCache: true };
    }

    // 1. Try via background.js service worker first (bypasses any host-page CSP/CORS in content scripts)
    if (typeof chrome !== 'undefined' && chrome.runtime?.sendMessage && typeof document !== 'undefined') {
      const bgReply = await new Promise((resolve) => {
        try {
          chrome.runtime.sendMessage(
            {
              type: 'NEURAL_TTS_SYNTHESIZE',
              text: cleanText,
              voiceName: effectiveVoice,
              rate: effectiveRate,
              pitch: effectivePitch,
              style: effectiveStyle,
              insertBreaks
            },
            (res) => {
              if (chrome.runtime.lastError) resolve(null);
              else resolve(res);
            }
          );
        } catch {
          resolve(null);
        }
      });
      if (bgReply?.ok && bgReply.audioBase64) {
        const buf = base64ToArrayBuffer(bgReply.audioBase64);
        lruSetBuffer(cacheKey, buf);
        return { buffer: buf, voiceName: effectiveVoice, locale: effectiveLocale };
      }
    }

    // 2. Direct Edge Neural WebSocket synthesis (guarded by 10-minute Circuit-Breaker to prevent Console 403 spam)
    if (Date.now() >= edgeWsCircuitOpenUntilMs) {
      try {
        const directBuf = await synthesizeEdgeNeuralDirect({
          text: cleanText,
          voiceName: effectiveVoice,
          rate: effectiveRate,
          pitch: effectivePitch,
          style: effectiveStyle,
          insertBreaks
        });
        lruSetBuffer(cacheKey, directBuf);
        return { buffer: directBuf, voiceName: effectiveVoice, locale: effectiveLocale };
      } catch {}
    }

    // 3. High-clarity Cloud TTS MP3 stream matching exact language code (en-US, zh-CN, ko-KR, de-DE, ja-JP, vi-VN)
    const fbBuf = await fetchCloudFallbackMp3Buffer(cleanText, effectiveLocale);
    if (fbBuf && fbBuf.byteLength > 200) {
      return { buffer: fbBuf, voiceName: 'cloud-fallback', locale: effectiveLocale };
    }
    throw new Error('All cloud TTS streams unavailable; falling back to OS SpeechSynthesis');
  }

  /**
   * Unlocks AudioContext & HTMLAudioElement on iPhone / iPad Safari inside user gesture
   */
  function ensureAudioUnlockedOnGesture() {
    if (audioUnlocked || typeof window === 'undefined' || typeof document === 'undefined' || !document.addEventListener) return;
    const unlock = () => {
      if (audioUnlocked) return;
      audioUnlocked = true;
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) {
          sharedAudioCtx = sharedAudioCtx || new Ctx();
          if (sharedAudioCtx.state === 'suspended') {
            sharedAudioCtx.resume().catch(() => {});
          }
          const osc = sharedAudioCtx.createBuffer(1, 1, 22050);
          const src = sharedAudioCtx.createBufferSource();
          src.buffer = osc;
          src.connect(sharedAudioCtx.destination);
          src.start(0);
        }
      } catch {}
      document.removeEventListener('click', unlock, true);
      document.removeEventListener('touchend', unlock, true);
      document.removeEventListener('keydown', unlock, true);
    };
    document.addEventListener('click', unlock, { capture: true, passive: true });
    document.addEventListener('touchend', unlock, { capture: true, passive: true });
    document.addEventListener('keydown', unlock, { capture: true, passive: true });
  }

  /**
   * Smart Premium OS Fallback (ONLY invoked if offline or strict firewall blocks Neural WebSocket)
   */
  function speakFallbackSmartOs(text, locale = 'en-US', gender = 'female', rate = 0.96, pitch = 1.0) {
    return new Promise((resolve) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) {
        resolve(false);
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const voices = window.speechSynthesis.getVoices?.() || [];
        const langPrefix = locale.slice(0, 2).toLowerCase();
        const langMatches = voices.filter((v) => String(v.lang || '').toLowerCase().startsWith(langPrefix));
        const exactLocaleMatches = langMatches.filter((v) => String(v.lang || '').toLowerCase().replace('_', '-') === locale.toLowerCase());
        const pool = exactLocaleMatches.length > 0 ? exactLocaleMatches : langMatches;

        const scoreVoice = (v) => {
          const n = String(v.name || '');
          let score = 0;
          if (/Online\s*\(Natural\)|Neural/i.test(n)) score += 100;
          if (/Premium|Enhanced|Siri/i.test(n)) score += 80;
          if (/Google/i.test(n)) score += 45;
          if (gender === 'male') {
            if (/Andrew|Brian|Guy|Ryan|Thomas|William|NamMinh|Alex|Daniel|Oliver|Fred|Keita|InJoon|Yunxi|Henri|Conrad|Alvaro|Dmitry/i.test(n)) score += 35;
          } else {
            if (/Ava|Aria|Sonia|Libby|Natasha|HoaiMy|Linh|Samantha|Karen|Moira|Tessa|Nanami|Kyoko|SunHi|Yuna|Xiaoxiao|Tingting|Denise|Katja|Elvira/i.test(n)) score += 35;
          }
          return score;
        };

        pool.sort((a, b) => scoreVoice(b) - scoreVoice(a));
        const utter = new SpeechSynthesisUtterance(String(text));
        utter.lang = locale;
        if (pool[0]) utter.voice = pool[0];
        utter.rate = Math.max(0.65, Math.min(1.6, Number(rate) || 0.96));
        utter.pitch = Math.max(0.85, Math.min(1.18, Number(pitch) || 1.0));
        utter.onend = () => resolve(true);
        utter.onerror = () => resolve(false);
        window.speechSynthesis.speak(utter);
      } catch {
        resolve(false);
      }
    });
  }

  function stopSpeaking() {
    activePlayToken += 1;
    if (activeHtmlAudio) {
      try {
        activeHtmlAudio.pause();
        if (activeHtmlAudio.__blobUrl) URL.revokeObjectURL(activeHtmlAudio.__blobUrl);
        activeHtmlAudio.src = '';
      } catch {}
      activeHtmlAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
  }

  function playArrayBufferAudio(arrayBuf, playbackRate = 1.0, token = activePlayToken) {
    return new Promise((resolve, reject) => {
      if (token !== activePlayToken) {
        resolve(false);
        return;
      }
      const blob = new Blob([arrayBuf], { type: 'audio/mpeg' });
      const blobUrl = URL.createObjectURL(blob);
      const audio = new Audio(blobUrl);
      audio.__blobUrl = blobUrl;
      audio.preload = 'auto';
      audio.playbackRate = Math.max(0.5, Math.min(2.0, Number(playbackRate) || 1.0));
      activeHtmlAudio = audio;

      const cleanup = () => {
        if (activeHtmlAudio === audio) activeHtmlAudio = null;
        try { URL.revokeObjectURL(blobUrl); } catch {}
      };

      audio.onended = () => {
        cleanup();
        resolve(true);
      };
      audio.onerror = (e) => {
        cleanup();
        reject(e || new Error('Audio playback failed'));
      };

      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch((err) => {
          cleanup();
          reject(err);
        });
      }
    });
  }

  /**
   * Universal Human-Like Speak API used across the entire extension
   * Compatible with both `speak(text, { lang, rate, gender, voiceName })` and legacy `(text, rate, lang)` signatures!
   */
  async function speak(text, rateOrOpts = null, maybeLang = '') {
    const clean = String(text || '').trim();
    if (!clean) return false;

    let opts = {};
    if (rateOrOpts && typeof rateOrOpts === 'object') {
      opts = { ...rateOrOpts };
    } else {
      if (typeof rateOrOpts === 'number') opts.rate = rateOrOpts;
      else if (typeof rateOrOpts === 'string') opts.lang = rateOrOpts;
      if (maybeLang) opts.lang = maybeLang;
    }

    stopSpeaking();
    const myToken = activePlayToken;

    const effectiveGender = opts.gender || (currentPrefs.gender === 'male' ? 'male' : 'female');
    const effectiveLocale = detectTextLanguage(clean, opts.lang || '');
    const effectiveRate = opts.rate !== undefined && opts.rate !== null ? Number(opts.rate) : Number(currentPrefs.rate || 1.0);
    const effectivePitch = opts.pitch !== undefined && opts.pitch !== null ? Number(opts.pitch) : Number(currentPrefs.pitch || 1.0);
    const effectiveStyle = opts.style || currentPrefs.style || 'clear';

    try {
      const res = await synthesizeToArrayBuffer({
        text: clean,
        lang: effectiveLocale,
        voiceName: opts.voiceName || '',
        gender: effectiveGender,
        rate: effectiveRate,
        pitch: effectivePitch,
        style: effectiveStyle,
        insertBreaks: opts.insertBreaks !== false,
        allowHumanDictWord: opts.allowHumanDictWord !== false
      });
      if (myToken !== activePlayToken) return false;
      const playRate = (res.voiceName === 'human-dictionary' || res.voiceName === 'cloud-fallback') ? effectiveRate : 1.0;
      await playArrayBufferAudio(res.buffer, playRate, myToken);
      opts.onEnd?.();
      return true;
    } catch {
      if (myToken !== activePlayToken) return false;
      const ok = await speakFallbackSmartOs(clean, effectiveLocale, effectiveGender, effectiveRate, effectivePitch);
      opts.onEnd?.();
      return ok;
    }
  }

  /**
   * Role-Play Nam–Nữ Dialogue Player (Speaker A = Male Neural Andrew/Ryan, Speaker B = Female Neural Ava/Sonia)
   * Pre-buffers turn i+1 while turn i is speaking for natural 280ms conversational cadence!
   */
  async function speakDialogue(dialogueLines, options = {}) {
    if (!Array.isArray(dialogueLines) || dialogueLines.length === 0) return false;
    stopSpeaking();
    const myToken = activePlayToken;
    const targetLocale = SHORT_LANG_TO_LOCALE[String(options.accent || options.lang || currentPrefs.accent || 'en-US').toLowerCase()] || 'en-US';
    const maleVoice = resolveVoiceForLocale(targetLocale, 'male');
    const femaleVoice = resolveVoiceForLocale(targetLocale, 'female');
    const rate = options.rate || currentPrefs.rate || 0.98;

    const parsedTurns = dialogueLines
      .map((item, idx) => {
        if (typeof item === 'string') {
          const m = item.match(/^\s*([A-Za-z0-9_]+)\s*:\s*(.+)$/);
          const speaker = m ? m[1].toUpperCase() : (idx % 2 === 0 ? 'A' : 'B');
          const cleanLine = (m ? m[2] : item).replace(/_{2,}/g, '...').trim();
          return { speaker, text: cleanLine, gender: speaker === 'A' ? 'male' : 'female' };
        }
        const sp = String(item?.speaker || (idx % 2 === 0 ? 'A' : 'B')).toUpperCase();
        return {
          speaker: sp,
          text: String(item?.text || '').replace(/_{2,}/g, '...').trim(),
          gender: item?.gender || (sp === 'A' ? 'male' : 'female')
        };
      })
      .filter((t) => t.text.length > 0);

    const synthPromises = parsedTurns.map((turn) =>
      synthesizeToArrayBuffer({
        text: turn.text,
        lang: targetLocale,
        voiceName: turn.gender === 'male' ? maleVoice : femaleVoice,
        gender: turn.gender,
        rate,
        style: 'podcast',
        insertBreaks: true,
        allowHumanDictWord: false
      }).catch(() => null)
    );

    for (let i = 0; i < parsedTurns.length; i++) {
      if (myToken !== activePlayToken) return false;
      const turn = parsedTurns[i];
      options.onTurnStart?.(i, turn);
      const audioRes = await synthPromises[i];
      if (myToken !== activePlayToken) return false;
      if (audioRes?.buffer) {
        await playArrayBufferAudio(audioRes.buffer, 1.0, myToken).catch(() => {});
      } else {
        await speakFallbackSmartOs(turn.text, targetLocale, turn.gender, rate, 1.0);
      }
      if (myToken !== activePlayToken) return false;
      if (i < parsedTurns.length - 1) {
        await new Promise((r) => setTimeout(r, 260));
      }
    }
    options.onComplete?.();
    return true;
  }

  async function loadVoicePrefs() {
    if (typeof chrome === 'undefined' || !chrome.storage?.local) return currentPrefs;
    try {
      const raw = await chrome.storage.local.get([PREFS_STORAGE_KEY]);
      const saved = raw?.[PREFS_STORAGE_KEY];
      if (saved && typeof saved === 'object') {
        const validator = root.TeleCore?.Schema?.ensureValidVoiceStudioPrefs;
        currentPrefs = validator ? validator(saved) : { ...currentPrefs, ...saved };
      }
    } catch {}
    return currentPrefs;
  }

  async function updateVoicePrefs(patch = {}) {
    const nextRaw = {
      ...currentPrefs,
      ...patch,
      selectedVoicesByLang: {
        ...(currentPrefs.selectedVoicesByLang || {}),
        ...(patch.selectedVoicesByLang || {})
      },
      updatedAt: Date.now()
    };
    const validator = root.TeleCore?.Schema?.ensureValidVoiceStudioPrefs;
    currentPrefs = validator ? validator(nextRaw) : nextRaw;
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      try {
        await chrome.storage.local.set({ [PREFS_STORAGE_KEY]: currentPrefs });
      } catch {}
    }
    for (const fn of prefsListeners) {
      try { fn(currentPrefs); } catch {}
    }
    return currentPrefs;
  }

  function onPrefsChanged(listener) {
    if (typeof listener === 'function') prefsListeners.add(listener);
    return () => prefsListeners.delete(listener);
  }

  /**
   * Renders the sleek Header Quick Voice Selector Popover (`🎙️ Giọng đọc`)
   */
  function openHeaderVoicePopover(anchorBtn, { onOpenTtsStudio } = {}) {
    if (typeof document === 'undefined' || !anchorBtn) return;
    if (activeHeaderPopover && activeHeaderPopover.isConnected) {
      activeHeaderPopover.remove();
      activeHeaderPopover = null;
      return;
    }

    const __TELE_BOOL_PROPS = { disabled: 'disabled', checked: 'checked', selected: 'selected', readonly: 'readOnly', readOnly: 'readOnly', multiple: 'multiple', required: 'required', hidden: 'hidden', autofocus: 'autofocus', open: 'open', novalidate: 'noValidate', noValidate: 'noValidate' };
    const mk = (tag, attrs = {}, children = []) => {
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
    };

    const pop = mk('div', {
      className: 'tele-voice-quick-popover',
      role: 'dialog',
      'aria-label': 'Cài đặt nhanh Giọng đọc AI Neural'
    });

    const renderContent = () => {
      const g = currentPrefs.gender || 'female';
      const acc = currentPrefs.accent || 'en-US';
      const spd = Number(currentPrefs.rate || 1.0);

      const genderRow = mk('div', { className: 'tele-vq-seg-row' }, [
        ['female', '👩 Nữ tự nhiên'],
        ['male', '👨 Nam trầm ấm'],
        ['dialogue', '🎭 Hội thoại Nam–Nữ']
      ].map(([val, lbl]) =>
        mk('button', {
          type: 'button',
          className: `tele-vq-chip ${g === val ? 'active' : ''}`,
          text: lbl,
          onClick: async () => {
            await updateVoicePrefs({ gender: val });
            syncTriggerLabel(anchorBtn);
            renderContent();
          }
        })
      ));

      const accentOptions = [
        ['en-US', '[US] Anh – Mỹ (Ava / Andrew)'],
        ['en-GB', '[UK] Anh – Anh (Sonia / Ryan)'],
        ['en-AU', '[AU] Anh – Úc (Natasha / William)'],
        ['vi-VN', '[VI] Tiếng Việt (Hoài My / Nam Minh)'],
        ['ja-JP', '[JP] Tiếng Nhật (Nanami / Keita)'],
        ['ko-KR', '[KR] Tiếng Hàn (SunHi / InJoon)'],
        ['zh-CN', '[ZH] Tiếng Trung (Xiaoxiao / Yunxi)'],
        ['fr-FR', '[FR] Tiếng Pháp (Vivienne / Rémy)'],
        ['de-DE', '[DE] Tiếng Đức (Seraphina / Florian)'],
        ['es-ES', '[ES] Tây Ban Nha (Elvira / Álvaro)']
      ];

      const accentSelect = mk('select', {
        className: 'form-control tele-vq-select'
      }, accentOptions.map(([val, lbl]) => {
        const o = mk('option', { value: val, text: lbl });
        if (val === acc) o.selected = true;
        return o;
      }));
      accentSelect.addEventListener('change', async () => {
        await updateVoicePrefs({ accent: accentSelect.value });
        syncTriggerLabel(anchorBtn);
        renderContent();
      });

      const speeds = [0.75, 0.9, 1.0, 1.15, 1.25];
      const speedRow = mk('div', { className: 'tele-vq-speed-row' }, speeds.map((s) =>
        mk('button', {
          type: 'button',
          className: `tele-vq-chip ${Math.abs(spd - s) < 0.04 ? 'active' : ''}`,
          text: `${s}x`,
          onClick: async () => {
            await updateVoicePrefs({ rate: s });
            renderContent();
          }
        })
      ));

      const sampleBtn = mk('button', {
        type: 'button',
        className: 'emerald-action-btn tele-vq-test-btn',
        text: '🔊 Nghe thử giọng đọc',
        onClick: async () => {
          sampleBtn.disabled = true;
          sampleBtn.textContent = '⏳ Đang phát Neural HD...';
          if (currentPrefs.gender === 'dialogue') {
            const SAMPLE_DIALOGUES = {
              'zh-CN': [
                'A: 你好！你觉得这个人工智能语音听起来自然吗？',
                'B: 非常自然！男女声对话让学习汉语更有真实感。'
              ],
              'ko-KR': [
                'A: 안녕하세요! 이 인공지능 목소리가 자연스럽게 들리나요?',
                'B: 네, 정말 자연스러워요! 남녀 대화로 들으니까 훨씬 생생해요.'
              ],
              'de-DE': [
                'A: Hallo! Klingt diese neue Stimme für dich warm und natürlich?',
                'B: Ja, absolut! Mit Dialogen macht das Sprachenlernen viel mehr Spaß.'
              ],
              'ja-JP': [
                'A: こんにちは！この音声は自然に聞こえますか？',
                'B: はい、とても自然ですね！会話形式で練習すると覚えやすいです。'
              ],
              'vi-VN': [
                'A: Chào bạn! Giọng đọc hội thoại song ngữ nghe rất rõ ràng đúng không?',
                'B: Đúng vậy! Có cả giọng nam và giọng nữ giúp bài hội thoại sống động hơn hẳn.'
              ]
            };
            const dlgLines = SAMPLE_DIALOGUES[acc] || [
              'A: Hi! Does this neural voice sound warm and natural to you?',
              'B: Yes, it does! Having both male and female voices makes dialogues come alive.'
            ];
            await speakDialogue(dlgLines, { accent: acc, rate: spd });
          } else {
            const cat = NEURAL_VOICE_CATALOG[acc] || NEURAL_VOICE_CATALOG['en-US'];
            await speak(cat.sampleText, { lang: cat.code, gender: currentPrefs.gender, rate: spd, allowHumanDictWord: false });
          }
          sampleBtn.disabled = false;
          sampleBtn.textContent = '🔊 Nghe thử giọng đọc';
        }
      });

      const studioJumpBtn = typeof onOpenTtsStudio === 'function'
        ? mk('button', {
            type: 'button',
            className: 'outline-action-btn tele-vq-studio-btn',
            text: '🎧 Mở Phòng Thu TTS Đa Ngôn Ngữ (Không giới hạn từ) ↗',
            onClick: () => {
              pop.remove();
              activeHeaderPopover = null;
              onOpenTtsStudio();
            }
          })
        : null;

      pop.replaceChildren(
        mk('div', { className: 'tele-vq-head' }, [
          mk('div', {}, [
            mk('strong', { text: '🎙️ Giọng Đọc AI Neural (24kHz HD)' }),
            mk('div', { className: 'tele-vq-sub', text: 'Ngữ điệu tự nhiên như người thật • Tự nhớ theo tài khoản' })
          ]),
          mk('button', {
            type: 'button',
            className: 'tele-vq-close',
            text: '✕',
            onClick: () => { pop.remove(); activeHeaderPopover = null; }
          })
        ]),
        mk('div', { className: 'tele-vq-field' }, [
          mk('span', { className: 'tele-vq-lbl', text: 'Giới tính & Chế độ phân vai' }),
          genderRow
        ]),
        mk('div', { className: 'tele-vq-field' }, [
          mk('span', { className: 'tele-vq-lbl', text: 'Chất giọng & Ngôn ngữ ưu tiên' }),
          accentSelect
        ]),
        mk('div', { className: 'tele-vq-field' }, [
          mk('span', { className: 'tele-vq-lbl', text: 'Tốc độ đọc (0.75x → 1.25x)' }),
          speedRow
        ]),
        mk('div', { className: 'tele-vq-actions' }, [sampleBtn, studioJumpBtn])
      );
    };

    renderContent();
    document.body.appendChild(pop);
    activeHeaderPopover = pop;

    const rect = anchorBtn.getBoundingClientRect();
    const popW = Math.min(350, window.innerWidth - 20);
    const left = Math.max(10, Math.min(window.innerWidth - popW - 12, rect.right - popW));
    const top = Math.min(window.innerHeight - 360, rect.bottom + 8);
    Object.assign(pop.style, {
      position: 'fixed',
      top: `${Math.max(8, top)}px`,
      left: `${left}px`,
      width: `${popW}px`,
      zIndex: '9999'
    });

    const onOutside = (ev) => {
      if (!pop.isConnected) {
        document.removeEventListener('mousedown', onOutside, true);
        return;
      }
      if (!pop.contains(ev.target) && !anchorBtn.contains(ev.target)) {
        pop.remove();
        activeHeaderPopover = null;
        document.removeEventListener('mousedown', onOutside, true);
      }
    };
    setTimeout(() => document.addEventListener('mousedown', onOutside, true), 20);
  }

  function syncTriggerLabel(btn) {
    if (!btn) return;
    const gIcon = currentPrefs.gender === 'male' ? '👨' : currentPrefs.gender === 'dialogue' ? '🎭' : '👩';
    const acc = String(currentPrefs.accent || 'en-US');
    const shortCode = acc.startsWith('en-') ? acc.toUpperCase() : acc.split('-')[0].toUpperCase();
    const createSvg = root.TeleCore?.LearningTracks?.createFlagSvgElement;
    if (typeof createSvg === 'function' && typeof document !== 'undefined') {
      const svg = createSvg(acc, { width: 18, height: 12, className: 'tele-svg-flag' });
      if (svg) {
        btn.replaceChildren(
          document.createTextNode(`🎙️ Giọng ${gIcon} `),
          svg,
          document.createTextNode(` ${shortCode}`)
        );
        return;
      }
    }
    btn.textContent = `🎙️ Giọng ${gIcon} ${shortCode}`;
  }

  function bindHeaderVoiceControl(btn, options = {}) {
    if (!btn) return;
    syncTriggerLabel(btn);
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openHeaderVoicePopover(btn, options);
    });
    onPrefsChanged(() => syncTriggerLabel(btn));
  }

  // Initialize prefs & storage listener automatically
  ensureAudioUnlockedOnGesture();
  loadVoicePrefs();

  if (typeof chrome !== 'undefined' && chrome.storage?.onChanged) {
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== 'local') return;
      if (changes[PREFS_STORAGE_KEY]) {
        const nextVal = changes[PREFS_STORAGE_KEY].newValue;
        const validator = root.TeleCore?.Schema?.ensureValidVoiceStudioPrefs;
        currentPrefs = nextVal
          ? (validator ? validator(nextVal) : { ...currentPrefs, ...nextVal })
          : {
              gender: 'female',
              accent: 'en-US',
              rate: 1.0,
              pitch: 1.0,
              style: 'clear',
              preferHumanDictWord: true,
              selectedVoicesByLang: {},
              updatedAt: Date.now()
            };
        for (const fn of prefsListeners) {
          try { fn(currentPrefs); } catch {}
        }
      }
    });
  }

  root.TeleCore.VoiceStudio = {
    PREFS_STORAGE_KEY,
    NEURAL_VOICE_CATALOG,
    SPEAKING_STYLES,
    detectTextLanguage,
    resolveVoiceForLocale,
    buildNaturalSsml,
    bytesToBase64,
    base64ToArrayBuffer,
    synthesizeEdgeNeuralDirect,
    synthesizeToArrayBuffer,
    fetchHumanWordMp3Buffer,
    speak,
    speakDialogue,
    stopSpeaking,
    getPrefs: () => ({ ...currentPrefs }),
    loadVoicePrefs,
    updateVoicePrefs,
    onPrefsChanged,
    bindHeaderVoiceControl,
    openHeaderVoicePopover
  };
})();
