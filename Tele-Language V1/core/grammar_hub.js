/*! Tele Language v5.5.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
  const root = typeof globalThis !== 'undefined' ? globalThis : window;
  root.TeleCore = root.TeleCore || {};
  if (root.TeleCore.__GRAMMAR_HUB_LOADED__) return;
  root.TeleCore.__GRAMMAR_HUB_LOADED__ = true;
  if (root.TeleCore.GrammarHub) return;

  const GRAMMAR_CURRICULUM = {
    en: {
      tiers: [
        { id: 'en_a1', badge: 'Bậc 1 · A1', title: 'Nền tảng Mất gốc (A1)', summary: 'Cấu trúc câu đơn, hiện tại đơn, tiếp diễn, mạo từ & động từ khuyết thiếu' },
        { id: 'en_a2', badge: 'Bậc 2 · A2', title: 'Sơ cấp Vững chắc (A2)', summary: 'Quá khứ đơn, tương lai, so sánh, used to & danh động từ V-ing / To-V' },
        { id: 'en_b1', badge: 'Bậc 3 · B1', title: 'Trung cấp Thực chiến (B1)', summary: 'Hiện tại hoàn thành, câu điều kiện, bị động, mệnh đề quan hệ & câu tường thuật' },
        { id: 'en_b2c1', badge: 'Bậc 4 · B2–C1', title: 'Nâng cao & Học thuật (B2–C1)', summary: 'Điều kiện hỗn hợp, đảo ngữ nhấn mạnh, rút gọn mệnh đề phân từ & giả định thức' }
      ],
      topics: [
        {
          id: 'en_a1_present_simple',
          tierId: 'en_a1',
          title: 'Thì Hiện Tại Đơn (Present Simple) — Thói quen & Sự thật',
          tag: 'Cốt lõi A1',
          formula: '(+) S + V(s/es)  |  (-) S + do/does + not + V  |  (?) Do/Does + S + V?',
          usageVi: 'Diễn tả thói quen lặp lại hàng ngày, lịch trình cố định (tàu xe, giờ mở cửa) hoặc chân lý hiển nhiên. Đi kèm: always, usually, often, every day.',
          examples: [
            { target: 'I set an alarm for 11 PM and leave my phone outside the bedroom.', vi: 'Tôi đặt báo thức lúc 11 giờ đêm và để điện thoại bên ngoài phòng ngủ.' },
            { target: 'She drinks a cup of black coffee every morning before work.', vi: 'Cô ấy uống một tách cà phê đen mỗi sáng trước giờ làm.' }
          ],
          mistakeVi: 'Người Việt rất hay quên chia -s/-es với chủ ngữ ngôi thứ 3 số ít (he/she/it) hoặc vừa dùng "is" vừa dùng động từ thường (SAI: "I am work here" → ĐÚNG: "I work here").',
          drills: [
            { q: 'My brother ______ (go) to the gym three times a week.', ans: 'goes', explain: 'Chủ ngữ số ít "My brother" + động từ kết thúc bằng -o thêm -es → goes.' },
            { q: '______ you usually read books before going to sleep?', ans: 'Do', explain: 'Câu hỏi hiện tại đơn với chủ ngữ "you" mượn trợ động từ Do.' }
          ]
        },
        {
          id: 'en_a1_present_cont',
          tierId: 'en_a1',
          title: 'Thì Hiện Tại Tiếp Diễn (Present Continuous)',
          tag: 'Cốt lõi A1',
          formula: 'S + am / is / are + V-ing',
          usageVi: 'Diễn tả hành động đang diễn ra ngay lúc nói, xu hướng tạm thời quanh hiện tại, hoặc kế hoạch chắc chắn đã chốt lịch trong tương lai gần.',
          examples: [
            { target: 'More young people are learning a second foreign language this year.', vi: 'Ngày càng nhiều người trẻ đang học thêm ngoại ngữ thứ hai trong năm nay.' },
            { target: 'We are meeting the design team at 3 PM this afternoon.', vi: 'Chiều nay lúc 3 giờ chúng tôi có lịch họp với nhóm thiết kế.' }
          ],
          mistakeVi: 'Không chia V-ing với các động từ chỉ nhận thức, sở hữu, cảm xúc tĩnh (know, understand, want, need, belong, prefer).',
          drills: [
            { q: 'Please be quiet! Everyone ______ (focus) on the writing test right now.', ans: 'is focusing', explain: '"Everyone" luôn chia động từ số ít → is focusing.' },
            { q: 'I ______ (understand) your point clearly now.', ans: 'understand', explain: '"understand" là động từ trạng thái (stative verb), giữ ở hiện tại đơn.' }
          ]
        },
        {
          id: 'en_a1_there_modals',
          tierId: 'en_a1',
          title: 'Cấu trúc There is / There are & Động từ khuyết thiếu Can / Should',
          tag: 'Giao tiếp A1',
          formula: 'There is + N số ít / không đếm được  |  There are + N số nhiều  |  S + can/should + V nguyên mẫu',
          usageVi: 'Giới thiệu sự tồn tại của sự vật ở một nơi chốn ("Có...") và diễn đạt khả năng (can) hoặc lời khuyên nhẹ nhàng (should).',
          examples: [
            { target: 'There is a quiet small cafe near my apartment where I often study.', vi: 'Có một quán cà phê nhỏ yên tĩnh gần căn hộ nơi tôi hay ngồi học.' },
            { target: 'You should read the model answer aloud three times to build fluency.', vi: 'Bạn nên đọc to bản đáp án mẫu 3 lần để tạo độ trôi chảy.' }
          ],
          mistakeVi: 'Tránh dịch từng chữ tiếng Việt "Có nhiều người..." thành "Have many people..." — trong tiếng Anh bắt buộc dùng "There are many people...".',
          drills: [
            { q: '______ there any good bookstores on this street?', ans: 'Are', explain: '"bookstores" là danh từ số nhiều → đảo Are lên trước there.' },
            { q: 'He should ______ (sleep) earlier to feel more energetic.', ans: 'sleep', explain: 'Sau động từ khuyết thiếu (can/should/must) luôn là động từ nguyên mẫu không "to".' }
          ]
        },
        {
          id: 'en_a2_past_simple',
          tierId: 'en_a2',
          title: 'Thì Quá Khứ Đơn (Past Simple) — Kể lại trải nghiệm đã qua',
          tag: 'Trọng tâm A2',
          formula: '(+) S + V2/ed  |  (-) S + did not (didn\'t) + V nguyên mẫu  |  (?) Did + S + V?',
          usageVi: 'Kể lại sự việc đã xảy ra và chấm dứt hoàn toàn trong quá khứ (yesterday, last week, in 2024, two weeks ago, during my university years).',
          examples: [
            { target: 'For the first two weeks, I tossed and turned for a long time.', vi: 'Trong hai tuần đầu tiên, tôi đã nằm trằn trọc rất lâu.' },
            { target: 'I didn\'t realize how much time I wasted scrolling on my phone.', vi: 'Tôi đã không nhận ra mình lãng phí bao nhiêu thời gian chỉ để lướt điện thoại.' }
          ],
          mistakeVi: 'Khi đã có "didn\'t" hoặc "Did", động từ chính phải trả về nguyên mẫu (SAI: "I didn\'t went" → ĐÚNG: "I didn\'t go").',
          drills: [
            { q: 'During my university years, I ______ (have) a habit of staying up late.', ans: 'had', explain: 'Quá khứ bất quy tắc của "have" là "had".' },
            { q: 'We didn\'t ______ (watch) the movie last night because we were tired.', ans: 'watch', explain: 'Sau didn\'t dùng động từ nguyên mẫu "watch".' }
          ]
        },
        {
          id: 'en_a2_used_to',
          tierId: 'en_a2',
          title: 'Phân biệt Used to + V • Be used to + V-ing • Get used to + V-ing',
          tag: 'Hay nhầm A2',
          formula: 'used to + V (đã từng)  |  be used to + N/V-ing (đã quen)  |  get used to + N/V-ing (dần quen)',
          usageVi: 'Bộ ba cực kỳ thực dụng khi kể về sự thay đổi thói quen từ quá khứ đến hiện tại.',
          examples: [
            { target: 'I used to stay up until 2 or 3 AM, but gradually my body got used to waking up early.', vi: 'Tôi từng thức đến 2, 3 giờ sáng, nhưng dần dần cơ thể đã quen với việc dậy sớm.' },
            { target: 'She is used to working in a fast-paced international team.', vi: 'Cô ấy đã quen làm việc trong môi trường quốc tế nhịp độ nhanh.' }
          ],
          mistakeVi: 'Sau "be used to" và "get used to", chữ "to" là GIỚI TỪ nên bắt buộc cộng Danh từ hoặc V-ing, tuyệt đối không dùng V nguyên mẫu!',
          drills: [
            { q: 'It took me two weeks to get used to ______ (leave) my phone outside the room.', ans: 'leaving', explain: 'get used to + V-ing → leaving.' },
            { q: 'He ______ to drink three cups of milk tea a day, but he stopped.', ans: 'used', explain: 'Thói quen trong quá khứ nay đã bỏ → used to + V.' }
          ]
        },
        {
          id: 'en_a2_future_comparison',
          tierId: 'en_a2',
          title: 'Tương lai (Will vs. Be going to) & Cấu trúc So sánh',
          tag: 'Cốt lõi A2',
          formula: 'be going to + V (kế hoạch có trước)  |  adj-er / more + adj + than (so sánh hơn)',
          usageVi: 'Dùng "be going to" cho dự định đã lên kế hoạch hoặc dự đoán có căn cứ rõ rệt; dùng "will" cho quyết định tức thời lúc nói. So sánh hơn giúp đối chiếu trước và sau khi thay đổi.',
          examples: [
            { target: 'Now I wake up earlier, my mind is clearer, and I get more work done than before.', vi: 'Bây giờ tôi dậy sớm hơn, đầu óc minh mẫn hơn và làm được nhiều việc hơn trước.' },
            { target: 'I am going to start a 30-day English writing challenge next Monday.', vi: 'Tôi dự định bắt đầu thử thách viết tiếng Anh 30 ngày vào thứ Hai tới.' }
          ],
          mistakeVi: 'Tính từ ngắn 1 âm tiết thêm -er (clear → clearer, early → earlier), không dùng "more clear" hay "more early".',
          drills: [
            { q: 'Working in the morning makes me ______ (productive) than staying up late.', ans: 'more productive', explain: '"productive" là tính từ dài 3 âm tiết → more productive.' },
            { q: 'Look at those dark clouds! It ______ (rain) very soon.', ans: 'is going to rain', explain: 'Dự đoán có dấu hiệu thực tế trước mắt dùng be going to.' }
          ]
        },
        {
          id: 'en_b1_present_perfect',
          tierId: 'en_b1',
          title: 'Thì Hiện Tại Hoàn Thành (Present Perfect) vs. Quá Khứ Đơn',
          tag: 'Trọng tâm B1',
          formula: 'S + have / has + V3/ed  (since + mốc thời gian / for + khoảng thời gian)',
          usageVi: 'Nhấn mạnh hành động bắt đầu trong quá khứ kéo dài đến hiện tại, trải nghiệm sống (ever/never), hoặc kết quả còn lưu lại rõ rệt ở hiện tại.',
          examples: [
            { target: 'My skin and focus have improved significantly since I changed my sleep schedule.', vi: 'Làn da và độ tập trung của tôi đã cải thiện rõ rệt kể từ khi tôi đổi giờ giấc ngủ.' },
            { target: 'I have practiced Vietnamese-to-English writing for three months.', vi: 'Tôi đã luyện viết dịch Việt – Anh được ba tháng nay.' }
          ],
          mistakeVi: 'Khi câu có mốc thời gian quá khứ xác định (yesterday, in 2022, last month), BẮT BUỘC dùng Quá khứ đơn, không được dùng Hiện tại hoàn thành.',
          drills: [
            { q: 'She ______ (work) at this tech company since she graduated.', ans: 'has worked', explain: 'Mệnh đề sau "since" chia quá khứ đơn, mệnh đề chính chia hiện tại hoàn thành → has worked.' },
            { q: 'We ______ (complete) 20 lessons so far this month.', ans: 'have completed', explain: '"so far" (cho tới nay) là dấu hiệu kinh điển của Hiện tại hoàn thành.' }
          ]
        },
        {
          id: 'en_b1_conditionals',
          tierId: 'en_b1',
          title: 'Câu Điều Kiện Loại 1 & Loại 2 (Real & Unreal Conditionals)',
          tag: 'Phản xạ B1',
          formula: 'Loại 1: If + S + V(htđ), S + will/can + V  |  Loại 2: If + S + V2/ed (were), S + would/could + V',
          usageVi: 'Loại 1 nêu giả thiết hoàn toàn có thể xảy ra ở hiện tại/tương lai. Loại 2 giả định điều KHÔNG có thật ở hiện tại hoặc dùng "If I were you" để khuyên nhủ.',
          examples: [
            { target: 'If you keep your phone away from your bed, you will fall asleep much faster.', vi: 'Nếu bạn để điện thoại xa giường ngủ, bạn sẽ chìm vào giấc ngủ nhanh hơn nhiều.' },
            { target: 'If I had more free time on weekdays, I would learn both English and Japanese.', vi: 'Nếu ngày thường tôi có nhiều thời gian rảnh hơn, tôi sẽ học cả tiếng Anh lẫn tiếng Nhật.' }
          ],
          mistakeVi: 'Tuyệt đối không dùng "will" hoặc "would" ngay bên trong mệnh đề chứa "If"!',
          drills: [
            { q: 'If I ______ (be) in your position, I would negotiate a flexible schedule.', ans: 'were', explain: 'Câu điều kiện loại 2 dùng "were" cho mọi ngôi trong văn phong chuẩn.' },
            { q: 'Unless you ______ (review) vocabulary in context, you will forget it quickly.', ans: 'review', explain: 'Unless = If... not, mệnh đề điều kiện loại 1 chia hiện tại đơn "review".' }
          ]
        },
        {
          id: 'en_b1_relative_reported',
          tierId: 'en_b1',
          title: 'Mệnh Đề Quan Hệ & Câu Tường Thuật (Relative & Reported Speech)',
          tag: 'Viết đoạn B1',
          formula: 'N + who / which / that / where + mệnh đề  |  S + said/told + O + (that) + S + V(lùi thì)',
          usageVi: 'Giúp nối 2 câu ngắn rời rạc thành câu phức mượt mà (ăn điểm lớn trong IELTS/TOEIC/B1) và thuật lại lời nói/quan điểm của người khác.',
          examples: [
            { target: 'People who read bilingual books daily expand their vocabulary naturally.', vi: 'Những người đọc sách song ngữ hàng ngày mở rộng vốn từ một cách tự nhiên.' },
            { target: 'My mentor told me that consistency mattered more than intensity.', vi: 'Người hướng dẫn bảo tôi rằng sự đều đặn quan trọng hơn cường độ nhất thời.' }
          ],
          mistakeVi: 'Phân biệt "say" và "tell": sau "tell" bắt buộc có tân ngữ chỉ người (told me that...), còn "say" không đi trực tiếp với tân ngữ người (said that... / said to me that...).',
          drills: [
            { q: 'The app ______ helps me practice translation every morning is very intuitive.', ans: 'which', explain: 'Bổ nghĩa cho danh từ chỉ vật "The app" dùng which hoặc that.' },
            { q: 'He told ______ that he had already submitted the project report.', ans: 'me', explain: 'Sau "told" cần tân ngữ người (VD: me / us).' }
          ]
        },
        {
          id: 'en_b2_inversion',
          tierId: 'en_b2c1',
          title: 'Đảo Ngữ Nhấn Mạnh (Inversion in Formal & IELTS Writing)',
          tag: 'Học thuật B2–C1',
          formula: 'Not only + Trợ ĐT + S + V, but S + also...  |  Seldom / Rarely / Little + Trợ ĐT + S + V',
          usageVi: 'Đưa trạng từ phủ định hoặc giới hạn lên đầu câu và đảo trợ động từ lên trước chủ ngữ để tạo sức nặng hùng biện trong bài viết luận và thuyết trình.',
          examples: [
            { target: 'Not only did my concentration drop, but my overall health also deteriorated.', vi: 'Không những khả năng tập trung của tôi sụt giảm mà sức khỏe tổng thể cũng xấu đi.' },
            { target: 'Little did I realize that small daily writing drills would transform my fluency.', vi: 'Tôi chẳng ngờ rằng những bài tập viết ngắn mỗi ngày lại thay đổi độ trôi chảy của mình đến vậy.' }
          ],
          mistakeVi: 'Chỉ đảo ngữ ở mệnh đề ngay sau cụm từ phủ định (Not only did I...), mệnh đề thứ hai (but... also) vẫn giữ trật tự S + V bình thường!',
          drills: [
            { q: 'Seldom ______ (do) we encounter such a practical bilingual learning method.', ans: 'do', explain: 'Trạng từ "Seldom" đứng đầu câu → mượn trợ động từ "do" trước chủ ngữ "we".' },
            { q: 'Had I ______ (know) about active recall earlier, I would have saved years.', ans: 'known', explain: 'Đảo ngữ câu điều kiện loại 3: Had + S + V3/ed → known.' }
          ]
        },
        {
          id: 'en_b2_participle',
          tierId: 'en_b2c1',
          title: 'Rút Gọn Mệnh Đề Phân Từ (Participle Clauses — V-ing / V3-ed)',
          tag: 'Học thuật B2–C1',
          formula: 'V-ing..., S + V (chủ động)  |  V3/ed..., S + V (bị động)  |  Having + V3/ed..., S + V',
          usageVi: 'Nén câu phức dài có chung chủ ngữ thành câu súc tích, sang trọng chuẩn báo chí quốc tế và IELTS Band 7.5+.',
          examples: [
            { target: 'Having finished all urgent tasks before noon, she spent the afternoon reading.', vi: 'Sau khi hoàn thành mọi việc gấp trước buổi trưa, cô dành buổi chiều để đọc sách.' },
            { target: 'Combined with real-world photos, flashcard review becomes far more memorable.', vi: 'Khi được kết hợp cùng hình ảnh thực tế, việc ôn thẻ từ trở nên dễ nhớ hơn hẳn.' }
          ],
          mistakeVi: 'Lỗi phân từ lơ lửng (Dangling Participle): Hai vế bắt buộc phải CÙNG CHỦ NGỮ thực hiện hoặc chịu tác động!',
          drills: [
            { q: '______ (Exhaust) from staying up until 3 AM, he couldn\'t focus in the meeting.', ans: 'Exhausted', explain: 'Anh ấy "bị làm cho kiệt sức" → dùng quá khứ phân từ Exhausted.' },
            { q: '______ (Realize) the problem, I started leaving my phone outside the bedroom.', ans: 'Realizing', explain: 'Chủ ngữ "I" chủ động nhận ra → dùng hiện tại phân từ Realizing.' }
          ]
        },
        {
          id: 'en_b2_conditionals_subjunctive',
          tierId: 'en_b2c1',
          title: 'Câu Điều Kiện Hỗn Hợp & Giả Định Thức (Mixed Conditionals & Subjunctive)',
          tag: 'Tinh hoa B2–C1',
          essence10s: 'Điều kiện hỗn hợp nối một nguyên nhân KHÔNG có thật trong quá khứ với kết quả đang diễn ra ngay hiện tại (hoặc ngược lại); Giả định thức dùng V nguyên mẫu không chia sau các động từ/tính từ mang tính yêu cầu cấp thiết.',
          mnemonic5s: 'Quá khứ sai lầm → Hiện tại chịu trận: If + had V3, S + would + V (now)! Gặp insist / suggest / essential that + S + luôn giữ V nguyên mẫu (be)!',
          formula: 'If + S + had + V3, S + would + V (now)  |  It is essential / vital / insisted that + S + (should) + V nguyên mẫu',
          usageVi: 'Dùng trong văn viết học thuật IELTS 7.5+, hợp đồng pháp lý và giao tiếp quản trị cấp cao để nêu giả định trái thực tế xuyên thời gian hoặc yêu cầu bắt buộc.',
          examples: [
            { target: 'If I had taken that scholarship in 2023, I would be studying in Berlin right now.', vi: 'Nếu năm 2023 tôi nhận học bổng đó thì ngay lúc này tôi đang học tại Berlin rồi.' },
            { target: 'The board insisted that every security report be reviewed before Friday.', vi: 'Hội đồng quản trị yêu cầu mọi báo cáo bảo mật phải được rà soát trước thứ Sáu.' }
          ],
          wrongExample: 'It is essential that she submits the report on time.',
          rightExample: 'It is essential that she submit the report on time.',
          mistakeVi: 'Người Việt hay chia thêm -s theo ngôi thứ 3 số ít sau "that" (SAI: "essential that she submits") hoặc chia "was" thay vì "be" nguyên mẫu trong câu giả định bị động.',
          drills: [
            { q: 'It is vital that confidential data ______ (be) encrypted immediately.', ans: 'be', explain: 'Giả định thức bị động sau "It is vital that": dùng "be" nguyên mẫu.' },
            { q: 'If we had backed up the file yesterday, we ______ (not/lose) our work now.', ans: "wouldn't lose", explain: 'Mixed Conditional (giả thiết quá khứ → kết quả hiện tại now): wouldn\'t lose.' },
            { q: 'It is high time you ______ (take) your study deadline seriously.', ans: 'took', explain: 'Sau "It is high time + S", động từ chia ở quá khứ giả định V2/ed → took.' }
          ]
        }
      ]
    }
  ,
    zh: {
      "tiers": [
            {
                  "id": "zh_hsk1",
                  "badge": "Bậc 1 · HSK 1",
                  "title": "Mất gốc & Nhập môn (HSK 1)",
                  "summary": "Trật tự SVO + Thời gian/Nơi chốn, câu chữ 是/有, lượng từ, câu hỏi 吗/呢 & phủ định 不 vs 没"
            },
            {
                  "id": "zh_hsk23",
                  "badge": "Bậc 2 · HSK 2–3",
                  "title": "Sơ cấp Vững chắc (HSK 2–3)",
                  "summary": "Trợ từ 了/过/着, bổ ngữ kết quả/xu hướng, động từ năng nguyện, so sánh 比 & câu chữ 把"
            },
            {
                  "id": "zh_hsk4",
                  "badge": "Bậc 3 · HSK 4",
                  "title": "Trung cấp Thực chiến (HSK 4)",
                  "summary": "Câu bị động 被, nhấn mạnh 是…的, bổ ngữ khả năng & hệ thống liên từ câu phức HSK 4"
            },
            {
                  "id": "zh_hsk56",
                  "badge": "Bậc 4 · HSK 5–6",
                  "title": "Nâng cao & Thương mại (HSK 5–6)",
                  "summary": "Hư từ văn viết (从而, 尚且, 何况), cấu trúc hành chính – thương mại & cú pháp Thành ngữ 成语"
            }
      ],
      "topics": [
            {
                  "id": "zh_hsk1_svo_time_place",
                  "tierId": "zh_hsk1",
                  "title": "Trật Tự Câu SVO & Vị Trí Trạng Ngữ Thời Gian – Nơi Chốn",
                  "tag": "Cốt lõi HSK 1",
                  "formula": "Chủ ngữ (S) + Thời gian + 在 + Nơi chốn + Động từ (V) + Tân ngữ (O)",
                  "usageVi": "Trong tiếng Trung, trạng ngữ chỉ thời gian và cụm giới từ chỉ nơi chốn (在 + địa điểm) BẮT BUỘC đặt trước động từ chính, ngược hoàn toàn với tiếng Việt và tiếng Anh.",
                  "examples": [
                        {
                              "target": "我每天早上七点在家吃早饭。",
                              "vi": "Tôi ăn sáng ở nhà lúc 7 giờ mỗi buổi sáng. (S + Thời gian + 在 nhà + 吃早饭)"
                        },
                        {
                              "target": "他在北京图书馆学习汉语。",
                              "vi": "Anh ấy học tiếng Trung tại thư viện Bắc Kinh."
                        }
                  ],
                  "mistakeVi": "Người Việt rất hay dịch thuận theo tiếng Việt thành \"我学习汉语在图书馆今天\" (SAI) — phải đưa thời gian và \"在图书馆\" lên trước động từ \"学习\"!",
                  "drills": [
                        {
                              "q": "Sắp xếp đúng vị trí nơi chốn: 我 ______ 看书。(ở thư viện = 在图书馆)",
                              "ans": "在图书馆",
                              "explain": "Cụm giới từ chỉ địa điểm 在图书馆 đứng ngay trước động từ 看书."
                        },
                        {
                              "q": "Điền từ chỉ thời gian vào vị trí chuẩn: 她 ______ 去上海。(ngày mai = 明天)",
                              "ans": "明天",
                              "explain": "Trạng ngữ thời gian 明天 đặt trước động từ 去 (hoặc đầu câu)."
                        }
                  ]
            },
            {
                  "id": "zh_hsk1_shi_you_mw",
                  "tierId": "zh_hsk1",
                  "title": "Câu Chữ 是 / 有 & Hệ Thống Lượng Từ Phổ Biến (个, 本, 杯, 张, 件)",
                  "tag": "Cốt lõi HSK 1",
                  "formula": "A + 是 + B  |  Nơi chốn / S + 有 + Số từ + Lượng từ + Danh từ",
                  "usageVi": "是 dùng nối hai danh từ (là); KHÔNG dùng 是 trước tính từ (dùng 很). Giữa số từ / 这 / 那 / 几 và danh từ bắt buộc phải có Lượng từ phù hợp.",
                  "examples": [
                        {
                              "target": "桌子上有一本书和两杯热茶。",
                              "vi": "Trên bàn có một quyển sách và hai tách trà nóng."
                        },
                        {
                              "target": "这件衣服很漂亮，价格也很便宜。",
                              "vi": "Chiếc áo này rất đẹp, giá cả cũng rất rẻ."
                        }
                  ],
                  "mistakeVi": "Hai lỗi kinh điển: (1) nói \"我是很忙\" (SAI — tính từ không đi với 是, phải nói \"我很忙\"); (2) bỏ quên lượng từ như \"三书\" (SAI → \"三本书\").",
                  "drills": [
                        {
                              "q": "Điền lượng từ đúng cho sách: 我买了两 ______ 汉语词典。",
                              "ans": "本",
                              "explain": "Sách, từ điển, tạp chí dùng lượng từ 本 (běn)."
                        },
                        {
                              "q": "Phủ định của động từ 有 luôn dùng trợ từ nào: 我 ______ 有零钱。",
                              "ans": "没",
                              "explain": "有 chỉ đi với 没 (没有), tuyệt đối không dùng 不有!"
                        }
                  ]
            },
            {
                  "id": "zh_hsk1_questions_bu_mei",
                  "tierId": "zh_hsk1",
                  "title": "Câu Hỏi (吗 / 呢 / 谁 / 什么) & Phân Biệt Phủ Định 不 vs 没",
                  "tag": "Hay nhầm HSK 1",
                  "formula": "Câu trần thuật + 吗？  |  不 + V/Adj (hiện tại/tương lai/ý chí)  |  没(有) + V (đã xảy ra / 有)",
                  "usageVi": "Thêm 吗 vào cuối câu trần thuật để tạo câu hỏi Yes/No (không đảo trật tự từ). Dùng 不 cho thói quen, tương lai, tính từ; dùng 没(有) để phủ định hành động trong quá khứ.",
                  "examples": [
                        {
                              "target": "昨天我没去公司，因为身体不太舒服。",
                              "vi": "Hôm qua tôi đã không đến công ty vì trong người không khỏe lắm."
                        },
                        {
                              "target": "你周末打算去哪儿旅行呢？",
                              "vi": "Cuối tuần bạn dự định đi du lịch ở đâu thế?"
                        }
                  ],
                  "mistakeVi": "Khi câu đã có đại từ nghi vấn (什么, 谁, 哪儿, 怎么, 多少) thì TUYỆT ĐỐI KHÔNG thêm 吗 ở cuối câu (SAI: \"你叫什么名字吗？\").",
                  "drills": [
                        {
                              "q": "Chọn 不 hoặc 没: 他昨天晚上 ______ 看电影。",
                              "ans": "没",
                              "explain": "Có mốc quá khứ 昨天晚上 (tối qua) → phủ định hành động chưa xảy ra bằng 没."
                        },
                        {
                              "q": "Chọn 不 hoặc 没: 我明天 ______ 喝咖啡，我想喝茶。",
                              "ans": "不",
                              "explain": "Mốc tương lai 明天 và ý muốn chủ quan → dùng 不."
                        }
                  ]
            },
            {
                  "id": "zh_hsk2_le_guo_zhe",
                  "tierId": "zh_hsk23",
                  "title": "Bộ Ba Trợ Từ Động Thái: 了 (Hoàn thành) • 过 (Trải nghiệm) • 着 (Duy trì)",
                  "tag": "Trọng tâm HSK 2–3",
                  "formula": "V + 了 (+ Số lượng + O)  |  V + 过 + O (đã từng)  |  V + 着 (+ O) (trạng thái đang duy trì)",
                  "usageVi": "了 biểu thị hành động hoàn tất hoặc sự thay đổi trạng thái; 过 nhấn mạnh kinh nghiệm từng trải qua trong đời; 着 miêu tả trạng thái tĩnh đang tiếp diễn.",
                  "examples": [
                        {
                              "target": "我去过两次上海，那里的夜景非常美。",
                              "vi": "Tôi từng đi Thượng Hải hai lần, cảnh đêm ở đó vô cùng đẹp."
                        },
                        {
                              "target": "教室的门开着，老师在里面坐着看书。",
                              "vi": "Cửa phòng học đang mở, thầy giáo đang ngồi đọc sách bên trong."
                        }
                  ],
                  "mistakeVi": "Khi phủ định câu có 了 (quá khứ), phải thêm 没 trước động từ và BỎ 了 đi (SAI: \"我没去了\" → ĐÚNG: \"我没去\"). Riêng 过 giữ nguyên trong 没 V 过.",
                  "drills": [
                        {
                              "q": "Điền 了, 过 hoặc 着: 你以前吃 ______ 北京烤鸭吗？",
                              "ans": "过",
                              "explain": "Hỏi về trải nghiệm đã từng trong quá khứ (以前…吗) → dùng 过."
                        },
                        {
                              "q": "Điền 了, 过 hoặc 着: 墙上挂 ______ 一张世界地图。",
                              "ans": "着",
                              "explain": "Miêu tả trạng thái bức bản đồ đang treo trên tường → dùng 着."
                        }
                  ]
            },
            {
                  "id": "zh_hsk3_complements_modals",
                  "tierId": "zh_hsk23",
                  "title": "Bổ Ngữ Kết Quả, Bổ Ngữ Xu Hướng & Động Từ Năng Nguyện (会, 能, 可以)",
                  "tag": "Trọng tâm HSK 3",
                  "formula": "V + 完/懂/好/到/见  |  V + 来/去 / 上来/进去  |  会 (kỹ năng học được) vs 能/可以 (điều kiện/cho phép)",
                  "usageVi": "Tiếng Trung gắn trực tiếp kết quả hoặc hướng di chuyển ngay sau động từ. 会 chỉ kỹ năng qua học tập (biết lái xe, biết nói tiếng Trung) hoặc dự đoán tương lai.",
                  "examples": [
                        {
                              "target": "今天的录音我听懂了，作业也做完了。",
                              "vi": "Bản ghi âm hôm nay tôi nghe hiểu rồi, bài tập cũng làm xong rồi."
                        },
                        {
                              "target": "这里不能抽烟，你可以去外面的阳台。",
                              "vi": "Ở đây không được hút thuốc, bạn có thể ra ban công bên ngoài."
                        }
                  ],
                  "mistakeVi": "Với bổ ngữ xu hướng kép có tân ngữ chỉ địa điểm, địa điểm PHẢI kẹp giữa động từ xu hướng và 来/去 (ĐÚNG: \"走进教室来\", SAI: \"走进来教室\").",
                  "drills": [
                        {
                              "q": "Chọn 会 hoặc 能: 我学了半年汉语，现在 ______ 说简单的句子了。",
                              "ans": "会",
                              "explain": "Kỹ năng nắm được thông qua quá trình học tập → dùng 会."
                        },
                        {
                              "q": "Điền bổ ngữ kết quả (nghe hiểu): 老师说得比较慢，大家都听 ______ 了。",
                              "ans": "懂",
                              "explain": "听懂 (nghe hiểu) là bổ ngữ kết quả kinh điển của HSK 2–3."
                        }
                  ]
            },
            {
                  "id": "zh_hsk3_bi_ba",
                  "tierId": "zh_hsk23",
                  "title": "Câu So Sánh Chữ 比 & Câu Xử Lý Chữ 把 Cơ Bản",
                  "tag": "Cốt lõi HSK 3",
                  "formula": "A + 比 + B + Adj (+ 一点儿 / 得多)  |  S + 把 + O (xác định) + V + Thành phần khác (了/Bổ ngữ)",
                  "usageVi": "Câu chữ 比 dùng để so sánh hơn; câu chữ 把 đưa tân ngữ xác định lên trước động từ để nhấn mạnh hành động tác động làm thay đổi vị trí/trạng thái của tân ngữ đó.",
                  "examples": [
                        {
                              "target": "坐高铁比坐飞机更准时，也方便得多。",
                              "vi": "Đi tàu cao tốc đúng giờ hơn đi máy bay, mà còn tiện hơn nhiều."
                        },
                        {
                              "target": "请把护照和登机牌放在桌子上。",
                              "vi": "Xin hãy đặt hộ chiếu và thẻ lên máy bay lên trên bàn."
                        }
                  ],
                  "mistakeVi": "Hai bẫy lớn: (1) Trong câu chữ 比 TUYỆT ĐỐI KHÔNG dùng 很/非常 trước tính từ (SAI: \"今天比昨天很热\" → ĐÚNG: \"今天比昨天热得多\"); (2) Trong câu chữ 把 động từ không bao giờ đứng trơ trọi cuối câu!",
                  "drills": [
                        {
                              "q": "Điền giới từ xử lý đồ vật: 请你 ______ 空调关一下，房间有点儿冷。",
                              "ans": "把",
                              "explain": "Tác động lên tân ngữ xác định 空调 kèm bổ ngữ 一下 → dùng 把."
                        },
                        {
                              "q": "Sửa từ thừa: 妹妹比姐姐 ______ 高一点儿。(Không điền 很, điền 更 nếu nhấn mạnh)",
                              "ans": "更",
                              "explain": "Trước tính từ trong câu 比 có thể dùng 更/还, tuyệt đối không dùng 很."
                        }
                  ]
            },
            {
                  "id": "zh_hsk4_bei_shide",
                  "tierId": "zh_hsk4",
                  "title": "Câu Bị Động Chữ 被 & Cấu Trúc Nhấn Mạnh 是…的",
                  "tag": "Trọng tâm HSK 4",
                  "formula": "O (chịu tác động) + 被 (+ Tác nhân) + V + Bổ ngữ/了  |  S + 是 + [Thời gian/Cách thức/Nơi chốn] + V + 的",
                  "usageVi": "Câu chữ 被 nhấn mạnh đối tượng chịu tác động. Cấu trúc 是…的 dùng khi sự việc ĐÃ xảy ra rồi và người nói muốn nhấn mạnh vào thời gian, địa điểm hoặc phương thức thực hiện.",
                  "examples": [
                        {
                              "target": "我的自行车被弟弟骑去学校了。",
                              "vi": "Xe đạp của tôi bị em trai đạp tới trường mất rồi."
                        },
                        {
                              "target": "我们是在去年的学术会议上认识的。",
                              "vi": "Chúng tôi quen nhau là tại hội nghị học thuật năm ngoái."
                        }
                  ],
                  "mistakeVi": "Trạng từ phủ định (没/不) và động từ năng nguyện phải đặt TRƯỚC chữ 被, không đặt ngay trước động từ chính (ĐÚNG: \"没被发现\", SAI: \"被没发现\").",
                  "drills": [
                        {
                              "q": "Điền trợ từ kết câu nhấn mạnh thời gian đã qua: 你是什么时候来中国 ______？",
                              "ans": "的",
                              "explain": "Cấu trúc 是…的 nhấn mạnh thời điểm của hành động đã xảy ra."
                        },
                        {
                              "q": "Điền giới từ bị động: 桌上的蛋糕 ______ 谁吃完了？",
                              "ans": "被",
                              "explain": "Chiếc bánh bị ai đó ăn hết → dùng 被."
                        }
                  ]
            },
            {
                  "id": "zh_hsk4_potential_degree",
                  "tierId": "zh_hsk4",
                  "title": "Bổ Ngữ Khả Năng (V + 得/不 + KQ) & Bổ Ngữ Trạng Thái / Mức Độ (V + 得 + Adj)",
                  "tag": "Phân hóa HSK 4",
                  "formula": "V + 得 + Bổ ngữ (có thể đạt được)  |  V + 不 + Bổ ngữ (không thể)  |  V + 得 + 很 + Adj",
                  "usageVi": "Bổ ngữ khả năng cho biết điều kiện khách quan/năng lực có cho phép đạt kết quả hay không (听得懂/听不懂, 来得及/来不及). Bổ ngữ trạng thái đánh giá hành động diễn ra như thế nào.",
                  "examples": [
                        {
                              "target": "现在出发还来得及，不用那么着急。",
                              "vi": "Bây giờ xuất phát vẫn còn kịp, không cần vội vàng thế đâu."
                        },
                        {
                              "target": "她的汉语说得既流利又自然。",
                              "vi": "Tiếng Trung của cô ấy nói vừa lưu loát vừa tự nhiên."
                        }
                  ],
                  "mistakeVi": "Khi động từ có tân ngữ đi kèm bổ ngữ trạng thái 得, phải lặp lại động từ hoặc đưa tân ngữ lên trước (ĐÚNG: \"他汉字写得很好\", SAI: \"他写汉字得很好\").",
                  "drills": [
                        {
                              "q": "Điền 得 hoặc 不 (nhiều quá ăn không hết): 菜太多了，我们两个人肯定吃 ______ 完。",
                              "ans": "不",
                              "explain": "Bổ ngữ khả năng phủ định: 吃不完 (ăn không hết)."
                        },
                        {
                              "q": "Điền trợ từ nối bổ ngữ trạng thái: 你今天起 ______ 真早！",
                              "ans": "得",
                              "explain": "Động từ 起 + 得 + trạng thái 真早."
                        }
                  ]
            },
            {
                  "id": "zh_hsk4_conjunctions",
                  "tierId": "zh_hsk4",
                  "title": "Hệ Thống Liên Từ Câu Phức HSK 4 (尽管…还是, 既然…就, 无论…都, 只要…就)",
                  "tag": "Ăn điểm HSK 4",
                  "formula": "尽管 A，还是 B  |  既然 A，就 B  |  无论 A，都 B  |  只要 A（đủ），就 B  vs  只有 A（cần），才 B",
                  "usageVi": "Xương sống của phần Đọc điền từ và Sắp xếp câu HSK 4: nắm chắc cặp hô ứng cố định ở hai vế để bắt mạch logic tức thời.",
                  "examples": [
                        {
                              "target": "无论遇到多大的困难，我们都要坚持到底。",
                              "vi": "Bất luận gặp khó khăn lớn đến đâu, chúng ta đều phải kiên trì tới cùng."
                        },
                        {
                              "target": "只有每天反复练习，才能真正掌握这门语言。",
                              "vi": "Chỉ có luyện tập lặp đi lặp lại mỗi ngày mới có thể thực sự làm chủ ngôn ngữ này."
                        }
                  ],
                  "mistakeVi": "Tuyệt đối không ghép nhầm cặp \"只要…才…\" hoặc \"只有…就…\" — hãy nhớ khẩu quyết: 只要 đi với 就 (điều kiện đủ), 只有 đi với 才 (điều kiện duy nhất)!",
                  "drills": [
                        {
                              "q": "Điền từ hô ứng với 只有: 只有多听多说，发音 ______ 能越来越标准。",
                              "ans": "才",
                              "explain": "只有…才… (chỉ khi... thì mới...)."
                        },
                        {
                              "q": "Điền từ hô ứng với 无论: 无论天气好坏，他每天 ______ 去公园跑步。",
                              "ans": "都",
                              "explain": "无论…都… (bất luận... đều...)."
                        }
                  ]
            },
            {
                  "id": "zh_hsk5_literary_particles",
                  "tierId": "zh_hsk56",
                  "title": "Hư Từ Văn Viết Học Thuật (从而, 以至, 尚且, 何况, 未免, 不妨)",
                  "tag": "Học thuật HSK 5–6",
                  "formula": "Biện pháp A，从而 + Kết quả tích cực B  |  A (mức cao) 尚且…，何况 B (mức thấp/rõ hơn)",
                  "usageVi": "Dùng trong báo chí, bài luận và đề đọc HSK 5–6 để tạo lập luận chặt chẽ, trang trọng và giàu sắc thái.",
                  "examples": [
                        {
                              "target": "公司引进了自动化系统，从而大幅提高了生产效率。",
                              "vi": "Công ty đã đưa vào hệ thống tự động hóa, từ đó nâng cao mạnh mẽ hiệu suất sản xuất."
                        },
                        {
                              "target": "如果你拿不定主意，不妨先听听前辈们的建议。",
                              "vi": "Nếu bạn chưa quyết định được, chi bằng hãy lắng nghe lời khuyên của các bậc tiền bối trước."
                        }
                  ],
                  "mistakeVi": "Phân biệt 从而 (dẫn tới mục tiêu/kết quả tích cực chủ đích) với 以至/以至于 (dẫn đến hệ quả mức độ lớn, thường ngoài dự tính hoặc tiêu cực).",
                  "drills": [
                        {
                              "q": "Điền liên từ (huống hồ): 专业人士尚且觉得棘手，______ 是刚入行的新人呢？",
                              "ans": "何况",
                              "explain": "Cặp 尚且…，何况… (ngay cả A còn..., huống hồ là B)."
                        },
                        {
                              "q": "Điền phó từ gợi ý lịch sự (chi bằng/cứ thử): 时间还早，我们 ______ 走路过去吧。",
                              "ans": "不妨",
                              "explain": "不妨 (bù fáng) dùng để đưa ra gợi ý nhẹ nhàng, lịch thiệp."
                        }
                  ]
            },
            {
                  "id": "zh_hsk5_business_formal",
                  "tierId": "zh_hsk56",
                  "title": "Cấu Trúc Thương Mại & Hành Chính Trang Trọng (鉴于, 针对, 致力于, 旨在)",
                  "tag": "Thương mại HSK 5–6",
                  "formula": "鉴于 + Tình hình，(S) 决定…  |  针对 + Vấn đề，采取措施  |  该项目旨在 + Mục tiêu",
                  "usageVi": "Bộ cấu trúc chuẩn mực khi viết email đối tác, biên bản hợp tác kinh doanh, báo cáo thị trường và thông cáo chính thức.",
                  "examples": [
                        {
                              "target": "针对客户反馈的问题，技术团队已经制定了详细的解决方案。",
                              "vi": "Nhắm vào vấn đề khách hàng phản hồi, đội kỹ thuật đã xây dựng phương án giải quyết chi tiết."
                        },
                        {
                              "target": "本次合作旨在充分发挥双方优势，实现互利共赢。",
                              "vi": "Lần hợp tác này nhằm mục đích phát huy tối đa thế mạnh đôi bên, hiện thực hóa cùng có lợi."
                        }
                  ],
                  "mistakeVi": "旨在 (nhằm mục đích) mang văn phong trang trọng, theo sau luôn là cụm động từ đôi âm tiết trở lên, không dùng trong khẩu ngữ tán gẫu hàng ngày.",
                  "drills": [
                        {
                              "q": "Điền giới từ mở đầu (nhắm vào vấn đề cụ thể): ______ 目前的市场变化，我们需要调整策略。",
                              "ans": "针对",
                              "explain": "针对 + đối tượng/vấn đề cụ thể để đưa ra giải pháp tương ứng."
                        },
                        {
                              "q": "Điền động từ văn viết (nhằm mục đích): 这项计划 ______ 培养具备国际视野的人才。",
                              "ans": "旨在",
                              "explain": "旨在 = 目的在于 (nhằm mục đích)."
                        }
                  ]
            },
            {
                  "id": "zh_hsk6_chengyu_syntax",
                  "tierId": "zh_hsk56",
                  "title": "Cú Pháp Thành Ngữ Bốn Chữ (成语) & Cấu Trúc Đối Ngẫu HSK 6",
                  "tag": "Tinh hoa HSK 6",
                  "formula": "Thành ngữ làm Vị ngữ / Định ngữ / Trạng ngữ  |  不可同日而语 • 潜移默化 • 不可或缺",
                  "usageVi": "Thành ngữ bốn chữ (成语) cô đọng cả một mệnh đề thành 4 âm tiết cân xứng; hiểu rõ chức năng ngữ pháp của từng 成语 giúp tránh lỗi dùng thừa từ hoặc sai tân ngữ.",
                  "examples": [
                        {
                              "target": "家庭环境对孩子性格的形成有着潜移默化的影响。",
                              "vi": "Môi trường gia đình có tác động mưa dầm thấm lâu đối với sự hình thành tính cách của trẻ."
                        },
                        {
                              "target": "良好的沟通能力是现代职场中不可或缺的核心素养。",
                              "vi": "Năng lực giao tiếp tốt là tố chất cốt lõi không thể thiếu nơi công sở hiện đại."
                        }
                  ],
                  "mistakeVi": "Nhiều 成语 bản thân đã mang nghĩa nội động hoặc bị động, không được tự ý thêm tân ngữ phía sau (VD: \"显而易见\" không đi kèm tân ngữ trực tiếp).",
                  "drills": [
                        {
                              "q": "Hoàn thành thành ngữ (học một hiểu mười): 掌握规律之后，就能举一 ______ 三。",
                              "ans": "反",
                              "explain": "举一反三 (jǔ yī fǎn sān): nêu một góc suy ra ba góc."
                        },
                        {
                              "q": "Hoàn thành thành ngữ (không thể thiếu): 信任是合作中不可 ______ 缺的基础。",
                              "ans": "或",
                              "explain": "不可或缺 (bù kě huò quē): không thể thiếu dù chỉ một chút."
                        }
                  ]
            }
      ]
},
    ko: {
      "tiers": [
            {
                  "id": "ko_t1",
                  "badge": "Bậc 1 · TOPIK 1",
                  "title": "Mất gốc & Nhập môn (TOPIK I · Cấp 1)",
                  "summary": "Trật tự SOV, đuôi câu -ㅂ/습니다 & -아/어요, tiểu từ cốt lõi, phủ định 안/못 & chia thì cơ bản"
            },
            {
                  "id": "ko_t2",
                  "badge": "Bậc 2 · TOPIK 2",
                  "title": "Sơ cấp Vững chắc (TOPIK I · Cấp 2)",
                  "summary": "7 nhóm bất quy tắc, định ngữ -(으)ㄴ/는/(으)ㄹ & liên kết nguyên nhân – điều kiện"
            },
            {
                  "id": "ko_t34",
                  "badge": "Bậc 3 · TOPIK 3–4",
                  "title": "Trung cấp Thực chiến (TOPIK II · Cấp 3–4)",
                  "summary": "Câu gián tiếp, thể bị động – sai khiến & cấu trúc sắc thái nguyên nhân/đối lập"
            },
            {
                  "id": "ko_t56",
                  "badge": "Bậc 4 · TOPIK 5–6",
                  "title": "Nâng cao & Học thuật (TOPIK II · Cấp 5–6)",
                  "summary": "Hệ thống Kính ngữ doanh nghiệp, văn viết nghị luận câu 53–54 & cấu trúc học thuật Cấp 6"
            }
      ],
      "topics": [
            {
                  "id": "ko_t1_sov_endings",
                  "tierId": "ko_t1",
                  "title": "Trật Tự Câu SOV & Đuôi Câu Lịch Sự -ㅂ/습니다 vs -아/어요",
                  "tag": "Cốt lõi TOPIK 1",
                  "formula": "Chủ ngữ + (Thời gian) + (Địa điểm) + Tân ngữ + Động từ/Tính từ (-ㅂ/습니다 | -아/어요)",
                  "usageVi": "Động từ hoặc tính từ trong tiếng Hàn LUÔN ĐỨNG Ở CUỐI CÂU. Đuôi -ㅂ/습니다 dùng trong bối cảnh trang trọng (họp, phát biểu); đuôi -아/어요 thân thiện, lịch sự trong giao tiếp hàng ngày.",
                  "examples": [
                        {
                              "target": "저는 매일 아침 커피를 마셔요.",
                              "vi": "Tôi uống cà phê vào mỗi buổi sáng."
                        },
                        {
                              "target": "한국어 공부가 정말 재미있습니다.",
                              "vi": "Việc học tiếng Hàn thực sự rất thú vị."
                        }
                  ],
                  "mistakeVi": "Quy tắc chia -아/어요: thân từ có nguyên âm cuối là ㅏ hoặc ㅗ thì cộng -아요 (가다 → 가요, 보다 → 봐요); nguyên âm khác cộng -어요 (먹다 → 먹어요); 하다 biến thành 해요.",
                  "drills": [
                        {
                              "q": "Chia động từ 먹다 (ăn) sang đuôi lịch sự thân mật -아/어요: 밥을 ______.",
                              "ans": "먹어요",
                              "explain": "먹 có nguyên âm ㅓ (khác ㅏ/ㅗ) và có Batchim → 먹어요."
                        },
                        {
                              "q": "Chia động từ 공부하다 sang đuôi trang trọng -ㅂ/습니다: 한국어를 ______.",
                              "ans": "공부합니다",
                              "explain": "공부하 không có Batchim → gắn -ㅂ니다 thành 공부합니다."
                        }
                  ]
            },
            {
                  "id": "ko_t1_particles",
                  "tierId": "ko_t1",
                  "title": "Hệ Thống Tiểu Từ Cốt Lõi: 은/는 • 이/가 • 을/를 • 에 vs 에서",
                  "tag": "Cốt lõi TOPIK 1",
                  "formula": "N + 은/는 (Chủ đề/Đối chiếu)  |  N + 이/가 (Chủ ngữ)  |  N + 을/를 (Tân ngữ)  |  에 (tĩnh/đích) vs 에서 (nơi diễn ra hành động)",
                  "usageVi": "Tiểu từ gắn liền ngay sau danh từ để chỉ định vai trò ngữ pháp. Có Batchim dùng 은 / 이 / 을; không có Batchim dùng 는 / 가 / 를.",
                  "examples": [
                        {
                              "target": "동생은 도서관에서 한국어 책을 읽어요.",
                              "vi": "Em tôi đọc sách tiếng Hàn ở thư viện. (동생은 = chủ đề, 도서관에서 = nơi hành động, 책을 = tân ngữ)"
                        },
                        {
                              "target": "주말에 친구와 같이 영화관에 가요.",
                              "vi": "Cuối tuần tôi đi tới rạp chiếu phim cùng với bạn."
                        }
                  ],
                  "mistakeVi": "Rất dễ nhầm 에 và 에서: với động từ chỉ sự tồn tại/di chuyển tới đích (있다, 없다, 가다, 오다) dùng 에; với động từ hành động (공부하다, 일하다, 먹다) phải dùng 에서!",
                  "drills": [
                        {
                              "q": "Chọn 에 hoặc 에서: 저는 조용한 카페 ______ 일해요.",
                              "ans": "에서",
                              "explain": "일해요 (làm việc) là động từ hành động diễn ra tại địa điểm → dùng 에서."
                        },
                        {
                              "q": "Chọn 을 hoặc 를: 매일 아침 뉴스 ______ 들어요.",
                              "ans": "를",
                              "explain": "뉴스 kết thúc không có Batchim → dùng tiểu từ tân ngữ 를."
                        }
                  ]
            },
            {
                  "id": "ko_t1_tenses_negation",
                  "tierId": "ko_t1",
                  "title": "Quá Khứ (-았/었어요), Tương Lai (-(으)ㄹ 거예요), Mong Muốn (-고 싶다) & Phủ Định 안 / 못",
                  "tag": "Giao tiếp TOPIK 1",
                  "formula": "V/A + 았/었어요  |  V + (으)ㄹ 거예요  |  V + 고 싶어요  |  안 + V (không làm) vs 못 + V (không thể làm)",
                  "usageVi": "Diễn đạt trọn vẹn các mốc thời gian, dự định cá nhân và phân biệt rõ phủ định do ý muốn chủ quan (안) hay do năng lực/hoàn cảnh khách quan không cho phép (못).",
                  "examples": [
                        {
                              "target": "어제는 바빠서 운동을 못 했어요.",
                              "vi": "Hôm qua vì bận nên tôi đã không thể tập thể dục. (Với N+하다 đặt 못 ngay trước 하다!)"
                        },
                        {
                              "target": "내년 봄에 서울로 여행을 가고 싶어요.",
                              "vi": "Mùa xuân năm sau tôi muốn đi du lịch tới Seoul."
                        }
                  ],
                  "mistakeVi": "Với động từ ghép Danh từ + 하다 (공부하다, 운동하다), phải tách danh từ ra và đặt 안/못 ngay trước 하다: \"운동을 못 해요\" (KHÔNG nói \"못 운동해요\").",
                  "drills": [
                        {
                              "q": "Chọn 안 hoặc 못 (bị đau họng nên không thể hát): 목이 아파서 노래를 ______ 불러요.",
                              "ans": "못",
                              "explain": "Lý do khách quan ngoài ý muốn (đau họng) → dùng 못."
                        },
                        {
                              "q": "Chia quá khứ lịch sự của 만나다 (gặp): 어제 친구를 ______.",
                              "ans": "만났어요",
                              "explain": "만나 + 았어요 rút gọn nguyên âm trùng ㅏ thành 만났어요."
                        }
                  ]
            },
            {
                  "id": "ko_t2_irregulars",
                  "tierId": "ko_t2",
                  "title": "7 Nhóm Động Từ & Tính Từ Bất Quy Tắc Trọng Tâm (ㅂ, ㄷ, ㄹ, ㅡ, 르)",
                  "tag": "Trọng tâm TOPIK 2",
                  "formula": "ㅂ → 우 (춥다 → 추워요)  |  ㄷ → ㄹ (듣다 → 들어요)  |  ㅡ lược bỏ (쓰다 → 써요)  |  르 → ㄹㄹ (빠르다 → 빨라요)",
                  "usageVi": "Khi thân từ bất quy tắc gặp đuôi câu bắt đầu bằng nguyên âm, phụ âm cuối Batchim biến đổi để phát âm mượt mà hơn.",
                  "examples": [
                        {
                              "target": "한국어 발음이 처음에는 어려웠지만 지금은 쉬워요.",
                              "vi": "Phát âm tiếng Hàn lúc đầu khó nhưng bây giờ thì dễ rồi. (어렵다 → 어려웠지만, 쉽다 → 쉬워요)"
                        },
                        {
                              "target": "길을 잘 몰라서 지나가는 분께 물어봤어요.",
                              "vi": "Vì không rõ đường nên tôi đã hỏi một người đi ngang qua. (모르다 → 몰라서)"
                        }
                  ],
                  "mistakeVi": "Không phải từ nào có Batchim ㅂ/ㄷ cũng bất quy tắc! Các từ như 입다 (mặc → 입어요), 닫다 (đóng → 닫아요), 믿다 (tin → 믿어요) chia theo quy tắc thông thường.",
                  "drills": [
                        {
                              "q": "Chia bất quy tắc ㄷ của 듣다 (nghe) sang -아/어요: 음악을 자주 ______.",
                              "ans": "들어요",
                              "explain": "듣다 bất quy tắc ㄷ: gặp nguyên âm ㄷ biến thành ㄹ → 들어요."
                        },
                        {
                              "q": "Chia bất quy tắc ㅂ của 덥다 (nóng) sang -아/어요: 오늘 날씨가 많이 ______.",
                              "ans": "더워요",
                              "explain": "덥다 bỏ ㅂ cộng 워요 → 더워요."
                        }
                  ]
            },
            {
                  "id": "ko_t2_modifiers",
                  "tierId": "ko_t2",
                  "title": "Định Ngữ Bổ Nghĩa Danh Từ: -(으)ㄴ • -는 • -(으)ㄹ",
                  "tag": "Xương sống TOPIK 2",
                  "formula": "Tính từ + (으)ㄴ N  |  Động từ: V-(으)ㄴ N (Quá khứ)  •  V-는 N (Hiện tại)  •  V-(으)ㄹ N (Tương lai)",
                  "usageVi": "Trong tiếng Hàn không có đại từ quan hệ who/which đứng sau danh từ — toàn bộ mệnh đề bổ nghĩa phải đặt TRƯỚC danh từ và kết thúc bằng đuôi định ngữ tương ứng với thì.",
                  "examples": [
                        {
                              "target": "어제 읽은 책이 정말 감동적이었어요.",
                              "vi": "Cuốn sách mà tôi đọc hôm qua thực sự rất cảm động."
                        },
                        {
                              "target": "내일 만날 친구는 한국 회사에서 일해요.",
                              "vi": "Người bạn mà tôi sẽ gặp ngày mai làm việc tại một công ty Hàn Quốc."
                        }
                  ],
                  "mistakeVi": "Cực kỳ chú ý phân biệt Động từ và Tính từ ở hiện tại: Động từ dùng -는 (먹는 음식), còn Tính từ dùng -(으)ㄴ (맛있는 음식, 예쁜 꽃 — tuyệt đối không dùng 예쁘는, trừ 있다/없다 đi với -는)!",
                  "drills": [
                        {
                              "q": "Chia định ngữ hiện tại cho tính từ 친절하다 (thân thiện): ______ 직원 (nhân viên thân thiện)",
                              "ans": "친절한",
                              "explain": "Tính từ hiện tại không có Batchim gắn -ㄴ → 친절한."
                        },
                        {
                              "q": "Chia định ngữ hiện tại cho động từ 살다 (sống - bất quy tắc ㄹ): 지금 ______ 곳 (nơi đang sống)",
                              "ans": "사는",
                              "explain": "살다 gặp ㄴ/는 thì lược bỏ Batchim ㄹ → 사는."
                        }
                  ]
            },
            {
                  "id": "ko_t2_cause_condition",
                  "tierId": "ko_t2",
                  "title": "Liên Kết Nguyên Nhân (-아서/어서 vs -(으)니까 vs -기 때문에) & Điều Kiện -(으)면",
                  "tag": "Phân hóa TOPIK 2",
                  "formula": "V/A-아서/어서 (không chia quá khứ trước nó, không mệnh lệnh sau nó)  vs  V/A-(으)니까 (đi được với -자 / -(으)세요)",
                  "usageVi": "Ba cấu trúc chỉ lý do phổ biến nhất tiếng Hàn, mỗi cấu trúc có ràng buộc ngữ pháp riêng rất hay bị hỏi trong đề thi.",
                  "examples": [
                        {
                              "target": "비가 많이 오니까 지하철을 타고 갑시다.",
                              "vi": "Vì trời mưa to nên chúng ta hãy đi tàu điện ngầm nhé."
                        },
                        {
                              "target": "매일 조금씩 연습하면 자연스럽게 말할 수 있어요.",
                              "vi": "Nếu luyện tập từng chút một mỗi ngày thì có thể nói một cách tự nhiên."
                        }
                  ],
                  "mistakeVi": "Trước -아서/어서 TUYỆT ĐỐI KHÔNG chia thì quá khứ -았/었- (SAI: \"바빴어서\" → ĐÚNG: \"바빠서\"), và vế sau -아서/어서 không được dùng câu mệnh lệnh -(으)세요 hay rủ rê -읍시다!",
                  "drills": [
                        {
                              "q": "Vế sau là câu rủ rê 출발합시다 (hãy xuất phát thôi), chọn 늦어서 hay 늦었으니까: 시간이 ______ 빨리 출발합시다.",
                              "ans": "늦었으니까",
                              "explain": "Vế sau là câu rủ rê -읍시다 nên bắt buộc dùng -(으)니까 (và -(으)니까 đi được với quá khứ -었-)."
                        },
                        {
                              "q": "Điền đuôi điều kiện (nếu có thời gian): 시간이 있으______ 같이 차 한잔해요.",
                              "ans": "면",
                              "explain": "있다 có Batchim → 있으면 (nếu có)."
                        }
                  ]
            },
            {
                  "id": "ko_t3_indirect_speech",
                  "tierId": "ko_t34",
                  "title": "Câu Tường Thuật Gián Tiếp (-다고 / -냐고 / -자고 / -라고 하다 & Rút Gọn)",
                  "tag": "Trọng tâm TOPIK 3–4",
                  "formula": "Trần thuật: -ㄴ/는다고 (-대요) | Hỏi: -냐고 (-냬요) | Rủ: -자고 (-재요) | Mệnh lệnh: -(으)라고 (-래요)",
                  "usageVi": "Dùng để truyền đạt lại lời nói, thông tin nghe từ bản tin, đồng nghiệp hoặc bạn bè. Trong hội thoại, người Hàn dùng dạng rút gọn (-대요, -냬요, -재요, -래요) cực kỳ thường xuyên.",
                  "examples": [
                        {
                              "target": "일기예보에서 내일은 날씨가 맑겠다고 했어요.",
                              "vi": "Dự báo thời tiết nói rằng ngày mai trời sẽ quang đãng."
                        },
                        {
                              "target": "선생님께서 시험 전에 꼭 복습하라고 하셨어요.",
                              "vi": "Thầy giáo đã dặn là nhất định phải ôn tập trước kỳ thi."
                        }
                  ],
                  "mistakeVi": "Với câu trần thuật hiện tại: Động từ thêm -는다고/-ㄴ다고, Tính từ giữ nguyên gốc + -다고 (ĐÚNG: \"바쁘다고 해요\", SAI: \"바쁜다고 해요\"), còn Danh từ dùng -(이)라고 해요!",
                  "drills": [
                        {
                              "q": "Tường thuật tính từ 재미있다 (nói rằng thú vị): 친구가 이 영화가 정말 ______ 했어요.",
                              "ans": "재미있다고",
                              "explain": "재미있다 kết thúc bằng 있다 dùng -다고 하다 → 재미있다고."
                        },
                        {
                              "q": "Tường thuật câu rủ rê (rủ cùng ăn trưa): 동료가 같이 점심을 먹______ 했어요.",
                              "ans": "자고",
                              "explain": "Câu đề nghị/rủ rê gián tiếp dùng V + 자고 하다."
                        }
                  ]
            },
            {
                  "id": "ko_t3_passive_causative",
                  "tierId": "ko_t34",
                  "title": "Thể Bị Động (-이/히/리/기-, -아/어지다, -되다) & Sai Khiến (-게 하다, -시키다)",
                  "tag": "Phân hóa TOPIK 3–4",
                  "formula": "Bị động tiếp vĩ ngữ: 보다→보이다, 닫다→닫히다, 열다→열리다  |  Bị động chung: V-아/어지다, N-되다",
                  "usageVi": "Nắm chắc cặp tự động từ / bị động từ và sai khiến để hiểu chính xác chủ thể gây ra hành động trong bài đọc tin tức và báo cáo công việc.",
                  "examples": [
                        {
                              "target": "창밖으로 아름다운 바다 풍경이 잘 보여요.",
                              "vi": "Qua khung cửa sổ có thể nhìn thấy rõ khung cảnh biển tuyệt đẹp. (보이다 = được nhìn thấy)"
                        },
                        {
                              "target": "오랜 대화 끝에 마침내 문제가 해결되었습니다.",
                              "vi": "Sau cuộc trò chuyện dài, cuối cùng vấn đề đã được giải quyết."
                        }
                  ],
                  "mistakeVi": "Tránh ghép trùng bị động kép (SAI: \"열려지다\" hoặc \"보여지다\" lạm dụng) khi động từ đã có dạng bị động tự thân là 열리다, 보이다.",
                  "drills": [
                        {
                              "q": "Điền dạng bị động lịch sự của 열다 (cửa mở ra): 문이 자동으로 ______.",
                              "ans": "열려요",
                              "explain": "Bị động của 열다 là 열리다 → chia -어요 thành 열려요."
                        },
                        {
                              "q": "Đổi danh từ+하다 (해결하다) sang bị động trang trọng quá khứ: 문제가 ______.",
                              "ans": "해결되었어요",
                              "explain": "N-하다 chuyển sang bị động bằng N-되다 → 해결되었어요."
                        }
                  ]
            },
            {
                  "id": "ko_t4_nuance_connectors",
                  "tierId": "ko_t34",
                  "title": "Liên Từ Sắc Thái & Đối Lập (-(으)ㄴ 덕분에, -는 바람에, -느라고, -는 반면에)",
                  "tag": "Ăn điểm TOPIK 4",
                  "formula": "-(으)ㄴ 덕분에 (kết quả tốt)  |  -는 바람에 (sự cố bất ngờ/xấu)  |  -느라고 (mải làm A nên lỡ B, cùng chủ ngữ)",
                  "usageVi": "Nhóm cấu trúc phân loại điểm cao trong phần Ngữ pháp và Viết câu 51–52 của TOPIK II.",
                  "examples": [
                        {
                              "target": "선배가 친절하게 도와준 덕분에 프로젝트가 잘 끝났어요.",
                              "vi": "Nhờ tiền bối tận tình giúp đỡ nên dự án đã kết thúc tốt đẹp."
                        },
                        {
                              "target": "갑자기 소나기가 내리는 바람에 옷이 다 젖었어요.",
                              "vi": "Tại đột nhiên có cơn mưa rào đổ xuống nên quần áo bị ướt hết."
                        }
                  ],
                  "mistakeVi": "Cấu trúc -느라고 đòi hỏi hai vế CÙNG CHỦ NGỮ, vế trước là hành động có chủ đích và vế sau luôn mang kết quả tiêu cực/bỏ lỡ (không dùng quá khứ trước -느라고).",
                  "drills": [
                        {
                              "q": "Điền 덕분에 hoặc 바람에 (nhờ học đều đặn nên đỗ kỳ thi): 꾸준히 공부한 ______ 시험에 합격했어요.",
                              "ans": "덕분에",
                              "explain": "Kết quả tích cực đáng biết ơn (합격했어요) → dùng 덕분에."
                        },
                        {
                              "q": "Điền đuôi chỉ vì mải ôn thi nên không nghe điện thoại: 시험 준비를 하______ 전화를 못 받았어요.",
                              "ans": "느라고",
                              "explain": "Cùng chủ ngữ + mải làm việc A nên không thể làm B → 하느라고."
                        }
                  ]
            },
            {
                  "id": "ko_t5_honorifics",
                  "tierId": "ko_t56",
                  "title": "Hệ Thống Kính Ngữ Công Sở Toàn Diện (주체 • 객체 • 상대 높임법)",
                  "tag": "Công sở & TOPIK 5",
                  "formula": "Chủ thể: -(으)시-, 계시다, 잡수시다, 말씀하시다  |  Khách thể (khiêm nhường): 드리다, 뵙다, 여쭙다, 모시다",
                  "usageVi": "Bắt buộc khi giao tiếp và viết email trong doanh nghiệp Hàn Quốc: tôn kính hành động của cấp trên/khách hàng và hạ khiêm nhường hành động của bản thân hướng tới bề trên.",
                  "examples": [
                        {
                              "target": "부장님, 궁금한 점이 있어서 한 가지 여쭈어보려고 합니다.",
                              "vi": "Thưa Trưởng phòng, vì có điểm thắc mắc nên em xin phép được hỏi một điều ạ."
                        },
                        {
                              "target": "보내 주신 기획안을 잘 검토해 보시고 말씀해 주시기 바랍니다.",
                              "vi": "Mong anh/chị xem xét kỹ bản kế hoạch đã gửi và cho biết ý kiến ạ."
                        }
                  ],
                  "mistakeVi": "Không dùng -(으)시- cho đồ vật trong văn giao tiếp chuẩn (tránh lỗi 사물 존대 kiểu \"커피가 나오셨습니다\" → chuẩn là \"주문하신 커피 나왔습니다\").",
                  "drills": [
                        {
                              "q": "Dạng khiêm nhường của 묻다 (hỏi bề trên): 선생님께 질문을 ______.",
                              "ans": "여쭈었어요",
                              "explain": "Khi hỏi người bề trên dùng 여쭙다 (bất quy tắc ㅂ → 여쭈었어요 / 여쭤봤어요)."
                        },
                        {
                              "q": "Tiểu từ chủ ngữ kính ngữ thay cho 이/가 sau 직함/어르신: 사장님______ 회의실에 계십니다.",
                              "ans": "께서",
                              "explain": "Tiểu từ chủ ngữ kính ngữ của 이/가 là 께서."
                        }
                  ]
            },
            {
                  "id": "ko_t5_essay_writing",
                  "tierId": "ko_t56",
                  "title": "Cấu Trúc Văn Viết Nghị Luận TOPIK 53–54 (-ㄴ/는다, -(으)ㅁ으로써, -기 마련이다)",
                  "tag": "Viết luận TOPIK 5–6",
                  "formula": "Đuôi văn viết trung lập: V-ㄴ/는다, A-다, N-(이)다  |  Phương tiện: V-(으)ㅁ으로써  |  Quy luật tất yếu: V-기 마련이다",
                  "usageVi": "Trong bài viết nghị luận TOPIK câu 53 và 54, toàn bộ bài BẮT BUỘC thống nhất ở văn phong văn viết thể 해라체 (-ㄴ/는다), tuyệt đối không pha lẫn -아/어요 hay -ㅂ/습니다.",
                  "examples": [
                        {
                              "target": "투명한 소통 문화를 정착시킴으로써 조직의 신뢰도를 높일 수 있다.",
                              "vi": "Thông qua việc thiết lập văn hóa giao tiếp minh bạch, có thể nâng cao độ tin cậy của tổ chức."
                        },
                        {
                              "target": "새로운 환경에 적응하려면 누구나 처음에는 어려움을 겪기 마련이다.",
                              "vi": "Để thích nghi với môi trường mới, bất kỳ ai ban đầu cũng tất yếu trải qua khó khăn."
                        }
                  ],
                  "mistakeVi": "Tính từ ở văn viết hiện tại giữ nguyên dạng gốc -다 (중요하다, 필요하다), KHÔNG thêm -는다 (SAI: \"중요한다\", \"필요한다\")!",
                  "drills": [
                        {
                              "q": "Chia tính từ 필요하다 sang đuôi văn viết câu 54: 적극적인 대책이 ______.",
                              "ans": "필요하다",
                              "explain": "Tính từ ở thể văn viết hiện tại giữ nguyên -다 → 필요하다."
                        },
                        {
                              "q": "Chia động từ 증가하다 sang đuôi văn viết hiện tại: 이용자 수가 해마다 ______.",
                              "ans": "증가한다",
                              "explain": "Động từ không có Batchim gắn -ㄴ다 → 증가한다."
                        }
                  ]
            },
            {
                  "id": "ko_t6_academic_concession",
                  "tierId": "ko_t56",
                  "title": "Biểu Đạt Nhượng Bộ & Khẳng Định Học Thuật Cấp 6 (-(으)ㄹ지언정, -는 바이다, -(으)ㄹ 따름이다)",
                  "tag": "Tinh hoa TOPIK 6",
                  "formula": "V-(으)ㄹ지언정 (thà... chứ quyết không)  |  V-(으)ㄹ 따름이다 (chỉ đơn thuần là...)  |  V-는 바이다 (khẳng định trang trọng)",
                  "usageVi": "Xuất hiện trong xã luận báo chí, diễn văn chính thức và các câu đọc hiểu cuối đề (câu 42–50) phân định Cấp 6 TOPIK II.",
                  "examples": [
                        {
                              "target": "속도가 조금 느릴지언정 기본 원칙을 결코 포기해서는 안 된다.",
                              "vi": "Dẫu tốc độ có chậm hơn đôi chút cũng tuyệt đối không được từ bỏ nguyên tắc cơ bản."
                        },
                        {
                              "target": "그동안 아낌없이 지원해 주신 모든 분께 깊이 감사드릴 따름입니다.",
                              "vi": "Tôi chỉ biết bày tỏ lòng biết ơn sâu sắc tới tất cả những ai đã hỗ trợ hết lòng suốt thời gian qua."
                        }
                  ],
                  "mistakeVi": "Vế sau của -(으)ㄹ지언정 luôn đi kèm phủ định mạnh hoặc quyết tâm đối lập để nhấn mạnh sự kiên định của người nói.",
                  "drills": [
                        {
                              "q": "Điền từ tạo cấu trúc 'chỉ biết... mà thôi': 최선을 다해 결과를 기다릴 ______이다.",
                              "ans": "따름",
                              "explain": "-(으)ㄹ 따름이다 = -(으)ㄹ 뿐이다 (trang trọng hơn trong văn viết)."
                        },
                        {
                              "q": "Điền danh từ phụ thuộc khẳng định lập trường trang trọng: 본 연구를 통해 다음과 같이 제안하는 ______이다.",
                              "ans": "바",
                              "explain": "-는 바이다 dùng để tuyên bố hoặc khẳng định quan điểm trang trọng."
                        }
                  ]
            }
      ]
},
    de: {
      "tiers": [
            {
                  "id": "de_a1",
                  "badge": "Bậc 1 · Goethe A1",
                  "title": "Mất gốc & Nền tảng (Goethe A1)",
                  "summary": "Giống der/die/das, trật tự động từ V2, Nominativ/Akkusativ, phủ định nicht/kein & động từ tách"
            },
            {
                  "id": "de_a2",
                  "badge": "Bậc 2 · Goethe A2",
                  "title": "Sơ cấp Vững chắc (Goethe A2)",
                  "summary": "Thì quá khứ Perfekt (haben/sein), cách Dativ, giới từ 2 chiều (Wo/Wohin) & câu phụ cơ bản"
            },
            {
                  "id": "de_b1",
                  "badge": "Bậc 3 · Goethe B1",
                  "title": "Trung cấp Thực chiến (Goethe B1)",
                  "summary": "Mệnh đề quan hệ, chia đuôi tính từ, động từ phản thân, um…zu & câu bị động Passiv"
            },
            {
                  "id": "de_b2c1",
                  "badge": "Bậc 4 · Goethe B2–C1",
                  "title": "Nâng cao & Học thuật (Goethe B2–C1)",
                  "summary": "Konjunktiv II & I, Genitiv, cụm Nomen-Verb, định ngữ phân từ mở rộng & Nominalstil C1"
            }
      ],
      "topics": [
            {
                  "id": "de_a1_gender_v2",
                  "tierId": "de_a1",
                  "title": "Giống Danh Từ (der / die / das), Chia Präsens & Quy Tắc Động Từ Vị Trí Số 2 (V2)",
                  "tag": "Cốt lõi A1",
                  "formula": "[Thành phần 1] + Động từ chia (Vị trí 2) + [Chủ ngữ nếu đảo] + Các thành phần khác",
                  "usageVi": "Mọi danh từ tiếng Đức đều viết hoa chữ cái đầu và mang 1 trong 3 giống (der: đực, die: cái, das: trung). Trong câu trần thuật chính, động từ đã chia LUÔN đứng ở vị trí số 2.",
                  "examples": [
                        {
                              "target": "Jeden Morgen trinke ich eine Tasse Kaffee zu Hause.",
                              "vi": "Mỗi buổi sáng tôi uống một tách cà phê ở nhà. (Jeden Morgen đứng vị trí 1 → trinke ở vị trí 2 → chủ ngữ ich đứng sau động từ!)"
                        },
                        {
                              "target": "Die Wohnung liegt im Zentrum und das Zimmer ist sehr hell.",
                              "vi": "Căn hộ nằm ở trung tâm và căn phòng rất sáng sủa."
                        }
                  ],
                  "mistakeVi": "Lỗi phổ biến nhất của người học Việt: viết \"Heute ich lerne Deutsch\" (SAI vì động từ bị đẩy sang vị trí số 3) — bắt buộc đảo thành \"Heute lerne ich Deutsch\"!",
                  "drills": [
                        {
                              "q": "Điền dạng đúng của động từ sprechen với ngôi er/sie: Sie ______ fließend Deutsch und Englisch.",
                              "ans": "spricht",
                              "explain": "sprechen là động từ mạnh đổi nguyên âm e → i ở ngôi du (sprichst) và er/sie/es (spricht)."
                        },
                        {
                              "q": "Hoàn thành đảo ngữ V2: Am Wochenende ______ wir unsere Großeltern. (besuchen)",
                              "ans": "besuchen",
                              "explain": "Am Wochenende chiếm vị trí 1 → động từ besuchen đứng ngay vị trí 2 trước wir."
                        }
                  ]
            },
            {
                  "id": "de_a1_akkusativ_negation",
                  "tierId": "de_a1",
                  "title": "Biến Cách Nominativ vs Akkusativ & Phủ Định nicht vs kein",
                  "tag": "Cốt lõi A1",
                  "formula": "Akkusativ chỉ đổi giống Đực: der → den, ein → einen, kein → keinen  |  die / das giữ nguyên!",
                  "usageVi": "Tân ngữ trực tiếp chịu tác động của động từ (haben, kaufen, suchen, brauchen, sehen) chuyển sang cách Akkusativ. Dùng kein để phủ định danh từ không xác định; dùng nicht cho động từ, tính từ và danh từ xác định.",
                  "examples": [
                        {
                              "target": "Ich suche einen ruhigen Platz in der Bibliothek.",
                              "vi": "Tôi đang tìm một chỗ ngồi yên tĩnh trong thư viện. (der Platz → einen Platz)"
                        },
                        {
                              "target": "Er hat heute leider keine Zeit, aber morgen kommt er bestimmt.",
                              "vi": "Tiếc là hôm nay anh ấy không có thời gian, nhưng ngày mai chắc chắn anh ấy sẽ đến."
                        }
                  ],
                  "mistakeVi": "Không dùng \"nicht ein...\" để nói \"không có một...\" — trong tiếng Đức bắt buộc gộp thành kein/keine/keinen (ĐÚNG: \"Ich habe keinen Schlüssel\", SAI: \"Ich habe nicht einen Schlüssel\").",
                  "drills": [
                        {
                              "q": "Điền mạo từ không xác định ở Akkusativ cho der Laptop: Ich brauche ______ neuen Laptop für die Arbeit.",
                              "ans": "einen",
                              "explain": "der Laptop (giống đực) làm tân ngữ trực tiếp của brauchen → đổi ein thành einen."
                        },
                        {
                              "q": "Chọn kein/keine hoặc nicht: Wir arbeiten am Sonntag ______.",
                              "ans": "nicht",
                              "explain": "Phủ định toàn bộ động từ arbeiten → đặt nicht ở cuối câu."
                        }
                  ]
            },
            {
                  "id": "de_a1_modals_separable",
                  "tierId": "de_a1",
                  "title": "Động Từ Khuyết Thiếu (können, müssen, möchten) & Động Từ Tách (Trennbare Verben)",
                  "tag": "Khung câu Klammer A1",
                  "formula": "S + Modalverb (V2) + … + V nguyên mẫu (Cuối câu)  |  S + Gốc động từ (V2) + … + Tiền tố tách (Cuối câu)",
                  "usageVi": "Tạo nên cấu trúc 'khung câu tiếng Đức' (Satzklammer): phần chia đứng ở vị trí 2, còn động từ nguyên mẫu hoặc tiền tố tách (auf-, an-, ein-, mit-, vor-, zu-) bay xuống cuối câu!",
                  "examples": [
                        {
                              "target": "Ich stehe unter der Woche immer um sechs Uhr auf.",
                              "vi": "Trong tuần tôi luôn thức dậy lúc 6 giờ. (aufstehen → stehe ... auf)"
                        },
                        {
                              "target": "Wir müssen vor der Reise noch die Fahrkarten buchen.",
                              "vi": "Chúng tôi phải đặt vé tàu trước chuyến đi."
                        }
                  ],
                  "mistakeVi": "Các tiền tố be-, ge-, er-, ver-, zer-, ent-, emp-, miss- là tiền tố KHÔNG TÁCH (VD: verstehen → Ich verstehe dich, tuyệt đối không tách thành stehe...ver!).",
                  "drills": [
                        {
                              "q": "Đặt tiền tố tách của einkaufen xuống cuối câu: Am Samstag kauft meine Mutter auf dem Markt ______.",
                              "ans": "ein",
                              "explain": "einkaufen là động từ tách: kauft ở V2 và tiền tố ein đứng cuối câu."
                        },
                        {
                              "q": "Chia động từ khuyết thiếu können với ngôi ich: Ich ______ dich morgen vom Bahnhof abholen.",
                              "ans": "kann",
                              "explain": "Ngôi ich và er/sie/es của können chia giống nhau là kann (không có đuôi -e/-t)."
                        }
                  ]
            },
            {
                  "id": "de_a2_perfekt",
                  "tierId": "de_a2",
                  "title": "Thì Quá Khứ Hội Thoại Perfekt (haben vs sein + Partizip II)",
                  "tag": "Trọng tâm A2",
                  "formula": "S + haben / sein (V2) + … + Partizip II (ge-...-t / ge-...-en ở cuối câu)",
                  "usageVi": "Trong giao tiếp hàng ngày và viết email thân mật, người Đức dùng Perfekt cho hầu hết sự việc quá khứ (riêng sein, haben và Modalverben thường dùng Präteritum: war, hatte, konnte).",
                  "examples": [
                        {
                              "target": "Gestern bin ich früh nach München gefahren und habe Freunde getroffen.",
                              "vi": "Hôm qua tôi đã đi München sớm và gặp gỡ bạn bè. (fahren di chuyển → bin gefahren; treffen → habe getroffen)"
                        },
                        {
                              "target": "Hast du den neuen Artikel über künstliche Intelligenz schon gelesen?",
                              "vi": "Bạn đã đọc bài báo mới về trí tuệ nhân tạo chưa?"
                        }
                  ],
                  "mistakeVi": "Dùng trợ động từ sein (thay vì haben) khi động từ chỉ sự di chuyển đổi vị trí (gehen, fahren, fliegen, kommen), đổi trạng thái (aufwachen, einschlafen, wachsen) hoặc các động từ sein / bleiben / passieren.",
                  "drills": [
                        {
                              "q": "Chọn bin hoặc habe cho động từ fliegen (bay tới Berlin): Letzte Woche ______ ich nach Berlin geflogen.",
                              "ans": "bin",
                              "explain": "fliegen chỉ sự di chuyển từ nơi này sang nơi khác → đi với trợ động từ sein (ich bin geflogen)."
                        },
                        {
                              "q": "Viết Partizip II của động từ tách aufräumen: Ich habe mein Zimmer schon ______.",
                              "ans": "aufgeräumt",
                              "explain": "Với động từ tách, ge- chèn vào giữa tiền tố tách và gốc động từ: auf + ge + räumt."
                        }
                  ]
            },
            {
                  "id": "de_a2_dativ_wechsel",
                  "tierId": "de_a2",
                  "title": "Cách Dativ & 9 Giới Từ Hai Chiều Wechselpräpositionen (Wo? vs Wohin?)",
                  "tag": "Cốt lõi A2",
                  "formula": "Dativ: der/das → dem, die → der, Plural → den (+ -n)  |  in, an, auf, نeben, hinter, über, unter, vor, zwischen: Wo? (+ Dat) / Wohin? (+ Akk)",
                  "usageVi": "Các giới từ cố định mit, nach, bei, seit, von, zu, aus, gegenüber LUÔN đi với Dativ. Riêng 9 giới từ chỉ vị trí dùng Dativ khi trả lời Wo? (ở đâu - tĩnh) và dùng Akkusativ khi trả lời Wohin? (đi đâu - chuyển động hướng đích).",
                  "examples": [
                        {
                              "target": "Das Buch liegt schon auf dem Tisch, aber ich lege das Heft neben das Buch.",
                              "vi": "Cuốn sách đang nằm trên bàn (Wo? → dem Tisch), nhưng tôi đặt quyển vở cạnh cuốn sách (Wohin? → das Buch)."
                        },
                        {
                              "target": "Ich fahre jeden Tag mit der U-Bahn zur Arbeit.",
                              "vi": "Tôi đi làm mỗi ngày bằng tàu điện ngầm. (mit + der U-Bahn, zu + der = zur)"
                        }
                  ],
                  "mistakeVi": "Ở Dativ số nhiều, ngoài việc đổi mạo từ die → den, bản thân danh từ số nhiều cũng phải cộng thêm -n ở cuối (trừ danh từ số nhiều vốn đã tận cùng bằng -n hoặc -s): \"mit den Kindern\".",
                  "drills": [
                        {
                              "q": "Wo oder Wohin? Điền mạo từ đúng cho die Bibliothek: Heute lerne ich drei Stunden in ______ Bibliothek.",
                              "ans": "der",
                              "explain": "Học ở đâu (Wo? - trạng thái tĩnh tại chỗ) → Dativ của die Bibliothek là in der Bibliothek."
                        },
                        {
                              "q": "Điền mạo từ sau giới từ mit (der Zug): Wir reisen lieber mit ______ Zug.",
                              "ans": "dem",
                              "explain": "Giới từ mit luôn đòi hỏi Dativ → der Zug đổi thành dem Zug."
                        }
                  ]
            },
            {
                  "id": "de_a2_nebensatz_basics",
                  "tierId": "de_a2",
                  "title": "So Sánh (Komparativ / Superlativ) & Mệnh Đề Phụ Cơ Bản (weil, dass, wenn)",
                  "tag": "Nền tảng B1",
                  "formula": "Adj-er + als (hơn)  |  so + Adj + wie (bằng)  |  …, weil / dass / wenn + S + … + Động từ chia (CUỐI CÂU)",
                  "usageVi": "Khi nối câu bằng liên từ phụ thuộc (Subjunktion: weil, dass, wenn, obwohl, als, ob), động từ đã chia bị đẩy xuống vị trí CUỐI CÙNG của mệnh đề phụ (và tách bởi dấu phẩy).",
                  "examples": [
                        {
                              "target": "Ich lerne Deutsch, weil ich nächstes Jahr in München studieren möchte.",
                              "vi": "Tôi học tiếng Đức vì năm sau tôi muốn du học tại München."
                        },
                        {
                              "target": "Wenn die Nebensatz-Regel am Anfang steht, beginnt der Hauptsatz direkt mit dem Verb.",
                              "vi": "Khi mệnh đề phụ đứng đầu câu, mệnh đề chính bắt đầu ngay bằng động từ (Verb-Verb cạnh dấu phẩy!)."
                        }
                  ],
                  "mistakeVi": "Nếu mệnh đề phụ có động từ tách (VD: aufstehen), khi bị đẩy xuống cuối mệnh đề phụ chúng NHẬP LẠI làm một từ duy nhất: \"..., weil ich früh aufstehe.\"",
                  "drills": [
                        {
                              "q": "Chọn als hoặc wie trong câu so sánh hơn: Der ICE fährt viel schneller ______ der Regionalzug.",
                              "ans": "als",
                              "explain": "So sánh hơn (Komparativ: schneller) luôn đi với als; so sánh bằng mới dùng so ... wie."
                        },
                        {
                              "q": "Viết dạng động từ tách anrufen ở cuối câu phụ: Es freut mich, dass du mich heute ______ (ngôi du).",
                              "ans": "anrufst",
                              "explain": "Trong câu phụ với dass, tiền tố tách an- ghép liền lại với động từ chia: du anrufst."
                        }
                  ]
            },
            {
                  "id": "de_b1_relativ_adj",
                  "tierId": "de_b1",
                  "title": "Mệnh Đề Quan Hệ (Relativsätze) & Chia Đuôi Tính Từ (Adjektivdeklination)",
                  "tag": "Trọng tâm B1",
                  "formula": "Danh từ (Giống/Số), + [Giới từ] + Đại từ quan hệ (Cách trong câu phụ) + … + V cuối câu",
                  "usageVi": "Đại từ quan hệ lấy GIỐNG và SỐ từ danh từ đứng trước, nhưng lấy CÁCH (Nom/Akk/Dat/Gen) theo vai trò ngữ pháp của nó bên trong mệnh đề quan hệ!",
                  "examples": [
                        {
                              "target": "Der Kollege, mit dem ich an diesem Projekt arbeite, kommt aus Wien.",
                              "vi": "Người đồng nghiệp mà tôi làm việc cùng trong dự án này đến từ Viên. (der Kollege = đực số ít + sau mit → dem)"
                        },
                        {
                              "target": "Ein gut strukturierter Lernplan spart jeden Tag wertvolle Zeit.",
                              "vi": "Một kế hoạch học tập có cấu trúc tốt giúp tiết kiệm thời gian quý giá mỗi ngày."
                        }
                  ],
                  "mistakeVi": "Sau mạo từ xác định (der/die/das/den/dem...), đuôi tính từ chỉ có -e hoặc -en (hầu hết các cách gián tiếp và số nhiều đều là -en!).",
                  "drills": [
                        {
                              "q": "Điền đại từ quan hệ đúng: Das ist die Stadt, in ______ ich vier Jahre gewohnt habe.",
                              "ans": "der",
                              "explain": "die Stadt (giống cái) + ở trong thành phố (Wo? → Dativ) → in der."
                        },
                        {
                              "q": "Chia đuôi tính từ sau mạo từ xác định Dativ: Wir wohnen in dem neu______ Haus.",
                              "ans": "en",
                              "explain": "Sau mạo từ xác định ở Dativ (dem), tính từ luôn nhận đuôi yếu -en → neuen."
                        }
                  ]
            },
            {
                  "id": "de_b1_reflexiv_infinitiv",
                  "tierId": "de_b1",
                  "title": "Động Từ Phản Thân + Giới Từ & Cấu Trúc Nguyên Mẫu um…zu / ohne…zu / statt…zu",
                  "tag": "Giao tiếp B1",
                  "formula": "sich freuen auf (+Akk: sắp tới) vs über (+Akk: đã/đang có)  |  …, um + … + zu + V nguyên mẫu",
                  "usageVi": "Dùng um…zu để chỉ mục đích ('để mà...') khi chủ ngữ hai vế trùng nhau; nếu hai vế khác chủ ngữ thì bắt buộc dùng liên từ damit.",
                  "examples": [
                        {
                              "target": "Sie nutzt jeden Tag Karteikarten, um sich den Wortschatz langfristig zu merken.",
                              "vi": "Cô ấy dùng thẻ flashcard mỗi ngày để ghi nhớ từ vựng lâu dài."
                        },
                        {
                              "target": "Ich interessiere mich sehr für erneuerbare Energien und moderne Architektur.",
                              "vi": "Tôi rất quan tâm đến năng lượng tái tạo và kiến trúc hiện đại."
                        }
                  ],
                  "mistakeVi": "Với động từ tách trong cấu trúc zu + Infinitiv, chữ 'zu' chen vào giữa tiền tố tách và gốc động từ viết liền một khối: einzukaufen, aufzustehen, mitzunehmen!",
                  "drills": [
                        {
                              "q": "Viết dạng zu + Infinitiv của động từ tách mitnehmen: Vergiss nicht, deinen Reisepass ______!",
                              "ans": "mitzunehmen",
                              "explain": "Tiền tố tách mit + zu + nehmen viết liền → mitzunehmen."
                        },
                        {
                              "q": "Điền giới từ cố định đi với sich interessieren (quan tâm tới): Er interessiert sich ______ Informatik.",
                              "ans": "für",
                              "explain": "sich interessieren für + Akkusativ."
                        }
                  ]
            },
            {
                  "id": "de_b1_passiv",
                  "tierId": "de_b1",
                  "title": "Câu Bị Động Quá Trình & Trạng Thái (Vorgangspassiv & Zustandspassiv)",
                  "tag": "Trọng tâm B1–B2",
                  "formula": "Vorgangspassiv: werden (chia) + Partizip II  |  Zustandspassiv: sein (chia) + Partizip II  |  Quá khứ Perfekt bị động: ist + Partizip II + worden",
                  "usageVi": "Rất phổ biến trong văn bản kỹ thuật, quy trình sản xuất và bản tin thời sự Đức khi trọng tâm nằm ở hành động chứ không phải người thực hiện.",
                  "examples": [
                        {
                              "target": "In diesem Werk werden moderne Elektroautos mit Solarenergie produziert.",
                              "vi": "Tại nhà máy này, những chiếc ô tô điện hiện đại được sản xuất bằng năng lượng mặt trời."
                        },
                        {
                              "target": "Alle wichtigen Dokumente sind bereits unterschrieben und versendet.",
                              "vi": "Tất cả tài liệu quan trọng đều đã ở trạng thái được ký và gửi đi."
                        }
                  ],
                  "mistakeVi": "Ở thì Perfekt của câu bị động, dùng 'worden' chứ KHÔNG dùng 'geworden' (ĐÚNG: \"Das Haus ist gebaut worden\", SAI: \"ist gebaut geworden\").",
                  "drills": [
                        {
                              "q": "Chia trợ động từ bị động werden ở hiện tại cho die Pakete (số nhiều): Die Pakete ______ heute Nachmittag geliefert.",
                              "ans": "werden",
                              "explain": "Chủ ngữ số nhiều die Pakete → werden + Partizip II (geliefert)."
                        },
                        {
                              "q": "Điền từ cuối của Perfekt bị động: Die Brücke ist im Jahr 1998 renoviert ______.",
                              "ans": "worden",
                              "explain": "Perfekt Passiv: sein + Partizip II + worden."
                        }
                  ]
            },
            {
                  "id": "de_b2_konjunktiv2_genitiv",
                  "tierId": "de_b2c1",
                  "title": "Giả Định Thức Konjunktiv II & Cách Sở Hữu Genitiv (trotz, während, wegen, statt)",
                  "tag": "Trọng tâm B2",
                  "formula": "Hiện tại giả định/lịch sự: wäre, hätte, würde + V, könnte, sollte  |  Quá khứ giả định: hätte / wäre + Partizip II  |  Genitiv đực/trung: des + N-(e)s",
                  "usageVi": "Konjunktiv II dùng để yêu cầu tinh tế nơi công sở, đưa lời khuyên hoặc giả định điều không có thật. Các giới từ học thuật trotz, während, wegen, innerhalb đòi hỏi cách Genitiv.",
                  "examples": [
                        {
                              "target": "Könnten Sie mir bitte die Unterlagen bis Freitag zukommen lassen?",
                              "vi": "Ngài có thể vui lòng gửi tài liệu tới cho tôi trước thứ Sáu được không ạ?"
                        },
                        {
                              "target": "Trotz des starken Regens kamen alle Teilnehmer pünktlich zur Konferenz.",
                              "vi": "Bất chấp cơn mưa lớn, tất cả người tham dự đều đến hội nghị đúng giờ."
                        }
                  ],
                  "mistakeVi": "Ở Genitiv số ít giống đực và giống trung (des), đừng quên thêm đuôi -s hoặc -es vào cuối danh từ (des Regens, des Jahres, des Studiums)!",
                  "drills": [
                        {
                              "q": "Chia Konjunktiv II của sein với ngôi es (Sẽ thật tuyệt nếu...): Es ______ sehr nett, wenn Sie mir kurz Bescheid geben könnten.",
                              "ans": "wäre",
                              "explain": "Konjunktiv II của ist là wäre."
                        },
                        {
                              "q": "Điền mạo từ Genitiv cho das Studium sau während: Während ______ Studiums hat sie ein Praktikum absolviert.",
                              "ans": "des",
                              "explain": "während + Genitiv: das Studium → des Studiums."
                        }
                  ]
            },
            {
                  "id": "de_b2_zweiteilig_nvv",
                  "tierId": "de_b2c1",
                  "title": "Liên Từ Đôi (je…desto, sowohl…als auch, zwar…aber) & Cụm Nomen-Verb-Verbindungen",
                  "tag": "Ăn điểm Goethe B2",
                  "formula": "Je + So sánh hơn + … + V cuối, desto + So sánh hơn + V2 + S  |  eine Entscheidung treffen • zur Verfügung stehen",
                  "usageVi": "Hai vũ khí nâng điểm trực tiếp cho phần Schreiben & Sprachbausteine B2: cấu trúc liên từ hai vế cân xứng và cụm danh – động từ trang trọng.",
                  "examples": [
                        {
                              "target": "Je regelmäßiger man aktiv Sätze bildet, desto sicherer wird das Sprachgefühl.",
                              "vi": "Người ta càng chủ động đặt câu đều đặn bao nhiêu, cảm quan ngôn ngữ càng trở nên vững vàng bấy nhiêu."
                        },
                        {
                              "target": "Unser Kundenservice steht Ihnen jederzeit gerne zur Verfügung.",
                              "vi": "Bộ phận chăm sóc khách hàng của chúng tôi luôn sẵn sàng hỗ trợ quý vị bất cứ lúc nào."
                        }
                  ],
                  "mistakeVi": "Chú ý sự đối lập vị trí động từ trong je…desto: vế 'je' là câu phụ (động từ ở CUỐI vế), còn vế 'desto' là câu chính (động từ đứng NGAY SAU cụm tính từ so sánh hơn)!",
                  "drills": [
                        {
                              "q": "Điền động từ đi kèm Nomen-Verb 'eine Entscheidung ______' (đưa ra quyết định, nguyên mẫu):",
                              "ans": "treffen",
                              "explain": "Cụm cố định: eine Entscheidung treffen (không dùng machen)."
                        },
                        {
                              "q": "Điền từ nối cặp với zwar (tuy... nhưng...): Das Projekt ist zwar anspruchsvoll, ______ es macht großen Spaß.",
                              "ans": "aber",
                              "explain": "Cặp liên từ nhượng bộ: zwar ..., aber ..."
                        }
                  ]
            },
            {
                  "id": "de_c1_partizipial_nominalstil",
                  "tierId": "de_b2c1",
                  "title": "Định Ngữ Phân Từ Mở Rộng (Partizipialattribute), Konjunktiv I & Nominalstil C1",
                  "tag": "Học thuật C1 / TestDaF",
                  "formula": "Partizip I (-d: chủ động đang diễn ra) vs Partizip II (bị động/hoàn tất) vs zu + Partizip I (cần/có thể được làm)",
                  "usageVi": "Đặc trưng của báo chí, luật pháp và giáo trình đại học Đức: nén cả một mệnh đề quan hệ dài vào trước danh từ và dùng Konjunktiv I (sei, habe, werde) để trích dẫn khách quan.",
                  "examples": [
                        {
                              "target": "Die in der gestrigen Sitzung besprochenen Maßnahmen treten nächsten Monat in Kraft.",
                              "vi": "Các biện pháp đã được thảo luận trong phiên họp hôm qua sẽ có hiệu lực vào tháng tới."
                        },
                        {
                              "target": "Laut dem Bericht sei die Nachfrage nach Fachkräften weiter gestiegen.",
                              "vi": "Theo bản báo cáo, nhu cầu về nhân lực chuyên môn được cho là đã tiếp tục tăng lên."
                        }
                  ],
                  "mistakeVi": "Cấu trúc 'zu + Partizip I + đuôi tính từ' luôn mang nghĩa BỊ ĐỘNG CẦN THIẾT / KHẢ NĂNG: 'ein leicht zu lösendes Problem' = 'ein Problem, das leicht gelöst werden kann'.",
                  "drills": [
                        {
                              "q": "Chia Konjunktiv I của sein ngôi thứ 3 số ít (trích dẫn báo chí): Der Sprecher betonte, die Lage ______ stabil.",
                              "ans": "sei",
                              "explain": "Konjunktiv I của sein ở ngôi er/sie/es là sei."
                        },
                        {
                              "q": "Chuyển sang Partizip I + đuôi tính từ (số lượng ngày càng tăng - steigen): die ständig ______ Zahl der Studierenden",
                              "ans": "steigende",
                              "explain": "Partizip I của steigen là steigend + đuôi -e sau die → steigende."
                        }
                  ]
            }
      ]
},
    ja: {
      "tiers": [
            {
                  "id": "ja_n5",
                  "badge": "Bậc 1 · JLPT N5",
                  "title": "Mất gốc & Nền tảng (JLPT N5)",
                  "summary": "Câu danh từ です, hệ thống trợ từ cốt lõi, động từ ます & hai nhóm tính từ đuôi -い / đuôi -な"
            },
            {
                  "id": "ja_n4",
                  "badge": "Bậc 2 · JLPT N4",
                  "title": "Sơ trung cấp Vững chắc (JLPT N4)",
                  "summary": "Chia thể て/ない/た, động từ khả năng, 〜ようになる, quan hệ Cho – Nhận & 4 cấu trúc Điều kiện"
            },
            {
                  "id": "ja_n3",
                  "badge": "Bậc 3 · JLPT N3",
                  "title": "Trung cấp Thực chiến (JLPT N3)",
                  "summary": "Thể Bị động – Sai khiến, phân biệt mục đích/nguyên nhân & biểu đạt suy đoán – truyền đạt"
            },
            {
                  "id": "ja_n2n1",
                  "badge": "Bậc 4 · JLPT N2–N1",
                  "title": "Nâng cao & Thương mại (JLPT N2–N1)",
                  "summary": "Kính ngữ Keigo doanh nghiệp, ngữ pháp văn viết N2 & cấu trúc học thuật trang trọng N1"
            }
      ],
      "topics": [
            {
                  "id": "ja_n5_desu_particles1",
                  "tierId": "ja_n5",
                  "title": "Mẫu Câu Danh Từ です / ではありません & Trợ Từ Cốt Lõi (は • が • を • の • も)",
                  "tag": "Cốt lõi N5",
                  "formula": "A は B です  |  S が Tính từ/Tự động từ  |  O を Tha động từ  |  N1 の N2 (sở hữu/thuộc tính)",
                  "usageVi": "Tiếng Nhật theo trật tự SOV (vị ngữ luôn chốt ở cuối câu). Trợ từ は đánh dấu chủ đề câu (đọc là 'wa'), が nhấn mạnh chủ thể mới/năng lực/sở thích, を đánh dấu tân ngữ trực tiếp.",
                  "examples": [
                        {
                              "target": "私はベトナムから来た留学生です。",
                              "vi": "Tôi là du học sinh đến từ Việt Nam."
                        },
                        {
                              "target": "姉は日本の音楽が好きで、ギターも上手です。",
                              "vi": "Chị gái tôi thích âm nhạc Nhật Bản và chơi đàn guitar cũng giỏi nữa."
                        }
                  ],
                  "mistakeVi": "Các tính từ/danh từ chỉ sở thích, năng lực, mong muốn (好き, 上手, わかる, ほしい) đi với trợ từ が chứ KHÔNG đi với を (ĐÚNG: \"日本語がわかります\", SAI: \"日本語をわかります\").",
                  "drills": [
                        {
                              "q": "Điền trợ từ đúng trước 好きです: 私は抹茶のアイスクリーム ______ 好きです。",
                              "ans": "が",
                              "explain": "Đối tượng của 好き (thích) luôn được đánh dấu bằng trợ từ が."
                        },
                        {
                              "q": "Điền trợ từ nối hai danh từ (sách tiếng Nhật): これは日本語 ______ 本です。",
                              "ans": "の",
                              "explain": "N1 の N2 dùng để bổ nghĩa thuộc tính hoặc sở hữu."
                        }
                  ]
            },
            {
                  "id": "ja_n5_particles_place_time",
                  "tierId": "ja_n5",
                  "title": "Trợ Từ Địa Điểm, Thời Gian & Phương Tiện (に • で • へ • と • から • まで)",
                  "tag": "Hay nhầm N5",
                  "formula": "Thời điểm cụ thể + に  |  Nơi tồn tại (あります/います) + に  |  Nơi diễn ra hành động / Phương tiện + で",
                  "usageVi": "Phân định rạch ròi vai trò không gian và thời gian: に chỉ điểm thời gian có con số và vị trí tồn tại tĩnh; で chỉ nơi diễn ra hoạt động và công cụ/phương tiện.",
                  "examples": [
                        {
                              "target": "毎朝七時に起きて、電車で会社へ行きます。",
                              "vi": "Mỗi sáng tôi thức dậy lúc 7 giờ và đi tới công ty bằng tàu điện."
                        },
                        {
                              "target": "駅の近くに静かなカフェがあります。",
                              "vi": "Ở gần nhà ga có một quán cà phê yên tĩnh. (Đồ vật vô tri dùng あります, người/động vật dùng います)"
                        }
                  ],
                  "mistakeVi": "Các từ chỉ thời gian tương đối như 今日 (hôm nay), 明日 (ngày mai), 毎日 (mỗi ngày), 先週 (tuần trước) KHÔNG thêm trợ từ に phía sau!",
                  "drills": [
                        {
                              "q": "Chọn に hoặc で (học ở thư viện): 週末はいつも図書館 ______ 勉強します。",
                              "ans": "で",
                              "explain": "勉強します là hành động diễn ra tại địa điểm → dùng trợ từ で."
                        },
                        {
                              "q": "Chọn あります hoặc います (có một chú mèo ở trên ghế): いすの上に猫が ______。",
                              "ans": "います",
                              "explain": "Con người và động vật có sự sống (猫 - mèo) bắt buộc dùng động từ tồn tại います."
                        }
                  ]
            },
            {
                  "id": "ja_n5_masu_adjectives",
                  "tierId": "ja_n5",
                  "title": "Động Từ Thể ます (Hiện Tại/Quá Khứ) & Hai Nhóm Tính Từ Đuôi -い / Đuôi -な",
                  "tag": "Cốt lõi N5",
                  "formula": "V-ます / V-ません / V-ました / V-ませんでした  |  A-い → くない / かったです  |  A-な → ではありません / でした",
                  "usageVi": "Nền tảng chia câu lịch sự tiếng Nhật: đặc biệt lưu ý tính từ đuôi -い tự biến đổi đuôi để chia phủ định và quá khứ, không ghép trực tiếp với でした.",
                  "examples": [
                        {
                              "target": "昨日の試験はあまり難しくなかったです。",
                              "vi": "Bài thi ngày hôm qua đã không khó lắm. (難しい → 難しくなかったです)"
                        },
                        {
                              "target": "京都はとても静かできれいな町でした。",
                              "vi": "Kyoto là một thành phố rất yên tĩnh và sạch đẹp. (きれい tuy tận cùng bằng い nhưng là tính từ đuôi -な!)"
                        }
                  ],
                  "mistakeVi": "Ba tính từ bẫy kinh điển: きれい (đẹp/sạch), 有名 (ゆうめい - nổi tiếng), 嫌い (きらい - ghét) nhìn kết thúc bằng chữ い nhưng đều là TÍNH TỪ ĐUÔI -な (bổ nghĩa danh từ phải có な: きれいな部屋)! Và いい (tốt) khi chia phải đổi về gốc よい → よくない / よかったです.",
                  "drills": [
                        {
                              "q": "Chia quá khứ lịch sự của tính từ いい (thời tiết hôm qua rất đẹp): 昨日は天気がとても ______ です。",
                              "ans": "よかった",
                              "explain": "いい khi chia quá khứ hoặc phủ định phải quay về gốc よい → よかったです."
                        },
                        {
                              "q": "Điền な hoặc bỏ trống sau 有名 (nhà hàng nổi tiếng): ここはとても有名 ______ レストランです。",
                              "ans": "な",
                              "explain": "有名 (ゆうめい) là tính từ đuôi -な nên đứng trước danh từ phải có な."
                        }
                  ]
            },
            {
                  "id": "ja_n4_te_nai_ta_forms",
                  "tierId": "ja_n4",
                  "title": "Chia Thể て • ない • た & Chuỗi Mẫu Câu Sống Còn (〜ている, 〜てもいい, 〜なければならない)",
                  "tag": "Xương sống N4",
                  "formula": "Nhóm I: う・つ・る → って | む・ぶ・ぬ → んで | く → いて (行く→行って)  |  〜ている • 〜てもいい • 〜ないでください",
                  "usageVi": "Biết chia thể て, ない, た từ 3 nhóm động từ là chìa khóa mở ra 70% ngữ pháp tiếng Nhật trung cấp: tiếp diễn/trạng thái kết quả, xin phép, cấm đoán, nghĩa vụ và kinh nghiệm (〜たことがある).",
                  "examples": [
                        {
                              "target": "明日は大切な会議があるので、早く寝なければなりません。",
                              "vi": "Ngày mai vì có cuộc họp quan trọng nên tôi phải đi ngủ sớm."
                        },
                        {
                              "target": "この美術館ではフラッシュを使って写真を撮ってはいけません。",
                              "vi": "Trong bảo tàng mỹ thuật này không được phép dùng đèn flash chụp ảnh."
                        }
                  ],
                  "mistakeVi": "Ngoại lệ của Nhóm I: 行く (đi) chia thể て là 行って (KHÔNG phải 行いて)! Và 知る (biết) ở khẳng định luôn dùng 知っています, nhưng phủ định phải nói 知りません (KHÔNG nói 知っていません).",
                  "drills": [
                        {
                              "q": "Chia thể て của động từ 読む (đọc - nhóm I tận cùng bằng む): この本を ______ ください。",
                              "ans": "読んで",
                              "explain": "む・ぶ・ぬ chuyển sang âm ん + で → 読んで."
                        },
                        {
                              "q": "Chia thể て ngoại lệ của 行く (đi): 一緒に駅まで ______ もいいですか。",
                              "ans": "行って",
                              "explain": "行く là ngoại lệ duy nhất của đuôi く: chia thành 行って."
                        }
                  ]
            },
            {
                  "id": "ja_n4_potential_change",
                  "tierId": "ja_n4",
                  "title": "Động Từ Khả Năng (可能形), Sự Thay Đổi 〜ようになる & Quyết Định 〜ことにする",
                  "tag": "Trọng tâm N4",
                  "formula": "Nhóm I: cột u → cột e + る (話す→話せる) | Nhóm II: られる | する→できる, 来る→こられる  |  V(khả năng) + ようになる",
                  "usageVi": "Diễn đạt năng lực hoặc điều kiện cho phép làm việc gì, kết hợp với 〜ようになる để nói về một khả năng mới đạt được sau quá trình rèn luyện.",
                  "examples": [
                        {
                              "target": "毎日シャドーイングを練習して、自然な日本語が話せるようになりました。",
                              "vi": "Nhờ luyện Shadowing mỗi ngày, tôi đã trở nên có thể nói tiếng Nhật tự nhiên."
                        },
                        {
                              "target": "健康のために、エレベーターを使わないで階段で上がることにしました。",
                              "vi": "Vì sức khỏe, tôi đã quyết định leo cầu thang bộ thay vì dùng thang máy."
                        }
                  ],
                  "mistakeVi": "Khi động từ chuyển sang Thể khả năng, tân ngữ vốn đi với を thường chuyển sang trợ từ が (日本語を話す → 日本語が話せる). Phân biệt 〜ことにする (tự mình quyết định) với 〜ことになる (tổ chức/hoàn cảnh quyết định).",
                  "drills": [
                        {
                              "q": "Chia thể khả năng dạng lịch sự ます của 書く (viết): 漢字が三百字ぐらい ______。",
                              "ans": "書けます",
                              "explain": "書く (kaku) đổi cột u → e thành 書ける → lịch sự là 書けます."
                        },
                        {
                              "q": "Phân biệt tự quyết định (ことにする) vs được quyết định (ことになる): 来月、大阪へ出張する ______ になりました。(công ty cử đi)",
                              "ans": "こと",
                              "explain": "〜ことになりました diễn tả quyết định từ phía công ty/tổ chức."
                        }
                  ]
            },
            {
                  "id": "ja_n4_giving_conditionals",
                  "tierId": "ja_n4",
                  "title": "Hệ Thống Cho – Nhận (あげる • もらう • くれる) & 4 Cấu Trúc Điều Kiện (と • ば • たら • なら)",
                  "tag": "Tinh tế N4",
                  "formula": "V-てあげる (làm cho) • V-てもらう (nhận sự giúp đỡ) • V-てくれる (người khác làm cho mình)  |  と (tất yếu) • ば • たら • なら",
                  "usageVi": "Người Nhật rất hiếm khi dịch thẳng 'Bạn giúp tôi' mà dùng V-てくれる / V-てもらう để thể hiện sự trân trọng ân huệ. Bốn cấu trúc điều kiện phân chia rõ quy luật tự nhiên (と), giả định chung (ば), giả định/phát hiện linh hoạt nhất (たら) và lời khuyên theo chủ đề người đối thoại nêu (なら).",
                  "examples": [
                        {
                              "target": "わからない文法があったら、先輩がいつも丁寧に教えてくれます。",
                              "vi": "Hễ có ngữ pháp nào chưa hiểu là tiền bối luôn tận tình chỉ dạy cho tôi."
                        },
                        {
                              "target": "京都へ旅行に行くなら、紅葉の秋が一番おすすめです。",
                              "vi": "Nếu bạn định đi du lịch Kyoto thì mùa thu lá đỏ là đáng gợi ý nhất."
                        }
                  ],
                  "mistakeVi": "Vế sau của điều kiện と KHÔNG ĐƯỢC dùng câu mang ý chí, mệnh lệnh, nhờ vả hay rủ rê (〜たい, 〜てください, 〜ましょう) — trường hợp đó phải dùng 〜たら!",
                  "drills": [
                        {
                              "q": "Chọn くれます hoặc あげます (mẹ làm cơm hộp cho tôi): 母は毎朝おいしいお弁当を作って ______。",
                              "ans": "くれます",
                              "explain": "Người khác làm hành động hướng về phía người nói (私) → dùng 〜てくれます."
                        },
                        {
                              "q": "Vế sau là hãy gọi điện cho tôi (電話してください), chọn と hay たら: 駅に着い______、電話してください。",
                              "ans": "たら",
                              "explain": "Vế sau là câu yêu cầu 〜てください nên bắt buộc dùng 〜たら (着いたら), không được dùng と."
                        }
                  ]
            },
            {
                  "id": "ja_n3_passive_causative",
                  "tierId": "ja_n3",
                  "title": "Thể Bị Động (受身形), Sai Khiến (使役形) & Bị Động Sai Khiến (使役受身形)",
                  "tag": "Trọng tâm N3",
                  "formula": "Bị động: cột a + れる/られる  |  Sai khiến: cột a + せる/させる  |  Bị bắt phải làm: cột a + せられる / される",
                  "usageVi": "Phân biệt rõ: bị/được ai tác động (受身), bắt hoặc cho phép ai làm gì (使役), và tâm trạng miễn cưỡng khi bị cấp trên/bố mẹ bắt phải làm việc mình không muốn (使役受身).",
                  "examples": [
                        {
                              "target": "スピーチ大会で先生に発音を褒められて、とても嬉しかったです。",
                              "vi": "Được thầy giáo khen phát âm trong cuộc thi hùng biện, tôi đã rất vui."
                        },
                        {
                              "target": "子どもの頃、母に毎日嫌いな野菜を食べさせられました。",
                              "vi": "Hồi nhỏ, ngày nào tôi cũng bị mẹ bắt ăn rau mà mình ghét."
                        }
                  ],
                  "mistakeVi": "Trong câu Bị động sai khiến của động từ Nhóm I (trừ đuôi す), dạng rút gọn 〜される tự nhiên hơn nhiều so với 〜せられる (書かせられる → 書かされる, 待たせられる → 待たされる; riêng 話す → 話させられる).",
                  "drills": [
                        {
                              "q": "Chia dạng bị động quá khứ lịch sự của 褒める (được khen): 課長にレポートを ______。",
                              "ans": "褒められました",
                              "explain": "褒める (nhóm II) → bị động 褒められる → quá khứ lịch sự 褒められました."
                        },
                        {
                              "q": "Điền trợ từ chỉ tác nhân thực hiện hành động lên mình trong câu bị động: 電車の中で誰か ______ 足を踏まれた。",
                              "ans": "に",
                              "explain": "Người gây ra hành động trong câu bị động được đánh dấu bằng trợ từ に."
                        }
                  ]
            },
            {
                  "id": "ja_n3_purpose_cause",
                  "tierId": "ja_n3",
                  "title": "Phân Biệt Mục Đích (〜ために vs 〜ように) & Nguyên Nhân Sắc Thái (〜おかげで vs 〜せいで)",
                  "tag": "Hay ra thi N3",
                  "formula": "V(ý chí)/Nの + ために  vs  V(khả năng/ない/vô ý chí) + ように  |  おかげで (nhờ ơn - tích cực) vs せいで (tại vì - tiêu cực)",
                  "usageVi": "Cặp bài trùng xuất hiện gần như trong mọi đề thi JLPT N3 để kiểm tra khả năng phân biệt động từ có ý chí và không có ý chí.",
                  "examples": [
                        {
                              "target": "大切な約束を忘れないように、手帳にメモしておきます。",
                              "vi": "Để không quên cuộc hẹn quan trọng, tôi ghi chú sẵn vào sổ tay. (忘れない là dạng phủ định/trạng thái → ように)"
                        },
                        {
                              "target": "新しいアプリのおかげで、毎日の単語復習がとても楽になりました。",
                              "vi": "Nhờ có ứng dụng mới mà việc ôn từ vựng mỗi ngày trở nên nhẹ nhàng hơn hẳn."
                        }
                  ],
                  "mistakeVi": "Trước 〜ために phải là động từ có ý chí và cùng chủ ngữ (合格するために勉強する); còn sau động từ thể khả năng hoặc V-ない thì BẮT BUỘC dùng 〜ように (聞こえるように大きく話す)!",
                  "drills": [
                        {
                              "q": "Chọn ために hoặc ように sau thể khả năng 話せる: 日本語が流暢に話せる ______、毎日練習しています。",
                              "ans": "ように",
                              "explain": "話せる là động từ thể khả năng (trạng thái năng lực, không ý chí) → bắt buộc đi với ように."
                        },
                        {
                              "q": "Chọn おかげで hoặc せいで (tại tàu trễ nên muộn giờ họp): 電車が遅れた ______、会議に遅刻してしまった。",
                              "ans": "せいで",
                              "explain": "Kết quả đáng tiếc/tiêu cực (遅刻してしまった) → đổ lỗi nguyên nhân bằng せいで."
                        }
                  ]
            },
            {
                  "id": "ja_n3_conjecture_hearsay",
                  "tierId": "ja_n3",
                  "title": "Biểu Đạt Vẻ Ngoài, Suy Đoán & Truyền Đạt (〜そうだ • 〜ようだ • 〜らしい • 〜ということだ)",
                  "tag": "Phân hóa N3",
                  "formula": "V(bỏ ます)/A(bỏ い/な) + そうだ (trông sắp...)  vs  Thể thường + そうだ (nghe nói...)  |  〜らしい (suy đoán có căn cứ tin đồn)",
                  "usageVi": "Cùng một chữ そうだ nhưng cách nối khác nhau tạo ra 2 nghĩa hoàn toàn khác nhau: bỏ ます/い là nhìn bằng mắt đoán sắp xảy ra; giữ nguyên thể thường là nghe truyền lại từ nguồn khác!",
                  "examples": [
                        {
                              "target": "空が急に暗くなってきましたね。今にも雨が降りそうです。",
                              "vi": "Bầu trời đột nhiên tối sầm lại rồi nhỉ. Trông cứ như sắp mưa đến nơi."
                        },
                        {
                              "target": "ニュースによると、来月から電気代がまた上がるそうです。",
                              "vi": "Theo bản tin thì nghe nói từ tháng sau tiền điện sẽ lại tăng."
                        }
                  ],
                  "mistakeVi": "Tính từ いい (tốt) và ない (không có) khi ghép với そうだ (trông có vẻ) phải thêm さ ở giữa: よさそうだ (trông có vẻ hay/tốt), なさそうだ (trông có vẻ không có)!",
                  "drills": [
                        {
                              "q": "Chia いい + そうだ (cuốn sách này trông có vẻ hay): この本はとても ______ そうですね。",
                              "ans": "よさ",
                              "explain": "いい biến thành よさ + そうだ → よさそうですね."
                        },
                        {
                              "q": "Chia 降る + そうだ (trông sắp mưa - nhìn mây đen): 雨が ______ そうです。",
                              "ans": "降り",
                              "explain": "Nhìn dấu hiệu đoán sắp xảy ra: bỏ ます của 降ります → 降りそうです."
                        }
                  ]
            },
            {
                  "id": "ja_n2_keigo",
                  "tierId": "ja_n2n1",
                  "title": "Hệ Thống Kính Ngữ Doanh Nghiệp (尊敬語 Tôn Kính • 謙譲語 Khiêm Nhường • 丁寧語 Lịch Sự)",
                  "tag": "Công sở & JLPT N2",
                  "formula": "Tôn kính: お + V(ます) + になる / いらっしゃる・おっしゃる・ご覧になる  |  Khiêm nhường: お + V(ます) + する / 参る・申し上げる・拝見する",
                  "usageVi": "Kỹ năng bắt buộc khi làm việc với khách hàng và cấp trên Nhật Bản: nâng hành động của đối tác lên bằng Tôn kính ngữ và hạ hành động của bản thân/công ty mình xuống bằng Khiêm nhường ngữ.",
                  "examples": [
                        {
                              "target": "先ほどお送りいただいた資料を拝見いたしました。",
                              "vi": "Tôi đã xin phép xem kỹ tài liệu mà quý vị vừa gửi lúc nãy rồi ạ. (お送りいただく + 拝見いたす)"
                        },
                        {
                              "target": "社長はただいま会議室にいらっしゃいます。",
                              "vi": "Giám đốc hiện đang có mặt tại phòng họp ạ."
                        }
                  ],
                  "mistakeVi": "Lỗi kính ngữ kép hoặc râu ông nọ cắm cằm bà kia cực nặng trong đề N2: 拝見する bản thân đã là Khiêm nhường ngữ của 見る, không nói \"お拝見します\"; và không bao giờ dùng Tôn kính ngữ (ご覧になる) cho hành động của chính mình!",
                  "drills": [
                        {
                              "q": "Động từ Tôn kính ngữ đặc biệt của 言う (ngài ấy nói, dạng lịch sự ます): 部長がそう ______。",
                              "ans": "おっしゃいました",
                              "explain": "Tôn kính ngữ của 言う là おっしゃる → quá khứ lịch sự là おっしゃいました (hoặc hiện tại おっしゃいます)."
                        },
                        {
                              "q": "Động từ Khiêm nhường ngữ đặc biệt của 見る (tôi xin xem tài liệu - không thêm いたします): 早速、企画書を ______ します。",
                              "ans": "拝見",
                              "explain": "Khiêm nhường ngữ của 見る là 拝見する (拝見します / 拝見いたします)."
                        }
                  ]
            },
            {
                  "id": "ja_n2_formal_patterns",
                  "tierId": "ja_n2n1",
                  "title": "Ngữ Pháp Văn Viết Trọng Tâm JLPT N2 (〜ざるを得ない • 〜に越したことはない • 〜にもかかわらず • 〜を踏まえて)",
                  "tag": "Trọng tâm JLPT N2",
                  "formula": "V-ない (bỏ ない) + ざるを得ない (する → せざるを得ない)  |  N / Thể thường + にもかかわらず  |  N + を踏まえて",
                  "usageVi": "Nhóm mẫu câu tần suất cao nhất trong đề Đọc hiểu và Ngữ pháp N2: diễn đạt tình thế bất đắc dĩ buộc phải làm, lời khuyên tối ưu, sự tương phản mạnh và căn cứ ra quyết định.",
                  "examples": [
                        {
                              "target": "台風が接近しているため、明日のイベントは中止せざるを得ない。",
                              "vi": "Vì bão đang tiến gần nên sự kiện ngày mai đành buộc phải hủy bỏ."
                        },
                        {
                              "target": "前回の反省を踏まえて、新しいプロジェクトの計画を見直した。",
                              "vi": "Dựa trên cơ sở rút kinh nghiệm lần trước, chúng tôi đã rà soát lại kế hoạch dự án mới."
                        }
                  ],
                  "mistakeVi": "Ngoại lệ cực hay ra thi của 〜ざるを得ない: động từ する chia thành せざるを得ない (KHÔNG nói しざるを得ない)!",
                  "drills": [
                        {
                              "q": "Chia động từ 変更する (thay đổi) với 〜ざるを得ない: 計画を変更 ______ を得ない。",
                              "ans": "せざる",
                              "explain": "Danh động từ N+する khi đi với ざるを得ない bắt buộc đổi する → せざるを得ない."
                        },
                        {
                              "q": "Điền từ hoàn thành mẫu 'mặc dù mưa lớn vẫn tổ chức': 大雨にも ______、試合は予定通り行われた。",
                              "ans": "かかわらず",
                              "explain": "〜にもかかわらず (mặc dù, bất chấp)."
                        }
                  ]
            },
            {
                  "id": "ja_n1_academic_expressions",
                  "tierId": "ja_n2n1",
                  "title": "Cấu Trúc Học Thuật & Trang Trọng JLPT N1 (〜を余儀なくされる • 〜にほかならない • 〜たりとも〜ない)",
                  "tag": "Tinh hoa JLPT N1",
                  "formula": "N (변화/変更/中止) + を余儀なくされる  |  N / 〜から + にほかならない  |  1 đơn vị nhỏ nhất + たりとも + V-ない",
                  "usageVi": "Văn phong báo chí kinh tế, bình luận học thuật và văn bản chính luận N1: sắc bén, cô đọng và giàu sức nặng lập luận.",
                  "examples": [
                        {
                              "target": "今回の成功は、チーム全員のたゆまぬ努力の結果にほかならない。",
                              "vi": "Thành công lần này không gì khác chính là kết quả từ nỗ lực không ngừng nghỉ của toàn bộ đội ngũ."
                        },
                        {
                              "target": "締め切り前は、一分たりとも無駄にはできない。",
                              "vi": "Trước giờ hạn chót, dù chỉ một phút cũng không thể lãng phí."
                        }
                  ],
                  "mistakeVi": "Trước 〜を余儀なくされる luôn là Danh từ chỉ sự thay đổi/rút lui ngoài ý muốn (変更, 中止, 閉鎖, 避難), không dùng cho các sự việc vui mừng thuận lợi.",
                  "drills": [
                        {
                              "q": "Điền cụm kết khẳng định duy nhất 'chính là vì... chứ không gì khác': 厳しく注意するのは、君の将来を思えばこそに ______ ならない。",
                              "ans": "ほか",
                              "explain": "〜にほかならない (chẳng gì khác chính là...)."
                        },
                        {
                              "q": "Điền trợ từ/cấu trúc sau 一秒 (dù chỉ 1 giây cũng không lơ là): 一秒 ______ 油断できない状況だ。",
                              "ans": "たりとも",
                              "explain": "[Số lượng tối thiểu: 一秒/一分/一人] + たりとも + Phủ định."
                        }
                  ]
            }
      ]
}};

  // Verified English Phrasal Verb roots so nouns/pronouns like "country in", "here in", "it out" are NEVER misclassified
  const VALID_PHRASAL_VERB_STEMS = new Set([
    'ask', 'back', 'blow', 'break', 'bring', 'build', 'burn', 'call', 'calm', 'carry', 'catch', 'check',
    'cheer', 'clean', 'clear', 'close', 'come', 'count', 'cross', 'cut', 'deal', 'die', 'do', 'draw',
    'dress', 'drop', 'eat', 'end', 'fall', 'figure', 'fill', 'find', 'focus', 'follow', 'get', 'give',
    'go', 'grow', 'hand', 'hang', 'head', 'help', 'hold', 'hurry', 'keep', 'kick', 'knock', 'lay',
    'lead', 'leave', 'let', 'lie', 'light', 'line', 'live', 'lock', 'log', 'look', 'make', 'mix',
    'move', 'open', 'pack', 'pass', 'pay', 'pick', 'play', 'point', 'pull', 'push', 'put', 'read',
    'rely', 'reach', 'ring', 'roll', 'run', 'save', 'see', 'send', 'set', 'settle', 'show', 'shut',
    'sign', 'sit', 'slow', 'sort', 'speak', 'speed', 'split', 'stand', 'start', 'stay', 'step', 'stick',
    'stop', 'sum', 'switch', 'take', 'talk', 'tear', 'think', 'throw', 'tidy', 'track', 'try', 'turn',
    'use', 'wait', 'wake', 'walk', 'warm', 'wash', 'watch', 'wear', 'wind', 'wipe', 'work', 'wrap', 'write'
  ]);

  const PHRASAL_PARTICLES_SET = new Set([
    'up', 'down', 'out', 'in', 'on', 'off', 'away', 'back', 'over', 'through',
    'into', 'across', 'along', 'apart', 'around', 'forward', 'aside', 'by'
  ]);

  const FIXED_PREPOSITION_MAP = {
    depend: 'depend on + N/V-ing (phụ thuộc vào)',
    rely: 'rely on + N/V-ing (dựa vào, tin cậy)',
    focus: 'focus on + N/V-ing (tập trung vào)',
    concentrate: 'concentrate on + N/V-ing (tập trung vào)',
    insist: 'insist on + N/V-ing (khăng khăng)',
    interested: 'be interested in + N/V-ing (quan tâm tới)',
    responsible: 'be responsible for + N/V-ing (chịu trách nhiệm về)',
    capable: 'be capable of + N/V-ing (có khả năng)',
    aware: 'be aware of + N (nhận thức về)',
    afraid: 'be afraid of + N/V-ing (sợ điều gì)',
    proud: 'be proud of + N/V-ing (tự hào về)',
    famous: 'be famous for + N (nổi tiếng vì)',
    similar: 'be similar to + N (tương tự với)',
    different: 'be different from + N (khác với)',
    listen: 'listen to + N (lắng nghe — bắt buộc có giới từ "to")',
    belong: 'belong to + sb/sth (thuộc về)',
    apologize: 'apologize to sb for sth/V-ing (xin lỗi ai về việc gì)',
    explain: 'explain sth to sb (giải thích điều gì cho ai)',
    participate: 'participate in + N/V-ing (tham gia vào)',
    contribute: 'contribute to + N/V-ing (đóng góp vào — "to" là giới từ)',
    look: 'look at (nhìn) • look for (tìm kiếm) • look forward to + V-ing (mong đợi)',
    order: 'order + [món ăn/hàng hóa] (không có "for") • place an order for sth (đặt đơn hàng)',
    visit: 'visit + [địa điểm/người] (ngoại động từ, không dùng giới từ "to" phía sau)',
    discuss: 'discuss + [vấn đề] (ngoại động từ, không dùng "about" phía sau)',
    ask: 'ask for sth (xin/gọi món) • ask sb to V (nhờ/yêu cầu ai làm gì)',
    pay: 'pay for sth (trả tiền cho món đồ) • pay by card / in cash (thanh toán bằng thẻ/tiền mặt)'
  };

  const CONTRACTION_NOTES = {
    "i'd": 'Dạng rút gọn của "I would" (theo sau là V nguyên mẫu: I\'d like = I would like) hoặc "I had" (theo sau là V3/ed).',
    "we'd": 'Dạng rút gọn của "we would" (+ V nguyên mẫu, diễn đạt mong muốn lịch sự) hoặc "we had" (+ V3/ed).',
    "you'd": 'Dạng rút gọn của "you would" hoặc "you had".',
    "he'd": 'Dạng rút gọn của "he would" hoặc "he had".',
    "she'd": 'Dạng rút gọn của "she would" hoặc "she had".',
    "they'd": 'Dạng rút gọn của "they would" hoặc "they had".',
    "you're": 'Dạng rút gọn của "you are" (Chủ ngữ "you" + động từ to be "are", thường đi với V-ing ở thì Hiện tại tiếp diễn).',
    "we're": 'Dạng rút gọn của "we are".',
    "they're": 'Dạng rút gọn của "they are".',
    "i'm": 'Dạng rút gọn của "I am".',
    "it's": 'Dạng rút gọn của "it is" hoặc "it has" (khác với tính từ sở hữu "its" không có dấu nháy).',
    "don't": 'Trợ động từ phủ định hiện tại đơn "do not" + V nguyên mẫu.',
    "doesn't": 'Trợ động từ phủ định ngôi thứ 3 số ít "does not" + V nguyên mẫu.',
    "didn't": 'Trợ động từ phủ định quá khứ đơn "did not" + V nguyên mẫu.',
    "can't": 'Động từ khuyết thiếu phủ định "cannot" + V nguyên mẫu.',
    "won't": 'Trợ động từ phủ định tương lai đơn "will not" + V nguyên mẫu.'
  };

  function isGenuinePhrasalVerb(w1Raw, w2Raw) {
    const w1 = String(w1Raw || '').toLowerCase().replace(/[^a-z']/g, '');
    const w2 = String(w2Raw || '').toLowerCase().replace(/[^a-z]/g, '');
    if (!w1 || !w2 || !PHRASAL_PARTICLES_SET.has(w2)) return false;
    const lem = root.TeleCore?.LemmaQuiz?.resolveEnglishLemma
      ? root.TeleCore.LemmaQuiz.resolveEnglishLemma(w1).lemma
      : w1.replace(/(ing|ed|es|s)$/i, '');
    return VALID_PHRASAL_VERB_STEMS.has(w1) || VALID_PHRASAL_VERB_STEMS.has(lem);
  }

  // Strictly analyzes ONLY `selectedText` (using `contextSentence` solely to detect syntactic role)
  function analyzeSelectionGrammarLocally(selectedText, contextSentence = '') {
    if (selectedText && typeof selectedText === 'object') {
      contextSentence = selectedText.contextSentence || selectedText.context || '';
      selectedText = selectedText.selectedText || selectedText.text || '';
    }
    const cleanSel = String(selectedText || '').replace(/\s+/g, ' ').trim();
    const cleanCtx = String(contextSentence || cleanSel).replace(/\s+/g, ' ').trim();
    const normLangFn = root.TeleCore?.LearningTracks?.normalizeLanguageId || root.TeleCore?.Schema?.normalizeStudyLang;
    const detectedOrActive = (() => {
      if (/[぀-ヿ]/.test(cleanSel)) return 'ja';
      if (/[가-힯]/.test(cleanSel)) return 'ko';
      if (/[一-鿿]/.test(cleanSel)) return 'zh';
      if (/[äöüßÄÖÜ]/.test(cleanSel)) return 'de';
      return '';
    })();
    if (detectedOrActive === 'zh') {
      const notes = [];
      let formula = 'Chủ ngữ (S) + [Thời gian / 在 + Địa điểm] + Động từ (V) + Tân ngữ (O)';
      if (/不但[\s\S]*而且/.test(cleanSel)) { formula = '不但 A，而且 B'; notes.push('Cấu trúc câu phức tăng tiến «不但…而且…» (không những... mà còn...).'); }
      if (/虽然[\s\S]*(但是|可是)/.test(cleanSel)) { formula = '虽然 A，但是 B'; notes.push('Cấu trúc câu phức chuyển ngoặt nhượng bộ «虽然…但是…» (mặc dù... nhưng...).'); }
      if (/无论[\s\S]*都/.test(cleanSel)) { formula = '无论 A，都 B'; notes.push('Cấu trúc điều kiện vô điều kiện «无论…都…» (bất luận... đều...).'); }
      if (/把/.test(cleanSel)) { formula = 'S + 把 + Tân ngữ xác định + V + Thành phần khác'; notes.push('Câu xử lý chữ «把»: đưa tân ngữ lên trước động từ để nhấn mạnh kết quả/sự thay đổi.'); }
      if (/被/.test(cleanSel)) { formula = 'Chủ thể chịu tác động + 被 (+ Tác nhân) + V + Bổ ngữ'; notes.push('Câu bị động chữ «被»: nhấn mạnh đối tượng chịu tác động và kết quả.'); }
      if (/比/.test(cleanSel)) { formula = 'A + 比 + B + Tính từ (+ 得多 / 一点儿)'; notes.push('Câu so sánh hơn chữ «比» (lưu ý không dùng 很 trước tính từ).'); }
      if (/[了过着]/.test(cleanSel)) { notes.push('Có trợ từ động thái (了 hoàn thành/thay đổi, 过 trải nghiệm, hoặc 着 duy trì trạng thái).'); }
      if (notes.length === 0) notes.push('Câu/cụm tiếng Trung tuân thủ trật tự định ngữ đứng trước danh từ (Định ngữ + 的 + Trung tâm ngữ) và trạng ngữ đứng trước động từ.');
      return { scope: 'selection', focusTarget: cleanSel, sentenceType: `Phân tích cấu trúc Tiếng Trung: «${cleanSel}»`, structureFormula: formula, grammarNotes: notes, chunks: [] };
    }
    if (detectedOrActive === 'ko') {
      const notes = [];
      let formula = 'Chủ ngữ (은/는, 이/가) + Thời gian + Địa điểm (에/에서) + Tân ngữ (을/를) + Động/Tính từ cuối câu';
      if (/기 때문에/.test(cleanSel)) { formula = 'V/A-기 때문에'; notes.push('Cấu trúc nêu nguyên nhân khách quan «-기 때문에» (vì / bởi vì).'); }
      if (/덕분에/.test(cleanSel)) { formula = 'V-(으)ㄴ 덕분에 / N 덕분에'; notes.push('Biểu đạt nguyên nhân mang kết quả tích cực đáng trân trọng «덕분에» (nhờ vào...).'); }
      if (/(어요|아요|해요|습니다|ㅂ니다)/.test(cleanSel)) { notes.push('Vị ngữ chia ở đuôi câu lịch sự chuẩn mực trong giao tiếp tiếng Hàn.'); }
      if (/(은|는|이|가|을|를|에서)/.test(cleanSel)) { notes.push('Các tiểu từ gắn sau danh từ định vị rõ Chủ đề (은/는), Chủ ngữ (이/가), Tân ngữ (을/를) và Nơi hành động (에서).'); }
      if (notes.length === 0) notes.push('Cấu trúc tiếng Hàn đặt động từ/tính từ chốt ở cuối câu (SOV) và mệnh đề định ngữ luôn đứng trước danh từ.');
      return { scope: 'selection', focusTarget: cleanSel, sentenceType: `Phân tích cấu trúc Tiếng Hàn: «${cleanSel}»`, structureFormula: formula, grammarNotes: notes, chunks: [] };
    }
    if (detectedOrActive === 'de') {
      const notes = [];
      let formula = 'Hauptsatz: Vị trí 2 là Động từ chia (V2) | Nebensatz: Động từ chia ở cuối mệnh đề';
      if (/(weil|dass|obwohl|wenn|während)/i.test(cleanSel)) { formula = '…, weil/obwohl/dass + S + … + Verb (am Ende)'; notes.push('Có liên từ phụ thuộc (Nebensatz) đẩy động từ chia xuống cuối mệnh đề phụ.'); }
      if (/(der|die|das|den|dem|des|einen|einem|einer)/i.test(cleanSel)) { notes.push('Mạo từ biến đổi theo Giống (der/die/das) và Cách (Nominativ / Akkusativ / Dativ / Genitiv).'); }
      if (notes.length === 0) notes.push('Cấu trúc tiếng Đức viết hoa mọi danh từ và giữ khung câu Satzklammer chặt chẽ.');
      return { scope: 'selection', focusTarget: cleanSel, sentenceType: `Phân tích cấu trúc Tiếng Đức: «${cleanSel}»`, structureFormula: formula, grammarNotes: notes, chunks: [] };
    }
    if (detectedOrActive === 'ja') {
      const notes = [];
      let formula = 'Chủ đề (は) + Thời gian (に) + Địa điểm (で/に) + Tân ngữ (を) + Vị ngữ cuối câu (です/ます)';
      if (/ようになる|ようになりました/.test(cleanSel)) { formula = 'V(khả năng / ない) + ようになる'; notes.push('Mẫu câu «〜ようになる» diễn tả sự thay đổi năng lực hoặc thói quen theo thời gian.'); }
      if (/なければなりません|なきゃ/.test(cleanSel)) { formula = 'V-なければならない'; notes.push('Mẫu câu biểu thị nghĩa vụ/bắt buộc phải làm việc gì.'); }
      if (/ざるを得ない/.test(cleanSel)) { formula = 'V-ない(bỏ ない) + ざるを得ない'; notes.push('Cấu trúc N2 trang trọng «〜ざるを得ない»: đành buộc phải làm dù không muốn.'); }
      if (/(ます|ました|ません|です)/.test(cleanSel)) { notes.push('Câu chia ở thể lịch sự chuẩn mực (丁寧語 です/ます).'); }
      if (notes.length === 0) notes.push('Cấu trúc tiếng Nhật theo trật tự SOV, dùng trợ từ (は, が, を, に, で) gắn sau danh từ để xác định quan hệ ngữ pháp.');
      return { scope: 'selection', focusTarget: cleanSel, sentenceType: `Phân tích cấu trúc Tiếng Nhật: «${cleanSel}»`, structureFormula: formula, grammarNotes: notes, chunks: [] };
    }

    const words = cleanSel.split(/\s+/).filter(Boolean);
    const lowerSel = cleanSel.toLowerCase();

    const lemmatizer = root.TeleCore?.LemmaQuiz?.resolveEnglishLemma;
    const firstLemmaObj = lemmatizer
      ? lemmatizer(words[0] || '')
      : { raw: words[0] || '', clean: lowerSel, lemma: lowerSel, isInflected: false, inflectionTypeVi: '' };

    const grammarNotes = [];
    const chunks = [];
    let headlineVi = '';
    let structureFormula = '';

    // Locate immediate neighbors in contextSentence to determine syntactic role accurately
    let prevToken = '';
    let nextToken = '';
    if (cleanCtx && cleanCtx.length > cleanSel.length) {
      const esc = cleanSel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const m = cleanCtx.match(new RegExp(`(?:^|\\s)([A-Za-z']+)?[^A-Za-z']*?(${esc})[^A-Za-z']*?([A-Za-z']+)?(?=\\s|[.,!?;:]|$)`, 'i'));
      if (m) {
        prevToken = (m[1] || '').toLowerCase();
        nextToken = (m[3] || '').toLowerCase();
      }
    }

    // 1. Single-word focused grammar analysis
    if (words.length === 1) {
      const wLow = lowerSel.replace(/^[^a-z']+|[^a-z']+$/g, '');
      const baseLemma = firstLemmaObj.lemma || wLow;

      if (CONTRACTION_NOTES[wLow]) {
        headlineVi = `Cấu trúc rút gọn (Contraction): «${cleanSel}»`;
        grammarNotes.push(CONTRACTION_NOTES[wLow]);
      }

      // Determine exact contextual POS & role
      const afterDeterminer = /^(a|an|the|this|that|these|those|my|your|his|her|its|our|their|some|any|each|every|no)$/.test(prevToken);
      const afterAuxBe = /^(am|is|are|was|were|be|been)$/.test(prevToken);
      const afterAuxHave = /^(have|has|had)$/.test(prevToken);
      const afterModalOrTo = /^(to|can|could|will|would|should|must|may|might|do|does|did|don't|doesn't|didn't)$/.test(prevToken);
      const afterSubjectPron = /^(i|you|he|she|it|we|they|who)$/.test(prevToken);
      const beforeDetOrObj = /^(a|an|the|my|your|his|her|our|their|this|that|him|them|me|us|it)$/.test(nextToken);

      if (wLow.endsWith('ing') && afterAuxBe) {
        headlineVi = headlineVi || `Động từ phân từ hiện tại (V-ing): «${cleanSel}» (gốc: ${baseLemma})`;
        grammarNotes.push(`Kết hợp với động từ to be «${prevToken}» phía trước tạo thành thì Tiếp diễn (${prevToken} + ${cleanSel}), diễn tả hành động đang diễn ra.`);
      } else if (wLow.endsWith('ing') && /^(in|on|at|for|of|with|without|by|about|from|after|before|to)$/.test(prevToken)) {
        headlineVi = headlineVi || `Danh động từ (Gerund V-ing): «${cleanSel}» (gốc: ${baseLemma})`;
        grammarNotes.push(`Đứng ngay sau giới từ «${prevToken}» nên động từ «${baseLemma}» bắt buộc chia dạng V-ing.`);
      } else if ((afterSubjectPron || (wLow.endsWith('s') && beforeDetOrObj && firstLemmaObj.isInflected)) && !afterDeterminer) {
        headlineVi = headlineVi || `Động từ vị ngữ trong câu: «${cleanSel}»${baseLemma !== wLow ? ` (nguyên mẫu: ${baseLemma})` : ''}`;
        if (firstLemmaObj.isInflected && firstLemmaObj.inflectionTypeVi) {
          grammarNotes.push(`Dạng chia từ: ${firstLemmaObj.inflectionTypeVi} của động từ gốc «${baseLemma}».`);
        }
        if (beforeDetOrObj) {
          grammarNotes.push(`Vai trò trong câu: Ngoại động từ làm vị ngữ, tác động trực tiếp lên tân ngữ theo sau («${nextToken}...»).`);
        } else {
          grammarNotes.push(`Vai trò trong câu: Động từ chính nối trực tiếp với chủ ngữ phía trước.`);
        }
      } else if (afterModalOrTo) {
        headlineVi = headlineVi || `Động từ nguyên mẫu: «${cleanSel}»`;
        grammarNotes.push(
          prevToken === 'to'
            ? `Đứng sau «to» tạo cụm động từ nguyên mẫu có "to" (to + ${cleanSel}).`
            : `Đứng sau trợ động từ / động từ khuyết thiếu «${prevToken}» nên giữ ở dạng nguyên mẫu không chia.`
        );
      } else if (afterAuxHave) {
        headlineVi = headlineVi || `Quá khứ phân từ (V3/ed): «${cleanSel}» (gốc: ${baseLemma})`;
        grammarNotes.push(`Đi sau trợ động từ «${prevToken}» tạo cấu trúc thì Hoàn thành (${prevToken} + V3/ed).`);
      } else if (afterDeterminer) {
        const isAdjPos = nextToken && !/^(of|in|on|at|for|to|with|by|from|and|or|but|is|was|are|were|that|which|who)$/.test(nextToken);
        if (isAdjPos) {
          headlineVi = headlineVi || `Tính từ / Bổ ngữ danh từ: «${cleanSel}»`;
          grammarNotes.push(`Đứng sau từ hạn định «${prevToken}» và trước «${nextToken}» để bổ nghĩa trực tiếp cho danh từ.`);
        } else {
          headlineVi = headlineVi || `Danh từ hạt nhân: «${cleanSel}»${baseLemma !== wLow ? ` (số ít: ${baseLemma})` : ''}`;
          grammarNotes.push(`Đứng sau từ hạn định «${prevToken}», đóng vai trò hạt nhân của cụm danh từ.`);
        }
      } else if (wLow.endsWith('ly') && wLow.length > 4) {
        headlineVi = headlineVi || `Trạng từ (Adverb -ly): «${cleanSel}»`;
        grammarNotes.push(`Trạng từ đuôi "-ly" dùng để bổ nghĩa mức độ/cách thức cho động từ hoặc tính từ đi kèm.`);
      } else {
        headlineVi = headlineVi || `Phân tích từ «${cleanSel}»${firstLemmaObj.isInflected ? ` (từ gốc: ${baseLemma})` : ''}`;
        if (firstLemmaObj.isInflected && firstLemmaObj.inflectionTypeVi) {
          grammarNotes.push(`Hình thái từ: ${firstLemmaObj.inflectionTypeVi} của «${baseLemma}».`);
        } else {
          grammarNotes.push(`Từ nguyên mẫu «${baseLemma}» đặt trong ngữ cảnh hiện tại.`);
        }
      }

      if (FIXED_PREPOSITION_MAP[baseLemma]) {
        structureFormula = FIXED_PREPOSITION_MAP[baseLemma];
        grammarNotes.push(`Cấu trúc & giới từ đi kèm: ${FIXED_PREPOSITION_MAP[baseLemma]}.`);
      }

      // Check if this single word forms a phrasal verb with immediate next/prev particle in context
      if (nextToken && isGenuinePhrasalVerb(wLow, nextToken)) {
        chunks.push({ phrase: `${cleanSel} ${nextToken}`, tag: 'Phrasal Verb trong câu', cefr: 'B1' });
      } else if (prevToken && isGenuinePhrasalVerb(prevToken, wLow)) {
        chunks.push({ phrase: `${prevToken} ${cleanSel}`, tag: 'Phrasal Verb trong câu', cefr: 'B1' });
      }
    } else {
      // 2. Short phrase / multi-word selection (2+ words): analyze ONLY the selected phrase!
      headlineVi = `Cấu trúc cụm từ được chọn: «${cleanSel}»`;

      for (const tok of words) {
        const lowT = tok.toLowerCase().replace(/^[^a-z']+|[^a-z']+$/g, '');
        if (CONTRACTION_NOTES[lowT]) {
          grammarNotes.push(`«${tok}»: ${CONTRACTION_NOTES[lowT]}`);
        }
      }

      if (/\bwould\s+(love|like|prefer)\s+to\s+[a-z]+/i.test(cleanSel) || /\b'd\s+(love|like|prefer)\s+to\s+[a-z]+/i.test(cleanSel)) {
        structureFormula = "S + would ('d) love / like + to V nguyên mẫu";
        grammarNotes.push('Cấu trúc «would love/like + to V» dùng để bày tỏ mong muốn hoặc lời mời một cách lịch sự, tự nhiên hơn "want to".');
      }
      if (/\b(where|what|how|why|when|who|whether|if)\s+[a-z']+\s+(am|is|are|was|were|have|has|can|will|'re|'ve|'ll|[a-z]+)/i.test(cleanSel)) {
        grammarNotes.push('Mệnh đề danh từ gián tiếp (Embedded Wh-Clause): giữ nguyên trật tự khẳng định «Từ để hỏi + S + V» (KHÔNG đảo trợ động từ như câu hỏi trực tiếp).');
      }
      if (/\b(am|is|are|was|were|'m|'re|'s)\s+[a-z]+ing\b/i.test(cleanSel)) {
        grammarNotes.push('Cấu trúc Tiếp diễn (be + V-ing) diễn tả hành động đang diễn ra quanh thời điểm nói.');
      }
      if (/\b(have|has|had|'ve)\s+(been\s+)?[a-z]+(ed|en|wn|nt|pt)\b/i.test(cleanSel)) {
        grammarNotes.push('Cấu trúc Hoàn thành (have/has/had + V3/ed) nhấn mạnh kết quả hoặc quá trình tích lũy.');
      }
      if (/\bto\s+[a-z]{3,}\b/i.test(cleanSel) && !/\blook forward to\b|\bused to\b/i.test(cleanSel)) {
        grammarNotes.push('Cấu trúc động từ nguyên mẫu có "to" (to-infinitive) bổ nghĩa mục đích hoặc làm tân ngữ cho động từ đứng trước.');
      }

      // Detect genuine phrasal verbs strictly INSIDE `cleanSel`
      for (let i = 0; i < words.length - 1; i++) {
        const w1 = words[i].replace(/[^\p{L}']/gu, '');
        const w2 = words[i + 1].replace(/[^\p{L}]/gu, '');
        if (isGenuinePhrasalVerb(w1, w2)) {
          const cand = `${w1} ${w2}`;
          if (!chunks.some((c) => c.phrase.toLowerCase() === cand.toLowerCase())) {
            chunks.push({ phrase: cand, tag: 'Phrasal Verb', cefr: 'B1' });
          }
        }
      }

      // Check fixed preposition rules for stems inside the phrase
      for (const tok of words) {
        const stem = lemmatizer ? lemmatizer(tok).lemma : tok.toLowerCase();
        if (FIXED_PREPOSITION_MAP[stem] && !structureFormula) {
          structureFormula = FIXED_PREPOSITION_MAP[stem];
          grammarNotes.push(`Quy tắc đi kèm của «${stem}»: ${FIXED_PREPOSITION_MAP[stem]}.`);
          break;
        }
      }

      if (grammarNotes.length === 0) {
        if (words.length <= 4 && isGenuinePhrasalVerb(words[0], words[1])) {
          structureFormula = `${firstLemmaObj.lemma || words[0].toLowerCase()} + ${words.slice(1).join(' ')}`;
          grammarNotes.push(`Cụm động từ (Phrasal Verb): kết hợp động từ «${firstLemmaObj.lemma || words[0]}» và tiểu từ «${words[1]}» tạo nét nghĩa giao tiếp tự nhiên.`);
        } else {
          grammarNotes.push(`Cụm từ gồm ${words.length} từ đóng vai trò một đơn vị ngữ nghĩa trực tiếp trong câu.`);
        }
      }
    }

    return {
      scope: 'selection',
      focusTarget: cleanSel,
      sentenceType: headlineVi,
      structureFormula,
      grammarNotes,
      chunks: chunks.slice(0, 4)
    };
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

  // ============================================================================
  // PHÂN HỆ 4: ENRICH 7-BLOCK PEDAGOGY & COMMITTED OUTPUT GRAMMAR CONTROLLER
  // ============================================================================
  const MASTERY_STORAGE_KEY = 'teleGrammarMasteryV1';
  const TOPIC_DEADLINE_MS = 72 * 60 * 60 * 1000;       // 72 hours per topic
  const TIER_DEADLINE_MS = 25 * 24 * 60 * 60 * 1000;   // 25 days per proficiency tier
  const PERIODIC_RECALL_MS = 3 * 24 * 60 * 60 * 1000;  // 3 days periodic recall

  // Curated wrong-vs-right pairs & 5-second mnemonics for high-frequency topics, plus smart language-aware enricher for all 60 topics
  const TOPIC_PEDAGOGY_EXTRAS = {
    en_a1_present_simple: {
      essence10s: 'Dùng khi nói về một "vòng lặp ổn định" (thói quen lặp đi lặp lại, lịch tàu xe cố định) hoặc một sự thật không đổi theo thời gian.',
      mnemonic5s: 'I / You / We / They giữ nguyên V — He / She / It nhớ thêm s/es; hỏi & phủ định gọi ngay Do / Does về đưa V lại nguyên hình!',
      wrongEx: 'She is work in a bank and she don\'t drink coffee.',
      rightEx: 'She works in a bank and she doesn\'t drink coffee.',
      extraScenario: { role: 'Phản xạ bản xứ', target: 'The last metro train leaves at 11:30 PM every night.', vi: 'Chuyến tàu điện cuối cùng rời ga lúc 11:30 mỗi đêm.' },
      extraDrill: { q: 'Water ______ (boil) at 100 degrees Celsius.', ans: 'boils', explain: 'Chân lý khoa học + danh từ không đếm được "Water" chia số ít → boils.' }
    },
    en_a1_present_cont: {
      essence10s: 'Chụp lại một "khung hình đang chuyển động" ngay khoảnh khắc nói hoặc một kế hoạch cá nhân đã chốt giờ/địa điểm.',
      mnemonic5s: 'Đủ bộ đôi "to be (am/is/are) + V-ing" mới thành Tiếp diễn; gặp động từ chỉ cảm xúc/nhận thức (know, want, need) thì đứng yên không thêm -ing!',
      wrongEx: 'I am knowing the answer right now.',
      rightEx: 'I know the answer right now.',
      extraScenario: { role: 'Phản xạ bản xứ', target: 'Hold on, I am sharing my screen with everyone now.', vi: 'Chờ chút nhé, mình đang chia sẻ màn hình với mọi người ngay đây.' },
      extraDrill: { q: 'Listen! Someone ______ (knock) on the front door.', ans: 'is knocking', explain: 'Dấu hiệu "Listen!" + đại từ bất định "Someone" chia số ít → is knocking.' }
    },
    en_a1_there_modals: {
      essence10s: 'Dùng "There is/are" để mở đầu giới thiệu sự xuất hiện của vật/người tại một nơi chốn; dùng "can/should" gắn sắc thái khả năng hoặc lời khuyên trực tiếp trước V nguyên mẫu.',
      mnemonic5s: 'Đầu câu tiếng Việt có chữ "Có..." ở nơi nào → gọi "There is/are" (cấm gọi Have!); sau Can / Should / Must động từ luôn nguyên vẹn!',
      wrongEx: 'Have many students in the library today, so you should to arrive early.',
      rightEx: 'There are many students in the library today, so you should arrive early.',
      extraScenario: { role: 'Phản xạ bản xứ', target: 'There is a power outlet right under your desk — you can plug in there.', vi: 'Có ổ cắm điện ngay dưới bàn của bạn đấy — bạn có thể cắm sạc ở đó.' },
      extraDrill: { q: '______ there enough time to review the slides before 2 PM?', ans: 'Is', explain: '"time" không đếm được → đảo Is lên trước there.' }
    },
    zh_hsk1_svo_time_place: {
      essence10s: 'Tiếng Trung sắp xếp câu theo nguyên tắc "Bối cảnh trước — Hành động sau": Ai + Khi nào + Ở đâu + Làm gì!',
      mnemonic5s: 'Người + Thời gian + 在 (Ở đâu) + Động từ: Cứ nhớ "xếp xong thời gian và địa điểm rồi mới được ra tay hành động"!',
      wrongEx: '我学习汉语在图书馆每天早上。',
      rightEx: '我每天早上在图书馆学习汉语。',
      extraScenario: { role: 'Phản xạ bản xứ', target: '我们明天下午两点在公司会议室见面。', vi: 'Hai giờ chiều mai chúng ta gặp nhau ở phòng họp công ty nhé.' },
      extraDrill: { q: 'Điền cụm địa điểm đúng chỗ: 爸爸每天晚上 ______ 看新闻。(ở nhà = 在家)', ans: '在家', explain: 'Cụm địa điểm 在家 bắt buộc đặt trước động từ 看新闻.' }
    },
    ko_t1_sov_endings: {
      essence10s: 'Tiếng Hàn là ngôn ngữ "Động từ chốt sổ cuối câu (S-O-V)": Chủ ngữ mở đầu, tân ngữ ở giữa, và động từ/tính từ đã chia đuôi lịch sự luôn đứng cuối cùng.',
      mnemonic5s: 'Nguyên âm sáng ㅏ / ㅗ đi với -아요; tất cả nguyên âm còn lại đi với -어요; 하다 luôn biến hình thành 해요!',
      wrongEx: '저는 마셔요 커피를 매일 아침.',
      rightEx: '저는 매일 아침 커피를 마셔요.',
      extraScenario: { role: 'Phản xạ bản xứ', target: '저는 주말마다 공원에서 자전거를 타요.', vi: 'Cứ mỗi cuối tuần tôi lại đạp xe ở công viên.' },
      extraDrill: { q: 'Chia đuôi lịch sự thân mật (-아요/어요) của 공부하다: 매일 한국어를 ______.', ans: '공부해요', explain: 'Động từ đuôi 하다 luôn chia thành 해요 → 공부해요.' }
    },
    de_a1_gender_v2: {
      essence10s: 'Trái tim của câu trần thuật tiếng Đức là quy tắc V2: Dù bạn đưa Thời gian hay Nơi chốn lên đầu câu, Động từ đã chia BẮT BUỘC đóng đinh ở Vị trí số 2!',
      mnemonic5s: 'Động từ là "ngôi sao vị trí số 2" — hễ đẩy trạng ngữ lên số 1 thì Chủ ngữ phải lùi ngay ra số 3 nhường ghế cho Động từ!',
      wrongEx: 'Jeden Morgen ich trinke eine Tasse Kaffee.',
      rightEx: 'Jeden Morgen trinke ich eine Tasse Kaffee.',
      extraScenario: { role: 'Phản xạ bản xứ', target: 'Heute Nachmittag arbeiten wir gemeinsam im Büro.', vi: 'Chiều nay chúng tôi làm việc cùng nhau tại văn phòng.' },
      extraDrill: { q: 'Đặt đúng động từ V2 + chủ ngữ: Am Wochenende ______ (fahren / wir) nach Berlin.', ans: 'fahren wir', explain: 'Am Wochenende ở vị trí 1 → động từ fahren đứng vị trí 2 rồi mới đến chủ ngữ wir.' }
    },
    ja_n5_desu_particles1: {
      essence10s: 'Trong tiếng Nhật, các Trợ từ (は・の・も・を・に・で) đi NGAY SAU danh từ như những chiếc "nhãn dán vai trò" để báo cho người nghe biết từ đó là Chủ đề, Sở hữu hay Tân ngữ.',
      mnemonic5s: 'Danh từ đi trước, Trợ từ khóa đuôi — は nêu chủ đề (đọc là WA), の nối "của" ngược từ lớn tới nhỏ, です lịch sự chốt cuối câu!',
      wrongEx: '私のはベトナムの留学生です。',
      rightEx: '私はベトナムの留学生です。',
      extraScenario: { role: 'Phản xạ bản xứ', target: 'こちらは私の同僚の田中さんです。', vi: 'Vị này là anh Tanaka, đồng nghiệp của tôi.' },
      extraDrill: { q: 'Điền trợ từ sở hữu nối hai danh từ: これは日本語 ______ 辞書です。', ans: 'の', explain: 'Danh từ 1 + の + Danh từ 2 (từ điển tiếng Nhật).' }
    }
  };

  function enrichTopicTo7Blocks(tp, langId) {
    const ex = TOPIC_PEDAGOGY_EXTRAS[tp.id] || {};
    const essence10s = tp.essence10s || ex.essence10s || tp.usageVi || '';

    // Build 5-second mnemonic tailored to the topic formula & mistake warning
    let mnemonic5s = tp.mnemonic5s || ex.mnemonic5s || '';
    if (!mnemonic5s) {
      const shortFormula = String(tp.formula || '').split('|')[0].trim();
      mnemonic5s = `Khóa chặt khung «${shortFormula}» — kiểm tra ngay dấu hiệu ngữ cảnh trước khi đặt bút để không mắc bẫy chuyển ngữ từng từ từ tiếng Việt!`;
    }

    // Build 3 distinct real-world scenarios (Đời sống, Công việc/Học tập, Phản xạ bản xứ)
    const baseEx = Array.isArray(tp.examples) ? tp.examples : [];
    const fallbackThird = ex.extraScenario || (tp.drills?.[0]
      ? {
          role: 'Phản xạ thực chiến',
          target: String(tp.drills[0].q || '').replace(/_{2,}\s*(\([^)]*\))?/, tp.drills[0].ans || '').replace(/^[^:]+:\s*/, '').trim(),
          vi: tp.drills[0].explain || 'Ứng dụng trực tiếp cấu trúc trong phản xạ giao tiếp.'
        }
      : { role: 'Phản xạ bản xứ', target: baseEx[0]?.target || '', vi: baseEx[0]?.vi || '' });

    const scenarios = [
      { role: '🏡 Tình huống 1 · Đời sống thường nhật', target: baseEx[0]?.target || '', vi: baseEx[0]?.vi || '' },
      { role: '💼 Tình huống 2 · Công việc & Học tập', target: baseEx[1]?.target || baseEx[0]?.target || '', vi: baseEx[1]?.vi || baseEx[0]?.vi || '' },
      { role: `⚡ Tình huống 3 · ${fallbackThird.role || 'Phản xạ bản xứ'}`, target: fallbackThird.target, vi: fallbackThird.vi }
    ].filter((s) => s.target);

    // Extract concrete Wrong vs Right pair from mistakeVi or curated extras
    let wrongEx = tp.wrongExample || ex.wrongEx || '';
    let rightEx = tp.rightExample || ex.rightEx || '';
    if (!wrongEx || !rightEx) {
      const mStr = String(tp.mistakeVi || '');
      const saiMatch = mStr.match(/SAI:\s*["“„「]?([^"”‟」→)]+)["”‟」]?/i);
      const dungMatch = mStr.match(/ĐÚNG:\s*["“„「]?([^"”‟」)]+)["”‟」]?/i);
      if (saiMatch && !wrongEx) wrongEx = saiMatch[1].trim();
      if (dungMatch && !rightEx) rightEx = dungMatch[1].trim();
      if (!rightEx) rightEx = baseEx[0]?.target || '';
      if (!wrongEx) wrongEx = `Dịch từng chữ theo trật tự tiếng Việt mà bỏ sót quy tắc: ${String(tp.formula || '').split('|')[0].trim()}`;
    }

    // Ensure at least 3 interactive quick micro-drills
    const baseDrills = Array.isArray(tp.drills) ? [...tp.drills] : [];
    if (baseDrills.length < 3) {
      if (ex.extraDrill) {
        baseDrills.push(ex.extraDrill);
      } else if (baseEx[0]?.target) {
        // Auto-generate a 3rd quick cloze drill from the native example!
        const sent = String(baseEx[0].target).trim();
        if (langId === 'en' || langId === 'de') {
          const toks = sent.replace(/[.!?]+$/, '').split(/\s+/);
          const pickIdx = Math.min(toks.length - 1, Math.max(1, Math.floor(toks.length / 2)));
          const ansWord = toks[pickIdx].replace(/[,;]/g, '');
          const cloze = toks.map((w, i) => (i === pickIdx ? '______' : w)).join(' ') + '.';
          baseDrills.push({
            q: `Hoàn thành câu thực tế (${baseEx[0].vi}): ${cloze}`,
            ans: ansWord,
            explain: `Câu gốc chuẩn bản xứ: «${sent}».`
          });
        } else {
          const cleanCjk = sent.replace(/[。！？.!?]+$/, '');
          const sliceLen = Math.min(2, Math.max(1, Math.floor(cleanCjk.length / 4)));
          const midStart = Math.max(1, Math.floor(cleanCjk.length / 2) - 1);
          const ansChunk = cleanCjk.slice(midStart, midStart + sliceLen);
          const cloze = cleanCjk.slice(0, midStart) + ' ______ ' + cleanCjk.slice(midStart + sliceLen) + '。';
          baseDrills.push({
            q: `Điền từ hoàn thiện câu mẫu (${baseEx[0].vi}): ${cloze}`,
            ans: ansChunk,
            explain: `Câu gốc chuẩn bản xứ: «${sent}».`
          });
        }
      }
    }

    return {
      ...tp,
      essence10s,
      mnemonic5s,
      scenarios,
      wrongExample: wrongEx,
      rightExample: rightEx,
      drills: baseDrills.slice(0, 3)
    };
  }

  function buildColorCodedFormulaDom(formulaStr) {
    const branches = String(formulaStr || '').split(/\s*\|\s*/).filter(Boolean);
    return el('div', { className: 'tele-formula-branches' },
      branches.map((br) => {
        const parts = br.split(/\s*\+\s*/);
        const row = el('div', { className: 'tele-formula-chip-row' });
        parts.forEach((pt, idx) => {
          const clean = pt.trim();
          let tone = 'neutral';
          if (/^(?:\(\+\)|\(\-\)|\(\?\))?\s*(?:S|Chủ ngữ|A|O|Nơi chốn)\b/i.test(clean)) tone = 'subj';
          else if (/\b(?:V|V-ing|V2|V3|am|is|are|do|does|did|have|has|had|will|would|can|should|be|Modal|Động từ|是|有|ます|です|아요|어요)\b/i.test(clean)) tone = 'verb';
          else if (/\b(?:把|被|比|了|过|着|吗|呢|은|는|이|가|을|를|에|에서|は|が|を|に|で|へ|weil|dass|wenn|obwohl|der|die|das|den|dem)\b/i.test(clean)) tone = 'particle';
          else tone = 'comp';
          row.appendChild(el('span', { className: `tele-formula-seg seg-${tone}`, text: clean }));
          if (idx < parts.length - 1) {
            row.appendChild(el('span', { className: 'tele-formula-plus', text: '+' }));
          }
        });
        return row;
      })
    );
  }

  function formatDeadlineRemaining(deadlineMs, nowMs = Date.now()) {
    const diff = Number(deadlineMs || 0) - nowMs;
    if (diff <= 0) return { overdue: true, text: 'Đã quá hạn cam kết!' };
    const totalMins = Math.floor(diff / 60000);
    const days = Math.floor(totalMins / (60 * 24));
    const hours = Math.floor((totalMins % (60 * 24)) / 60);
    const mins = totalMins % 60;
    if (days >= 1) return { overdue: false, text: `Còn ${days} ngày ${hours} giờ` };
    return { overdue: false, text: `Còn ${hours} giờ ${mins} phút` };
  }

  function openHonorCertificateModal({ langMeta, tierObj, certRecord, userProfile }) {
    const existing = document.getElementById('teleHonorCertBackdrop');
    if (existing) existing.remove();

    const learnerName = String(userProfile?.displayName || userProfile?.fullName || 'Học viên Tele Language').trim();
    const mascotId = root.TeleCore?.Mascot?.resolveActiveMascotVariant?.(userProfile) || userProfile?.mascotId || 'puff';
    const issuedDate = new Date(certRecord?.certifiedAt || Date.now()).toLocaleDateString('vi-VN', {
      day: '2-digit', month: '2-digit', year: 'numeric'
    });
    const scoreStr = `${certRecord?.score10 ?? 8.5} / 10`;

    const confettiColors = ['#F59E0B', '#10B981', '#3B82F6', '#EC4899', '#8B5CF6', '#F97316'];
    const confettiLayer = el('div', { className: 'tele-cert-confetti-layer', 'aria-hidden': 'true' },
      Array.from({ length: 44 }, (_, i) => {
        const left = Math.round((i / 44) * 100);
        const delay = ((i % 9) * 0.14).toFixed(2);
        const dur = (2.4 + (i % 5) * 0.35).toFixed(2);
        const bg = confettiColors[i % confettiColors.length];
        return el('span', {
          className: 'tele-confetti-piece',
          style: `left:${left}%;background:${bg};animation-delay:${delay}s;animation-duration:${dur}s;`
        });
      })
    );

    const mascotBox = el('div', { className: 'tele-cert-mascot-stage' });
    if (root.TeleCore?.Mascot?.mountMascot) {
      root.TeleCore.Mascot.mountMascot(mascotBox, {
        variant: mascotId,
        expression: 'happy',
        size: 104,
        outfitId: userProfile?.equippedOutfit || 'crown',
        bounceOnClick: true,
        soundOnClick: true
      });
      try { root.TeleCore.Mascot.playStudyCompleteChime?.(); } catch {}
    } else {
      mascotBox.textContent = '🏆';
    }

    const printCertificate = () => {
      const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const html = `<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"/><title>Chứng Chỉ Vinh Danh - ${esc(tierObj.title)}</title>
      <style>
        body { font-family: "Georgia", "Noto Serif", "Segoe UI", serif; background: #FFFDF7; color: #1E293B; display:flex; justify-content:center; padding:32px; }
        .cert-frame { width: 780px; padding: 42px 48px; border: 8px double #D97706; border-radius: 18px; background: radial-gradient(circle at top, #FFFBEB, #FFFFFF 70%); text-align: center; box-shadow: 0 12px 32px rgba(0,0,0,0.08); }
        .kicker { font-family: sans-serif; font-size: 12px; font-weight: 800; letter-spacing: 0.16em; color: #B45309; text-transform: uppercase; }
        h1 { font-size: 30px; color: #92400E; margin: 10px 0 6px; }
        .recipient { font-size: 28px; font-weight: bold; color: #0F172A; border-bottom: 2px solid #F59E0B; display: inline-block; padding: 4px 28px; margin: 14px 0; }
        .course { font-size: 20px; font-weight: bold; color: #047857; margin: 10px 0; font-family: sans-serif; }
        .meta { display: flex; justify-content: space-around; margin-top: 32px; font-family: sans-serif; font-size: 13.5px; color: #475569; border-top: 1px solid #FDE68A; padding-top: 18px; }
        @media print { body { padding: 0; background: #fff; } .no-print { display: none; } }
      </style></head><body>
        <div class="cert-frame">
          <div class="kicker">TELE LANGUAGE ACADEMY • CHỨNG NHẬN CAM KẾT ĐẦU RA</div>
          <h1>CHỨNG CHỈ VINH DANH NGỮ PHÁP</h1>
          <p style="font-family:sans-serif;font-size:14px;color:#64748B;">Trân trọng chứng nhận học viên</p>
          <div class="recipient">${esc(learnerName)}</div>
          <p style="font-family:sans-serif;font-size:14.5px;line-height:1.6;">Đã vượt qua hệ thống bài thi cam kết đầu ra nghiêm ngặt và hoàn thành xuất sắc cấp độ:</p>
          <div class="course">${esc(langMeta.nameVi.toUpperCase())} — ${esc(tierObj.badge)}: ${esc(tierObj.title)}</div>
          <p style="font-family:sans-serif;font-size:15px;font-weight:700;color:#B45309;">Điểm Thi Tổng Kết Cấp Độ: ${esc(scoreStr)}${certRecord?.onTime ? ' • 🔥 Chiến Binh Kỷ Luật Đúng Hạn' : ''}</p>
          <div class="meta">
            <div><b>Ngày cấp:</b> ${esc(issuedDate)}</div>
            <div><b>Hệ thống khảo thí:</b> Tele Language v1.0</div>
            <div><b>Chứng thực:</b> Lee Quang Thang</div>
          </div>
          <div class="no-print" style="margin-top:22px;"><button onclick="window.print()" style="padding:10px 20px;border-radius:10px;border:none;background:#D97706;color:#fff;font-weight:700;cursor:pointer;">🖨️ In / Lưu PDF Chứng Chỉ (A4)</button></div>
        </div>
      </body></html>`;
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      window.open(url, '_blank', 'noopener');
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    };

    const backdrop = el('div', {
      id: 'teleHonorCertBackdrop',
      className: 'tele-honor-cert-backdrop',
      onClick: (ev) => { if (ev.target === backdrop) backdrop.remove(); }
    }, [
      el('div', { className: 'tele-honor-cert-modal' }, [
        confettiLayer,
        el('button', {
          type: 'button',
          className: 'tele-cert-close-btn',
          text: '✕',
          onClick: () => backdrop.remove()
        }),
        el('div', { className: 'tele-cert-gold-kicker', text: '🎖️ TELE LANGUAGE • CHỨNG CHỈ VINH DANH ĐẦU RA' }),
        mascotBox,
        el('h2', { className: 'tele-cert-heading', text: 'Chúc Mừng Chinh Phục Cấp Độ!' }),
        el('div', { className: 'tele-cert-learner-name', text: learnerName }),
        el('p', { className: 'tele-cert-desc', text: `Đã hoàn thành toàn bộ chuyên đề và vượt qua Kỳ Thi Tổng Kết Cấp Độ môn Ngữ pháp ${langMeta.nameVi}:` }),
        el('div', { className: 'tele-cert-tier-banner', text: `${tierObj.badge} • ${tierObj.title}` }),
        el('div', { className: 'tele-cert-stats-row' }, [
          el('span', { className: 'pill-badge amber', text: `🏆 Điểm Tổng Kết: ${scoreStr}` }),
          el('span', { className: 'pill-badge emerald', text: `📅 Ngày cấp: ${issuedDate}` }),
          certRecord?.onTime
            ? el('span', { className: 'pill-badge coral', text: '🔥 Chiến Binh Kỷ Luật (Trước Hạn)' })
            : null
        ]),
        el('div', { style: 'display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px;position:relative;z-index:2;' }, [
          el('button', {
            type: 'button',
            className: 'emerald-action-btn',
            text: '🖨️ In / Lưu Chứng Chỉ PDF (A4)',
            onClick: printCertificate
          }),
          el('button', {
            type: 'button',
            className: 'outline-action-btn',
            text: '🚀 Tiếp Tục Chinh Phục Bậc Mới →',
            onClick: () => backdrop.remove()
          })
        ])
      ])
    ]);

    document.body.appendChild(backdrop);
  }

  function createGrammarHubController({ getUserProfile, onToggleMastered, onRunSentenceAnalyzer, speakText, onAwardXp }) {
    let rootMount = null;
    let activeLang = 'en';
    let activeTierId = '';
    let searchKeyword = '';
    let activeTab = 'curriculum';
    let activeExamSession = null; // { exam, topic, tierObj }
    let activeRunnerHandle = null;
    let cachedExamStore = { attempts: {}, drafts: {}, generatedExams: {} };
    let masteryStore = null;
    let drillInputsState = {};

    function resolveLang(p) {
      const normFn = root.TeleCore?.LearningTracks?.normalizeLanguageId || root.TeleCore?.Schema?.normalizeStudyLang;
      const id = typeof normFn === 'function' ? normFn(p?.studyLanguage || 'en') : String(p?.studyLanguage || 'en').toLowerCase();
      return GRAMMAR_CURRICULUM[id] ? id : 'en';
    }

    function speakNeural(text, rate = 0.96, lang = 'en') {
      const langMeta = root.TeleCore?.LearningTracks?.getLanguageMeta?.(lang);
      const locale = langMeta?.ttsLang || lang;
      if (root.TeleCore?.VoiceStudio?.speak) {
        root.TeleCore.VoiceStudio.speak(text, { lang: locale, rate, allowHumanDictWord: false });
      } else {
        speakText?.(text, rate, locale);
      }
    }

    async function loadMasteryStore() {
      const ensureFn = root.TeleCore?.Schema?.ensureValidGrammarMasteryStore;
      let raw = null;
      if (root.TeleCore?.Storage?.safeStorageGet) {
        const res = await root.TeleCore.Storage.safeStorageGet([MASTERY_STORAGE_KEY]);
        raw = res?.[MASTERY_STORAGE_KEY];
      } else if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        const res = await chrome.storage.local.get([MASTERY_STORAGE_KEY]);
        raw = res?.[MASTERY_STORAGE_KEY];
      }
      masteryStore = ensureFn ? ensureFn(raw) : (raw || { languages: {}, updatedAt: Date.now() });
      return masteryStore;
    }

    async function saveMasteryStore() {
      if (!masteryStore) return;
      masteryStore.updatedAt = Date.now();
      if (root.TeleCore?.Storage?.safeStorageSet) {
        await root.TeleCore.Storage.safeStorageSet({ [MASTERY_STORAGE_KEY]: masteryStore });
      } else if (typeof chrome !== 'undefined' && chrome.storage?.local) {
        await chrome.storage.local.set({ [MASTERY_STORAGE_KEY]: masteryStore });
      }
      root.TeleCore?.Portability?.syncCoreProgressToCloud?.().catch(() => {});
    }

    function getLangSlot(langId = activeLang) {
      if (!masteryStore) {
        const defFn = root.TeleCore?.Schema?.createDefaultGrammarMasteryStore;
        masteryStore = defFn ? defFn() : { languages: {}, updatedAt: Date.now() };
      }
      if (!masteryStore.languages[langId]) {
        masteryStore.languages[langId] = {
          lang: langId,
          placementCompleted: false,
          placementSkipped: false,
          placementScore: 0,
          placementTotal: 20,
          placementTierIndex: 0,
          unlockedTierIndex: 0,
          certifiedTiers: {},
          unlockedTopicIds: [],
          passedTopics: {},
          topicDeadlines: {},
          tierDeadlines: {},
          disciplineBadges: [],
          overdueResets: {},
          lastPeriodicRecallAt: 0,
          nextPeriodicRecallAt: 0,
          periodicRecallHistory: [],
          updatedAt: Date.now()
        };
      }
      return masteryStore.languages[langId];
    }

    function ensureUnlockedDeadlinesInitialized(langId = activeLang) {
      const slot = getLangSlot(langId);
      if (!slot.placementCompleted) return false;
      const langData = GRAMMAR_CURRICULUM[langId] || GRAMMAR_CURRICULUM.en;
      const now = Date.now();
      let dirty = false;

      // Ensure Tier 0 and Topic 0 are always unlocked once onboarding is completed
      const firstTier = langData.tiers[0];
      const firstTopic = langData.topics[0];
      if (firstTier && !slot.tierDeadlines[firstTier.id]) {
        slot.tierDeadlines[firstTier.id] = now + TIER_DEADLINE_MS;
        dirty = true;
      }
      if (firstTopic && !slot.unlockedTopicIds.includes(firstTopic.id)) {
        slot.unlockedTopicIds.push(firstTopic.id);
        dirty = true;
      }
      if (firstTopic && !slot.topicDeadlines[firstTopic.id]) {
        slot.topicDeadlines[firstTopic.id] = now + TOPIC_DEADLINE_MS;
        dirty = true;
      }

      // Ensure every unlocked tier has its first topic unlocked & deadline initialized
      for (let tIdx = 0; tIdx <= Math.min(slot.unlockedTierIndex, langData.tiers.length - 1); tIdx++) {
        const tr = langData.tiers[tIdx];
        if (!tr) continue;
        if (!slot.tierDeadlines[tr.id]) {
          slot.tierDeadlines[tr.id] = now + TIER_DEADLINE_MS;
          dirty = true;
        }
        const tierTopics = langData.topics.filter((x) => x.tierId === tr.id);
        if (tierTopics[0] && !slot.unlockedTopicIds.includes(tierTopics[0].id)) {
          slot.unlockedTopicIds.push(tierTopics[0].id);
          dirty = true;
        }
        for (const tp of tierTopics) {
          if (slot.unlockedTopicIds.includes(tp.id) && !slot.topicDeadlines[tp.id]) {
            slot.topicDeadlines[tp.id] = now + TOPIC_DEADLINE_MS;
            dirty = true;
          }
        }
      }

      // Initialize 3-day periodic recall schedule once at least 1 topic is passed
      const passedCount = Object.keys(slot.passedTopics || {}).filter((k) => slot.passedTopics[k]?.passed).length;
      if (passedCount > 0 && !slot.nextPeriodicRecallAt) {
        slot.lastPeriodicRecallAt = now;
        slot.nextPeriodicRecallAt = now + PERIODIC_RECALL_MS;
        dirty = true;
      }
      if (dirty) slot.updatedAt = now;
      return dirty;
    }

    async function grantXpSafe(amount) {
      const xp = Math.max(5, Math.round(Number(amount) || 20));
      if (typeof onAwardXp === 'function') {
        await onAwardXp(xp);
      } else if (root.TeleCore?.Storage?.safeStorageGet && root.TeleCore?.Adaptive?.awardXp) {
        const st = await root.TeleCore.Storage.safeStorageGet(['userLearningProfile']);
        const nextP = root.TeleCore.Adaptive.awardXp(st.userLearningProfile, xp);
        await root.TeleCore.Storage.safeStorageSet({ userLearningProfile: nextP });
      }
    }

    async function syncPassedTopicToProfileMastered(topicId) {
      if (typeof onToggleMastered === 'function') {
        const p = getUserProfile?.() || {};
        const set = new Set(Array.isArray(p.masteredGrammarIds) ? p.masteredGrammarIds : []);
        if (!set.has(topicId)) {
          await onToggleMastered(topicId);
        }
      }
    }

    async function refreshExamStore() {
      if (root.TeleCore?.GrammarExamRunner?.readExamStore) {
        cachedExamStore = await root.TeleCore.GrammarExamRunner.readExamStore();
      }
    }

    function syncDefaultsFromProfile() {
      const p = getUserProfile?.() || {};
      const nextLang = resolveLang(p);
      const langChanged = nextLang !== activeLang;
      activeLang = nextLang;
      const tiers = GRAMMAR_CURRICULUM[activeLang]?.tiers || [];
      const slot = getLangSlot(activeLang);
      if (langChanged) {
        searchKeyword = '';
        activeExamSession = null;
        activeTierId = '';
      }
      if (!activeTierId || !tiers.some((t) => t.id === activeTierId)) {
        const targetIdx = Math.min(slot.unlockedTierIndex || 0, Math.max(0, tiers.length - 1));
        activeTierId = tiers[targetIdx]?.id || tiers[0]?.id || '';
      }
    }

    async function startFromLessonOneBeginner() {
      const slot = getLangSlot(activeLang);
      const langData = GRAMMAR_CURRICULUM[activeLang] || GRAMMAR_CURRICULUM.en;
      const now = Date.now();
      slot.placementCompleted = true;
      slot.placementSkipped = true;
      slot.placementTierIndex = 0;
      slot.unlockedTierIndex = Math.max(slot.unlockedTierIndex || 0, 0);
      const firstTier = langData.tiers[0];
      const firstTopic = langData.topics[0];
      if (firstTier) {
        slot.tierDeadlines[firstTier.id] = slot.tierDeadlines[firstTier.id] || (now + TIER_DEADLINE_MS);
        activeTierId = firstTier.id;
      }
      if (firstTopic) {
        if (!slot.unlockedTopicIds.includes(firstTopic.id)) slot.unlockedTopicIds.push(firstTopic.id);
        slot.topicDeadlines[firstTopic.id] = slot.topicDeadlines[firstTopic.id] || (now + TOPIC_DEADLINE_MS);
      }
      slot.updatedAt = now;
      await saveMasteryStore();
      render();
    }

    function launchPlacementTest() {
      const Bank = root.TeleCore?.GrammarExamBank;
      if (!Bank?.buildPlacementExam20) return;
      const exam = Bank.buildPlacementExam20(activeLang);
      activeExamSession = { exam, topic: { id: `placement_${activeLang}`, title: exam.title, lang: activeLang } };
      render();
      document.getElementById('mainContentScroll')?.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function launchTopicOutputExam(topic) {
      const Bank = root.TeleCore?.GrammarExamBank;
      if (!Bank?.buildCommittedTopicOutputExam20) return;
      const exam = Bank.buildCommittedTopicOutputExam20(topic.id, Date.now());
      activeExamSession = { exam, topic: { ...topic, lang: activeLang } };
      render();
      document.getElementById('mainContentScroll')?.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function launchDisciplineDrill(topic) {
      const Bank = root.TeleCore?.GrammarExamBank;
      if (!Bank?.buildDisciplineDrill10) return;
      const exam = Bank.buildDisciplineDrill10(topic.id, Date.now());
      activeExamSession = { exam, topic: { ...topic, lang: activeLang } };
      render();
      document.getElementById('mainContentScroll')?.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function launchTierFinalExam(tierObj) {
      const Bank = root.TeleCore?.GrammarExamBank;
      if (!Bank?.buildCommittedTierFinalExam20) return;
      const exam = Bank.buildCommittedTierFinalExam20(activeLang, tierObj.id, Date.now());
      activeExamSession = { exam, topic: { id: tierObj.id, title: tierObj.title, lang: activeLang }, tierObj };
      render();
      document.getElementById('mainContentScroll')?.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function launchPeriodicRecallQuiz() {
      const Bank = root.TeleCore?.GrammarExamBank;
      if (!Bank?.buildPeriodicRecallQuiz20) return;
      const slot = getLangSlot(activeLang);
      const learnedIds = Array.from(new Set([
        ...Object.keys(slot.passedTopics || {}).filter((k) => slot.passedTopics[k]?.passed),
        ...(slot.unlockedTopicIds || [])
      ]));
      const exam = Bank.buildPeriodicRecallQuiz20(activeLang, learnedIds, Date.now());
      activeExamSession = { exam, topic: { id: `recall_${activeLang}`, title: exam.title, lang: activeLang } };
      render();
      document.getElementById('mainContentScroll')?.scrollTo({ top: 0, behavior: 'smooth' });
    }

    async function handleGenerateNewExam(topic) {
      const Bank = root.TeleCore?.GrammarExamBank;
      const Runner = root.TeleCore?.GrammarExamRunner;
      if (!Bank || !Runner) return;
      const store = await Runner.readExamStore();
      const existing = Array.isArray(store.generatedExams?.[topic.id]) ? store.generatedExams[topic.id] : [];
      const nextLvl = (existing.length % 3) + 1;
      const nextExamNum = 4 + Math.floor(existing.length / 3);
      const freshExam = Bank.buildStructuredExam(topic.id, nextLvl, nextExamNum, true);
      freshExam.lang = activeLang;
      freshExam.createdAt = Date.now();
      freshExam.updatedAt = Date.now();
      store.generatedExams[topic.id] = [...existing, freshExam];
      await Runner.writeExamStore(store);
      cachedExamStore = store;
      activeExamSession = { exam: freshExam, topic: { ...topic, lang: activeLang } };
      render();
    }

    async function handleCommittedExamGraded({ stats, score10, passed, committedMode, xpEarned, studentName }) {
      const slot = getLangSlot(activeLang);
      const langData = GRAMMAR_CURRICULUM[activeLang] || GRAMMAR_CURRICULUM.en;
      const langMeta = root.TeleCore?.LearningTracks?.getLanguageMeta?.(activeLang) || { nameVi: 'Tiếng Anh' };
      const now = Date.now();

      if (committedMode === 'placement') {
        const passedZones = stats.passedZonesSeq || 0;
        // Map 5 diagnostic zones -> 4 curriculum tiers (0..3)
        const targetTierIdx = Math.min(langData.tiers.length - 1, passedZones);
        slot.placementCompleted = true;
        slot.placementSkipped = false;
        slot.placementScore = stats.correct;
        slot.placementTotal = stats.total;
        slot.placementTierIndex = targetTierIdx;
        slot.unlockedTierIndex = Math.max(slot.unlockedTierIndex || 0, targetTierIdx);

        // Unlock & mark prior tiers/topics mastered up to targetTierIdx
        for (let ti = 0; ti < targetTierIdx; ti++) {
          const prTier = langData.tiers[ti];
          if (!prTier) continue;
          slot.certifiedTiers[prTier.id] = slot.certifiedTiers[prTier.id] || {
            score10: Math.max(7.5, score10),
            correct: stats.correct,
            total: stats.total,
            certifiedAt: now,
            viaPlacement: true,
            onTime: true
          };
          const prTopics = langData.topics.filter((x) => x.tierId === prTier.id);
          for (const ptp of prTopics) {
            if (!slot.unlockedTopicIds.includes(ptp.id)) slot.unlockedTopicIds.push(ptp.id);
            slot.passedTopics[ptp.id] = slot.passedTopics[ptp.id] || {
              passed: true,
              bestScore10: Math.max(7.5, score10),
              passedAt: now,
              onTime: true
            };
            await syncPassedTopicToProfileMastered(ptp.id);
          }
        }

        const assignedTier = langData.tiers[targetTierIdx] || langData.tiers[0];
        activeTierId = assignedTier.id;
        slot.tierDeadlines[assignedTier.id] = slot.tierDeadlines[assignedTier.id] || (now + TIER_DEADLINE_MS);
        const assignedTopics = langData.topics.filter((x) => x.tierId === assignedTier.id);
        if (passedZones >= 5) {
          // Mastered all 5 zones -> unlock all topics in highest tier ready for final honor exam!
          for (const atp of assignedTopics) {
            if (!slot.unlockedTopicIds.includes(atp.id)) slot.unlockedTopicIds.push(atp.id);
            slot.topicDeadlines[atp.id] = slot.topicDeadlines[atp.id] || (now + TOPIC_DEADLINE_MS);
          }
        } else if (assignedTopics[0]) {
          if (!slot.unlockedTopicIds.includes(assignedTopics[0].id)) slot.unlockedTopicIds.push(assignedTopics[0].id);
          slot.topicDeadlines[assignedTopics[0].id] = slot.topicDeadlines[assignedTopics[0].id] || (now + TOPIC_DEADLINE_MS);
        }
        if (targetTierIdx > 0 && !slot.nextPeriodicRecallAt) {
          slot.lastPeriodicRecallAt = now;
          slot.nextPeriodicRecallAt = now + PERIODIC_RECALL_MS;
        }
        slot.updatedAt = now;
        await saveMasteryStore();
        await grantXpSafe(40);
        return {
          finalXp: 40,
          placementHeadline: passedZones === 0
            ? `Hệ thống xếp bạn bắt đầu vững chắc từ ${assignedTier.badge}: ${assignedTier.title} (Bài 1).`
            : `Xuất sắc vượt qua ${passedZones}/5 vùng! Hệ thống đã mở khóa thẳng tới ${assignedTier.badge}: ${assignedTier.title}!`
        };
      }

      if (committedMode === 'discipline') {
        const topicId = activeExamSession?.topic?.id;
        if (passed && topicId) {
          slot.topicDeadlines[topicId] = now + TOPIC_DEADLINE_MS;
          slot.overdueResets[topicId] = (Number(slot.overdueResets[topicId]) || 0) + 1;
          slot.updatedAt = now;
          await saveMasteryStore();
          await grantXpSafe(25);
          return { finalXp: 25 };
        }
        await grantXpSafe(10);
        return { finalXp: 10 };
      }

      if (committedMode === 'topic_output') {
        const topicId = activeExamSession?.topic?.id;
        if (!passed || !topicId) {
          await grantXpSafe(10);
          return { finalXp: 10, onTimeBonus: false };
        }
        const deadline = Number(slot.topicDeadlines[topicId]) || (now + TOPIC_DEADLINE_MS);
        const onTime = now <= deadline;
        const prevRec = slot.passedTopics[topicId];
        slot.passedTopics[topicId] = {
          passed: true,
          bestScore10: Math.max(Number(prevRec?.bestScore10) || 0, score10),
          lastScore10: score10,
          passedAt: prevRec?.passedAt || now,
          onTime: Boolean(prevRec?.onTime || onTime)
        };
        if (onTime) {
          const badgeKey = `warrior_${topicId}`;
          if (!slot.disciplineBadges.includes(badgeKey)) slot.disciplineBadges.push(badgeKey);
        }
        await syncPassedTopicToProfileMastered(topicId);

        // Unlock next topic within the same tier
        const curTopicObj = langData.topics.find((x) => x.id === topicId);
        let nextUnlockedTopic = null;
        if (curTopicObj) {
          const sameTierTopics = langData.topics.filter((x) => x.tierId === curTopicObj.tierId);
          const idxInTier = sameTierTopics.findIndex((x) => x.id === topicId);
          if (idxInTier >= 0 && idxInTier + 1 < sameTierTopics.length) {
            nextUnlockedTopic = sameTierTopics[idxInTier + 1];
            if (!slot.unlockedTopicIds.includes(nextUnlockedTopic.id)) {
              slot.unlockedTopicIds.push(nextUnlockedTopic.id);
            }
            if (!slot.topicDeadlines[nextUnlockedTopic.id]) {
              slot.topicDeadlines[nextUnlockedTopic.id] = now + TOPIC_DEADLINE_MS;
            }
          }
        }
        if (!slot.nextPeriodicRecallAt) {
          slot.lastPeriodicRecallAt = now;
          slot.nextPeriodicRecallAt = now + PERIODIC_RECALL_MS;
        }
        slot.updatedAt = now;
        await saveMasteryStore();
        const finalXp = onTime ? 100 : 50;
        await grantXpSafe(finalXp);
        return { finalXp, onTimeBonus: onTime, nextUnlockedTopic };
      }

      if (committedMode === 'tier_final') {
        const tierObj = activeExamSession?.tierObj || langData.tiers.find((t) => t.id === activeTierId);
        if (!passed || !tierObj) {
          await grantXpSafe(10);
          return { finalXp: 10, onTimeBonus: false };
        }
        const tierDeadline = Number(slot.tierDeadlines[tierObj.id]) || (now + TIER_DEADLINE_MS);
        const onTime = now <= tierDeadline;
        const certRec = {
          score10: Math.max(Number(slot.certifiedTiers[tierObj.id]?.score10) || 0, score10),
          correct: stats.correct,
          total: stats.total,
          certifiedAt: now,
          onTime: Boolean(slot.certifiedTiers[tierObj.id]?.onTime || onTime)
        };
        slot.certifiedTiers[tierObj.id] = certRec;
        if (onTime) {
          const tierBadge = `tier_warrior_${tierObj.id}`;
          if (!slot.disciplineBadges.includes(tierBadge)) slot.disciplineBadges.push(tierBadge);
        }

        const curTierIdx = langData.tiers.findIndex((t) => t.id === tierObj.id);
        let nextTierObj = null;
        if (curTierIdx >= 0 && curTierIdx + 1 < langData.tiers.length) {
          slot.unlockedTierIndex = Math.max(slot.unlockedTierIndex || 0, curTierIdx + 1);
          nextTierObj = langData.tiers[curTierIdx + 1];
          slot.tierDeadlines[nextTierObj.id] = slot.tierDeadlines[nextTierObj.id] || (now + TIER_DEADLINE_MS);
          const nextTierTopics = langData.topics.filter((x) => x.tierId === nextTierObj.id);
          if (nextTierTopics[0]) {
            if (!slot.unlockedTopicIds.includes(nextTierTopics[0].id)) slot.unlockedTopicIds.push(nextTierTopics[0].id);
            slot.topicDeadlines[nextTierTopics[0].id] = slot.topicDeadlines[nextTierTopics[0].id] || (now + TOPIC_DEADLINE_MS);
          }
        }
        slot.updatedAt = now;
        await saveMasteryStore();
        const finalXp = onTime ? 160 : 80;
        await grantXpSafe(finalXp);

        const p = getUserProfile?.() || {};
        const enrichedProfile = studentName ? { ...p, displayName: studentName } : p;
        setTimeout(() => {
          openHonorCertificateModal({ langMeta, tierObj, certRecord: certRec, userProfile: enrichedProfile });
        }, 220);

        return { finalXp, onTimeBonus: onTime, nextTierObj, certRec };
      }

      if (committedMode === 'periodic_recall') {
        slot.lastPeriodicRecallAt = now;
        slot.nextPeriodicRecallAt = now + PERIODIC_RECALL_MS;
        slot.periodicRecallHistory = [
          ...(slot.periodicRecallHistory || []).slice(-29),
          { at: now, score10, correct: stats.correct, total: stats.total }
        ];
        slot.updatedAt = now;
        await saveMasteryStore();
        await grantXpSafe(45);
        return { finalXp: 45 };
      }

      await grantXpSafe(xpEarned || 25);
      await refreshExamStore();
      return { finalXp: xpEarned || 25 };
    }

    function normalizeDrillAns(str) {
      return String(str || '')
        .normalize('NFC')
        .replace(/[。！？.!?，、]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
        .toLowerCase();
    }

    function render() {
      if (!rootMount) return;
      if (activeRunnerHandle?.destroy) {
        activeRunnerHandle.destroy();
        activeRunnerHandle = null;
      }

      const p = getUserProfile?.() || {};
      const currentProfileLang = resolveLang(p);
      if (currentProfileLang !== activeLang) {
        syncDefaultsFromProfile();
      }
      if (ensureUnlockedDeadlinesInitialized(activeLang)) {
        saveMasteryStore();
      }

      const langMeta = root.TeleCore?.LearningTracks?.getLanguageMeta?.(activeLang) || {
        nameVi: 'Tiếng Anh',
        standardName: 'Chuẩn CEFR',
        analyzerPlaceholder: 'Nhập câu bất kỳ để phân tích cấu trúc ngữ pháp...'
      };

      // Active Exam / Committed Test Worksheet View
      if (activeExamSession && root.TeleCore?.GrammarExamRunner) {
        const { exam, topic, tierObj } = activeExamSession;
        exam.lang = activeLang;
        activeRunnerHandle = root.TeleCore.GrammarExamRunner.mountExamWorksheetRunner({
          container: rootMount,
          exam,
          topic: { ...topic, lang: activeLang },
          onBack: async () => {
            activeExamSession = null;
            await refreshExamStore();
            render();
          },
          onExamGraded: (payload) => handleCommittedExamGraded(payload),
          onRetakeCommittedExam: () => {
            if (exam.committedMode === 'topic_output') launchTopicOutputExam(topic);
            else if (exam.committedMode === 'tier_final' && tierObj) launchTierFinalExam(tierObj);
            else if (exam.committedMode === 'discipline') launchDisciplineDrill(topic);
          },
          onContinueAfterPass: (_stats, hookResult) => {
            if (exam.committedMode === 'discipline') {
              launchTopicOutputExam(topic);
              return;
            }
            if (exam.committedMode === 'tier_final' && hookResult?.nextTierObj) {
              activeTierId = hookResult.nextTierObj.id;
            }
            activeExamSession = null;
            render();
            document.getElementById('mainContentScroll')?.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
        return;
      }

      const slot = getLangSlot(activeLang);
      const langData = GRAMMAR_CURRICULUM[activeLang] || GRAMMAR_CURRICULUM.en;
      if (!langData.tiers.some((t) => t.id === activeTierId)) {
        activeTierId = langData.tiers[0]?.id || '';
      }

      const totalTopics = (langData.topics || []).length;
      const passedTopicIdsSet = new Set(
        Object.keys(slot.passedTopics || {}).filter((k) => slot.passedTopics[k]?.passed)
      );
      const doneTopics = (langData.topics || []).filter((tp) => passedTopicIdsSet.has(tp.id)).length;
      const warriorBadgesCnt = (slot.disciplineBadges || []).length;
      const certifiedCnt = Object.keys(slot.certifiedTiers || {}).length;

      const progressBadge = el('div', { style: 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;' }, [
        el('span', { className: 'pill-badge emerald', text: `${langMeta.nameVi}: Đạt đầu ra ${doneTopics}/${totalTopics} bài` }),
        certifiedCnt > 0
          ? el('span', { className: 'pill-badge amber', text: `🎖️ ${certifiedCnt}/${langData.tiers.length} Chứng chỉ Bậc` })
          : null,
        warriorBadgesCnt > 0
          ? el('span', { className: 'pill-badge coral', text: `🔥 Chiến Binh Kỷ Luật ×${warriorBadgesCnt}` })
          : null
      ]);

      const modeSwitch = el('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;' }, [
        slot.placementCompleted && doneTopics > 0
          ? el('button', {
              type: 'button',
              className: 'outline-action-btn',
              style: 'height:32px;padding:0 11px;font-size:12px;',
              text: '🧠 Ôn định kỳ 20 câu',
              onClick: launchPeriodicRecallQuiz
            })
          : null,
        slot.placementCompleted
          ? el('button', {
              type: 'button',
              className: 'outline-action-btn',
              style: 'height:32px;padding:0 11px;font-size:12px;',
              text: '🧭 Thi xếp lớp lại',
              onClick: launchPlacementTest
            })
          : null,
        el('div', { className: 'stage-switcher' }, [
          el('button', {
            type: 'button',
            className: `stage-mode-btn ${activeTab === 'curriculum' ? 'active' : ''}`,
            text: 'Khoá học Cam kết Đầu ra',
            onClick: () => { activeTab = 'curriculum'; render(); }
          }),
          el('button', {
            type: 'button',
            className: `stage-mode-btn ${activeTab === 'analyzer' ? 'active' : ''}`,
            text: 'Phân tích câu',
            onClick: () => { activeTab = 'analyzer'; render(); }
          })
        ])
      ]);

      const topBarCard = el('div', { className: 'tele-reader-toolbar-card' }, [
        progressBadge,
        modeSwitch
      ]);

      if (activeTab === 'analyzer') {
        const inp = el('input', {
          type: 'text',
          className: 'search-input',
          style: 'padding-left:14px;flex:1;',
          placeholder: langMeta.analyzerPlaceholder || `Nhập cụm từ hoặc câu ${langMeta.nameVi} bất kỳ để phân tích cấu trúc ngữ pháp...`
        });
        const outBox = el('div', { className: 'struct-output-box hidden', style: 'margin-top:12px;' });
        const runBtn = el('button', {
          type: 'button',
          className: 'emerald-action-btn',
          text: 'Phân tích cấu trúc',
          onClick: () => onRunSentenceAnalyzer?.(inp.value, false, outBox)
        });
        const aiBtn = el('button', {
          type: 'button',
          className: 'outline-action-btn',
          text: 'Phân tích sâu bằng AI',
          onClick: () => onRunSentenceAnalyzer?.(inp.value, true, outBox)
        });
        rootMount.replaceChildren(
          topBarCard,
          el('div', { className: 'tele-panel-card' }, [
            el('h3', { text: `Phân Tích Cấu Trúc Ngữ Pháp ${langMeta.nameVi}` }),
            el('p', { className: 'section-sub', text: `Dán một cụm từ hoặc câu ${langMeta.nameVi} từ bài đọc, sách hay phụ đề video để xem vai trò ngữ pháp, cấu trúc mệnh đề và nghĩa sát ngữ cảnh.` }),
            el('div', { className: 'analyzer-input-row' }, [inp, runBtn, aiBtn]),
            outBox
          ])
        );
        return;
      }

      // 1. FIRST-VISIT DIAGNOSTIC PLACEMENT TEST GATE PER LANGUAGE
      if (!slot.placementCompleted) {
        const onboardingGate = el('div', { className: 'tele-panel-card tele-grammar-onboarding-gate' }, [
          el('div', { className: 'tele-card-kicker', text: `🧭 CỔNG ĐỊNH VỊ ĐẦU VÀO • KHOÁ HỌC NGỮ PHÁP ${langMeta.nameVi.toUpperCase()} CAM KẾT ĐẦU RA` }),
          el('h3', { style: 'font-size:21px;font-weight:800;margin-top:4px;color:var(--text);', text: `Chào mừng bạn đến với Lộ trình Ngữ pháp ${langMeta.nameVi} Thực chiến!` }),
          el('p', { style: 'font-size:14px;color:var(--text-soft);line-height:1.62;margin-top:6px;', text: 'Khoá học được thiết kế theo kỷ luật Cam Kết Đầu Ra: mỗi chuyên đề gồm 7 khối trực quan dễ nhớ, đi kèm thời hạn cam kết 72 giờ và Bài Thi Đầu Ra 20 câu (> 5.0/10 điểm mới mở khóa bài tiếp theo; hoàn thành bậc học nhận Chứng Chỉ Vinh Danh 3D).' }),
          el('div', { className: 'tele-onboarding-choices-grid' }, [
            el('div', { className: 'tele-onboarding-choice-card is-primary' }, [
              el('span', { className: 'pill-badge emerald', text: 'KHUYÊN DÙNG NẾU ĐÃ BIẾT CƠ BẢN' }),
              el('h4', { style: 'font-size:16.5px;font-weight:800;margin-top:8px;', text: '🧭 Làm Bài Kiểm Tra Xếp Lớp Đầu Vào (20 Câu)' }),
              el('p', { style: 'font-size:13px;color:var(--muted);line-height:1.5;margin:6px 0 14px;', text: 'Phân bổ đều qua 5 vùng trình độ (từ Sơ cấp lên Cao cấp) kết hợp Tự điền khuyết, Sửa lỗi, Dựng câu & Trắc nghiệm bẫy. Chấm bậc thang ≥ 75% mỗi vùng để mở khóa đúng trình độ thực của bạn.' }),
              el('button', {
                type: 'button',
                className: 'emerald-action-btn',
                style: 'width:100%;justify-content:center;height:40px;',
                text: '🚀 Bắt Đầu Bài Xếp Lớp 20 Câu (18 Phút)',
                onClick: launchPlacementTest
              })
            ]),
            el('div', { className: 'tele-onboarding-choice-card' }, [
              el('span', { className: 'pill-badge teal', text: 'DÀNH CHO NGƯỜI MẤT GỐC / MỚI BẮT ĐẦU' }),
              el('h4', { style: 'font-size:16.5px;font-weight:800;margin-top:8px;', text: '🌱 Học Bài Bản Từ Bài 1 (Nền Tảng Sơ Cấp)' }),
              el('p', { style: 'font-size:13px;color:var(--muted);line-height:1.5;margin:6px 0 14px;', text: `Bỏ qua bài xếp lớp để xây gốc vững chắc ngay từ Chuyên đề 1 của ${langData.tiers[0]?.title || 'Bậc 1'}, kèm đồng hồ cam kết 72 giờ/bài.` }),
              el('button', {
                type: 'button',
                className: 'outline-action-btn',
                style: 'width:100%;justify-content:center;height:40px;',
                text: '🌱 Vào Học Ngay Từ Bài 1 →',
                onClick: startFromLessonOneBeginner
              })
            ])
          ])
        ]);
        rootMount.replaceChildren(topBarCard, onboardingGate);
        return;
      }

      // 2. 3-DAY PERIODIC RECALL QUIZ BANNER (Non-punitive, never locks progress!)
      const now = Date.now();
      const isPeriodicRecallDue = doneTopics > 0 && slot.nextPeriodicRecallAt > 0 && now >= slot.nextPeriodicRecallAt;
      const periodicRecallBanner = isPeriodicRecallDue
        ? el('div', { className: 'tele-panel-card tele-periodic-recall-banner' }, [
            el('div', { style: 'flex:1;min-width:240px;' }, [
              el('div', { className: 'tele-card-kicker', style: 'color:#0D9488;', text: '🧠 CHU KỲ ÔN TẬP ĐỊNH KỲ 3 NGÀY / LẦN' }),
              el('strong', { style: 'font-size:16px;color:var(--text);', text: `Đã đến lịch Gợi Nhớ Dài Hạn 20 câu tổng hợp (${doneTopics} chuyên đề ${langMeta.nameVi} đã học)!` }),
              el('p', { style: 'font-size:12.8px;color:var(--muted);margin-top:3px;', text: 'Bài ôn tập không yêu cầu điểm tối thiểu và không bao giờ khóa lùi tiến độ — giúp não bộ khắc sâu cấu trúc chống quên.' })
            ]),
            el('button', {
              type: 'button',
              className: 'emerald-action-btn',
              text: '🧠 Làm Bài Ôn Định Kỳ 20 Câu (+45 XP)',
              onClick: launchPeriodicRecallQuiz
            })
          ])
        : null;

      // 3. PROGRESSIVE TIER CARDS GRID
      const tierGrid = el('div', { className: 'tele-grammar-tier-grid' },
        langData.tiers.map((tr, tIdx) => {
          const isTierUnlocked = tIdx <= (slot.unlockedTierIndex || 0);
          const isTierCertified = Boolean(slot.certifiedTiers?.[tr.id]);
          const tierTopics = langData.topics.filter((t) => t.tierId === tr.id);
          const doneCnt = tierTopics.filter((t) => passedTopicIdsSet.has(t.id)).length;
          const pct = tierTopics.length ? Math.round((doneCnt / tierTopics.length) * 100) : 0;
          const tierRem = slot.tierDeadlines?.[tr.id] ? formatDeadlineRemaining(slot.tierDeadlines[tr.id], now) : null;

          return el(
            'button',
            {
              type: 'button',
              className: `tele-grammar-tier-card ${tr.id === activeTierId && !searchKeyword ? 'active' : ''} ${!isTierUnlocked ? 'is-locked-tier' : ''}`,
              onClick: () => {
                if (!isTierUnlocked) {
                  alert(`🔒 ${tr.badge} đang khóa lũy tiến!\nHãy hoàn thành các chuyên đề và đạt > 5.0/10 ở Kỳ Thi Tổng Kết của ${langData.tiers[tIdx - 1]?.badge || 'bậc trước'} để mở khóa.`);
                  return;
                }
                searchKeyword = '';
                activeTierId = tr.id;
                render();
              }
            },
            [
              el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;' }, [
                el('span', { className: `pill-badge ${isTierCertified ? 'amber' : isTierUnlocked ? 'emerald' : 'purple'}`, text: `${!isTierUnlocked ? '🔒 ' : isTierCertified ? '🎖️ ' : ''}${tr.badge}` }),
                el('span', { style: 'font-size:11.5px;font-weight:700;color:var(--muted);', text: isTierUnlocked ? `${doneCnt}/${tierTopics.length} bài đạt` : 'Đang khóa' })
              ]),
              el('strong', { style: 'font-size:14.5px;color:var(--text);margin-top:4px;', text: tr.title }),
              el('p', { style: 'font-size:12px;color:var(--muted);line-height:1.42;', text: tr.summary }),
              isTierUnlocked && !isTierCertified && tierRem
                ? el('div', { style: `font-size:11px;font-weight:700;margin-top:4px;color:${tierRem.overdue ? '#DC2626' : '#0D9488'};`, text: `📅 Cam kết Bậc: ${tierRem.text}` })
                : isTierCertified
                ? el('div', { style: 'font-size:11px;font-weight:800;margin-top:4px;color:#D97706;', text: `🏆 Đã cấp Chứng chỉ (${slot.certifiedTiers[tr.id].score10}/10)` })
                : null,
              el('div', { className: 'sb-xp-track', style: 'margin-top:auto;' }, [
                el('div', { className: 'sb-xp-fill', style: `width:${pct}%;` })
              ])
            ]
          );
        })
      );

      const activeTierIdx = Math.max(0, langData.tiers.findIndex((t) => t.id === activeTierId));
      if (activeTierIdx > (slot.unlockedTierIndex || 0)) {
        activeTierId = langData.tiers[slot.unlockedTierIndex || 0]?.id || langData.tiers[0].id;
      }
      const activeTierObj = langData.tiers.find((t) => t.id === activeTierId) || langData.tiers[0];

      const kwInp = el('input', {
        type: 'text',
        className: 'search-input',
        style: 'max-width:340px;padding-left:14px;',
        placeholder: `Tìm chuyên đề đã mở khóa (${langMeta.nameVi})...`,
        value: searchKeyword
      });
      kwInp.addEventListener('input', () => {
        searchKeyword = kwInp.value;
        renderTopicsList();
      });

      const topicsContainer = el('div', { className: 'tele-grammar-topics-stack' });

      function isTopicUnlockedInCurriculum(tp) {
        const tIdx = langData.tiers.findIndex((t) => t.id === tp.tierId);
        if (tIdx > (slot.unlockedTierIndex || 0)) return false;
        if (slot.unlockedTopicIds.includes(tp.id) || passedTopicIdsSet.has(tp.id)) return true;
        const sameTier = langData.topics.filter((x) => x.tierId === tp.tierId);
        const pos = sameTier.findIndex((x) => x.id === tp.id);
        if (pos <= 0) return true;
        return passedTopicIdsSet.has(sameTier[pos - 1].id);
      }

      function renderTopicsList() {
        topicsContainer.replaceChildren();
        const q = searchKeyword.trim().toLowerCase();
        const filtered = langData.topics.filter((tp) => {
          if (q) {
            const hay = `${tp.title} ${tp.formula} ${tp.usageVi} ${tp.mistakeVi}`.toLowerCase();
            return hay.includes(q);
          }
          return tp.tierId === activeTierId;
        });

        if (!filtered.length) {
          topicsContainer.appendChild(
            el('div', { className: 'empty-state-box', text: `Không tìm thấy chủ điểm ngữ pháp ${langMeta.nameVi} khớp từ khóa.` })
          );
          return;
        }

        filtered.forEach((rawTp, idx) => {
          const tp = enrichTopicTo7Blocks(rawTp, activeLang);
          const unlocked = isTopicUnlockedInCurriculum(tp);
          const passRec = slot.passedTopics?.[tp.id];
          const isPassed = Boolean(passRec?.passed);

          // LOCKED FUTURE TOPIC CARD (Clean, zero spoiler clutter, clear progressive requirement)
          if (!unlocked) {
            const sameTier = langData.topics.filter((x) => x.tierId === tp.tierId);
            const pos = sameTier.findIndex((x) => x.id === tp.id);
            const prevTitle = pos > 0 ? sameTier[pos - 1].title : 'bài học trước';
            topicsContainer.appendChild(
              el('article', { className: 'tele-grammar-card is-locked-topic' }, [
                el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;' }, [
                  el('div', {}, [
                    el('div', { style: 'display:flex;gap:8px;align-items:center;margin-bottom:4px;' }, [
                      el('span', { className: 'pill-badge purple', text: `🔒 Chuyên đề ${idx + 1} • Đang khóa` }),
                      el('span', { className: 'pill-badge teal', text: tp.tag })
                    ]),
                    el('h4', { style: 'font-size:16.5px;font-weight:800;color:var(--muted);', text: tp.title }),
                    el('p', { style: 'font-size:12.8px;color:var(--muted);margin-top:4px;', text: `Hoàn thành Bài Thi Đầu Ra 20 câu (> 5.0/10 điểm) của «${prevTitle}» để mở khóa toàn bộ 7 khối bài giảng & bộ đề của chuyên đề này.` })
                  ]),
                  el('span', { className: 'tele-lock-pill-indicator', text: '🔒 Yêu cầu > 5.0/10 bài trước' })
                ])
              ])
            );
            return;
          }

          // UNLOCKED TOPIC: RENDER ALL 7 DISTINCT FUNCTIONAL BLOCKS
          const deadlineMs = slot.topicDeadlines?.[tp.id] || (now + TOPIC_DEADLINE_MS);
          const remInfo = formatDeadlineRemaining(deadlineMs, now);
          const isOverdue = !isPassed && remInfo.overdue;

          // Khối 1: Hiểu bản chất trong 10 giây
          const block1Essence = el('div', { className: 'tele-gram-block7 block-essence' }, [
            el('div', { className: 'tele-gram-b7-kicker', text: '1️⃣ 💡 HIỂU BẢN CHẤT TRONG 10 GIÂY' }),
            el('p', { style: 'font-size:14px;color:var(--text);line-height:1.58;font-weight:500;', text: tp.essence10s })
          ]);

          // Khối 2: Công thức tách màu thành phần + Khẩu quyết nhớ lâu 5 giây
          const block2Formula = el('div', { className: 'tele-gram-block7 block-formula' }, [
            el('div', { className: 'tele-gram-b7-kicker', text: '2️⃣ 🧩 CÔNG THỨC TÁCH MÀU THÀNH PHẦN & MẸO NHỚ 5 GIÂY' }),
            buildColorCodedFormulaDom(tp.formula),
            el('div', { className: 'tele-gram-mnemonic-strip' }, [
              el('strong', { text: '🔑 Khẩu quyết 5 giây: ' }),
              el('span', { text: tp.mnemonic5s })
            ])
          ]);

          // Khối 3: 3 Tình huống vận dụng thực chiến + Giọng đọc Neural
          const block3Scenarios = el('div', { className: 'tele-gram-block7 block-scenarios' }, [
            el('div', { className: 'tele-gram-b7-kicker', text: '3️⃣ 🗣️ 3 TÌNH HUỐNG VẬN DỤNG THỰC CHIẾN (BẤM NGHE GIỌNG NEURAL BẢN XỨ)' }),
            el('div', { className: 'tele-gram-scenarios-grid' },
              tp.scenarios.map((sc) =>
                el('div', { className: 'tele-gram-scenario-card' }, [
                  el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:5px;' }, [
                    el('span', { style: 'font-size:11.5px;font-weight:800;color:var(--emerald);', text: sc.role }),
                    el('button', {
                      type: 'button',
                      className: 'outline-action-btn',
                      style: 'height:28px;padding:0 9px;font-size:11.5px;',
                      text: '🔊 Nghe Neural',
                      onClick: () => speakNeural(sc.target, 0.95, activeLang)
                    })
                  ]),
                  el('div', { style: 'font-weight:700;color:var(--text);font-size:14px;line-height:1.45;', text: sc.target }),
                  el('div', { style: 'font-size:12.5px;color:var(--muted);margin-top:3px;', text: `→ ${sc.vi}` })
                ])
              )
            )
          ]);

          // Khối 4: Bảng đối chiếu 2 cột "❌ Người Việt hay sai" vs "✅ Bản xứ nói chuẩn"
          const block4Contrast = el('div', { className: 'tele-gram-block7 block-contrast' }, [
            el('div', { className: 'tele-gram-b7-kicker', text: '4️⃣ ⚖️ BẢNG ĐỐI CHIẾU TRỰC QUAN: LỖI NGƯỜI VIỆT HAY MẮC VS CHUẨN BẢN XỨ' }),
            el('div', { className: 'tele-gram-contrast-2col' }, [
              el('div', { className: 'tele-contrast-col is-wrong' }, [
                el('div', { className: 'tele-contrast-badge wrong', text: '❌ NGƯỜI VIỆT HAY NÓI / VIẾT SAI' }),
                el('div', { style: 'font-weight:700;color:#B91C1C;font-size:13.8px;margin-top:6px;', text: tp.wrongExample }),
                el('p', { style: 'font-size:12.5px;color:var(--text-soft);margin-top:5px;line-height:1.48;', text: tp.mistakeVi })
              ]),
              el('div', { className: 'tele-contrast-col is-right' }, [
                el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:6px;' }, [
                  el('span', { className: 'tele-contrast-badge right', text: '✅ NGƯỜI BẢN XỨ NÓI CHUẨN' }),
                  el('button', {
                    type: 'button',
                    className: 'outline-action-btn',
                    style: 'height:26px;padding:0 8px;font-size:11px;',
                    text: '🔊 Nghe câu chuẩn',
                    onClick: () => speakNeural(tp.rightExample, 0.95, activeLang)
                  })
                ]),
                el('div', { style: 'font-weight:800;color:#047857;font-size:14.2px;margin-top:6px;', text: tp.rightExample }),
                el('p', { style: 'font-size:12.5px;color:var(--muted);margin-top:5px;', text: 'Đúng chuẩn trật tự từ, hình thái chia từ và sắc thái tự nhiên của người bản ngữ.' })
              ])
            ])
          ]);

          // Khối 5: 3 Câu tương tác vận dụng nhanh tại chỗ
          const block5QuickDrills = el('div', { className: 'tele-gram-block7 block-drills' }, [
            el('div', { className: 'tele-gram-b7-kicker', text: '5️⃣ ⚡ VẬN DỤNG NHANH TẠI CHỖ (3 CÂU CHẤM TỨC THÌ)' }),
            ...tp.drills.map((dr, dIdx) => {
              const dKey = `${tp.id}_d${dIdx}`;
              const st = drillInputsState[dKey] || { value: '', checked: false };
              const isOk = st.checked && normalizeDrillAns(st.value) === normalizeDrillAns(dr.ans);
              const dInp = el('input', {
                type: 'text',
                className: 'form-control',
                style: 'max-width:190px;height:32px;font-size:12.8px;',
                placeholder: 'Điền đáp án...',
                value: st.value
              });
              const feedbackEl = el('div', {
                style: 'font-size:12.2px;margin-top:5px;',
                className: st.checked ? '' : 'hidden'
              });
              const updateFeedbackDom = (curSt) => {
                if (!curSt.checked) {
                  feedbackEl.classList.add('hidden');
                  return;
                }
                feedbackEl.classList.remove('hidden');
                const right = normalizeDrillAns(curSt.value) === normalizeDrillAns(dr.ans);
                feedbackEl.style.color = right ? 'var(--emerald)' : '#DC2626';
                feedbackEl.textContent = right
                  ? `✅ Chính xác («${dr.ans}»)! ${dr.explain}`
                  : `❌ Đáp án chuẩn: «${dr.ans}» — ${dr.explain}`;
              };
              updateFeedbackDom(st);
              dInp.addEventListener('input', () => {
                drillInputsState[dKey] = { value: dInp.value, checked: false };
                updateFeedbackDom(drillInputsState[dKey]);
              });
              dInp.addEventListener('keydown', (ev) => {
                if (ev.key === 'Enter') {
                  ev.preventDefault();
                  drillInputsState[dKey] = { value: dInp.value, checked: true };
                  updateFeedbackDom(drillInputsState[dKey]);
                }
              });
              const checkBtn = el('button', {
                type: 'button',
                className: isOk ? 'emerald-action-btn' : 'outline-action-btn',
                style: 'height:32px;padding:0 11px;font-size:12px;',
                text: 'Chấm ngay',
                onClick: () => {
                  drillInputsState[dKey] = { value: dInp.value, checked: true };
                  updateFeedbackDom(drillInputsState[dKey]);
                }
              });
              return el('div', { style: 'padding:7px 0;border-top:1px dashed rgba(148,163,184,0.25);' }, [
                el('div', { style: 'display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;' }, [
                  el('span', { style: 'font-size:13px;color:var(--text);flex:1;min-width:200px;', text: `${dIdx + 1}. ${dr.q}` }),
                  el('div', { style: 'display:flex;gap:6px;align-items:center;' }, [dInp, checkBtn])
                ]),
                feedbackEl
              ]);
            })
          ]);

          // Khối 6: Kệ Đề Ôn Tập Tự Do 3 Cấp Độ
          const topicWithLang = { ...tp, lang: activeLang };
          const block6Shelf = root.TeleCore?.GrammarExamRunner?.renderTopicExamShelf
            ? el('div', { className: 'tele-gram-block7 block-shelf' }, [
                el('div', { className: 'tele-gram-b7-kicker', style: 'margin-bottom:8px;', text: '6️⃣ 📚 KỆ ĐỀ ÔN TẬP TỰ DO 3 CẤP ĐỘ (LUYỆN KHÔNG GIỚI HẠN TRƯỚC KHI THI ĐẦU RA)' }),
                root.TeleCore.GrammarExamRunner.renderTopicExamShelf({
                  topic: topicWithLang,
                  examStore: cachedExamStore,
                  onOpenExam: (examObj, topicObj) => {
                    examObj.lang = activeLang;
                    activeExamSession = { exam: examObj, topic: { ...topicObj, lang: activeLang } };
                    render();
                    document.getElementById('mainContentScroll')?.scrollTo({ top: 0, behavior: 'smooth' });
                  },
                  onGenerateNewExam: (topicObj) => handleGenerateNewExam(topicObj)
                })
              ])
            : null;

          // Khối 7: Khu vực Cam kết Thời hạn & Thi Đầu Ra 20 Câu
          const block7OutputGate = el('div', {
            className: `tele-gram-block7 block-output-gate ${isPassed ? 'is-passed' : isOverdue ? 'is-overdue' : 'is-active'}`
          }, [
            el('div', { style: 'display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;' }, [
              el('div', { style: 'flex:1;min-width:240px;' }, [
                el('div', { className: 'tele-gram-b7-kicker', text: '7️⃣ 🏅 CAM KẾT THỜI HẠN 72 GIỜ & KỲ THI ĐẦU RA MỞ KHÓA BÀI TIẾP (20 CÂU)' }),
                isPassed
                  ? el('div', {}, [
                      el('strong', { style: 'font-size:15.5px;color:#047857;', text: `✅ ĐÃ ĐẠT CHUẨN ĐẦU RA: ${passRec.bestScore10} / 10 điểm${passRec.onTime ? ' • 🔥 Huy hiệu Chiến Binh Kỷ Luật' : ''}` }),
                      el('p', { style: 'font-size:12.8px;color:var(--muted);margin-top:3px;', text: 'Bạn đã chính thức mở khóa chuyên đề kế tiếp! Bạn vẫn có thể thi lại đề 20 câu mới bất cứ lúc nào để phá kỷ lục điểm số.' })
                    ])
                  : isOverdue
                  ? el('div', {}, [
                      el('strong', { style: 'font-size:15.5px;color:#DC2626;', text: '⚠️ ĐÃ QUÁ HẠN CAM KẾT 72 GIỜ CỦA BÀI HỌC NÀY!' }),
                      el('p', { style: 'font-size:12.8px;color:var(--text-soft);margin-top:3px;', text: 'Để rèn tính kỷ luật tự giác, hãy hoàn thành Bài Rèn Kỷ Luật (10 câu • đạt > 5.0/10) để đặt lại đồng hồ cam kết 72 giờ và mở khóa lại Bài Thi Đầu Ra.' })
                    ])
                  : el('div', {}, [
                      el('strong', { style: 'font-size:15.5px;color:var(--text);', text: `⏱ Thời hạn cam kết chuyên đề: ${remInfo.text}` }),
                      el('p', { style: 'font-size:12.8px;color:var(--text-soft);margin-top:3px;', text: '🔥 Vượt qua Bài Thi Đầu Ra 20 câu (> 5.0 / 10 điểm) trước khi hết hạn để nhận Huy hiệu Chiến Binh Kỷ Luật + Nhân đôi điểm thưởng (x2 XP = +100 XP)!' })
                    ])
              ]),
              el('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;' }, [
                isOverdue
                  ? el('button', {
                      type: 'button',
                      className: 'emerald-action-btn',
                      style: 'background:#DC2626;border-color:#DC2626;',
                      text: '⚡ Làm Bài Rèn Kỷ Luật (10 Câu) Để Gia Hạn →',
                      onClick: () => launchDisciplineDrill(tp)
                    })
                  : el('button', {
                      type: 'button',
                      className: 'emerald-action-btn',
                      text: isPassed ? '🔄 Thi lại Đề Đầu Ra 20 Câu Mới' : '🏅 Vào Thi Đầu Ra 20 Câu (> 5.0/10) →',
                      onClick: () => launchTopicOutputExam(tp)
                    })
              ])
            ])
          ]);

          topicsContainer.appendChild(
            el('article', { className: `tele-grammar-card ${isPassed ? 'is-mastered' : ''}` }, [
              el('div', { className: 'tele-grammar-card-head' }, [
                el('div', {}, [
                  el('div', { style: 'display:flex;gap:8px;align-items:center;margin-bottom:4px;flex-wrap:wrap;' }, [
                    el('span', { className: 'pill-badge emerald', text: `Chuyên đề ${idx + 1}` }),
                    el('span', { className: 'pill-badge teal', text: tp.tag }),
                    isPassed
                      ? el('span', { className: 'pill-badge amber', text: `✓ Đạt đầu ra ${passRec.bestScore10}/10` })
                      : el('span', { className: `pill-badge ${isOverdue ? 'coral' : 'purple'}`, text: isOverdue ? '⚠️ Quá hạn 72h' : `⏱ ${remInfo.text}` })
                  ]),
                  el('h4', { style: 'font-size:18px;font-weight:800;color:var(--text);', text: tp.title })
                ])
              ]),
              block1Essence,
              block2Formula,
              block3Scenarios,
              block4Contrast,
              block5QuickDrills,
              block6Shelf,
              block7OutputGate
            ])
          );
        });

        // TIER FINAL CERTIFICATION EXAM CARD AT BOTTOM OF ACTIVE TIER (when not searching)
        if (!q) {
          const tierTopics = langData.topics.filter((x) => x.tierId === activeTierObj.id);
          const allTopicsInTierPassed = tierTopics.length > 0 && tierTopics.every((x) => passedTopicIdsSet.has(x.id));
          const certRec = slot.certifiedTiers?.[activeTierObj.id];
          const nextTier = langData.tiers[activeTierIdx + 1] || null;

          topicsContainer.appendChild(
            el('div', {
              className: `tele-panel-card tele-tier-final-cert-card ${certRec ? 'is-certified' : allTopicsInTierPassed ? 'is-ready' : 'is-locked'}`
            }, [
              el('div', { style: 'display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;' }, [
                el('div', { style: 'flex:1;min-width:250px;' }, [
                  el('div', { className: 'tele-card-kicker', text: `🏆 CHỐT CẤP ĐỘ • KỲ THI TỔNG KẾT ${activeTierObj.badge.toUpperCase()}` }),
                  el('h4', { style: 'font-size:18px;font-weight:800;margin-top:3px;color:var(--text);', text: certRec ? `🎖️ Đã Cấp Chứng Chỉ Vinh Danh ${activeTierObj.title} (${certRec.score10}/10)` : `Kỳ Thi Tổng Kết & Cấp Chứng Chỉ: ${activeTierObj.title} (20 Câu)` }),
                  el('p', { style: 'font-size:13px;color:var(--text-soft);margin-top:4px;line-height:1.5;', text: certRec
                    ? `Chúc mừng bạn đã chinh phục trọn vẹn ${activeTierObj.badge}! Bạn có thể mở lại Chứng chỉ Vinh Danh Linh thú 3D hoặc thi nâng điểm bất cứ lúc nào.`
                    : allTopicsInTierPassed
                    ? `Bạn đã vượt qua đầu ra cả ${tierTopics.length}/${tierTopics.length} chuyên đề! Hãy làm Bài Thi Tổng Kết 20 câu (cần > 5.0/10) để nhận Chứng Chỉ Vinh Danh 3D${nextTier ? ` và mở khóa ${nextTier.badge}` : ''}!`
                    : `🔒 Hoàn thành Bài Thi Đầu Ra (> 5.0/10) của đủ ${tierTopics.length} chuyên đề trong bậc này (hiện tại: ${tierTopics.filter((x) => passedTopicIdsSet.has(x.id)).length}/${tierTopics.length}) để mở khóa Kỳ Thi Tổng Kết Cấp Độ.`
                  })
                ]),
                el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' }, [
                  certRec
                    ? el('button', {
                        type: 'button',
                        className: 'emerald-action-btn',
                        text: '🎖️ Xem Chứng Chỉ Vinh Danh 3D',
                        onClick: () => openHonorCertificateModal({ langMeta, tierObj: activeTierObj, certRecord: certRec, userProfile: p })
                      })
                    : null,
                  allTopicsInTierPassed
                    ? el('button', {
                        type: 'button',
                        className: certRec ? 'outline-action-btn' : 'emerald-action-btn',
                        text: certRec ? '🔄 Thi lại Tổng kết Bậc' : '🏆 Vào Thi Tổng Kết Cấp Độ (20 Câu) →',
                        onClick: () => launchTierFinalExam(activeTierObj)
                      })
                    : el('span', { className: 'tele-lock-pill-indicator', text: `🔒 Đạt ${tierTopics.filter((x) => passedTopicIdsSet.has(x.id)).length}/${tierTopics.length} chuyên đề` })
                ])
              ])
            ])
          );
        }
      }

      renderTopicsList();
      rootMount.replaceChildren(
        ...[
          topBarCard,
          periodicRecallBanner,
          tierGrid,
          el('div', { className: 'section-head-row', style: 'margin-top:4px;' }, [
            el('div', {}, [
              el('h3', { text: searchKeyword ? `Tìm kiếm chuyên đề ${langMeta.nameVi}` : `${activeTierObj.title}` }),
              el('p', { className: 'section-sub', text: `${langMeta.standardName} — 7 khối bài giảng trực quan → Cam kết 72h/bài → Thi đầu ra 20 câu (> 5.0/10) mở khóa lũy tiến & Chứng chỉ Vinh danh 3D.` })
            ]),
            kwInp
          ]),
          topicsContainer
        ].filter(Boolean)
      );
    }

    return {
      async mount(container) {
        rootMount = container;
        await loadMasteryStore();
        syncDefaultsFromProfile();
        await refreshExamStore();
        render();
      },
      async syncAndRender() {
        await loadMasteryStore();
        syncDefaultsFromProfile();
        await refreshExamStore();
        render();
      },
      setCefrFilter(lvl) {
        syncDefaultsFromProfile();
        const slot = getLangSlot(activeLang);
        const tiers = GRAMMAR_CURRICULUM[activeLang]?.tiers || [];
        let reqIdx = -1;
        if (lvl === 'A2') reqIdx = 0;
        else if (lvl === 'B1') reqIdx = 1;
        else if (lvl === 'B2') reqIdx = 2;
        else if (lvl === 'C1') reqIdx = 3;
        if (reqIdx >= 0 && reqIdx <= (slot.unlockedTierIndex || 0) && tiers[reqIdx]) {
          activeTierId = tiers[reqIdx].id;
        }
        searchKeyword = '';
        activeExamSession = null;
        render();
      }
    };
  }


  function getCurriculumForLanguage(langId = 'en') {
    const norm = root.TeleCore.LearningTracks?.normalizeLanguageId?.(langId) || String(langId || 'en').toLowerCase();
    return GRAMMAR_CURRICULUM[norm] || GRAMMAR_CURRICULUM.en;
  }

  root.TeleCore.GrammarHub = {
    GRAMMAR_CURRICULUM,
    getCurriculumForLanguage,
    VALID_PHRASAL_VERB_STEMS,
    isGenuinePhrasalVerb,
    analyzeSelectionGrammarLocally,
    createGrammarHubController
  };
})();
