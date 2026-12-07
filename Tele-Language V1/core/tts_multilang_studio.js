/*! Tele Language v5.7.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__TTS_MULTILANG_STUDIO_LOADED__) return;
  root.TeleCore.__TTS_MULTILANG_STUDIO_LOADED__ = true;

  const DRAFT_STORAGE_KEY = 'teleTtsStudioDraftV1';

  const SAMPLE_PASSAGES = [
    {
      id: 'en_story',
      label: '🇺🇸 Truyện ngắn & Podcast Tiếng Anh',
      text: `Learning a language is much like planting a quiet garden. In the first few weeks, you water the soil every morning without seeing much above the surface. Yet beneath the ground, invisible roots are connecting one word to another.\n\nWhen you listen to natural human voices and read aloud at an unhurried pace, your ears stop translating word by word. Instead, whole phrases begin to carry warmth, rhythm, and emotion. Fifteen focused minutes every day will always take you further than a single exhausting weekend.`
    },
    {
      id: 'vi_essay',
      label: '🇻🇳 Tản văn Tiếng Việt truyền cảm',
      text: `Buổi sáng mùa thu ở Hà Nội hay Hải Phòng luôn mang một nhịp điệu rất riêng. Khi nắng sớm vừa chạm qua tán cây bên cửa sổ, một tách cà phê ấm cùng vài trang sách song ngữ cũng đủ đánh thức sự hứng khởi cho cả ngày dài.\n\nThay vì học thuộc lòng những danh sách từ vựng khô khan, việc lắng nghe ngữ điệu tự nhiên như người thật kể chuyện giúp trí não ghi nhớ sâu hơn gấp nhiều lần.`
    },
    {
      id: 'jp_kr_cn',
      label: '🌏 Đa ngôn ngữ Á – Âu',
      text: `Every journey begins with curiosity and patience. Take a deep breath, listen closely to the melody of each sentence, and shadow along comfortably.`
    }
  ];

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

  /**
   * Splits arbitrarily long documents (5,000 – 50,000+ words) into interactive sentences
   * preserving paragraph boundaries and Asian/Western punctuation!
   */
  function parseDocumentIntoSentences(rawText) {
    const normalized = String(rawText || '')
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .trim();
    if (!normalized) return [];

    const rawParas = normalized.split(/\n{2,}|\n(?=[•\-*]\s|\d+\.\s)/);
    const sentences = [];
    let globalIdx = 0;

    for (let pIdx = 0; pIdx < rawParas.length; pIdx++) {
      const pClean = rawParas[pIdx].replace(/\s*\n\s*/g, ' ').replace(/\s{2,}/g, ' ').trim();
      if (!pClean) continue;

      // Context-aware split respecting abbreviations (Mr., Mrs., Dr., Prof., e.g., i.e., a.m., p.m., No.)
      const protectedTxt = pClean.replace(
        /\b(Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|No|vs|etc|e\.g|i\.e|a\.m|p\.m)\./gi,
        '$1\uE000'
      );

      const rawSegs = protectedTxt
        .replace(/([.!?…।।。！？]+['"”’)\]]*)\s+/g, '$1\uE001')
        .split('\uE001')
        .map((s) => s.replace(/\uE000/g, '.').trim())
        .filter(Boolean);

      const finalSegs = [];
      for (const seg of rawSegs) {
        if (seg.length <= 460) {
          finalSegs.push(seg);
        } else {
          // Gracefully sub-split ultra-long clauses (>460 chars) at semicolons, colons, or commas
          const subParts = seg
            .replace(/([;；:：,，])\s+/g, '$1\uE002')
            .split('\uE002')
            .map((x) => x.trim())
            .filter(Boolean);
          let acc = '';
          for (const sp of subParts) {
            if (acc && acc.length + sp.length + 1 > 380) {
              finalSegs.push(acc);
              acc = sp;
            } else {
              acc = acc ? `${acc} ${sp}` : sp;
            }
          }
          if (acc) finalSegs.push(acc);
        }
      }

      finalSegs.forEach((sText, sInPara) => {
        sentences.push({
          index: globalIdx++,
          paraIdx: pIdx,
          isParaEnd: sInPara === finalSegs.length - 1,
          text: sText
        });
      });
    }
    return sentences;
  }

  /**
   * Groups sentences into ~320–560 char SSML synthesis blocks for fast, high-prosody MP3 export
   */
  function groupSentencesForMp3Export(sentences, style = 'clear') {
    const VS = root.TeleCore?.VoiceStudio;
    const styleSpec = VS?.SPEAKING_STYLES?.[style] || { sentenceBreakMs: 250, paragraphBreakMs: 550 };
    const blocks = [];
    let curTexts = [];
    let curLen = 0;

    for (let i = 0; i < sentences.length; i++) {
      const s = sentences[i];
      if (curTexts.length > 0 && (curLen + s.text.length > 520 || (curTexts.length >= 5 && s.isParaEnd))) {
        blocks.push(curTexts.join(' '));
        curTexts = [];
        curLen = 0;
      }
      curTexts.push(s.isParaEnd ? `${s.text}\n\n` : s.text);
      curLen += s.text.length + 2;
    }
    if (curTexts.length > 0) blocks.push(curTexts.join(' '));
    return { blocks, styleSpec };
  }

  /**
   * Strips leading ID3v2 tag if present on subsequent MP3 frames so concatenated CBR 24kHz/48kbps MP3 is 100% seamless
   */
  function stripLeadingId3v2(arrayBuf, keepFirstHeader = false) {
    const u8 = new Uint8Array(arrayBuf);
    if (keepFirstHeader || u8.length < 10) return u8;
    if (u8[0] === 0x49 && u8[1] === 0x44 && u8[2] === 0x33) {
      const tagSize =
        ((u8[6] & 0x7f) << 21) |
        ((u8[7] & 0x7f) << 14) |
        ((u8[8] & 0x7f) << 7) |
        (u8[9] & 0x7f);
      const offset = 10 + tagSize;
      if (offset < u8.length) return u8.subarray(offset);
    }
    return u8;
  }

  function countWordsAndDuration(rawText) {
    const clean = String(rawText || '').trim();
    if (!clean) return { words: 0, chars: 0, estMins: 0 };
    const cjkChars = (clean.match(/[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af\u0e00-\u0e7f]/g) || []).length;
    const latinPart = clean.replace(/[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af\u0e00-\u0e7f]/g, ' ').trim();
    const latinWords = latinPart ? latinPart.split(/\s+/).filter(Boolean).length : 0;
    const totalWords = latinWords + Math.ceil(cjkChars / 2);
    const estMins = Math.max(1, Math.round(totalWords / 145));
    return {
      words: totalWords,
      chars: clean.length,
      estMins: totalWords === 0 ? 0 : estMins
    };
  }

  function createTtsStudioController({ onAwardXp } = {}) {
    let rootMount = null;
    let rawText = SAMPLE_PASSAGES[0].text;
    let langMode = 'auto';
    let genderMode = 'female';
    let explicitVoiceId = '';
    let speakingStyle = 'podcast';
    let speedRate = 1.0;
    let pitchVal = 1.0;
    let repeatCurrentSentence = false;

    let sentences = [];
    let currentIndex = 0;
    let playState = 'stopped'; // 'stopped' | 'playing' | 'paused'
    let sessionRunId = 0;
    let currentAudioEl = null;
    let prebufferCache = new Map(); // sentenceIndex -> Promise<ArrayBuffer>
    let exportAbortId = 0;
    let isExportingMp3 = false;

    let textareaEl = null;
    let statsLabelEl = null;
    let detectedLangBadgeEl = null;
    let voiceSelectEl = null;
    let readerStageEl = null;
    let statusBannerEl = null;
    let playPauseBtnEl = null;
    let progressFillEl = null;
    let progressTextEl = null;
    let exportProgressWrapEl = null;
    let exportProgressFillEl = null;
    let exportProgressTextEl = null;

    function getVS() {
      return root.TeleCore?.VoiceStudio;
    }

    function resolveEffectiveLocale() {
      const VS = getVS();
      if (langMode !== 'auto') return langMode;
      return VS?.detectTextLanguage ? VS.detectTextLanguage(rawText, '') : 'en-US';
    }

    function resolveActiveVoice() {
      const VS = getVS();
      const loc = resolveEffectiveLocale();
      if (!VS) return 'en-US-AvaMultilingualNeural';
      const catalogEntry = VS.NEURAL_VOICE_CATALOG[loc] || VS.NEURAL_VOICE_CATALOG['en-US'];
      const pool = [...(catalogEntry.female || []), ...(catalogEntry.male || [])];
      if (explicitVoiceId && pool.some((v) => v.id === explicitVoiceId)) {
        return explicitVoiceId;
      }
      const gPool = genderMode === 'male' ? catalogEntry.male : catalogEntry.female;
      return (gPool && gPool[0]?.id) || pool[0]?.id || 'en-US-AvaMultilingualNeural';
    }

    async function saveDraftDebounced() {
      if (typeof chrome === 'undefined' || !chrome.storage?.local) return;
      try {
        await chrome.storage.local.set({
          [DRAFT_STORAGE_KEY]: {
            rawText: rawText.slice(0, 350000),
            langMode,
            genderMode,
            explicitVoiceId,
            speakingStyle,
            speedRate,
            pitchVal,
            repeatCurrentSentence,
            updatedAt: Date.now()
          }
        });
      } catch {}
    }

    async function loadSavedDraft() {
      const VS = getVS();
      const prefs = VS?.getPrefs ? VS.getPrefs() : {};
      if (prefs.gender === 'male' || prefs.gender === 'female') genderMode = prefs.gender;
      if (prefs.rate) speedRate = Number(prefs.rate) || 1.0;

      if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        try {
          const st = await chrome.storage.local.get([DRAFT_STORAGE_KEY, 'teleTtsIncomingText']);
          if (st?.teleTtsIncomingText && String(st.teleTtsIncomingText).trim()) {
            rawText = String(st.teleTtsIncomingText).trim();
            langMode = 'auto';
            await chrome.storage.local.remove(['teleTtsIncomingText']);
          } else if (st?.[DRAFT_STORAGE_KEY]?.rawText) {
            const d = st[DRAFT_STORAGE_KEY];
            rawText = String(d.rawText);
            langMode = d.langMode || 'auto';
            genderMode = d.genderMode || genderMode;
            explicitVoiceId = d.explicitVoiceId || '';
            speakingStyle = d.speakingStyle || 'podcast';
            speedRate = Number(d.speedRate) || 1.0;
            pitchVal = Number(d.pitchVal) || 1.0;
            repeatCurrentSentence = Boolean(d.repeatCurrentSentence);
          }
        } catch {}
      }
      sentences = parseDocumentIntoSentences(rawText);
    }

    function clearPrebuffer() {
      prebufferCache.clear();
    }

    function stopCurrentAudioInstance() {
      if (currentAudioEl) {
        try {
          currentAudioEl.pause();
          if (currentAudioEl.__blobUrl) URL.revokeObjectURL(currentAudioEl.__blobUrl);
          currentAudioEl.src = '';
        } catch {}
        currentAudioEl = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch {}
      }
    }

    function stopPlayback() {
      sessionRunId += 1;
      playState = 'stopped';
      stopCurrentAudioInstance();
      syncTransportButtons();
      highlightActiveSentenceDom(-1);
    }

    function pausePlayback() {
      if (playState !== 'playing') return;
      playState = 'paused';
      if (currentAudioEl) {
        try { currentAudioEl.pause(); } catch {}
      } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try { window.speechSynthesis.pause(); } catch {}
      }
      syncTransportButtons();
    }

    function resumeOrStartPlayback() {
      if (!sentences.length) {
        sentences = parseDocumentIntoSentences(rawText);
      }
      if (!sentences.length) {
        if (statusBannerEl) statusBannerEl.textContent = '⚠️ Vui lòng nhập hoặc dán văn bản cần đọc trước khi phát.';
        return;
      }
      if (playState === 'paused' && currentAudioEl) {
        playState = 'playing';
        syncTransportButtons();
        currentAudioEl.play().catch(() => startFromSentence(currentIndex));
        return;
      }
      startFromSentence(currentIndex >= 0 && currentIndex < sentences.length ? currentIndex : 0);
    }

    function getSentenceSynthesisPromise(idx, voiceName, locale) {
      if (idx < 0 || idx >= sentences.length) return null;
      const cacheKey = `${idx}::${voiceName}::${speedRate.toFixed(2)}::${pitchVal.toFixed(2)}::${speakingStyle}`;
      if (prebufferCache.has(cacheKey)) return prebufferCache.get(cacheKey);

      const VS = getVS();
      const p = VS.synthesizeToArrayBuffer({
        text: sentences[idx].text,
        lang: locale,
        voiceName,
        gender: genderMode,
        rate: speedRate,
        pitch: pitchVal,
        style: speakingStyle,
        insertBreaks: false,
        allowHumanDictWord: false
      }).then((r) => r.buffer);

      prebufferCache.set(cacheKey, p);
      // Keep RAM bounded even for 50,000-word books!
      while (prebufferCache.size > 16) {
        const firstKey = prebufferCache.keys().next().value;
        if (firstKey === undefined) break;
        prebufferCache.delete(firstKey);
      }
      return p;
    }

    /**
     * Seamless 0ms Pre-buffer Queue: pre-fetches N+1 and N+2 into RAM while sentence N is playing!
     */
    function warmNextBuffers(idx, voiceName, locale) {
      if (idx + 1 < sentences.length) {
        getSentenceSynthesisPromise(idx + 1, voiceName, locale)?.catch(() => {});
      }
      if (idx + 2 < sentences.length) {
        getSentenceSynthesisPromise(idx + 2, voiceName, locale)?.catch(() => {});
      }
    }

    function highlightActiveSentenceDom(activeIdx) {
      if (!readerStageEl) return;
      const prev = readerStageEl.querySelectorAll('.tele-tts-sent.is-speaking');
      prev.forEach((n) => n.classList.remove('is-speaking'));
      if (activeIdx >= 0) {
        const target = readerStageEl.querySelector(`.tele-tts-sent[data-sidx="${activeIdx}"]`);
        if (target) {
          target.classList.add('is-speaking');
          try {
            target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          } catch {}
        }
      }
      if (progressFillEl && sentences.length > 0) {
        const pct = activeIdx >= 0 ? Math.round(((activeIdx + 1) / sentences.length) * 100) : 0;
        progressFillEl.style.width = `${pct}%`;
      }
      if (progressTextEl) {
        progressTextEl.textContent = sentences.length > 0
          ? `Câu ${Math.min(sentences.length, Math.max(1, activeIdx + 1))} / ${sentences.length}`
          : '0 / 0 câu';
      }
    }

    function syncTransportButtons() {
      if (!playPauseBtnEl) return;
      if (playState === 'playing') {
        playPauseBtnEl.textContent = '⏸️ Tạm dừng';
      } else if (playState === 'paused') {
        playPauseBtnEl.textContent = '▶️ Tiếp tục nghe';
      } else {
        playPauseBtnEl.textContent = '▶️ Phát tự nhiên';
      }
    }

    async function startFromSentence(startIndex = 0) {
      sentences = parseDocumentIntoSentences(rawText);
      renderInteractiveReaderStage();
      if (!sentences.length) return;

      sessionRunId += 1;
      const myRun = sessionRunId;
      stopCurrentAudioInstance();

      playState = 'playing';
      currentIndex = Math.max(0, Math.min(sentences.length - 1, startIndex));
      syncTransportButtons();

      const VS = getVS();
      const locale = resolveEffectiveLocale();
      const voiceName = resolveActiveVoice();
      const styleSpec = VS?.SPEAKING_STYLES?.[speakingStyle] || { sentenceBreakMs: 250, paragraphBreakMs: 550 };

      while (myRun === sessionRunId && currentIndex < sentences.length) {
        if (playState === 'paused') {
          await new Promise((r) => setTimeout(r, 120));
          continue;
        }
        if (playState !== 'playing') break;

        const sentObj = sentences[currentIndex];
        highlightActiveSentenceDom(currentIndex);
        if (statusBannerEl) {
          statusBannerEl.textContent = `🎧 Đang đọc bằng giọng Neural «${voiceName.replace(/Neural$/, '')}» — Click câu bất kỳ để nhảy tới nghe ngay.`;
        }

        warmNextBuffers(currentIndex, voiceName, locale);

        let playedOk = false;
        try {
          const buf = await getSentenceSynthesisPromise(currentIndex, voiceName, locale);
          if (myRun !== sessionRunId) return;
          if (buf && buf.byteLength > 100) {
            await new Promise((resolve, reject) => {
              const blob = new Blob([buf], { type: 'audio/mpeg' });
              const url = URL.createObjectURL(blob);
              const audio = new Audio(url);
              audio.__blobUrl = url;
              audio.preload = 'auto';
              currentAudioEl = audio;
              const cleanup = () => {
                if (currentAudioEl === audio) currentAudioEl = null;
                try { URL.revokeObjectURL(url); } catch {}
              };
              audio.onended = () => { cleanup(); resolve(true); };
              audio.onerror = (err) => { cleanup(); reject(err); };
              audio.play().catch((err) => { cleanup(); reject(err); });
            });
            playedOk = true;
          }
        } catch {}

        if (!playedOk && myRun === sessionRunId && playState === 'playing') {
          await VS?.speak(sentObj.text, {
            lang: locale,
            gender: genderMode,
            rate: speedRate,
            pitch: pitchVal,
            style: speakingStyle,
            allowHumanDictWord: false
          });
        }

        if (myRun !== sessionRunId || playState === 'stopped') return;

        // Wait while paused if user clicked pause right at boundary
        while (myRun === sessionRunId && playState === 'paused') {
          await new Promise((r) => setTimeout(r, 120));
        }
        if (myRun !== sessionRunId || playState !== 'playing') return;

        // Natural Audiobook breath pause (250ms between sentences, 550ms across paragraphs)
        const basePause = repeatCurrentSentence
          ? 480
          : (sentObj.isParaEnd ? styleSpec.paragraphBreakMs : styleSpec.sentenceBreakMs);
        const scaledPause = Math.max(110, Math.round(basePause / Math.max(0.7, speedRate)));
        await new Promise((r) => setTimeout(r, scaledPause));

        if (myRun !== sessionRunId || playState !== 'playing') return;

        if (!repeatCurrentSentence) {
          currentIndex += 1;
        }
      }

      if (myRun === sessionRunId) {
        playState = 'stopped';
        currentIndex = 0;
        syncTransportButtons();
        highlightActiveSentenceDom(-1);
        if (statusBannerEl) {
          statusBannerEl.textContent = `✅ Đã đọc trọn vẹn ${sentences.length} câu! Bạn có thể bấm Tải trọn bộ Audio (.MP3) để lưu nghe offline.`;
        }
        onAwardXp?.(15);
      }
    }

    /**
     * Sequential Neural Audio Exporter -> Concatenates clean 24kHz/48kbps MP3 buffers into 1 downloadable .MP3 file!
     */
    async function exportFullMp3File() {
      if (isExportingMp3) {
        exportAbortId += 1;
        isExportingMp3 = false;
        if (exportProgressTextEl) exportProgressTextEl.textContent = '⏹ Đã hủy kết xuất tệp .MP3.';
        return;
      }

      const parsed = parseDocumentIntoSentences(rawText);
      if (!parsed.length) {
        if (statusBannerEl) statusBannerEl.textContent = '⚠️ Chưa có nội dung văn bản để kết xuất tệp .MP3.';
        return;
      }

      const VS = getVS();
      const locale = resolveEffectiveLocale();
      const voiceName = resolveActiveVoice();
      const { blocks } = groupSentencesForMp3Export(parsed, speakingStyle);
      if (!blocks.length) return;

      isExportingMp3 = true;
      const myExportId = ++exportAbortId;
      exportProgressWrapEl?.classList.remove('hidden');
      if (exportProgressFillEl) exportProgressFillEl.style.width = '2%';
      if (exportProgressTextEl) exportProgressTextEl.textContent = `⏳ Đang kết xuất Neural Audio: 0% (0/${blocks.length} đoạn)...`;

      const collectedFrames = new Array(blocks.length);
      let completedBlocks = 0;
      const CONCURRENCY = 2;

      try {
        for (let i = 0; i < blocks.length; i += CONCURRENCY) {
          if (myExportId !== exportAbortId) return;
          const batchSlice = blocks.slice(i, i + CONCURRENCY);
          const batchResults = await Promise.all(
            batchSlice.map((blkText) =>
              VS.synthesizeToArrayBuffer({
                text: blkText,
                lang: locale,
                voiceName,
                gender: genderMode,
                rate: speedRate,
                pitch: pitchVal,
                style: speakingStyle,
                insertBreaks: true,
                allowHumanDictWord: false
              })
            )
          );

          if (myExportId !== exportAbortId) return;
          batchResults.forEach((res, offset) => {
            const idx = i + offset;
            collectedFrames[idx] = stripLeadingId3v2(res.buffer, idx === 0);
            completedBlocks += 1;
          });

          const pct = Math.min(100, Math.round((completedBlocks / blocks.length) * 100));
          if (exportProgressFillEl) exportProgressFillEl.style.width = `${pct}%`;
          if (exportProgressTextEl) {
            exportProgressTextEl.textContent = `⏳ Đang tổng hợp & ghép luồng MP3 24kHz: ${pct}% (${completedBlocks}/${blocks.length} đoạn)...`;
          }
        }

        let totalBytes = 0;
        for (const u8 of collectedFrames) totalBytes += u8 ? u8.byteLength : 0;
        if (totalBytes < 200) throw new Error('Không nhận được dữ liệu âm thanh MP3.');

        const finalMp3 = new Uint8Array(totalBytes);
        let writeOffset = 0;
        for (const u8 of collectedFrames) {
          if (!u8) continue;
          finalMp3.set(u8, writeOffset);
          writeOffset += u8.byteLength;
        }

        const blob = new Blob([finalMp3], { type: 'audio/mpeg' });
        const dlUrl = URL.createObjectURL(blob);
        const now = new Date();
        const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}`;
        const a = document.createElement('a');
        a.href = dlUrl;
        a.download = `Tele-Language-Audiobook-${locale}-${stamp}.mp3`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(dlUrl), 15000);

        const sizeMb = (totalBytes / (1024 * 1024)).toFixed(2);
        if (exportProgressFillEl) exportProgressFillEl.style.width = '100%';
        if (exportProgressTextEl) {
          exportProgressTextEl.textContent = `🎉 Đã kết xuất & tải xuống hoàn chỉnh 1 tệp .MP3 duy nhất (${sizeMb} MB • ${parsed.length} câu)!`;
        }
      } catch (err) {
        if (exportProgressTextEl) {
          exportProgressTextEl.textContent = `⚠️ Không thể kết xuất .MP3 lúc này: ${err?.message || 'Kiểm tra kết nối mạng để tải luồng Neural MP3.'}`;
        }
      } finally {
        isExportingMp3 = false;
      }
    }

    function syncStatsAndVoiceDropdown() {
      const VS = getVS();
      const { words, chars, estMins } = countWordsAndDuration(rawText);
      const locale = resolveEffectiveLocale();
      const cat = VS?.NEURAL_VOICE_CATALOG?.[locale] || VS?.NEURAL_VOICE_CATALOG?.['en-US'];

      if (statsLabelEl) {
        statsLabelEl.textContent = `${words.toLocaleString('vi-VN')} từ • ${chars.toLocaleString('vi-VN')} ký tự • ~${estMins} phút nghe • Không giới hạn độ dài`;
      }
      if (detectedLangBadgeEl && cat) {
        detectedLangBadgeEl.textContent = langMode === 'auto'
          ? `✨ Tự nhận diện: ${cat.flag} ${cat.nameVi}`
          : `${cat.flag} ${cat.nameVi}`;
      }
      if (voiceSelectEl && cat) {
        voiceSelectEl.replaceChildren();
        const list = genderMode === 'male' ? (cat.male || []) : (cat.female || []);
        const fallbackList = list.length ? list : [...(cat.female || []), ...(cat.male || [])];
        fallbackList.forEach((v) => {
          const opt = el('option', { value: v.id, text: v.label });
          if (v.id === explicitVoiceId) opt.selected = true;
          voiceSelectEl.appendChild(opt);
        });
        explicitVoiceId = voiceSelectEl.value || fallbackList[0]?.id || '';
      }
    }

    function renderInteractiveReaderStage() {
      if (!readerStageEl) return;
      if (!sentences.length) {
        readerStageEl.replaceChildren(
          el('div', {
            className: 'empty-state-box',
            text: 'Dán bài báo, truyện ngắn, giáo trình dài không giới hạn từ vào khung bên trên hoặc tải tệp .TXT / .MD lên để bắt đầu nghe sách nói tương tác.'
          })
        );
        return;
      }

      const paraMap = new Map();
      for (const s of sentences) {
        if (!paraMap.has(s.paraIdx)) paraMap.set(s.paraIdx, []);
        paraMap.get(s.paraIdx).push(s);
      }

      const frag = document.createDocumentFragment();
      for (const [, pSents] of paraMap.entries()) {
        const pNode = el('p', { className: 'tele-tts-para' });
        pSents.forEach((s) => {
          const span = el('span', {
            className: `tele-tts-sent ${playState !== 'stopped' && s.index === currentIndex ? 'is-speaking' : ''}`,
            'data-sidx': String(s.index),
            title: `Câu #${s.index + 1} — Nhấp để nhảy tới nghe ngay từ câu này`,
            text: `${s.text} `,
            onClick: () => {
              currentIndex = s.index;
              startFromSentence(s.index);
            }
          });
          pNode.appendChild(span);
        });
        frag.appendChild(pNode);
      }
      readerStageEl.replaceChildren(frag);
      highlightActiveSentenceDom(playState !== 'stopped' ? currentIndex : -1);
    }

    function render() {
      if (!rootMount) return;
      const VS = getVS();
      const catalog = VS?.NEURAL_VOICE_CATALOG || {};

      const langSelect = el('select', { className: 'form-control' }, [
        el('option', { value: 'auto', text: '✨ Tự động nhận diện ngôn ngữ văn bản' }),
        ...Object.values(catalog).map((c) => {
          const o = el('option', { value: c.code, text: `${c.flag} ${c.nameVi}` });
          if (langMode === c.code) o.selected = true;
          return o;
        })
      ]);
      if (langMode === 'auto') langSelect.value = 'auto';
      langSelect.addEventListener('change', () => {
        langMode = langSelect.value;
        explicitVoiceId = '';
        clearPrebuffer();
        syncStatsAndVoiceDropdown();
        saveDraftDebounced();
      });

      const genderRow = el('div', { className: 'stage-switcher' }, [
        el('button', {
          type: 'button',
          className: `stage-mode-btn ${genderMode === 'female' ? 'active' : ''}`,
          text: '👩 Giọng Nữ Neural',
          onClick: () => {
            genderMode = 'female';
            explicitVoiceId = '';
            clearPrebuffer();
            render();
            saveDraftDebounced();
          }
        }),
        el('button', {
          type: 'button',
          className: `stage-mode-btn ${genderMode === 'male' ? 'active' : ''}`,
          text: '👨 Giọng Nam Neural',
          onClick: () => {
            genderMode = 'male';
            explicitVoiceId = '';
            clearPrebuffer();
            render();
            saveDraftDebounced();
          }
        })
      ]);

      voiceSelectEl = el('select', { className: 'form-control' });
      voiceSelectEl.addEventListener('change', () => {
        explicitVoiceId = voiceSelectEl.value;
        clearPrebuffer();
        saveDraftDebounced();
      });

      const styleRow = el('div', { className: 'tele-tts-style-grid' },
        Object.values(VS?.SPEAKING_STYLES || {}).map((st) =>
          el('button', {
            type: 'button',
            className: `tele-tts-style-card ${speakingStyle === st.id ? 'active' : ''}`,
            onClick: () => {
              speakingStyle = st.id;
              clearPrebuffer();
              render();
              saveDraftDebounced();
            }
          }, [
            el('strong', { text: st.labelVi }),
            el('small', {
              text: st.id === 'podcast'
                ? 'Nhịp ấm áp, nghỉ sâu tự nhiên giữa các đoạn như sách nói'
                : st.id === 'shadowing'
                  ? 'Chậm rãi tròn vành rõ chữ, giữ nguyên âm sắc người thật'
                  : 'Chuẩn phát thanh viên rõ nét cho bài báo & tài liệu học thuật'
            })
          ])
        )
      );

      const fileInp = el('input', {
        type: 'file',
        accept: '.txt,.md,.markdown,.text',
        className: 'hidden'
      });
      fileInp.addEventListener('change', async () => {
        const f = fileInp.files?.[0];
        if (!f) return;
        const content = await f.text();
        if (content.trim()) {
          stopPlayback();
          clearPrebuffer();
          rawText = content.trim();
          if (textareaEl) textareaEl.value = rawText;
          sentences = parseDocumentIntoSentences(rawText);
          currentIndex = 0;
          syncStatsAndVoiceDropdown();
          renderInteractiveReaderStage();
          saveDraftDebounced();
          if (statusBannerEl) statusBannerEl.textContent = `📂 Đã nạp tệp «${f.name}» (${sentences.length} câu) — Bấm Phát tự nhiên để nghe ngay!`;
        }
        fileInp.value = '';
      });

      const grabWebBtn = el('button', {
        type: 'button',
        className: 'outline-action-btn',
        text: '📥 Lấy văn bản đang bôi đen trên Web',
        onClick: async () => {
          try {
            if (typeof chrome !== 'undefined' && chrome.tabs?.query) {
              const tabs = await chrome.tabs.query({ currentWindow: true });
              const webTab = tabs.find((t) => /^https?:\/\//i.test(t.url || '') && !t.url.includes('flashcards.html'));
              if (webTab?.id) {
                const resp = await new Promise((resolve) => {
                  chrome.tabs.sendMessage(webTab.id, { type: 'GET_ACTIVE_SELECTION_AND_URL' }, (r) => {
                    if (chrome.runtime.lastError) resolve(null);
                    else resolve(r);
                  });
                });
                if (resp?.selection?.trim()) {
                  stopPlayback();
                  clearPrebuffer();
                  rawText = resp.selection.trim();
                  textareaEl.value = rawText;
                  sentences = parseDocumentIntoSentences(rawText);
                  currentIndex = 0;
                  syncStatsAndVoiceDropdown();
                  renderInteractiveReaderStage();
                  saveDraftDebounced();
                  if (statusBannerEl) statusBannerEl.textContent = `📥 Đã lấy ${sentences.length} câu từ trang ${resp.hostname || 'Web'}!`;
                  return;
                }
              }
            }
            if (navigator.clipboard?.readText) {
              const clip = (await navigator.clipboard.readText())?.trim();
              if (clip) {
                stopPlayback();
                clearPrebuffer();
                rawText = clip;
                textareaEl.value = rawText;
                sentences = parseDocumentIntoSentences(rawText);
                currentIndex = 0;
                syncStatsAndVoiceDropdown();
                renderInteractiveReaderStage();
                saveDraftDebounced();
                if (statusBannerEl) statusBannerEl.textContent = `📋 Đã dán ${sentences.length} câu từ bộ nhớ tạm!`;
                return;
              }
            }
            if (statusBannerEl) statusBannerEl.textContent = '💡 Hãy bôi đen một đoạn bài viết trên trang Web hoặc sao chép vào Clipboard rồi bấm lại.';
          } catch {
            if (statusBannerEl) statusBannerEl.textContent = '💡 Hãy dán trực tiếp văn bản vào khung bên dưới.';
          }
        }
      });

      detectedLangBadgeEl = el('span', { className: 'pill-badge emerald', text: '✨ Tự nhận diện' });
      statsLabelEl = el('span', { className: 'tele-tts-metrics-txt', text: '0 từ • 0 ký tự' });

      textareaEl = el('textarea', {
        className: 'form-control tele-tts-unlimited-textarea',
        rows: '7',
        placeholder: 'Dán bài báo, truyện ngắn, luận văn hoặc sách dài 5.000 – 50.000+ từ vào đây (Không giới hạn số từ)...',
        value: rawText
      });
      textareaEl.addEventListener('input', () => {
        rawText = textareaEl.value;
        clearPrebuffer();
        sentences = parseDocumentIntoSentences(rawText);
        if (currentIndex >= sentences.length) currentIndex = 0;
        syncStatsAndVoiceDropdown();
        renderInteractiveReaderStage();
        saveDraftDebounced();
      });

      const sampleRow = el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;align-items:center;' }, [
        el('span', { style: 'font-size:12px;color:var(--muted);font-weight:700;', text: 'Văn bản mẫu:' }),
        ...SAMPLE_PASSAGES.map((sp) =>
          el('button', {
            type: 'button',
            className: 'outline-action-btn',
            style: 'height:30px;padding:0 10px;font-size:12px;',
            text: sp.label,
            onClick: () => {
              stopPlayback();
              clearPrebuffer();
              rawText = sp.text;
              textareaEl.value = rawText;
              langMode = 'auto';
              langSelect.value = 'auto';
              sentences = parseDocumentIntoSentences(rawText);
              currentIndex = 0;
              syncStatsAndVoiceDropdown();
              renderInteractiveReaderStage();
              saveDraftDebounced();
            }
          })
        ),
        el('button', {
          type: 'button',
          className: 'outline-action-btn',
          style: 'height:30px;padding:0 10px;font-size:12px;margin-left:auto;',
          text: '🗑 Xóa trống',
          onClick: () => {
            stopPlayback();
            clearPrebuffer();
            rawText = '';
            textareaEl.value = '';
            sentences = [];
            currentIndex = 0;
            syncStatsAndVoiceDropdown();
            renderInteractiveReaderStage();
            saveDraftDebounced();
          }
        })
      ]);

      // Audiobook Player Controls
      playPauseBtnEl = el('button', {
        type: 'button',
        className: 'emerald-action-btn',
        text: '▶️ Phát tự nhiên',
        onClick: () => {
          if (playState === 'playing') pausePlayback();
          else resumeOrStartPlayback();
        }
      });

      const stopBtn = el('button', {
        type: 'button',
        className: 'outline-action-btn',
        text: '⏹️ Dừng',
        onClick: stopPlayback
      });

      const prevSentBtn = el('button', {
        type: 'button',
        className: 'outline-action-btn',
        text: '⏮️ Câu trước',
        onClick: () => {
          if (!sentences.length) return;
          currentIndex = Math.max(0, currentIndex - 1);
          startFromSentence(currentIndex);
        }
      });

      const nextSentBtn = el('button', {
        type: 'button',
        className: 'outline-action-btn',
        text: '⏭️ Câu sau',
        onClick: () => {
          if (!sentences.length) return;
          currentIndex = Math.min(sentences.length - 1, currentIndex + 1);
          startFromSentence(currentIndex);
        }
      });

      const loopSentBtn = el('button', {
        type: 'button',
        className: repeatCurrentSentence ? 'emerald-action-btn' : 'outline-action-btn',
        text: repeatCurrentSentence ? '🔁 Đang lặp câu này' : '🔁 Lặp lại câu hiện tại',
        onClick: () => {
          repeatCurrentSentence = !repeatCurrentSentence;
          loopSentBtn.className = repeatCurrentSentence ? 'emerald-action-btn' : 'outline-action-btn';
          loopSentBtn.textContent = repeatCurrentSentence ? '🔁 Đang lặp câu này' : '🔁 Lặp lại câu hiện tại';
          saveDraftDebounced();
        }
      });

      const speedValLbl = el('strong', { text: `${speedRate.toFixed(2)}x` });
      const speedRange = el('input', {
        type: 'range',
        min: '0.6',
        max: '1.8',
        step: '0.05',
        value: String(speedRate),
        className: 'emerald-range',
        style: 'width:120px;'
      });
      speedRange.addEventListener('input', () => {
        speedRate = Number(speedRange.value) || 1.0;
        speedValLbl.textContent = `${speedRate.toFixed(2)}x`;
        clearPrebuffer();
        saveDraftDebounced();
      });

      const pitchValLbl = el('strong', { text: `${pitchVal >= 1 ? '+' : ''}${Math.round((pitchVal - 1) * 50)}Hz` });
      const pitchRange = el('input', {
        type: 'range',
        min: '0.85',
        max: '1.15',
        step: '0.02',
        value: String(pitchVal),
        className: 'emerald-range',
        style: 'width:105px;'
      });
      pitchRange.addEventListener('input', () => {
        pitchVal = Number(pitchRange.value) || 1.0;
        pitchValLbl.textContent = `${pitchVal >= 1 ? '+' : ''}${Math.round((pitchVal - 1) * 50)}Hz`;
        clearPrebuffer();
        saveDraftDebounced();
      });

      const exportMp3Btn = el('button', {
        type: 'button',
        className: 'emerald-action-btn',
        text: '⬇️ Tải trọn bộ Audio (.MP3)',
        onClick: exportFullMp3File
      });

      progressFillEl = el('div', { className: 'sb-xp-fill', style: 'width:0%;' });
      progressTextEl = el('span', { style: 'font-size:12px;font-weight:750;color:var(--muted);', text: `0 / ${sentences.length} câu` });

      exportProgressFillEl = el('div', { className: 'sb-xp-fill', style: 'width:0%;' });
      exportProgressTextEl = el('div', { style: 'font-size:12.5px;font-weight:700;color:var(--emerald);', text: '' });
      exportProgressWrapEl = el('div', { className: 'tele-tts-export-box hidden' }, [
        exportProgressTextEl,
        el('div', { className: 'sb-xp-track' }, [exportProgressFillEl])
      ]);

      statusBannerEl = el('div', {
        className: 'tele-tts-status-bar',
        text: '💡 Đệm âm thanh trước 2 đoạn (0ms độ trễ) • Click trực tiếp vào câu bất kỳ bên dưới để nhảy tới nghe ngay.'
      });

      readerStageEl = el('div', { className: 'tele-tts-reader-stage' });

      rootMount.replaceChildren(
        el('div', { className: 'tele-panel-card tele-tts-studio-shell' }, [
          el('div', { className: 'tele-tts-top-grid' }, [
            el('div', { className: 'tele-tts-cfg-col' }, [
              el('label', { className: 'form-label', style: 'margin-top:0;', text: '1. Ngôn ngữ đọc (15+ thứ tiếng bản xứ)' }),
              langSelect
            ]),
            el('div', { className: 'tele-tts-cfg-col' }, [
              el('label', { className: 'form-label', style: 'margin-top:0;', text: '2. Giới tính giọng đọc' }),
              genderRow
            ]),
            el('div', { className: 'tele-tts-cfg-col' }, [
              el('label', { className: 'form-label', style: 'margin-top:0;', text: '3. Nghệ sĩ lồng tiếng Neural (24kHz HD)' }),
              voiceSelectEl
            ])
          ]),
          el('div', {}, [
            el('label', { className: 'form-label', text: 'Phong cách truyền tải (Speaking Feel)' }),
            styleRow
          ]),
          el('div', { className: 'tele-tts-editor-head' }, [
            el('div', { style: 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;' }, [
              detectedLangBadgeEl,
              statsLabelEl
            ]),
            el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' }, [
              fileInp,
              el('button', {
                type: 'button',
                className: 'outline-action-btn',
                text: '📂 Tải tệp văn bản (.TXT / .MD)',
                onClick: () => fileInp.click()
              }),
              grabWebBtn
            ])
          ]),
          textareaEl,
          sampleRow
        ]),

        el('div', { className: 'tele-panel-card tele-tts-player-card' }, [
          el('div', { className: 'tele-tts-controls-bar' }, [
            el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;align-items:center;' }, [
              playPauseBtnEl,
              stopBtn,
              prevSentBtn,
              nextSentBtn,
              loopSentBtn
            ]),
            el('div', { style: 'display:flex;gap:14px;flex-wrap:wrap;align-items:center;' }, [
              el('label', { className: 'tele-tts-slider-pill' }, [
                el('span', { text: 'Tốc độ:' }),
                speedRange,
                speedValLbl
              ]),
              el('label', { className: 'tele-tts-slider-pill' }, [
                el('span', { text: 'Pitch:' }),
                pitchRange,
                pitchValLbl
              ]),
              exportMp3Btn
            ])
          ]),
          el('div', { style: 'display:flex;align-items:center;gap:12px;' }, [
            el('div', { className: 'sb-xp-track', style: 'flex:1;' }, [progressFillEl]),
            progressTextEl
          ]),
          exportProgressWrapEl,
          statusBannerEl,
          readerStageEl
        ])
      );

      syncStatsAndVoiceDropdown();
      syncTransportButtons();
      renderInteractiveReaderStage();
    }

    return {
      async mount(container) {
        rootMount = container;
        await loadSavedDraft();
        render();
      },
      async setTextAndPlay(incomingText, autoStart = true) {
        if (incomingText && String(incomingText).trim()) {
          stopPlayback();
          clearPrebuffer();
          rawText = String(incomingText).trim();
          langMode = 'auto';
          sentences = parseDocumentIntoSentences(rawText);
          currentIndex = 0;
          if (rootMount) render();
          await saveDraftDebounced();
          if (autoStart) startFromSentence(0);
        }
      },
      stop: stopPlayback,
      render
    };
  }

  root.TeleCore.TtsStudio = {
    DRAFT_STORAGE_KEY,
    parseDocumentIntoSentences,
    groupSentencesForMp3Export,
    createTtsStudioController
  };
})();
