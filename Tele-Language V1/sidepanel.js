/*! Tele Language v5.6.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
document.addEventListener('DOMContentLoaded', async () => {
  if (!TeleCore?.CopyrightGuard?.enforceRuntimeSeal || !(await TeleCore.CopyrightGuard.enforceRuntimeSeal())) return;

  const DAY_MS = 24 * 60 * 60 * 1000;
  const { safeStorageGet, safeStorageSet, safeSendMessage } = globalThis.TeleCore?.Storage || {};

  const spThemeToggleBtn = document.getElementById('spThemeToggleBtn');
  const spAutoPauseToggleBtn = document.getElementById('spAutoPauseToggleBtn');
  let spSubConfig = TeleCore.Schema.createDefaultSubtitleStyleConfig();
  const spLogoutQuickBtn = document.getElementById('spLogoutQuickBtn');
  const spOpenWorkspaceBtn = document.getElementById('spOpenWorkspaceBtn');
  const spFullHubBtn = document.getElementById('spFullHubBtn');
  const spOpenIpaBtn = document.getElementById('spOpenIpaBtn');
  const spActiveHostLabel = document.getElementById('spActiveHostLabel');
  const tabBtns = document.querySelectorAll('.sp-tab');
  const views = document.querySelectorAll('.sp-view');
  const spDueBadge = document.getElementById('spDueBadge');
  const spPageCntBadge = document.getElementById('spPageCntBadge');
  const spTargetLangSelect = document.getElementById('spTargetLangSelect');
  const spGrabSelectionBtn = document.getElementById('spGrabSelectionBtn');
  const spLookupInput = document.getElementById('spLookupInput');
  const spRunLookupBtn = document.getElementById('spRunLookupBtn');
  const spRunQuizSolveBtn = document.getElementById('spRunQuizSolveBtn');
  const spLookupResultMount = document.getElementById('spLookupResultMount');
  const spSm2StageMount = document.getElementById('spSm2StageMount');
  const spGrabForParaBtn = document.getElementById('spGrabForParaBtn');
  const spParaInput = document.getElementById('spParaInput');
  const spRunStructureBtn = document.getElementById('spRunStructureBtn');
  const spRunParaphraseBtn = document.getElementById('spRunParaphraseBtn');
  const spParaResultMount = document.getElementById('spParaResultMount');
  const spCurrentDomainTitle = document.getElementById('spCurrentDomainTitle');
  const spToggleScopeBtn = document.getElementById('spToggleScopeBtn');
  const spExportPageCsvBtn = document.getElementById('spExportPageCsvBtn');
  const spQuickSaveSelectionBtn = document.getElementById('spQuickSaveSelectionBtn');
  const spPageVocabListMount = document.getElementById('spPageVocabListMount');

  const spLanguageFlagMount = document.getElementById('spLanguageFlagMount');
  let currentTheme = 'light';
  let deskConfig = TeleCore.Schema.createDefaultDeskCustomization();
  let userProfile = TeleCore.Schema.createDefaultLearningProfile();
  let activeTabKey = 'lookup_quiz';
  let vocabList = [];

  function getActiveLang() {
    return TeleCore.LearningTracks?.normalizeLanguageId?.(userProfile?.studyLanguage || 'en') || 'en';
  }
  function getActiveLangMeta() {
    return TeleCore.LearningTracks?.getLanguageMeta?.(getActiveLang()) || {
      id: 'en', code: 'EN', nameVi: 'Tiếng Anh', shortNameVi: 'Anh', ttsLang: 'en-US', voiceAccent: 'en-US', phoneticsBadge: '44 IPA'
    };
  }
  function getScopedVocabList() {
    const lang = getActiveLang();
    return vocabList.filter((v) => (v?.lang || v?.studyLanguage || 'en') === lang);
  }
  async function handleSidePanelLanguageSwitch(nextLangId) {
    const nextLang = TeleCore.LearningTracks?.normalizeLanguageId?.(nextLangId) || 'en';
    if (nextLang === getActiveLang()) return;
    if (TeleCore.Schema?.switchProfileLanguage) {
      userProfile = TeleCore.Schema.switchProfileLanguage(userProfile, nextLang);
    } else {
      userProfile.studyLanguage = nextLang;
    }
    const meta = getActiveLangMeta();
    if (TeleCore.VoiceStudio?.updateVoicePrefs && meta?.voiceAccent) {
      await TeleCore.VoiceStudio.updateVoicePrefs({ accent: meta.voiceAccent });
    }
    sm2Cursor = 0;
    sm2Flipped = false;
    await safeStorageSet({ userLearningProfile: userProfile });
    safeSendMessage?.({ type: 'REFRESH_BADGE' });
    syncSidePanelLanguageUI();
    syncCountsAndViews();
  }
  function syncSidePanelLanguageUI() {
    const lang = getActiveLang();
    const meta = getActiveLangMeta();
    if (spLanguageFlagMount && TeleCore.LearningTracks?.renderLanguageFlagSwitcher) {
      TeleCore.LearningTracks.renderLanguageFlagSwitcher(spLanguageFlagMount, {
        activeLang: lang,
        profile: userProfile,
        variant: 'compact',
        onSelectLanguage: handleSidePanelLanguageSwitch
      });
    }
    if (spOpenIpaBtn) {
      spOpenIpaBtn.textContent = `${meta.phoneticsBadge || 'Phát âm'} ↗`;
    }
    if (spParaInput) {
      spParaInput.placeholder = `Dán từ/cụm từ hoặc câu ${meta.nameVi} cần giải thích ngữ pháp hoặc viết lại nâng cấp...`;
    }
    if (spLookupInput) {
      spLookupInput.placeholder = `Nhập từ vựng ${meta.nameVi} cần tra HOẶC dán đề bài trắc nghiệm nhiều câu để giải trọn bộ...`;
    }
  }
  function buildSpAudioButtons(wordText, explicitLang = '') {
    const wLang = explicitLang || TeleCore.DeepDict?.detectWordLanguage?.(wordText, getActiveLang()) || getActiveLang();
    if (wLang === 'en') {
      return [
        el('button', { type: 'button', className: 'sp-mini-outline', text: '🔊 UK', onClick: (e) => { e.stopPropagation(); speakAccent(wordText, 'en-GB'); } }),
        el('button', { type: 'button', className: 'sp-mini-outline', text: '🔊 US', onClick: (e) => { e.stopPropagation(); speakAccent(wordText, 'en-US'); } })
      ];
    }
    const meta = TeleCore.LearningTracks?.getLanguageMeta?.(wLang) || getActiveLangMeta();
    return [
      el('button', { type: 'button', className: 'sp-mini-outline', text: `🔊 Nghe (${meta.code || wLang.toUpperCase()})`, onClick: (e) => { e.stopPropagation(); speakAccent(wordText, meta.ttsLang || wLang); } })
    ];
  }
  let activeWebHost = '';
  let activeWebUrl = '';
  let showAllSavedInTab4 = false;
  let sm2Flipped = false;
  let sm2Cursor = 0;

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

  function safeReplaceChildren(target, ...nodes) {
    if (!target) return;
    target.replaceChildren();
    nodes.forEach((item) => {
      if (item === null || item === undefined || typeof item === 'boolean' || item === '') return;
      if (Array.isArray(item)) {
        item.forEach((sub) => {
          if (sub instanceof Node) target.appendChild(sub);
        });
      } else if (item instanceof Node) {
        target.appendChild(item);
      } else if (typeof item === 'string' || typeof item === 'number') {
        target.appendChild(document.createTextNode(String(item)));
      }
    });
  }

  function speakAccent(text, accent = 'en-US') {
    if (!text) return;
    if (globalThis.TeleCore?.VoiceStudio?.speak) {
      globalThis.TeleCore.VoiceStudio.speak(String(text), { lang: accent });
    }
  }


  function syncSpAutoPauseBtn() {
    if (!spAutoPauseToggleBtn) return;
    const on = Boolean(spSubConfig?.autoPauseSuggestEnabled);
    spAutoPauseToggleBtn.textContent = on ? '⏸ i+1: Bật' : '⏸ i+1: Tắt';
    spAutoPauseToggleBtn.style.borderColor = on ? '#10B981' : '';
  }
  spAutoPauseToggleBtn?.addEventListener('click', async () => {
    const latest = await safeStorageGet(['subtitleStyleConfig']);
    const base = TeleCore.Schema.ensureValidSubtitleConfig(latest?.subtitleStyleConfig || spSubConfig);
    spSubConfig = { ...base, autoPauseSuggestEnabled: !base.autoPauseSuggestEnabled };
    syncSpAutoPauseBtn();
    await safeStorageSet({ subtitleStyleConfig: spSubConfig });
  });
  safeStorageGet(['subtitleStyleConfig']).then((r) => {
    if (r?.subtitleStyleConfig) {
      spSubConfig = TeleCore.Schema.ensureValidSubtitleConfig(r.subtitleStyleConfig);
      syncSpAutoPauseBtn();
    }
  });
  chrome.storage?.onChanged?.addListener?.((changes, area) => {
    if (area === 'local' && changes.subtitleStyleConfig) {
      spSubConfig = TeleCore.Schema.ensureValidSubtitleConfig(changes.subtitleStyleConfig.newValue);
      syncSpAutoPauseBtn();
    }
  });

  function renderSidePanelMascot() {
    const mount = document.getElementById('spMascotMount');
    if (!mount || !globalThis.TeleCore?.Mascot?.mountMascot) return;
    const variant = globalThis.TeleCore.Mascot.resolveActiveMascotVariant
      ? globalThis.TeleCore.Mascot.resolveActiveMascotVariant(deskConfig, 'studio-indigo')
      : (deskConfig?.mascotOverride && deskConfig.mascotOverride !== 'auto' ? deskConfig.mascotOverride : 'puff');
    globalThis.TeleCore.Mascot.mountMascot(mount, {
      variant,
      expression: 'idle',
      outfit: deskConfig?.mascotOutfit || 'none',
      size: 28,
      eyeFollow: true,
      bounceOnClick: true,
      soundOnClick: false
    });
  }

  async function applyTheme(theme) {
    currentTheme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (spThemeToggleBtn) {
      spThemeToggleBtn.innerHTML = currentTheme === 'dark'
        ? '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
        : '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/></svg>';
    }
    renderSidePanelMascot();
    if (TeleCore.ThemeWorlds?.applyWorkspaceTheme) {
      await TeleCore.ThemeWorlds.applyWorkspaceTheme(deskConfig, currentTheme, { skipWeather: true });
    }
  }

  function isCardDue(item, now = Date.now()) {
    if (!item || item.mastered) return false;
    if (typeof item.nextReviewAt === 'number' && !Number.isNaN(item.nextReviewAt)) {
      return item.nextReviewAt <= 0 || now >= item.nextReviewAt;
    }
    return true;
  }

  async function queryActiveBrowserTabContext() {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tab) return { selection: '', hostname: '', url: '' };
      let hostname = '';
      try {
        const u = new URL(tab.url || '');
        if (/^https?:$/.test(u.protocol)) hostname = u.hostname.replace(/^www\./, '');
      } catch {}
      activeWebHost = hostname;
      activeWebUrl = tab.url || '';
      spActiveHostLabel.textContent = hostname ? `Đang mở: ${hostname}` : 'Sẵn sàng đồng bộ trình duyệt';
      spCurrentDomainTitle.textContent = !showAllSavedInTab4 && hostname ? hostname : 'Tất cả từ vừa lưu gần đây';
      if (tab.id && /^https?:\/\//i.test(tab.url || '')) {
        const resp = await new Promise((resolve) => {
          chrome.tabs.sendMessage(tab.id, { type: 'GET_ACTIVE_SELECTION_AND_URL' }, (r) => {
            if (chrome.runtime.lastError) resolve(null);
            else resolve(r);
          });
        });
        if (resp?.ok) {
          return { selection: resp.selection || '', hostname, url: resp.url || tab.url || '' };
        }
      }
      return { selection: '', hostname, url: tab.url || '' };
    } catch {
      return { selection: '', hostname: '', url: '' };
    }
  }

  async function saveWordQuickToSm2(wordObj) {
    const store = await safeStorageGet(['vocabList', 'studyActivityDays']);
    if (store?.__storageReadFailed__) return null;
    const list = Array.isArray(store.vocabList) ? [...store.vocabList] : [];
    const cleanW = String(wordObj.word || '').trim();
    if (!cleanW) return null;
    const itemLang = wordObj.lang || TeleCore.DeepDict?.detectWordLanguage?.(cleanW, getActiveLang()) || getActiveLang();
    const entry = {
      id: `sp_${itemLang}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      deckId: `sidepanel_saved_${itemLang}`,
      deckName: activeWebHost ? `Từ trang ${activeWebHost} (${itemLang.toUpperCase()})` : `Lưu từ Side Panel (${itemLang.toUpperCase()})`,
      lang: itemLang,
      studyLanguage: itemLang,
      word: cleanW,
      translation: wordObj.translation || cleanW,
      allMeanings: wordObj.allMeanings || wordObj.translation || cleanW,
      phonetic: wordObj.phonetic || '',
      pos: wordObj.pos || wordObj.grammarTag || 'Vocabulary',
      grammarTag: wordObj.grammarTag || 'Vocabulary',
      cefrLevel: wordObj.cefrLevel || 'B1',
      context: wordObj.context || cleanW,
      url: activeWebUrl || '',
      pageHostname: activeWebHost || '',
      sourceType: 'web',
      mastered: false,
      reviewCount: 0,
      repetitions: 0,
      interval: 0,
      easeFactor: 2.5,
      nextReviewAt: 0,
      createdAt: new Date().toISOString()
    };
    const filtered = list.filter((v) => !((v.lang || 'en') === itemLang && String(v.word || '').toLowerCase() === cleanW.toLowerCase()));
    filtered.unshift(entry);
    const days = { ...(store.studyActivityDays || {}) };
    const today = globalThis.TeleCore.Schema.getTodayIsoKey();
    days[today] = (Number(days[today]) || 0) + 1;
    vocabList = filtered;
    await safeStorageSet({ vocabList: filtered, vocabClearedIntentionally: false, studyActivityDays: days });
    syncCountsAndViews();
    return entry;
  }

  async function executeSidePanelLookup() {
    const raw = spLookupInput.value.trim();
    if (!raw) return;
    if (globalThis.TeleCore?.LemmaQuiz?.detectQuizQuestion?.(raw)) {
      executeSidePanelQuizSolve(false);
      return;
    }

    const compact = raw.replace(/\s+/g, ' ').trim();
    const lem = globalThis.TeleCore?.LemmaQuiz?.resolveEnglishLemma
      ? globalThis.TeleCore.LemmaQuiz.resolveEnglishLemma(compact)
      : { lemma: compact, isInflected: false, correctedTypo: '' };
    const headword = !compact.includes(' ') && (lem.isInflected || lem.correctedTypo) ? lem.lemma : compact;

    safeReplaceChildren(
      spLookupResultMount,
      el('div', { className: 'sp-card', text: '⏳ Đang tra nghĩa thông dụng, phiên âm IPA & Họ từ...' })
    );

    const tl = spTargetLangSelect.value || 'vi';
    const [baseRes, deepRes] = await Promise.all([
      safeSendMessage({ type: 'TRANSLATE_TEXT', text: headword, selectedRaw: compact, context: '', targetLang: tl }),
      compact.split(/\s+/).length <= 4
        ? safeSendMessage({ type: 'DEEP_WORD_LOOKUP', text: headword, selectedRaw: compact, context: '', targetLang: tl })
        : Promise.resolve(null)
    ]);

    if (!baseRes?.ok) {
      safeReplaceChildren(
        spLookupResultMount,
        el('div', { className: 'sp-card', style: 'color:#EF4444;', text: baseRes?.error || 'Không thể kết nối dịch thuật.' })
      );
      return;
    }

    const effectiveWord = baseRes.didYouMean || headword;
    const saveBtn = el('button', {
      type: 'button',
      className: 'sp-mini-outline',
      style: 'background:var(--accent);color:#fff;border-color:var(--accent);',
      text: '+ Lưu SM-2',
      onClick: async () => {
        await saveWordQuickToSm2({
          word: effectiveWord,
          translation: baseRes.translatedText || effectiveWord,
          phonetic: baseRes.phonetic || '',
          pos: baseRes.pos || baseRes.grammarTag || 'Vocabulary',
          grammarTag: baseRes.grammarTag || 'Vocabulary',
          cefrLevel: baseRes.cefrLevel || 'B1',
          context: compact
        });
        saveBtn.textContent = '✓ Đã lưu';
      }
    });

    const typoBanner = baseRes.didYouMean && baseRes.didYouMean.toLowerCase() !== compact.toLowerCase()
      ? el('div', {
          style: 'display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;border-radius:9px;background:rgba(245,158,11,0.14);border:1px solid rgba(245,158,11,0.45);font-size:12px;'
        }, [
          el('span', {}, ['✨ Đã tự sửa chính tả thành: ', el('strong', { text: baseRes.didYouMean })]),
          el('button', {
            type: 'button',
            className: 'sp-mini-outline',
            text: 'Điền chuẩn',
            onClick: () => {
              spLookupInput.value = baseRes.didYouMean;
              executeSidePanelLookup();
            }
          })
        ])
      : null;

    const groupsBlock = Array.isArray(baseRes.rankedGroups) && baseRes.rankedGroups.length > 0
      ? el('div', { style: 'display:flex;flex-direction:column;gap:4px;' },
          baseRes.rankedGroups.slice(0, 4).map((g) =>
            el('div', { style: 'display:flex;align-items:baseline;gap:6px;font-size:12.2px;color:var(--text-soft);' }, [
              el('span', { className: 'sp-badge', text: g.pos || 'Nghĩa' }),
              el('span', { text: (g.meanings || []).join(', ') })
            ])
          )
        )
      : null;

    const deepDom = deepRes?.ok && globalThis.TeleCore?.DeepDict?.createDeepDetailDom
      ? globalThis.TeleCore.DeepDict.createDeepDetailDom(deepRes, {
          onSpeak: (w) => speakAccent(w, getActiveLangMeta().ttsLang || 'en-US'),
          onLookupWord: (nextW) => {
            spLookupInput.value = nextW;
            executeSidePanelLookup();
          }
        })
      : null;

    safeReplaceChildren(
      spLookupResultMount,
      el('div', { className: 'sp-card' }, [
        typoBanner,
        el('div', { className: 'sp-row-between' }, [
          el('div', { style: 'display:flex;align-items:baseline;gap:6px;flex-wrap:wrap;' }, [
            el('strong', { style: 'font-size:18px;color:var(--text);', text: effectiveWord }),
            lem.isInflected && effectiveWord.toLowerCase() !== compact.toLowerCase()
              ? el('span', { className: 'sp-badge', text: `từ gốc của: ${compact}` })
              : null,
            baseRes.phonetic
              ? el('span', {
                  style: 'font-size:12px;color:var(--muted);',
                  text: baseRes.phonetic.startsWith('/') ? baseRes.phonetic : `/${baseRes.phonetic}/`
                })
              : null
          ]),
          saveBtn
        ]),
        el('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;' }, [
          ...buildSpAudioButtons(effectiveWord),
          el('span', { className: 'sp-badge', text: `${baseRes.cefrLevel || 'B1'} · ${baseRes.pos || baseRes.grammarTag || 'Từ vựng'}` })
        ]),
        el('div', { style: 'font-size:16px;font-weight:800;color:var(--accent);', text: baseRes.translatedText }),
        groupsBlock,
        deepDom
      ])
    );
  }

  // Item 7: Render all numbered questions (`Câu 1`, `Câu 2`, `Câu 3`...) cleanly inside Side Panel
  async function executeSidePanelQuizSolve(forceAI = false) {
    const raw = spLookupInput.value.trim();
    if (!raw) return;
    safeReplaceChildren(
      spLookupResultMount,
      el('div', {
        className: 'sp-card',
        text: forceAI
          ? '⏳ AI Coach đang suy luận từng bước (Chain-of-Thought) cho toàn bộ đề bài...'
          : '⏳ Đang bóc tách tất cả câu hỏi & loại trừ phương án bẫy...'
      })
    );

    const res = await safeSendMessage({ type: 'SOLVE_QUIZ_QUESTION', text: raw, forceAI });
    if (!res?.ok) {
      safeReplaceChildren(
        spLookupResultMount,
        el('div', { className: 'sp-card', style: 'color:#EF4444;', text: res?.error || 'Hãy dán câu hỏi trắc nghiệm hoặc bài tập cần giải.' })
      );
      return;
    }

    const questionItems = Array.isArray(res.questions) && res.questions.length > 0
      ? res.questions
      : [
          {
            number: 1,
            questionLabel: 'Câu 1',
            questionSnippet: res.stem || '',
            bestOptionKey: res.bestOptionKey || '',
            bestAnswerText: res.bestAnswerText || '',
            grammarRuleTitle: res.grammarRuleTitle || '',
            clueAnalysisVi: res.clueAnalysisVi || '',
            explanationVi: res.explanationVi || '',
            distractorReasons: res.distractorReasons || []
          }
        ];

    const headerBanner = questionItems.length >= 2
      ? el('div', {
          className: 'sp-card',
          style: 'padding:9px 12px;flex-direction:row;align-items:center;justify-content:space-between;'
        }, [
          el('strong', { style: 'font-size:12.8px;color:var(--accent);', text: `📋 Kết quả giải ${questionItems.length} câu hỏi` }),
          res.usedAI ? el('span', { className: 'sp-badge', text: 'AI CoT Verified' }) : null
        ])
      : null;

    const cards = questionItems.map((q, idx) => {
      const label = q.questionLabel || `Câu ${q.number || idx + 1}`;
      const requiresAi = Boolean(q.needsAI || !q.bestOptionKey);
      const ansText = !requiresAi && q.bestOptionKey && q.bestOptionKey !== 'Đáp án' && q.bestOptionKey !== 'Gợi ý'
        ? `${q.bestOptionKey}. ${q.bestAnswerText || ''}`
        : (q.bestAnswerText || q.bestOptionKey || '');

      return el('div', { className: 'sp-card' }, [
        el('div', { className: 'sp-row-between' }, [
          el('span', {
            style: 'padding:2px 9px;border-radius:999px;background:var(--accent);color:#fff;font-size:11.5px;font-weight:800;',
            text: label
          }),
          q.grammarRuleTitle ? el('span', { className: 'sp-badge', text: q.grammarRuleTitle }) : null
        ]),
        q.questionSnippet
          ? el('div', { style: 'font-size:12.2px;font-weight:650;color:var(--text-soft);', text: q.questionSnippet })
          : null,
        el('div', {
          style: requiresAi
            ? 'padding:9px 11px;border-radius:10px;background:rgba(245,158,11,0.14);border:1.5px solid #F59E0B;font-weight:800;font-size:12.8px;color:var(--text);'
            : 'padding:9px 11px;border-radius:10px;background:rgba(16,185,129,0.14);border:1.5px solid #10B981;font-weight:800;font-size:13.8px;color:var(--text);'
        }, [
          requiresAi
            ? '⚠️ Cần kết nối AI (Gemini / OpenAI) để phân tích ngữ cảnh & chốt đáp án chính xác'
            : `✅ Đáp án đúng: ${ansText}`
        ]),
        q.clueAnalysisVi
          ? el('div', { style: 'font-size:12.2px;color:var(--text-soft);', text: `🔍 Dấu hiệu / Dẫn chứng: ${q.clueAnalysisVi}` })
          : null,
        q.explanationVi
          ? el('div', { style: 'font-size:12.4px;color:var(--text);', text: `💡 Giải thích: ${q.explanationVi}` })
          : null,
        ...(q.distractorReasons || []).map((d) =>
          el('div', {
            style: 'padding:6px 9px;border-radius:8px;background:var(--bg-elevated);border:1px solid var(--border);font-size:11.8px;color:var(--text-soft);'
          }, [
            el('strong', { style: 'color:#EF4444;', text: `✕ ${d.key}${d.text ? `. ${d.text}` : ''}: ` }),
            el('span', { text: d.reasonVi })
          ])
        )
      ]);
    });

    const aiUpgradeBtn = !res.usedAI
      ? el('button', {
          type: 'button',
          className: 'sp-btn secondary',
          text: questionItems.length >= 2
            ? `✨ Giải suy luận chuyên sâu cả ${questionItems.length} câu bằng AI Coach`
            : '✨ Giải suy luận chuyên sâu bằng AI Coach',
          onClick: () => executeSidePanelQuizSolve(true)
        })
      : null;

    safeReplaceChildren(spLookupResultMount, headerBanner, cards, aiUpgradeBtn);
  }

  function renderSm2QuickTab() {
    const dueCards = getScopedVocabList().filter((v) => isCardDue(v));
    if (!dueCards.length) {
      safeReplaceChildren(
        spSm2StageMount,
        el('div', { className: 'sp-card', style: 'text-align:center;padding:24px 16px;' }, [
          el('div', { style: 'font-size:28px;', text: '🎉' }),
          el('strong', { style: 'font-size:15px;', text: 'Bạn đã ôn hết thẻ đến hạn hôm nay!' }),
          el('p', { style: 'font-size:12.5px;color:var(--muted);', text: 'Hãy click đúp từ mới trên trang Web để lưu thêm hoặc mở Studio học bộ từ mới.' }),
          el('button', {
            type: 'button',
            className: 'sp-btn primary',
            style: 'margin-top:6px;',
            text: 'Mở Kho Thẻ Toàn Màn Hình ↗',
            onClick: () => chrome.tabs.create({ url: chrome.runtime.getURL('flashcards.html?nav=vocab_ipa') })
          })
        ])
      );
      return;
    }

    const cardItem = dueCards[sm2Cursor % dueCards.length];
    const rateCard = async (rating) => {
      let ef = Number(cardItem.easeFactor) || 2.5;
      let reps = Number(cardItem.repetitions) || 0;
      let interval = Number(cardItem.interval) || 0;
      if (rating === 'again') {
        reps = 0;
        interval = 0;
        ef = Math.max(1.3, ef - 0.2);
        cardItem.nextReviewAt = Date.now() + 10 * 60 * 1000;
      } else {
        if (rating === 'hard') {
          interval = Math.max(1, Math.round((interval || 1) * 1.2));
          ef = Math.max(1.3, ef - 0.15);
        } else if (rating === 'good') {
          interval = reps === 0 ? 1 : reps === 1 ? 3 : Math.round(interval * ef);
        } else {
          interval = reps === 0 ? 4 : Math.round((interval || 2) * ef * 1.3);
          ef += 0.15;
        }
        reps += 1;
        cardItem.nextReviewAt = Date.now() + interval * DAY_MS;
      }
      cardItem.easeFactor = Number(ef.toFixed(2));
      cardItem.repetitions = reps;
      cardItem.interval = interval;
      cardItem.reviewCount = (Number(cardItem.reviewCount) || 0) + 1;
      await safeStorageSet({ vocabList });
      await safeSendMessage({
        type: 'RECORD_LEARNING_OUTCOME',
        isCorrect: rating !== 'again',
        skill: 'vocab',
        wordItem: cardItem,
        source: 'sidepanel_sm2',
        bonusXp: 8
      });
      sm2Flipped = false;
      syncCountsAndViews();
    };

    const cardFace = el(
      'div',
      {
        className: 'sp-fc-box',
        onClick: () => {
          sm2Flipped = !sm2Flipped;
          renderSm2QuickTab();
        }
      },
      !sm2Flipped
        ? [
            el('span', { className: 'sp-badge', text: `Còn ${dueCards.length} thẻ cần ôn · ${cardItem.cefrLevel || 'B1'}` }),
            el('div', { className: 'sp-fc-word', text: cardItem.word }),
            cardItem.phonetic ? el('div', { style: 'color:var(--muted);font-size:13px;', text: cardItem.phonetic }) : null,
            cardItem.context ? el('p', { style: 'font-size:12.5px;color:var(--text-soft);margin-top:4px;', text: `“${cardItem.context}”` }) : null,
            el('div', { style: 'display:flex;gap:6px;margin-top:8px;' }, buildSpAudioButtons(cardItem.word, cardItem.lang || getActiveLang())),
            el('span', { style: 'font-size:11px;color:var(--muted);margin-top:6px;', text: 'Bấm vào thẻ để lật xem nghĩa' })
          ]
        : [
            el('span', { className: 'sp-badge', text: cardItem.grammarTag || 'Vocabulary' }),
            el('div', { className: 'sp-fc-meaning', text: cardItem.translation }),
            cardItem.nuanceNote ? el('p', { style: 'font-size:12px;color:var(--text-soft);', text: cardItem.nuanceNote }) : null,
            el('span', { style: 'font-size:11px;color:var(--muted);margin-top:6px;', text: 'Chọn mức độ nhớ bên dưới:' })
          ]
    );

    const ratingBar = el(
      'div',
      { className: 'sp-rate-grid' },
      [
        ['again', 'Chưa nhớ', '10p'],
        ['hard', 'Hơi khó', '1 ngày'],
        ['good', 'Nhớ tốt', '3 ngày'],
        ['easy', 'Rất dễ', '7 ngày']
      ].map(([rKey, lbl, sub]) =>
        el(
          'button',
          {
            type: 'button',
            className: 'sp-rate-btn',
            onClick: () => rateCard(rKey)
          },
          [el('strong', { text: lbl }), el('small', { text: sub })]
        )
      )
    );

    safeReplaceChildren(spSm2StageMount, cardFace, ratingBar);
  }

  async function runStructureInSidePanel(explicitScope = 'auto', forceAI = false) {
    const txt = spParaInput.value.trim();
    if (!txt) return;
    const wc = txt.split(/\s+/).filter(Boolean).length;
    const scope = explicitScope === 'auto' ? (wc <= 7 && !/[.!?]$/.test(txt) ? 'selection' : 'sentence') : explicitScope;

    safeReplaceChildren(
      spParaResultMount,
      el('div', {
        className: 'sp-card',
        text: scope === 'selection'
          ? `⏳ Đang phân tích ngữ pháp đúng cụm «${txt}»...`
          : '⏳ Đang tách mệnh đề ngữ pháp toàn câu...'
      })
    );

    const res = await safeSendMessage({
      type: 'ANALYZE_GRAMMAR_STRUCTURE',
      text: txt,
      selectedText: txt,
      context: txt,
      scope,
      forceAI,
      targetLang: 'vi'
    });

    if (!res?.ok) {
      safeReplaceChildren(spParaResultMount, el('div', { className: 'sp-card', style: 'color:#EF4444;', text: res?.error || 'Lỗi phân tích.' }));
      return;
    }

    safeReplaceChildren(
      spParaResultMount,
      el('div', { className: 'sp-card' }, [
        res.translated ? el('div', { style: 'font-weight:750;color:var(--accent);', text: `“${res.translated}”` }) : null,
        el('div', { style: 'font-size:12.5px;font-weight:800;', text: `📐 ${res.sentenceType}` }),
        res.structureFormula ? el('div', { style: 'font-size:12px;color:var(--accent);', text: `🔹 Cấu trúc: ${res.structureFormula}` }) : null,
        ...(res.grammarNotes || []).map((n) => el('div', { style: 'font-size:12.2px;color:var(--text-soft);', text: `• ${n}` })),
        ...(res.chunks || []).map((c) =>
          el('div', {
            style: 'display:flex;justify-content:space-between;align-items:center;padding:6px 9px;border-radius:8px;background:var(--bg-elevated);border:1px solid var(--border);font-size:12px;'
          }, [
            el('strong', { style: 'color:var(--accent);', text: `${c.phrase}${c.meaning ? ` → ${c.meaning}` : ''}` }),
            el('span', { className: 'sp-badge', text: c.cefr || c.tag || 'B1' })
          ])
        ),
        !res.usedAI
          ? el('button', {
              type: 'button',
              className: 'sp-btn secondary',
              text: '✨ Phân tích sâu bằng AI Coach',
              onClick: () => runStructureInSidePanel(scope, true)
            })
          : null
      ])
    );
  }

  async function runParaphraseInSidePanel() {
    const txt = spParaInput.value.trim();
    if (!txt) return;
    safeReplaceChildren(spParaResultMount, el('div', { className: 'sp-card', text: '⏳ Đang viết lại câu theo 3 phong cách B2–C1...' }));
    const res = await safeSendMessage({ type: 'AI_PARAPHRASE_SENTENCE', text: txt });
    if (!res?.ok) {
      safeReplaceChildren(spParaResultMount, el('div', { className: 'sp-card', style: 'color:#EF4444;', text: res?.error || 'Lỗi Paraphrase.' }));
      return;
    }
    const styles = [
      ['🎓 Văn phong Học thuật / Trang trọng', res.academic],
      ['💬 Giao tiếp tự nhiên', res.natural],
      ['⚡ Ngắn gọn súc tích', res.concise]
    ];
    safeReplaceChildren(
      spParaResultMount,
      el('div', { className: 'sp-card' }, [
        res.meaningVi ? el('div', { style: 'font-size:12.2px;color:var(--muted);', text: `Nghĩa gốc: ${res.meaningVi}` }) : null,
        ...styles.map(([lbl, sent]) =>
          el('div', {
            style: 'padding:9px 11px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border);display:flex;flex-direction:column;gap:4px;'
          }, [
            el('div', { className: 'sp-row-between' }, [
              el('span', { className: 'sp-kicker', text: lbl }),
              el('button', { type: 'button', className: 'sp-link-btn', text: '🔊 Nghe', onClick: () => speakAccent(sent, getActiveLangMeta().ttsLang || 'en-US') })
            ]),
            el('div', { style: 'font-size:13px;font-weight:650;color:var(--text);', text: sent })
          ])
        ),
        el('div', { style: 'font-size:11.8px;color:var(--muted);', text: `💡 ${res.keyChangesVi}` })
      ])
    );
  }

  function getPageFilteredVocab() {
    const scoped = getScopedVocabList();
    if (showAllSavedInTab4 || !activeWebHost) return scoped.slice(0, 40);
    return scoped.filter((v) => {
      const u = String(v.url || '').toLowerCase();
      const h = String(v.pageHostname || '').toLowerCase();
      return h.includes(activeWebHost.toLowerCase()) || u.includes(activeWebHost.toLowerCase());
    });
  }

  function renderPageVocabTab() {
    const items = getPageFilteredVocab();
    spCurrentDomainTitle.textContent = !showAllSavedInTab4 && activeWebHost
      ? `${activeWebHost} (${items.length} từ)`
      : `Gần đây (${items.length} từ)`;
    if (!items.length) {
      safeReplaceChildren(
        spPageVocabListMount,
        el('div', { className: 'sp-card', style: 'text-align:center;color:var(--muted);padding:20px 14px;' }, [
          `Chưa có từ nào lưu trên ${activeWebHost || 'trang này'}. Hãy nhấp đúp 1 từ bất kỳ trên trang và bấm "+ Lưu SM-2"!`
        ])
      );
      return;
    }
    safeReplaceChildren(
      spPageVocabListMount,
      items.map((item) =>
        el('div', { className: 'sp-card', style: 'padding:11px 13px;gap:4px;' }, [
          el('div', { className: 'sp-row-between' }, [
            el('div', { style: 'display:flex;align-items:baseline;gap:6px;' }, [
              el('strong', { style: 'font-size:14.5px;color:var(--text);', text: item.word }),
              item.phonetic ? el('span', { style: 'font-size:11.5px;color:var(--muted);', text: item.phonetic }) : null
            ]),
            el('div', { style: 'display:flex;gap:4px;' }, [
              el('button', { type: 'button', className: 'sp-mini-outline', style: 'height:23px;padding:0 6px;font-size:10.5px;', text: '🔊', onClick: () => speakAccent(item.word, getActiveLangMeta().ttsLang || 'en-US') }),
              el('span', { className: 'sp-badge', text: item.cefrLevel || 'B1' })
            ])
          ]),
          el('div', { style: 'font-size:13px;font-weight:750;color:var(--accent);', text: item.translation }),
          item.context && item.context.toLowerCase() !== item.word.toLowerCase()
            ? el('div', { style: 'font-size:11.8px;color:var(--muted);', text: `“${item.context}”` })
            : null
        ])
      )
    );
  }

  function syncCountsAndViews() {
    const scoped = getScopedVocabList();
    const dueCnt = scoped.filter((v) => isCardDue(v)).length;
    spDueBadge.textContent = String(dueCnt);
    const spStatTotalWords = document.getElementById('spStatTotalWords');
    const spStatDueToday = document.getElementById('spStatDueToday');
    const spStatRetentionPct = document.getElementById('spStatRetentionPct');
    const spStatStudyMins = document.getElementById('spStatStudyMins');
    if (spStatTotalWords) spStatTotalWords.textContent = String(scoped.length);
    if (spStatDueToday) spStatDueToday.textContent = String(dueCnt);
    if (spStatRetentionPct) {
      const reviewed = scoped.filter((v) => (Number(v.reviewCount) || 0) > 0);
      const retained = reviewed.filter((v) => v.mastered || (Number(v.interval) || 0) >= 1);
      const pct = reviewed.length > 0 ? Math.round((retained.length / reviewed.length) * 100) : 100;
      spStatRetentionPct.textContent = `${pct}%`;
    }
    TeleCore.Storage.safeStorageGet(['userLearningProfile', 'dailyStudySession']).then((st) => {
      if (!spStatStudyMins) return;
      const profMins = Math.max(0, Number(st?.userLearningProfile?.totalStudyMinutes) || 0);
      const sessMins = Math.max(0, Math.floor((Number(st?.dailyStudySession?.elapsedSeconds) || 0) / 60));
      const totalM = profMins + sessMins;
      spStatStudyMins.textContent = totalM >= 60 ? `${(totalM / 60).toFixed(1)}h` : `${totalM}p`;
    });
    const pageMatches = activeWebHost
      ? scoped.filter((v) => String(v.url || '').toLowerCase().includes(activeWebHost.toLowerCase())).length
      : scoped.length;
    spPageCntBadge.textContent = String(pageMatches);
    if (activeTabKey === 'sm2_quick') renderSm2QuickTab();
    if (activeTabKey === 'page_vocab') renderPageVocabTab();
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTabKey = btn.dataset.sptab;
      tabBtns.forEach((b) => b.classList.toggle('active', b === btn));
      views.forEach((v) => v.classList.toggle('active', v.id === `sptab-${activeTabKey}`));
      syncCountsAndViews();
    });
  });

  spThemeToggleBtn.addEventListener('click', async () => {
    const next = currentTheme === 'dark' ? 'light' : 'dark';
    await applyTheme(next);
    await safeStorageSet({ theme: next });
  });

  spOpenWorkspaceBtn.addEventListener('click', () => {
    chrome.tabs.create({ url: chrome.runtime.getURL('flashcards.html') });
  });
  spFullHubBtn.addEventListener('click', () => {
    chrome.tabs.create({ url: chrome.runtime.getURL('flashcards.html') });
  });
  spOpenIpaBtn.addEventListener('click', () => {
    chrome.tabs.create({ url: chrome.runtime.getURL('flashcards.html?nav=ipa') });
  });
  document.getElementById('spOpenTtsStudioBtn')?.addEventListener('click', async () => {
    const ctx = await queryActiveBrowserTabContext();
    if (ctx.selection && ctx.selection.trim()) {
      await safeStorageSet({ teleTtsIncomingText: ctx.selection.trim() });
    }
    chrome.tabs.create({ url: chrome.runtime.getURL('flashcards.html?nav=tts_studio') });
  });
  spTargetLangSelect.addEventListener('change', () => {
    safeStorageSet({ targetLang: spTargetLangSelect.value });
  });

  spGrabSelectionBtn.addEventListener('click', async () => {
    const ctx = await queryActiveBrowserTabContext();
    if (ctx.selection) {
      spLookupInput.value = ctx.selection;
      if (globalThis.TeleCore?.LemmaQuiz?.detectQuizQuestion?.(ctx.selection)) {
        executeSidePanelQuizSolve(false);
      } else {
        executeSidePanelLookup();
      }
    } else {
      spLookupInput.focus();
    }
  });

  spRunLookupBtn.addEventListener('click', executeSidePanelLookup);
  spRunQuizSolveBtn.addEventListener('click', () => executeSidePanelQuizSolve(false));
  spLookupInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      if (globalThis.TeleCore?.LemmaQuiz?.detectQuizQuestion?.(spLookupInput.value)) {
        executeSidePanelQuizSolve(false);
      } else {
        executeSidePanelLookup();
      }
    }
  });

  spGrabForParaBtn.addEventListener('click', async () => {
    const ctx = await queryActiveBrowserTabContext();
    if (ctx.selection) {
      spParaInput.value = ctx.selection;
      runStructureInSidePanel('auto', false);
    }
  });

  spRunStructureBtn.addEventListener('click', () => runStructureInSidePanel('auto', false));
  spRunParaphraseBtn.addEventListener('click', runParaphraseInSidePanel);

  spToggleScopeBtn.addEventListener('click', () => {
    showAllSavedInTab4 = !showAllSavedInTab4;
    spToggleScopeBtn.textContent = showAllSavedInTab4 ? 'Chỉ trang này' : 'Xem toàn bộ';
    renderPageVocabTab();
  });

  spExportPageCsvBtn.addEventListener('click', () => {
    const items = getPageFilteredVocab();
    if (!items.length || !globalThis.TeleCore?.Portability?.buildAnkiQuizletCsvString) return;
    const csv = globalThis.TeleCore.Portability.buildAnkiQuizletCsvString(items);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const u = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = u;
    a.download = `tele-sidepanel-vocab-${globalThis.TeleCore.Schema.getTodayIsoKey()}.csv`;
    a.click();
    URL.revokeObjectURL(u);
  });

  spQuickSaveSelectionBtn.addEventListener('click', async () => {
    const ctx = await queryActiveBrowserTabContext();
    if (!ctx.selection) {
      spQuickSaveSelectionBtn.textContent = '⚠ Hãy bôi đen 1 từ trên trang Web trước';
      setTimeout(() => { spQuickSaveSelectionBtn.textContent = '+ Lưu nhanh từ đang bôi đen trên trang vào SM-2'; }, 1800);
      return;
    }
    const compact = ctx.selection.replace(/\s+/g, ' ').trim();
    const lem = globalThis.TeleCore?.LemmaQuiz?.resolveEnglishLemma?.(compact);
    const word = lem?.isInflected && !compact.includes(' ') ? lem.lemma : compact;
    const tr = await safeSendMessage({ type: 'TRANSLATE_TEXT', text: word, selectedRaw: compact, context: '', targetLang: 'vi' });
    await saveWordQuickToSm2({
      word,
      translation: tr?.translatedText || word,
      phonetic: tr?.phonetic || '',
      pos: tr?.pos || 'Vocabulary',
      grammarTag: tr?.grammarTag || 'Vocabulary',
      cefrLevel: tr?.cefrLevel || 'B1',
      context: compact
    });
    spQuickSaveSelectionBtn.textContent = `✓ Đã lưu «${word}»!`;
    setTimeout(() => { spQuickSaveSelectionBtn.textContent = '+ Lưu nhanh từ đang bôi đen trên trang vào SM-2'; }, 1600);
  });

  async function reloadSidePanelAccountState() {
    const fresh = await safeStorageGet(['theme', 'targetLang', 'vocabList', 'deskCustomization', 'userLearningProfile']);
    deskConfig = TeleCore.Schema.ensureValidDesk(fresh.deskCustomization);
    userProfile = TeleCore.Schema.ensureValidProfile(fresh.userLearningProfile);
    await applyTheme(fresh.theme || 'light');
    if (fresh.targetLang) spTargetLangSelect.value = fresh.targetLang;
    vocabList = Array.isArray(fresh.vocabList) ? fresh.vocabList : [];
    sm2Cursor = 0;
    sm2Flipped = false;
    syncSidePanelLanguageUI();
    await queryActiveBrowserTabContext();
    syncCountsAndViews();
  }

  function wipeSidePanelStateOnLogout() {
    vocabList = [];
    sm2Cursor = 0;
    sm2Flipped = false;
    if (spLookupInput) spLookupInput.value = '';
    if (spParaInput) spParaInput.value = '';
    spLookupResultMount?.replaceChildren();
    spParaResultMount?.replaceChildren();
    spSm2StageMount?.replaceChildren();
    spPageVocabListMount?.replaceChildren();
    syncCountsAndViews();
  }

  spLogoutQuickBtn?.addEventListener('click', async () => {
    spLogoutQuickBtn.disabled = true;
    await safeSendMessage({ type: 'CLOUD_AUTH_LOGOUT' });
    spLogoutQuickBtn.disabled = false;
  });

  if (TeleCore.AccountSync?.mountAuthGate) {
    await TeleCore.AccountSync.mountAuthGate({
      onAuthenticated: async () => {
        await reloadSidePanelAccountState();
      },
      onLoggedOut: () => {
        wipeSidePanelStateOnLogout();
      }
    });
  }

  await reloadSidePanelAccountState();

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local') return;
    if (changes.deskCustomization) {
      deskConfig = TeleCore.Schema.ensureValidDesk(changes.deskCustomization.newValue);
      applyTheme(currentTheme);
    }
    if (changes.theme) applyTheme(changes.theme.newValue);
    if (changes.vocabList) {
      vocabList = Array.isArray(changes.vocabList.newValue) ? changes.vocabList.newValue : [];
      syncCountsAndViews();
    }
    if (changes.userLearningProfile) {
      userProfile = TeleCore.Schema.ensureValidProfile(changes.userLearningProfile.newValue);
      sm2Cursor = 0;
      sm2Flipped = false;
      syncSidePanelLanguageUI();
      syncCountsAndViews();
    }
  });

  chrome.tabs?.onActivated?.addListener(async () => {
    await queryActiveBrowserTabContext();
    syncCountsAndViews();
  });

  chrome.tabs?.onUpdated?.addListener(async (_tabId, changeInfo) => {
    if (changeInfo.status === 'complete') {
      await queryActiveBrowserTabContext();
      syncCountsAndViews();
    }
  });
});
