/*! Tele Language v5.5.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__DEEP_DICT_LOADED__) return;
  root.TeleCore.__DEEP_DICT_LOADED__ = true;

  const CEFR_DESCRIPTIONS = {
    A1: { band: 'A1 • Nhập môn', register: 'Từ nền tảng thiết yếu hàng ngày', tone: 'emerald' },
    A2: { band: 'A2 • Sơ cấp', register: 'Giao tiếp sinh hoạt & hội thoại thông dụng', tone: 'emerald' },
    B1: { band: 'B1 • Trung cấp', register: 'Giao tiếp tự nhiên, công việc & du lịch phổ biến', tone: 'blue' },
    B2: { band: 'B2 • Trung cao cấp', register: 'Trọng tâm giao tiếp chuyên nghiệp & học thuật', tone: 'indigo' },
    C1: { band: 'C1 • Cao cấp', register: 'Từ vựng học thuật, báo chí & diễn đạt sắc thái tinh tế', tone: 'amber' },
    C2: { band: 'C2 • Thành thạo', register: 'Văn phong học thuật chuyên sâu & thành ngữ bản xứ nâng cao', tone: 'rose' },
    'HSK 1': { band: 'HSK 1 • Nhập môn', register: 'Từ vựng Hán ngữ giao tiếp cốt lõi hàng ngày', tone: 'emerald' },
    'HSK 2': { band: 'HSK 2 • Sơ cấp', register: 'Hội thoại đời sống & sinh hoạt thông dụng', tone: 'emerald' },
    'HSK 3': { band: 'HSK 3 • Trung cấp', register: 'Giao tiếp xã hội, du lịch & công việc cơ bản', tone: 'blue' },
    'HSK 4': { band: 'HSK 4 • Trung cao cấp', register: 'Thảo luận chuyên đề, công sở & báo chí HSK 4', tone: 'indigo' },
    'HSK 5': { band: 'HSK 5 • Cao cấp', register: 'Ngôn ngữ nghị luận, văn bản học thuật & thành ngữ', tone: 'amber' },
    'HSK 6': { band: 'HSK 6 • Thành thạo', register: 'Văn phong học thuật & diễn đạt tinh tế bản ngữ', tone: 'rose' },
    'TOPIK 1': { band: 'TOPIK 1 • Nhập môn', register: 'Từ vựng tiếng Hàn nền tảng sinh hoạt', tone: 'emerald' },
    'TOPIK 2': { band: 'TOPIK 2 • Sơ cấp', register: 'Giao tiếp đời sống & hội thoại lịch sự thông dụng', tone: 'emerald' },
    'TOPIK 3': { band: 'TOPIK 3 • Trung cấp', register: 'Giao tiếp xã hội, trường học & công sở Hàn Quốc', tone: 'blue' },
    'TOPIK 4': { band: 'TOPIK 4 • Trung cao cấp', register: 'Tin tức, báo cáo công việc & nghị luận TOPIK II', tone: 'indigo' },
    'TOPIK 5': { band: 'TOPIK 5 • Cao cấp', register: 'Từ vựng học thuật, chuyên ngành & quán dụng ngữ', tone: 'amber' },
    'TOPIK 6': { band: 'TOPIK 6 • Thành thạo', register: 'Biểu hiện cao cấp chuẩn bản ngữ Hàn Quốc', tone: 'rose' },
    'JLPT N5': { band: 'JLPT N5 • Nhập môn', register: 'Từ vựng tiếng Nhật căn bản hàng ngày', tone: 'emerald' },
    'JLPT N4': { band: 'JLPT N4 • Sơ trung cấp', register: 'Hội thoại đời sống & giao tiếp lịch sự thông dụng', tone: 'emerald' },
    'JLPT N3': { band: 'JLPT N3 • Trung cấp', register: 'Cầu nối hội thoại tự nhiên, công sở & đọc hiểu', tone: 'blue' },
    'JLPT N2': { band: 'JLPT N2 • Trung cao cấp', register: 'Tiếng Nhật thương mại, kính ngữ & báo chí', tone: 'indigo' },
    'JLPT N1': { band: 'JLPT N1 • Cao cấp', register: 'Ngôn ngữ học thuật, văn học & biểu hiện trang trọng', tone: 'amber' }
  };

  function detectWordLanguage(rawWord, hintLang = 'en') {
    const s = String(rawWord || '').trim();
    if (/[가-힣]/.test(s)) return 'ko';
    if (/[぀-ヿ]/.test(s)) return 'ja';
    if (/[一-鿿]/.test(s)) return hintLang === 'ja' ? 'ja' : 'zh';
    if (/[äöüßÄÖÜ]/.test(s) || /^(der|die|das)\s+[A-ZÄÖÜ]/.test(s)) return 'de';
    return ['en', 'zh', 'ko', 'de', 'ja'].includes(hintLang) ? hintLang : 'en';
  }

  // Vietnamese Orthography Sanitizer — Fixes archaic & misspelled Google Translate `dt=bd` entries
  const VIETNAMESE_GLOSS_FIXES = [
    [/(?<![\p{L}\p{N}])đặc hàng(?![\p{L}\p{N}])/giu, 'đặt hàng'],
    [/(?<![\p{L}\p{N}])sắp đặc(?![\p{L}\p{N}])/giu, 'sắp đặt'],
    [/(?<![\p{L}\p{N}])cho toa(?![\p{L}\p{N}])/giu, 'kê đơn'],
    [/(?<![\p{L}\p{N}])đặc mua(?![\p{L}\p{N}])/giu, 'đặt mua'],
    [/(?<![\p{L}\p{N}])xếp đặc(?![\p{L}\p{N}])/giu, 'xếp đặt'],
    [/(?<![\p{L}\p{N}])lắp đặc(?![\p{L}\p{N}])/giu, 'lắp đặt'],
    [/(?<![\p{L}\p{N}])cài đặc(?![\p{L}\p{N}])/giu, 'cài đặt'],
    [/(?<![\p{L}\p{N}])thiết đặc(?![\p{L}\p{N}])/giu, 'thiết đặt'],
    [/(?<![\p{L}\p{N}])chuẩn đoán(?![\p{L}\p{N}])/giu, 'chẩn đoán'],
    [/(?<![\p{L}\p{N}])bổ xung(?![\p{L}\p{N}])/giu, 'bổ sung'],
    [/(?<![\p{L}\p{N}])xắp xếp(?![\p{L}\p{N}])/giu, 'sắp xếp'],
    [/(?<![\p{L}\p{N}])sữa chữa(?![\p{L}\p{N}])/giu, 'sửa chữa'],
    [/(?<![\p{L}\p{N}])sự nghỉ mát(?![\p{L}\p{N}])/giu, 'kỳ nghỉ']
  ];

  // Archaic/rare dictionary senses to demote to the end when common meanings exist
  const ARCHAIC_OR_RARE_VI_GLOSSES = new Set([
    'huy chương', 'cách ăn mặc', 'ngay', 'cho toa', 'tu dòng', 'phẩm hàm',
    'đạo sắc', 'chiếu chỉ', 'bức thư', 'sự phong chức', 'tước hiệu'
  ]);

  function sanitizeVietnameseGloss(rawStr) {
    if (!rawStr) return '';
    let out = String(rawStr);
    try {
      out = out.normalize('NFC');
    } catch {}
    for (const [regex, replacement] of VIETNAMESE_GLOSS_FIXES) {
      out = out.replace(regex, replacement);
    }
    return out.replace(/\s+/g, ' ').trim();
  }

  // High-frequency everyday core English words where raw dictionary tables often put rare senses first
  const EVERYDAY_CORE_VI_LEXICON = {
    order: {
      cefrLevel: 'A2',
      phonetic: '/ˈɔːr.dər/',
      defaultPrimary: 'đặt hàng, gọi món',
      verbPrimary: 'gọi món, đặt hàng',
      nounPrimary: 'đơn đặt hàng, thứ tự',
      groups: [
        { pos: 'Động từ', meanings: ['gọi món, đặt hàng', 'đặt mua', 'yêu cầu, ra lệnh', 'sắp xếp'] },
        { pos: 'Danh từ', meanings: ['đơn hàng, món đã gọi', 'thứ tự, trật tự', 'mệnh lệnh, yêu cầu'] }
      ]
    },
    book: {
      cefrLevel: 'A1',
      phonetic: '/bʊk/',
      defaultPrimary: 'cuốn sách',
      verbPrimary: 'đặt chỗ, đặt vé',
      nounPrimary: 'cuốn sách',
      groups: [
        { pos: 'Danh từ', meanings: ['cuốn sách, quyển sách', 'sổ ghi chép'] },
        { pos: 'Động từ', meanings: ['đặt trước (phòng, vé, bàn)', 'ghi tên đăng ký'] }
      ]
    },
    run: {
      cefrLevel: 'A1',
      phonetic: '/rʌn/',
      defaultPrimary: 'chạy, vận hành',
      verbPrimary: 'chạy, điều hành, vận hành',
      nounPrimary: 'cuộc chạy, đợt hoạt động',
      groups: [
        { pos: 'Động từ', meanings: ['chạy', 'vận hành, chạy (máy móc/chương trình)', 'điều hành, quản lý'] },
        { pos: 'Danh từ', meanings: ['cuộc chạy bộ', 'chuỗi, đợt kéo dài'] }
      ]
    },
    set: {
      cefrLevel: 'A2',
      phonetic: '/set/',
      defaultPrimary: 'thiết lập, đặt, bộ',
      verbPrimary: 'đặt, cài đặt, thiết lập',
      nounPrimary: 'bộ, tập hợp',
      groups: [
        { pos: 'Động từ', meanings: ['đặt, để', 'thiết lập, cài đặt', 'ấn định (mục tiêu, thời gian)'] },
        { pos: 'Danh từ', meanings: ['bộ, nhóm, tập hợp', 'bối cảnh quay'] },
        { pos: 'Tính từ', meanings: ['cố định, sẵn sàng'] }
      ]
    },
    point: {
      cefrLevel: 'A2',
      phonetic: '/pɔɪnt/',
      defaultPrimary: 'ý chính, điểm, chỉ ra',
      verbPrimary: 'chỉ trỏ, hướng về',
      nounPrimary: 'ý chính, quan điểm, điểm số',
      groups: [
        { pos: 'Danh từ', meanings: ['ý chính, vấn đề cốt lõi', 'điểm, điểm số', 'thời điểm, mức độ'] },
        { pos: 'Động từ', meanings: ['chỉ, trỏ', 'hướng vào'] }
      ]
    },
    right: {
      cefrLevel: 'A1',
      phonetic: '/raɪt/',
      defaultPrimary: 'đúng, bên phải, ngay',
      groups: [
        { pos: 'Tính từ', meanings: ['đúng, chính xác, phù hợp', 'bên phải'] },
        { pos: 'Trạng từ', meanings: ['ngay lập tức, thẳng, đúng'] },
        { pos: 'Danh từ', meanings: ['quyền lợi', 'phía bên phải'] }
      ]
    },
    kind: {
      cefrLevel: 'A1',
      phonetic: '/kaɪnd/',
      defaultPrimary: 'loại, tử tế',
      nounPrimary: 'loại, kiểu, thứ',
      adjPrimary: 'tử tế, tốt bụng',
      groups: [
        { pos: 'Danh từ', meanings: ['loại, kiểu, hạng (a kind of...)'] },
        { pos: 'Tính từ', meanings: ['tử tế, tốt bụng, ân cần'] }
      ]
    },
    mean: {
      cefrLevel: 'A2',
      phonetic: '/miːn/',
      defaultPrimary: 'có nghĩa là, có ý định',
      verbPrimary: 'có nghĩa là, có ý nói',
      adjPrimary: 'keo kiệt, xấu tính, trung bình',
      groups: [
        { pos: 'Động từ', meanings: ['có nghĩa là', 'có ý định, muốn nói'] },
        { pos: 'Tính từ', meanings: ['ích kỷ, xấu tính', 'trung bình (toán học)'] },
        { pos: 'Danh từ', meanings: ['mức trung bình'] }
      ]
    },
    fine: {
      cefrLevel: 'A1',
      phonetic: '/faɪn/',
      defaultPrimary: 'ổn, tốt, tiền phạt',
      adjPrimary: 'ổn, khỏe, tốt đẹp, mịn',
      nounPrimary: 'tiền phạt',
      verbPrimary: 'phạt tiền',
      groups: [
        { pos: 'Tính từ', meanings: ['ổn, tốt, khỏe', 'tinh tế, đẹp, mịn'] },
        { pos: 'Danh từ', meanings: ['tiền phạt'] },
        { pos: 'Động từ', meanings: ['phạt tiền'] }
      ]
    },
    match: {
      cefrLevel: 'A2',
      phonetic: '/mætʃ/',
      defaultPrimary: 'phù hợp, khớp, trận đấu',
      verbPrimary: 'khớp với, hợp với, sánh ngang',
      nounPrimary: 'trận đấu, sự kết hợp ăn ý, que diêm',
      groups: [
        { pos: 'Động từ', meanings: ['khớp với, phù hợp với', 'nối tương ứng'] },
        { pos: 'Danh từ', meanings: ['trận đấu thể thao', 'người/vật hợp đôi', 'que diêm'] }
      ]
    },
    issue: {
      cefrLevel: 'B1',
      phonetic: '/ˈɪʃ.uː/',
      defaultPrimary: 'vấn đề, phát hành',
      nounPrimary: 'vấn đề, chủ đề đáng bàn, số phát hành',
      verbPrimary: 'cấp, ban hành, phát hành',
      groups: [
        { pos: 'Danh từ', meanings: ['vấn đề, trục trặc', 'chủ đề thảo luận', 'số báo/ấn phẩm'] },
        { pos: 'Động từ', meanings: ['ban hành, cấp phát, đưa ra'] }
      ]
    },
    address: {
      cefrLevel: 'A2',
      phonetic: '/əˈdres/',
      defaultPrimary: 'địa chỉ, giải quyết',
      nounPrimary: 'địa chỉ',
      verbPrimary: 'giải quyết (vấn đề), phát biểu trước',
      groups: [
        { pos: 'Danh từ', meanings: ['địa chỉ (nhà, email)', 'bài diễn văn'] },
        { pos: 'Động từ', meanings: ['giải quyết, xử lý (vấn đề)', 'trình bày, xưng hô'] }
      ]
    },
    charge: {
      cefrLevel: 'B1',
      phonetic: '/tʃɑːrdʒ/',
      defaultPrimary: 'tính phí, sạc pin, phụ trách',
      verbPrimary: 'tính phí, sạc điện, buộc tội',
      nounPrimary: 'chi phí, sự phụ trách (in charge of)',
      groups: [
        { pos: 'Động từ', meanings: ['thu phí, tính tiền', 'sạc pin', 'giao nhiệm vụ / buộc tội'] },
        { pos: 'Danh từ', meanings: ['mức phí, cước phí', 'trách nhiệm quản lý (in charge)'] }
      ]
    },
    check: {
      cefrLevel: 'A1',
      phonetic: '/tʃek/',
      defaultPrimary: 'kiểm tra, hóa đơn',
      verbPrimary: 'kiểm tra, xem lại',
      nounPrimary: 'sự kiểm tra, hóa đơn tính tiền (Mỹ), tấm séc',
      groups: [
        { pos: 'Động từ', meanings: ['kiểm tra, xác nhận', 'đánh dấu chọn'] },
        { pos: 'Danh từ', meanings: ['sự kiểm tra', 'hóa đơn nhà hàng (tiếng Anh–Mỹ)', 'ngân phiếu (séc)'] }
      ]
    },
    train: {
      cefrLevel: 'A1',
      phonetic: '/treɪn/',
      defaultPrimary: 'tàu hỏa, đào tạo',
      nounPrimary: 'tàu hỏa, xe lửa',
      verbPrimary: 'đào tạo, huấn luyện, rèn luyện',
      groups: [
        { pos: 'Danh từ', meanings: ['tàu hỏa, đoàn tàu'] },
        { pos: 'Động từ', meanings: ['đào tạo, huấn luyện', 'tập luyện'] }
      ]
    },
    mind: {
      cefrLevel: 'A2',
      phonetic: '/maɪnd/',
      defaultPrimary: 'tâm trí, phiền lòng, lưu ý',
      nounPrimary: 'tâm trí, đầu óc, suy nghĩ',
      verbPrimary: 'bận tâm, phiền (Would you mind...), chú ý',
      groups: [
        { pos: 'Danh từ', meanings: ['tâm trí, trí óc, tư tưởng'] },
        { pos: 'Động từ', meanings: ['phiền lòng, ngại', 'lưu ý, trông chừng'] }
      ]
    },
    sound: {
      cefrLevel: 'A2',
      phonetic: '/saʊnd/',
      defaultPrimary: 'âm thanh, nghe có vẻ',
      nounPrimary: 'âm thanh, tiếng động',
      verbPrimary: 'nghe có vẻ, phát ra tiếng',
      adjPrimary: 'hợp lý, vững chắc, ngon giấc',
      groups: [
        { pos: 'Danh từ', meanings: ['âm thanh, tiếng động'] },
        { pos: 'Động từ', meanings: ['nghe có vẻ (sound good / sound off)', 'vang lên'] },
        { pos: 'Tính từ', meanings: ['đúng đắn, hợp lý (sound advice)', 'khỏe mạnh, sâu giấc'] }
      ]
    },
    present: {
      cefrLevel: 'A2',
      phonetic: '/ˈprez.ənt/',
      defaultPrimary: 'hiện tại, món quà, trình bày',
      adjPrimary: 'hiện tại, có mặt',
      nounPrimary: 'món quà, thời điểm hiện tại',
      verbPrimary: 'trình bày, thuyết trình, trao tặng (/prɪˈzent/)',
      groups: [
        { pos: 'Tính từ', meanings: ['có mặt, hiện diện', 'hiện tại, đương thời'] },
        { pos: 'Danh từ', meanings: ['món quà', 'thì hiện tại / lúc này'] },
        { pos: 'Động từ', meanings: ['trình bày, thuyết trình', 'giới thiệu, trao tặng'] }
      ]
    }
  };

  // Common English Misspellings -> Correct Lemma
  const COMMON_TYPO_FIXES = {
    recieve: 'receive',
    recieved: 'received',
    definately: 'definitely',
    definatly: 'definitely',
    seperate: 'separate',
    occured: 'occurred',
    occuring: 'occurring',
    untill: 'until',
    accomodate: 'accommodate',
    enviroment: 'environment',
    goverment: 'government',
    neccessary: 'necessary',
    necesary: 'necessary',
    tommorow: 'tomorrow',
    tomorow: 'tomorrow',
    wierd: 'weird',
    beleive: 'believe',
    acheive: 'achieve',
    arguement: 'argument',
    begining: 'beginning',
    buisness: 'business',
    calender: 'calendar',
    collegue: 'colleague',
    concious: 'conscious',
    curiousity: 'curiosity',
    dissapear: 'disappear',
    disapoint: 'disappoint',
    embarass: 'embarrass',
    existance: 'existence',
    foriegn: 'foreign',
    fourty: 'forty',
    freind: 'friend',
    grammer: 'grammar',
    happend: 'happened',
    immediatly: 'immediately',
    independant: 'independent',
    knowlege: 'knowledge',
    maintainance: 'maintenance',
    noticable: 'noticeable',
    occassion: 'occasion',
    persistant: 'persistent',
    posession: 'possession',
    prefered: 'preferred',
    priviledge: 'privilege',
    pronounciation: 'pronunciation',
    recomend: 'recommend',
    refered: 'referred',
    religous: 'religious',
    succesful: 'successful',
    successfull: 'successful',
    suprise: 'surprise',
    tendancy: 'tendency',
    therefor: 'therefore',
    truely: 'truly',
    unfortunatly: 'unfortunately',
    studing: 'studying',
    writting: 'writing',
    comming: 'coming',
    runing: 'running',
    stoped: 'stopped',
    planed: 'planned',
    languague: 'language',
    vocabularly: 'vocabulary',
    restaurent: 'restaurant',
    cofffe: 'coffee',
    cofee: 'coffee'
  };

  function inferPosFromContext(rawSelected, lemma, contextSentence = '') {
    const raw = String(rawSelected || '').trim();
    const ctx = String(contextSentence || '').replace(/\s+/g, ' ').trim();
    if (!raw || !ctx || raw.includes(' ')) return '';
    const esc = raw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(?:^|\\s)([A-Za-z']+)?\\s*(${esc})\\s*([A-Za-z']+)?`, 'i');
    const m = ctx.match(re);
    if (!m) return '';
    const prev = (m[1] || '').toLowerCase();
    const next = (m[3] || '').toLowerCase();

    if (/^(a|an|the|this|that|these|those|my|your|his|her|its|our|their|some|any|no|every|many|much|few|several)$/.test(prev)) {
      if (next && !/^(of|in|on|at|for|to|with|from|by|and|or|but|is|are|was|were|has|have|will|can)$/.test(next)) {
        return 'adj_or_noun';
      }
      return 'noun';
    }
    if (/^(i|you|he|she|it|we|they|who|to|can|could|will|would|should|must|may|might|please|don't|doesn't|didn't)$/.test(prev)) {
      return 'verb';
    }
    if (/^(a|an|the|my|your|his|her|our|their|some)$/.test(next) && raw.toLowerCase().endsWith('s') && raw.toLowerCase() !== lemma) {
      return 'verb';
    }
    if (/(,\s*|\band\s+|\bthen\s+)$/i.test(ctx.slice(0, m.index + (m[1]?.length || 0) + 2)) && /^(a|an|the|some|his|her|their|coffee|tea|food|water|tickets?)$/i.test(next)) {
      return 'verb';
    }
    return '';
  }

  function resolveEverydayOverride(rawSelected, lemma = '', contextSentence = '') {
    if (lemma && lemma.includes(' ') && !contextSentence) {
      contextSentence = lemma;
      lemma = '';
    }
    const autoLemma = root.TeleCore?.LemmaQuiz?.resolveEnglishLemma
      ? root.TeleCore.LemmaQuiz.resolveEnglishLemma(rawSelected).lemma
      : String(rawSelected || '').trim().toLowerCase().replace(/(ing|ed|es|s)$/i, '');
    const key = String(lemma || autoLemma || rawSelected || '').trim().toLowerCase();
    const entry = EVERYDAY_CORE_VI_LEXICON[key];
    if (!entry) return null;
    const roleHint = inferPosFromContext(rawSelected, key, contextSentence);
    let primary = entry.defaultPrimary;
    let orderedGroups = [...entry.groups];
    if (roleHint === 'verb' && entry.verbPrimary) {
      primary = entry.verbPrimary;
      orderedGroups.sort((a, b) => (a.pos === 'Động từ' ? -1 : b.pos === 'Động từ' ? 1 : 0));
    } else if (roleHint === 'noun' && entry.nounPrimary) {
      primary = entry.nounPrimary;
      orderedGroups.sort((a, b) => (a.pos === 'Danh từ' ? -1 : b.pos === 'Danh từ' ? 1 : 0));
    } else if (roleHint === 'adj_or_noun' && entry.adjPrimary) {
      primary = entry.adjPrimary;
      orderedGroups.sort((a, b) => (a.pos === 'Tính từ' ? -1 : b.pos === 'Tính từ' ? 1 : 0));
    }
    return {
      cefrLevel: entry.cefrLevel,
      phonetic: entry.phonetic,
      primaryMeaning: primary,
      pos: orderedGroups[0]?.pos || 'Từ vựng',
      rankedGroups: orderedGroups.map((g) => ({
        pos: g.pos,
        meanings: [...g.meanings],
        topSynonyms: []
      }))
    };
  }

  function cleanAndRankMeaningsList(meanings = [], neuralPrimary = '') {
    const normalItems = [];
    const demotedItems = [];
    const seen = new Set();
    const cleanPrimary = sanitizeVietnameseGloss(neuralPrimary);

    for (const raw of meanings) {
      const m = sanitizeVietnameseGloss(raw);
      if (!m) continue;
      const low = m.toLowerCase();
      if (seen.has(low)) continue;
      seen.add(low);
      if (ARCHAIC_OR_RARE_VI_GLOSSES.has(low) && low !== cleanPrimary.toLowerCase()) {
        demotedItems.push(m);
      } else {
        normalItems.push(m);
      }
    }
    return [...normalItems, ...demotedItems].slice(0, 4);
  }

  function suggestSpellingFix(rawWord) {
    const clean = String(rawWord || '').trim().toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '');
    if (!clean || clean.length < 3) return '';
    if (COMMON_TYPO_FIXES[clean]) return COMMON_TYPO_FIXES[clean];
    return '';
  }

  const CURATED_DEEP_LEXICON = {
    'figure out': {
      cefrLevel: 'B1',
      registerVi: 'Cực kỳ phổ biến trong hội thoại hàng ngày, công sở & công nghệ',
      posSummary: 'Phrasal Verb (Ngoại cụm động từ tách được)',
      grammarPattern: 'figure [sth] out  •  figure out + how/what/why + mệnh đề',
      wordFamily: ['figure (n/v)', 'figured (adj)', 'figuring (n)'],
      examples: [
        { en: 'Give me ten minutes to figure out why the code is failing.', vi: 'Cho tôi mười phút để tìm ra nguyên nhân vì sao đoạn mã bị lỗi.' },
        { en: 'Have you figured out how to get to the station yet?', vi: 'Bạn đã tìm được cách đi đến nhà ga chưa?' }
      ],
      collocations: [
        { phrase: 'figure out a solution', meaning: 'tìm ra giải pháp' },
        { phrase: 'figure out what went wrong', meaning: 'hiểu ra điều gì đã trục trặc' },
        { phrase: 'figure someone out', meaning: 'hiểu được tính cách/ý định của ai đó' },
        { phrase: 'hard to figure out', meaning: 'khó hiểu / khó đoán' }
      ],
      synonyms: [
        { word: 'find out', diffVi: 'Khám phá thông tin/sự thật có sẵn từ bên ngoài (tra cứu, hỏi thăm), còn "figure out" là tự suy nghĩ, phân tích để hiểu ra.' },
        { word: 'work out', diffVi: 'Rất gần với "figure out" (Anh–Anh hay dùng), thường nhấn mạnh tính toán con số hoặc lên kế hoạch cụ thể.' },
        { word: 'solve', diffVi: 'Trang trọng hơn, dùng cho bài toán, khủng hoảng hoặc vấn đề rõ ràng (solve a problem).' }
      ],
      commonMistake: {
        wrong: 'I figured out it.',
        right: 'I figured it out.',
        noteVi: 'Khi tân ngữ là đại từ nhân xưng (it, them, him, her), BẮT BUỘC đặt đại từ vào giữa "figure" và "out".'
      }
    },
    'look forward to': {
      cefrLevel: 'B1',
      registerVi: 'Thông dụng trong cả giao tiếp thân mật và kết thư/email trang trọng',
      posSummary: 'Phrasal Verb (Cụm động từ 3 từ không tách rời)',
      grammarPattern: 'look forward to + Danh từ (N) / V-ing',
      wordFamily: ['forward-looking (adj)'],
      examples: [
        { en: 'We really look forward to working with your team next quarter.', vi: 'Chúng tôi thực sự mong đợi được hợp tác cùng đội ngũ của bạn vào quý tới.' },
        { en: 'She is looking forward to her summer trip to Kyoto.', vi: 'Cô ấy đang rất háo hức chờ đón chuyến đi mùa hè tới Kyoto.' }
      ],
      collocations: [
        { phrase: 'look forward to hearing from you', meaning: 'mong sớm nhận được phản hồi từ bạn (kết email)' },
        { phrase: 'look forward to meeting you', meaning: 'rất mong được gặp bạn' },
        { phrase: 'eagerly look forward to', meaning: 'háo hức mong chờ' }
      ],
      synonyms: [
        { word: 'anticipate', diffVi: 'Trang trọng hơn, chỉ việc dự đoán trước và chờ đợi điều sắp xảy ra (không nhất thiết hào hứng).' },
        { word: 'can’t wait to', diffVi: 'Thân mật, giàu cảm xúc hào hứng trong văn nói (đi với To-V nguyên mẫu: can’t wait to see you).' }
      ],
      commonMistake: {
        wrong: 'I look forward to meet you soon.',
        right: 'I look forward to meeting you soon.',
        noteVi: 'Chữ "to" ở đây là GIỚI TỪ (không phải to-infinitive), nên động từ theo sau bắt buộc chia đuôi V-ing!'
      }
    },
    'in the long run': {
      cefrLevel: 'B2',
      registerVi: 'Rất tự nhiên trong thảo luận chiến lược, IELTS Speaking/Writing & công việc',
      posSummary: 'Idiom / Prepositional Phrase (Trạng ngữ chỉ thời gian tương lai)',
      grammarPattern: 'in the long run, S + V  •  S + V + in the long run',
      wordFamily: ['long-term (adj)', 'short-run (n)'],
      examples: [
        { en: 'Reading bilingual books for 15 minutes daily pays off in the long run.', vi: 'Đọc sách song ngữ 15 phút mỗi ngày sẽ mang lại thành quả lớn về lâu dài.' },
        { en: 'Investing in quality tools saves money in the long run.', vi: 'Đầu tư vào công cụ chất lượng sẽ tiết kiệm tiền bạc về lâu dài.' }
      ],
      collocations: [
        { phrase: 'pay off in the long run', meaning: 'đem lại quả ngọt về lâu dài' },
        { phrase: 'prove beneficial in the long run', meaning: 'chứng minh lợi ích lâu dài' },
        { phrase: 'in the short run', meaning: 'trong ngắn hạn / trước mắt' }
      ],
      synonyms: [
        { word: 'in the long term', diffVi: 'Trang trọng và mang tính học thuật/kinh tế cao hơn một chút, rất hợp IELTS Writing Task 2.' },
        { word: 'eventually', diffVi: 'Trạng từ chỉ "cuối cùng thì sự việc cũng xảy ra", không nhấn mạnh sự tích lũy lợi ích/hệ quả như "in the long run".' },
        { word: 'ultimately', diffVi: 'Nhấn mạnh kết quả cốt lõi sau cùng của một chuỗi quá trình.' }
      ],
      commonMistake: {
        wrong: 'On the long run, it will be cheaper.',
        right: 'In the long run, it will be cheaper.',
        noteVi: 'Luôn dùng giới từ "IN" và mạo từ "THE" cố định: "in the long run" (không dùng on/for).'
      }
    },
    resilient: {
      cefrLevel: 'C1',
      registerVi: 'Từ vựng ăn điểm cao trong IELTS, tâm lý học, kinh tế & công nghệ',
      posSummary: 'Adjective (Tính từ)',
      grammarPattern: 'be resilient to [sth]  •  a resilient system / person / economy',
      wordFamily: ['resilience (n)', 'resiliently (adv)'],
      examples: [
        { en: 'Children are often far more resilient than adults realize.', vi: 'Trẻ em thường kiên cường và phục hồi nhanh hơn nhiều so với người lớn nghĩ.' },
        { en: 'Engineers designed a resilient network that stays online during storms.', vi: 'Các kỹ sư đã thiết kế một mạng lưới bền bỉ, vẫn hoạt động ổn định trong bão.' }
      ],
      collocations: [
        { phrase: 'remarkably resilient', meaning: 'kiên cường / chống chịu đáng kinh ngạc' },
        { phrase: 'resilient economy', meaning: 'nền kinh tế có sức chống chịu tốt' },
        { phrase: 'build resilience', meaning: 'rèn luyện sức bền tinh thần' },
        { phrase: 'resilient to change', meaning: 'thích ứng bền bỉ trước biến động' }
      ],
      synonyms: [
        { word: 'tough', diffVi: 'Thân mật hơn, nhấn mạnh sự cứng rắn chịu đựng, còn "resilient" nhấn mạnh khả năng bật dậy/phục hồi nhanh sau nghịch cảnh.' },
        { word: 'adaptable', diffVi: 'Nhấn mạnh khả năng linh hoạt thay đổi theo môi trường mới.' },
        { word: 'durable', diffVi: 'Chỉ dùng cho vật chất/sản phẩm bền lâu không hỏng, KHÔNG dùng cho tinh thần con người.' }
      ],
      commonMistake: {
        wrong: 'She has a great resilient.',
        right: 'She has great resilience. / She is very resilient.',
        noteVi: '"Resilient" là tính từ; khi đứng sau động từ "have/build/show" phải đổi sang danh từ không đếm được là "resilience".'
      }
    }
  };

  const LEARNER_MISTAKE_RULES = [
    {
      match: /^(discuss|discussed|discussing|discusses)$/i,
      wrong: 'We discussed about the project.',
      right: 'We discussed the project. / We had a discussion about the project.',
      noteVi: 'Động từ "discuss" là ngoại động từ đi trực tiếp với tân ngữ, KHÔNG dùng giới từ "about" ngay sau "discuss"!'
    },
    {
      match: /^(order|orders|ordered|ordering)$/i,
      wrong: 'She ordered for a cup of coffee.',
      right: 'She ordered a cup of coffee. / She placed an order for a cup of coffee.',
      noteVi: 'Khi "order" là động từ gọi món/đặt hàng thì cộng trực tiếp tân ngữ (order a coffee), KHÔNG thêm giới từ "for" (chỉ dùng "for" khi order là danh từ: an order for...).'
    },
    {
      match: /^(advice|information|equipment|furniture|knowledge|research|homework|luggage|evidence|progress|traffic)$/i,
      wrong: 'He gave me many useful informations/advices.',
      right: 'He gave me a lot of useful information / a piece of advice.',
      noteVi: 'Đây là DANH TỪ KHÔNG ĐẾM ĐƯỢC trong tiếng Anh: tuyệt đối không thêm "-s" và không dùng "a/an/many" trực tiếp phía trước.'
    },
    {
      match: /^(suggest|suggested|suggesting|recommend|recommended)$/i,
      wrong: 'She suggested me to read this book.',
      right: 'She suggested reading this book. / She suggested (that) I read this book.',
      noteVi: 'Sau "suggest / recommend" KHÔNG dùng cấu trúc "somebody + to V"; hãy dùng "suggest + V-ing" hoặc "suggest that + S + (should) V".'
    },
    {
      match: /^(depend|depends|depended|depending|rely|relies|relied|relying)$/i,
      wrong: 'It depends in / of the weather.',
      right: 'It depends on the weather.',
      noteVi: 'Luôn đi kèm giới từ "ON" (depend on / rely on + N/V-ing), và nhớ chia "-s" trong cụm cửa miệng "It depends!".'
    },
    {
      match: /^(despite|in spite of)$/i,
      wrong: 'Despite it rained heavily, we went out.',
      right: 'Despite the heavy rain, we went out. / Despite the fact that it rained...',
      noteVi: 'Sau "despite" hoặc "in spite of" chỉ được cộng Danh từ / Cụm danh từ / V-ing, KHÔNG cộng trực tiếp mệnh đề S + V (nếu có S + V phải dùng although/even though).'
    },
    {
      match: /^(although|though|even though)$/i,
      wrong: 'Although the traffic was bad, but he arrived on time.',
      right: 'Although the traffic was bad, he arrived on time.',
      noteVi: 'Lỗi kinh điển của người Việt ("Mặc dù... nhưng..."): Đã dùng "Although / Even though" ở vế đầu thì TUYỆT ĐỐI bỏ chữ "but" ở vế sau!'
    },
    {
      match: /^(because)$/i,
      wrong: 'Because she worked hard, so she passed the exam.',
      right: 'Because she worked hard, she passed the exam.',
      noteVi: 'Đã dùng "Because" thì KHÔNG dùng "so" trong cùng một câu ghép ("Vì... nên..." chỉ chọn 1 trong 2 từ nối).'
    },
    {
      match: /^(used to)$/i,
      wrong: 'I am used to wake up early.',
      right: 'I used to wake up early (đã từng). / I am used to waking up early (đã quen với).',
      noteVi: 'Phân biệt rõ: "used to + V nguyên mẫu" (thói quen trong quá khứ nay đã bỏ) khác hẳn với "be/get used to + V-ing" (quen với việc gì ở hiện tại).'
    },
    {
      match: /^(interested|interesting|bored|boring|excited|exciting|confused|confusing|exhausted|exhausting|surprised|surprising|tired|tiring)$/i,
      wrong: 'I am very boring in class today.',
      right: 'I am very bored in class today. / The lecture is boring.',
      noteVi: 'Tính từ đuôi "-ED" diễn tả cảm xúc của con người bị tác động (I feel bored/interested), còn đuôi "-ING" mô tả bản chất sự vật gây ra cảm xúc đó!'
    },
    {
      match: /^(make|do)$/i,
      wrong: 'make homework / do a mistake / do a decision',
      right: 'do homework / make a mistake / make a decision',
      noteVi: '"Do" thường đi với công việc, nhiệm vụ lặp lại (do homework, do business, do research); "Make" đi với việc tạo ra kết quả/lựa chọn mới (make a decision, make progress, make sense).'
    },
    {
      match: /^(affect|effect)$/i,
      wrong: 'Lack of sleep has a bad affect on memory.',
      right: 'Lack of sleep affects memory. / Lack of sleep has a bad effect on memory.',
      noteVi: '"Affect" thường là ĐỘNG TỪ (tác động lên cái gì), còn "Effect" thường là DANH TỪ trong cụm "have an effect on".'
    },
    {
      match: /^(marry|married)$/i,
      wrong: 'She is married with a doctor.',
      right: 'She married a doctor. / She is married to a doctor.',
      noteVi: 'Chủ động: "marry somebody" (không giới từ). Bị động/Tính từ: "be married TO somebody" (không dùng "with").'
    },
    {
      match: /^(listen|listened|listening)$/i,
      wrong: 'I often listen music while working.',
      right: 'I often listen to music while working.',
      noteVi: '"Listen" là nội động từ, bắt buộc phải có giới từ "TO" trước tân ngữ: listen to music / listen to someone.'
    },
    {
      match: /^(explain|explained|explaining)$/i,
      wrong: 'Can you explain me this rule?',
      right: 'Can you explain this rule to me?',
      noteVi: 'Không đặt đại từ trực tiếp sau "explain" (explain me ❌); phải dùng cấu trúc "explain [something] to [somebody]".'
    }
  ];

  const SYNONYM_CONTRAST_SETS = [
    {
      words: ['big', 'large', 'huge', 'substantial', 'significant'],
      notes: {
        large: 'Trang trọng hơn "big", thường đi với số lượng, quy mô, diện tích (a large number/amount).',
        substantial: 'Học thuật (B2–C1), chỉ mức độ đáng kể, vững chắc về giá trị hoặc khối lượng (substantial progress).',
        significant: 'Nhấn mạnh tầm quan trọng và ý nghĩa tác động chứ không chỉ kích thước vật lý.',
        huge: 'Nhấn mạnh kích thước/mức độ khổng lồ mang sắc thái biểu cảm mạnh.'
      }
    },
    {
      words: ['improve', 'enhance', 'boost', 'upgrade'],
      notes: {
        improve: 'Từ đa dụng nhất để chỉ việc làm cho tốt hơn từ trạng thái chưa tốt.',
        enhance: 'Trang trọng (B2–C1), làm tăng thêm giá trị, vẻ đẹp hoặc chất lượng vốn đã tốt (enhance quality/experience).',
        boost: 'Thúc đẩy tăng vọt nhanh chóng về tinh thần, doanh số hoặc năng lượng (boost confidence/sales).',
        upgrade: 'Nâng cấp lên phiên bản, hạng ghế hoặc thiết bị cao hơn.'
      }
    },
    {
      words: ['important', 'crucial', 'essential', 'vital', 'critical'],
      notes: {
        crucial: 'Mang tính quyết định thành bại ở thời điểm then chốt (a crucial decision).',
        essential: 'Thiết yếu, không thể thiếu để một thứ hoạt động được (essential skills/nutrients).',
        vital: 'Sống còn, tối quan trọng đối với sự tồn tại hoặc thành công.',
        critical: 'Cấp bách hoặc mang tính bước ngoặt (cũng có nghĩa khác là "phê phán").'
      }
    },
    {
      words: ['problem', 'issue', 'challenge', 'dilemma', 'obstacle'],
      notes: {
        issue: 'Nhẹ nhàng, ngoại giao hơn "problem", thường dùng cho chủ đề cần bàn luận/giải quyết.',
        challenge: 'Mang sắc thái tích cực: thử thách khó nhưng tạo động lực vượt qua.',
        dilemma: 'Tình thế tiến thoái lưỡng nan (phải chọn giữa 2 phương án đều khó).',
        obstacle: 'Chướng ngại vật cản đường tiến tới mục tiêu (overcome obstacles).'
      }
    },
    {
      words: ['see', 'look', 'watch', 'observe', 'stare'],
      notes: {
        see: 'Nhìn thấy tự nhiên lọt vào mắt không cần chủ đích.',
        look: 'Chủ động hướng ánh mắt về phía gì đó (đi với giới từ "at").',
        watch: 'Chăm chú theo dõi thứ đang chuyển động/diễn biến trong một khoảng thời gian (watch a movie/game).',
        observe: 'Quan sát kỹ lưỡng, mang tính nghiên cứu hoặc trang trọng.'
      }
    }
  ];

  function inferWordFamily(cleanTerm) {
    const w = String(cleanTerm || '').trim().toLowerCase();
    if (!w || w.includes(' ') || w.length < 4) return [];
    const forms = new Set();
    if (w.endsWith('tion')) {
      const stem = w.slice(0, -3);
      forms.add(`${w} (n)`);
      forms.add(`${stem}e (v)`);
      forms.add(`${w}al (adj)`);
    } else if (w.endsWith('ment')) {
      const base = w.slice(0, -4);
      if (base.length >= 3) {
        forms.add(`${base} (v)`);
        forms.add(`${w} (n)`);
      }
    } else if (w.endsWith('ly') && w.length > 5) {
      const adj = w.slice(0, -2);
      forms.add(`${adj} (adj)`);
      forms.add(`${w} (adv)`);
      forms.add(`${adj}ness (n)`);
    } else if (w.endsWith('ive') && w.length > 5) {
      forms.add(`${w} (adj)`);
      forms.add(`${w}ly (adv)`);
    } else if (w.endsWith('able') || w.endsWith('ible')) {
      forms.add(`${w} (adj)`);
      forms.add(`${w.slice(0, -1)}ly (adv)`);
    } else if (w.endsWith('ity') && w.length > 5) {
      forms.add(`${w} (n)`);
    }
    return Array.from(forms).slice(0, 4);
  }

  function inferGrammarPattern(cleanTerm, posLabel = '', grammarTag = '', lang = 'en') {
    const clean = String(cleanTerm || '').trim();
    const lower = clean.toLowerCase();
    const p = String(posLabel || '').toLowerCase();
    if (lang === 'zh') {
      if (p.includes('động từ') || p.includes('verb')) return `Chủ ngữ + [Thời gian / Nơi chốn] + ${clean} + Tân ngữ`;
      if (p.includes('tính từ') || p.includes('adj')) return `Chủ ngữ + 很 / 非常 + ${clean}  •  ${clean} + 的 + Danh từ`;
      return `Số từ + Lượng từ phù hợp + ${clean}  •  Làm Chủ ngữ / Tân ngữ`;
    }
    if (lang === 'ko') {
      if (p.includes('động từ') || clean.endsWith('다')) return `Chủ ngữ + Tân ngữ(을/를) + ${clean} (chia đuôi -아요/-어요 ở cuối câu)`;
      return `${clean} + 은/는 (Chủ đề) | 이/가 (Chủ ngữ) | 을/를 (Tân ngữ)`;
    }
    if (lang === 'de') {
      if (/^(der|die|das)\s+/i.test(clean) || p.includes('danh từ')) return `${clean} — Danh từ tiếng Đức viết hoa chữ đầu & biến đổi mạo từ theo cách (Nom/Akk/Dat/Gen)`;
      if (p.includes('động từ')) return `Chủ ngữ + ${clean} (chia ở vị trí V2 câu trần thuật hoặc đứng cuối mệnh đề phụ)`;
      return `ist / wirkt + ${clean}  •  ein/der + ${clean}(+đuôi tính từ) + Danh từ`;
    }
    if (lang === 'ja') {
      if (p.includes('động từ')) return `Chủ ngữ + は + Tân ngữ + を + ${clean} (chia thể ます / て / た ở cuối câu)`;
      return `${clean} + は / が / を / に / で — Kết hợp trợ từ theo vai trò trong câu`;
    }
    if (grammarTag === 'Phrasal Verb') {
      const parts = lower.split(/\s+/);
      if (parts.length === 2) {
        return `${parts[0]} + [tân ngữ] + ${parts[1]}  •  ${lower} + Danh từ / Cụm từ`;
      }
      return `${lower} + Danh từ (N) / V-ing (Cụm 3 từ không tách rời)`;
    }
    if (grammarTag === 'Idiom') {
      return `Thành ngữ cố định — dùng nguyên cụm «${lower}» trong câu để giữ đúng nghĩa bóng`;
    }
    if (grammarTag === 'Collocation') {
      return `Cụm kết hợp từ tự nhiên — học trọn cụm «${lower}» thay vì ghép từng từ rời`;
    }
    if (p.includes('động từ') || p.includes('verb')) {
      return `S + ${lower} (+ Tân ngữ / Giới từ phù hợp) — chú ý chia thì theo chủ ngữ`;
    }
    if (p.includes('tính từ') || p.includes('adj')) {
      return `be / seem / become + ${lower}  •  a/an + ${lower} + Danh từ`;
    }
    if (p.includes('trạng từ') || p.includes('adv')) {
      return `${lower} + Tính từ / Động từ  •  Đứng đầu câu bổ nghĩa toàn mệnh đề`;
    }
    return `Danh từ / Cụm từ — đóng vai trò Chủ ngữ hoặc Tân ngữ trong câu`;
  }

  function buildMistakeTip(cleanTerm, posLabel = '', grammarTag = '', lang = 'en') {
    const clean = String(cleanTerm || '').trim();
    const lower = clean.toLowerCase();
    if (lang === 'zh') {
      return {
        wrong: `Đặt trạng ngữ thời gian/địa điểm ra cuối câu hoặc dùng 是 trực tiếp trước tính từ khi ghép với «${clean}».`,
        right: `Đặt Thời gian + 在 + Địa điểm TRƯỚC động từ chính; với danh từ nhớ dùng đúng lượng từ đi kèm «${clean}».`,
        noteVi: 'Trong tiếng Trung, trạng ngữ chỉ thời gian và nơi chốn luôn đứng trước động từ chính (S + Thời gian + Địa điểm + V + O).'
      };
    }
    if (lang === 'ko') {
      return {
        wrong: `Đặt động từ trước tân ngữ theo thói quen tiếng Việt hoặc lược bỏ trợ từ sau «${clean}».`,
        right: `Giữ trật tự S – O – V (động từ/tính từ đứng cuối câu) và gắn đúng trợ từ (은/는, 이/가, 을/를, 에/에서) cho «${clean}».`,
        noteVi: 'Kiểm tra từ có 받침 (phụ âm cuối) hay không trước khi gắn cặp trợ từ tương ứng.'
      };
    }
    if (lang === 'de') {
      return {
        wrong: `Học danh từ tiếng Đức mà bỏ quên giống (der/die/das) hoặc không viết hoa chữ cái đầu danh từ.`,
        right: `Luôn ghi nhớ trọn cụm giống + danh từ (VD: «${clean}») và giữ động từ đã chia ở vị trí số 2 (V2).`,
        noteVi: 'Trong tiếng Đức, MỌI danh từ đều viết hoa chữ cái đầu và mạo từ thay đổi theo 4 cách Nominativ, Akkusativ, Dativ, Genitiv.'
      };
    }
    if (lang === 'ja') {
      return {
        wrong: `Nhầm trợ từ に (điểm đến/thời điểm tĩnh) với で (nơi diễn ra hành động) khi đặt câu với «${clean}».`,
        right: `Xác định rõ trợ từ đi kèm «${clean}» và đặt vị ngữ (ます / です) ở cuối câu.`,
        noteVi: 'Khi tra chữ Kanji như «' + clean + '», hãy lưu ý phân biệt âm On-yomi (ghép từ Hán) và Kun-yomi (đứng độc lập).'
      };
    }
    for (const rule of LEARNER_MISTAKE_RULES) {
      if (rule.match.test(lower)) {
        return {
          wrong: rule.wrong,
          right: rule.right,
          noteVi: rule.noteVi
        };
      }
    }
    if (grammarTag === 'Phrasal Verb') {
      const parts = lower.split(/\s+/);
      if (parts.length === 2) {
        return {
          wrong: `I need to ${parts[0]} ${parts[1]} it right now.`,
          right: `I need to ${parts[0]} it ${parts[1]} right now.`,
          noteVi: 'Với cụm động từ 2 từ có tân ngữ là đại từ (it, them, him, her), hãy đặt đại từ vào GIỮA động từ và tiểu từ; tránh dịch từng chữ rời theo nghĩa đen.'
        };
      }
      return {
        wrong: `Tự ý tách rời hoặc đổi giới từ cuối của «${clean}».`,
        right: `Giữ nguyên cụm 3 từ «${clean}» + Danh từ / V-ing phía sau.`,
        noteVi: 'Cụm động từ 3 từ là khối cố định không tách rời; từ cuối luôn là giới từ nên động từ theo sau phải chia V-ing.'
      };
    }
    if (grammarTag === 'Idiom') {
      return {
        wrong: `Thay đổi từ vựng bên trong thành ngữ «${clean}» hoặc dùng trong văn viết học thuật quá cứng.`,
        right: `Giữ nguyên từng chữ trong «${clean}» (rất ăn điểm Speaking & hội thoại tự nhiên).`,
        noteVi: 'Idiom là cụm cố định bất biến; chỉ cần thay 1 mạo từ hay giới từ cũng làm mất nghĩa bản xứ.'
      };
    }
    const p = String(posLabel || '').toLowerCase();
    if (p.includes('tính từ') || p.includes('adj')) {
      return {
        wrong: `She speaks ${lower} English very ${lower}.`,
        right: `She speaks ${lower} English. / Her English is very ${lower}.`,
        noteVi: 'Tính từ chỉ bổ nghĩa cho Danh từ hoặc đứng sau động từ nối (be, seem, feel, become); khi bổ nghĩa cho động từ thường phải đổi sang Trạng từ (-ly).'
      };
    }
    if (p.includes('động từ') || p.includes('verb')) {
      return {
        wrong: `Quên chia thì quá khứ / ngôi thứ 3 số ít (-s/-es) của động từ «${lower}».`,
        right: `Kiểm tra chủ ngữ số ít/nhiều và tân ngữ hoặc giới từ đi sau «${lower}».`,
        noteVi: 'Khi dùng động từ trong nói & viết, hãy luôn kiểm tra 2 điểm: (1) Thì/ngôi của động từ và (2) Tân ngữ trực tiếp hay cần giới từ đi kèm.'
      };
    }
    return {
      wrong: `Dùng từ đơn «${clean}» đứng trơ trọi không có mạo từ (a/an/the) hoặc cụm từ kết hợp chuẩn.`,
      right: `Học «${clean}» theo cụm Collocation đi kèm ở mục trên để câu nói tự nhiên như người bản xứ.`,
      noteVi: 'Trong tiếng Anh, danh từ đếm được số ít thường cần mạo từ (a/an/the) hoặc từ hạn định (my/their/this) phía trước.'
    };
  }

  function enrichSynonymsWithNuance(cleanTerm, rawSynonyms = []) {
    const lower = String(cleanTerm || '').trim().toLowerCase();
    const results = [];
    const seen = new Set([lower]);
    const matchedSet = SYNONYM_CONTRAST_SETS.find((s) => s.words.includes(lower));
    if (matchedSet) {
      for (const w of matchedSet.words) {
        if (w !== lower && !seen.has(w)) {
          seen.add(w);
          results.push({
            word: w,
            diffVi: matchedSet.notes[w] || 'Cùng trường nghĩa nhưng dùng trong ngữ cảnh sắc thái khác nhẹ.'
          });
        }
      }
    }
    for (const syn of rawSynonyms) {
      const sWord = String(typeof syn === 'string' ? syn : syn?.word || '').trim();
      if (!sWord || seen.has(sWord.toLowerCase())) continue;
      seen.add(sWord.toLowerCase());
      if (typeof syn === 'object' && syn.diffVi) {
        results.push({ word: sWord, diffVi: sanitizeVietnameseGloss(syn.diffVi) });
      } else {
        const isFormal = sWord.length >= cleanTerm.length + 3 || /(tion|ment|ance|ence|ate|ize|ify|ous|ive)$/i.test(sWord);
        results.push({
          word: sWord,
          diffVi: isFormal
            ? `Trang trọng / học thuật hơn «${cleanTerm}», phù hợp văn viết hoặc bài luận.`
            : sWord.includes(' ')
            ? `Cách diễn đạt theo cụm tự nhiên trong giao tiếp thay thế cho «${cleanTerm}».`
            : `Gần nghĩa với «${cleanTerm}» nhưng có thể khác giới từ hoặc sắc thái nhấn mạnh tùy câu.`
        });
      }
      if (results.length >= 4) break;
    }
    return results.slice(0, 4);
  }

  function extractSingleCleanSentence(textBlock, focusWord) {
    const raw = String(textBlock || '').replace(/\s+/g, ' ').trim();
    if (!raw) return '';
    if (raw.length <= 155) return raw;
    const sentences = raw.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [raw];
    const lowW = String(focusWord || '').trim().toLowerCase();
    const hit = sentences.find((s) => lowW && s.toLowerCase().includes(lowW));
    const chosen = (hit || sentences[0] || '').trim();
    return chosen.length <= 185 ? chosen : '';
  }

  function synthesizeLocalDeepProfile({
    word,
    lang = '',
    translatedText = '',
    phonetic = '',
    pos = '',
    grammarTag = 'Vocabulary',
    cefrLevel = 'B1',
    rankedGroups = [],
    examples = [],
    collocations = [],
    synonyms = [],
    antonyms = [],
    englishDefinition = '',
    context = '',
    contextTranslated = '',
    didYouMean = ''
  }) {
    const clean = String(word || '').trim();
    const effLang = detectWordLanguage(clean, lang || 'en');
    const lower = clean.toLowerCase();
    const curated = effLang === 'en' ? CURATED_DEEP_LEXICON[lower] : null;
    const packHit = effLang !== 'en' ? root.TeleCore?.VocabPacks?.lookupCuratedWord?.(clean, effLang) : null;
    const cleanTrans = sanitizeVietnameseGloss(translatedText || packHit?.translation || '') || clean;
    const defaultBadgeByLang = { en: 'B1', zh: 'HSK 3', ko: 'TOPIK 2', de: 'B1', ja: 'JLPT N4' };
    const finalCefr = curated?.cefrLevel || packHit?.cefrLevel || (effLang === 'en' ? cefrLevel : (cefrLevel && !/^(A1|A2|B1|B2|C1|C2)$/.test(cefrLevel) || effLang === 'de' ? cefrLevel : defaultBadgeByLang[effLang])) || defaultBadgeByLang[effLang] || 'B1';
    const cefrMeta = CEFR_DESCRIPTIONS[finalCefr] || { band: `${finalCefr} • Trọng tâm`, register: 'Từ vựng giao tiếp & học thuật thông dụng', tone: 'blue' };
    const sanitizedGroups = (rankedGroups || []).map((g) => ({
      ...g,
      pos: sanitizeVietnameseGloss(g.pos || 'Từ vựng'),
      meanings: cleanAndRankMeaningsList(g.meanings || [], cleanTrans)
    })).filter((g) => g.meanings.length > 0);

    const posRoles = sanitizedGroups.length > 0
      ? sanitizedGroups.map((g) => `${g.pos}: ${(g.meanings || []).slice(0, 3).join(', ')}`)
      : pos
      ? [`${pos}: ${cleanTrans}`]
      : [`${packHit?.grammarTag || grammarTag}: ${cleanTrans}`];

    const finalExamples = [];
    if (curated?.examples?.length) {
      finalExamples.push(...curated.examples);
    } else if (packHit?.context) {
      finalExamples.push({ en: packHit.context, vi: '' });
    }
    for (const ex of examples) {
      if (ex?.en && ex.en.length <= 190 && !finalExamples.some((e) => e.en.toLowerCase() === ex.en.toLowerCase())) {
        finalExamples.push({ en: ex.en, vi: sanitizeVietnameseGloss(ex.vi || '') });
      }
      if (finalExamples.length >= 3) break;
    }

    const cleanSingleCtx = extractSingleCleanSentence(context, clean);
    const isCjk = effLang === 'zh' || effLang === 'ja';
    const ctxValidLen = isCjk ? (cleanSingleCtx.length >= 6 && cleanSingleCtx.length <= 95) : (cleanSingleCtx.split(/\s+/).length >= 4 && cleanSingleCtx.split(/\s+/).length <= 28);
    if (
      cleanSingleCtx &&
      cleanSingleCtx.toLowerCase() !== lower &&
      ctxValidLen &&
      finalExamples.length < 3
    ) {
      if (!finalExamples.some((e) => e.en.toLowerCase() === cleanSingleCtx.toLowerCase())) {
        finalExamples.unshift({
          en: cleanSingleCtx,
          vi: cleanSingleCtx === String(context || '').trim() ? sanitizeVietnameseGloss(contextTranslated || '') : ''
        });
      }
    }

    if (finalExamples.length === 0) {
      if (effLang === 'zh') {
        finalExamples.push({ en: `我们在日常交流中经常使用“${clean}”来表达清楚的意思。`, vi: `Chúng ta thường dùng «${clean}» (${cleanTrans}) trong giao tiếp hàng ngày để diễn đạt rõ ý.` });
      } else if (effLang === 'ko') {
        finalExamples.push({ en: `일상 대화에서 '${clean}' 표현을 자연스럽게 사용해 보세요.`, vi: `Hãy thử sử dụng tự nhiên biểu hiện «${clean}» (${cleanTrans}) trong hội thoại hàng ngày.` });
      } else if (effLang === 'de') {
        finalExamples.push({ en: `Im Alltag verwenden wir „${clean}“, um Gedanken klar auszudrücken.`, vi: `Trong đời sống hàng ngày, chúng ta dùng «${clean}» (${cleanTrans}) để diễn đạt ý rõ ràng.` });
      } else if (effLang === 'ja') {
        finalExamples.push({ en: `日常の会話で「${clean}」を自然に使ってみましょう。`, vi: `Hãy thử dùng tự nhiên từ «${clean}» (${cleanTrans}) trong hội thoại thường ngày.` });
      } else {
        finalExamples.push({
          en: `Knowing how to use "${clean}" naturally makes everyday English much clearer.`,
          vi: `Nắm vững cách dùng «${clean}» (${cleanTrans}) giúp tiếng Anh giao tiếp hàng ngày rõ ràng hơn nhiều.`
        });
      }
    }

    const defaultCollocByLang = {
      en: { phrase: `use "${clean}" naturally`, meaning: `dùng «${clean}» tự nhiên đúng ngữ cảnh` },
      zh: { phrase: `灵活运用${clean}`, meaning: `vận dụng linh hoạt «${clean}» trong câu` },
      ko: { phrase: `${clean} 표현을 쓰다`, meaning: `dùng biểu hiện «${clean}» tự nhiên` },
      de: { phrase: `${clean} im Alltag nutzen`, meaning: `dùng «${clean}» trong giao tiếp hàng ngày` },
      ja: { phrase: `${clean}を自然に使う`, meaning: `dùng «${clean}» một cách tự nhiên` }
    };

    const finalCollocations = curated?.collocations?.length
      ? curated.collocations
      : collocations.length > 0
      ? collocations.slice(0, 5).map((c) => ({ phrase: c.phrase, meaning: sanitizeVietnameseGloss(c.meaning || '') }))
      : [defaultCollocByLang[effLang] || defaultCollocByLang.en];

    const finalSynonyms = curated?.synonyms?.length
      ? curated.synonyms
      : enrichSynonymsWithNuance(clean, synonyms);

    const finalFamily = curated?.wordFamily?.length
      ? curated.wordFamily
      : (effLang === 'en' ? inferWordFamily(clean) : []);

    const primaryPosLabel = sanitizeVietnameseGloss(curated?.posSummary || packHit?.grammarTag || pos || sanitizedGroups[0]?.pos || grammarTag || 'Từ vựng');
    const finalMistake = curated?.commonMistake || buildMistakeTip(clean, primaryPosLabel, grammarTag, effLang);

    return {
      ok: true,
      word: clean,
      lang: effLang,
      didYouMean: effLang === 'en' ? (didYouMean || '') : '',
      translatedText: cleanTrans,
      phonetic: phonetic || packHit?.phonetic || '',
      cefrLevel: finalCefr,
      cefrBandLabel: cefrMeta.band,
      registerVi: curated?.registerVi || cefrMeta.register,
      posSummary: primaryPosLabel,
      posRoles,
      rankedGroups: sanitizedGroups,
      englishDefinition: effLang === 'en' ? (englishDefinition || '') : '',
      grammarPattern: curated?.grammarPattern || inferGrammarPattern(clean, primaryPosLabel, grammarTag, effLang),
      wordFamily: finalFamily,
      examples: finalExamples.slice(0, 3),
      collocations: finalCollocations.slice(0, 5),
      synonyms: finalSynonyms,
      antonyms: (antonyms || []).slice(0, 4),
      commonMistake: finalMistake
    };
  }

  function createDeepDetailDom(profile, { onSpeak, onLookupWord } = {}) {
    const mk = (tag, cls, text) => {
      const n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text !== undefined && text !== null) n.textContent = String(text);
      return n;
    };
    const wrap = mk('div', 'tele-deep-dict-panel');

    const secMeta = mk('div', 'tele-dd-section');
    const metaTitle = mk('div', 'tele-dd-sec-title', '1. Cấp độ, Loại từ & Cấu trúc dùng');
    const metaGrid = mk('div', 'tele-dd-meta-box');
    const lvlLine = mk('div', 'tele-dd-kv');
    lvlLine.append(mk('strong', '', 'Cấp độ: '), mk('span', '', `${profile.cefrBandLabel || profile.cefrLevel} — ${profile.registerVi || ''}`));
    const posLine = mk('div', 'tele-dd-kv');
    posLine.append(mk('strong', '', 'Loại từ: '), mk('span', '', profile.posSummary || 'Từ vựng'));
    const patLine = mk('div', 'tele-dd-kv');
    patLine.append(mk('strong', '', 'Công thức: '), mk('code', 'tele-dd-pattern', profile.grammarPattern || ''));
    metaGrid.append(lvlLine, posLine, patLine);

    if (profile.englishDefinition) {
      const defLine = mk('div', 'tele-dd-kv');
      defLine.append(mk('strong', '', profile.lang && profile.lang !== 'en' ? 'Định nghĩa gốc: ' : 'Định nghĩa Anh–Anh: '), mk('span', '', profile.englishDefinition));
      metaGrid.appendChild(defLine);
    }
    if (Array.isArray(profile.wordFamily) && profile.wordFamily.length > 0) {
      const famLine = mk('div', 'tele-dd-kv');
      famLine.append(mk('strong', '', 'Họ từ (Word Family): '), mk('span', '', profile.wordFamily.join('  •  ')));
      metaGrid.appendChild(famLine);
    }
    secMeta.append(metaTitle, metaGrid);
    wrap.appendChild(secMeta);

    if (Array.isArray(profile.examples) && profile.examples.length > 0) {
      const secEx = mk('div', 'tele-dd-section');
      secEx.appendChild(mk('div', 'tele-dd-sec-title', '2. Ví dụ song ngữ thực tế'));
      const exList = mk('div', 'tele-dd-list');
      profile.examples.forEach((ex) => {
        const item = mk('div', 'tele-dd-ex-card');
        const topEn = mk('div', 'tele-dd-ex-en');
        topEn.appendChild(mk('span', '', `“${ex.en}”`));
        if (typeof onSpeak === 'function') {
          const spk = mk('button', 'tele-dd-mini-btn', '🔊');
          spk.type = 'button';
          spk.title = 'Nghe câu ví dụ';
          spk.addEventListener('click', (e) => {
            e.stopPropagation();
            onSpeak(ex.en);
          });
          topEn.appendChild(spk);
        }
        item.appendChild(topEn);
        if (ex.vi) {
          item.appendChild(mk('div', 'tele-dd-ex-vi', `→ ${ex.vi}`));
        }
        exList.appendChild(item);
      });
      secEx.appendChild(exList);
      wrap.appendChild(secEx);
    }

    if (Array.isArray(profile.collocations) && profile.collocations.length > 0) {
      const secCol = mk('div', 'tele-dd-section');
      secCol.appendChild(mk('div', 'tele-dd-sec-title', '3. Cụm từ thường gặp (Collocations)'));
      const colGrid = mk('div', 'tele-dd-colloc-list');
      profile.collocations.forEach((c) => {
        const chip = mk('div', 'tele-dd-colloc-item');
        const pBtn = mk('button', 'tele-dd-colloc-term', c.phrase);
        pBtn.type = 'button';
        pBtn.title = 'Bấm để tra cụm này';
        pBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (typeof onLookupWord === 'function') onLookupWord(c.phrase);
          else if (typeof onSpeak === 'function') onSpeak(c.phrase);
        });
        chip.append(pBtn, mk('span', 'tele-dd-colloc-vi', c.meaning ? `— ${c.meaning}` : ''));
        colGrid.appendChild(chip);
      });
      secCol.appendChild(colGrid);
      wrap.appendChild(secCol);
    }

    if ((Array.isArray(profile.synonyms) && profile.synonyms.length > 0) || (Array.isArray(profile.antonyms) && profile.antonyms.length > 0)) {
      const secSyn = mk('div', 'tele-dd-section');
      secSyn.appendChild(mk('div', 'tele-dd-sec-title', '4. Từ đồng nghĩa & Khác biệt sắc thái'));
      const synList = mk('div', 'tele-dd-list');
      (profile.synonyms || []).forEach((s) => {
        const row = mk('div', 'tele-dd-syn-row');
        const wChip = mk('button', 'tele-dd-syn-chip', s.word);
        wChip.type = 'button';
        wChip.addEventListener('click', (e) => {
          e.stopPropagation();
          if (typeof onLookupWord === 'function') onLookupWord(s.word);
        });
        row.append(wChip, mk('span', 'tele-dd-syn-diff', s.diffVi || ''));
        synList.appendChild(row);
      });
      if (Array.isArray(profile.antonyms) && profile.antonyms.length > 0) {
        const antRow = mk('div', 'tele-dd-kv');
        antRow.style.marginTop = '4px';
        antRow.append(mk('strong', '', 'Trái nghĩa: '), mk('span', '', profile.antonyms.join(', ')));
        synList.appendChild(antRow);
      }
      secSyn.appendChild(synList);
      wrap.appendChild(secSyn);
    }

    if (profile.commonMistake) {
      const secErr = mk('div', 'tele-dd-section');
      secErr.appendChild(mk('div', 'tele-dd-sec-title', '5. Lỗi sai phổ biến cần tránh'));
      const errBox = mk('div', 'tele-dd-mistake-box');
      if (profile.commonMistake.wrong) {
        errBox.appendChild(mk('div', 'tele-dd-wrong', `✗ Sai: ${profile.commonMistake.wrong}`));
      }
      if (profile.commonMistake.right) {
        errBox.appendChild(mk('div', 'tele-dd-right', `✓ Đúng: ${profile.commonMistake.right}`));
      }
      if (profile.commonMistake.noteVi) {
        errBox.appendChild(mk('div', 'tele-dd-note', `💡 ${profile.commonMistake.noteVi}`));
      }
      secErr.appendChild(errBox);
      wrap.appendChild(secErr);
    }

    return wrap;
  }

  function buildSystemPromptDeepLexicon(langNameVi = 'Tiếng Anh') {
    return `Bạn là Chuyên gia Từ điển ${langNameVi}–Việt cao cấp của "Tele Language".
Dựa trên từ/cụm từ mục tiêu ("Target Word/Phrase") và câu ngữ cảnh ("Context Sentence"), hãy trả về JSON phân tích chính xác cho người Việt học ${langNameVi}.
QUY TẮC BẮT BUỘC:
1. Ưu tiên nghĩa phổ biến, tự nhiên, thông dụng nhất trong đời sống hiện đại lên đầu tiên ("primaryMeaning").
2. CHỈ phân tích đúng từ/cụm từ mục tiêu, KHÔNG dịch cả câu ngữ cảnh vào nghĩa của từ.
3. Kiểm tra kỹ chính tả tiếng Việt chuẩn NFC, tự nhiên, không lỗi từ vựng.
4. Tất cả câu ví dụ ("examples.en"), cụm kết hợp từ ("collocations.phrase"), từ đồng nghĩa ("synonyms.word") PHẢI viết bằng đúng ${langNameVi} (TUYỆT ĐỐI KHÔNG trộn tiếng Anh nếu đang tra từ ngôn ngữ khác).
CHỈ trả về JSON hợp lệ (không dùng markdown fence):
{
  "primaryMeaning": "nghĩa tiếng Việt phổ biến, tự nhiên nhất trong ngữ cảnh này",
  "didYouMean": "",
  "cefrLevel": "A1..C2 hoặc HSK 1..6 / TOPIK 1..6 / JLPT N5..N1",
  "registerVi": "Ngữ vực & mức độ phổ biến (ngắn gọn 1 dòng tiếng Việt)",
  "posSummary": "Loại từ chi tiết bằng tiếng Việt",
  "posGroups": [
    {"pos": "Loại từ", "meanings": ["nghĩa thông dụng 1", "nghĩa phụ 2"]}
  ],
  "grammarPattern": "Công thức cấu trúc đi kèm trong ${langNameVi}",
  "wordFamily": [],
  "examples": [
    {"en": "Câu ví dụ tự nhiên 1 bằng ${langNameVi}.", "vi": "Bản dịch tiếng Việt tự nhiên 1."},
    {"en": "Câu ví dụ tự nhiên 2 bằng ${langNameVi}.", "vi": "Bản dịch tiếng Việt tự nhiên 2."}
  ],
  "collocations": [
    {"phrase": "cụm từ kết hợp 1 bằng ${langNameVi}", "meaning": "nghĩa tiếng Việt"},
    {"phrase": "cụm từ kết hợp 2 bằng ${langNameVi}", "meaning": "nghĩa tiếng Việt"}
  ],
  "synonyms": [
    {"word": "từ gần nghĩa bằng ${langNameVi}", "diffVi": "Điểm khác biệt sắc thái/ngữ cảnh so với từ gốc"}
  ],
  "antonyms": [],
  "commonMistake": {
    "wrong": "Câu hoặc lỗi sai người Việt hay mắc",
    "right": "Câu hoặc cách dùng chuẩn tự nhiên",
    "noteVi": "Giải thích ngắn gọn 1 câu vì sao sai"
  }
}`;
  }

  const SYSTEM_PROMPT_DEEP_LEXICON = buildSystemPromptDeepLexicon('Tiếng Anh');

  const apiObj = {
    CEFR_DESCRIPTIONS,
    EVERYDAY_CORE_VI_LEXICON,
    CURATED_DEEP_LEXICON,
    SYSTEM_PROMPT_DEEP_LEXICON,
    buildSystemPromptDeepLexicon,
    detectWordLanguage,
    sanitizeVietnameseGloss,
    cleanAndRankMeaningsList,
    resolveEverydayOverride,
    suggestSpellingFix,
    extractSingleCleanSentence,
    synthesizeLocalDeepProfile,
    createDeepDetailDom
  };

  root.TeleCore.DeepDict = apiObj;
  root.TeleCore.DeepDictionary = apiObj;
})();
