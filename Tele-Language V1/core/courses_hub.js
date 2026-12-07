/*! Tele Language v5.4.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
const root =typeof globalThis !=='undefined' ? globalThis :window;
root.TeleCore =root.TeleCore || {};
if (root.TeleCore.__COURSES_HUB_LOADED__) return;
root.TeleCore.__COURSES_HUB_LOADED__ =true;
if (root.TeleCore.CoursesHub) return;
const COURSES_CATALOG =[
{
id:'en_zero_foundation',
lang:'en',
levelBadge:'Mất gốc → A2',
personaTag:'Người mới bắt đầu / Mất gốc',
title:'Lấy Lại Gốc Tiếng Anh (A1 → A2)',
subtitle:'Xây nền 600 từ vựng thông dụng kèm ảnh, nắm chắc câu đơn và tự viết đoạn ngắn về bản thân.',
durationWeeks:6,
dailyMins:15,
coverPhoto:'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=960&q=82',
skills:['600 từ cốt lõi','Ngữ pháp A1–A2','Viết Việt → Anh'],
modules:[
{
title:'Chặng 1: Xây nền Câu đơn & Sinh hoạt hàng ngày',
lessons:[
{id:'c_en0_1',title:'Bài 1: Cấu trúc Chủ – Vị & Thói quen buổi sáng',type:'Ngữ pháp',estMin:15,summary:'Nắm chắc Hiện tại đơn, phân biệt to be và động từ thường, viết 6 câu kể lịch trình sáng.',jumpNav:'grammar',vocabPreview:['wake up early','set an alarm','make breakfast','go to work'] },
{id:'c_en0_2',title:'Bài 2: Không gian sống & Cấu trúc There is / There are',type:'Viết câu',estMin:15,summary:'Học từ vựng nơi ở qua ảnh thực tế và thực hành miêu tả căn phòng của bạn.',jumpNav:'writing',vocabPreview:['cozy apartment','quiet street','convenient','neighborhood'] },
{id:'c_en0_3',title:'Bài 3: Đọc truyện ngắn A1–A2 & Tra từ ngữ cảnh',type:'Sách song ngữ',estMin:15,summary:'Thực hành đọc song ngữ 2 cột và lưu 5 từ cốt lõi vào kho thẻ SM-2.',jumpNav:'books',vocabPreview:['daily routine','habit','clear mind'] }
]
},
{
title:'Chặng 2: Kể chuyện Quá khứ & Thay đổi Thói quen (A2)',
lessons:[
{id:'c_en0_4',title:'Bài 4: Quá khứ đơn & Used to / Get used to',type:'Ngữ pháp A2',estMin:15,summary:'Kể lại trải nghiệm thời sinh viên và quá trình thay đổi thói quen tích cực.',jumpNav:'grammar',vocabPreview:['university years','stay up late','toss and turn','get used to'] },
{id:'c_en0_5',title:'Bài 5: Thực hành Dịch Việt → Anh (Bài 36: Thức Khuya)',type:'Luyện viết',estMin:20,summary:'Áp dụng 15 từ gợi ý để dịch đoạn văn hoàn chỉnh và đối chiếu từng câu.',jumpNav:'writing',vocabPreview:['more productive','irritable','gain weight','gradually'] }
]
}
]
},
{
id:'en_b1_fluency_bridge',
lang:'en',
levelBadge:'A2 → B1+',
personaTag:'Sinh viên & Người đi làm',
title:'Giao Tiếp & Phản Xạ Trung Cấp B1',
subtitle:'Làm chủ Phrasal Verbs đời thực, đọc sách song ngữ trôi chảy và luyện dịch 90 chủ đề.',
durationWeeks:8,
dailyMins:20,
coverPhoto:'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=960&q=82',
skills:['Phrasal Verbs','Sách song ngữ','Luyện viết B1'],
modules:[
{
title:'Chặng 1: Cụm động từ & Nối câu mạch lạc',
lessons:[
{id:'c_enb1_1',title:'Bài 1: 25 Phrasal Verbs phổ biến nhất nơi công sở',type:'Thẻ SM-2',estMin:15,summary:'Ôn tập bằng hình ảnh các cụm figure out, keep up with, run into, put off.',jumpNav:'dashboard',vocabPreview:['figure out','keep up with','put off','look forward to'] },
{id:'c_enb1_2',title:'Bài 2: Hiện tại hoàn thành, Câu điều kiện & Liên từ',type:'Ngữ pháp B1',estMin:20,summary:'Dùng liên từ nguyên nhân – nhượng bộ để mở rộng câu đơn thành câu phức tự nhiên.',jumpNav:'grammar',vocabPreview:['even though','as a result','in the long run','perspective'] },
{id:'c_enb1_3',title:'Bài 3: Đọc truyện Song ngữ & Luyện viết Cấp B1',type:'Đọc sách',estMin:20,summary:'Đọc hiểu song ngữ 2 cột và thực hành viết đoạn nghị luận ngắn 120 từ.',jumpNav:'books',vocabPreview:['consistent','overwhelmed','balance','sustainable'] },
{id:'c_enb1_4',title:'Bài 4: Thực hành Paraphrase & Viết đoạn mạch lạc B1',type:'Luyện viết',estMin:20,summary:'Nâng cấp câu đơn thành câu phức và đối chiếu theo 4 tiêu chí chấm viết.',jumpNav:'writing',vocabPreview:['figure out','consistent','in the long run'] }
]
}
]
},
{
id:'en_b2c1_mastery',
lang:'en',
levelBadge:'B2 → C1',
personaTag:'IELTS 6.5–8.0+ / TOEIC 800+',
title:'Tiếng Anh Học Thuật & Công Sở (B2 → C1)',
subtitle:'Nâng cấp Collocations C1, cấu trúc Đảo ngữ, Phân từ rút gọn và nghe hiểu TED Talks bản xứ.',
durationWeeks:10,
dailyMins:30,
coverPhoto:'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=960&q=82',
skills:['Collocations C1','Ngữ pháp C1','TED Talks'],
modules:[
{
title:'Chặng 1: Tư duy Học thuật & Diễn đạt sắc bén',
lessons:[
{id:'c_enc1_1',title:'Bài 1: Đảo ngữ nhấn mạnh & Rút gọn mệnh đề phân từ',type:'Ngữ pháp C1',estMin:25,summary:'Nâng cấp câu chuẩn IELTS Writing Band 7.5+ và báo cáo công việc quốc tế.',jumpNav:'grammar',vocabPreview:['notwithstanding','deteriorate','mitigate','substantial'] },
{id:'c_enc1_2',title:'Bài 2: Phân tích cấu trúc câu học thuật C1',type:'Ngữ pháp C1',estMin:25,summary:'Bóc tách mệnh đề phức hợp và thu hoạch Collocations học thuật chuyên sâu.',jumpNav:'grammar',vocabPreview:['allocate','resilient','pivotal'] }
]
}
]
}
,
{
  "id": "zh_zero_hsk12",
  "lang": "zh",
  "tier": "A1_A2",
  "levelBadge": "Mất gốc → HSK 2",
  "personaTag": "Người mới bắt đầu / Mất gốc Hán ngữ",
  "title": "Nhập Môn Pinyin & Giao Tiếp HSK 1–2",
  "subtitle": "Làm chủ Pinyin, 4 thanh điệu, quy tắc biến điệu, 350 chữ Hán nền tảng và hội thoại sinh hoạt hàng ngày.",
  "durationWeeks": 6,
  "dailyMins": 15,
  "coverPhoto": "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=960&q=82",
  "skills": [
    "Pinyin & 4 Thanh",
    "350 chữ HSK 1–2",
    "Hội thoại căn bản"
  ],
  "modules": [
    {
      "title": "Chặng 1: Phát âm Pinyin, Lượng từ & Câu đơn SVO",
      "lessons": [
        {
          "id": "c_zh0_1",
          "title": "Bài 1: Thanh mẫu, Vận mẫu & Biến điệu thanh 3 / 不 / 一",
          "type": "Phát âm Pinyin",
          "estMin": 15,
          "summary": "Luyện chuẩn 21 thanh mẫu, 36 vận mẫu, phân biệt z/c/s – zh/ch/sh – j/q/x và biến điệu tự nhiên.",
          "jumpNav": "ipa",
          "vocabPreview": [
            "你好",
            "谢谢",
            "不客气",
            "一会儿"
          ]
        },
        {
          "id": "c_zh0_2",
          "title": "Bài 2: Trật tự SVO, Câu chữ 是 / 有 & Lượng từ phổ biến",
          "type": "Ngữ pháp HSK 1",
          "estMin": 15,
          "summary": "Nắm quy tắc Thời gian/Địa điểm đứng trước động từ và dùng đúng lượng từ 个, 本, 杯, 张.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "一本书",
            "一杯茶",
            "在图书馆",
            "学习汉语"
          ]
        },
        {
          "id": "c_zh0_3",
          "title": "Bài 3: Đọc truyện ngắn HSK 1–2 kèm Pinyin & Tra từ",
          "type": "Đọc song ngữ",
          "estMin": 15,
          "summary": "Đọc mẩu chuyện đời thường chữ Hán – Pinyin – Việt và lưu 5 từ cốt lõi vào kho SM-2.",
          "jumpNav": "books",
          "vocabPreview": [
            "早饭",
            "地铁",
            "方便",
            "朋友"
          ]
        }
      ]
    },
    {
      "title": "Chặng 2: Thời gian, Mua sắm & Dịch câu Việt → Trung",
      "lessons": [
        {
          "id": "c_zh0_4",
          "title": "Bài 4: Câu hỏi 吗 / 呢 / 什么 & Phủ định 不 vs 没",
          "type": "Ngữ pháp HSK 2",
          "estMin": 15,
          "summary": "Phân biệt dứt điểm 不 (ý chí/hiện tại/tương lai) và 没 (đã xảy ra/sở hữu 有).",
          "jumpNav": "grammar",
          "vocabPreview": [
            "没去过",
            "不喝咖啡",
            "多少钱",
            "怎么走"
          ]
        },
        {
          "id": "c_zh0_5",
          "title": "Bài 5: Thực hành Dịch Việt → Trung chủ đề Sinh hoạt",
          "type": "Luyện viết",
          "estMin": 20,
          "summary": "Dịch đoạn văn ngắn sang chữ Hán chuẩn trật tự trạng ngữ thời gian và nơi chốn.",
          "jumpNav": "writing",
          "vocabPreview": [
            "每天早上",
            "一起吃晚饭",
            "非常高兴"
          ]
        }
      ]
    }
  ]
},
{
  "id": "zh_hsk3_fluency",
  "lang": "zh",
  "tier": "B1",
  "levelBadge": "HSK 2 → HSK 3+",
  "personaTag": "Giao tiếp độc lập & Sinh viên",
  "title": "Phản Xạ Giao Tiếp & Bổ Ngữ Tiếng Trung HSK 3",
  "subtitle": "Làm chủ trợ từ 了/过/着, bổ ngữ kết quả – xu hướng, câu chữ 把 và giao tiếp trôi chảy trong đời sống.",
  "durationWeeks": 8,
  "dailyMins": 20,
  "coverPhoto": "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?auto=format&fit=crop&w=960&q=82",
  "skills": [
    "Câu chữ 把",
    "Bổ ngữ kết quả",
    "Đọc & Dịch HSK 3"
  ],
  "modules": [
    {
      "title": "Chặng 1: Động thái, Bổ ngữ & So sánh chữ 比",
      "lessons": [
        {
          "id": "c_zh3_1",
          "title": "Bài 1: Trợ từ động thái 了 / 过 / 着 & Động từ năng nguyện",
          "type": "Ngữ pháp HSK 3",
          "estMin": 20,
          "summary": "Phân biệt trải nghiệm 过, hoàn thành 了, tiếp diễn 着 và bộ 会 / 能 / 可以.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "去过北京",
            "开着门",
            "听懂了",
            "可以帮忙"
          ]
        },
        {
          "id": "c_zh3_2",
          "title": "Bài 2: Câu chữ 把 & Câu so sánh với 比 / 没有",
          "type": "Ngữ pháp HSK 3",
          "estMin": 20,
          "summary": "Diễn đạt tác động xử lý đồ vật bằng 把 và so sánh hơn/kém chuẩn người bản xứ.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "把作业做完",
            "比昨天暖和",
            "越来越流利"
          ]
        },
        {
          "id": "c_zh3_3",
          "title": "Bài 3: Mở rộng 300 từ vựng chủ đề Du lịch & Ẩm thực Trung Hoa",
          "type": "Thẻ SM-2",
          "estMin": 15,
          "summary": "Nạp bộ từ vựng nhà hàng, đặt phòng khách sạn và giao thông đô thị vào lịch ôn SM-2.",
          "jumpNav": "dashboard",
          "vocabPreview": [
            "预订房间",
            "特色菜",
            "扫码付款",
            "交通便利"
          ]
        },
        {
          "id": "c_zh3_4",
          "title": "Bài 4: Đọc hiểu & Luyện dịch đoạn văn HSK 3",
          "type": "Luyện viết",
          "estMin": 20,
          "summary": "Thực hành nối câu phức với 不但…而且… và 虽然…但是…",
          "jumpNav": "writing",
          "vocabPreview": [
            "不但…而且…",
            "虽然…但是…",
            "养成习惯"
          ]
        }
      ]
    }
  ]
},
{
  "id": "zh_hsk45_exam",
  "lang": "zh",
  "tier": "B2",
  "levelBadge": "HSK 4 → HSK 5",
  "personaTag": "Luyện thi HSK 4–5 & Du học Trung Quốc",
  "title": "Chinh Phục Đề Thi HSK 4–5 & Đọc Hiểu Học Thuật",
  "subtitle": "Hệ thống liên từ phức hợp, câu bị động 被, phân biệt từ cận nghĩa và luyện đề ngữ pháp 45 phút sát chuẩn.",
  "durationWeeks": 10,
  "dailyMins": 25,
  "coverPhoto": "https://images.unsplash.com/photo-1517732306149-e8f829eb588a?auto=format&fit=crop&w=960&q=82",
  "skills": [
    "Liên từ HSK 4–5",
    "Đề thi 45 phút",
    "Viết đoạn HSK"
  ],
  "modules": [
    {
      "title": "Chặng 1: Cấu trúc trọng tâm & Luyện đề HSK 4–5",
      "lessons": [
        {
          "id": "c_zh4_1",
          "title": "Bài 1: Câu bị động 被, Cấu trúc nhấn mạnh 是…的 & Bổ ngữ khả năng",
          "type": "Ngữ pháp HSK 4",
          "estMin": 25,
          "summary": "Làm chủ các cấu trúc hay xuất hiện nhất trong phần sắp xếp câu HSK 4.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "被录取了",
            "来得及",
            "吃不下",
            "是在北京认识的"
          ]
        },
        {
          "id": "c_zh4_2",
          "title": "Bài 2: Liên từ nâng cao (尽管…还是, 既然…就, 无论…都) & Đề thi 45 phút",
          "type": "Đề thi HSK",
          "estMin": 45,
          "summary": "Thực chiến đề kiểm tra ngữ pháp 45 phút chấm điểm tức thời và xuất PDF A4 ôn tập.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "尽管如此",
            "无论如何",
            "既然决定",
            "坚持到底"
          ]
        },
        {
          "id": "c_zh4_3",
          "title": "Bài 3: Đọc song ngữ Văn hóa & Xã hội Trung Quốc đương đại",
          "type": "Sách song ngữ",
          "estMin": 20,
          "summary": "Tăng tốc độ đọc chữ Hán không phụ thuộc Pinyin qua các bài đọc văn hóa – công nghệ.",
          "jumpNav": "books",
          "vocabPreview": [
            "独立思考",
            "潜移默化",
            "可持续发展"
          ]
        }
      ]
    }
  ]
},
{
  "id": "zh_business_hsk6",
  "lang": "zh",
  "tier": "C1",
  "levelBadge": "HSK 5 → HSK 6",
  "personaTag": "Thương mại, Xuất nhập khẩu & Biên dịch",
  "title": "Tiếng Trung Thương Mại, Đàm Phán & Thành Ngữ HSK 6",
  "subtitle": "Làm chủ văn phong thương mại trang trọng, hư từ văn viết, thành ngữ bốn chữ (成语) và email đối tác.",
  "durationWeeks": 10,
  "dailyMins": 30,
  "coverPhoto": "https://images.unsplash.com/photo-1474181487882-5abf3f0ba6c2?auto=format&fit=crop&w=960&q=82",
  "skills": [
    "Thương mại & XNK",
    "Thành ngữ 成语",
    "Hư từ HSK 6"
  ],
  "modules": [
    {
      "title": "Chặng 1: Văn phong Thương mại & Thành ngữ cao cấp",
      "lessons": [
        {
          "id": "c_zh6_1",
          "title": "Bài 1: Hư từ văn viết (以至, 从而, 尚且, 何况) & Thành ngữ bốn chữ",
          "type": "Ngữ pháp HSK 6",
          "estMin": 25,
          "summary": "Nâng cấp diễn đạt học thuật và báo cáo kinh doanh chuẩn bản xứ.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "从而实现",
            "不可或缺",
            "举一反三",
            "互利共赢"
          ]
        },
        {
          "id": "c_zh6_2",
          "title": "Bài 2: Luyện dịch Hợp đồng, Email đàm phán & Báo cáo dự án",
          "type": "Luyện viết C1",
          "estMin": 25,
          "summary": "Thực hành dịch Việt → Trung chuyên ngành thương mại, chuỗi cung ứng và công nghệ.",
          "jumpNav": "writing",
          "vocabPreview": [
            "供应链",
            "长期合作",
            "解决方案",
            "按时交付"
          ]
        }
      ]
    }
  ]
},
{
  "id": "ko_zero_topik1",
  "lang": "ko",
  "tier": "A1_A2",
  "levelBadge": "Mất gốc → TOPIK I",
  "personaTag": "Người mới bắt đầu / Mất gốc Tiếng Hàn",
  "title": "Làm Chủ Hangul, Nối Âm & Giao Tiếp Sơ Cấp TOPIK I",
  "subtitle": "Đọc thông viết thạo Hangul, nắm quy tắc Batchim, trật tự SOV, tiểu từ cốt lõi và đuôi câu lịch sự -아/어요.",
  "durationWeeks": 6,
  "dailyMins": 15,
  "coverPhoto": "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=960&q=82",
  "skills": [
    "Hangul & Batchim",
    "800 từ TOPIK I",
    "Đuôi câu -아/어요"
  ],
  "modules": [
    {
      "title": "Chặng 1: Hangul, Tiểu từ & Cấu trúc câu SOV",
      "lessons": [
        {
          "id": "c_ko0_1",
          "title": "Bài 1: Nguyên âm, Phụ âm thường/căng/bật hơi & 7 âm cuối Batchim",
          "type": "Phát âm Hangul",
          "estMin": 15,
          "summary": "Phân biệt ㄱ/ㄲ/ㅋ, ㅂ/ㅃ/ㅍ, ㅈ/ㅉ/ㅊ và quy tắc nối âm tự nhiên khi đọc câu.",
          "jumpNav": "ipa",
          "vocabPreview": [
            "안녕하세요",
            "감사합니다",
            "한국어",
            "괜찮아요"
          ]
        },
        {
          "id": "c_ko0_2",
          "title": "Bài 2: Trật tự SOV & Bộ tiểu từ 은/는, 이/가, 을/를, 에/에서",
          "type": "Ngữ pháp Sơ cấp",
          "estMin": 15,
          "summary": "Phân biệt chính xác tiểu từ chủ đề vs chủ ngữ và địa điểm tĩnh 에 vs hành động 에서.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "도서관에서",
            "공부해요",
            "학교에 가요",
            "커피를 마셔요"
          ]
        },
        {
          "id": "c_ko0_3",
          "title": "Bài 3: Đọc truyện ngắn Hàn – Việt & Thu thập từ vựng sinh hoạt",
          "type": "Đọc song ngữ",
          "estMin": 15,
          "summary": "Đọc hiểu hội thoại hàng ngày tại Seoul và lưu thẻ từ có phát âm Neural.",
          "jumpNav": "books",
          "vocabPreview": [
            "아침 식사",
            "지하철",
            "약속",
            "주말"
          ]
        }
      ]
    },
    {
      "title": "Chặng 2: Chia thì Quá khứ – Tương lai & Dịch Việt → Hàn",
      "lessons": [
        {
          "id": "c_ko0_4",
          "title": "Bài 4: Đuôi câu -았/었어요, -(으)ㄹ 거예요 & Phủ định 안 / 못",
          "type": "Ngữ pháp TOPIK I",
          "estMin": 15,
          "summary": "Kể lại chuyện hôm qua, dự định ngày mai và phân biệt không làm (안) với không thể làm (못).",
          "jumpNav": "grammar",
          "vocabPreview": [
            "만났어요",
            "여행할 거예요",
            "못 갔어요",
            "고 싶어요"
          ]
        },
        {
          "id": "c_ko0_5",
          "title": "Bài 5: Thực hành Dịch Việt → Hàn chủ đề Gia đình & Đời sống",
          "type": "Luyện viết",
          "estMin": 20,
          "summary": "Luyện sắp xếp đúng trật tự Chủ ngữ – Thời gian – Địa điểm – Tân ngữ – Động từ cuối câu.",
          "jumpNav": "writing",
          "vocabPreview": [
            "가족과 함께",
            "맛있는 음식",
            "행복해요"
          ]
        }
      ]
    }
  ]
},
{
  "id": "ko_topik3_bridge",
  "lang": "ko",
  "tier": "B1",
  "levelBadge": "TOPIK I → TOPIK 3",
  "personaTag": "Giao tiếp xã hội & Du học sinh",
  "title": "Giao Tiếp Trung Cấp, Bất Quy Tắc & Định Ngữ Tiếng Hàn",
  "subtitle": "Xử lý mượt 7 nhóm bất quy tắc, định ngữ -(으)ㄴ/는/(으)ㄹ, cấu trúc nối câu và phản xạ giao tiếp tự nhiên.",
  "durationWeeks": 8,
  "dailyMins": 20,
  "coverPhoto": "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=960&q=82",
  "skills": [
    "Định ngữ Hàn ngữ",
    "Bất quy tắc",
    "Đọc & Dịch B1"
  ],
  "modules": [
    {
      "title": "Chặng 1: Bất quy tắc, Định ngữ & Liên kết nguyên nhân",
      "lessons": [
        {
          "id": "c_ko3_1",
          "title": "Bài 1: Bất quy tắc ㅂ/ㄷ/ㄹ/ㅡ/르 & Định ngữ bổ nghĩa danh từ",
          "type": "Ngữ pháp TOPIK 3",
          "estMin": 20,
          "summary": "Biến mệnh đề thành cụm bổ nghĩa đứng trước danh từ chuẩn tư duy người Hàn.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "아름다운 풍경",
            "제가 좋아하는 책",
            "걸어서 가다",
            "빠르다 → 빨라요"
          ]
        },
        {
          "id": "c_ko3_2",
          "title": "Bài 2: Phân biệt liên từ nguyên nhân -아서/어서, -(으)니까, -기 때문에",
          "type": "Ngữ pháp TOPIK 3",
          "estMin": 20,
          "summary": "Nắm rõ khi nào không được đi với câu mệnh lệnh/rủ rê và cách giải thích lý do lịch sự.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "바쁘기 때문에",
            "비가 오니까",
            "도와주신 덕분에"
          ]
        },
        {
          "id": "c_ko3_3",
          "title": "Bài 3: Luyện viết đoạn văn tiếng Hàn 150 chữ về Thói quen & Ước mơ",
          "type": "Luyện viết",
          "estMin": 20,
          "summary": "Thực hành dịch đoạn văn trung cấp và kiểm tra lỗi tiểu từ / chia đuôi câu.",
          "jumpNav": "writing",
          "vocabPreview": [
            "꾸준히 연습하다",
            "익숙해지다",
            "목표를 이루다"
          ]
        }
      ]
    }
  ]
},
{
  "id": "ko_topik45_exam",
  "lang": "ko",
  "tier": "B2",
  "levelBadge": "TOPIK 4 → TOPIK 5",
  "personaTag": "Luyện thi TOPIK II (Cấp 4–5)",
  "title": "Luyện Thi TOPIK II Trọng Tâm: Đọc Hiểu & Viết Câu 51–54",
  "subtitle": "Làm chủ câu gián tiếp, bị động/sai khiến, biểu đạt suy đoán và bộ đề ngữ pháp 45 phút sát chuẩn TOPIK II.",
  "durationWeeks": 10,
  "dailyMins": 25,
  "coverPhoto": "https://images.unsplash.com/photo-1546874177-9e664107314e?auto=format&fit=crop&w=960&q=82",
  "skills": [
    "Câu gián tiếp",
    "Viết TOPIK 51–54",
    "Đề thi 45 phút"
  ],
  "modules": [
    {
      "title": "Chặng 1: Ngữ pháp phân hóa & Chiến thuật Viết TOPIK II",
      "lessons": [
        {
          "id": "c_ko4_1",
          "title": "Bài 1: Tường thuật gián tiếp (-다고/-냐고/-자고/-라고 하다) & Rút gọn",
          "type": "Ngữ pháp TOPIK 4",
          "estMin": 25,
          "summary": "Thành thạo cả dạng đầy đủ lẫn dạng rút gọn (-대요, -냬요, -재요, -래요) trong hội thoại và báo chí.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "간다고 했어요",
            "바쁘대요",
            "모이자고 하다"
          ]
        },
        {
          "id": "c_ko4_2",
          "title": "Bài 2: Bị động / Sai khiến & Thực chiến Đề thi TOPIK II 45 phút",
          "type": "Đề thi TOPIK",
          "estMin": 45,
          "summary": "Làm đề kiểm tra tổng hợp 45 phút có chấm điểm chi tiết và xuất PDF A4 rõ nét chữ Hangul.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "해결되다",
            "변화시키다",
            "증가하는 추세이다"
          ]
        },
        {
          "id": "c_ko4_3",
          "title": "Bài 3: Viết đoạn phân tích biểu đồ & Nghị luận xã hội (Câu 53–54)",
          "type": "Luyện viết B2",
          "estMin": 25,
          "summary": "Áp dụng bộ mẫu câu văn viết thể -ㄴ/는다 chuẩn bài thi viết TOPIK II.",
          "jumpNav": "writing",
          "vocabPreview": [
            "조사 결과에 따르면",
            "대책을 마련해야 한다",
            "긍정적인 영향"
          ]
        }
      ]
    }
  ]
},
{
  "id": "ko_business_topik6",
  "lang": "ko",
  "tier": "C1",
  "levelBadge": "TOPIK 5 → TOPIK 6",
  "personaTag": "Doanh nghiệp Hàn Quốc FDI & Biên phiên dịch",
  "title": "Tiếng Hàn Doanh Nghiệp (Kính Ngữ Công Sở) & Học Thuật Cấp 6",
  "subtitle": "Nâng tầm kính ngữ thương mại, từ Hán-Hàn cao cấp, quán dụng ngữ và kỹ năng họp – báo cáo tại tập đoàn Hàn.",
  "durationWeeks": 10,
  "dailyMins": 30,
  "coverPhoto": "https://images.unsplash.com/photo-1506816561089-5cc37b3aa9b0?auto=format&fit=crop&w=960&q=82",
  "skills": [
    "Kính ngữ Doanh nghiệp",
    "Từ Hán-Hàn C1",
    "Biên dịch Công sở"
  ],
  "modules": [
    {
      "title": "Chặng 1: Kính ngữ công sở & Diễn đạt học thuật TOPIK 6",
      "lessons": [
        {
          "id": "c_ko6_1",
          "title": "Bài 1: Cấu trúc học thuật (-는 바이다, -(으)ㄹ 따름이다) & Kính ngữ tôn vinh",
          "type": "Ngữ pháp TOPIK 6",
          "estMin": 25,
          "summary": "Sử dụng chuẩn xác hệ thống kính ngữ 주체/객체/상대 높임법 trong báo cáo và diễn thuyết.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "말씀드리다",
            "여쭈어보다",
            "검토해 주시기 바랍니다"
          ]
        },
        {
          "id": "c_ko6_2",
          "title": "Bài 2: Biên dịch Email thương mại & Báo cáo dự án Việt → Hàn",
          "type": "Luyện viết C1",
          "estMin": 25,
          "summary": "Thực hành viết email đối tác, điều phối lịch họp và báo cáo kết quả kinh doanh.",
          "jumpNav": "writing",
          "vocabPreview": [
            "일정을 조율하다",
            "상호 협력",
            "성과를 거두다"
          ]
        }
      ]
    }
  ]
},
{
  "id": "de_zero_a1a2",
  "lang": "de",
  "tier": "A1_A2",
  "levelBadge": "Mất gốc → Goethe A2",
  "personaTag": "Người mới bắt đầu / Chuẩn bị hồ sơ Đức",
  "title": "Nền Tảng Tiếng Đức A1–A2: Giống der/die/das & Trật Tự V2",
  "subtitle": "Phát âm chuẩn Umlaut, nhớ chắc mạo từ der/die/das, nắm quy tắc động từ vị trí số 2, Akkusativ/Dativ và Perfekt.",
  "durationWeeks": 7,
  "dailyMins": 15,
  "coverPhoto": "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=960&q=82",
  "skills": [
    "Giống der/die/das",
    "Ngữ pháp A1–A2",
    "Phát âm Umlaut"
  ],
  "modules": [
    {
      "title": "Chặng 1: Phát âm, Mạo từ der/die/das & Câu trần thuật V2",
      "lessons": [
        {
          "id": "c_de0_1",
          "title": "Bài 1: Phát âm Umlaut (ä, ö, ü), ß, âm ch (ich/ach) & nguyên âm đôi",
          "type": "Phát âm Đức",
          "estMin": 15,
          "summary": "Luyện khẩu hình chuẩn Hochdeutsch ngay từ ngày đầu để nghe và đọc từ mới chính xác.",
          "jumpNav": "ipa",
          "vocabPreview": [
            "schön",
            "über",
            "Bücher",
            "Straße"
          ]
        },
        {
          "id": "c_de0_2",
          "title": "Bài 2: Giống danh từ der/die/das, Chia động từ Präsens & Trật tự V2",
          "type": "Ngữ pháp A1",
          "estMin": 15,
          "summary": "Quy tắc bất di bất dịch động từ chia đứng ở vị trí số 2 trong câu chính và đảo chủ ngữ.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "der Bahnhof",
            "die Wohnung",
            "das Buch",
            "Heute lerne ich Deutsch"
          ]
        },
        {
          "id": "c_de0_3",
          "title": "Bài 3: Phân biệt Nominativ – Akkusativ – Dativ & Giới từ 2 chiều",
          "type": "Ngữ pháp A2",
          "estMin": 20,
          "summary": "Làm chủ Wo? (+ Dativ) và Wohin? (+ Akkusativ) cùng hệ thống biến đổi mạo từ.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "in der Stadt",
            "in die Schule",
            "mit dem Zug",
            "für meinen Freund"
          ]
        }
      ]
    },
    {
      "title": "Chặng 2: Động từ tách, Thì Perfekt & Dịch câu Việt → Đức",
      "lessons": [
        {
          "id": "c_de0_4",
          "title": "Bài 4: Động từ tách (Trennbare Verben) & Quá khứ hội thoại Perfekt",
          "type": "Ngữ pháp A2",
          "estMin": 20,
          "summary": "Khi nào dùng haben vs sein với Partizip II để kể lại sự việc hàng ngày.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "aufstehen",
            "eingekauft",
            "ist gefahren",
            "fernsehen"
          ]
        },
        {
          "id": "c_de0_5",
          "title": "Bài 5: Đọc truyện ngắn A1–A2 & Thực hành Dịch Việt → Đức",
          "type": "Luyện viết",
          "estMin": 20,
          "summary": "Viết thư ngắn chuẩn đề thi Goethe Schreiben A2 và ghi nhớ danh từ kèm mạo từ.",
          "jumpNav": "writing",
          "vocabPreview": [
            "Ich hätte gern",
            "Vielen Dank",
            "Bis bald"
          ]
        }
      ]
    }
  ]
},
{
  "id": "de_goethe_b1",
  "lang": "de",
  "tier": "B1",
  "levelBadge": "A2 → Goethe B1",
  "personaTag": "Du học nghề Ausbildung & Định cư Đức",
  "title": "Chinh Phục Goethe / Telc B1: Câu Phụ Nebensatz & Giao Tiếp Độc Lập",
  "subtitle": "Làm chủ mệnh đề phụ (weil, dass, obwohl, wenn), mệnh đề quan hệ, câu bị động và viết thư/bình luận B1.",
  "durationWeeks": 8,
  "dailyMins": 20,
  "coverPhoto": "https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&w=960&q=82",
  "skills": [
    "Nebensatz & Relativ",
    "Bị động Passiv",
    "Đề thi Goethe B1"
  ],
  "modules": [
    {
      "title": "Chặng 1: Câu phụ Nebensatz, Động từ phản thân & Bị động",
      "lessons": [
        {
          "id": "c_deb1_1",
          "title": "Bài 1: Mệnh đề phụ Nebensatz (weil, dass, obwohl) & Zu + Infinitiv",
          "type": "Ngữ pháp B1",
          "estMin": 20,
          "summary": "Đẩy động từ chia xuống cuối mệnh đề phụ và dùng um…zu / ohne…zu / statt…zu mạch lạc.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "obwohl es regnet",
            "um Deutsch zu lernen",
            "sich freuen auf"
          ]
        },
        {
          "id": "c_deb1_2",
          "title": "Bài 2: Mệnh đề quan hệ (Relativsätze), Chia đuôi tính từ & Bị động",
          "type": "Ngữ pháp B1",
          "estMin": 25,
          "summary": "Nắm chắc đại từ quan hệ theo giống/cách và Vorgangspassiv (werden + Partizip II).",
          "jumpNav": "grammar",
          "vocabPreview": [
            "das Buch, das ich lese",
            "wird gebaut",
            "ein schöner Tag"
          ]
        },
        {
          "id": "c_deb1_3",
          "title": "Bài 3: Thực chiến Đề thi Ngữ pháp B1 45 phút & Viết luận B1",
          "type": "Đề thi Goethe",
          "estMin": 45,
          "summary": "Làm đề 45 phút chấm trực tiếp, xuất PDF A4 chuẩn dấu Umlaut/ß và luyện viết đoạn nêu quan điểm.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "meiner Meinung nach",
            "Fortschritte machen",
            "einen Termin vereinbaren"
          ]
        }
      ]
    }
  ]
},
{
  "id": "de_goethe_b2",
  "lang": "de",
  "tier": "B2",
  "levelBadge": "B1 → Goethe B2",
  "personaTag": "Du học Đại học & Chuyên viên Kỹ thuật / Y tế",
  "title": "Tiếng Đức Trung Cao Cấp Goethe B2 & Thảo Luận Chuyên Môn",
  "subtitle": "Thành thạo Konjunktiv II, cách Genitiv, liên từ hai vế, cụm Nomen-Verb-Verbindungen và thuyết trình B2.",
  "durationWeeks": 10,
  "dailyMins": 25,
  "coverPhoto": "https://images.unsplash.com/photo-1599946347371-68eb71b16afc?auto=format&fit=crop&w=960&q=82",
  "skills": [
    "Konjunktiv II",
    "Nomen-Verb B2",
    "Viết tranh luận B2"
  ],
  "modules": [
    {
      "title": "Chặng 1: Giả định thức, Genitiv & Cụm Nomen-Verb",
      "lessons": [
        {
          "id": "c_deb2_1",
          "title": "Bài 1: Giả định thức Konjunktiv II & Giới từ đi với Genitiv (trotz, während, wegen)",
          "type": "Ngữ pháp B2",
          "estMin": 25,
          "summary": "Diễn đạt giả định không có thật, yêu cầu lịch sự và văn phong trang trọng chuẩn B2.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "wäre / hätte",
            "trotz des Regens",
            "während des Studiums"
          ]
        },
        {
          "id": "c_deb2_2",
          "title": "Bài 2: Liên từ đôi (je…desto, sowohl…als auch) & Cụm Nomen-Verb",
          "type": "Ngữ pháp B2",
          "estMin": 25,
          "summary": "Nâng cấp từ vựng bằng các cụm cố định như eine Entscheidung treffen, zur Verfügung stehen.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "eine Entscheidung treffen",
            "je mehr, desto besser",
            "in Frage kommen"
          ]
        },
        {
          "id": "c_deb2_3",
          "title": "Bài 3: Đọc hiểu báo chí Đức & Luyện dịch chủ đề Công nghệ – Môi trường",
          "type": "Luyện viết B2",
          "estMin": 25,
          "summary": "Đọc song ngữ Đức – Việt và thực hành viết bài nghị luận ưu/nhược điểm.",
          "jumpNav": "writing",
          "vocabPreview": [
            "erneuerbare Energien",
            "Verantwortung übernehmen",
            "einerseits … andererseits"
          ]
        }
      ]
    }
  ]
},
{
  "id": "de_academic_c1",
  "lang": "de",
  "tier": "C1",
  "levelBadge": "B2 → C1 / TestDaF",
  "personaTag": "Nghiên cứu Đại học Đức & Công sở Quốc tế",
  "title": "Tiếng Đức Học Thuật Đại Học (Goethe C1 / TestDaF)",
  "subtitle": "Làm chủ định ngữ mở rộng Partizipialattribute, danh từ hóa Nominalstil, Konjunktiv I và báo cáo chuyên ngành.",
  "durationWeeks": 10,
  "dailyMins": 30,
  "coverPhoto": "https://images.unsplash.com/photo-1528728329032-2972f65dfb3f?auto=format&fit=crop&w=960&q=82",
  "skills": [
    "Partizipialattribute",
    "Nominalstil C1",
    "Konjunktiv I"
  ],
  "modules": [
    {
      "title": "Chặng 1: Ngữ pháp học thuật & Văn phong khoa học C1",
      "lessons": [
        {
          "id": "c_dec1_1",
          "title": "Bài 1: Định ngữ phân từ mở rộng, Konjunktiv I & Danh từ hóa (Nominalstil)",
          "type": "Ngữ pháp C1",
          "estMin": 30,
          "summary": "Giải mã và tự viết các câu học thuật cô đọng trên báo chí và giáo trình đại học Đức.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "die zu lösende Aufgabe",
            "laut Experten sei",
            "Wettbewerbsfähigkeit"
          ]
        },
        {
          "id": "c_dec1_2",
          "title": "Bài 2: Luyện dịch Báo cáo kinh tế – Kỹ thuật Việt → Đức cấp độ C1",
          "type": "Luyện viết C1",
          "estMin": 25,
          "summary": "Thực hành chuyển đổi giữa Verbalstil và Nominalstil chuẩn học thuật.",
          "jumpNav": "writing",
          "vocabPreview": [
            "zur Diskussion stellen",
            "im Hinblick auf",
            "wissenschaftlicher Fortschritt"
          ]
        }
      ]
    }
  ]
},
{
  "id": "ja_zero_n5",
  "lang": "ja",
  "tier": "A1_A2",
  "levelBadge": "Mất gốc → JLPT N5",
  "personaTag": "Người mới bắt đầu / Mất gốc Tiếng Nhật",
  "title": "Nhập Môn 50 Âm Kana, Trợ Từ & Giao Tiếp Sơ Cấp JLPT N5",
  "subtitle": "Thuộc chắc Hiragana & Katakana, 120 Kanji nền tảng, hệ thống trợ từ cốt lõi, tính từ -い/-な và thể lịch sự です/ます.",
  "durationWeeks": 6,
  "dailyMins": 15,
  "coverPhoto": "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=960&q=82",
  "skills": [
    "50 Âm Kana",
    "Trợ từ & です/ます",
    "120 Kanji N5"
  ],
  "modules": [
    {
      "title": "Chặng 1: Bảng 50 âm Kana, Trợ từ & Câu lịch sự です/ます",
      "lessons": [
        {
          "id": "c_ja0_1",
          "title": "Bài 1: Bảng 50 âm Hiragana & Katakana, Biến âm, Trường âm & Xúc âm (っ)",
          "type": "Phát âm Kana",
          "estMin": 15,
          "summary": "Luyện đọc chuẩn từng âm tiết Mora và phân biệt rõ từ có trường âm / xúc âm.",
          "jumpNav": "ipa",
          "vocabPreview": [
            "おはようございます",
            "ありがとうございます",
            "コーヒー",
            "きっぷ"
          ]
        },
        {
          "id": "c_ja0_2",
          "title": "Bài 2: Mẫu câu Danh từ です & Hệ thống trợ từ は, が, を, に, で, へ, と",
          "type": "Ngữ pháp N5",
          "estMin": 15,
          "summary": "Nắm rõ vai trò từng trợ từ gắn sau danh từ và phân biệt に (đích/tồn tại) với で (nơi hành động).",
          "jumpNav": "grammar",
          "vocabPreview": [
            "駅に行きます",
            "カフェで勉強します",
            "日本語を話します"
          ]
        },
        {
          "id": "c_ja0_3",
          "title": "Bài 3: Chia động từ ます/ません/ました & Tính từ đuôi -い / đuôi -な",
          "type": "Ngữ pháp N5",
          "estMin": 20,
          "summary": "Chia quá khứ và phủ định của tính từ -い (-くない / -かったです) không bao giờ nhầm sang tính từ -な.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "おいしかったです",
            "静かな町",
            "忙しくないです"
          ]
        }
      ]
    },
    {
      "title": "Chặng 2: Mong muốn 〜たい, Đọc truyện N5 & Dịch Việt → Nhật",
      "lessons": [
        {
          "id": "c_ja0_4",
          "title": "Bài 4: Đọc truyện ngắn N5 (Kanji + Kana) & Nạp thẻ từ SM-2",
          "type": "Đọc song ngữ",
          "estMin": 15,
          "summary": "Đọc mẩu chuyện một ngày ở Tokyo và lưu từ vựng kèm âm đọc Kana vào kho ôn tập.",
          "jumpNav": "books",
          "vocabPreview": [
            "毎日 (まいにち)",
            "電車 (でんしゃ)",
            "友達 (ともだち)",
            "楽しい (たのしい)"
          ]
        },
        {
          "id": "c_ja0_5",
          "title": "Bài 5: Thực hành Dịch Việt → Nhật chủ đề Sinh hoạt & Du lịch",
          "type": "Luyện viết",
          "estMin": 20,
          "summary": "Luyện viết câu chuẩn trật tự SOV tiếng Nhật với trợ từ chính xác.",
          "jumpNav": "writing",
          "vocabPreview": [
            "日本へ行きたいです",
            "一緒に食べませんか"
          ]
        }
      ]
    }
  ]
},
{
  "id": "ja_jlpt_n4",
  "lang": "ja",
  "tier": "B1",
  "levelBadge": "N5 → JLPT N4",
  "personaTag": "Giao tiếp Kaiwa & Du học sinh Nhật",
  "title": "Làm Chủ Chia Thể Động Từ & Hội Thoại Tự Nhiên JLPT N4",
  "subtitle": "Thành thạo thể て/ない/た/Từ điển, động từ khả năng, điều kiện (と/ば/たら/なら) và quan hệ Cho – Nhận.",
  "durationWeeks": 8,
  "dailyMins": 20,
  "coverPhoto": "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=960&q=82",
  "skills": [
    "Chia thể て/ない/た",
    "4 Câu điều kiện",
    "Cho – Nhận N4"
  ],
  "modules": [
    {
      "title": "Chặng 1: Chia thể cốt lõi, Khả năng & Cho – Nhận",
      "lessons": [
        {
          "id": "c_jan4_1",
          "title": "Bài 1: Chia thể て / ない / た & Chuỗi mẫu câu 〜ている, 〜てもいい, 〜なければならない",
          "type": "Ngữ pháp N4",
          "estMin": 20,
          "summary": "Nền tảng sống còn nối từ sơ cấp lên trung cấp: yêu cầu, xin phép, cấm đoán và nghĩa vụ.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "覚えています",
            "写真を撮ってもいいですか",
            "行かなければなりません"
          ]
        },
        {
          "id": "c_jan4_2",
          "title": "Bài 2: Thể khả năng, 〜ようになる & Quan hệ Cho – Nhận (あげる・もらう・くれる)",
          "type": "Ngữ pháp N4",
          "estMin": 20,
          "summary": "Diễn đạt sự tiến bộ năng lực và lòng biết ơn tinh tế khi ai đó làm giúp mình (〜てくれる).",
          "jumpNav": "grammar",
          "vocabPreview": [
            "話せるようになりました",
            "先生が教えてくれました",
            "手伝ってもらう"
          ]
        },
        {
          "id": "c_jan4_3",
          "title": "Bài 3: Phân biệt 4 cấu trúc Điều kiện (と・ば・たら・なら) & Luyện dịch N4",
          "type": "Luyện viết",
          "estMin": 20,
          "summary": "Thực hành chọn đúng cấu trúc điều kiện cho quy luật, giả định và lời khuyên.",
          "jumpNav": "writing",
          "vocabPreview": [
            "春になると",
            "安ければ買います",
            "日本へ行くなら"
          ]
        }
      ]
    }
  ]
},
{
  "id": "ja_jlpt_n3",
  "lang": "ja",
  "tier": "B2",
  "levelBadge": "N4 → JLPT N3",
  "personaTag": "Luyện thi JLPT N3 & Làm việc tại Nhật",
  "title": "Bứt Phá Trung Cấp JLPT N3: Bị Động, Sai Khiến & Đọc Hiểu Thực Tế",
  "subtitle": "Nắm chắc thể Bị động – Sai khiến, sắc thái suy đoán (よう/そう/らしい), ngữ pháp văn viết N3 và đề thi 45 phút.",
  "durationWeeks": 10,
  "dailyMins": 25,
  "coverPhoto": "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=960&q=82",
  "skills": [
    "Bị động & Sai khiến",
    "Đọc hiểu N3",
    "Đề thi 45 phút"
  ],
  "modules": [
    {
      "title": "Chặng 1: Các thể phức hợp & Thực chiến Đề thi N3",
      "lessons": [
        {
          "id": "c_jan3_1",
          "title": "Bài 1: Thể Bị động (受身), Sai khiến (使役) & Bị động sai khiến (使役受身)",
          "type": "Ngữ pháp N3",
          "estMin": 25,
          "summary": "Phân biệt rõ người chịu tác động, người cho phép/ép buộc và trợ từ に / を đi kèm.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "先生に褒められた",
            "子どもに野菜を食べさせる",
            "残業させられた"
          ]
        },
        {
          "id": "c_jan3_2",
          "title": "Bài 2: Phân biệt 〜ように / 〜ために, Suy đoán (そう/よう/らしい) & Đề thi 45 phút",
          "type": "Đề thi JLPT",
          "estMin": 45,
          "summary": "Làm bài thi ngữ pháp JLPT 45 phút chấm điểm ngay và xuất đề PDF A4 hiển thị sắc nét Kanji/Kana.",
          "jumpNav": "grammar",
          "vocabPreview": [
            "忘れないように",
            "合格するために",
            "雨が降りそうだ"
          ]
        },
        {
          "id": "c_jan3_3",
          "title": "Bài 3: Đọc song ngữ Văn hóa – Công sở Nhật Bản & Viết đoạn N3",
          "type": "Sách song ngữ",
          "estMin": 20,
          "summary": "Luyện đọc hiểu mạch văn dài và tóm tắt ý chính của tác giả.",
          "jumpNav": "books",
          "vocabPreview": [
            "習慣 (しゅうかん)",
            "役に立つ (やくにたつ)",
            "おかげで"
          ]
        }
      ]
    }
  ]
},
{
  "id": "ja_business_n2n1",
  "lang": "ja",
  "tier": "C1",
  "levelBadge": "JLPT N2 → N1",
  "personaTag": "Kỹ sư BrSE/IT, Biên dịch & Doanh nghiệp Nhật",
  "title": "Tiếng Nhật Thương Mại Keigo (Kính Ngữ) & Học Thuật JLPT N2–N1",
  "subtitle": "Làm chủ Tôn kính ngữ – Khiêm nhường ngữ nơi công sở Nhật, cấu trúc văn viết N2–N1 và viết email khách hàng.",
  "durationWeeks": 10,
  "dailyMins": 30,
  "coverPhoto": "https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&w=960&q=82",
  "skills": [
    "Kính ngữ Keigo",
    "Ngữ pháp N2–N1",
    "Email Thương mại"
  ],
  "modules": [
    {
      "title": "Chặng 1: Keigo thực chiến & Cấu trúc trang trọng N2–N1",
      "lessons": [
        {
          "id": "c_jan1_1",
          "title": "Bài 1: Hệ thống Kính ngữ (尊敬語・謙譲語・丁寧語) & Biến đổi động từ đặc biệt",
          "type": "Ngữ pháp Keigo",
          "estMin": 25,
          "summary": "Phân biệt chuẩn xác hành động của khách hàng/cấp trên (いらっしゃいます, ご覧になります) và của phía mình (参ります, 拝見いたします).",
          "jumpNav": "grammar",
          "vocabPreview": [
            "ご覧になる",
            "拝見いたします",
            "おっしゃる",
            "申し上げる"
          ]
        },
        {
          "id": "c_jan1_2",
          "title": "Bài 2: Cấu trúc học thuật N2–N1 (〜ざるを得ない, 〜に越したことはない, 〜を踏まえて) & Dịch Email",
          "type": "Luyện viết C1",
          "estMin": 30,
          "summary": "Thực hành dịch email báo cáo dự án, xin lỗi và đề xuất giải pháp chuẩn doanh nghiệp Nhật.",
          "jumpNav": "writing",
          "vocabPreview": [
            "〜ざるを得ない",
            "〜を踏まえて",
            "ご査収のほど",
            "検討いたします"
          ]
        }
      ]
    }
  ]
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
function openExternalYouTubeUrl(url) {
if (!url) return;
if (typeof chrome !=='undefined' && chrome.tabs?.create) {
chrome.tabs.create({url });
} else {
window.open(url,'_blank','noopener');
}
}
function createCoursesHubController({getUserProfile,getActiveCefr,onOpenRoadmapModal,onToggleLessonComplete,onJumpToModule,speakText }) {
let rootMount =null;
let filterStage ='all';
let selectedCourseId ='';
let lastRenderedLang ='';

function resolveActiveLang(p) {
const normFn =root.TeleCore?.LearningTracks?.normalizeLanguageId || root.TeleCore?.Schema?.normalizeStudyLang;
return typeof normFn ==='function' ? normFn(p?.studyLanguage || 'en') :String(p?.studyLanguage || 'en').toLowerCase();
}

function render() {
if (!rootMount) return;
const p =getUserProfile?.() || {};
const activeLang =resolveActiveLang(p);
const langMeta =root.TeleCore?.LearningTracks?.getLanguageMeta?.(activeLang) || {nameVi:'Tiếng Anh',ttsLang:'en-US' };

if (lastRenderedLang && lastRenderedLang !==activeLang) {
filterStage ='all';
selectedCourseId ='';
}
lastRenderedLang =activeLang;

// CÔ LẬP TUYỆT ĐỐI 100%: Chỉ lấy khoá học của đúng ngôn ngữ activeLang
const langCourses =COURSES_CATALOG.filter((c) => (c.lang || 'en') ===activeLang);
const completedSet =new Set(Array.isArray(p.completedCourseLessons) ? p.completedCourseLessons :[]);

if (filterStage !=='all' && !langCourses.some((c) => c.id ===filterStage)) {
filterStage ='all';
}

const stagePills =[
{key:'all',label:`Tất cả khoá ${langMeta.nameVi} (${langCourses.length})` },
...langCourses.map((c) => ({key:c.id,label:c.levelBadge }))
].map((sp) =>
el('button',{
type:'button',
className:`tele-filter-pill ${filterStage === sp.key ? 'active' : ''}`,
text:sp.label,
onClick:() => {
filterStage =sp.key;
if (sp.key !=='all') selectedCourseId =sp.key;
render();
}
})
);

const builderBtn =el('button',{
type:'button',
className:'outline-action-btn',
text:`⚙ Tuỳ chỉnh lộ trình ${langMeta.nameVi}`,
onClick:() => onOpenRoadmapModal?.()
});

const toolbar =el('div',{className:'tele-reader-toolbar-card' },[
el('div',{className:'tele-pill-group' },stagePills),
builderBtn
]);

const activeCefr =typeof getActiveCefr ==='function' ? (getActiveCefr() || 'ALL') :'ALL';
let tierMatchedId ='all';
if (activeCefr && activeCefr !=='ALL') {
const tierKey =activeCefr ==='A2' ? 'A1_A2' :activeCefr;
const matched =langCourses.find((c) => c.tier ===tierKey || (activeLang ==='en' && (
(tierKey ==='A1_A2' && c.id ==='en_zero_foundation') ||
(tierKey ==='B1' && c.id ==='en_b1_fluency_bridge') ||
((tierKey ==='B2' || tierKey ==='C1') && c.id ==='en_b2c1_mastery')
)));
if (matched) tierMatchedId =matched.id;
}

const effectiveStage =filterStage !=='all' ? filterStage :tierMatchedId;
const visibleCourses =effectiveStage ==='all'
? langCourses
:langCourses.filter((c) => c.id ===effectiveStage);

if (!selectedCourseId || !visibleCourses.some((c) => c.id ===selectedCourseId)) {
selectedCourseId =visibleCourses[0]?.id || langCourses[0]?.id || '';
}

const coursesGrid =el('div',{className:'tele-courses-photo-grid three-cols-balanced' },
visibleCourses.map((course) => {
const allLessons =course.modules.flatMap((m) => m.lessons);
const doneCnt =allLessons.filter((l) => completedSet.has(l.id)).length;
const pct =allLessons.length ? Math.round((doneCnt / allLessons.length) * 100) :0;
return el(
'article',
{
className:`tele-course-card ${course.id === selectedCourseId ? 'active' : ''}`,
onClick:() => {selectedCourseId =course.id;render();}
},
[
el('div',{className:'tele-course-cover-wrap' },[
el('img',{src:course.coverPhoto,alt:course.title,loading:'lazy' }),
el('div',{className:'tele-course-cover-badges' },[
el('span',{className:'tele-glass-pill',text:course.levelBadge }),
el('span',{className:'tele-glass-pill',text:`${course.durationWeeks} tuần · ${course.dailyMins}p/ngày` })
])
]),
el('div',{className:'tele-course-body' },[
el('div',{className:'tele-course-persona',text:course.personaTag }),
el('h4',{className:'tele-course-title',text:course.title }),
el('p',{className:'tele-course-sub',text:course.subtitle }),
el('div',{style:'margin-top:auto;padding-top:8px;' },[
el('div',{style:'display:flex;justify-content:space-between;font-size:12px;color:var(--muted);margin-bottom:5px;' },[
el('span',{text:`Tiến độ: ${doneCnt}/${allLessons.length} bài` }),
el('strong',{style:'color:var(--emerald);',text:`${pct}%` })
]),
el('div',{className:'sb-xp-track' },[
el('div',{className:'sb-xp-fill',style:`width:${pct}%;` })
])
])
])
]
);
})
);

const activeCourse =visibleCourses.find((c) => c.id ===selectedCourseId) || visibleCourses[0];
let syllabusCard =null;
if (activeCourse) {
const modNodes =activeCourse.modules.map((mod) =>
el('div',{className:'tele-syllabus-module' },[
el('h4',{style:'font-size:14.5px;font-weight:800;color:var(--text);margin-bottom:10px;',text:mod.title }),
el('div',{style:'display:flex;flex-direction:column;gap:10px;' },
mod.lessons.map((ls) => {
const isDone =completedSet.has(ls.id);
return el('div',{className:`tele-syllabus-lesson-row ${isDone ? 'done' : ''}` },[
el('div',{style:'flex:1;min-width:240px;' },[
el('div',{style:'display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:4px;' },[
el('strong',{style:'font-size:13.8px;color:var(--text);',text:ls.title }),
el('span',{className:'pill-badge teal',text:`${ls.type} · ${ls.estMin}p` })
]),
el('p',{style:'font-size:12.6px;color:var(--muted);',text:ls.summary }),
ls.vocabPreview?.length
? el('div',{style:'display:flex;gap:6px;flex-wrap:wrap;margin-top:7px;' },
ls.vocabPreview.map((vw) =>
el('button',{
type:'button',
className:'tele-preview-phrase-tag',
text:vw,
title:`Bấm để nghe phát âm ${langMeta.nameVi}`,
onClick:(e) => {
e.stopPropagation();
const cleanSpeak =String(vw).replace(/\s*\([^)]*\)/g,'').replace(/→.*$/,'').trim();
speakText?.(cleanSpeak,0.94,langMeta.ttsLang || activeLang);
}
})
)
)
:null
]),
el('div',{style:'display:flex;gap:8px;align-items:center;flex-wrap:wrap;' },[
el('button',{
type:'button',
className:'emerald-action-btn',
style:'height:34px;font-size:12px;',
text:ls.youtubeUrl ? '▶ Học trên YouTube ↗' :'Vào bài học →',
onClick:() => {
if (ls.youtubeUrl) openExternalYouTubeUrl(ls.youtubeUrl);
else onJumpToModule?.(ls.jumpNav || 'session');
}
}),
el('button',{
type:'button',
className:isDone ? 'emerald-action-btn' :'outline-action-btn',
style:'height:34px;font-size:12px;',
text:isDone ? '✓ Đã xong' :'Đánh dấu xong',
onClick:async () => {
await onToggleLessonComplete?.(ls.id);
render();
}
})
])
]);
})
)
])
);
syllabusCard =el('div',{className:'tele-panel-card' },[
el('div',{className:'section-head-row' },[
el('div',{},[
el('span',{className:'pill-badge emerald',text:`Giáo trình ${langMeta.nameVi} · ${activeCourse.levelBadge}` }),
el('h3',{style:'margin-top:6px;',text:activeCourse.title })
])
]),
...modNodes
]);
}
rootMount.replaceChildren(
...[toolbar,coursesGrid,syllabusCard].filter(Boolean)
);
}
return {
mount(container) {
rootMount =container;
render();
},
render
};
}
function getCoursesForLanguage(langId = 'en') {
  const norm = root.TeleCore.LearningTracks?.normalizeLanguageId?.(langId) || String(langId || 'en').toLowerCase();
  return COURSES_CATALOG.filter((c) => (c.lang || 'en') === norm);
}
root.TeleCore.CoursesHub = {
  COURSES_CATALOG,
  getCoursesForLanguage,
  createCoursesHubController
};
})();
