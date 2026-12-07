/*! Tele Language v1.0 — Android "Web & Video Sanctuary" (YouTube Bilingual Subtitles Player + Smart Foreign Web Reader + SidePanel/Popup Quick Drawer) | Copyright (c) Lee Quang Thang (thang13108@gmail.com) */
(() => {
  if (typeof window === 'undefined') return;
  if (window.chrome && window.chrome.runtime && window.location.protocol === 'chrome-extension:') return;

  const root = window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__ANDROID_SANCTUARY_LOADED__) return;
  root.TeleCore.__ANDROID_SANCTUARY_LOADED__ = true;

  const CURATED_YT_LESSONS = [
    { id: 'arj7oStGLkU', level: 'B1', title: 'Tim Urban: Inside the mind of a master procrastinator (TED)', dur: '14:04' },
    { id: 'UF8uR6Z6KLc', level: 'B1', title: 'Steve Jobs — 2005 Stanford Commencement Address', dur: '15:04' },
    { id: 'qp0HIF3SfI4', level: 'B2', title: 'Simon Sinek: How great leaders inspire action', dur: '18:04' },
    { id: '8S0FDjFBj8o', level: 'A2', title: ' Julian Treasure: How to speak so that people want to listen', dur: '09:58' },
    { id: 'P6FORpg0KVo', level: 'B1', title: 'Luis von Ahn: How to make learning as addictive as social media', dur: '12:54' },
    { id: 'eIho2S0ZahI', level: 'A2', title: '6 Minutes Daily English Conversation & Listening Practice', dur: '10:12' }
  ];

  const WEB_BOOKMARKS = [
    { label: '🇬🇧 BBC Learning', url: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english' },
    { label: '🌍 Wikipedia EN', url: 'https://en.m.wikipedia.org/wiki/Language_acquisition' },
    { label: '📰 VOA Stories', url: 'https://learningenglish.voanews.com/' },
    { label: '📚 Aesop Tales', url: 'https://read.gov/aesop/001.html' },
    { label: '🇩🇪 DW Deutsch', url: 'https://learngerman.dw.com/de/overview' },
    { label: '🇯🇵 NHK Easy', url: 'https://www3.nhk.or.jp/news/easy/' }
  ];

  const state = {
    active: false,
    mode: 'video', // 'video' | 'web'
    activeVideoId: 'arj7oStGLkU',
    activeVideoTitle: 'Tim Urban: Inside the mind of a master procrastinator',
    videoPlaying: false,
    currentTimeSec: 0,
    durationSec: 0,
    playbackRate: 1.0,
    loopCurrentCue: false,
    blindSub: false,
    cues: [],
    tracks: [],
    selectedTrackIndex: -1,
    activeCueIndex: -1,
    translationsMap: new Map(),
    prefetchInFlight: new Set(),
    subFontSize: 19,
    subOffsetX: 0,
    subOffsetY: 0,
    webCurrentUrl: 'https://en.m.wikipedia.org/wiki/Language_acquisition',
    webHistory: [],
    webSelectedText: '',
    webBilingualOn: false,
    quickDrawerOpen: false,
    quickDrawerMode: 'sidepanel' // 'sidepanel' | 'popup'
  };

  let sectionEl = null;
  let ytIframeEl = null;
  let ytPollTimer = null;
  let subBoxEl = null;
  let subOrigLineEl = null;
  let subTransLineEl = null;
  let transcriptListEl = null;
  let videoStatusEl = null;
  let trackSelectEl = null;
  let wordPopupEl = null;
  let webFrameEl = null;
  let webUrlInputEl = null;
  let webStatusEl = null;
  let quickDrawerRootEl = null;
  let quickDrawerSheetEl = null;
  let quickDrawerFrameEl = null;

  function extractYouTubeId(raw = '') {
    const s = String(raw || '').trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
    try {
      const mShort = s.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
      if (mShort) return mShort[1];
      const mWatch = s.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
      if (mWatch) return mWatch[1];
      const mPath = s.match(/\/(?:embed|shorts|live|v)\/([a-zA-Z0-9_-]{11})/);
      if (mPath) return mPath[1];
    } catch {}
    return '';
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function escapeHtml(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function triggerLightHaptic() {
    try {
      const h = root.Capacitor?.Plugins?.Haptics;
      if (h?.vibrate) h.vibrate({ duration: 10 }).catch(() => {});
      else if (navigator.vibrate) navigator.vibrate(10);
    } catch {}
  }

  // ============================================================================
  // YOUTUBE IFRAME PLAYER COMMANDS & TIMECODE SYNC
  // ============================================================================
  function sendYtCommand(func, args = []) {
    if (!ytIframeEl || !ytIframeEl.contentWindow) return;
    try {
      ytIframeEl.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func, args }),
        '*'
      );
    } catch {}
  }

  function bindYtPostMessageListener() {
    window.addEventListener('message', (ev) => {
      if (!ev.data) return;
      // Nhận văn bản bôi đen từ Smart Web Reader iframe
      if (typeof ev.data === 'object' && ev.data.__teleWebReaderSelection !== undefined) {
        state.webSelectedText = String(ev.data.__teleWebReaderSelection || '').trim();
        return;
      }
      if (typeof ev.data === 'object' && ev.data.__teleWebReaderNavigate) {
        loadUrlInWebReader(ev.data.__teleWebReaderNavigate, true);
        return;
      }
      if (typeof ev.data !== 'string') return;
      if (!ev.data.startsWith('{')) return;
      try {
        const msg = JSON.parse(ev.data);
        if (msg.event === 'infoDelivery' && msg.info) {
          if (typeof msg.info.currentTime === 'number') {
            state.currentTimeSec = msg.info.currentTime;
            onVideoTimeTick(state.currentTimeSec);
          }
          if (typeof msg.info.duration === 'number' && msg.info.duration > 0) {
            state.durationSec = msg.info.duration;
          }
          if (typeof msg.info.playerState === 'number') {
            state.videoPlaying = msg.info.playerState === 1;
            const playBtn = document.getElementById('teleSancPlayPauseBtn');
            if (playBtn) playBtn.textContent = state.videoPlaying ? '⏸ Tạm dừng' : '▶ Phát';
          }
          if (msg.info.videoData?.title) {
            state.activeVideoTitle = msg.info.videoData.title;
          }
        } else if (msg.event === 'onReady') {
          registerYtListening();
        }
      } catch {}
    });
  }

  function registerYtListening() {
    if (!ytIframeEl || !ytIframeEl.contentWindow) return;
    try {
      ytIframeEl.contentWindow.postMessage(
        JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }),
        '*'
      );
    } catch {}
  }

  // ============================================================================
  // CHẾ ĐỘ 1: YOUTUBE SUBTITLES ENGINE (KÉO THẢ + PINCH ZOOM + TRA TỪ LƯU SM-2)
  // ============================================================================
  async function loadYouTubeVideo(videoIdOrUrl, trackIndex = -1) {
    const vid = extractYouTubeId(videoIdOrUrl);
    if (!vid) {
      // Nếu người dùng gõ từ khóa tìm kiếm thay vì link YouTube -> tìm video học tập trên YouTube
      await searchYouTubeVideosByKeyword(videoIdOrUrl);
      return;
    }

    state.activeVideoId = vid;
    state.selectedTrackIndex = trackIndex;
    state.cues = [];
    state.activeCueIndex = -1;
    closeWordLookupPopup();

    const inp = document.getElementById('teleSancYtInput');
    if (inp) inp.value = `https://www.youtube.com/watch?v=${vid}`;

    if (ytIframeEl && trackIndex === -1) {
      const embedUrl = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(vid)}?enablejsapi=1&playsinline=1&cc_load_policy=0&iv_load_policy=3&modestbranding=1&rel=0&origin=${encodeURIComponent(window.location.origin)}`;
      ytIframeEl.src = embedUrl;
      clearInterval(ytPollTimer);
      ytPollTimer = setInterval(registerYtListening, 1200);
      setTimeout(() => clearInterval(ytPollTimer), 9000);
    }

    if (videoStatusEl) {
      videoStatusEl.textContent = '⏳ Đang trích xuất phụ đề gốc & khởi tạo bản dịch song ngữ...';
    }
    if (subOrigLineEl) subOrigLineEl.textContent = 'Đang đồng bộ phụ đề YouTube...';
    if (subTransLineEl) subTransLineEl.textContent = 'Chạm vào từ bất kỳ trên phụ đề để tra nghĩa & lưu thẻ SM-2';

    try {
      const res = await chrome.runtime.sendMessage({
        type: 'EXTRACT_FULL_VIDEO_CAPTIONS',
        videoId: vid,
        url: `https://www.youtube.com/watch?v=${vid}`,
        trackIndex
      });

      if (!res?.ok || !Array.isArray(res.cues) || res.cues.length === 0) {
        if (videoStatusEl) {
          videoStatusEl.textContent = `⚠️ ${res?.error || 'Video này chưa có phụ đề công khai. Hãy thử chọn một bài TED/YouTube có CC.'}`;
        }
        if (subOrigLineEl) subOrigLineEl.textContent = 'Chưa tìm thấy track phụ đề CC cho video này.';
        if (subTransLineEl) subTransLineEl.textContent = '';
        if (transcriptListEl) transcriptListEl.replaceChildren();
        return;
      }

      const styler = root.TeleCore?.SubtitleStyler;
      state.cues = res.cues
        .map((c, idx) => ({
          index: idx,
          start: Number(c.start) || 0,
          end: Number(c.end) || (Number(c.start) + 3.2),
          text: styler?.stripSoundEffectTags ? styler.stripSoundEffectTags(c.text || '') : String(c.text || '').trim()
        }))
        .filter((c) => c.text && !(styler?.isSoundEffectOnlyCue && styler.isSoundEffectOnlyCue(c.text)));

      state.tracks = Array.isArray(res.tracks) ? res.tracks : [];
      state.selectedTrackIndex = typeof res.selectedTrackIndex === 'number' ? res.selectedTrackIndex : 0;
      if (res.videoTitle) state.activeVideoTitle = res.videoTitle;

      renderTrackOptions();
      renderTranscriptList();

      if (videoStatusEl) {
        videoStatusEl.textContent = `✅ Đã nạp ${state.cues.length} câu phụ đề (${res.language || 'en'}) • Kéo hộp phụ đề tự do hoặc chụm 2 ngón phóng to.`;
      }

      // Dịch trước 18 câu đầu tiên
      prefetchSubtitleTranslations(0, 18);
      if (state.cues[0]) renderActiveSubtitleCue(0);
    } catch (err) {
      if (videoStatusEl) {
        videoStatusEl.textContent = `⚠️ Lỗi tải phụ đề: ${err?.message || 'Kiểm tra kết nối mạng.'}`;
      }
    }
  }

  async function searchYouTubeVideosByKeyword(keyword) {
    const q = String(keyword || '').trim();
    if (!q) return;
    if (videoStatusEl) videoStatusEl.textContent = `🔍 Đang tìm video YouTube cho "${q}"...`;
    try {
      const resp = await fetch(`https://www.youtube.com/results?search_query=${encodeURIComponent(q + ' english subtitles')}&hl=en`);
      const html = await resp.text();
      const matches = [];
      const seen = new Set();
      const re = /"videoRenderer":\{"videoId":"([a-zA-Z0-9_-]{11})".*?"title":\{"runs":\[\{"text":"([^"]+)"\}/g;
      let m;
      while ((m = re.exec(html)) && matches.length < 6) {
        if (!seen.has(m[1])) {
          seen.add(m[1]);
          matches.push({ id: m[1], title: m[2] });
        }
      }
      if (matches.length > 0) {
        renderSearchResultsShelf(matches);
        await loadYouTubeVideo(matches[0].id);
      } else if (videoStatusEl) {
        videoStatusEl.textContent = 'Không tìm thấy video phù hợp. Hãy thử dán trực tiếp link YouTube.';
      }
    } catch {
      if (videoStatusEl) videoStatusEl.textContent = 'Hãy dán link YouTube (youtube.com / youtu.be) để bắt đầu.';
    }
  }

  function renderSearchResultsShelf(items) {
    const shelf = document.getElementById('teleSancSampleShelf');
    if (!shelf) return;
    shelf.replaceChildren();
    items.forEach((it) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'tele-sanc-video-chip';
      chip.innerHTML = `<span class="badge">YT</span><span>${escapeHtml(it.title.slice(0, 54))}</span>`;
      chip.addEventListener('click', () => loadYouTubeVideo(it.id));
      shelf.appendChild(chip);
    });
  }

  function renderTrackOptions() {
    if (!trackSelectEl) return;
    trackSelectEl.replaceChildren();
    if (!state.tracks.length) {
      const opt = document.createElement('option');
      opt.value = '-1';
      opt.textContent = 'CC Mặc định';
      trackSelectEl.appendChild(opt);
      return;
    }
    state.tracks.forEach((t) => {
      const opt = document.createElement('option');
      opt.value = String(t.index);
      opt.textContent = `${t.name || t.languageCode}${t.isAuto ? ' (Auto)' : ''}`;
      if (t.index === state.selectedTrackIndex) opt.selected = true;
      trackSelectEl.appendChild(opt);
    });
  }

  async function prefetchSubtitleTranslations(startIdx, count = 16) {
    if (!state.cues.length) return;
    const endIdx = Math.min(state.cues.length, startIdx + count);
    const batchTexts = [];
    const batchIndices = [];

    for (let i = Math.max(0, startIdx); i < endIdx; i++) {
      const c = state.cues[i];
      if (!c || !c.text) continue;
      const key = `${state.activeVideoId}::${i}`;
      if (!state.translationsMap.has(key) && !state.prefetchInFlight.has(key)) {
        state.prefetchInFlight.add(key);
        batchTexts.push(c.text);
        batchIndices.push(i);
      }
    }
    if (!batchTexts.length) return;

    try {
      const cfg = await chrome.storage.local.get(['targetLang']);
      const tl = cfg?.targetLang || 'vi';
      const res = await chrome.runtime.sendMessage({
        type: 'TRANSLATE_BATCH',
        texts: batchTexts,
        targetLang: tl
      });
      const arr = Array.isArray(res?.translations) ? res.translations : (Array.isArray(res?.results) ? res.results : []);
      batchIndices.forEach((cueIdx, pos) => {
        const key = `${state.activeVideoId}::${cueIdx}`;
        state.prefetchInFlight.delete(key);
        const tr = String(arr[pos] || '').trim();
        if (tr) {
          state.translationsMap.set(key, tr);
          const rowVi = transcriptListEl?.querySelector(`[data-cue-vi="${cueIdx}"]`);
          if (rowVi) rowVi.textContent = tr;
          if (state.activeCueIndex === cueIdx && subTransLineEl) {
            subTransLineEl.textContent = tr;
          }
        }
      });
    } catch {
      batchIndices.forEach((cueIdx) => state.prefetchInFlight.delete(`${state.activeVideoId}::${cueIdx}`));
    }
  }

  function onVideoTimeTick(timeSec) {
    if (!state.cues.length) return;
    if (state.loopCurrentCue && state.activeCueIndex >= 0) {
      const activeCue = state.cues[state.activeCueIndex];
      if (activeCue && timeSec >= activeCue.end + 0.08) {
        sendYtCommand('seekTo', [Math.max(0, activeCue.start), true]);
        return;
      }
    }

    const styler = root.TeleCore?.SubtitleStyler;
    let idx = -1;
    if (styler?.binarySearchCueIndex) {
      idx = styler.binarySearchCueIndex(state.cues, timeSec, 0.06, 0.18);
    } else {
      idx = state.cues.findIndex((c) => timeSec >= c.start - 0.06 && timeSec <= c.end + 0.18);
    }

    if (idx !== -1 && idx !== state.activeCueIndex) {
      renderActiveSubtitleCue(idx);
      prefetchSubtitleTranslations(idx + 1, 14);
    }
  }

  function renderActiveSubtitleCue(cueIdx) {
    const cue = state.cues[cueIdx];
    if (!cue || !subOrigLineEl || !subTransLineEl) return;
    state.activeCueIndex = cueIdx;

    subOrigLineEl.classList.toggle('blind-blur', state.blindSub);
    subOrigLineEl.replaceChildren();

    // Tách từng từ để chạm ngón tay tra từ + dừng video tức thì
    const tokens = cue.text.split(/(\s+)/);
    tokens.forEach((tok) => {
      if (!tok) return;
      if (/^\s+$/.test(tok)) {
        subOrigLineEl.appendChild(document.createTextNode(tok));
        return;
      }
      const cleanWord = tok.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}'’-]+$/gu, '');
      if (!cleanWord) {
        subOrigLineEl.appendChild(document.createTextNode(tok));
        return;
      }
      const sp = document.createElement('span');
      sp.className = 'tele-sanc-sub-word';
      sp.textContent = tok;
      sp.addEventListener('click', (ev) => {
        ev.stopPropagation();
        triggerLightHaptic();
        sendYtCommand('pauseVideo');
        openSubtitleWordLookup(cleanWord, cue.text, cue.start);
      });
      subOrigLineEl.appendChild(sp);
    });

    const trKey = `${state.activeVideoId}::${cueIdx}`;
    const trText = state.translationsMap.get(trKey) || '⋯ Đang dịch câu thoại...';
    subTransLineEl.textContent = trText;
    if (!state.translationsMap.has(trKey)) {
      prefetchSubtitleTranslations(cueIdx, 6);
    }

    // Tô sáng dòng tương ứng trong danh sách Transcript
    if (transcriptListEl) {
      const prev = transcriptListEl.querySelector('.tele-sanc-cue-row.active');
      if (prev) prev.classList.remove('active');
      const curRow = transcriptListEl.querySelector(`.tele-sanc-cue-row[data-cue-idx="${cueIdx}"]`);
      if (curRow) {
        curRow.classList.add('active');
        curRow.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }
  }

  function renderTranscriptList() {
    if (!transcriptListEl) return;
    const frag = document.createDocumentFragment();
    state.cues.forEach((cue, idx) => {
      const row = document.createElement('div');
      row.className = 'tele-sanc-cue-row';
      row.dataset.cueIdx = String(idx);
      const tr = state.translationsMap.get(`${state.activeVideoId}::${idx}`) || '';
      row.innerHTML = `
        <button type="button" class="tele-sanc-cue-time">${formatTime(cue.start)}</button>
        <div class="tele-sanc-cue-texts">
          <div class="tele-sanc-cue-en">${escapeHtml(cue.text)}</div>
          <div class="tele-sanc-cue-vi" data-cue-vi="${idx}">${escapeHtml(tr)}</div>
        </div>
      `;
      row.addEventListener('click', () => {
        triggerLightHaptic();
        sendYtCommand('seekTo', [cue.start, true]);
        sendYtCommand('playVideo');
        renderActiveSubtitleCue(idx);
      });
      frag.appendChild(row);
    });
    transcriptListEl.replaceChildren(frag);
  }

  // Kéo thả tự do (Pointer Events / touch-action: none) + Chụm 2 ngón phóng to thu nhỏ hộp phụ đề
  function attachSubtitleTouchGestures(boxEl) {
    if (!boxEl) return;
    const activePointers = new Map();
    let dragStartX = 0;
    let dragStartY = 0;
    let baseOffsetX = 0;
    let baseOffsetY = 0;
    let initialPinchDist = 0;
    let initialFontSize = state.subFontSize;
    let isDragging = false;

    const applyBoxTransform = () => {
      boxEl.style.transform = `translate3d(${state.subOffsetX}px, ${state.subOffsetY}px, 0)`;
      boxEl.style.setProperty('--sanc-sub-size', `${state.subFontSize}px`);
    };

    boxEl.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.tele-sanc-sub-word') || e.target.closest('button')) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      try { boxEl.setPointerCapture(e.pointerId); } catch {}

      if (activePointers.size === 1) {
        isDragging = true;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        baseOffsetX = state.subOffsetX;
        baseOffsetY = state.subOffsetY;
      } else if (activePointers.size === 2) {
        isDragging = false;
        const pts = Array.from(activePointers.values());
        initialPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        initialFontSize = state.subFontSize;
      }
    });

    boxEl.addEventListener('pointermove', (e) => {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (activePointers.size === 2 && initialPinchDist > 15) {
        const pts = Array.from(activePointers.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        const scale = dist / initialPinchDist;
        state.subFontSize = Math.round(Math.min(36, Math.max(13, initialFontSize * scale)));
        applyBoxTransform();
      } else if (activePointers.size === 1 && isDragging) {
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        state.subOffsetX = Math.max(-160, Math.min(160, baseOffsetX + dx));
        state.subOffsetY = Math.max(-220, Math.min(240, baseOffsetY + dy));
        applyBoxTransform();
      }
    });

    const endPointer = (e) => {
      activePointers.delete(e.pointerId);
      if (activePointers.size === 0) isDragging = false;
    };
    boxEl.addEventListener('pointerup', endPointer);
    boxEl.addEventListener('pointercancel', endPointer);
  }

  function closeWordLookupPopup() {
    if (wordPopupEl) wordPopupEl.classList.add('hidden');
  }

  async function saveWordDirectlyToSm2({ term, meaning, ipa, grammar, cefr, context, sourceType, sourceUrl, videoId, timestampSec }) {
    const store = await chrome.storage.local.get(['vocabList', 'userLearningProfile']);
    const list = Array.isArray(store?.vocabList) ? [...store.vocabList] : [];
    const activeLang = store?.userLearningProfile?.studyLanguage || 'en';
    const cleanTerm = String(term || '').trim();
    if (!cleanTerm) return false;

    const now = Date.now();
    const existingIdx = list.findIndex(
      (w) => String(w.term || w.word || '').trim().toLowerCase() === cleanTerm.toLowerCase() && (w.lang || 'en') === activeLang
    );

    const cardObj = {
      id: existingIdx >= 0 ? list[existingIdx].id : `v_${now}_${Math.random().toString(36).slice(2, 7)}`,
      term: cleanTerm,
      word: cleanTerm,
      meaning: String(meaning || 'Đang cập nhật nghĩa').trim(),
      ipa: String(ipa || '').trim(),
      grammar: String(grammar || 'Vocabulary').trim(),
      cefr: String(cefr || 'B1').trim(),
      context: String(context || cleanTerm).trim(),
      lang: activeLang,
      sourceType: sourceType || 'youtube',
      sourceUrl: sourceUrl || (videoId ? `https://www.youtube.com/watch?v=${videoId}` : ''),
      videoId: videoId || '',
      timestamp: Number(timestampSec) || 0,
      deck: sourceType === 'youtube' ? 'Từ Video YouTube' : 'Từ Web & Báo',
      ef: existingIdx >= 0 ? (list[existingIdx].ef || 2.5) : 2.5,
      interval: existingIdx >= 0 ? (list[existingIdx].interval || 0) : 0,
      reps: existingIdx >= 0 ? (list[existingIdx].reps || 0) : 0,
      dueDate: now,
      createdAt: existingIdx >= 0 ? (list[existingIdx].createdAt || now) : now,
      updatedAt: now
    };

    if (existingIdx >= 0) list[existingIdx] = { ...list[existingIdx], ...cardObj };
    else list.unshift(cardObj);

    await chrome.storage.local.set({ vocabList: list, vocabClearedIntentionally: false });
    chrome.runtime.sendMessage({ type: 'RECORD_STUDY_ACTIVITY', delta: 1 }).catch(() => {});
    return true;
  }

  async function openSubtitleWordLookup(word, sentenceContext, timestampSec = 0) {
    if (!wordPopupEl) return;
    wordPopupEl.classList.remove('hidden');
    wordPopupEl.innerHTML = `
      <div class="tele-sanc-popup-head">
        <div>
          <strong class="tele-sanc-popup-word">${escapeHtml(word)}</strong>
          <span class="tele-sanc-popup-ipa" id="sancPopIpa">⏳ Đang tra từ điển...</span>
        </div>
        <button type="button" class="tele-sanc-popup-close" id="sancPopCloseBtn">✕</button>
      </div>
      <div class="tele-sanc-popup-body" id="sancPopBody">
        <div class="tele-sanc-popup-context">"${escapeHtml(sentenceContext)}"</div>
      </div>
      <div class="tele-sanc-popup-actions">
        <button type="button" class="outline-action-btn" id="sancPopSpeakUsBtn">🔊 US</button>
        <button type="button" class="outline-action-btn" id="sancPopSpeakUkBtn">🔊 UK</button>
        <button type="button" class="emerald-action-btn" id="sancPopSaveSm2Btn">+ Lưu thẻ SM-2</button>
      </div>
    `;

    wordPopupEl.querySelector('#sancPopCloseBtn')?.addEventListener('click', () => {
      closeWordLookupPopup();
      sendYtCommand('playVideo');
    });

    const speakWord = (accent) => {
      if (root.TeleCore?.VoiceStudio?.speakTextSmart) {
        root.TeleCore.VoiceStudio.speakTextSmart(word, { lang: accent });
      } else {
        chrome.tts.speak(word, { lang: accent });
      }
    };
    wordPopupEl.querySelector('#sancPopSpeakUsBtn')?.addEventListener('click', () => speakWord('en-US'));
    wordPopupEl.querySelector('#sancPopSpeakUkBtn')?.addEventListener('click', () => speakWord('en-GB'));
    speakWord('en-US');

    let resolvedMeaning = '';
    let resolvedIpa = '';
    let resolvedPos = 'Vocabulary';
    let resolvedCefr = 'B1';

    try {
      const [deepRes, trRes] = await Promise.all([
        chrome.runtime.sendMessage({
          type: 'DEEP_WORD_LOOKUP',
          text: word,
          selectedRaw: word,
          context: sentenceContext
        }),
        chrome.runtime.sendMessage({
          type: 'TRANSLATE_TEXT',
          text: word,
          selectedRaw: word,
          context: sentenceContext
        })
      ]);

      const profile = deepRes?.profile || deepRes?.data || deepRes || {};
      resolvedIpa = profile.ipa || trRes?.ipa || '';
      resolvedPos = profile.pos || profile.partOfSpeech || trRes?.pos || 'Vocabulary';
      resolvedCefr = profile.cefr || trRes?.cefr || 'B1';
      resolvedMeaning =
        trRes?.contextualMeaning ||
        trRes?.translatedText ||
        trRes?.translation ||
        profile.primaryMeaningVi ||
        profile.meaningVi ||
        '';

      const ipaEl = wordPopupEl.querySelector('#sancPopIpa');
      if (ipaEl) ipaEl.textContent = `${resolvedIpa ? resolvedIpa + ' • ' : ''}${resolvedPos} (${resolvedCefr})`;

      const bodyEl = wordPopupEl.querySelector('#sancPopBody');
      if (bodyEl) {
        const extraDefs = Array.isArray(profile.senses)
          ? profile.senses.slice(0, 2).map((s) => `<div class="tele-sanc-sense">• ${escapeHtml(s.meaningVi || s.definition || '')}</div>`).join('')
          : '';
        bodyEl.innerHTML = `
          <div class="tele-sanc-popup-meaning">${escapeHtml(resolvedMeaning || 'Không tìm thấy nghĩa tức thì')}</div>
          ${extraDefs}
          <div class="tele-sanc-popup-context">"${escapeHtml(sentenceContext)}"</div>
        `;
      }
    } catch {}

    const saveBtn = wordPopupEl.querySelector('#sancPopSaveSm2Btn');
    saveBtn?.addEventListener('click', async () => {
      triggerLightHaptic();
      saveBtn.disabled = true;
      await saveWordDirectlyToSm2({
        term: word,
        meaning: resolvedMeaning || word,
        ipa: resolvedIpa,
        grammar: resolvedPos,
        cefr: resolvedCefr,
        context: sentenceContext,
        sourceType: 'youtube',
        videoId: state.activeVideoId,
        timestampSec
      });
      saveBtn.textContent = '✓ Đã lưu vào SM-2!';
    });
  }

  // ============================================================================
  // CHẾ ĐỘ 2: SMART FOREIGN WEB READER (TIÊM CONTENT_GLOBAL.JS + LINH VẬT TRA TỪ)
  // ============================================================================
  function sanitizeFetchedWebHtml(rawHtml, baseUrl) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(String(rawHtml || ''), 'text/html');

    // Gỡ toàn bộ script ngoài, iframe quảng cáo, CSP chặn nội bộ
    doc.querySelectorAll('script, noscript, iframe, object, embed, meta[http-equiv]').forEach((n) => n.remove());

    // Chuyển mọi đường dẫn tương đối (ảnh, link, CSS) sang URL tuyệt đối của trang đích
    const resolveAttr = (sel, attr) => {
      doc.querySelectorAll(sel).forEach((el) => {
        const val = el.getAttribute(attr);
        if (!val || val.startsWith('data:') || val.startsWith('javascript:') || val.startsWith('#')) return;
        try {
          el.setAttribute(attr, new URL(val, baseUrl).href);
        } catch {}
      });
    };
    resolveAttr('img[src], source[src]', 'src');
    resolveAttr('a[href]', 'href');
    resolveAttr('link[rel="stylesheet"][href]', 'href');

    // Gỡ srcset phức tạp để ảnh tải ổn định
    doc.querySelectorAll('img[srcset], source[srcset]').forEach((el) => el.removeAttribute('srcset'));

    const pageTitle = doc.title || baseUrl;
    const articleCandidate =
      doc.querySelector('article, main, [role="main"], #mw-content-text, .story-body') || doc.body;
    const cleanBodyHtml = articleCandidate ? articleCandidate.innerHTML : (doc.body?.innerHTML || '');

    const appRoot = new URL('./', window.location.href).href;

    // Xây dựng trang Reader cùng nguồn (same-origin srcdoc) tiêm trọn bộ styles_injected.css + content_global.js + linh vật nổi!
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0" />
  <base href="${escapeHtml(appRoot)}" />
  <title>${escapeHtml(pageTitle)}</title>
  <link rel="stylesheet" href="fonts/studio-fonts.css" />
  <link rel="stylesheet" href="styles_injected.css" />
  <style>
    html, body {
      margin: 0;
      padding: 0;
      background: #FAF7F0;
      color: #1E2433;
      font-family: "Inter", "Noto Sans", -apple-system, BlinkMacSystemFont, sans-serif;
      font-size: 16.5px;
      line-height: 1.72;
      overflow-x: hidden;
      -webkit-text-size-adjust: 100%;
    }
    .tele-reader-container {
      max-width: 760px;
      margin: 0 auto;
      padding: 18px 16px 120px;
      word-wrap: break-word;
    }
    .tele-reader-source-chip {
      display: inline-block;
      padding: 4px 10px;
      border-radius: 999px;
      background: #E8EEFF;
      color: #3649C8;
      font-size: 11.5px;
      font-weight: 700;
      margin-bottom: 10px;
    }
    .tele-reader-title {
      font-size: 22px;
      line-height: 1.32;
      font-weight: 800;
      color: #0F172A;
      margin: 0 0 16px;
    }
    .tele-reader-container img {
      max-width: 100% !important;
      height: auto !important;
      border-radius: 12px;
    }
    .tele-reader-container table {
      display: block;
      max-width: 100%;
      overflow-x: auto;
    }
    .tele-reader-container a {
      color: #2563EB;
      text-decoration: underline;
    }
  </style>
</head>
<body>
  <article class="tele-reader-container">
    <div class="tele-reader-source-chip">🌐 ${escapeHtml(new URL(baseUrl).hostname)}</div>
    <h1 class="tele-reader-title">${escapeHtml(pageTitle)}</h1>
    <div id="teleReaderArticleBody">${cleanBodyHtml}</div>
  </article>

  <script>
    // Kết nối trực tiếp chrome runtime từ cửa sổ cha APK
    window.chrome = window.parent.chrome;
    window.__TELE_READER_VIRTUAL_URL__ = ${JSON.stringify(baseUrl)};

    // Báo văn bản đang bôi đen lên cửa sổ cha để Quick Drawer (SidePanel) lấy giải đề 1 chạm
    document.addEventListener('selectionchange', () => {
      const sel = String(window.getSelection?.()?.toString() || '').trim();
      window.parent.postMessage({ __teleWebReaderSelection: sel }, '*');
    });

    // Giữ mọi thao tác bấm link điều hướng mượt ngay bên trong Smart Web Reader
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (/^https?:\\/\\//i.test(href)) {
        e.preventDefault();
        window.parent.postMessage({ __teleWebReaderNavigate: href }, '*');
      }
    });
  </script>
  <script src="core/error_handler.js"></script>
  <script src="core/storage_schema.js"></script>
  <script src="core/mascot_engine.js"></script>
  <script src="core/voice_studio.js"></script>
  <script src="core/deep_dictionary.js"></script>
  <script src="core/lemma_quiz_solver.js"></script>
  <script src="core/bilingual_reader.js"></script>
  <script src="content_global.js"></script>
</body>
</html>`;
  }

  async function loadUrlInWebReader(rawInput, pushHistory = true) {
    let target = String(rawInput || '').trim();
    if (!target) return;

    if (!/^https?:\/\//i.test(target)) {
      if (/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/.*)?$/i.test(target)) {
        target = `https://${target}`;
      } else {
        target = `https://en.m.wikipedia.org/w/index.php?search=${encodeURIComponent(target)}`;
      }
    }

    if (pushHistory && state.webCurrentUrl && state.webCurrentUrl !== target) {
      state.webHistory.push(state.webCurrentUrl);
    }
    state.webCurrentUrl = target;
    if (webUrlInputEl) webUrlInputEl.value = target;
    if (webStatusEl) webStatusEl.textContent = `⏳ Đang tải & kích hoạt Linh vật tra từ trên ${new URL(target).hostname}...`;

    try {
      const resp = await fetch(target, {
        headers: {
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9,vi;q=0.8'
        }
      });
      const html = await resp.text();
      const injectedDoc = sanitizeFetchedWebHtml(html, target);
      if (webFrameEl) {
        webFrameEl.srcdoc = injectedDoc;
      }
      if (webStatusEl) {
        webStatusEl.textContent = `✅ Đã nạp ${new URL(target).hostname} • Bôi đen từ/câu hoặc chạm Linh vật nổi để dịch & giải đề.`;
      }
    } catch (err) {
      if (webStatusEl) {
        webStatusEl.textContent = `⚠️ Không tải được trang (${err?.message || 'Lỗi mạng'}). Hãy kiểm tra URL hoặc thử trang khác.`;
      }
    }
  }

  function triggerWebReaderShortcut(actionName) {
    try {
      const win = webFrameEl?.contentWindow;
      if (!win) return;
      if (actionName === 'bilingual') {
        win.dispatchEvent(new KeyboardEvent('keydown', { key: 'T', code: 'KeyT', altKey: true, shiftKey: true, bubbles: true }));
      }
    } catch {}
  }

  // ============================================================================
  // CHẾ ĐỘ 3: QUICK DRAWER / BOTTOM SHEET (SIDEPANEL.HTML & POPUP.HTML)
  // ============================================================================
  function ensureQuickDrawerMounted() {
    if (quickDrawerRootEl) return;

    quickDrawerRootEl = document.createElement('div');
    quickDrawerRootEl.id = 'teleAndroidQuickDrawerRoot';
    quickDrawerRootEl.className = 'tele-qd-root hidden';
    quickDrawerRootEl.innerHTML = `
      <div class="tele-qd-backdrop" id="teleQdBackdrop"></div>
      <div class="tele-qd-sheet" id="teleQdSheet">
        <div class="tele-qd-drag-header" id="teleQdDragHeader">
          <div class="tele-qd-grabber"></div>
          <div class="tele-qd-bar">
            <div class="tele-qd-switcher">
              <button type="button" class="tele-qd-tab active" data-qdmode="sidepanel">◫ Side Panel (Tra &amp; Đề · SM-2)</button>
              <button type="button" class="tele-qd-tab" data-qdmode="popup">⚡ Điều khiển &amp; Đồng hồ</button>
            </div>
            <div class="tele-qd-right-btns">
              <button type="button" class="tele-qd-expand-btn" id="teleQdExpandBtn" title="Mở rộng toàn màn hình">⤢</button>
              <button type="button" class="tele-qd-close-btn" id="teleQdCloseBtn" title="Đóng ngăn kéo">✕</button>
            </div>
          </div>
        </div>
        <div class="tele-qd-frame-wrap">
          <iframe id="teleQdIframe" class="tele-qd-iframe" src="about:blank" title="Tele Language Quick Tools"></iframe>
        </div>
      </div>
    `;
    document.body.appendChild(quickDrawerRootEl);

    quickDrawerSheetEl = quickDrawerRootEl.querySelector('#teleQdSheet');
    quickDrawerFrameEl = quickDrawerRootEl.querySelector('#teleQdIframe');

    quickDrawerRootEl.querySelector('#teleQdBackdrop')?.addEventListener('click', closeQuickDrawer);
    quickDrawerRootEl.querySelector('#teleQdCloseBtn')?.addEventListener('click', closeQuickDrawer);
    quickDrawerRootEl.querySelector('#teleQdExpandBtn')?.addEventListener('click', () => {
      quickDrawerSheetEl?.classList.toggle('expanded');
    });

    quickDrawerRootEl.querySelectorAll('.tele-qd-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = btn.dataset.qdmode || 'sidepanel';
        openQuickDrawer(m);
      });
    });

    // Hỗ trợ vuốt xuống từ thanh tiêu đề để đóng Bottom Sheet mượt mà
    const dragHeader = quickDrawerRootEl.querySelector('#teleQdDragHeader');
    let startY = 0;
    let deltaY = 0;
    let dragging = false;

    dragHeader?.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      dragging = true;
      startY = e.clientY;
      deltaY = 0;
      quickDrawerSheetEl.style.transition = 'none';
      try { dragHeader.setPointerCapture(e.pointerId); } catch {}
    });
    dragHeader?.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      deltaY = e.clientY - startY;
      if (deltaY > 0) {
        quickDrawerSheetEl.style.transform = `translate3d(0, ${deltaY}px, 0)`;
      } else if (deltaY < -45) {
        quickDrawerSheetEl.classList.add('expanded');
      }
    });
    const finishSheetDrag = () => {
      if (!dragging) return;
      dragging = false;
      quickDrawerSheetEl.style.transition = '';
      quickDrawerSheetEl.style.transform = '';
      if (deltaY > 110) {
        closeQuickDrawer();
      }
    };
    dragHeader?.addEventListener('pointerup', finishSheetDrag);
    dragHeader?.addEventListener('pointercancel', finishSheetDrag);

    // Thanh vuốt mép dưới màn hình để mở nhanh Quick Drawer bằng 1 thao tác vuốt lên
    const bottomSwipePill = document.createElement('button');
    bottomSwipePill.type = 'button';
    bottomSwipePill.id = 'teleQuickSwipeHandle';
    bottomSwipePill.className = 'tele-quick-swipe-handle';
    bottomSwipePill.title = 'Vuốt lên hoặc chạm để mở Công cụ nhanh (Tra & Giải đề • Ôn SM-2 • Đồng hồ)';
    bottomSwipePill.innerHTML = '<span>◫ Công cụ nhanh</span>';
    let pillStartY = 0;
    bottomSwipePill.addEventListener('pointerdown', (e) => { pillStartY = e.clientY; });
    bottomSwipePill.addEventListener('pointerup', (e) => {
      if (pillStartY - e.clientY > 20 || Math.abs(e.clientY - pillStartY) < 12) {
        triggerLightHaptic();
        openQuickDrawer('sidepanel');
      }
    });
    document.body.appendChild(bottomSwipePill);
  }

  function openQuickDrawer(mode = 'sidepanel', prefillText = '') {
    ensureQuickDrawerMounted();
    state.quickDrawerOpen = true;
    state.quickDrawerMode = mode === 'popup' ? 'popup' : 'sidepanel';

    quickDrawerRootEl.classList.remove('hidden');
    quickDrawerRootEl.querySelectorAll('.tele-qd-tab').forEach((b) => {
      b.classList.toggle('active', b.dataset.qdmode === state.quickDrawerMode);
    });

    const targetSrc = state.quickDrawerMode === 'popup' ? 'popup.html' : 'sidepanel.html';
    if (!quickDrawerFrameEl.getAttribute('src') || !quickDrawerFrameEl.getAttribute('src').endsWith(targetSrc)) {
      quickDrawerFrameEl.src = targetSrc;
    }

    const incomingText = prefillText || getActiveSelectedText();
    if (incomingText && state.quickDrawerMode === 'sidepanel') {
      const injectSelection = () => {
        try {
          const doc = quickDrawerFrameEl.contentDocument;
          const inp = doc?.getElementById('spLookupInput');
          if (inp) {
            inp.value = incomingText;
            // Tự động bấm giải đề nếu có nhiều dòng đáp án A. B. C. D., ngược lại tra từ
            if (/\b[A-D][.)]\s+/i.test(incomingText) || incomingText.length > 90) {
              doc.getElementById('spRunQuizSolveBtn')?.click();
            } else {
              doc.getElementById('spRunLookupBtn')?.click();
            }
          }
        } catch {}
      };
      quickDrawerFrameEl.addEventListener('load', injectSelection, { once: true });
      setTimeout(injectSelection, 320);
    }
  }

  function closeQuickDrawer() {
    state.quickDrawerOpen = false;
    if (quickDrawerRootEl) quickDrawerRootEl.classList.add('hidden');
    if (quickDrawerSheetEl) quickDrawerSheetEl.classList.remove('expanded');
  }

  function getActiveSelectedText() {
    const mainSel = String(window.getSelection?.()?.toString() || '').trim();
    if (mainSel) return mainSel;
    if (state.webSelectedText) return state.webSelectedText;
    if (state.active && state.mode === 'video' && state.activeCueIndex >= 0) {
      return state.cues[state.activeCueIndex]?.text || '';
    }
    return '';
  }

  // ============================================================================
  // BUILD SANCTUARY UI SECTION INSIDE #mainContentScroll
  // ============================================================================
  function ensureSanctuarySectionMounted() {
    if (sectionEl) return sectionEl;
    const mainScroll = document.getElementById('mainContentScroll');
    if (!mainScroll) return null;

    sectionEl = document.createElement('section');
    sectionEl.id = 'androidSanctuarySection';
    sectionEl.className = 'hub-section tele-sanctuary-section hidden';
    sectionEl.innerHTML = `
      <div class="tele-sanc-mode-header">
        <div class="tele-sanc-segmented" role="tablist">
          <button type="button" class="tele-sanc-mode-btn active" data-sancmode="video">🎬 YouTube Phụ đề</button>
          <button type="button" class="tele-sanc-mode-btn" data-sancmode="web">📰 Đọc Báo &amp; Web</button>
          <button type="button" class="tele-sanc-mode-btn" data-sancmode="drawer">◫ Tra &amp; Giải Đề</button>
        </div>
      </div>

      <!-- MODE 1: YOUTUBE & VIDEO BILINGUAL SUBTITLES -->
      <div id="teleSancVideoPane" class="tele-sanc-pane">
        <div class="tele-sanc-search-bar">
          <input type="text" id="teleSancYtInput" class="form-control" placeholder="Dán link YouTube (youtu.be / youtube.com) hoặc nhập chủ đề tìm kiếm..." />
          <button type="button" id="teleSancYtLoadBtn" class="emerald-action-btn">▶ Phát</button>
        </div>

        <div id="teleSancSampleShelf" class="tele-sanc-chip-shelf"></div>

        <div class="tele-sanc-video-workspace">
          <div class="tele-sanc-player-stage">
            <div class="tele-sanc-iframe-ratio">
              <iframe
                id="teleSancYtIframe"
                src="about:blank"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowfullscreen
                title="Tele Language YouTube Player"
              ></iframe>
            </div>

            <!-- HỘP PHỤ ĐỀ SONG NGỮ KÉO THẢ & PINCH-ZOOM CẢM ỨNG -->
            <div id="teleSancFloatingSubBox" class="tele-sanc-sub-box" title="Chạm kéo để di chuyển • Chụm 2 ngón phóng to • Bấm từ để tra nghĩa">
              <div class="tele-sanc-sub-drag-pill">⋮⋮ Phụ đề Song ngữ (Chạm từ để tra &amp; lưu SM-2)</div>
              <div id="teleSancSubOrigLine" class="tele-sanc-sub-orig">Chọn hoặc dán link video YouTube bên trên để bắt đầu</div>
              <div id="teleSancSubTransLine" class="tele-sanc-sub-trans">Hỗ trợ kéo thả tự do, phóng to &amp; nhận link Chia sẻ trực tiếp từ app YouTube</div>
            </div>

            <!-- POPUP TRA TỪ TỨC THÌ KHI CHẠM PHỤ ĐỀ -->
            <div id="teleSancWordPopup" class="tele-sanc-word-popup hidden"></div>
          </div>

          <div class="tele-sanc-controls-strip">
            <button type="button" id="teleSancBack5Btn" class="outline-action-btn">⏪ -5s</button>
            <button type="button" id="teleSancPlayPauseBtn" class="emerald-action-btn">▶ Phát</button>
            <button type="button" id="teleSancFwd5Btn" class="outline-action-btn">+5s ⏩</button>
            <button type="button" id="teleSancLoopCueBtn" class="outline-action-btn" title="Lặp lại câu thoại hiện tại">🔁 Lặp câu</button>
            <button type="button" id="teleSancBlindBtn" class="outline-action-btn" title="Làm mờ phụ đề gốc để luyện nghe">🙈 Blind</button>
            <button type="button" id="teleSancFontMinusBtn" class="outline-action-btn">A-</button>
            <button type="button" id="teleSancFontPlusBtn" class="outline-action-btn">A+</button>
            <select id="teleSancSpeedSelect" class="quick-world-select" style="width:78px;">
              <option value="0.75">0.75x</option>
              <option value="1" selected>1.0x</option>
              <option value="1.25">1.25x</option>
              <option value="1.5">1.5x</option>
            </select>
            <select id="teleSancTrackSelect" class="quick-world-select" style="max-width:136px;">
              <option value="-1">CC Mặc định</option>
            </select>
          </div>

          <div id="teleSancVideoStatus" class="tele-sanc-status-line">💡 Mẹo: Trong app YouTube trên điện thoại, bấm "Chia sẻ -> Tele Language" để mở thẳng video kèm phụ đề song ngữ!</div>

          <div class="tele-sanc-transcript-card">
            <div class="tele-sanc-transcript-head">
              <strong>📜 Danh sách Câu thoại Song ngữ (Chạm để tua)</strong>
              <button type="button" id="teleSancResetSubPosBtn" class="outline-action-btn" style="height:28px;padding:0 10px;font-size:11.5px;">↺ Đặt lại vị trí Sub</button>
            </div>
            <div id="teleSancTranscriptList" class="tele-sanc-transcript-list"></div>
          </div>
        </div>
      </div>

      <!-- MODE 2: SMART FOREIGN WEB & NEWS READER -->
      <div id="teleSancWebPane" class="tele-sanc-pane hidden">
        <div class="tele-sanc-search-bar">
          <button type="button" id="teleSancWebBackBtn" class="icon-square-btn" title="Quay lại trang trước">←</button>
          <input type="url" id="teleSancWebUrlInput" class="form-control" placeholder="Nhập địa chỉ báo nước ngoài (bbc.com, wikipedia.org) hoặc từ khóa..." />
          <button type="button" id="teleSancWebGoBtn" class="emerald-action-btn">Đi tới</button>
        </div>

        <div id="teleSancWebBookmarks" class="tele-sanc-chip-shelf"></div>

        <div class="tele-sanc-web-toolbar">
          <button type="button" id="teleSancWebBilingualBtn" class="emerald-action-btn" style="font-size:12px;padding:0 12px;height:34px;">📖 Dịch Song ngữ trang</button>
          <button type="button" id="teleSancWebSolveQuizBtn" class="outline-action-btn" style="font-size:12px;padding:0 12px;height:34px;">🧠 Giải phần bôi đen</button>
          <span id="teleSancWebStatus" class="tele-sanc-web-status">Sẵn sàng lướt web kèm Linh vật tra từ nổi.</span>
        </div>

        <div class="tele-sanc-web-frame-wrap">
          <iframe id="teleSancWebIframe" class="tele-sanc-web-iframe" title="Tele Language Smart Web Reader"></iframe>
        </div>
      </div>
    `;

    mainScroll.appendChild(sectionEl);

    ytIframeEl = sectionEl.querySelector('#teleSancYtIframe');
    subBoxEl = sectionEl.querySelector('#teleSancFloatingSubBox');
    subOrigLineEl = sectionEl.querySelector('#teleSancSubOrigLine');
    subTransLineEl = sectionEl.querySelector('#teleSancSubTransLine');
    transcriptListEl = sectionEl.querySelector('#teleSancTranscriptList');
    videoStatusEl = sectionEl.querySelector('#teleSancVideoStatus');
    trackSelectEl = sectionEl.querySelector('#teleSancTrackSelect');
    wordPopupEl = sectionEl.querySelector('#teleSancWordPopup');
    webFrameEl = sectionEl.querySelector('#teleSancWebIframe');
    webUrlInputEl = sectionEl.querySelector('#teleSancWebUrlInput');
    webStatusEl = sectionEl.querySelector('#teleSancWebStatus');

    attachSubtitleTouchGestures(subBoxEl);

    // Populate curated YouTube chips
    const ytShelf = sectionEl.querySelector('#teleSancSampleShelf');
    CURATED_YT_LESSONS.forEach((ls) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tele-sanc-video-chip';
      btn.innerHTML = `<span class="badge">${escapeHtml(ls.level)}</span><span>${escapeHtml(ls.title)}</span>`;
      btn.addEventListener('click', () => loadYouTubeVideo(ls.id));
      ytShelf?.appendChild(btn);
    });

    // Populate Web Reader bookmarks
    const webShelf = sectionEl.querySelector('#teleSancWebBookmarks');
    WEB_BOOKMARKS.forEach((bm) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tele-sanc-video-chip';
      btn.textContent = bm.label;
      btn.addEventListener('click', () => loadUrlInWebReader(bm.url, true));
      webShelf?.appendChild(btn);
    });

    // Mode switcher
    sectionEl.querySelectorAll('.tele-sanc-mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = btn.dataset.sancmode;
        if (m === 'drawer') {
          openQuickDrawer('sidepanel');
          return;
        }
        switchSanctuaryInternalMode(m);
      });
    });

    // Video controls
    const ytInp = sectionEl.querySelector('#teleSancYtInput');
    sectionEl.querySelector('#teleSancYtLoadBtn')?.addEventListener('click', () => {
      if (ytInp?.value?.trim()) loadYouTubeVideo(ytInp.value.trim());
    });
    ytInp?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && ytInp.value.trim()) loadYouTubeVideo(ytInp.value.trim());
    });

    sectionEl.querySelector('#teleSancPlayPauseBtn')?.addEventListener('click', () => {
      sendYtCommand(state.videoPlaying ? 'pauseVideo' : 'playVideo');
    });
    sectionEl.querySelector('#teleSancBack5Btn')?.addEventListener('click', () => {
      sendYtCommand('seekTo', [Math.max(0, state.currentTimeSec - 5), true]);
    });
    sectionEl.querySelector('#teleSancFwd5Btn')?.addEventListener('click', () => {
      sendYtCommand('seekTo', [state.currentTimeSec + 5, true]);
    });
    sectionEl.querySelector('#teleSancLoopCueBtn')?.addEventListener('click', (e) => {
      state.loopCurrentCue = !state.loopCurrentCue;
      e.currentTarget.classList.toggle('active', state.loopCurrentCue);
      e.currentTarget.textContent = state.loopCurrentCue ? '🔁 Đang lặp' : '🔁 Lặp câu';
    });
    sectionEl.querySelector('#teleSancBlindBtn')?.addEventListener('click', (e) => {
      state.blindSub = !state.blindSub;
      e.currentTarget.classList.toggle('active', state.blindSub);
      subOrigLineEl?.classList.toggle('blind-blur', state.blindSub);
    });
    sectionEl.querySelector('#teleSancFontMinusBtn')?.addEventListener('click', () => {
      state.subFontSize = Math.max(13, state.subFontSize - 2);
      subBoxEl?.style.setProperty('--sanc-sub-size', `${state.subFontSize}px`);
    });
    sectionEl.querySelector('#teleSancFontPlusBtn')?.addEventListener('click', () => {
      state.subFontSize = Math.min(36, state.subFontSize + 2);
      subBoxEl?.style.setProperty('--sanc-sub-size', `${state.subFontSize}px`);
    });
    sectionEl.querySelector('#teleSancResetSubPosBtn')?.addEventListener('click', () => {
      state.subOffsetX = 0;
      state.subOffsetY = 0;
      state.subFontSize = 19;
      if (subBoxEl) {
        subBoxEl.style.transform = 'translate3d(0, 0, 0)';
        subBoxEl.style.setProperty('--sanc-sub-size', '19px');
      }
    });
    sectionEl.querySelector('#teleSancSpeedSelect')?.addEventListener('change', (e) => {
      const rate = Number(e.target.value) || 1.0;
      state.playbackRate = rate;
      sendYtCommand('setPlaybackRate', [rate]);
    });
    trackSelectEl?.addEventListener('change', () => {
      const idx = Number(trackSelectEl.value);
      loadYouTubeVideo(state.activeVideoId, idx);
    });

    // Web Reader controls
    sectionEl.querySelector('#teleSancWebGoBtn')?.addEventListener('click', () => {
      if (webUrlInputEl?.value?.trim()) loadUrlInWebReader(webUrlInputEl.value.trim(), true);
    });
    webUrlInputEl?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && webUrlInputEl.value.trim()) loadUrlInWebReader(webUrlInputEl.value.trim(), true);
    });
    sectionEl.querySelector('#teleSancWebBackBtn')?.addEventListener('click', () => {
      const prev = state.webHistory.pop();
      if (prev) loadUrlInWebReader(prev, false);
    });
    sectionEl.querySelector('#teleSancWebBilingualBtn')?.addEventListener('click', () => {
      triggerWebReaderShortcut('bilingual');
    });
    sectionEl.querySelector('#teleSancWebSolveQuizBtn')?.addEventListener('click', () => {
      openQuickDrawer('sidepanel', getActiveSelectedText());
    });

    return sectionEl;
  }

  function switchSanctuaryInternalMode(mode) {
    state.mode = mode === 'web' ? 'web' : 'video';
    if (!sectionEl) return;
    sectionEl.querySelectorAll('.tele-sanc-mode-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.sancmode === state.mode);
    });
    sectionEl.querySelector('#teleSancVideoPane')?.classList.toggle('hidden', state.mode !== 'video');
    sectionEl.querySelector('#teleSancWebPane')?.classList.toggle('hidden', state.mode !== 'web');

    if (state.mode === 'web' && webFrameEl && !webFrameEl.srcdoc) {
      loadUrlInWebReader(state.webCurrentUrl, false);
    } else if (state.mode === 'video' && ytIframeEl && ytIframeEl.src === 'about:blank') {
      loadYouTubeVideo(state.activeVideoId);
    }
  }

  function activateSanctuaryTab(initialMode = '', targetPayload = '') {
    const sec = ensureSanctuarySectionMounted();
    if (!sec) return;
    state.active = true;
    document.body.classList.add('tele-sanctuary-active');

    // Ẩn các hub-section khác để hiển thị Sanctuary gọn sạch
    document.querySelectorAll('#mainContentScroll > section').forEach((el) => {
      if (el === sec) el.classList.remove('hidden');
      else el.classList.add('hidden');
    });
    const subtabBar = document.getElementById('pillarSubtabBar');
    if (subtabBar) subtabBar.classList.add('hidden');

    document.querySelectorAll('#sidebarNavMenu .sb-nav-item').forEach((b) => {
      b.classList.toggle('active', b.dataset.pillar === 'sanctuary');
    });

    if (initialMode === 'web') {
      switchSanctuaryInternalMode('web');
      if (targetPayload) loadUrlInWebReader(targetPayload, true);
    } else if (initialMode === 'video') {
      switchSanctuaryInternalMode('video');
      if (targetPayload) loadYouTubeVideo(targetPayload);
    } else {
      switchSanctuaryInternalMode(state.mode);
    }

    window.dispatchEvent(new CustomEvent('teleSanctuaryStateChanged', { detail: { active: true } }));
  }

  function deactivateSanctuaryTab() {
    if (!state.active) return;
    state.active = false;
    document.body.classList.remove('tele-sanctuary-active');
    if (sectionEl) sectionEl.classList.add('hidden');
    const subtabBar = document.getElementById('pillarSubtabBar');
    if (subtabBar) subtabBar.classList.remove('hidden');
    sendYtCommand('pauseVideo');
    window.dispatchEvent(new CustomEvent('teleSanctuaryStateChanged', { detail: { active: false } }));
  }

  function openExternalUrlInSanctuary(url) {
    const str = String(url || '').trim();
    if (!str) return;
    const ytId = extractYouTubeId(str);
    if (ytId || /youtube\.com|youtu\.be/i.test(str)) {
      activateSanctuaryTab('video', ytId || str);
    } else {
      activateSanctuaryTab('web', str);
    }
  }

  function canWebReaderGoBack() {
    return state.active && state.mode === 'web' && state.webHistory.length > 0;
  }

  function goBackInWebReader() {
    const prev = state.webHistory.pop();
    if (prev) {
      loadUrlInWebReader(prev, false);
      return true;
    }
    return false;
  }

  function handleTabMessage(msg) {
    if (!msg || typeof msg !== 'object') return { ok: false };
    if (msg.type === 'GET_PAGE_SELECTION' || msg.type === 'GRAB_ACTIVE_SELECTION') {
      const sel = getActiveSelectedText();
      return { ok: true, text: sel, selection: sel, url: getActiveUrl() };
    }
    if (msg.type === 'TOGGLE_BILINGUAL_PAGE') {
      triggerWebReaderShortcut('bilingual');
      return { ok: true };
    }
    return { ok: true };
  }

  function getActiveUrl() {
    if (state.active) {
      return state.mode === 'video'
        ? `https://www.youtube.com/watch?v=${state.activeVideoId}`
        : state.webCurrentUrl;
    }
    return window.location.href;
  }

  window.addEventListener('teleOpenQuickDrawer', (ev) => {
    const mode = ev.detail?.mode || 'sidepanel';
    const text = ev.detail?.text || '';
    openQuickDrawer(mode, text);
  });

  document.addEventListener('DOMContentLoaded', () => {
    bindYtPostMessageListener();
    ensureQuickDrawerMounted();
    ensureSanctuarySectionMounted();

    // Tái kích hoạt nút Side Panel trên Top Bar để mở Quick Drawer
    const topSpBtn = document.getElementById('topOpenSidePanelBtn');
    if (topSpBtn) {
      topSpBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openQuickDrawer('sidepanel');
      });
    }
  });

  root.TeleCore.AndroidSanctuary = {
    activateSanctuaryTab,
    deactivateSanctuaryTab,
    openExternalUrlInSanctuary,
    loadYouTubeVideo,
    loadUrlInWebReader,
    openQuickDrawer,
    closeQuickDrawer,
    isQuickDrawerOpen: () => state.quickDrawerOpen,
    isSanctuaryActive: () => state.active,
    canWebReaderGoBack,
    goBackInWebReader,
    saveWordDirectlyToSm2,
    handleTabMessage,
    getActiveUrl,
    getActiveSelectedText
  };
})();
