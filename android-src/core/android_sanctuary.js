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
    { id: '8S0FDjFBj8o', level: 'A2', title: 'Julian Treasure: How to speak so that people want to listen', dur: '09:58' },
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
    mode: 'video',
    activeVideoId: 'arj7oStGLkU',
    activeVideoTitle: 'Tim Urban: Inside the mind of a master procrastinator',
    videoPlaying: false,
    currentTimeSec: 0,
    durationSec: 0,
    playbackRate: 1.0,
    loopCurrentCue: false,
    blindSub: false,
    freeDragSub: false,
    cues: [],
    tracks: [],
    selectedTrackIndex: -1,
    activeCueIndex: -1,
    translationsMap: new Map(),
    prefetchInFlight: new Set(),
    subFontSize: 18,
    subOffsetX: 0,
    subOffsetY: 0,
    webCurrentUrl: 'https://en.m.wikipedia.org/wiki/Language_acquisition',
    webHistory: [],
    webSelectedText: '',
    quickDrawerOpen: false,
    quickDrawerMode: 'sidepanel'
  };

  let sectionEl = null;
  let playerStageEl = null;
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
      if (root.Capacitor?.getPlatform?.() === 'ios' && h?.impact) h.impact({ style: 'LIGHT' }).catch(() => {});
      else if (h?.vibrate) h.vibrate({ duration: 10 }).catch(() => {});
      else if (navigator.vibrate) navigator.vibrate(10);
    } catch {}
  }

  function sendYtCommand(func, args = []) {
    if (!ytIframeEl || !ytIframeEl.contentWindow) return;
    try {
      ytIframeEl.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
    } catch {}
  }

  function bindYtPostMessageListener() {
    window.addEventListener('message', (ev) => {
      if (!ev.data) return;
      if (typeof ev.data === 'object' && ev.data.__teleWebReaderSelection !== undefined) {
        state.webSelectedText = String(ev.data.__teleWebReaderSelection || '').trim();
        return;
      }
      if (typeof ev.data === 'object' && ev.data.__teleWebReaderNavigate) {
        loadUrlInWebReader(ev.data.__teleWebReaderNavigate, true);
        return;
      }
      if (typeof ev.data !== 'string' || !ev.data.startsWith('{')) return;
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
            if (playBtn) playBtn.textContent = state.videoPlaying ? '⏸ Dừng' : '▶ Phát';
          }
          if (msg.info.videoData?.title) state.activeVideoTitle = msg.info.videoData.title;
        } else if (msg.event === 'onReady') {
          registerYtListening();
        }
      } catch {}
    });
  }

  function registerYtListening() {
    if (!ytIframeEl || !ytIframeEl.contentWindow) return;
    try {
      ytIframeEl.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), '*');
    } catch {}
  }

  // Dịch trực tiếp 1 câu ưu tiên cao (<100ms) qua Google GTX để không bao giờ kẹt ở "Đang dịch câu thoại..."
  async function translateSingleCueFast(cueIdx) {
    const cue = state.cues[cueIdx];
    if (!cue || !cue.text) return;
    const key = `${state.activeVideoId}::${cueIdx}`;
    if (state.translationsMap.has(key)) return;

    try {
      const cfg = await chrome.storage.local.get(['targetLang']);
      const tl = cfg?.targetLang || 'vi';
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(tl)}&dt=t&q=${encodeURIComponent(cue.text)}`;
      const r = await fetch(url);
      if (r.ok) {
        const data = await r.json();
        const tr = Array.isArray(data?.[0]) ? data[0].map((p) => p?.[0] || '').join('').trim() : '';
        if (tr) {
          state.translationsMap.set(key, tr);
          const rowVi = transcriptListEl?.querySelector(`[data-cue-vi="${cueIdx}"]`);
          if (rowVi) rowVi.textContent = tr;
          if (state.activeCueIndex === cueIdx && subTransLineEl) {
            subTransLineEl.textContent = tr;
          }
        }
      }
    } catch {}
  }

  async function prefetchSubtitleTranslations(startIdx, count = 14) {
    if (!state.cues.length) return;
    const endIdx = Math.min(state.cues.length, startIdx + count);
    const pendingIndices = [];

    for (let i = Math.max(0, startIdx); i < endIdx; i++) {
      const c = state.cues[i];
      if (!c || !c.text) continue;
      const key = `${state.activeVideoId}::${i}`;
      if (!state.translationsMap.has(key) && !state.prefetchInFlight.has(key)) {
        state.prefetchInFlight.add(key);
        pendingIndices.push(i);
      }
    }
    if (!pendingIndices.length) return;

    try {
      const cfg = await chrome.storage.local.get(['targetLang']);
      const tl = cfg?.targetLang || 'vi';
      // Dịch song song trực tiếp qua GTX siêu tốc, không bị trộn dòng
      await Promise.all(
        pendingIndices.map(async (cueIdx) => {
          const key = `${state.activeVideoId}::${cueIdx}`;
          try {
            const text = state.cues[cueIdx]?.text || '';
            const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(tl)}&dt=t&q=${encodeURIComponent(text)}`;
            const r = await fetch(url);
            if (r.ok) {
              const data = await r.json();
              const tr = Array.isArray(data?.[0]) ? data[0].map((p) => p?.[0] || '').join('').trim() : '';
              if (tr) {
                state.translationsMap.set(key, tr);
                const rowVi = transcriptListEl?.querySelector(`[data-cue-vi="${cueIdx}"]`);
                if (rowVi) rowVi.textContent = tr;
                if (state.activeCueIndex === cueIdx && subTransLineEl) {
                  subTransLineEl.textContent = tr;
                }
              }
            }
          } finally {
            state.prefetchInFlight.delete(key);
          }
        })
      );
    } catch {
      pendingIndices.forEach((cueIdx) => state.prefetchInFlight.delete(`${state.activeVideoId}::${cueIdx}`));
    }
  }

  async function loadYouTubeVideo(videoIdOrUrl, trackIndex = -1) {
    const vid = extractYouTubeId(videoIdOrUrl);
    if (!vid) {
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
      const originQuery = /^https?:\/\//i.test(window.location.origin) ? `&origin=${encodeURIComponent(window.location.origin)}` : '';
      const embedUrl = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(vid)}?enablejsapi=1&playsinline=1&cc_load_policy=0&iv_load_policy=3&modestbranding=1&rel=0${originQuery}`;
      ytIframeEl.src = embedUrl;
      clearInterval(ytPollTimer);
      ytPollTimer = setInterval(registerYtListening, 1000);
      setTimeout(() => clearInterval(ytPollTimer), 9000);
    }

    if (videoStatusEl) videoStatusEl.textContent = '⏳ Đang trích xuất phụ đề gốc & dịch song ngữ...';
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
        if (videoStatusEl) videoStatusEl.textContent = `⚠️ ${res?.error || 'Video chưa có phụ đề công khai CC.'}`;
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
        videoStatusEl.textContent = `✅ Đã nạp ${state.cues.length} câu phụ đề (${res.language || 'en'}) • Chụm 2 ngón phóng to hoặc bấm "Kéo tự do" để di chuyển hộp Sub.`;
      }

      if (state.cues[0]) renderActiveSubtitleCue(0);
      prefetchSubtitleTranslations(0, 20);
    } catch (err) {
      if (videoStatusEl) videoStatusEl.textContent = `⚠️ Lỗi tải phụ đề: ${err?.message || 'Kiểm tra kết nối mạng.'}`;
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
        const shelf = document.getElementById('teleSancSampleShelf');
        if (shelf) {
          shelf.replaceChildren();
          matches.forEach((it) => {
            const chip = document.createElement('button');
            chip.type = 'button';
            chip.className = 'tele-sanc-video-chip';
            chip.innerHTML = `<span class="badge">YT</span><span>${escapeHtml(it.title.slice(0, 52))}</span>`;
            chip.addEventListener('click', () => loadYouTubeVideo(it.id));
            shelf.appendChild(chip);
          });
        }
        await loadYouTubeVideo(matches[0].id);
      } else if (videoStatusEl) {
        videoStatusEl.textContent = 'Không tìm thấy video phù hợp. Hãy dán trực tiếp link YouTube.';
      }
    } catch {
      if (videoStatusEl) videoStatusEl.textContent = 'Hãy dán link YouTube (youtube.com / youtu.be) để bắt đầu.';
    }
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
    const idx = styler?.binarySearchCueIndex
      ? styler.binarySearchCueIndex(state.cues, timeSec, 0.06, 0.18)
      : state.cues.findIndex((c) => timeSec >= c.start - 0.06 && timeSec <= c.end + 0.18);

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
    if (state.translationsMap.has(trKey)) {
      subTransLineEl.textContent = state.translationsMap.get(trKey);
    } else {
      subTransLineEl.textContent = '⋯';
      translateSingleCueFast(cueIdx);
      prefetchSubtitleTranslations(cueIdx + 1, 10);
    }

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
      boxEl.style.transform = state.freeDragSub
        ? `translate3d(${state.subOffsetX}px, ${state.subOffsetY}px, 0)`
        : 'translate3d(0, 0, 0)';
      boxEl.style.setProperty('--sanc-sub-size', `${state.subFontSize}px`);
    };

    boxEl.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.tele-sanc-sub-word') || e.target.closest('button')) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (activePointers.size === 2) {
        isDragging = false;
        const pts = Array.from(activePointers.values());
        initialPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        initialFontSize = state.subFontSize;
        try { boxEl.setPointerCapture(e.pointerId); } catch {}
      } else if (activePointers.size === 1 && state.freeDragSub) {
        isDragging = true;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        baseOffsetX = state.subOffsetX;
        baseOffsetY = state.subOffsetY;
        try { boxEl.setPointerCapture(e.pointerId); } catch {}
      }
    });

    boxEl.addEventListener('pointermove', (e) => {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (activePointers.size === 2 && initialPinchDist > 15) {
        const pts = Array.from(activePointers.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        state.subFontSize = Math.round(Math.min(34, Math.max(13, initialFontSize * (dist / initialPinchDist))));
        applyBoxTransform();
      } else if (activePointers.size === 1 && isDragging && state.freeDragSub) {
        state.subOffsetX = Math.max(-140, Math.min(140, baseOffsetX + (e.clientX - dragStartX)));
        state.subOffsetY = Math.max(-220, Math.min(180, baseOffsetY + (e.clientY - dragStartY)));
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
        <button type="button" class="outline-action-btn" id="sancPopSpeakUsBtn" style="min-height:36px;padding:0 10px;">🔊 US</button>
        <button type="button" class="outline-action-btn" id="sancPopSpeakUkBtn" style="min-height:36px;padding:0 10px;">🔊 UK</button>
        <button type="button" class="emerald-action-btn" id="sancPopSaveSm2Btn" style="min-height:36px;padding:0 12px;">+ Lưu thẻ SM-2</button>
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
        chrome.runtime.sendMessage({ type: 'DEEP_WORD_LOOKUP', text: word, selectedRaw: word, context: sentenceContext }),
        chrome.runtime.sendMessage({ type: 'TRANSLATE_TEXT', text: word, selectedRaw: word, context: sentenceContext })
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
          <div class="tele-sanc-popup-meaning">${escapeHtml(resolvedMeaning || 'Chạm để lưu từ vào kho SM-2')}</div>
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
      saveBtn.textContent = '✓ Đã lưu SM-2!';
    });
  }

  function sanitizeFetchedWebHtml(rawHtml, baseUrl) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(String(rawHtml || ''), 'text/html');
    doc.querySelectorAll('script, noscript, iframe, object, embed, meta[http-equiv]').forEach((n) => n.remove());

    const resolveAttr = (sel, attr) => {
      doc.querySelectorAll(sel).forEach((el) => {
        const val = el.getAttribute(attr);
        if (!val || val.startsWith('data:') || val.startsWith('javascript:') || val.startsWith('#')) return;
        try { el.setAttribute(attr, new URL(val, baseUrl).href); } catch {}
      });
    };
    resolveAttr('img[src], source[src]', 'src');
    resolveAttr('a[href]', 'href');
    resolveAttr('link[rel="stylesheet"][href]', 'href');
    doc.querySelectorAll('img[srcset], source[srcset]').forEach((el) => el.removeAttribute('srcset'));

    const pageTitle = doc.title || baseUrl;
    const articleCandidate = doc.querySelector('article, main, [role="main"], #mw-content-text, .story-body') || doc.body;
    const cleanBodyHtml = articleCandidate ? articleCandidate.innerHTML : (doc.body?.innerHTML || '');
    const appRoot = new URL('./', window.location.href).href;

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
      margin: 0; padding: 0; background: #FAF7F0; color: #1E2433;
      font-family: "Inter", "Noto Sans", -apple-system, sans-serif;
      font-size: 16px; line-height: 1.7; overflow-x: hidden;
    }
    .tele-reader-container { max-width: 740px; margin: 0 auto; padding: 16px 14px 110px; word-wrap: break-word; }
    .tele-reader-source-chip { display: inline-block; padding: 3px 9px; border-radius: 999px; background: #E8EEFF; color: #3649C8; font-size: 11px; font-weight: 700; margin-bottom: 8px; }
    .tele-reader-title { font-size: 20px; line-height: 1.34; font-weight: 800; color: #0F172A; margin: 0 0 14px; }
    .tele-reader-container img { max-width: 100% !important; height: auto !important; border-radius: 10px; }
    .tele-reader-container table { display: block; max-width: 100%; overflow-x: auto; }
  </style>
</head>
<body>
  <article class="tele-reader-container">
    <div class="tele-reader-source-chip">🌐 ${escapeHtml(new URL(baseUrl).hostname)}</div>
    <h1 class="tele-reader-title">${escapeHtml(pageTitle)}</h1>
    <div id="teleReaderArticleBody">${cleanBodyHtml}</div>
  </article>
  <script>
    window.chrome = window.parent.chrome;
    document.addEventListener('selectionchange', () => {
      const sel = String(window.getSelection?.()?.toString() || '').trim();
      window.parent.postMessage({ __teleWebReaderSelection: sel }, '*');
    });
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
      if (/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/.*)?$/i.test(target)) target = `https://${target}`;
      else target = `https://en.m.wikipedia.org/w/index.php?search=${encodeURIComponent(target)}`;
    }
    if (pushHistory && state.webCurrentUrl && state.webCurrentUrl !== target) state.webHistory.push(state.webCurrentUrl);
    state.webCurrentUrl = target;
    if (webUrlInputEl) webUrlInputEl.value = target;
    if (webStatusEl) webStatusEl.textContent = `⏳ Đang tải ${new URL(target).hostname}...`;

    try {
      const resp = await fetch(target, {
        headers: { 'Accept': 'text/html,application/xhtml+xml,*/*;q=0.8', 'Accept-Language': 'en-US,en;q=0.9,vi;q=0.8' }
      });
      const html = await resp.text();
      if (webFrameEl) webFrameEl.srcdoc = sanitizeFetchedWebHtml(html, target);
      if (webStatusEl) webStatusEl.textContent = `✅ Đã mở ${new URL(target).hostname} • Bôi đen từ/câu để dịch & giải đề.`;
    } catch (err) {
      if (webStatusEl) webStatusEl.textContent = `⚠️ Không tải được trang (${err?.message || 'Lỗi mạng'}).`;
    }
  }

  function triggerWebReaderShortcut(actionName) {
    try {
      const win = webFrameEl?.contentWindow;
      if (win && actionName === 'bilingual') {
        win.dispatchEvent(new KeyboardEvent('keydown', { key: 'T', code: 'KeyT', altKey: true, shiftKey: true, bubbles: true }));
      }
    } catch {}
  }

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
              <button type="button" class="tele-qd-tab active" data-qdmode="sidepanel">◫ Tra &amp; Giải đề</button>
              <button type="button" class="tele-qd-tab" data-qdmode="popup">⚡ Điều khiển &amp; Sub</button>
            </div>
            <div class="tele-qd-right-btns">
              <button type="button" class="tele-qd-expand-btn" id="teleQdExpandBtn" title="Mở rộng">⤢</button>
              <button type="button" class="tele-qd-close-btn" id="teleQdCloseBtn" title="Đóng">✕</button>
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
      btn.addEventListener('click', () => openQuickDrawer(btn.dataset.qdmode || 'sidepanel'));
    });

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
      if (deltaY > 0) quickDrawerSheetEl.style.transform = `translate3d(0, ${deltaY}px, 0)`;
      else if (deltaY < -45) quickDrawerSheetEl.classList.add('expanded');
    });
    const finishSheetDrag = () => {
      if (!dragging) return;
      dragging = false;
      quickDrawerSheetEl.style.transition = '';
      quickDrawerSheetEl.style.transform = '';
      if (deltaY > 105) closeQuickDrawer();
    };
    dragHeader?.addEventListener('pointerup', finishSheetDrag);
    dragHeader?.addEventListener('pointercancel', finishSheetDrag);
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
          <button type="button" class="tele-sanc-mode-btn active" data-sancmode="video">🎬 YouTube Sub</button>
          <button type="button" class="tele-sanc-mode-btn" data-sancmode="web">📰 Đọc Báo/Web</button>
          <button type="button" class="tele-sanc-mode-btn" data-sancmode="drawer">◫ Tra &amp; Giải đề</button>
        </div>
      </div>

      <div id="teleSancVideoPane" class="tele-sanc-pane">
        <div class="tele-sanc-search-bar">
          <input type="text" id="teleSancYtInput" class="form-control" placeholder="Dán link YouTube hoặc nhập chủ đề tìm..." />
          <button type="button" id="teleSancYtLoadBtn" class="emerald-action-btn">▶ Phát</button>
        </div>

        <div id="teleSancSampleShelf" class="tele-sanc-chip-shelf"></div>

        <div class="tele-sanc-video-workspace">
          <div id="teleSancPlayerStage" class="tele-sanc-player-stage">
            <div class="tele-sanc-iframe-ratio">
              <iframe
                id="teleSancYtIframe"
                src="about:blank"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowfullscreen
                referrerpolicy="strict-origin-when-cross-origin"
                title="Tele Language YouTube Player"
              ></iframe>
            </div>

            <div id="teleSancFloatingSubBox" class="tele-sanc-sub-box">
              <div class="tele-sanc-sub-toprow">
                <span class="tele-sanc-sub-drag-pill">💬 Chạm từ bất kỳ để tra nghĩa &amp; lưu SM-2</span>
                <button type="button" id="teleSancToggleFreeDragBtn" class="tele-sanc-drag-toggle">📌 Ghim gọn</button>
              </div>
              <div id="teleSancSubOrigLine" class="tele-sanc-sub-orig">Chọn hoặc dán link video YouTube bên trên để bắt đầu</div>
              <div id="teleSancSubTransLine" class="tele-sanc-sub-trans">Hỗ trợ dịch song ngữ tức thì &amp; nhận Chia sẻ trực tiếp từ app YouTube</div>
            </div>

            <div id="teleSancWordPopup" class="tele-sanc-word-popup hidden"></div>
          </div>

          <div class="tele-sanc-controls-strip">
            <button type="button" id="teleSancBack5Btn" class="outline-action-btn">⏪ -5s</button>
            <button type="button" id="teleSancPlayPauseBtn" class="emerald-action-btn">▶ Phát</button>
            <button type="button" id="teleSancFwd5Btn" class="outline-action-btn">+5s ⏩</button>
            <button type="button" id="teleSancLoopCueBtn" class="outline-action-btn">🔁 Lặp câu</button>
            <button type="button" id="teleSancBlindBtn" class="outline-action-btn">🙈 Blind</button>
            <button type="button" id="teleSancFontMinusBtn" class="outline-action-btn">A-</button>
            <button type="button" id="teleSancFontPlusBtn" class="outline-action-btn">A+</button>
            <select id="teleSancSpeedSelect" class="quick-world-select" style="width:74px;">
              <option value="0.75">0.75x</option>
              <option value="1" selected>1.0x</option>
              <option value="1.25">1.25x</option>
              <option value="1.5">1.5x</option>
            </select>
            <select id="teleSancTrackSelect" class="quick-world-select" style="max-width:130px;">
              <option value="-1">CC Mặc định</option>
            </select>
          </div>

          <div id="teleSancVideoStatus" class="tele-sanc-status-line">💡 Mẹo: Trong app YouTube trên điện thoại, bấm "Chia sẻ -> Tele Language" để mở thẳng video kèm phụ đề song ngữ!</div>

          <div class="tele-sanc-transcript-card">
            <div class="tele-sanc-transcript-head">
              <strong>📜 Câu thoại Song ngữ (Chạm để tua)</strong>
            </div>
            <div id="teleSancTranscriptList" class="tele-sanc-transcript-list"></div>
          </div>
        </div>
      </div>

      <div id="teleSancWebPane" class="tele-sanc-pane hidden">
        <div class="tele-sanc-search-bar">
          <button type="button" id="teleSancWebBackBtn" class="icon-square-btn" style="width:42px;height:42px;" title="Quay lại">←</button>
          <input type="url" id="teleSancWebUrlInput" class="form-control" placeholder="Nhập địa chỉ báo (bbc.com, wikipedia.org)..." />
          <button type="button" id="teleSancWebGoBtn" class="emerald-action-btn">Mở</button>
        </div>

        <div id="teleSancWebBookmarks" class="tele-sanc-chip-shelf"></div>

        <div class="tele-sanc-web-toolbar">
          <button type="button" id="teleSancWebBilingualBtn" class="emerald-action-btn" style="font-size:12px;padding:0 12px;height:36px;">📖 Dịch Song ngữ trang</button>
          <button type="button" id="teleSancWebSolveQuizBtn" class="outline-action-btn" style="font-size:12px;padding:0 12px;height:36px;">🧠 Giải phần bôi đen</button>
          <span id="teleSancWebStatus" class="tele-sanc-web-status">Sẵn sàng đọc báo kèm Linh vật tra từ nổi.</span>
        </div>

        <div class="tele-sanc-web-frame-wrap">
          <iframe id="teleSancWebIframe" class="tele-sanc-web-iframe" title="Tele Language Smart Web Reader"></iframe>
        </div>
      </div>
    `;

    mainScroll.appendChild(sectionEl);

    playerStageEl = sectionEl.querySelector('#teleSancPlayerStage');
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

    // Chế độ Ghim gọn / Kéo tự do hộp Phụ đề (tránh vô tình kéo đè lên nút Phát / -5s khi cuộn trang)
    const dragToggleBtn = sectionEl.querySelector('#teleSancToggleFreeDragBtn');
    dragToggleBtn?.addEventListener('click', () => {
      state.freeDragSub = !state.freeDragSub;
      dragToggleBtn.classList.toggle('active', state.freeDragSub);
      dragToggleBtn.textContent = state.freeDragSub ? '✋ Đang kéo tự do' : '📌 Ghim gọn';
      subBoxEl?.classList.toggle('is-free-drag', state.freeDragSub);
      playerStageEl?.classList.toggle('free-drag-sub', state.freeDragSub);
      if (!state.freeDragSub && subBoxEl) {
        state.subOffsetX = 0;
        state.subOffsetY = 0;
        subBoxEl.style.transform = 'translate3d(0, 0, 0)';
      }
    });

    const ytShelf = sectionEl.querySelector('#teleSancSampleShelf');
    CURATED_YT_LESSONS.forEach((ls) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tele-sanc-video-chip';
      btn.innerHTML = `<span class="badge">${escapeHtml(ls.level)}</span><span>${escapeHtml(ls.title)}</span>`;
      btn.addEventListener('click', () => loadYouTubeVideo(ls.id));
      ytShelf?.appendChild(btn);
    });

    const webShelf = sectionEl.querySelector('#teleSancWebBookmarks');
    WEB_BOOKMARKS.forEach((bm) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tele-sanc-video-chip';
      btn.textContent = bm.label;
      btn.addEventListener('click', () => loadUrlInWebReader(bm.url, true));
      webShelf?.appendChild(btn);
    });

    sectionEl.querySelectorAll('.tele-sanc-mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = btn.dataset.sancmode;
        if (m === 'drawer') { openQuickDrawer('sidepanel'); return; }
        switchSanctuaryInternalMode(m);
      });
    });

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
      state.subFontSize = Math.min(34, state.subFontSize + 2);
      subBoxEl?.style.setProperty('--sanc-sub-size', `${state.subFontSize}px`);
    });
    sectionEl.querySelector('#teleSancSpeedSelect')?.addEventListener('change', (e) => {
      const rate = Number(e.target.value) || 1.0;
      state.playbackRate = rate;
      sendYtCommand('setPlaybackRate', [rate]);
    });
    trackSelectEl?.addEventListener('change', () => {
      loadYouTubeVideo(state.activeVideoId, Number(trackSelectEl.value));
    });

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
    sectionEl.querySelector('#teleSancWebBilingualBtn')?.addEventListener('click', () => triggerWebReaderShortcut('bilingual'));
    sectionEl.querySelector('#teleSancWebSolveQuizBtn')?.addEventListener('click', () => openQuickDrawer('sidepanel', getActiveSelectedText()));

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

    if (state.mode === 'web' && webFrameEl && !webFrameEl.srcdoc) loadUrlInWebReader(state.webCurrentUrl, false);
    else if (state.mode === 'video' && ytIframeEl && ytIframeEl.src === 'about:blank') loadYouTubeVideo(state.activeVideoId);
  }

  function activateSanctuaryTab(initialMode = '', targetPayload = '') {
    const sec = ensureSanctuarySectionMounted();
    if (!sec) return;
    state.active = true;
    document.body.classList.add('tele-sanctuary-active');

    const mainScroll = document.getElementById('mainContentScroll');
    if (mainScroll) mainScroll.scrollTop = 0;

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
    if (ytId || /youtube\.com|youtu\.be/i.test(str)) activateSanctuaryTab('video', ytId || str);
    else activateSanctuaryTab('web', str);
  }

  function canWebReaderGoBack() {
    return state.active && state.mode === 'web' && state.webHistory.length > 0;
  }

  function goBackInWebReader() {
    const prev = state.webHistory.pop();
    if (prev) { loadUrlInWebReader(prev, false); return true; }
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
      return state.mode === 'video' ? `https://www.youtube.com/watch?v=${state.activeVideoId}` : state.webCurrentUrl;
    }
    return window.location.href;
  }

  window.addEventListener('teleOpenQuickDrawer', (ev) => {
    openQuickDrawer(ev.detail?.mode || 'sidepanel', ev.detail?.text || '');
  });

  document.addEventListener('DOMContentLoaded', () => {
    bindYtPostMessageListener();
    ensureQuickDrawerMounted();
    ensureSanctuarySectionMounted();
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
