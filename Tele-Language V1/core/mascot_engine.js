/*! Tele Language v5.6.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__MASCOT_ENGINE_LOADED__) return;
  root.TeleCore.__MASCOT_ENGINE_LOADED__ = true;

  const SVG_NS = 'http://www.w3.org/2000/svg';
  let uidCounter = 0;

  const MASCOT_CATALOG = [
    {
      id: 'puff',
      nameVi: 'Puff (Mây Mơ Màng)',
      shortVi: 'Puff',
      icon: '☁️',
      accent: '#7C9BFF',
      descVi: 'Đám mây bông xốp dịu dàng đồng hành lúc khởi động'
    },
    {
      id: 'blaze',
      nameVi: 'Blaze (Lửa Phong Độ)',
      shortVi: 'Blaze',
      icon: '🔥',
      accent: '#FF6B35',
      descVi: 'Ngọn lửa nhiệt huyết bùng cháy chuỗi ngày Streak'
    },
    {
      id: 'lumi',
      nameVi: 'Lumi (Sao Vàng Tỏa Sáng)',
      shortVi: 'Lumi',
      icon: '⭐',
      accent: '#FFB830',
      descVi: 'Ngôi sao 5 cánh mũm mĩm rạng rỡ truyền cảm hứng'
    },
    {
      id: 'tako',
      nameVi: 'Tako (Bạch Tuộc Hồng)',
      shortVi: 'Tako',
      icon: '🐙',
      accent: '#F47296',
      descVi: 'Bé bạch tuộc hồng pastel tròn trịa siêu đáng yêu'
    },
    {
      id: 'pomo',
      nameVi: 'Pomo (Đậu Đỏ Năng Lượng)',
      shortVi: 'Pomo',
      icon: '❤️‍🔥',
      accent: '#FF5A36',
      descVi: 'Hạt đậu đỏ san hô chỏm xoắn tràn đầy năng lượng tập trung'
    },
    {
      id: 'boo',
      nameVi: 'Boo (Tinh Linh Tím Mộng Mơ)',
      shortVi: 'Boo',
      icon: '👻',
      accent: '#A58BFF',
      descVi: 'Tinh linh tím lavender lơ lửng dịu êm cho giờ học khuya'
    }
  ];

  const VALID_VARIANTS = new Set(MASCOT_CATALOG.map((m) => m.id));

  // Mở khóa miễn phí 100% toàn bộ Tủ đồ ngay từ đầu (xpRequired: 0, không khóa XP)
  const WARDROBE_OUTFITS = [
    { id: 'none', nameVi: 'Mặc định (Nguyên bản)', icon: '✨', xpRequired: 0, descVi: 'Vẻ đẹp đất sét 3D mềm mịn nguyên bản' },
    { id: 'sprout', nameVi: 'Mầm Lá Non', icon: '🌱', xpRequired: 0, descVi: 'Chồi non xanh mướt trên đỉnh đầu' },
    { id: 'crown', nameVi: 'Vương Miện Hoàng Gia', icon: '👑', xpRequired: 0, descVi: 'Vương miện vàng đính ngọc quý' },
    { id: 'grad_cap', nameVi: 'Mũ Tân Thủ Khoa', icon: '🎓', xpRequired: 0, descVi: 'Mũ cử nhân tua rua vàng chinh phục kỳ thi' },
    { id: 'wizard_hat', nameVi: 'Mũ Phù Thủy Sao Đêm', icon: '🧙', xpRequired: 0, descVi: 'Mũ chóp tím đính sao phép thuật' },
    { id: 'beret', nameVi: 'Mũ Nồi Họa Sĩ Paris', icon: '🎨', xpRequired: 0, descVi: 'Phong cách nghệ sĩ thanh lịch' },
    { id: 'cat_ears', nameVi: 'Tai Mèo Pastel', icon: '🐱', xpRequired: 0, descVi: 'Đôi tai mèo hồng phấn siêu cưng' },
    { id: 'halo', nameVi: 'Vòng Thiên Thần', icon: '😇', xpRequired: 0, descVi: 'Vòng ánh sáng vàng lơ lửng tỏa rạng' },
    { id: 'santa_hat', nameVi: 'Mũ Đỏ Giáng Sinh', icon: '🎅', xpRequired: 0, descVi: 'Mũ nhung đỏ viền bông tuyết trắng' },
    { id: 'explorer_hat', nameVi: 'Mũ Nhà Thám Hiểm', icon: '🤠', xpRequired: 0, descVi: 'Sẵn sàng chu du khắp Bản Đồ Thế Giới' },
    { id: 'straw_hat', nameVi: 'Mũ Rơm Mùa Hè', icon: '👒', xpRequired: 0, descVi: 'Mũ cói ruy băng đỏ nắng vàng biển xanh' },
    { id: 'party_hat', nameVi: 'Mũ Tiệc Chúc Mừng', icon: '🥳', xpRequired: 0, descVi: 'Mũ chóp sắc màu mừng hoàn thành mục tiêu' },
    { id: 'flower_crown', nameVi: 'Vòng Hoa Cúc Xuân', icon: '🌸', xpRequired: 0, descVi: 'Vòng hoa anh đào và cúc trắng dịu dàng' },
    { id: 'headphones', nameVi: 'Tai Nghe Studio Lo-fi', icon: '🎧', xpRequired: 0, descVi: 'Chuẩn chill Lo-fi & luyện nghe Shadowing' },
    { id: 'glasses', nameVi: 'Kính Tròn Tri Thức', icon: '👓', xpRequired: 0, descVi: 'Gọng tròn học giả cho giờ đọc sâu' },
    { id: 'star_shades', nameVi: 'Kính Râm Ngôi Sao', icon: '🕶️', xpRequired: 0, descVi: 'Kính ngôi sao cực ngầu tỏa sáng' },
    { id: 'monocle', nameVi: 'Kính Đơn Quý Tộc', icon: '🧐', xpRequired: 0, descVi: 'Kính một mắt dây vàng tinh anh' },
    { id: 'scarf', nameVi: 'Khăn Choàng Đỏ Ấm', icon: '🧣', xpRequired: 0, descVi: 'Khăn len đỏ sọc vàng ấm áp' },
    { id: 'bowtie', nameVi: 'Nơ Đỏ Lịch Lãm', icon: '🎀', xpRequired: 0, descVi: 'Nơ lụa cổ thanh lịch dự tiệc' },
    { id: 'medal', nameVi: 'Huy Chương Quán Quân', icon: '🏅', xpRequired: 0, descVi: 'Huy chương vàng ngôi sao chiến thắng' },
    { id: 'astronaut', nameVi: 'Mũ Phi Hành Gia', icon: '🧑‍🚀', xpRequired: 0, descVi: 'Kính vòm không gian khám phá ngân hà' }
  ];

  // Tọa độ neo chuẩn xác cho cả 6 Linh thú trên khung 128x128
  const MASCOT_ANCHORS = {
    puff:  { headTopY: 22, hatScale: 0.96, eyeY: 63, leftEyeX: 50.5, rightEyeX: 77.5, earLeftX: 16, earRightX: 112, earY: 60, neckY: 91, neckHalfW: 28 },
    blaze: { headTopY: 15, hatScale: 0.90, eyeY: 61, leftEyeX: 45.0, rightEyeX: 83.0, earLeftX: 21, earRightX: 107, earY: 62, neckY: 96, neckHalfW: 27 },
    lumi:  { headTopY: 14, hatScale: 0.86, eyeY: 57, leftEyeX: 50.0, rightEyeX: 78.0, earLeftX: 23, earRightX: 105, earY: 56, neckY: 88, neckHalfW: 25 },
    tako:  { headTopY: 19, hatScale: 0.98, eyeY: 57, leftEyeX: 49.5, rightEyeX: 78.5, earLeftX: 22, earRightX: 106, earY: 56, neckY: 84, neckHalfW: 29 },
    pomo:  { headTopY: 15, hatScale: 0.88, eyeY: 57, leftEyeX: 50.0, rightEyeX: 78.0, earLeftX: 26, earRightX: 102, earY: 57, neckY: 88, neckHalfW: 26 },
    boo:   { headTopY: 19, hatScale: 0.96, eyeY: 56, leftEyeX: 49.0, rightEyeX: 79.0, earLeftX: 22, earRightX: 106, earY: 56, neckY: 87, neckHalfW: 28 }
  };

  let sharedAudioCtx = null;
  function getAudioCtx() {
    const AudioCtx = root.AudioContext || root.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
  }

  function playClayBounceSound(variant = 'puff') {
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const pitchMap = {
        puff: [290, 540],
        blaze: [360, 680],
        lumi: [420, 780],
        tako: [330, 620],
        pomo: [350, 650],
        boo: [310, 580]
      };
      const [startFreq, peakFreq] = pitchMap[variant] || pitchMap.puff;
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(peakFreq, now + 0.085);
      osc.frequency.exponentialRampToValueAtTime(startFreq * 1.15, now + 0.16);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.17);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.18);
    } catch {}
  }

  /**
   * Chuông êm dịu báo kết thúc phiên Học -> chuyển sang Nghỉ ngơi (Web Audio API).
   */
  function playStudyCompleteChime() {
    try {
      const ctx = getAudioCtx();
      if (!ctx) return false;
      const now = ctx.currentTime;
      // Hợp âm chuông gió ấm áp: C5 -> E5 -> G5 -> B5 -> C6
      const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
      notes.forEach((freq, idx) => {
        const start = now + idx * 0.14;
        const osc = ctx.createOscillator();
        const sub = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        sub.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        sub.frequency.setValueAtTime(freq * 0.5, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.14, start + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.95);
        osc.connect(gain);
        sub.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        sub.start(start);
        osc.stop(start + 1.0);
        sub.stop(start + 1.0);
      });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Chuông tươi vui giàu năng lượng báo hết giờ Nghỉ -> mời quay lại Học tiếp.
   */
  function playRestCompleteChime() {
    try {
      const ctx = getAudioCtx();
      if (!ctx) return false;
      const now = ctx.currentTime;
      // Giai điệu rộn ràng: G4 -> C5 -> E5 -> G5 -> E5 -> C6
      const seq = [
        { f: 392.0, t: 0.0, d: 0.22 },
        { f: 523.25, t: 0.11, d: 0.22 },
        { f: 659.25, t: 0.22, d: 0.24 },
        { f: 783.99, t: 0.34, d: 0.28 },
        { f: 659.25, t: 0.50, d: 0.20 },
        { f: 1046.5, t: 0.64, d: 0.75 }
      ];
      seq.forEach((n) => {
        const start = now + n.t;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(n.f, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.16, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0008, start + n.d);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + n.d + 0.04);
      });
      return true;
    } catch {
      return false;
    }
  }

  function svgEl(tag, attrs = {}, children = []) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== undefined && v !== null) node.setAttribute(k, String(v));
    }
    for (const ch of children) {
      if (ch) node.appendChild(ch);
    }
    return node;
  }

  function normalizeVariant(v) {
    const key = String(v || 'puff').trim().toLowerCase();
    return VALID_VARIANTS.has(key) ? key : 'puff';
  }

  function normalizeExpression(expr) {
    const key = String(expr || 'idle').trim().toLowerCase();
    if (key === 'cheer' || key === 'wave') return 'wave';
    if (key === 'thinking' || key === 'think') return 'thinking';
    if (key === 'sleeping' || key === 'sleep' || key === 'rest') return 'sleeping';
    return 'idle';
  }

  function resolveActiveMascotVariant(deskConfig, isGoalDone = false) {
    const override = String(deskConfig?.mascotOverride || 'auto').trim().toLowerCase();
    if (VALID_VARIANTS.has(override)) return override;
    return isGoalDone ? 'blaze' : 'puff';
  }

  // Tạo đường cong ngôi sao 5 cánh mũm mĩm bo tròn mượt như đất sét 3D (Lumi)
  function buildRoundedStarPath(cx, cy, outerR, innerR, yStretchBottom = 1.05) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const angle = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 === 0 ? outerR : innerR;
      const sinVal = Math.sin(angle);
      const yScale = sinVal > 0 ? yStretchBottom : 1;
      pts.push({
        x: cx + Math.cos(angle) * r,
        y: cy + sinVal * r * yScale
      });
    }
    const n = pts.length;
    const roundFactor = 0.36;
    let d = '';
    for (let i = 0; i < n; i++) {
      const prev = pts[(i - 1 + n) % n];
      const cur = pts[i];
      const next = pts[(i + 1) % n];
      const p1x = cur.x + (prev.x - cur.x) * roundFactor;
      const p1y = cur.y + (prev.y - cur.y) * roundFactor;
      const p2x = cur.x + (next.x - cur.x) * roundFactor;
      const p2y = cur.y + (next.y - cur.y) * roundFactor;
      if (i === 0) {
        d += `M ${p1x.toFixed(2)} ${p1y.toFixed(2)} `;
      } else {
        d += `L ${p1x.toFixed(2)} ${p1y.toFixed(2)} `;
      }
      d += `Q ${cur.x.toFixed(2)} ${cur.y.toFixed(2)} ${p2x.toFixed(2)} ${p2y.toFixed(2)} `;
    }
    return `${d}Z`;
  }

  const LUMI_STAR_PATH = buildRoundedStarPath(64, 62, 50, 32.5, 1.04);

  /**
   * Dựng khuôn mặt biểu cảm 4 trạng thái (idle / wave / thinking / sleeping)
   * cho các nhân vật mắt tròn lòng trắng (Puff, Lumi, Tako, Pomo) hoặc mắt ngọc đen (Boo).
   */
  function buildExpressiveFace({
    variant,
    expression,
    leftX = 50,
    rightX = 78,
    eyeY = 57,
    mouthY = 71,
    hasWhiteSclera = true,
    hasBrows = true,
    browColor = '#4A2416',
    pupilColor = '#2A1610',
    mouthStroke = '#3E1C14',
    blushColor = ''
  }) {
    const g = svgEl('g', { class: `tele-mascot-face expr-${expression}` });

    if (blushColor) {
      g.append(
        svgEl('ellipse', { cx: leftX - 12, cy: mouthY - 1, rx: 7.2, ry: 4.3, fill: blushColor, opacity: '0.42' }),
        svgEl('ellipse', { cx: rightX + 12, cy: mouthY - 1, rx: 7.2, ry: 4.3, fill: blushColor, opacity: '0.42' })
      );
    }

    if (expression === 'sleeping') {
      if (hasBrows) {
        g.append(
          svgEl('path', { d: `M${leftX - 6} ${eyeY - 11} Q${leftX} ${eyeY - 13.5} ${leftX + 5} ${eyeY - 11}`, stroke: browColor, 'stroke-width': '2.4', 'stroke-linecap': 'round', fill: 'none', opacity: '0.85' }),
          svgEl('path', { d: `M${rightX - 5} ${eyeY - 11} Q${rightX} ${eyeY - 13.5} ${rightX + 6} ${eyeY - 11}`, stroke: browColor, 'stroke-width': '2.4', 'stroke-linecap': 'round', fill: 'none', opacity: '0.85' })
        );
      }
      g.append(
        svgEl('path', { d: `M${leftX - 8} ${eyeY + 1} Q${leftX} ${eyeY + 8.5} ${leftX + 8} ${eyeY + 1}`, stroke: mouthStroke, 'stroke-width': '3.4', 'stroke-linecap': 'round', fill: 'none' }),
        svgEl('path', { d: `M${rightX - 8} ${eyeY + 1} Q${rightX} ${eyeY + 8.5} ${rightX + 8} ${eyeY + 1}`, stroke: mouthStroke, 'stroke-width': '3.4', 'stroke-linecap': 'round', fill: 'none' }),
        svgEl('path', { d: `M59.5 ${mouthY - 1} Q64 ${mouthY + 3.2} 68.5 ${mouthY - 1}`, stroke: mouthStroke, 'stroke-width': '2.8', 'stroke-linecap': 'round', fill: 'none' })
      );
      return g;
    }

    const pupilShiftX = expression === 'thinking' ? -2.2 : (expression === 'wave' ? 1.1 : 0.6);
    const pupilShiftY = expression === 'thinking' ? -2.4 : -0.5;

    if (hasBrows) {
      const leftLift = expression === 'thinking' ? -2.5 : (expression === 'wave' ? -2 : 0);
      const rightLift = expression === 'wave' ? -2 : 0;
      g.append(
        svgEl('path', {
          d: `M${leftX - 7.5} ${eyeY - 12.5 + leftLift} Q${leftX - 1} ${eyeY - 16.5 + leftLift} ${leftX + 5.5} ${eyeY - 13 + leftLift}`,
          stroke: browColor,
          'stroke-width': '2.9',
          'stroke-linecap': 'round',
          fill: 'none'
        }),
        svgEl('path', {
          d: `M${rightX - 5.5} ${eyeY - 13 + rightLift} Q${rightX + 1} ${eyeY - 16.5 + rightLift} ${rightX + 7.5} ${eyeY - 12.5 + rightLift}`,
          stroke: browColor,
          'stroke-width': '2.9',
          'stroke-linecap': 'round',
          fill: 'none'
        })
      );
    }

    const eyesGroup = svgEl('g', { class: 'tele-mascot-eyes' });
    if (hasWhiteSclera) {
      const rxS = variant === 'puff' ? 7.6 : 9.4;
      const ryS = variant === 'puff' ? 10.6 : 11.2;
      const rxP = variant === 'puff' ? 4.8 : 6.1;
      const ryP = variant === 'puff' ? 7.0 : 7.4;

      const makeEye = (cx) => {
        const pupil = svgEl('g', { class: 'tele-mascot-pupil' }, [
          svgEl('ellipse', { cx: cx + pupilShiftX, cy: eyeY + pupilShiftY, rx: rxP, ry: ryP, fill: pupilColor }),
          svgEl('circle', { cx: cx + pupilShiftX - 2.1, cy: eyeY + pupilShiftY - 2.8, r: '2.3', fill: '#FFFFFF' }),
          svgEl('circle', { cx: cx + pupilShiftX + 1.9, cy: eyeY + pupilShiftY + 2.6, r: '1.1', fill: '#FFFFFF', opacity: '0.75' })
        ]);
        return [
          svgEl('ellipse', { cx, cy: eyeY + 1, rx: rxS + 0.6, ry: ryS + 0.6, fill: '#000000', opacity: '0.10' }),
          svgEl('ellipse', { cx, cy: eyeY, rx: rxS, ry: ryS, fill: '#FFFFFF' }),
          pupil
        ];
      };
      eyesGroup.append(...makeEye(leftX), ...makeEye(rightX));
    } else {
      // Boo style: Đôi mắt tròn đen láy long lanh trực tiếp trên nền pastel (như ảnh mẫu Boo)
      const makeDarkEye = (cx) =>
        svgEl('g', { class: 'tele-mascot-pupil' }, [
          svgEl('ellipse', { cx: cx + pupilShiftX * 0.7, cy: eyeY + pupilShiftY * 0.7, rx: '7.4', ry: '8.8', fill: pupilColor }),
          svgEl('circle', { cx: cx + pupilShiftX * 0.7 - 2.3, cy: eyeY + pupilShiftY * 0.7 - 3.1, r: '2.5', fill: '#FFFFFF' }),
          svgEl('circle', { cx: cx + pupilShiftX * 0.7 + 2.1, cy: eyeY + pupilShiftY * 0.7 + 2.8, r: '1.1', fill: '#FFFFFF', opacity: '0.65' })
        ]);
      eyesGroup.append(makeDarkEye(leftX), makeDarkEye(rightX));
    }
    g.appendChild(eyesGroup);

    // Miệng theo từng nhân vật & biểu cảm
    const openJoyMouth = expression === 'wave' || (variant === 'lumi' && expression === 'idle');
    if (openJoyMouth) {
      const mClipId = `mc_${uidCounter}_${variant}_${expression}`;
      g.append(
        svgEl('defs', {}, [
          svgEl('clipPath', { id: mClipId }, [
            svgEl('path', { d: `M55.5 ${mouthY - 2} Q64 ${mouthY - 0.5} 72.5 ${mouthY - 2} Q72 ${mouthY + 9.5} 64 ${mouthY + 9.5} Q56 ${mouthY + 9.5} 55.5 ${mouthY - 2} Z` })
          ])
        ]),
        svgEl('g', { 'clip-path': `url(#${mClipId})` }, [
          svgEl('rect', { x: '53', y: mouthY - 4, width: '22', height: '16', fill: '#4E1D16' }),
          svgEl('ellipse', { cx: '64', cy: mouthY + 7.2, rx: '6.8', ry: '4.6', fill: '#FF7582' })
        ])
      );
    } else if (expression === 'thinking') {
      g.append(
        svgEl('path', {
          d: `M59.5 ${mouthY - 0.5} Q63.5 ${mouthY + 3.2} 67.8 ${mouthY - 1.4}`,
          stroke: mouthStroke,
          'stroke-width': '3.0',
          'stroke-linecap': 'round',
          fill: 'none'
        })
      );
    } else {
      g.append(
        svgEl('path', {
          d: `M57.5 ${mouthY - 1} Q64 ${mouthY + 5.2} 70.5 ${mouthY - 1}`,
          stroke: mouthStroke,
          'stroke-width': '3.2',
          'stroke-linecap': 'round',
          fill: 'none'
        })
      );
    }

    return g;
  }

  function buildCheerRays(x, y, colorHex) {
    return svgEl('g', { class: 'tele-mascot-rays' }, [
      svgEl('line', { x1: x, y1: y, x2: x + 4, y2: y - 9, stroke: colorHex, 'stroke-width': '3.6', 'stroke-linecap': 'round' }),
      svgEl('line', { x1: x + 7, y1: y + 4, x2: x + 15, y2: y - 1, stroke: colorHex, 'stroke-width': '3.6', 'stroke-linecap': 'round' })
    ]);
  }

  function buildSleepZzz(x, y, colorHex = '#94A3B8') {
    return svgEl('g', { class: 'tele-mascot-zzz', opacity: '0.88' }, [
      svgEl('text', { x, y, fill: colorHex, 'font-size': '11', 'font-weight': '800', 'font-family': 'sans-serif' }, [document.createTextNode('z')]),
      svgEl('text', { x: x + 8, y: y - 9, fill: colorHex, 'font-size': '14', 'font-weight': '800', 'font-family': 'sans-serif' }, [document.createTextNode('Z')])
    ]);
  }

  // =========================================================================
  // TỦ ĐỒ 20 PHỤ KIỆN / TRANG PHỤC CĂN CHỈNH CHUẨN XÁC CHO CẢ 6 LINH THÚ
  // =========================================================================
  function buildOutfitLayer(outfitId, variant = 'puff', uid = 'u1') {
    if (!outfitId || outfitId === 'none') return null;
    const a = MASCOT_ANCHORS[variant] || MASCOT_ANCHORS.puff;
    const g = svgEl('g', { class: `tele-mascot-outfit outfit-${outfitId}` });

    if (outfitId === 'sprout') {
      const ty = a.headTopY;
      g.append(
        svgEl('path', { d: `M64 ${ty + 4} Q64 ${ty - 9} 66 ${ty - 12}`, stroke: '#2E7D32', 'stroke-width': '3.2', 'stroke-linecap': 'round', fill: 'none' }),
        svgEl('path', { d: `M65 ${ty - 9} C54 ${ty - 16} 48 ${ty - 7} 58 ${ty - 3} C61 ${ty - 2} 64 ${ty - 5} 65 ${ty - 9} Z`, fill: '#66BB6A', stroke: '#2E7D32', 'stroke-width': '1.4' }),
        svgEl('path', { d: `M66 ${ty - 10} C76 ${ty - 18} 82 ${ty - 8} 72 ${ty - 4} C69 ${ty - 3} 67 ${ty - 6} 66 ${ty - 10} Z`, fill: '#81C784', stroke: '#2E7D32', 'stroke-width': '1.4' })
      );
      return g;
    }

    if (outfitId === 'crown') {
      const ty = a.headTopY + 3;
      g.append(
        svgEl('path', {
          d: `M43 ${ty} L40 ${ty - 16} L53 ${ty - 7} L64 ${ty - 20} L75 ${ty - 7} L88 ${ty - 16} L85 ${ty} Z`,
          fill: '#FFD43B',
          stroke: '#B7791F',
          'stroke-width': '2.2',
          'stroke-linejoin': 'round'
        }),
        svgEl('rect', { x: '42', y: ty - 3, width: '44', height: '5.5', rx: '2.6', fill: '#F59E0B', stroke: '#B7791F', 'stroke-width': '1.6' }),
        svgEl('circle', { cx: '64', cy: ty - 9, r: '3.1', fill: '#EF4444' }),
        svgEl('circle', { cx: '51', cy: ty - 5.5, r: '2.2', fill: '#3B82F6' }),
        svgEl('circle', { cx: '77', cy: ty - 5.5, r: '2.2', fill: '#10B981' })
      );
      return g;
    }

    if (outfitId === 'grad_cap') {
      const ty = a.headTopY + 2;
      g.append(
        svgEl('path', { d: `M45 ${ty} Q64 ${ty + 7} 83 ${ty} L80 ${ty - 8} L48 ${ty - 8} Z`, fill: '#1E293B', stroke: '#0F172A', 'stroke-width': '1.8' }),
        svgEl('polygon', { points: `64,${ty - 18} 96,${ty - 8} 64,${ty + 1} 32,${ty - 8}`, fill: '#334155', stroke: '#0F172A', 'stroke-width': '2' }),
        svgEl('circle', { cx: '64', cy: ty - 8.5, r: '2.6', fill: '#FBBF24' }),
        svgEl('path', { d: `M64 ${ty - 8.5} Q80 ${ty - 5} 88 ${ty + 6}`, stroke: '#FBBF24', 'stroke-width': '2.4', fill: 'none', 'stroke-linecap': 'round' }),
        svgEl('circle', { cx: '88', cy: ty + 7, r: '3.2', fill: '#F59E0B' })
      );
      return g;
    }

    if (outfitId === 'wizard_hat') {
      const ty = a.headTopY + 5;
      g.append(
        svgEl('ellipse', { cx: '64', cy: ty, rx: '35', ry: '7.5', fill: '#4C1D95', stroke: '#2E1065', 'stroke-width': '2' }),
        svgEl('path', { d: `M43 ${ty - 1} C47 ${ty - 18} 58 ${ty - 27} 74 ${ty - 30} C70 ${ty - 21} 76 ${ty - 14} 85 ${ty - 1} Z`, fill: '#6D28D9', stroke: '#2E1065', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
        svgEl('path', { d: `M44 ${ty - 3} Q64 ${ty + 2} 84 ${ty - 3}`, stroke: '#FBBF24', 'stroke-width': '4', fill: 'none', 'stroke-linecap': 'round' }),
        svgEl('circle', { cx: '63', cy: ty - 13, r: '2.5', fill: '#FDE047' }),
        svgEl('circle', { cx: '71', cy: ty - 8, r: '1.6', fill: '#FDE047' })
      );
      return g;
    }

    if (outfitId === 'beret') {
      const ty = a.headTopY + 4;
      g.append(
        svgEl('path', { d: `M37 ${ty + 2} C34 ${ty - 11} 55 ${ty - 17} 78 ${ty - 12} C92 ${ty - 9} 94 ${ty + 1} 84 ${ty + 3} Q62 ${ty + 6} 37 ${ty + 2} Z`, fill: '#E11D48', stroke: '#881337', 'stroke-width': '2' }),
        svgEl('path', { d: `M63 ${ty - 14} Q65 ${ty - 19} 68 ${ty - 18}`, stroke: '#881337', 'stroke-width': '2.6', 'stroke-linecap': 'round', fill: 'none' })
      );
      return g;
    }

    if (outfitId === 'cat_ears') {
      const isNarrowTop = variant === 'pomo' || variant === 'lumi' || variant === 'blaze';
      const ty = a.headTopY + (isNarrowTop ? 13 : 7);
      const inX = isNarrowTop ? 6 : 0;
      g.append(
        svgEl('path', { d: `M${35 + inX} ${ty + 6} L${29 + inX} ${ty - 13} L${50 + inX * 0.5} ${ty - 2} Z`, fill: '#FDA4AF', stroke: '#BE123C', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
        svgEl('path', { d: `M${37 + inX} ${ty + 3} L${33 + inX} ${ty - 8} L${46 + inX * 0.5} ${ty - 1} Z`, fill: '#FFE4E6' }),
        svgEl('path', { d: `M${93 - inX} ${ty + 6} L${99 - inX} ${ty - 13} L${78 - inX * 0.5} ${ty - 2} Z`, fill: '#FDA4AF', stroke: '#BE123C', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
        svgEl('path', { d: `M${91 - inX} ${ty + 3} L${95 - inX} ${ty - 8} L${82 - inX * 0.5} ${ty - 1} Z`, fill: '#FFE4E6' })
      );
      return g;
    }

    if (outfitId === 'halo') {
      const ty = Math.max(8, a.headTopY - 8);
      g.append(
        svgEl('ellipse', { cx: '64', cy: ty, rx: '24', ry: '5.6', fill: 'none', stroke: '#FDE047', 'stroke-width': '5.5', opacity: '0.45' }),
        svgEl('ellipse', { cx: '64', cy: ty, rx: '24', ry: '5.6', fill: 'none', stroke: '#FACC15', 'stroke-width': '3' })
      );
      return g;
    }

    if (outfitId === 'santa_hat') {
      const ty = a.headTopY + 5;
      g.append(
        svgEl('path', { d: `M40 ${ty} C44 ${ty - 20} 68 ${ty - 24} 90 ${ty - 8} L84 ${ty} Z`, fill: '#EF4444', stroke: '#991B1B', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
        svgEl('rect', { x: '37', y: ty - 4, width: '52', height: '9', rx: '4.5', fill: '#FFFFFF', stroke: '#CBD5E1', 'stroke-width': '1.6' }),
        svgEl('circle', { cx: '92', cy: ty - 7, r: '6.2', fill: '#FFFFFF', stroke: '#CBD5E1', 'stroke-width': '1.6' })
      );
      return g;
    }

    if (outfitId === 'explorer_hat') {
      const ty = a.headTopY + 5;
      g.append(
        svgEl('ellipse', { cx: '64', cy: ty, rx: '35', ry: '8', fill: '#C89B62', stroke: '#7A542E', 'stroke-width': '2.1' }),
        svgEl('path', { d: `M41 ${ty - 1} C43 ${ty - 17} 53 ${ty - 19} 64 ${ty - 17} C75 ${ty - 19} 85 ${ty - 17} 87 ${ty - 1} Z`, fill: '#D9AE73', stroke: '#7A542E', 'stroke-width': '2.1' }),
        svgEl('path', { d: `M41.5 ${ty - 3.5} Q64 ${ty + 0.5} 86.5 ${ty - 3.5}`, stroke: '#B8432E', 'stroke-width': '4.2', 'stroke-linecap': 'round', fill: 'none' })
      );
      return g;
    }

    if (outfitId === 'straw_hat') {
      const ty = a.headTopY + 5;
      g.append(
        svgEl('ellipse', { cx: '64', cy: ty, rx: '38', ry: '7.5', fill: '#FDE68A', stroke: '#B45309', 'stroke-width': '2' }),
        svgEl('path', { d: `M43 ${ty - 1} C45 ${ty - 15} 83 ${ty - 15} 85 ${ty - 1} Z`, fill: '#FCD34D', stroke: '#B45309', 'stroke-width': '2' }),
        svgEl('path', { d: `M43.5 ${ty - 3} Q64 ${ty + 1} 84.5 ${ty - 3}`, stroke: '#EF4444', 'stroke-width': '4.2', 'stroke-linecap': 'round', fill: 'none' })
      );
      return g;
    }

    if (outfitId === 'party_hat') {
      const ty = a.headTopY + 4;
      g.append(
        svgEl('polygon', { points: `50,${ty} 64,${ty - 24} 78,${ty}`, fill: '#EC4899', stroke: '#9D174D', 'stroke-width': '2', 'stroke-linejoin': 'round' }),
        svgEl('line', { x1: '55', y1: ty - 8, x2: '73', y2: ty - 8, stroke: '#FDE047', 'stroke-width': '2.6' }),
        svgEl('line', { x1: '59', y1: ty - 16, x2: '69', y2: ty - 16, stroke: '#38BDF8', 'stroke-width': '2.6' }),
        svgEl('circle', { cx: '64', cy: ty - 25, r: '4.2', fill: '#FDE047', stroke: '#CA8A04', 'stroke-width': '1.4' })
      );
      return g;
    }

    if (outfitId === 'flower_crown') {
      const ty = a.headTopY + 6;
      g.append(
        svgEl('path', { d: `M38 ${ty + 1} Q64 ${ty - 6} 90 ${ty + 1}`, stroke: '#15803D', 'stroke-width': '3.5', 'stroke-linecap': 'round', fill: 'none' }),
        ...[44, 57, 71, 84].map((fx, idx) =>
          svgEl('g', { transform: `translate(${fx}, ${ty - (idx === 1 || idx === 2 ? 2.5 : 0)})` }, [
            svgEl('circle', { cx: '0', cy: '0', r: '5.4', fill: idx % 2 === 0 ? '#F9A8D4' : '#FFFFFF', stroke: '#DB2777', 'stroke-width': '1.2' }),
            svgEl('circle', { cx: '0', cy: '0', r: '2.2', fill: '#FACC15' })
          ])
        )
      );
      return g;
    }

    if (outfitId === 'headphones') {
      const lx = a.earLeftX;
      const rx = a.earRightX;
      const ey = a.earY;
      const ty = Math.max(10, a.headTopY - 4);
      g.append(
        svgEl('path', { d: `M${lx + 5} ${ey} C${lx + 5} ${ty + 8} 42 ${ty} 64 ${ty} C86 ${ty} ${rx - 5} ${ty + 8} ${rx - 5} ${ey}`, stroke: '#2B3040', 'stroke-width': '6', 'stroke-linecap': 'round', fill: 'none' }),
        svgEl('path', { d: `M46 ${ty + 2} Q64 ${ty - 2} 82 ${ty + 2}`, stroke: '#FF7A59', 'stroke-width': '4.2', 'stroke-linecap': 'round', fill: 'none' }),
        svgEl('rect', { x: lx - 2, y: ey - 11, width: '13', height: '24', rx: '6.5', fill: '#FF7A59', stroke: '#2B3040', 'stroke-width': '2.2' }),
        svgEl('rect', { x: rx - 11, y: ey - 11, width: '13', height: '24', rx: '6.5', fill: '#FF7A59', stroke: '#2B3040', 'stroke-width': '2.2' })
      );
      return g;
    }

    if (outfitId === 'glasses') {
      const ey = a.eyeY;
      const lx = a.leftEyeX;
      const rx = a.rightEyeX;
      g.append(
        svgEl('circle', { cx: lx, cy: ey, r: '12.2', fill: 'rgba(255,255,255,0.16)', stroke: '#3B2F2F', 'stroke-width': '3' }),
        svgEl('circle', { cx: rx, cy: ey, r: '12.2', fill: 'rgba(255,255,255,0.16)', stroke: '#3B2F2F', 'stroke-width': '3' }),
        svgEl('path', { d: `M${lx + 12} ${ey} Q64 ${ey - 3} ${rx - 12} ${ey}`, stroke: '#3B2F2F', 'stroke-width': '3', fill: 'none' }),
        svgEl('circle', { cx: lx - 4.5, cy: ey - 4.5, r: '2', fill: '#FFFFFF', opacity: '0.75' }),
        svgEl('circle', { cx: rx - 4.5, cy: ey - 4.5, r: '2', fill: '#FFFFFF', opacity: '0.75' })
      );
      return g;
    }

    if (outfitId === 'star_shades') {
      const ey = a.eyeY;
      const lx = a.leftEyeX;
      const rx = a.rightEyeX;
      const miniStar = (cx, cy) => buildRoundedStarPath(cx, cy, 14, 7.5, 1.0);
      g.append(
        svgEl('path', { d: miniStar(lx, ey), fill: '#EC4899', fillOpacity: '0.82', stroke: '#FDE047', 'stroke-width': '2.4' }),
        svgEl('path', { d: miniStar(rx, ey), fill: '#EC4899', fillOpacity: '0.82', stroke: '#FDE047', 'stroke-width': '2.4' }),
        svgEl('line', { x1: lx + 9, y1: ey, x2: rx - 9, y2: ey, stroke: '#FDE047', 'stroke-width': '3' })
      );
      return g;
    }

    if (outfitId === 'monocle') {
      const ey = a.eyeY;
      const rx = a.rightEyeX;
      g.append(
        svgEl('circle', { cx: rx, cy: ey, r: '12.5', fill: 'rgba(254, 240, 138, 0.18)', stroke: '#D97706', 'stroke-width': '3' }),
        svgEl('path', { d: `M${rx + 10} ${ey + 7} Q${rx + 14} ${ey + 22} ${rx + 6} ${ey + 30}`, stroke: '#F59E0B', 'stroke-width': '2', 'stroke-dasharray': '2.5 2.5', fill: 'none' })
      );
      return g;
    }

    if (outfitId === 'scarf') {
      const ny = a.neckY;
      const hw = a.neckHalfW;
      g.append(
        svgEl('path', {
          d: `M${64 - hw} ${ny - 3} Q64 ${ny + 7} ${64 + hw} ${ny - 3} Q${64 + hw + 2} ${ny + 5} ${64 + hw - 5} ${ny + 7} Q64 ${ny + 14} ${64 - hw + 5} ${ny + 7} Q${64 - hw - 2} ${ny + 5} ${64 - hw} ${ny - 3} Z`,
          fill: '#E04F3E',
          stroke: '#8F291D',
          'stroke-width': '2'
        }),
        svgEl('path', {
          d: `M71 ${ny + 3} L78 ${ny + 20} Q72 ${ny + 23} 66 ${ny + 19} L64 ${ny + 4} Z`,
          fill: '#F26B5B',
          stroke: '#8F291D',
          'stroke-width': '2'
        }),
        svgEl('line', { x1: '50', y1: ny, x2: '50', y2: ny + 7, stroke: '#FFD166', 'stroke-width': '2.3' }),
        svgEl('line', { x1: '64', y1: ny + 2, x2: '64', y2: ny + 9, stroke: '#FFD166', 'stroke-width': '2.3' }),
        svgEl('line', { x1: '78', y1: ny, x2: '78', y2: ny + 7, stroke: '#FFD166', 'stroke-width': '2.3' })
      );
      return g;
    }

    if (outfitId === 'bowtie') {
      const ny = a.neckY - 2;
      g.append(
        svgEl('path', { d: `M64 ${ny} L49 ${ny - 8} Q46 ${ny} 49 ${ny + 8} Z`, fill: '#E11D48', stroke: '#881337', 'stroke-width': '1.8' }),
        svgEl('path', { d: `M64 ${ny} L79 ${ny - 8} Q82 ${ny} 79 ${ny + 8} Z`, fill: '#E11D48', stroke: '#881337', 'stroke-width': '1.8' }),
        svgEl('circle', { cx: '64', cy: ny, r: '4.2', fill: '#FB7185', stroke: '#881337', 'stroke-width': '1.8' })
      );
      return g;
    }

    if (outfitId === 'medal') {
      const ny = a.neckY - 3;
      g.append(
        svgEl('path', { d: `M48 ${ny - 4} L64 ${ny + 9} L80 ${ny - 4}`, stroke: '#2563EB', 'stroke-width': '4.2', 'stroke-linecap': 'round', fill: 'none' }),
        svgEl('circle', { cx: '64', cy: ny + 14, r: '8.5', fill: '#FBBF24', stroke: '#B45309', 'stroke-width': '2' }),
        svgEl('path', { d: buildRoundedStarPath(64, ny + 14, 5.2, 2.6, 1.0), fill: '#FEF08A' })
      );
      return g;
    }

    if (outfitId === 'astronaut') {
      g.append(
        svgEl('circle', { cx: '64', cy: '60', r: '49', fill: 'rgba(186, 230, 253, 0.14)', stroke: '#E2E8F0', 'stroke-width': '4.5' }),
        svgEl('circle', { cx: '64', cy: '60', r: '49', fill: 'none', stroke: '#64748B', 'stroke-width': '1.5' }),
        svgEl('path', { d: 'M31 36 Q44 22 63 21', stroke: '#FFFFFF', 'stroke-width': '3.5', 'stroke-linecap': 'round', fill: 'none', opacity: '0.78' }),
        svgEl('rect', { x: '44', y: '104', width: '40', height: '8', rx: '4', fill: '#CBD5E1', stroke: '#475569', 'stroke-width': '1.8' })
      );
      return g;
    }

    return null;
  }

  // =========================================================================
  // BỘ DỰNG HÌNH 3D SOFT-CLAY SVG CHO CẢ 6 LINH THÚ × 4 BIỂU CẢM
  // =========================================================================
  function createMascotSvg({ variant = 'puff', expression = 'idle', outfit = 'none', size = 48, interactive = true } = {}) {
    uidCounter += 1;
    const uid = `tm_${uidCounter}`;
    const v = normalizeVariant(variant);
    const expr = normalizeExpression(expression);
    const meta = MASCOT_CATALOG.find((m) => m.id === v) || MASCOT_CATALOG[0];

    const svg = svgEl('svg', {
      viewBox: '0 0 128 128',
      width: size,
      height: size,
      fill: 'none',
      class: `tele-clay-mascot tele-mascot-${v} tele-expr-${expr}${interactive ? ' is-interactive' : ''}`,
      'data-variant': v,
      'data-expression': expr,
      role: 'img',
      'aria-label': meta.nameVi
    });

    if (v === 'puff') {
      const defs = svgEl('defs', {}, [
        svgEl('linearGradient', { id: `puffGrad_${uid}`, x1: '14', y1: '18', x2: '114', y2: '106', gradientUnits: 'userSpaceOnUse' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#7ED0FF' }),
          svgEl('stop', { offset: '52%', 'stop-color': '#A9A4FF' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#FF9EC4' })
        ]),
        svgEl('radialGradient', { id: `puffClayHi_${uid}`, cx: '34%', cy: '24%', r: '65%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#FFFFFF', 'stop-opacity': '0.68' }),
          svgEl('stop', { offset: '58%', 'stop-color': '#FFFFFF', 'stop-opacity': '0.08' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#2B255A', 'stop-opacity': '0.20' })
        ]),
        svgEl('filter', { id: `puffDrop_${uid}`, x: '-16%', y: '-14%', width: '132%', height: '136%' }, [
          svgEl('feDropShadow', { dx: '0', dy: '5', stdDeviation: '4.5', 'flood-color': '#1B2246', 'flood-opacity': '0.24' })
        ])
      ]);
      const cloudPath = 'M36 96H92C105.8 96 116 86.2 116 73.2C116 61.8 108.1 52.3 97.2 50.1C95.4 37.6 86.2 28.4 74.6 28.4C70.8 28.4 67.3 29.5 64.2 31.4C59.8 24.8 52.4 20.8 44.2 22.2C33.8 24 26.2 33.4 26.2 44.6C26.2 46.5 26.5 48.3 27 50C17.8 52.8 12 61.4 12 71.8C12 85.4 22.6 96 36 96Z';
      const bodyGroup = svgEl('g', { filter: `url(#puffDrop_${uid})` }, [
        svgEl('path', { d: cloudPath, fill: `url(#puffGrad_${uid})` }),
        svgEl('path', { d: cloudPath, fill: `url(#puffClayHi_${uid})` })
      ]);
      const face = buildExpressiveFace({
        variant: 'puff',
        expression: expr,
        leftX: 50.5,
        rightX: 77.5,
        eyeY: 62,
        mouthY: 75,
        hasWhiteSclera: true,
        hasBrows: expr !== 'idle',
        browColor: '#3B346E',
        pupilColor: '#191D33',
        mouthStroke: '#2C2852',
        blushColor: '#FF6EA3'
      });
      svg.append(defs, bodyGroup, face);
      if (expr === 'wave') {
        svg.append(
          svgEl('ellipse', { cx: '108', cy: '48', rx: '9', ry: '7', transform: 'rotate(-28 108 48)', fill: '#C8B8FF', stroke: '#8E84E8', 'stroke-width': '1.5' }),
          buildCheerRays(106, 33, '#818CF8')
        );
      } else if (expr === 'thinking') {
        svg.append(svgEl('ellipse', { cx: '78', cy: '80', rx: '8.5', ry: '6.5', transform: 'rotate(-16 78 80)', fill: '#D8CCFF', stroke: '#8E84E8', 'stroke-width': '1.4' }));
      } else if (expr === 'sleeping') {
        svg.append(buildSleepZzz(94, 34, '#818CF8'));
      }
    } else if (v === 'blaze') {
      const defs = svgEl('defs', {}, [
        svgEl('linearGradient', { id: `blazeGrad_${uid}`, x1: '64', y1: '10', x2: '64', y2: '112', gradientUnits: 'userSpaceOnUse' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#FFB62E' }),
          svgEl('stop', { offset: '52%', 'stop-color': '#FF6F2C' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#EA3838' })
        ]),
        svgEl('radialGradient', { id: `blazeCore_${uid}`, cx: '46%', cy: '62%', r: '48%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#FFE678', 'stop-opacity': '0.72' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#FF4B4B', 'stop-opacity': '0' })
        ]),
        svgEl('filter', { id: `blazeDrop_${uid}`, x: '-16%', y: '-14%', width: '132%', height: '136%' }, [
          svgEl('feDropShadow', { dx: '0', dy: '5', stdDeviation: '4.5', 'flood-color': '#52150C', 'flood-opacity': '0.28' })
        ])
      ]);
      const flamePath = 'M65 12C69.5 26.5 83.5 34.5 86.5 49.5C91.5 44.5 95.2 38.5 95.2 32.5C104.5 42.5 108.5 56.8 106.5 72C104.2 94.2 86.2 110 64 110C41.8 110 22.8 94.2 21.5 71C20.5 54.8 27.8 40.8 36.8 32.8C35.8 39.8 38.8 45.8 43.8 48.8C44.8 32.8 56.8 21.5 65 12Z';
      const bodyGroup = svgEl('g', { filter: `url(#blazeDrop_${uid})` }, [
        svgEl('path', { d: flamePath, fill: `url(#blazeGrad_${uid})` }),
        svgEl('path', { d: flamePath, fill: `url(#blazeCore_${uid})` })
      ]);
      svg.append(defs, bodyGroup);

      if (expr === 'sleeping') {
        const faceSleep = buildExpressiveFace({
          variant: 'blaze',
          expression: 'sleeping',
          leftX: 48,
          rightX: 80,
          eyeY: 64,
          mouthY: 80,
          hasWhiteSclera: false,
          hasBrows: true,
          browColor: '#5C190E',
          mouthStroke: '#4A120D'
        });
        svg.append(faceSleep, buildSleepZzz(94, 34, '#FB923C'));
      } else {
        const shadesY = expr === 'thinking' ? 49 : 52;
        const shadesGroup = svgEl('g', { class: 'tele-mascot-pupil' }, [
          svgEl('rect', { x: '27', y: shadesY, width: '32', height: '20', rx: '6.5', fill: '#161821' }),
          svgEl('rect', { x: '69', y: shadesY, width: '32', height: '20', rx: '6.5', fill: '#161821' }),
          svgEl('rect', { x: '56', y: shadesY + 4.5, width: '16', height: '5.5', rx: '2.5', fill: '#161821' }),
          svgEl('rect', { x: '31', y: shadesY + 3.5, width: '24', height: '13', rx: '4', fill: '#282D3E' }),
          svgEl('rect', { x: '73', y: shadesY + 3.5, width: '24', height: '13', rx: '4', fill: '#282D3E' }),
          svgEl('path', { d: `M34 ${shadesY + 4}H40L36 ${shadesY + 16}H31.5L34 ${shadesY + 4}Z`, fill: '#FFFFFF', opacity: '0.82' }),
          svgEl('path', { d: `M76 ${shadesY + 4}H82L78 ${shadesY + 16}H73.5L76 ${shadesY + 4}Z`, fill: '#FFFFFF', opacity: '0.82' })
        ]);
        const mouth = expr === 'thinking'
          ? svgEl('path', { d: 'M58 82 Q64 85 69 80.5', stroke: '#4A120D', 'stroke-width': '3.2', 'stroke-linecap': 'round', fill: 'none' })
          : svgEl('g', {}, [
              svgEl('ellipse', { cx: '64', cy: '83', rx: expr === 'wave' ? '6.2' : '4.6', ry: expr === 'wave' ? '6.6' : '5.5', fill: '#4A120D' }),
              svgEl('ellipse', { cx: '64', cy: '85.5', rx: '3.2', ry: '2.5', fill: '#FF7B72' })
            ]);
        svg.append(shadesGroup, mouth);
        if (expr === 'wave') {
          svg.append(
            svgEl('ellipse', { cx: '104', cy: '48', rx: '9', ry: '7', transform: 'rotate(-35 104 48)', fill: '#FFB338', stroke: '#C4451C', 'stroke-width': '1.8' }),
            buildCheerRays(105, 32, '#FF8A2B')
          );
        } else if (expr === 'thinking') {
          svg.append(svgEl('circle', { cx: '77', cy: '86', r: '7.5', fill: '#FFB338', stroke: '#C4451C', 'stroke-width': '1.8' }));
        } else {
          const okHand = svgEl('g', { transform: 'translate(88, 76)', class: 'tele-blaze-ok-hand' }, [
            svgEl('rect', { x: '3.5', y: '-4', width: '4.5', height: '10', rx: '2.2', fill: '#FFC24B', stroke: '#C4451C', 'stroke-width': '1.3' }),
            svgEl('rect', { x: '8.8', y: '-6', width: '4.5', height: '11', rx: '2.2', fill: '#FFC24B', stroke: '#C4451C', 'stroke-width': '1.3' }),
            svgEl('rect', { x: '14', y: '-3.5', width: '4.5', height: '9.5', rx: '2.2', fill: '#FFC24B', stroke: '#C4451C', 'stroke-width': '1.3' }),
            svgEl('circle', { cx: '10.5', cy: '11.5', r: '9.5', fill: '#FFB338', stroke: '#C4451C', 'stroke-width': '2' }),
            svgEl('circle', { cx: '9.5', cy: '11.5', r: '3.6', fill: '#FF6030', stroke: '#8F260F', 'stroke-width': '1.8' })
          ]);
          svg.appendChild(okHand);
        }
      }
    } else if (v === 'lumi') {
      // ⭐ LUMI (Sao Vàng Tỏa Sáng — Chuẩn tạo hình 3D clay ảnh mẫu image_5896df.jpg)
      const defs = svgEl('defs', {}, [
        svgEl('radialGradient', { id: `lumiGrad_${uid}`, cx: '36%', cy: '28%', r: '72%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#FFE26A' }),
          svgEl('stop', { offset: '52%', 'stop-color': '#FFB830' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#F28C0F' })
        ]),
        svgEl('radialGradient', { id: `lumiRim_${uid}`, cx: '65%', cy: '78%', r: '62%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#D96B00', 'stop-opacity': '0.24' }),
          svgEl('stop', { offset: '70%', 'stop-color': '#D96B00', 'stop-opacity': '0' })
        ]),
        svgEl('radialGradient', { id: `lumiHand_${uid}`, cx: '35%', cy: '30%', r: '70%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#FFD95A' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#EE8E12' })
        ]),
        svgEl('filter', { id: `lumiDrop_${uid}`, x: '-16%', y: '-14%', width: '132%', height: '136%' }, [
          svgEl('feDropShadow', { dx: '0', dy: '5', stdDeviation: '4.2', 'flood-color': '#8A4800', 'flood-opacity': '0.24' })
        ])
      ]);

      const floorShadow = svgEl('ellipse', { cx: '64', cy: '112', rx: '31', ry: '4.8', fill: '#B4690E', opacity: '0.16' });
      const bodyGroup = svgEl('g', { filter: `url(#lumiDrop_${uid})` }, [
        svgEl('path', { d: LUMI_STAR_PATH, fill: `url(#lumiGrad_${uid})` }),
        svgEl('path', { d: LUMI_STAR_PATH, fill: `url(#lumiRim_${uid})` })
      ]);

      const face = buildExpressiveFace({
        variant: 'lumi',
        expression: expr,
        leftX: 50,
        rightX: 78,
        eyeY: 57,
        mouthY: 69,
        hasWhiteSclera: true,
        hasBrows: true,
        browColor: '#592814',
        pupilColor: '#2E160B',
        mouthStroke: '#4D2010',
        blushColor: '#FF8A4C'
      });

      const handsGroup = svgEl('g', { filter: `url(#lumiDrop_${uid})` });
      if (expr === 'wave') {
        handsGroup.append(
          svgEl('ellipse', { cx: '27', cy: '76', rx: '9.5', ry: '12', transform: 'rotate(24 27 76)', fill: `url(#lumiHand_${uid})` }),
          svgEl('ellipse', { cx: '102', cy: '49', rx: '9.5', ry: '13', transform: 'rotate(-32 102 49)', fill: `url(#lumiHand_${uid})` }),
          buildCheerRays(101, 29, '#FFA41B')
        );
      } else if (expr === 'thinking') {
        handsGroup.append(
          svgEl('ellipse', { cx: '28', cy: '76', rx: '9', ry: '11.5', transform: 'rotate(20 28 76)', fill: `url(#lumiHand_${uid})` }),
          svgEl('ellipse', { cx: '83', cy: '73', rx: '9', ry: '11.5', transform: 'rotate(-26 83 73)', fill: `url(#lumiHand_${uid})` })
        );
      } else if (expr === 'sleeping') {
        handsGroup.append(
          svgEl('ellipse', { cx: '46', cy: '95', rx: '10.5', ry: '9.5', fill: `url(#lumiHand_${uid})` }),
          svgEl('ellipse', { cx: '82', cy: '95', rx: '10.5', ry: '9.5', fill: `url(#lumiHand_${uid})` })
        );
      } else {
        handsGroup.append(
          svgEl('ellipse', { cx: '28', cy: '74', rx: '9.5', ry: '12.5', transform: 'rotate(22 28 74)', fill: `url(#lumiHand_${uid})` }),
          svgEl('ellipse', { cx: '99', cy: '71', rx: '9.5', ry: '12.5', transform: 'rotate(-18 99 71)', fill: `url(#lumiHand_${uid})` })
        );
      }

      svg.append(defs, floorShadow, bodyGroup, face, handsGroup);
    } else if (v === 'tako') {
      // 🐙 TAKO (Bạch Tuộc Hồng Đáng Yêu — Chuẩn tạo hình 3D clay ảnh mẫu image_5896ff.jpg)
      const defs = svgEl('defs', {}, [
        svgEl('radialGradient', { id: `takoGrad_${uid}`, cx: '36%', cy: '25%', r: '72%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#FFC8DC' }),
          svgEl('stop', { offset: '55%', 'stop-color': '#FF9BB8' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#EA638C' })
        ]),
        svgEl('radialGradient', { id: `takoTent_${uid}`, cx: '40%', cy: '30%', r: '72%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#FFB4CB' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#DF5680' })
        ]),
        svgEl('filter', { id: `takoDrop_${uid}`, x: '-16%', y: '-14%', width: '132%', height: '136%' }, [
          svgEl('feDropShadow', { dx: '0', dy: '5', stdDeviation: '4.2', 'flood-color': '#7A2042', 'flood-opacity': '0.23' })
        ])
      ]);

      const floorShadow = svgEl('ellipse', { cx: '64', cy: '111', rx: '39', ry: '5.2', fill: '#882448', opacity: '0.15' });
      const headOffsetY = expr === 'sleeping' ? 4 : 0;

      // Hàng xúc tu tròn mũm mĩm phía sau + phía trước
      const backTentacles = svgEl('g', { filter: `url(#takoDrop_${uid})` }, [
        svgEl('ellipse', { cx: '26', cy: 93 + headOffsetY * 0.5, rx: '13', ry: '9.5', transform: `rotate(-22 26 ${93 + headOffsetY * 0.5})`, fill: `url(#takoTent_${uid})` }),
        expr === 'wave'
          ? svgEl('ellipse', { cx: '103', cy: '63', rx: '9.5', ry: '15.5', transform: 'rotate(28 103 63)', fill: `url(#takoTent_${uid})` })
          : svgEl('ellipse', { cx: '102', cy: 93 + headOffsetY * 0.5, rx: '13', ry: '9.5', transform: `rotate(22 102 ${93 + headOffsetY * 0.5})`, fill: `url(#takoTent_${uid})` })
      ]);

      const headGroup = svgEl('g', { filter: `url(#takoDrop_${uid})` }, [
        svgEl('path', {
          d: `M24 ${64 + headOffsetY} C24 ${35 + headOffsetY} 41 ${20 + headOffsetY} 64 ${20 + headOffsetY} C87 ${20 + headOffsetY} 104 ${35 + headOffsetY} 104 ${64 + headOffsetY} C104 ${85 + headOffsetY} 88 ${96 + headOffsetY} 64 ${96 + headOffsetY} C40 ${96 + headOffsetY} 24 ${85 + headOffsetY} 24 ${64 + headOffsetY} Z`,
          fill: `url(#takoGrad_${uid})`
        })
      ]);

      const frontTentacles = svgEl('g', { filter: `url(#takoDrop_${uid})` }, [
        svgEl('ellipse', { cx: '41', cy: 99 + headOffsetY * 0.4, rx: '11.5', ry: '10.5', transform: `rotate(-12 41 ${99 + headOffsetY * 0.4})`, fill: `url(#takoTent_${uid})` }),
        svgEl('ellipse', { cx: '64', cy: 101 + headOffsetY * 0.4, rx: '11', ry: '10.5', fill: `url(#takoTent_${uid})` }),
        svgEl('ellipse', { cx: '87', cy: 99 + headOffsetY * 0.4, rx: '11.5', ry: '10.5', transform: `rotate(12 87 ${99 + headOffsetY * 0.4})`, fill: `url(#takoTent_${uid})` })
      ]);

      const face = buildExpressiveFace({
        variant: 'tako',
        expression: expr,
        leftX: 49.5,
        rightX: 78.5,
        eyeY: 57 + headOffsetY,
        mouthY: 71 + headOffsetY,
        hasWhiteSclera: true,
        hasBrows: true,
        browColor: '#4A1F28',
        pupilColor: '#2E1419',
        mouthStroke: '#4A1F28',
        blushColor: '#FF5C8D'
      });

      svg.append(defs, floorShadow, backTentacles, headGroup, frontTentacles, face);
      if (expr === 'wave') {
        svg.appendChild(buildCheerRays(103, 41, '#F47296'));
      }
    } else if (v === 'pomo') {
      // ❤️‍🔥 POMO (Đậu Đỏ Năng Lượng — Chuẩn tạo hình 3D clay chỏm xoắn ảnh mẫu image_589705.jpg)
      const defs = svgEl('defs', {}, [
        svgEl('radialGradient', { id: `pomoGrad_${uid}`, cx: '35%', cy: '26%', r: '72%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#FF8566' }),
          svgEl('stop', { offset: '52%', 'stop-color': '#FF5533' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#D62F1D' })
        ]),
        svgEl('radialGradient', { id: `pomoLimb_${uid}`, cx: '35%', cy: '30%', r: '70%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#FF7757' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#CC2B19' })
        ]),
        svgEl('filter', { id: `pomoDrop_${uid}`, x: '-16%', y: '-14%', width: '132%', height: '136%' }, [
          svgEl('feDropShadow', { dx: '0', dy: '5', stdDeviation: '4.2', 'flood-color': '#6E1409', 'flood-opacity': '0.25' })
        ])
      ]);

      const floorShadow = svgEl('ellipse', { cx: '64', cy: '113', rx: '30', ry: '4.6', fill: '#7A1A0E', opacity: '0.16' });

      // Đôi chân ngắn mũm mĩm
      const feetGroup = expr === 'sleeping'
        ? svgEl('g', { filter: `url(#pomoDrop_${uid})` }, [
            svgEl('ellipse', { cx: '48', cy: '104', rx: '10', ry: '8', fill: `url(#pomoLimb_${uid})` }),
            svgEl('ellipse', { cx: '82', cy: '103', rx: '10', ry: '8', fill: `url(#pomoLimb_${uid})` })
          ])
        : svgEl('g', { filter: `url(#pomoDrop_${uid})` }, [
            svgEl('ellipse', { cx: '48', cy: '105', rx: '11', ry: '6.8', fill: `url(#pomoLimb_${uid})` }),
            svgEl('ellipse', { cx: '80', cy: '105', rx: '11', ry: '6.8', fill: `url(#pomoLimb_${uid})` })
          ]);

      // Thân giọt nước / hạt đậu mũm mĩm + chỏm xoắn đặc trưng trên đỉnh đầu
      const beanBodyPath = 'M64 16 C75 16 79 23 73 28 C89 33 100 51 100 72 C100 92 85 103 64 103 C43 103 28 92 28 72 C28 49 43 22 64 16 Z';
      const bodyGroup = svgEl('g', { filter: `url(#pomoDrop_${uid})` }, [
        svgEl('path', { d: beanBodyPath, fill: `url(#pomoGrad_${uid})` }),
        // Chỏm xoắn nổi 3D trên đỉnh đầu
        svgEl('path', {
          d: 'M57 22 C59 13 73 12 75 20 C76 25 69 28 64 26',
          fill: `url(#pomoGrad_${uid})`,
          stroke: '#C82B19',
          'stroke-width': '1.4',
          'stroke-linecap': 'round'
        })
      ]);

      const face = buildExpressiveFace({
        variant: 'pomo',
        expression: expr,
        leftX: 50,
        rightX: 78,
        eyeY: 57,
        mouthY: 71,
        hasWhiteSclera: true,
        hasBrows: true,
        browColor: '#4A1810',
        pupilColor: '#2B100B',
        mouthStroke: '#4A1810',
        blushColor: '#FF9776'
      });

      const armsGroup = svgEl('g', { filter: `url(#pomoDrop_${uid})` });
      if (expr === 'wave') {
        armsGroup.append(
          svgEl('ellipse', { cx: '26', cy: '77', rx: '7.5', ry: '12', transform: 'rotate(26 26 77)', fill: `url(#pomoLimb_${uid})` }),
          svgEl('ellipse', { cx: '101', cy: '53', rx: '8', ry: '13.5', transform: 'rotate(30 101 53)', fill: `url(#pomoLimb_${uid})` }),
          buildCheerRays(102, 33, '#FF5533')
        );
      } else if (expr === 'thinking') {
        armsGroup.append(
          svgEl('ellipse', { cx: '27', cy: '78', rx: '7.2', ry: '11.5', transform: 'rotate(18 27 78)', fill: `url(#pomoLimb_${uid})` }),
          svgEl('ellipse', { cx: '83', cy: '73', rx: '8.2', ry: '11.5', transform: 'rotate(-25 83 73)', fill: `url(#pomoLimb_${uid})` })
        );
      } else if (expr === 'sleeping') {
        armsGroup.append(
          svgEl('ellipse', { cx: '46', cy: '86', rx: '11', ry: '7.5', transform: 'rotate(24 46 86)', fill: `url(#pomoLimb_${uid})` }),
          svgEl('ellipse', { cx: '80', cy: '86', rx: '11', ry: '7.5', transform: 'rotate(-24 80 86)', fill: `url(#pomoLimb_${uid})` })
        );
      } else {
        // Pose idle chuẩn ảnh mẫu: tay trái đặt nhẹ lên ngực cực kỳ đáng yêu, tay phải buông mềm
        armsGroup.append(
          svgEl('ellipse', { cx: '36', cy: '75', rx: '11.5', ry: '8.5', transform: 'rotate(-20 36 75)', fill: `url(#pomoLimb_${uid})` }),
          svgEl('ellipse', { cx: '99', cy: '78', rx: '7.2', ry: '12', transform: 'rotate(-12 99 78)', fill: `url(#pomoLimb_${uid})` })
        );
      }

      svg.append(defs, floorShadow, feetGroup, bodyGroup, face, armsGroup);
    } else if (v === 'boo') {
      // 👻 BOO (Tinh Linh Tím Mộng Mơ — Chuẩn tạo hình 3D clay ảnh mẫu image_5896e4.jpg)
      const defs = svgEl('defs', {}, [
        svgEl('radialGradient', { id: `booGrad_${uid}`, cx: '35%', cy: '24%', r: '74%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#E5DAFF' }),
          svgEl('stop', { offset: '54%', 'stop-color': '#C5B1FF' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#987EF2' })
        ]),
        svgEl('radialGradient', { id: `booHand_${uid}`, cx: '35%', cy: '30%', r: '70%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#DFD2FF' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#9E84F5' })
        ]),
        svgEl('filter', { id: `booDrop_${uid}`, x: '-16%', y: '-14%', width: '132%', height: '136%' }, [
          svgEl('feDropShadow', { dx: '0', dy: '6', stdDeviation: '4.5', 'flood-color': '#3B2678', 'flood-opacity': '0.22' })
        ])
      ]);

      // Bóng lơ lửng phía dưới
      const hoverShadow = svgEl('ellipse', { cx: '64', cy: '113', rx: '28', ry: '4.2', fill: '#5B429E', opacity: '0.16' });

      // Thân tinh linh vòm tròn mềm mại + gấu áo lượn sóng 4 nếp
      const ghostPath = 'M25 63 C25 35 41 19 64 19 C87 19 103 35 103 63 C103 77 105 88 101 94 C97 99 90 94 85 98 C80 102 74 106 68 102 C64 99 60 105 53 105 C46 105 43 98 37 97 C30 96 24 94 23 87 C22 80 25 72 25 63 Z';
      const bodyGroup = svgEl('g', { filter: `url(#booDrop_${uid})` }, [
        svgEl('path', { d: ghostPath, fill: `url(#booGrad_${uid})` })
      ]);

      const face = buildExpressiveFace({
        variant: 'boo',
        expression: expr,
        leftX: 49,
        rightX: 79,
        eyeY: 56,
        mouthY: 66,
        hasWhiteSclera: false,
        hasBrows: false,
        pupilColor: '#321E29',
        mouthStroke: '#321E29',
        blushColor: '#E8A8FF'
      });

      const handsGroup = svgEl('g', { filter: `url(#booDrop_${uid})` });
      if (expr === 'wave') {
        handsGroup.append(
          svgEl('ellipse', { cx: '26', cy: '74', rx: '9', ry: '11.5', transform: 'rotate(28 26 74)', fill: `url(#booHand_${uid})` }),
          svgEl('ellipse', { cx: '102', cy: '52', rx: '9', ry: '12.5', transform: 'rotate(-26 102 52)', fill: `url(#booHand_${uid})` }),
          buildCheerRays(101, 32, '#B399FF')
        );
      } else if (expr === 'thinking') {
        handsGroup.append(
          svgEl('ellipse', { cx: '28', cy: '78', rx: '8.8', ry: '11', transform: 'rotate(24 28 78)', fill: `url(#booHand_${uid})` }),
          svgEl('ellipse', { cx: '89', cy: '73', rx: '8.8', ry: '11', transform: 'rotate(-24 89 73)', fill: `url(#booHand_${uid})` })
        );
      } else if (expr === 'sleeping') {
        handsGroup.append(
          svgEl('ellipse', { cx: '35', cy: '75', rx: '9.5', ry: '10.5', transform: 'rotate(-18 35 75)', fill: `url(#booHand_${uid})` }),
          svgEl('ellipse', { cx: '86', cy: '77', rx: '9.5', ry: '10.5', transform: 'rotate(18 86 77)', fill: `url(#booHand_${uid})` })
        );
      } else {
        handsGroup.append(
          svgEl('ellipse', { cx: '35', cy: '76', rx: '9.5', ry: '11.5', transform: 'rotate(-22 35 76)', fill: `url(#booHand_${uid})` }),
          svgEl('ellipse', { cx: '89', cy: '73', rx: '9.5', ry: '11.5', transform: 'rotate(22 89 73)', fill: `url(#booHand_${uid})` })
        );
      }

      svg.append(defs, hoverShadow, bodyGroup, face, handsGroup);
    }

    const outfitNode = buildOutfitLayer(outfit, v, uid);
    if (outfitNode) svg.appendChild(outfitNode);

    return svg;
  }

  // =========================================================================
  // THEO DÕI ÁNH MẮT MƯỢT MÀ 60FPS & TƯƠNG TÁC NHÚN NHẢY / CHUYỂN BIỂU CẢM
  // =========================================================================
  const trackedMounts = new Set();
  let pointerTarget = { x: 0.5, y: 0.5 };
  let pointerCurrent = { x: 0.5, y: 0.5 };
  let rafId = 0;
  let listenersAttached = false;

  function prefersReducedMotion() {
    try {
      return Boolean(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch {
      return false;
    }
  }

  function stepEyeTracking() {
    rafId = 0;
    if (typeof document !== 'undefined' && document.hidden) return;
    if (trackedMounts.size === 0 || prefersReducedMotion()) return;

    const dx = pointerTarget.x - pointerCurrent.x;
    const dy = pointerTarget.y - pointerCurrent.y;
    pointerCurrent.x += dx * 0.14;
    pointerCurrent.y += dy * 0.14;

    for (const entry of Array.from(trackedMounts)) {
      if (!entry.el || !entry.el.isConnected) {
        trackedMounts.delete(entry);
        continue;
      }
      if (entry.expression === 'sleeping') continue;
      const rect = entry.el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      const cx = (rect.left + rect.width * 0.5) / Math.max(1, root.innerWidth || 1280);
      const cy = (rect.top + rect.height * 0.5) / Math.max(1, root.innerHeight || 800);
      const maxShiftX = entry.variant === 'blaze' ? 2.4 : 3.8;
      const maxShiftY = entry.variant === 'blaze' ? 1.8 : 3.2;
      const ox = Math.max(-maxShiftX, Math.min(maxShiftX, (pointerCurrent.x - cx) * 11));
      const oy = Math.max(-maxShiftY, Math.min(maxShiftY, (pointerCurrent.y - cy) * 10));
      const pupils = entry.el.querySelectorAll('.tele-mascot-pupil');
      pupils.forEach((p) => {
        p.style.transform = `translate3d(${ox.toFixed(2)}px, ${oy.toFixed(2)}px, 0)`;
      });
    }

    if (Math.abs(dx) > 0.0015 || Math.abs(dy) > 0.0015) {
      rafId = root.requestAnimationFrame(stepEyeTracking);
    }
  }

  function ensurePointerListeners() {
    if (listenersAttached || typeof window === 'undefined') return;
    listenersAttached = true;
    window.addEventListener(
      'pointermove',
      (e) => {
        if (trackedMounts.size === 0 || prefersReducedMotion()) return;
        pointerTarget.x = e.clientX / Math.max(1, window.innerWidth || 1);
        pointerTarget.y = e.clientY / Math.max(1, window.innerHeight || 1);
        if (!rafId) rafId = window.requestAnimationFrame(stepEyeTracking);
      },
      { passive: true }
    );
  }

  function triggerSquishBounce(containerEl, variant = 'puff', withSound = true) {
    if (!containerEl) return;
    const v = typeof variant === 'boolean' ? (variant ? 'blaze' : 'puff') : normalizeVariant(variant);
    if (withSound) playClayBounceSound(v);
    if (prefersReducedMotion()) return;
    try {
      containerEl.animate(
        [
          { transform: 'scale3d(1, 1, 1) translate3d(0, 0, 0)' },
          { transform: 'scale3d(1.16, 0.84, 1) translate3d(0, 3px, 0)', offset: 0.24 },
          { transform: 'scale3d(0.92, 1.11, 1) translate3d(0, -5px, 0)', offset: 0.52 },
          { transform: 'scale3d(1.04, 0.97, 1) translate3d(0, 1px, 0)', offset: 0.78 },
          { transform: 'scale3d(1, 1, 1) translate3d(0, 0, 0)' }
        ],
        {
          duration: 460,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
        }
      );
    } catch {}
  }

  const EXPRESSION_ORDER = ['idle', 'wave', 'thinking', 'sleeping'];

  function mountMascot(
    container,
    {
      variant = 'puff',
      expression = 'idle',
      outfit = 'none',
      size = 44,
      eyeFollow = true,
      bounceOnClick = true,
      soundOnClick = true,
      cycleExpressionOnClick = true
    } = {}
  ) {
    if (!container) return null;
    ensurePointerListeners();
    const v = normalizeVariant(variant);
    let curExpr = normalizeExpression(expression);

    const renderInto = (exprToRender) => {
      const svg = createMascotSvg({ variant: v, expression: exprToRender, outfit, size, interactive: bounceOnClick });
      svg.style.display = 'block';
      svg.style.willChange = 'transform';
      svg.style.cursor = bounceOnClick ? 'pointer' : 'default';

      for (const item of Array.from(trackedMounts)) {
        if (item.container === container) trackedMounts.delete(item);
      }
      container.replaceChildren(svg);
      if (eyeFollow) {
        trackedMounts.add({ container, el: svg, variant: v, expression: exprToRender });
      }
      if (bounceOnClick) {
        svg.addEventListener('click', (e) => {
          e.stopPropagation();
          if (cycleExpressionOnClick) {
            const nextIdx = (EXPRESSION_ORDER.indexOf(curExpr) + 1) % EXPRESSION_ORDER.length;
            curExpr = EXPRESSION_ORDER[nextIdx];
            const nextSvg = renderInto(curExpr);
            triggerSquishBounce(nextSvg, v, soundOnClick);
          } else {
            triggerSquishBounce(svg, v, soundOnClick);
          }
        });
      }
      return svg;
    };

    return renderInto(curExpr);
  }

  function getUnlockedOutfits() {
    return WARDROBE_OUTFITS.map((item) => ({
      ...item,
      xpRequired: 0,
      unlocked: true
    }));
  }

  root.TeleCore.Mascot = {
    MASCOT_CATALOG,
    WARDROBE_OUTFITS,
    MASCOT_ANCHORS,
    normalizeVariant,
    normalizeExpression,
    resolveActiveMascotVariant,
    createMascotSvg,
    mountMascot,
    triggerSquishBounce,
    playClayBounceSound,
    playStudyCompleteChime,
    playRestCompleteChime,
    getUnlockedOutfits
  };
})();
