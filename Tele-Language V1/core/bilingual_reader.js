/*! Tele Language v5.4.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
const root =typeof globalThis !=='undefined' ? globalThis :window;
root.TeleCore =root.TeleCore || {};
if (root.TeleCore.__BILINGUAL_READER_LOADED__) return;
root.TeleCore.__BILINGUAL_READER_LOADED__ =true;
const BUILTIN_BOOKS =[
{
id:'book_little_prince',
title:'The Little Prince — The Fox & The Secret',
titleVi:'Hoàng Tử Bé — Cáo Nhỏ & Bí Mật Trái Tim',
author:'Antoine de Saint-Exupéry (Adapted)',
cefr:'A2',
genre:'Truyện Kinh Điển',
coverGradient:'linear-gradient(135deg, #1E3A8A 0%, #3B82F6 55%, #93C5FD 100%)',
estMins:6,
chapters:[
{
title:'Chapter 1: What Does "Tame" Mean?',
titleVi:'Chương 1: "Cảm hóa" nghĩa là gì?',
paragraphs:[
{
en:'It was then that the fox appeared. "Good morning," said the fox. "Good morning," the little prince responded politely, although when he turned around he saw nothing.',
vi:'Đúng lúc ấy, chú cáo xuất hiện. "Chào buổi sáng," cáo nói. "Chào buổi sáng," hoàng tử bé lịch sự đáp lời, dù khi quay lại cậu chẳng nhìn thấy ai cả.'
},
{
en:'"I am right here," the voice said, "under the apple tree." The little prince looked at him carefully. "Who are you?" he asked. "You are very pretty to look at."',
vi:'"Mình ở ngay đây," giọng nói vang lên, "dưới gốc cây táo này." Hoàng tử bé ngắm nhìn chú thật kỹ. "Bạn là ai thế?" cậu hỏi. "Trông bạn thật dễ thương."'
},
{
en:'"I am a fox," the fox said. "Come and play with me," proposed the little prince. "I am so unhappy." "I cannot play with you," the fox replied. "I am not tamed."',
vi:'"Mình là cáo," chú cáo đáp. "Lại đây chơi với mình đi," hoàng tử bé rủ. "Mình đang buồn lắm." "Mình không thể chơi với bạn được," cáo trả lời. "Mình chưa được cảm hóa."'
},
{
en:'"What does that mean — tame?" asked the little prince. "It is an act too often neglected," said the fox. "It means to establish ties. To me, you are still nothing more than a little boy who is just like a hundred thousand other little boys."',
vi:'"Thế nghĩa là sao — cảm hóa ấy?" hoàng tử bé hỏi. "Đó là điều mà người ta thường hay lãng quên," cáo nói. "Nó có nghĩa là tạo dựng những mối gắn kết. Với mình lúc này, bạn mới chỉ là một cậu bé giống như hàng trăm nghìn cậu bé khác."'
},
{
en:'"But if you tame me, then we shall need each other. To me, you will be unique in all the world. To you, I shall be unique in all the world."',
vi:'"Nhưng nếu bạn cảm hóa mình, tụi mình sẽ cần đến nhau. Với mình, bạn sẽ trở thành duy nhất trên đời. Và với bạn, mình cũng sẽ là duy nhất trên thế gian này."'
}
]
},
{
title:'Chapter 2: We Only See Clearly with the Heart',
titleVi:'Chương 2: Chỉ nhìn bằng trái tim mới thấy rõ',
paragraphs:[
{
en:'So the little prince tamed the fox. And when the hour of his departure drew near, the fox sighed softly. "Ah," said the fox, "I shall cry."',
vi:'Vậy là hoàng tử bé đã cảm hóa chú cáo. Và khi giờ chia tay đến gần, chú cáo khẽ thở dài. "Chao ôi," cáo nói, "mình sẽ bật khóc mất thôi."'
},
{
en:'"Then it has done you no good at all!" said the little prince. "It has done me good," said the fox, "because of the color of the wheat fields. Now every time the wind blows through the golden wheat, I will remember your golden hair."',
vi:'"Vậy thì việc đó chẳng mang lại điều gì tốt đẹp cho bạn cả!" hoàng tử bé thốt lên. "Có chứ," cáo đáp, "nhờ màu vàng óng của những cánh đồng lúa mì. Giờ đây mỗi khi gió lướt qua đồng lúa vàng, mình sẽ nhớ đến mái tóc vàng của bạn."'
},
{
en:'"Goodbye," said the fox. "And now here is my secret, a very simple secret: It is only with the heart that one can see rightly; what is essential is invisible to the eye."',
vi:'"Tạm biệt nhé," cáo nói. "Và đây là bí mật của mình, một bí mật rất đỗi giản dị: Người ta chỉ nhìn thấy thật rõ bằng trái tim; những điều cốt lõi nhất thì đôi mắt thường không thể nhìn thấy được."'
},
{
en:'"It is the time you have wasted for your rose that makes your rose so important. Men have forgotten this truth, but you must not forget it. You become responsible, forever, for what you have tamed."',
vi:'"Chính khoảng thời gian bạn đã dành cho bông hồng của mình mới làm bông hồng ấy trở nên quan trọng đến thế. Con người đã quên mất chân lý này, nhưng bạn thì đừng quên nhé. Bạn có trách nhiệm mãi mãi với những gì mình đã cảm hóa."'
}
]
}
]
},
{
id:'book_kyoto_bakery',
title:'The Rainy Night Bakery in Kyoto',
titleVi:'Tiệm Bánh Đêm Mưa Ở Kyoto',
author:'Tele Studio Originals',
cefr:'A2-B1',
genre:'Đời Sống Chữa Lành',
coverGradient:'linear-gradient(135deg, #0F766E 0%, #14B8A6 55%, #99F6E4 100%)',
estMins:5,
chapters:[
{
title:'Chapter 1: Warm Bread at Midnight',
titleVi:'Chương 1: Mùi bánh nướng lúc nửa đêm',
paragraphs:[
{
en:'At the end of a narrow cobblestone alley in Kyoto, a tiny wooden lantern flickers on only after ten at night. Most tourists walk right past the corner without noticing the warm scent of roasted chestnuts and butter.',
vi:'Ở cuối con hẻm nhỏ lát đá cuội tại Kyoto, một chiếc đèn lồng gỗ nhỏ xíu chỉ khẽ sáng lên sau mười giờ đêm. Hầu hết du khách đều lướt ngang qua góc phố mà chẳng nhận ra hương thơm ấm áp của hạt dẻ rang và bơ chín.'
},
{
en:'Kenji opened this late-night bakery five years ago for people who finish work after the last train slows down. Nurses, young illustrators, and tired graduate students drop by to warm their hands around a ceramic mug of barley tea.',
vi:'Kenji mở tiệm bánh đêm này cách đây năm năm dành cho những người tan làm khi chuyến tàu cuối đã thưa khách. Những y tá trực ca, họa sĩ minh họa trẻ và nghiên cứu sinh mệt nhoài thường ghé lại ủ ấm đôi tay bên cốc sứ trà lúa mạch.'
},
{
en:'"You do not need to say much when you are exhausted," Kenji often remarks with a calm smile. "Sometimes a crisp loaf straight from the oven speaks better than well-meaning advice."',
vi:'"Bạn chẳng cần phải nói nhiều khi đang kiệt sức," Kenji thường mỉm cười điềm tĩnh chia sẻ. "Đôi khi một ổ bánh giòn rụm vừa ra lò còn vỗ về tốt hơn cả những lời khuyên đầy thiện ý."'
},
{
en:'One rainy Tuesday, an architect named Hana stepped inside, soaking wet and carrying a tube of rejected blueprints. She sat quietly by the foggy window, listening to the rain tap steadily against the cedar roof.',
vi:'Vào một tối thứ Ba mưa tầm tã, nữ kiến trúc sư tên Hana bước vào tiệm, ướt sũng và ôm theo ống bản vẽ vừa bị từ chối. Cô lặng lẽ ngồi cạnh khung cửa kính mờ sương, lắng nghe tiếng mưa gõ đều đặn lên mái gỗ tuyết tùng.'
},
{
en:'Before she could figure out how to start over, Kenji placed a slice of honey toast beside her sketchbook. Looking at the golden crust, Hana realized that even setbacks need patience and gentle heat to rise.',
vi:'Trước khi cô kịp nghĩ ra cách bắt đầu lại từ đầu, Kenji đã đặt một lát bánh mì nướng mật ong cạnh cuốn sổ phác thảo của cô. Nhìn lớp vỏ bánh vàng ươm, Hana chợt nhận ra rằng ngay cả những vấp ngã cũng cần sự kiên nhẫn và hơi ấm dịu dàng để nở hoa.'
}
]
}
]
},
{
id:'book_sherlock_holmes',
title:'Sherlock Holmes — The Art of Observation',
titleVi:'Sherlock Holmes — Nghệ Thuật Quan Sát Tinh Vi',
author:'Arthur Conan Doyle (Curated Edition)',
cefr:'B1',
genre:'Trinh Thám Kinh Điển',
coverGradient:'linear-gradient(135deg, #312E81 0%, #4F46E5 55%, #A5B4FC 100%)',
estMins:7,
chapters:[
{
title:'Chapter 1: Seeing Versus Observing',
titleVi:'Chương 1: Khác biệt giữa Nhìn thấy và Quan sát',
paragraphs:[
{
en:'When I called upon my friend Sherlock Holmes on the second morning after Christmas, he was lounging upon the sofa in a purple dressing-gown, examining a worn felt hat through a magnifying lens.',
vi:'Khi tôi ghé thăm người bạn Sherlock Holmes vào buổi sáng thứ hai sau lễ Giáng sinh, anh ấy đang tựa lưng trên ghế sofa trong chiếc áo choàng tím, chăm chú soi một chiếc mũ phớt cũ sờn qua kính lúp.'
},
{
en:'"You see, Watson, but you do not observe," Holmes said, setting the lens aside. "The distinction is clear. For example, you have frequently seen the steps which lead up from the hall to this room."',
vi:'"Anh có nhìn đấy, Watson ạ, nhưng anh không hề quan sát," Holmes vừa nói vừa đặt chiếc kính sang bên. "Sự khác biệt rất rõ ràng. Chẳng hạn, anh đã vô số lần nhìn thấy những bậc cầu thang dẫn từ sảnh lên căn phòng này."'
},
{
en:'"Frequently," I answered. "How often?" "Well, some hundreds of times." "Then how many steps are there?" "How many? I have no idea!"',
vi:'"Thường xuyên là đằng khác," tôi đáp. "Bao nhiêu lần rồi?" "Chắc cũng vài trăm lần." "Vậy có tất cả bao nhiêu bậc thang?" "Bao nhiêu bậc ư? Tôi chịu chẳng biết!"'
},
{
en:'"Quite so! You have not observed. And yet you have seen. That is just my point. Now, I know that there are seventeen steps, because I have both seen and observed."',
vi:'"Đúng thế đấy! Anh chưa hề quan sát, dù mắt anh vẫn nhìn thấy. Ý tôi chính là ở chỗ đó. Còn tôi biết chắc có mười bảy bậc, bởi vì tôi vừa nhìn vừa quan sát."'
},
{
en:'In everyday life, people jump to conclusions before gathering sufficient evidence. It is a capital mistake to theorize before one has data; insensibly one begins to twist facts to suit theories, instead of theories to suit facts.',
vi:'Trong đời sống thường nhật, người ta hay vội vã kết luận trước khi thu thập đủ bằng chứng. Thật là một sai lầm nghiêm trọng khi lập giả thuyết trước khi có dữ liệu; vô hình trung ta sẽ bắt đầu bóp méo sự thật để khớp với giả thuyết, thay vì điều chỉnh giả thuyết theo sự thật.'
}
]
}
]
},
{
id:'book_deep_focus',
title:'Calm Focus in an Age of Distraction',
titleVi:'Sự Tập Trung Tĩnh Tại Giữa Thời Đại Xao Nhãng',
author:'Tele Non-Fiction Library',
cefr:'B1-B2',
genre:'Kỹ Năng & Tư Duy',
coverGradient:'linear-gradient(135deg, #1E293B 0%, #334155 55%, #64748B 100%)',
estMins:7,
chapters:[
{
title:'Chapter 1: Why Small Daily Sessions Beat Marathon Cramming',
titleVi:'Chương 1: Vì sao phiên học ngắn mỗi ngày thắng thế việc nhồi nhét?',
paragraphs:[
{
en:'Most ambitious learners start a new skill with overwhelming enthusiasm, promising themselves two hours of intense study every night. Within ten days, fatigue sets in, schedules collide, and the habit quietly falls apart.',
vi:'Hầu hết những người học giàu tham vọng đều bắt đầu một kỹ năng mới với sự hào hứng tràn trề, tự hứa sẽ học cật lực hai tiếng mỗi tối. Chỉ trong mười ngày, sự mệt mỏi ập đến, lịch trình chồng chéo và thói quen ấy âm thầm tan vỡ.'
},
{
en:'Cognitive scientists have demonstrated that memory consolidation relies far more on spaced repetition and emotional engagement than on sheer duration. Twelve focused minutes each morning outperform three exhausted hours on Sunday night.',
vi:'Các nhà khoa học nhận thức đã chứng minh rằng quá trình củng cố trí nhớ dựa vào sự lặp lại ngắt quãng và sự kết nối cảm xúc nhiều hơn hẳn so với tổng thời lượng ngồi bàn. Mười hai phút tập trung sâu mỗi sáng vượt xa ba tiếng đồng hồ rệu rã vào tối Chủ nhật.'
},
{
en:'When you read a passage in English without translating every single preposition in your head, your brain begins recognizing natural phrase chunks. Over time, expressions like "keep up with" or "make sense" become second nature.',
vi:'Khi bạn đọc một đoạn văn tiếng Anh mà không dịch ngầm từng giới từ nhỏ trong đầu, não bộ sẽ bắt đầu nhận diện các cụm từ tự nhiên theo khối. Theo thời gian, những cách diễn đạt như "keep up with" hay "make sense" sẽ trở thành phản xạ bản năng.'
},
{
en:'To protect your attention, remove unnecessary friction from your environment. Close noisy tabs, pick one meaningful chapter, and allow curiosity rather than pressure to guide your pace.',
vi:'Để bảo vệ sự chú tâm của bạn, hãy loại bỏ những lực cản không cần thiết khỏi không gian làm việc. Đóng bớt các tab ồn ào, chọn một chương sách ý nghĩa và để sự tò mò thay vì áp lực dẫn dắt nhịp độ của bạn.'
}
]
}
]
},
{
id:'book_clear_thinking',
title:'The Psychology of Everyday Decisions',
titleVi:'Tâm Lý Học Đằng Sau Những Quyết Định Thường Ngày',
author:'Behavioral Insights Press',
cefr:'B2',
genre:'Tâm Lý & IELTS',
coverGradient:'linear-gradient(135deg, #3B0764 0%, #6D28D9 55%, #A78BFA 100%)',
estMins:8,
chapters:[
{
title:'Chapter 1: The Sunk Cost Trap',
titleVi:'Chương 1: Chiếc bẫy Chi phí Chìm',
paragraphs:[
{
en:'Imagine buying a non-refundable ticket to an outdoor concert, only to wake up to freezing rain and fierce wind. Rational logic suggests staying warm at home, since the ticket money is gone regardless of what you choose.',
vi:'Hãy tưởng tượng bạn đã mua một tấm vé không hoàn tiền cho buổi hòa nhạc ngoài trời, nhưng sáng hôm đó trời lại đổ mưa lạnh buốt kèm gió giật. Tư duy hợp lý khuyên bạn nên ở nhà cho ấm, bởi số tiền mua vé đằng nào cũng đã mất dù bạn chọn thế nào.'
},
{
en:'Yet millions of people drag themselves into the storm simply so the ticket does not "go to waste." Economists call this cognitive bias the sunk cost fallacy: our tendency to continue an endeavor once we have invested time, money, or effort into it.',
vi:'Thế nhưng hàng triệu người vẫn cố lê bước ra giữa cơn bão chỉ để tấm vé không bị "lãng phí". Các nhà kinh tế học gọi thiên kiến nhận thức này là ngụy biện chi phí chìm: xu hướng tiếp tục bám víu vào một việc chỉ vì ta đã trót đầu tư thời gian, tiền bạc hay công sức vào đó.'
},
{
en:'This subtle trap shapes career paths, corporate projects, and personal relationships. People reluctant to admit an initial misjudgment often pour substantial resources into a failing strategy rather than cutting their losses early.',
vi:'Chiếc bẫy tinh vi này định hình cả con đường sự nghiệp, các dự án doanh nghiệp lẫn những mối quan hệ cá nhân. Những người ngại thừa nhận phán đoán sai ban đầu thường đổ thêm nguồn lực khổng lồ vào một chiến lược thất bại thay vì dứt khoát cắt lỗ sớm.'
},
{
en:'Whenever you face a tough crossroads, ask yourself one clarifying question: "If I were starting from scratch today with zero prior investment, would I still choose this path?" That single shift in perspective restores clarity.',
vi:'Bất cứ khi nào đứng trước ngã rẽ khó khăn, hãy tự hỏi mình một câu làm sáng tỏ vấn đề: "Nếu hôm nay mình bắt đầu từ con số không mà chưa từng đầu tư gì trước đó, liệu mình có còn chọn con đường này không?" Chỉ một sự dịch chuyển góc nhìn ấy thôi cũng đủ khôi phục sự sáng suốt.'
}
]
}
]
},
{
id:'book_digital_mind',
title:'Architects of Tomorrow’s Intelligence',
titleVi:'Những Kiến Trúc Sư Của Trí Tuệ Tương Lai',
author:'Academic & Tech Review',
cefr:'C1',
genre:'Khoa Học & Học Thuật',
coverGradient:'linear-gradient(135deg, #0F172A 0%, #1D4ED8 55%, #38BDF8 100%)',
estMins:9,
chapters:[
{
title:'Chapter 1: Human Judgment in an Automated Era',
titleVi:'Chương 1: Phán đoán con người trong kỷ nguyên tự động hóa',
paragraphs:[
{
en:'The rapid proliferation of generative models has fundamentally transformed how knowledge workers synthesize information, write software, and explore scientific hypotheses.',
vi:'Sự bùng nổ nhanh chóng của các mô hình tạo sinh đã làm biến đổi tận gốc rễ cách những người lao động tri thức tổng hợp thông tin, viết phần mềm và khám phá các giả thuyết khoa học.'
},
{
en:'Nevertheless, fluency on the surface should never be conflated with genuine comprehension. Algorithmic systems excel at statistical pattern matching, yet they lack lived experience, moral accountability, and contextual intuition.',
vi:'Tuy nhiên, sự trôi chảy trên bề mặt ngôn từ không bao giờ nên bị đánh đồng với sự thấu hiểu thực thụ. Các hệ thống thuật toán xuất sắc trong việc đối khớp quy luật thống kê, song chúng thiếu đi trải nghiệm sống, trách nhiệm đạo đức và trực giác ngữ cảnh.'
},
{
en:'Consequently, the most resilient professionals of the coming decade will not be passive consumers of automated outputs, but discerning editors capable of scrutinizing assumptions and asking penetrating questions.',
vi:'Hệ quả là, những chuyên gia bản lĩnh và bền bỉ nhất trong thập kỷ tới sẽ không phải là người tiêu thụ thụ động các kết quả tự động, mà là những người biên tập sắc sảo có khả năng thẩm định giả định và đặt ra những câu hỏi đi xuyên bản chất.'
},
{
en:'Mastering a global language empowers thinkers to cross cultural boundaries, corroborate primary sources directly, and articulate nuanced arguments with unmistakable precision.',
vi:'Làm chủ một ngôn ngữ toàn cầu trao quyền cho người tư duy vượt qua ranh giới văn hóa, kiểm chứng trực tiếp các nguồn tài liệu gốc và diễn đạt những lập luận tinh tế với độ chuẩn xác không thể nhầm lẫn.'
}
]
}
]
}
,
{
  "id": "zh_book_morning_tea",
  "lang": "zh",
  "title": "胡同清晨的一杯热茶",
  "titleVi": "Tách Trà Nóng Buổi Sớm Trong Ngõ Nhỏ Bắc Kinh",
  "author": "Tele Hán Ngữ Originals",
  "cefr": "HSK 1–2",
  "genre": "Đời Sống Sơ Cấp",
  "coverGradient": "linear-gradient(135deg, #991B1B 0%, #DC2626 55%, #FCA5A5 100%)",
  "estMins": 5,
  "chapters": [
    {
      "title": "第一章：慢下来的早晨",
      "titleVi": "Chương 1: Buổi sáng sống chậm lại",
      "paragraphs": [
        {
          "en": "每天早上六点半，北京的小胡同里非常安静。林爷爷总是准时打开院子的木门，先给门口的花浇水，然后泡一壶茉莉花茶。",
          "vi": "Mỗi sáng lúc sáu giờ rưỡi, trong con ngõ nhỏ ở Bắc Kinh vô cùng yên tĩnh. Ông Lâm luôn mở cánh cửa gỗ của sân nhà đúng giờ, trước tiên tưới nước cho hoa trước cửa, sau đó pha một ấm trà hoa nhài."
        },
        {
          "en": "住在隔壁的越南留学生小安起床后，常常笑着跟林爷爷打招呼：“林爷爷，早上好！今天天气真暖和。”",
          "vi": "Cậu du học sinh Việt Nam tên Tiểu An sống ở sát vách sau khi thức dậy thường mỉm cười chào ông Lâm: “Cháu chào ông Lâm buổi sáng ạ! Thời tiết hôm nay ấm áp thật.”"
        },
        {
          "en": "林爷爷每次都会请小安坐下来喝一杯热茶。虽然小安刚学了半年汉语，但是他不怕说错，每天都认真地听林爷爷讲北京的故事。",
          "vi": "Lần nào ông Lâm cũng mời Tiểu An ngồi xuống uống một chén trà nóng. Tuy Tiểu An mới học tiếng Trung được nửa năm, nhưng cậu không sợ nói sai, ngày nào cũng chăm chú nghe ông Lâm kể chuyện Bắc Kinh."
        },
        {
          "en": "小安发现，学习一门语言最好的方法，不是只坐在房间里背单词，而是走出门去，和身边的人真诚地聊天。",
          "vi": "Tiểu An nhận ra rằng, cách tốt nhất để học một ngôn ngữ không phải chỉ ngồi trong phòng học thuộc lòng từ đơn, mà là bước ra khỏi cửa và trò chuyện chân thành với những người xung quanh."
        }
      ]
    }
  ]
},
{
  "id": "zh_book_chengdu_rain",
  "lang": "zh",
  "title": "成都雨夜的小书店",
  "titleVi": "Hiệu Sách Nhỏ Đêm Mưa Thành Đô",
  "author": "Tele Hán Ngữ Originals",
  "cefr": "HSK 3",
  "genre": "Chữa Lành & Văn Hóa",
  "coverGradient": "linear-gradient(135deg, #065F46 0%, #10B981 55%, #A7F3D0 100%)",
  "estMins": 6,
  "chapters": [
    {
      "title": "第一章：灯光下的书香",
      "titleVi": "Chương 1: Hương sách dưới ánh đèn vàng",
      "paragraphs": [
        {
          "en": "在成都一条种满竹子的老街尽头，有一家营业到深夜十一点的独立书店。每当下雨的夜晚，暖黄色的灯光就会透过玻璃窗照在石板路上。",
          "vi": "Ở cuối một con phố cổ trồng đầy trúc tại Thành Đô, có một hiệu sách độc lập mở cửa đến tận mười một giờ đêm. Mỗi đêm trời đổ mưa, ánh đèn vàng ấm áp lại xuyên qua khung cửa kính chiếu lên mặt đường lát đá."
        },
        {
          "en": "店主陈姐以前在一家大公司做项目管理，天天加班到很晚。后来她决定把节奏放慢，用积蓄开了这家既有好书又有手冲咖啡的小店。",
          "vi": "Chị Trần chủ tiệm trước đây làm quản lý dự án tại một công ty lớn, ngày nào cũng tăng ca đến rất muộn. Sau này chị quyết định sống chậm lại, dùng khoản tiền tiết kiệm mở tiệm nhỏ vừa có sách hay vừa có cà phê pha tay này."
        },
        {
          "en": "不管是准备考试的大学生，还是刚下班的年轻人，只要推开门走进来，就能把一天的压力暂时留在门外。",
          "vi": "Bất kể là sinh viên đại học đang ôn thi hay những người trẻ vừa tan ca, chỉ cần đẩy cửa bước vào trong là có thể tạm gác lại mọi áp lực của một ngày ở bên ngoài cánh cửa."
        },
        {
          "en": "如果你有机会去成都旅行，不妨在一个微雨的傍晚走进老街，选一本喜欢的散文集，感受这座城市特有的从容与温暖。",
          "vi": "Nếu bạn có dịp đi du lịch Thành Đô, chi bằng vào một chiều mưa bụi hãy ghé vào phố cổ, chọn một tập tản văn yêu thích và cảm nhận sự ung dung, ấm áp rất riêng của thành phố này."
        }
      ]
    }
  ]
},
{
  "id": "zh_book_habit_power",
  "lang": "zh",
  "title": "微习惯的力量：每天进步百分之一",
  "titleVi": "Sức Mạnh Của Thói Quen Nhỏ: Tiến Bộ 1% Mỗi Ngày",
  "author": "Thư Viện Kỹ Năng HSK 4",
  "cefr": "HSK 4",
  "genre": "Tư Duy & Học Tập",
  "coverGradient": "linear-gradient(135deg, #1E3A8A 0%, #2563EB 55%, #93C5FD 100%)",
  "estMins": 7,
  "chapters": [
    {
      "title": "第一章：为什么坚持十五分钟胜过周末突击",
      "titleVi": "Chương 1: Vì sao kiên trì 15 phút thắng thế việc học dồn cuối tuần",
      "paragraphs": [
        {
          "en": "许多人在制定新年计划时，总喜欢定下非常宏大的目标，比如每天背一百个生词或者练习两个小时听力。然而不到两个星期，疲惫感就会让人想要放弃。",
          "vi": "Rất nhiều người khi lập kế hoạch năm mới luôn thích đặt ra những mục tiêu thật đồ sộ, chẳng hạn mỗi ngày học thuộc một trăm từ mới hoặc luyện nghe suốt hai tiếng. Thế nhưng chưa đầy hai tuần, cảm giác kiệt sức đã khiến người ta muốn bỏ cuộc."
        },
        {
          "en": "心理学研究表明，大脑更擅长通过高频、短时间的重复来建立长期记忆。每天早晨专注学习十五分钟，效果远远好于周末熬夜突击三个小时。",
          "vi": "Nghiên cứu tâm lý học chỉ ra rằng não bộ giỏi thiết lập trí nhớ dài hạn thông qua sự lặp lại tần suất cao trong thời gian ngắn hơn nhiều. Mỗi sáng tập trung học mười lăm phút mang lại hiệu quả vượt xa việc thức khuya học dồn ba tiếng dịp cuối tuần."
        },
        {
          "en": "当你把阅读汉语文章和朗读例句变成像刷牙一样自然的日常习惯时，语感就会在不知不觉中慢慢培养起来。",
          "vi": "Khi bạn biến việc đọc bài viết tiếng Trung và đọc to câu ví dụ thành thói quen thường nhật tự nhiên như đánh răng, cảm quan ngôn ngữ sẽ âm thầm được bồi đắp tự lúc nào không hay."
        }
      ]
    }
  ]
},
{
  "id": "zh_book_ai_humanity",
  "lang": "zh",
  "title": "人工智能时代的深度思考与人文素养",
  "titleVi": "Tư Duy Chiều Sâu & Tố Chất Nhân Văn Trong Kỷ Nguyên AI",
  "author": "Bình Luận Học Thuật HSK 5–6",
  "cefr": "HSK 5–6",
  "genre": "Khoa Học & Học Thuật",
  "coverGradient": "linear-gradient(135deg, #312E81 0%, #4F46E5 55%, #C7D2FE 100%)",
  "estMins": 8,
  "chapters": [
    {
      "title": "第一章：算法之外的洞察力",
      "titleVi": "Chương 1: Năng lực thấu thị nằm ngoài thuật toán",
      "paragraphs": [
        {
          "en": "随着人工智能技术的飞速发展，信息检索与基础翻译的门槛正以前所未有的速度降低。然而，工具的便捷并不意味着人类可以放弃独立思考的能力。",
          "vi": "Cùng với sự phát triển thần tốc của công nghệ trí tuệ nhân tạo, rào cản trong tra cứu thông tin và dịch thuật cơ bản đang hạ thấp với tốc độ chưa từng có. Tuy nhiên, sự tiện lợi của công cụ không đồng nghĩa với việc con người có thể từ bỏ năng lực tư duy độc lập."
        },
        {
          "en": "在跨文化合作与商务谈判中，真正决定成败的往往不是字面意思的转换，而是对彼此文化背景、价值观念以及言外之意的深刻洞察。",
          "vi": "Trong hợp tác đa văn hóa và đàm phán thương mại, điều thực sự quyết định thành bại thường không nằm ở việc chuyển đổi nghĩa bề mặt câu chữ, mà ở sự thấu hiểu sâu sắc bối cảnh văn hóa, hệ giá trị và hàm ý ẩn sau lời nói của nhau."
        },
        {
          "en": "因此，系统地掌握一门外语并坚持深度阅读，不仅能拓宽我们的视野，更能在潜移默化中塑造出不可替代的判断力与创造力。",
          "vi": "Do đó, làm chủ một ngoại ngữ một cách có hệ thống và kiên trì đọc sâu không chỉ mở rộng tầm nhìn, mà còn mưa dầm thấm lâu hun đúc nên năng lực phán đoán và sức sáng tạo không thể thay thế."
        }
      ]
    }
  ]
},
{
  "id": "ko_book_han_river",
  "lang": "ko",
  "title": "한강 공원의 따뜻한 오후",
  "titleVi": "Buổi Chiều Ấm Áp Bên Công Viên Sông Hàn",
  "author": "Tele Hàn Ngữ Originals",
  "cefr": "TOPIK 1–2",
  "genre": "Đời Sống Sơ Cấp",
  "coverGradient": "linear-gradient(135deg, #1D4ED8 0%, #3B82F6 55%, #BAE6FD 100%)",
  "estMins": 5,
  "chapters": [
    {
      "title": "제1장: 자전거와 따뜻한 커피",
      "titleVi": "Chương 1: Xe đạp và ly cà phê ấm",
      "paragraphs": [
        {
          "en": "토요일 오후에 날씨가 정말 맑고 따뜻했어요. 민준 씨와 베트남에서 온 유학생 하린 씨는 한강 공원에서 만나기로 했어요.",
          "vi": "Chiều thứ Bảy thời tiết thực sự quang đãng và ấm áp. Minjun và Harin — cô du học sinh đến từ Việt Nam — đã hẹn gặp nhau ở công viên sông Hàn."
        },
        {
          "en": "두 사람은 먼저 자전거를 빌려서 강변을 따라 천천히 달렸어요. 시원한 바람이 불어서 기분이 아주 상쾌했어요.",
          "vi": "Hai người trước tiên thuê xe đạp rồi chầm chậm đạp dọc theo bờ sông. Làn gió mát lành thổi qua khiến tâm trạng vô cùng sảng khoái."
        },
        {
          "en": "운동을 한 후에 두 사람은 벤치에 앉아서 따뜻한 커피를 마시고 한국어와 베트남어로 재미있게 이야기했어요.",
          "vi": "Sau khi vận động xong, hai người ngồi trên ghế dài uống cà phê ấm và trò chuyện vui vẻ bằng cả tiếng Hàn lẫn tiếng Việt."
        },
        {
          "en": "하린 씨는 수첩에 오늘 새로 배운 표현들을 적었어요. 좋은 친구와 함께 대화하니까 한국어가 훨씬 더 친근하게 느껴졌어요.",
          "vi": "Harin ghi chép lại những biểu đạt mới học được hôm nay vào sổ tay. Vì được trò chuyện cùng người bạn tốt nên tiếng Hàn trở nên gần gũi hơn hẳn."
        }
      ]
    }
  ]
},
{
  "id": "ko_book_jeonju_hanok",
  "lang": "ko",
  "title": "전주 한옥마을의 조용한 찻집",
  "titleVi": "Quán Trà Yên Bình Ở Làng Cổ Hanok Jeonju",
  "author": "Tele Hàn Ngữ Originals",
  "cefr": "TOPIK 3",
  "genre": "Du Lịch & Văn Hóa",
  "coverGradient": "linear-gradient(135deg, #0F766E 0%, #14B8A6 55%, #99F6E4 100%)",
  "estMins": 6,
  "chapters": [
    {
      "title": "제1장: 나무 향기와 유자차",
      "titleVi": "Chương 1: Hương gỗ trầm và chén trà thanh yên",
      "paragraphs": [
        {
          "en": "가을 단풍이 아름답게 물든 주말에 저는 기차를 타고 전주 한옥마을로 혼자 짧은 여행을 떠났습니다.",
          "vi": "Vào một dịp cuối tuần khi lá phong mùa thu nhuộm màu tuyệt đẹp, tôi đã lên tàu thực hiện một chuyến du lịch ngắn một mình tới làng cổ Hanok Jeonju."
        },
        {
          "en": "사람들로 붐비는 큰길을 벗어나 작은 골목으로 들어가자, 오래된 소나무가 있는 아담한 전통 찻집이 눈에 띄었습니다.",
          "vi": "Vừa rời khỏi con đường lớn đông đúc để rẽ vào một con hẻm nhỏ, một quán trà truyền thống xinh xắn có cây thông già đã đập vào mắt tôi."
        },
        {
          "en": "창가 자리에 앉아 향긋한 유자차를 마시며 처마 끝으로 비치는 가을 햇살을 바라보니, 그동안 쌓였던 피로가 눈 녹듯 사라졌습니다.",
          "vi": "Ngồi bên khung cửa sổ nhâm nhi chén trà thanh yên thơm dịu và ngắm nắng thu chiếu qua hiên mái ngói, mọi mệt mỏi tích tụ bấy lâu bỗng tan biến như tuyết gặp nắng."
        },
        {
          "en": "가끔은 바쁜 일상에서 잠시 멈추어 서서 나만의 속도를 되찾는 시간이 꼭 필요하다는 것을 다시 한번 깨달았습니다.",
          "vi": "Tôi một lần nữa nhận ra rằng đôi khi ta thật sự cần khoảng thời gian tạm dừng lại giữa nhịp sống bận rộn để tìm lại tốc độ của riêng mình."
        }
      ]
    }
  ]
},
{
  "id": "ko_book_slump_overcome",
  "lang": "ko",
  "title": "외국어 슬럼프를 넘어서는 작은 습관",
  "titleVi": "Thói Quen Nhỏ Vượt Qua Ngưỡng Chững Khi Học Ngoại Ngữ",
  "author": "Thư Viện Kỹ Năng TOPIK 4",
  "cefr": "TOPIK 4",
  "genre": "Phương Pháp Học",
  "coverGradient": "linear-gradient(135deg, #4338CA 0%, #6366F1 55%, #C7D2FE 100%)",
  "estMins": 7,
  "chapters": [
    {
      "title": "제1장: 실력이 보이지 않게 자라는 시간",
      "titleVi": "Chương 1: Khoảng thời gian năng lực âm thầm lớn lên",
      "paragraphs": [
        {
          "en": "외국어를 중급 단계까지 배우다 보면 누구나 한 번쯤 열심히 공부하는데도 실력이 제자리에 머물러 있는 것 같은 답답함을 느낍니다.",
          "vi": "Khi học ngoại ngữ đến giai đoạn trung cấp, bất kỳ ai cũng ít nhất một lần cảm thấy bức bối vì dù học chăm chỉ nhưng năng lực dường như vẫn giẫm chân tại chỗ."
        },
        {
          "en": "하지만 언어학자들은 이 시기가 성장이 멈춘 것이 아니라, 머릿속에 흩어져 있던 어휘와 문법이 하나의 탄탄한 체계로 연결되는 과정이라고 설명합니다.",
          "vi": "Thế nhưng các nhà ngôn ngữ học giải thích rằng giai đoạn này không phải sự phát triển bị ngừng lại, mà là quá trình từ vựng và ngữ pháp vốn rời rạc trong đầu đang kết nối thành một hệ thống vững chắc."
        },
        {
          "en": "조급한 마음을 내려놓고 매일 정해진 시간에 소리 내어 읽기와 짧은 문장 쓰기를 이어 간다면, 어느 날 문득 자막 없이도 자연스럽게 이해되는 순간을 맞이하게 될 것입니다.",
          "vi": "Nếu buông bỏ tâm lý nóng vội và tiếp tục đọc to cùng viết câu ngắn vào khung giờ cố định mỗi ngày, một ngày nào đó bạn sẽ bất chợt đón nhận khoảnh khắc hiểu tự nhiên mà chẳng cần phụ đề."
        }
      ]
    }
  ]
},
{
  "id": "ko_book_work_harmony",
  "lang": "ko",
  "title": "디지털 시대의 깊은 몰입과 소통의 품격",
  "titleVi": "Sự Đắm Chìm Sâu & Phẩm Cách Giao Tiếp Thời Đại Số",
  "author": "Chuyên San Học Thuật TOPIK 5–6",
  "cefr": "TOPIK 5–6",
  "genre": "Xã Luận & Học Thuật",
  "coverGradient": "linear-gradient(135deg, #1E293B 0%, #334155 55%, #94A3B8 100%)",
  "estMins": 8,
  "chapters": [
    {
      "title": "제1장: 본질에 집중하는 힘",
      "titleVi": "Chương 1: Sức mạnh của việc tập trung vào bản chất",
      "paragraphs": [
        {
          "en": "수많은 알림과 짧은 영상이 끊임없이 주의를 분산시키는 현대 사회에서, 한 가지 주제에 깊이 몰입하는 능력은 그 어느 때보다 희소하고 가치 있는 역량이 되었다.",
          "vi": "Trong xã hội hiện đại nơi vô số thông báo và video ngắn không ngừng làm phân tán sự chú ý, năng lực đắm chìm sâu vào một chủ đề đã trở thành phẩm chất quý hiếm và giá trị hơn bao giờ hết."
        },
        {
          "en": "더 나아가 글로벌 업무 환경에서는 단순히 정보를 빠르게 전달하는 것을 넘어, 상대방의 문화적 맥락을 존중하며 논리적으로 설득하는 소통의 품격이 요구된다.",
          "vi": "Xa hơn nữa, trong môi trường làm việc toàn cầu, vượt lên trên việc chỉ truyền đạt thông tin nhanh chóng, người ta đòi hỏi phẩm cách giao tiếp biết tôn trọng ngữ cảnh văn hóa của đối phương và thuyết phục một cách logic."
        },
        {
          "en": "결국 깊이 있는 독서와 성찰을 통해 다져진 언어 능력만이 자동화된 기술이 대체할 수 없는 인간 고유의 통찰을 빛나게 해 줄 것이다.",
          "vi": "Sau cùng, chỉ có năng lực ngôn ngữ được tôi luyện qua việc đọc sâu và chiêm nghiệm mới làm tỏa sáng sự thấu suốt đặc trưng của con người mà công nghệ tự động không thể thay thế."
        }
      ]
    }
  ]
},
{
  "id": "de_book_berlin_sunday",
  "lang": "de",
  "title": "Ein ruhiger Sonntagmorgen in Berlin",
  "titleVi": "Buổi Sáng Chủ Nhật Yên Bình Tại Berlin",
  "author": "Tele Deutsch Originals",
  "cefr": "A1–A2",
  "genre": "Đời Sống Sơ Cấp",
  "coverGradient": "linear-gradient(135deg, #78350F 0%, #D97706 55%, #FDE68A 100%)",
  "estMins": 5,
  "chapters": [
    {
      "title": "Kapitel 1: Frische Brötchen und Sonnenschein",
      "titleVi": "Chương 1: Bánh mì nướng giòn và nắng sớm",
      "paragraphs": [
        {
          "en": "Am Sonntag sind in Deutschland fast alle Supermärkte geschlossen, aber die kleine Bäckerei an der Ecke öffnet schon um sieben Uhr.",
          "vi": "Vào ngày Chủ nhật ở Đức hầu như tất cả các siêu thị đều đóng cửa, nhưng tiệm bánh mì nhỏ ở góc phố đã mở cửa từ lúc bảy giờ sáng."
        },
        {
          "en": "Lukas zieht seine warme Jacke an und geht zu Fuß zur Bäckerei. Schon auf der Straße riecht es wunderbar nach frischem Brot und Kaffee.",
          "vi": "Lukas mặc chiếc áo khoác ấm vào và đi bộ tới tiệm bánh. Ngay từ ngoài phố đã tỏa hương bánh mì mới nướng và cà phê thơm phức."
        },
        {
          "en": "„Guten Morgen! Ich hätte gern vier knusprige Brötchen und zwei Croissants, bitte“, sagt Lukas freundlich zur Verkäuferin.",
          "vi": "“Chào buổi sáng! Cho tôi lấy bốn chiếc bánh mì nhỏ giòn và hai bánh sừng bò nhé,” Lukas thân thiện nói với cô bán hàng."
        },
        {
          "en": "Zu Hause deckt er mit seiner Schwester den Tisch auf dem Balkon. Sie frühstücken langsam in der Morgensonne und planen einen Spaziergang im Park.",
          "vi": "Về đến nhà, cậu cùng em gái bày bàn ăn ngoài ban công. Họ thong thả ăn sáng dưới ánh nắng mai và lên kế hoạch đi dạo trong công viên."
        }
      ]
    }
  ]
},
{
  "id": "de_book_heidelberg_train",
  "lang": "de",
  "title": "Mit dem Zug nach Heidelberg",
  "titleVi": "Chuyến Tàu Tới Thành Phố Cổ Heidelberg",
  "author": "Tele Deutsch Originals",
  "cefr": "B1",
  "genre": "Du Lịch & Du Học",
  "coverGradient": "linear-gradient(135deg, #065F46 0%, #059669 55%, #6EE7B7 100%)",
  "estMins": 6,
  "chapters": [
    {
      "title": "Kapitel 1: Die Alte Brücke am Neckar",
      "titleVi": "Chương 1: Cây cầu cổ bên dòng sông Neckar",
      "paragraphs": [
        {
          "en": "Als Minh sein erstes Semester in Frankfurt beendet hatte, beschloss er, am Wochenende mit dem Regionalzug nach Heidelberg zu fahren.",
          "vi": "Khi Minh vừa hoàn thành học kỳ đầu tiên tại Frankfurt, cậu quyết định đi tàu vùng tới Heidelberg vào dịp cuối tuần."
        },
        {
          "en": "Während der Fahrt schaute er aus dem Fenster auf grüne Hügel und kleine Dörfer. Neben ihm saß eine ältere Dame, mit der er schnell ins Gespräch kam.",
          "vi": "Trong suốt chuyến đi, cậu nhìn qua khung cửa sổ ngắm những ngọn đồi xanh mướt và các ngôi làng nhỏ. Ngồi cạnh cậu là một bác gái lớn tuổi mà cậu nhanh chóng bắt chuyện làm quen."
        },
        {
          "en": "Sie empfahl ihm einen schmalen Weg, den sogenannten Philosophenweg, von dem aus man einen herrlichen Blick auf das Schloss und den Fluss Neckar hat.",
          "vi": "Bác ấy gợi ý cho cậu một lối đi nhỏ mang tên Con đường Triết gia (Philosophenweg), nơi có tầm nhìn tuyệt đẹp hướng ra tòa lâu đài và dòng sông Neckar."
        },
        {
          "en": "Oben auf dem Hügel merkte Minh, wie sehr sich das tägliche Deutschlernen gelohnt hatte: Jedes echte Gespräch machte das fremde Land ein Stück vertrauter.",
          "vi": "Đứng trên ngọn đồi, Minh cảm nhận rõ việc học tiếng Đức mỗi ngày xứng đáng biết bao: mỗi cuộc trò chuyện thực tế lại làm đất nước xa lạ trở nên thân thuộc hơn một chút."
        }
      ]
    }
  ]
},
{
  "id": "de_book_deep_learning",
  "lang": "de",
  "title": "Die Kunst der Beständigkeit beim Sprachenlernen",
  "titleVi": "Nghệ Thuật Của Sự Bền Bỉ Khi Chinh Phục Ngoại Ngữ",
  "author": "Goethe B2 Lesebibliothek",
  "cefr": "B2",
  "genre": "Tư Duy & Học Tập",
  "coverGradient": "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 55%, #93C5FD 100%)",
  "estMins": 7,
  "chapters": [
    {
      "title": "Kapitel 1: Warum Regelmäßigkeit wichtiger ist als Perfektion",
      "titleVi": "Chương 1: Vì sao sự đều đặn quan trọng hơn chủ nghĩa hoàn hảo",
      "paragraphs": [
        {
          "en": "Viele Lernende zögern im Alltag zu sprechen, weil sie befürchten, den falschen Artikel zu wählen oder eine Endung im Nebensatz zu verwechseln.",
          "vi": "Nhiều người học ngần ngại mở lời trong đời sống thường nhật vì lo sợ chọn sai mạo từ hoặc nhầm lẫn một đuôi từ trong mệnh đề phụ."
        },
        {
          "en": "Doch Sprachwissenschaftler betonen immer wieder, dass Fehler kein Zeichen des Scheiterns sind, sondern eine notwendige Voraussetzung für echten Lernfortschritt.",
          "vi": "Thế nhưng các nhà ngôn ngữ học luôn nhấn mạnh rằng lỗi sai không phải dấu hiệu của thất bại, mà là điều kiện tiên quyết tất yếu cho sự tiến bộ thực chất."
        },
        {
          "en": "Je häufiger man neue Strukturen in eigenen Sätzen ausprobiert und laut vorliest, desto schneller entwickeln sich sichere Automatismen im Gehirn.",
          "vi": "Người ta càng thường xuyên thử nghiệm các cấu trúc mới trong câu văn của chính mình và đọc thành tiếng, các phản xạ tự động vững chắc trong não bộ càng hình thành nhanh hơn."
        }
      ]
    }
  ]
},
{
  "id": "de_book_sustainability_tech",
  "lang": "de",
  "title": "Verantwortung und Innovation im Zeitalter der KI",
  "titleVi": "Trách Nhiệm & Đổi Mới Sáng Tạo Trong Kỷ Nguyên Trí Tuệ Nhân Tạo",
  "author": "Akademische Lesetexte C1",
  "cefr": "C1",
  "genre": "Khoa Học & Học Thuật",
  "coverGradient": "linear-gradient(135deg, #0F172A 0%, #334155 55%, #94A3B8 100%)",
  "estMins": 8,
  "chapters": [
    {
      "title": "Kapitel 1: Menschliches Urteilsvermögen in einer vernetzten Welt",
      "titleVi": "Chương 1: Năng lực phán đoán con người trong thế giới kết nối",
      "paragraphs": [
        {
          "en": "Die fortschreitende Digitalisierung und der Einsatz leistungsfähiger Algorithmen stellen sowohl Unternehmen als auch Hochschulen vor völlig neue Herausforderungen.",
          "vi": "Quá trình số hóa ngày càng sâu rộng cùng việc ứng dụng các thuật toán hiệu năng cao đang đặt cả doanh nghiệp lẫn các trường đại học trước những thách thức hoàn toàn mới."
        },
        {
          "en": "Während automatisierte Systeme große Datenmengen in Sekundenschnelle auswerten können, bleibt das kritische Abwägen ethischer und gesellschaftlicher Folgen eine unverzichtbare Aufgabe des Menschen.",
          "vi": "Trong khi các hệ thống tự động có thể phân tích khối lượng dữ liệu khổng lồ chỉ trong tích tắc, việc cân nhắc phản biện các hệ quả đạo đức và xã hội vẫn là nhiệm vụ không thể thiếu của con người."
        },
        {
          "en": "Eine präzise Sprachbeherrschung erweist sich dabei als Schlüsselkompetenz, um komplexe Zusammenhänge differenziert darzustellen und tragfähige Lösungen im internationalen Dialog zu erarbeiten.",
          "vi": "Khả năng làm chủ ngôn ngữ chuẩn xác qua đó chứng tỏ là năng lực then chốt để trình bày thấu đáo các mối liên hệ phức tạp và xây dựng những giải pháp bền vững trong đối thoại quốc tế."
        }
      ]
    }
  ]
},
{
  "id": "ja_book_kamakura_cafe",
  "lang": "ja",
  "title": "鎌倉の海辺の小さな喫茶店",
  "titleVi": "Quán Cà Phê Nhỏ Bên Bờ Biển Kamakura",
  "author": "Tele Nhật Ngữ Originals",
  "cefr": "N5",
  "genre": "Đời Sống Sơ Cấp",
  "coverGradient": "linear-gradient(135deg, #9D174D 0%, #EC4899 55%, #FBCFE8 100%)",
  "estMins": 5,
  "chapters": [
    {
      "title": "第一話：朝の海と温かい紅茶",
      "titleVi": "Chương 1: Biển sớm và tách hồng trà ấm",
      "paragraphs": [
        {
          "en": "日曜日の朝、私は小さい電車に乗って、鎌倉の海へ行きました。空はとても青くて、涼しい風が吹いていました。",
          "vi": "Sáng Chủ nhật, tôi lên chuyến tàu điện nhỏ đi ra bờ biển Kamakura. Bầu trời xanh ngắt và có làn gió mát lành đang thổi."
        },
        {
          "en": "駅の近くに、白い壁の静かな喫茶店があります。店の中には優しい音楽が流れていて、木のテーブルが五つ並んでいます。",
          "vi": "Ở gần nhà ga có một quán nước yên tĩnh với bức tường trắng. Bên trong quán vang lên tiếng nhạc dịu dàng và có năm chiếc bàn gỗ xếp ngay ngắn."
        },
        {
          "en": "私は窓のそばに座って、温かい紅茶とたまごサンドを注文しました。マスターは「ゆっくりどうぞ」と言って、にっこり笑いました。",
          "vi": "Tôi ngồi cạnh cửa sổ, gọi một tách hồng trà ấm và bánh sandwich trứng. Bác chủ quán nói “Mời cháu cứ thong thả thưởng thức nhé” rồi mỉm cười hiền hậu."
        },
        {
          "en": "海を見ながら日本語の日記を少し書きました。とても楽しくて穏やかな週末の朝でした。",
          "vi": "Tôi vừa ngắm biển vừa viết một đoạn nhật ký ngắn bằng tiếng Nhật. Đó là một buổi sáng cuối tuần thật vui và bình yên."
        }
      ]
    }
  ]
},
{
  "id": "ja_book_tokyo_seasons",
  "lang": "ja",
  "title": "東京の留学生と四季の楽しみ",
  "titleVi": "Du Học Sinh Ở Tokyo & Niềm Vui Bốn Mùa",
  "author": "Tele Nhật Ngữ Originals",
  "cefr": "N4",
  "genre": "Du Học & Văn Hóa",
  "coverGradient": "linear-gradient(135deg, #065F46 0%, #10B981 55%, #A7F3D0 100%)",
  "estMins": 6,
  "chapters": [
    {
      "title": "第一話：少しずつ慣れてきた毎日",
      "titleVi": "Chương 1: Những ngày dần trở nên thân thuộc",
      "paragraphs": [
        {
          "en": "日本へ留学に来たばかりの頃は、電車の乗り換えが複雑で、お店の人の話すスピードも速く感じられました。",
          "vi": "Hồi mới sang Nhật du học, việc đổi tuyến tàu điện thật phức tạp, mà tốc độ nói của nhân viên cửa hàng tôi cũng cảm thấy rất nhanh."
        },
        {
          "en": "しかし、アルバイト先の先輩が分からない表現をいつも丁寧に教えてくれたおかげで、三ヶ月後には自信を持って会話できるようになりました。",
          "vi": "Tuy nhiên, nhờ anh chị tiền bối ở chỗ làm thêm luôn tận tình chỉ dạy những cách diễn đạt chưa hiểu, sau ba tháng tôi đã trở nên có thể trò chuyện đầy tự tin."
        },
        {
          "en": "春には公園で桜を見て、秋には京都のお寺へ紅葉を見に行く予定です。季節ごとの美しい景色が、毎日の勉強の大きな励みになっています。",
          "vi": "Mùa xuân tôi ngắm hoa anh đào trong công viên, còn mùa thu dự định đi chùa ở Kyoto ngắm lá đỏ. Phong cảnh tươi đẹp theo từng mùa đang trở thành nguồn động viên lớn cho việc học mỗi ngày."
        }
      ]
    }
  ]
},
{
  "id": "ja_book_craftsman_spirit",
  "lang": "ja",
  "title": "「継続は力なり」——毎日の小さな工夫",
  "titleVi": "“Kiên Trì Là Sức Mạnh” — Những Cải Tiến Nhỏ Mỗi Ngày",
  "author": "Thư Viện Đọc Hiểu JLPT N3",
  "cefr": "N3",
  "genre": "Tư Duy & Kỹ Năng",
  "coverGradient": "linear-gradient(135deg, #1E3A8A 0%, #2563EB 55%, #93C5FD 100%)",
  "estMins": 7,
  "chapters": [
    {
      "title": "第一話：完璧を目指しすぎない勇気",
      "titleVi": "Chương 1: Dũng khí không cầu toàn quá mức",
      "paragraphs": [
        {
          "en": "新しい言語を学ぶとき、最初から完璧に話そうとすると、かえって緊張して言葉が出てこなくなることがよくあります。",
          "vi": "Khi học một ngôn ngữ mới, nếu ngay từ đầu đã cố nói thật hoàn hảo thì trái lại người ta thường bị căng thẳng đến mức không thốt ra lời được."
        },
        {
          "en": "日本の伝統的な職人たちの世界でも、特別な近道があるわけではなく、昨日よりほんの少しだけ良くしようという日々の工夫が大切にされています。",
          "vi": "Ngay trong thế giới của những nghệ nhân truyền thống Nhật Bản cũng chẳng có đường tắt đặc biệt nào, mà người ta luôn trân trọng những cải tiến nhỏ mỗi ngày để làm tốt hơn hôm qua một chút."
        },
        {
          "en": "たとえ一日十五分でも、声に出して読み、自分の気持ちを一文ずつ書いてみることが、確かな語学力を身につける一番の近道なのです。",
          "vi": "Dẫu chỉ mười lăm phút mỗi ngày, việc đọc thành tiếng và thử viết cảm nghĩ của mình từng câu một chính là con đường ngắn nhất để nắm vững năng lực ngoại ngữ thực chất."
        }
      ]
    }
  ]
},
{
  "id": "ja_book_wabi_sabi_ai",
  "lang": "ja",
  "title": "情報過多の時代における「余白」と深い思考",
  "titleVi": "“Khoảng Trống Tinh Tế” & Tư Duy Chiều Sâu Giữa Thời Đại Quá Tải Thông Tin",
  "author": "Tiểu Luận Học Thuật JLPT N2–N1",
  "cefr": "N2–N1",
  "genre": "Văn Hóa & Học Thuật",
  "coverGradient": "linear-gradient(135deg, #312E81 0%, #4338CA 55%, #A5B4FC 100%)",
  "estMins": 8,
  "chapters": [
    {
      "title": "第一話：立ち止まって考える価値",
      "titleVi": "Chương 1: Giá trị của việc dừng lại và suy ngẫm",
      "paragraphs": [
        {
          "en": "スマートフォンを開けば瞬時に膨大な情報が手に入る現代において、私たちは知らず知らずのうちに「速さ」ばかりを追い求めがちである。",
          "vi": "Trong thời đại mà chỉ cần mở điện thoại thông minh là tức khắc chạm tới lượng thông tin khổng lồ, chúng ta vô tình rất dễ chỉ mải mê chạy theo “tốc độ”."
        },
        {
          "en": "日本文化には古くから、あえて全てを埋め尽くさず、静かな「余白」を残すことで想像力や心のゆとりを生み出す美学が息づいている。",
          "vi": "Trong văn hóa Nhật Bản từ xa xưa vẫn luôn hiện hữu mỹ học chủ động không lấp kín mọi thứ, mà để lại “khoảng trống” tĩnh lặng nhằm khơi mở trí tưởng tượng và sự thư thái trong tâm hồn."
        },
        {
          "en": "AI技術がどれほど進歩しようとも、言葉の奥にある相手の心情を汲み取り、多角的な視点から本質を見極める力は、人間自身の深い読書と対話によってこそ養われるに違いない。",
          "vi": "Cho dù công nghệ AI có tiến bộ đến nhường nào, năng lực thấu cảm tâm tư đối phương ẩn sâu sau ngôn từ và nhìn thấu bản chất từ góc nhìn đa chiều chắc chắn vẫn chỉ có thể được nuôi dưỡng thông qua việc đọc sâu và đối thoại của chính con người."
        }
      ]
    }
  ]
},
{
  "id": "zh_book_horse_fable",
  "lang": "zh",
  "topicTag": "story",
  "title": "塞翁失马：福与祸的智慧",
  "titleVi": "Tái Ông Thất Mã: Trí Tuệ Về Họa Và Phúc",
  "author": "Ngụ Ngôn Kinh Điển Trung Hoa",
  "cefr": "HSK 3",
  "genre": "Truyện Kể & Ngụ Ngôn",
  "coverGradient": "linear-gradient(135deg, #92400E 0%, #D97706 55%, #FDE68A 100%)",
  "estMins": 6,
  "chapters": [
    {
      "title": "第一章：跑丢的骏马",
      "titleVi": "Chương 1: Con tuấn mã chạy lạc",
      "paragraphs": [
        {
          "en": "古时候，在北方边塞附近住着一位很有智慧的老人，大家都叫他“塞翁”。他家里养了许多好马。",
          "vi": "Ngày xưa, ở gần vùng biên ải phương Bắc có một cụ già rất thông thái, mọi người đều gọi cụ là “Tái Ông”. Nhà cụ nuôi rất nhiều ngựa tốt."
        },
        {
          "en": "有一天，他家最好的一匹马突然跑丢了。邻居们听说以后，都纷纷过来安慰他，觉得这是一件很倒霉的事。",
          "vi": "Một hôm, con ngựa quý nhất của nhà cụ đột nhiên chạy mất. Hàng xóm nghe tin liền kéo sang an ủi cụ, cho rằng đây là một chuyện thật xui xẻo."
        },
        {
          "en": "可是老人却微笑着说：“丢了一匹马，怎么知道这不是一件好事呢？”大家听了都觉得很奇怪。",
          "vi": "Thế nhưng cụ già lại mỉm cười nói: “Mất một con ngựa, sao biết được đó chẳng phải là chuyện tốt?” Mọi người nghe xong đều thấy rất kỳ lạ."
        }
      ]
    },
    {
      "title": "第二章：转机与平常心",
      "titleVi": "Chương 2: Bước ngoặt và tâm thế bình thản",
      "paragraphs": [
        {
          "en": "过了几个月，那匹丢了的马竟然自己跑回来了，而且还带回来一匹非常强壮的野马。邻居们又赶来祝贺他。",
          "vi": "Vài tháng trôi qua, con ngựa bị mất ấy không ngờ lại tự chạy về, hơn nữa còn dẫn theo một con ngựa hoang vô cùng khỏe mạnh. Hàng xóm lại kéo tới chúc mừng cụ."
        },
        {
          "en": "老人依然很平静地说：“白白得到一匹好马，谁知道会不会带来麻烦呢？”果然不久后，他的儿子骑这匹野马时不小心摔断了腿，但也因此躲过了不久后的战乱征兵。",
          "vi": "Cụ già vẫn điềm tĩnh nói: “Tự dưng có thêm ngựa quý, ai biết liệu có kéo theo rắc rối hay không?” Quả nhiên ít lâu sau, con trai cụ cưỡi con ngựa hoang ấy chẳng may ngã gãy chân, nhưng cũng nhờ vậy mà tránh được đợt bắt lính thời loạn lạc ngay sau đó."
        },
        {
          "en": "这个故事告诉我们，生活中的得与失常常会互相转化，遇到困难时保持乐观和冷静才是最重要的。",
          "vi": "Câu chuyện này nhắn nhủ chúng ta rằng được và mất trong cuộc sống thường chuyển hóa lẫn nhau; giữ vững sự lạc quan và bình tĩnh khi gặp khó khăn mới là điều quan trọng nhất."
        }
      ]
    }
  ]
},
{
  "id": "zh_book_hangzhou_tea",
  "lang": "zh",
  "topicTag": "culture",
  "title": "西湖春色与龙井茶香",
  "titleVi": "Sắc Xuân Tây Hồ & Hương Trà Long Tỉnh",
  "author": "Văn Hóa & Đất Nước Trung Hoa",
  "cefr": "HSK 3",
  "genre": "Văn Hóa & Đất Nước",
  "coverGradient": "linear-gradient(135deg, #065F46 0%, #059669 55%, #6EE7B7 100%)",
  "estMins": 6,
  "chapters": [
    {
      "title": "第一章：漫步苏堤与茶园清风",
      "titleVi": "Chương 1: Dạo bước đê Tô và làn gió đồi trà",
      "paragraphs": [
        {
          "en": "每年三月到四月，杭州西湖两旁的柳树刚刚长出嫩绿的新芽，正是品尝明前龙井茶最好的季节。",
          "vi": "Mỗi năm từ tháng Ba đến tháng Tư, khi hàng liễu đôi bờ Tây Hồ Hàng Châu vừa nhú những mầm non xanh biếc cũng là mùa đẹp nhất để thưởng thức trà Long Tỉnh trước tiết Thanh Minh."
        },
        {
          "en": "清晨的龙井村笼罩在一层薄薄的晨雾中，采茶人背着竹篓，用手指轻轻采下最鲜嫩的两片茶叶。",
          "vi": "Làng Long Tỉnh buổi sớm mai bao phủ trong lớp sương mỏng, những người hái trà đeo gùi tre trên lưng, khéo léo dùng đầu ngón tay ngắt lấy hai búp lá non tươi nhất."
        },
        {
          "en": "对中国茶文化来说，喝茶不仅是为了解渴，更是一种让内心安静下来、欣赏自然四季变化的生活艺术。",
          "vi": "Đối với văn hóa trà Trung Hoa, uống trà không chỉ để giải khát, mà còn là một nghệ thuật sống giúp tâm hồn lắng dịu và thưởng ngoạn sự chuyển mình của bốn mùa thiên nhiên."
        }
      ]
    }
  ]
},
{
  "id": "zh_book_shanghai_subway",
  "lang": "zh",
  "topicTag": "daily",
  "title": "上海租房与周末菜市场的生活气息",
  "titleVi": "Hơi Thở Đời Sống: Thuê Nhà & Chợ Sáng Cuối Tuần Ở Thượng Hải",
  "author": "Tele Hán Ngữ Đời Sống",
  "cefr": "HSK 1–2",
  "genre": "Đời Sống Thường Nhật",
  "coverGradient": "linear-gradient(135deg, #B45309 0%, #F59E0B 55%, #FDE68A 100%)",
  "estMins": 5,
  "chapters": [
    {
      "title": "第一章：热闹的周末菜市场",
      "titleVi": "Chương 1: Khu chợ thực phẩm cuối tuần nhộn nhịp",
      "paragraphs": [
        {
          "en": "刚搬到上海工作的时候，我每天都点外卖。两个月以后，我决定周末自己去附近的菜市场买菜做饭。",
          "vi": "Hồi mới chuyển tới Thượng Hải làm việc, ngày nào tôi cũng đặt đồ ăn giao tận nơi. Hai tháng sau, tôi quyết định cuối tuần tự đi chợ gần nhà mua rau nấu cơm."
        },
        {
          "en": "菜市场里的阿姨非常热情。买西红柿和鸡蛋的时候，她还送了我两根小葱，并教我怎么做家常汤最好喝。",
          "vi": "Cô bán hàng trong chợ vô cùng nhiệt tình. Khi tôi mua cà chua và trứng gà, cô còn tặng thêm cho tôi hai nhánh hành lá rồi chỉ tôi cách nấu món canh gia đình ngon nhất."
        },
        {
          "en": "回到小厨房亲手做一顿热腾腾的午饭，让我在陌生的城市里也感受到了家的温暖。",
          "vi": "Trở về căn bếp nhỏ tự tay nấu một bữa trưa nóng hổi giúp tôi cảm nhận được hơi ấm gia đình ngay giữa thành phố xa lạ."
        }
      ]
    }
  ]
},
{
  "id": "zh_book_cross_cultural_work",
  "lang": "zh",
  "topicTag": "career",
  "title": "跨国团队沟通的艺术：清晰与尊重",
  "titleVi": "Nghệ Thuật Giao Tiếp Nhóm Đa Quốc Gia: Rõ Ràng & Tôn Trọng",
  "author": "Thư Viện Sự Nghiệp HSK 4",
  "cefr": "HSK 4",
  "genre": "Công Việc & Phát Triển",
  "coverGradient": "linear-gradient(135deg, #1E40AF 0%, #3B82F6 55%, #93C5FD 100%)",
  "estMins": 7,
  "chapters": [
    {
      "title": "第一章：把复杂问题讲明白",
      "titleVi": "Chương 1: Trình bày rõ ràng những vấn đề phức tạp",
      "paragraphs": [
        {
          "en": "在现代职场中，很多项目都需要不同国家的同事共同配合完成。由于语言习惯不同，邮件里的模糊表达很容易引起误会。",
          "vi": "Trong môi trường công sở hiện đại, rất nhiều dự án đòi hỏi đồng nghiệp từ các quốc gia khác nhau cùng phối hợp hoàn thành. Do thói quen ngôn ngữ khác biệt, cách diễn đạt mơ hồ trong email rất dễ gây hiểu lầm."
        },
        {
          "en": "高效的沟通高手在汇报进度时，总会先用一句话说明核心结论，再列出具体的时间节点和需要协助的事项。",
          "vi": "Những người giao tiếp hiệu quả khi báo cáo tiến độ luôn mở đầu bằng một câu nêu rõ kết luận cốt lõi, sau đó mới liệt kê các mốc thời gian cụ thể và những hạng mục cần hỗ trợ."
        },
        {
          "en": "学会换位思考、在确认细节时多问一句，不仅能减少返工时间，更能建立长期稳固的职业信任。",
          "vi": "Học cách đặt mình vào vị trí đối phương và hỏi xác nhận thêm một câu khi chốt chi tiết không chỉ giúp giảm thời gian làm lại, mà còn xây dựng được niềm tin nghề nghiệp bền vững lâu dài."
        }
      ]
    }
  ]
},
{
  "id": "zh_book_green_cities",
  "lang": "zh",
  "topicTag": "science",
  "title": "未来绿色城市与可持续生活方式",
  "titleVi": "Đô Thị Xanh Tương Lai & Lối Sống Bền Vững",
  "author": "Chuyên San Khoa Học HSK 5–6",
  "cefr": "HSK 5–6",
  "genre": "Khoa Học & Xã Hội",
  "coverGradient": "linear-gradient(135deg, #064E3B 0%, #0D9488 55%, #5EEAD4 100%)",
  "estMins": 8,
  "chapters": [
    {
      "title": "第一章：科技如何让大都市更宜居",
      "titleVi": "Chương 1: Công nghệ giúp các đại đô thị đáng sống hơn như thế nào",
      "paragraphs": [
        {
          "en": "面对全球气候变化的挑战，越来越多的现代都市开始通过智慧交通系统、屋顶花园与清洁能源网络来降低碳排放。",
          "vi": "Trước thách thức của biến đổi khí hậu toàn cầu, ngày càng nhiều đô thị hiện đại bắt đầu giảm phát thải carbon thông qua hệ thống giao thông thông minh, vườn trên mái và mạng lưới năng lượng sạch."
        },
        {
          "en": "例如，“海绵城市”的设计理念利用透水路面与城市湿地收集雨水，既缓解了夏季暴雨带来的内涝，又改善了社区微气候。",
          "vi": "Chẳng hạn, triết lý thiết kế “thành phố bọt biển” tận dụng mặt đường thấm nước và vùng ngập nước đô thị để thu gom nước mưa, vừa giảm ngập úng mùa mưa bão, vừa cải thiện vi khí hậu khu dân cư."
        },
        {
          "en": "当然，真正的绿色转型离不开每一位市民的日常选择——从减少一次性塑料制品到优先选择公共交通，微小行动汇聚起来便是改变未来的力量。",
          "vi": "Tất nhiên, quá trình chuyển đổi xanh thực thụ không thể tách rời lựa chọn hằng ngày của mỗi người dân — từ việc giảm đồ nhựa dùng một lần đến ưu tiên giao thông công cộng, những hành động nhỏ hợp lại chính là sức mạnh thay đổi tương lai."
        }
      ]
    }
  ]
},
{
  "id": "de_book_town_musicians",
  "lang": "de",
  "topicTag": "story",
  "title": "Die Bremer Stadtmusikanten: Mut für einen Neuanfang",
  "titleVi": "Những Nhạc Công Thành Bremen: Lòng Dũng Cảm Bắt Đầu Lại",
  "author": "Anh Em Nhà Grimm (Biên Soạn B1)",
  "cefr": "B1",
  "genre": "Truyện Kể & Ngụ Ngôn",
  "coverGradient": "linear-gradient(135deg, #7C2D12 0%, #EA580C 55%, #FDBA74 100%)",
  "estMins": 6,
  "chapters": [
    {
      "title": "Kapitel 1: Vier ungewöhnliche Freunde auf dem Weg",
      "titleVi": "Chương 1: Bốn người bạn đặc biệt trên đường hành trình",
      "paragraphs": [
        {
          "en": "Es war einmal ein alter Esel, der viele Jahre lang fleißig schwere Säcke zur Mühle getragen hatte. Als seine Kräfte nachließen, beschloss er, nicht aufzugeben, sondern nach Bremen zu ziehen und dort Stadtmusikant zu werden.",
          "vi": "Ngày xửa ngày xưa có một chú lừa già đã chăm chỉ thồ những bao tải nặng tới cối xay suốt bao năm ròng. Khi sức lực yếu dần, chú quyết định không bỏ cuộc mà lên đường tới Bremen để trở thành nhạc công thành phố."
        },
        {
          "en": "Unterwegs traf der Esel einen müden Jagdhund, eine traurige Katze und einen lauten Hahn. Alle drei fühlten sich nutzlos, doch der Esel lud sie herzlich ein: „Kommt mit mir! Etwas Besseres als Traurigkeit finden wir überall.“",
          "vi": "Trên đường đi, chú lừa gặp một chú chó săn mệt mỏi, một cô mèo buồn bã và một chú gà trống gáy vang. Cả ba đều cảm thấy mình vô dụng, nhưng chú lừa niềm nở rủ: “Hãy đi cùng tôi! Ở bất cứ đâu chúng ta cũng sẽ tìm thấy điều tốt đẹp hơn nỗi buồn.”"
        }
      ]
    },
    {
      "title": "Kapitel 2: Gemeinsam sind wir stark",
      "titleVi": "Chương 2: Đoàn kết tạo nên sức mạnh",
      "paragraphs": [
        {
          "en": "Am Abend entdeckten sie im dunklen Wald ein hell erleuchtetes Haus, in dem Räuber saßen. Mit einem klugen Plan stellten sich die vier Tiere aufeinander und machten gemeinsam so kräftige Musik, dass die Räuber erschrocken davonliefen.",
          "vi": "Buổi tối, họ phát hiện giữa khu rừng tối một ngôi nhà sáng đèn nơi bọn cướp đang ngồi. Bằng một kế hoạch thông minh, bốn con vật đứng chồng lên nhau và cùng tấu lên bản nhạc vang dội đến mức bọn cướp hoảng sợ bỏ chạy."
        },
        {
          "en": "Das berühmte Märchen erinnert uns bis heute daran, dass echte Freundschaft und Zusammenhalt selbst in schwierigen Zeiten völlig neue Türen öffnen können.",
          "vi": "Câu chuyện cổ tích nổi tiếng này cho đến tận ngày nay vẫn nhắc nhở chúng ta rằng tình bạn chân thành và sự gắn kết có thể mở ra những cánh cửa hoàn toàn mới ngay cả trong thời điểm khó khăn."
        }
      ]
    }
  ]
},
{
  "id": "de_book_christmas_market",
  "lang": "de",
  "topicTag": "culture",
  "title": "Lichterzauber auf dem Nürnberger Weihnachtsmarkt",
  "titleVi": "Ánh Đèn Kỳ Diệu Tại Chợ Giáng Sinh Truyền Thống Nürnberg",
  "author": "Văn Hóa Đức – Áo – Thụy Sĩ",
  "cefr": "A1–A2",
  "genre": "Văn Hóa & Đất Nước",
  "coverGradient": "linear-gradient(135deg, #991B1B 0%, #DC2626 55%, #FCA5A5 100%)",
  "estMins": 5,
  "chapters": [
    {
      "title": "Kapitel 1: Lebkuchen und winterliche Wärme",
      "titleVi": "Chương 1: Bánh gừng mật ong và hơi ấm mùa đông",
      "paragraphs": [
        {
          "en": "Im Dezember wird es in Deutschland schon am Nachmittag gegen vier Uhr dunkel. Doch genau dann erwachen die historischen Marktplätze in vielen Städten mit tausenden warmen Lichtern zum Leben.",
          "vi": "Vào tháng Mười Hai ở Đức, trời đã bắt đầu tối ngay từ khoảng bốn giờ chiều. Nhưng đúng vào khoảnh khắc ấy, những quảng trường cổ kính tại nhiều thành phố lại bừng sáng sức sống với hàng ngàn ánh đèn ấm áp."
        },
        {
          "en": "Aus kleinen Holzhütten duftet es nach gebrannten Mandeln, Zimt und frischen Nürnberger Lebkuchen. Familien und Freunde stehen in warmen Mänteln zusammen und trinken heißen Kinderpunsch oder Tee.",
          "vi": "Từ những gian nhà gỗ nhỏ tỏa ra hương thơm của hạnh nhân rang đường, quế và bánh gừng Nürnberg mới ra lò. Gia đình và bạn bè mặc áo khoác ấm đứng quây quần bên nhau thưởng thức cốc nước trái cây nóng hoặc trà thơm."
        },
        {
          "en": "Diese Tradition zeigt eine besonders herzliche Seite der deutschen Kultur: Trotz Kälte draußen schafft man gemeinsam eine gemütliche Atmosphäre voller Gespräche.",
          "vi": "Truyền thống này cho thấy một nét vô cùng ấm áp của văn hóa Đức: bất chấp cái lạnh bên ngoài, mọi người vẫn cùng nhau tạo nên bầu không khí sum vầy tràn ngập những cuộc trò chuyện."
        }
      ]
    }
  ]
},
{
  "id": "de_book_cycling_daily",
  "lang": "de",
  "topicTag": "daily",
  "title": "Alltag auf zwei Rädern in Münster",
  "titleVi": "Nhịp Sống Thường Nhật Trên Hai Bánh Xe Đạp Ở Münster",
  "author": "Tele Deutsch Alltag",
  "cefr": "B1",
  "genre": "Đời Sống Thường Nhật",
  "coverGradient": "linear-gradient(135deg, #047857 0%, #10B981 55%, #A7F3D0 100%)",
  "estMins": 6,
  "chapters": [
    {
      "title": "Kapitel 1: Bei jedem Wetter mit dem Fahrrad unterwegs",
      "titleVi": "Chương 1: Đạp xe trong mọi thời tiết",
      "paragraphs": [
        {
          "en": "In der Universitätsstadt Münster gibt es fast doppelt so viele Fahrräder wie Einwohner. Ob Studierende, Ärztinnen oder Professoren – morgens fahren fast alle auf breiten roten Radwegen zur Arbeit.",
          "vi": "Tại thành phố đại học Münster, số lượng xe đạp gần như nhiều gấp đôi số dân. Dù là sinh viên, bác sĩ hay giáo sư — mỗi sáng hầu như tất cả mọi người đều đạp xe trên những làn đường màu đỏ rộng rãi để đi làm."
        },
        {
          "en": "Am Anfang wunderte sich Lan aus Vietnam darüber, dass ihre Nachbarn sogar bei leichtem Regen mit dem Rad zum Einkaufen fuhren. „Es gibt kein schlechtes Wetter, nur unpassende Kleidung“, lachte ihre Mitbewohnerin.",
          "vi": "Ban đầu, Lan đến từ Việt Nam rất ngạc nhiên khi thấy hàng xóm của mình vẫn đạp xe đi mua sắm ngay cả dưới cơn mưa nhẹ. “Chẳng có thời tiết xấu đâu, chỉ có trang phục chưa phù hợp thôi,” cô bạn cùng phòng cười nói."
        },
        {
          "en": "Nach wenigen Monaten kaufte sich Lan ebenfalls ein gebrauchtes Stadtrad und genoss die frische Luft sowie die Freiheit, jederzeit flexibel durch die grüne Promenade zu radeln.",
          "vi": "Chỉ sau vài tháng, Lan cũng tự mua một chiếc xe đạp thành phố đã qua sử dụng và tận hưởng bầu không khí trong lành cùng sự tự do linh hoạt đạp xe qua con đường rợp bóng cây bất cứ lúc nào."
        }
      ]
    }
  ]
},
{
  "id": "de_book_ausbildung_journey",
  "lang": "de",
  "topicTag": "career",
  "title": "Duale Ausbildung: Theorie und Praxis Hand in Hand",
  "titleVi": "Đào Tạo Nghề Kép Tại Đức: Lý Thuyết Song Hành Thực Tiễn",
  "author": "Cẩm Nang Sự Nghiệp B2",
  "cefr": "B2",
  "genre": "Công Việc & Phát Triển",
  "coverGradient": "linear-gradient(135deg, #1E3A8A 0%, #2563EB 55%, #93C5FD 100%)",
  "estMins": 7,
  "chapters": [
    {
      "title": "Kapitel 1: Lernen direkt im Betrieb",
      "titleVi": "Chương 1: Học tập trực tiếp ngay tại doanh nghiệp",
      "paragraphs": [
        {
          "en": "Das deutsche System der dualen Berufsausbildung genießt weltweit großes Ansehen, weil Auszubildende ihr Fachwissen nicht nur im Klassenzimmer erwerben, sondern unmittelbar im realen Arbeitsalltag anwenden.",
          "vi": "Hệ thống đào tạo nghề kép của Đức được đánh giá rất cao trên toàn thế giới, bởi học viên không chỉ tiếp thu kiến thức chuyên môn trong lớp học mà còn ứng dụng trực tiếp ngay vào thực tế công việc hàng ngày."
        },
        {
          "en": "Zwei Tage pro Woche besucht man die Berufsschule, während man an den übrigen Tagen im Unternehmen oder Krankenhaus von erfahrenen Ausbildern begleitet wird und bereits eine monatliche Vergütung erhält.",
          "vi": "Hai ngày mỗi tuần học viên theo học tại trường nghề, trong khi những ngày còn lại được các người hướng dẫn giàu kinh nghiệm đồng hành tại doanh nghiệp hoặc bệnh viện và đã nhận được mức lương thực tập hàng tháng."
        },
        {
          "en": "Wer neugierig nachfragt, sorgfältig dokumentiert und im Team zuverlässig mitarbeitet, legt damit ein stabiles Fundament für eine langfristige Karriere in Europa.",
          "vi": "Những ai chủ động học hỏi, ghi chép cẩn trọng và phối hợp đáng tin cậy trong tập thể sẽ xây dựng được nền tảng vững chắc cho sự nghiệp lâu dài tại châu Âu."
        }
      ]
    }
  ]
},
{
  "id": "de_book_energiewende",
  "lang": "de",
  "topicTag": "science",
  "title": "Erneuerbare Energien und die Gesellschaft von morgen",
  "titleVi": "Năng Lượng Tái Tạo & Xã Hội Của Ngày Mai",
  "author": "Wissenschaft & Gesellschaft C1",
  "cefr": "C1",
  "genre": "Khoa Học & Xã Hội",
  "coverGradient": "linear-gradient(135deg, #134E4A 0%, #0F766E 55%, #5EEAD4 100%)",
  "estMins": 8,
  "chapters": [
    {
      "title": "Kapitel 1: Zwischen technologischem Fortschritt und Alltagspraxis",
      "titleVi": "Chương 1: Giữa tiến bộ công nghệ và thực tiễn đời sống",
      "paragraphs": [
        {
          "en": "Der Übergang von fossilen Brennstoffen zu Wind-, Solar- und Speichertechnologien zählt zu den anspruchsvollsten Infrastrukturprojekten Europas im einundzwanzigsten Jahrhundert.",
          "vi": "Quá trình chuyển dịch từ nhiên liệu hóa thạch sang công nghệ điện gió, điện mặt trời và lưu trữ năng lượng nằm trong số những dự án hạ tầng giàu thách thức nhất của châu Âu thế kỷ XXI."
        },
        {
          "en": "Entscheidend für das Gelingen ist jedoch nicht allein die Effizienz moderner Solaranlagen, sondern vor allem der Ausbau intelligenter Stromnetze sowie die breite Akzeptanz innerhalb der Bevölkerung.",
          "vi": "Tuy nhiên, yếu tố quyết định thành công không chỉ nằm ở hiệu suất của các tấm pin mặt trời hiện đại, mà trước hết ở việc mở rộng lưới điện thông minh cùng sự đồng thuận rộng rãi trong cộng đồng dân cư."
        },
        {
          "en": "Wo Wissenschaft, Kommunen und Bürger transparent zusammenwirken, entstehen zukunftsfähige Modelle, die wirtschaftliche Stabilität mit konsequentem Umweltschutz verbinden.",
          "vi": "Ở nơi nào giới khoa học, chính quyền địa phương và người dân phối hợp minh bạch, nơi đó sẽ hình thành những mô hình bền vững gắn kết sự ổn định kinh tế với bảo vệ môi trường nhất quán."
        }
      ]
    }
  ]
},
{
  "id": "ja_book_bamboo_sparrow",
  "lang": "ja",
  "topicTag": "story",
  "title": "小さな竹と春の嵐：しなやかな強さ",
  "titleVi": "Cây Tre Nhỏ & Cơn Bão Mùa Xuân: Sức Mạnh Của Sự Mềm Dẻo",
  "author": "Truyện Ngụ Ngôn Nhật Bản (N4)",
  "cefr": "N4",
  "genre": "Truyện Kể & Ngụ Ngôn",
  "coverGradient": "linear-gradient(135deg, #065F46 0%, #10B981 55%, #A7F3D0 100%)",
  "estMins": 6,
  "chapters": [
    {
      "title": "第一話：硬い大木と柔らかい竹",
      "titleVi": "Chương 1: Cây cổ thụ cứng rắn và thân tre mềm mại",
      "paragraphs": [
        {
          "en": "山のふもとに、百年以上生きた大きな木と、細くて緑色の竹が並んで立っていました。大きな木はいつも「君は風が吹くたびに揺れて、本当に弱そうだね」と竹に言っていました。",
          "vi": "Dưới chân núi có một cây cổ thụ sống hơn trăm năm và một khóm tre xanh mảnh mai đứng cạnh nhau. Cây cổ thụ luôn bảo tre rằng: “Cậu cứ hễ gió thổi là lại đung đưa, trông thật yếu ớt làm sao.”"
        },
        {
          "en": "ある春の夜、これまでにないほど強い嵐が山を襲いました。大きな木は風に対して真っすぐ逆らい続けましたが、ついに太い枝が折れてしまいました。",
          "vi": "Vào một đêm mùa xuân, cơn bão mạnh chưa từng thấy ập tới ngọn núi. Cây cổ thụ cứ đứng cứng đơ chống chọi trực diện với sức gió, nhưng cuối cùng những cành to đã bị gãy gục."
        }
      ]
    },
    {
      "title": "第二話：折れない心の秘密",
      "titleVi": "Chương 2: Bí mật của trái tim không gãy gục",
      "paragraphs": [
        {
          "en": "一方、細い竹は強い風が吹くと深く頭を下げて風を受け流し、嵐が過ぎ去った翌朝には、また青空に向かってまっすぐ立ち上がりました。",
          "vi": "Ngược lại, khóm tre mảnh mai khi gió lớn thổi tới liền cúi thấp mình để nương theo luồng gió; sáng hôm sau khi cơn bão đi qua, tre lại vươn thẳng mình hướng lên bầu trời xanh."
        },
        {
          "en": "本当の強さとは、決して曲がらないことではなく、困難な状況に柔軟に対応しながら自分の根をしっかり守ることなのだと、竹は静かに教えてくれます。",
          "vi": "Cây tre lặng lẽ dạy chúng ta rằng sức mạnh thực sự không nằm ở việc chẳng bao giờ uốn mình, mà ở khả năng thích ứng linh hoạt trước nghịch cảnh trong khi vẫn giữ chặt bộ rễ của chính mình."
        }
      ]
    }
  ]
},
{
  "id": "ja_book_konbini_seasons",
  "lang": "ja",
  "topicTag": "daily",
  "title": "日本の四季を感じる町の商店街",
  "titleVi": "Cảm Nhận Bốn Mùa Nhật Bản Qua Khu Phố Mua Sắm Nhỏ",
  "author": "Tele Nhật Ngữ Đời Sống",
  "cefr": "N5",
  "genre": "Đời Sống Thường Nhật",
  "coverGradient": "linear-gradient(135deg, #B45309 0%, #F59E0B 55%, #FDE68A 100%)",
  "estMins": 5,
  "chapters": [
    {
      "title": "第一話：八百屋さんの元気な挨拶",
      "titleVi": "Chương 1: Lời chào rạng rỡ ở tiệm rau quả",
      "paragraphs": [
        {
          "en": "私のアパートから歩いて五分のところに、昔から続く小さな商店街があります。夕方になると、仕事帰りの人や学生でとても賑やかになります。",
          "vi": "Cách căn hộ của tôi năm phút đi bộ có một khu phố mua sắm nhỏ lâu đời. Cứ đến chiều tối, khu phố lại trở nên vô cùng nhộn nhịp với người đi làm về và học sinh."
        },
        {
          "en": "春には甘いイチゴ、夏には冷たいスイカ、秋には焼き芋のいい香りが通りいっぱいに広がります。お店のおじさんはいつも「おかえり！今日も頑張ったね」と声をかけてくれます。",
          "vi": "Mùa xuân có dâu tây ngọt lành, mùa hè có dưa hấu mát lạnh, còn mùa thu hương khoai nướng thơm lừng lan tỏa khắp con phố. Bác chủ tiệm lúc nào cũng cất lời chào: “Cháu về rồi đấy à! Hôm nay cũng cố gắng lắm rồi nhỉ.”"
        },
        {
          "en": "その温かい一言を聞くだけで、一日の疲れがすっと消えて、明日もまた日本語の勉強を頑張ろうという気持ちになります。",
          "vi": "Chỉ cần nghe một câu nói ấm áp ấy thôi, bao mệt mỏi suốt một ngày bỗng nhẹ nhàng tan biến, tiếp thêm cho tôi động lực ngày mai lại cố gắng học tiếng Nhật."
        }
      ]
    }
  ]
},
{
  "id": "ja_book_craftsman_spirit",
  "lang": "ja",
  "topicTag": "culture",
  "title": "一椀のお茶に込められた「おもてなし」の心",
  "titleVi": "Tinh Thần Hiếu Khách “Omotenashi” Gói Trọn Trong Một Chén Trà",
  "author": "Văn Hóa Truyền Thống Nhật Bản (N3)",
  "cefr": "N3",
  "genre": "Văn Hóa & Đất Nước",
  "coverGradient": "linear-gradient(135deg, #15803D 0%, #22C55E 55%, #BBF7D0 100%)",
  "estMins": 6,
  "chapters": [
    {
      "title": "第一話：目に見えない気配り",
      "titleVi": "Chương 1: Sự tinh tế chăm chút từ những điều vô hình",
      "paragraphs": [
        {
          "en": "日本の茶道には「一期一会」という大切な言葉があります。今この瞬間の出会いは一生に一度きりのものだからこそ、心を込めて相手を迎えるという意味です。",
          "vi": "Trong trà đạo Nhật Bản có một thành ngữ vô cùng trân quý là “Nhất kỳ nhất hội”. Câu nói ấy mang ý nghĩa rằng cuộc gặp gỡ ngay khoảnh khắc này chỉ có một lần duy nhất trong đời, vì thế hãy đón tiếp đối phương bằng cả tấm lòng."
        },
        {
          "en": "主人は客が到着する何時間も前から庭に水を撒き、季節に合った花を一輪だけ飾って、最も心地よい空間を整えておきます。",
          "vi": "Gia chủ từ nhiều tiếng trước khi khách tới đã tưới nước mát lối vườn, chỉ cắm duy nhất một nhành hoa hợp mùa để chuẩn bị sẵn không gian dễ chịu nhất."
        },
        {
          "en": "見返りを求めず、相手が言葉にする前にそっと配慮する「おもてなし」の精神は、現代の日本のサービスや人間関係にも深く受け継がれています。",
          "vi": "Tinh thần “Omotenashi” — ân cần thấu hiểu trước cả khi đối phương cất lời mà không mong cầu đáp trả — vẫn được kế thừa sâu sắc trong dịch vụ và cách ứng xử của người Nhật hiện đại."
        }
      ]
    }
  ]
},
{
  "id": "ja_book_hourensou_career",
  "lang": "ja",
  "topicTag": "career",
  "title": "信頼を築く日本の仕事術：「報・連・相」の本質",
  "titleVi": "Nghệ Thuật Làm Việc Xây Dựng Tín Nhiệm Tại Nhật: Bản Chất Hou-Ren-Sou",
  "author": "Thư Viện Kỹ Năng Công Sở N3",
  "cefr": "N3",
  "genre": "Công Việc & Phát Triển",
  "coverGradient": "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 55%, #BFDBFE 100%)",
  "estMins": 7,
  "chapters": [
    {
      "title": "第一話：問題が小さいうちに相談する勇気",
      "titleVi": "Chương 1: Dũng khí trao đổi sớm ngay khi vấn đề còn nhỏ",
      "paragraphs": [
        {
          "en": "日本の企業で働く際によく耳にする「報連相」とは、「報告・連絡・相談」の頭文字を取った言葉であり、チーム全体の安心感を支える基本ルールです。",
          "vi": "“Hou-Ren-Sou” — cụm từ rất hay nghe khi làm việc tại doanh nghiệp Nhật Bản — được ghép từ chữ đầu của “Báo cáo – Liên lạc – Thảo luận”, là nguyên tắc nền tảng nâng đỡ sự an tâm của cả tập thể."
        },
        {
          "en": "特に大切なのは、ミスや遅れが発生しそうなとき、一人で抱え込まずに早い段階で上司や同僚に状況を共有することです。",
          "vi": "Điều đặc biệt quan trọng là khi có nguy cơ phát sinh sai sót hay chậm tiến độ, đừng ôm một mình mà hãy chia sẻ tình hình với cấp trên và đồng nghiệp ngay từ giai đoạn sớm."
        },
        {
          "en": "完璧な結果だけを後から報告するよりも、途中の経過を丁寧に伝える姿勢こそが、職場での強い信頼関係を生み出します。",
          "vi": "Hơn cả việc chỉ báo cáo kết quả hoàn hảo về sau, chính thái độ truyền đạt chu đáo tiến trình giữa chừng mới tạo nên mối quan hệ tin cậy bền chặt nơi công sở."
        }
      ]
    }
  ]
},
{
  "id": "ja_book_disaster_tech",
  "lang": "ja",
  "topicTag": "science",
  "title": "自然と共生する日本の防災科学と地域社会",
  "titleVi": "Khoa Học Phòng Chống Thiên Tai & Cộng Đồng Sống Hài Hòa Với Tự Nhiên",
  "author": "Chuyên San Khoa Học & Xã Hội N2–N1",
  "cefr": "N2–N1",
  "genre": "Khoa Học & Xã Hội",
  "coverGradient": "linear-gradient(135deg, #0F172A 0%, #1D4ED8 55%, #7DD3FC 100%)",
  "estMins": 8,
  "chapters": [
    {
      "title": "第一話：最新技術と日常の備えが命を守る",
      "titleVi": "Chương 1: Công nghệ tiên tiến cùng sự chuẩn bị thường nhật bảo vệ sinh mạng",
      "paragraphs": [
        {
          "en": "地震や台風などの自然災害が多い日本においては、建物の免震構造や緊急地震速報といった高度な防災技術が長年にわたり研究開発されてきた。",
          "vi": "Tại Nhật Bản — quốc gia thường xuyên đối mặt với thiên tai như động đất và bão lớn — các công nghệ phòng재 tiên tiến như kết cấu cách chấn tòa nhà hay hệ thống cảnh báo động đất khẩn cấp đã được nghiên cứu phát triển suốt nhiều thập kỷ."
        },
        {
          "en": "例えば、新幹線はわずかな初期微動を検知した瞬間に自動で電源を遮断し、乗客の安全を最優先に確保する仕組みを備えている。",
          "vi": "Chẳng hạn, tàu cao tốc Shinkansen được trang bị cơ chế tự động ngắt nguồn điện ngay khoảnh khắc phát hiện rung chấn sơ khởi nhỏ nhất nhằm bảo đảm an toàn tối đa cho hành khách."
        },
        {
          "en": "しかし、どれほど優れたシステムがあっても、最終的に被害を最小限に抑えるのは、日頃の防災訓練と地域住民同士の助け合いの意識にほかならない。",
          "vi": "Tuy nhiên, dù hệ thống kỹ thuật có ưu việt đến đâu, yếu tố cuối cùng giúp giảm thiểu thiệt hại xuống mức thấp nhất vẫn chính là các buổi diễn tập thường ngày và ý thức tương trợ lẫn nhau giữa người dân trong cộng đồng."
        }
      ]
    }
  ]
},
{
  "id": "ko_book_persimmon_fable",
  "lang": "ko",
  "topicTag": "story",
  "title": "까치밥으로 남겨 둔 홍시 하나",
  "titleVi": "Quả Hồng Chín Để Dành Cho Chim Ác Là Trên Cành Cao",
  "author": "Truyện Kể Dân Gian Hàn Quốc (TOPIK 3)",
  "cefr": "TOPIK 3",
  "genre": "Truyện Kể & Ngụ Ngôn",
  "coverGradient": "linear-gradient(135deg, #9A3412 0%, #EA580C 55%, #FDBA74 100%)",
  "estMins": 6,
  "chapters": [
    {
      "title": "제1장: 할아버지의 감나무",
      "titleVi": "Chương 1: Cây hồng trong sân nhà ông ngoại",
      "paragraphs": [
        {
          "en": "늦가을이 되면 시골 할아버지 댁 마당에는 주황빛 감이 주렁주렁 열렸습니다. 온 가족이 모여 달콤한 감을 수확할 때마다 할아버지는 꼭 가장 높은 가지에 감 서너 개를 남겨 두셨습니다.",
          "vi": "Mỗi độ cuối thu, trên sân nhà ông ở quê lại trĩu trịt những trái hồng chín màu cam rực rỡ. Mỗi khi cả nhà quây quần thu hoạch hồng ngọt, ông luôn chừa lại ba bốn quả trên cành cao nhất."
        },
        {
          "en": "어린 손자가 “할아버지, 저 위에 있는 감도 다 따야지요!”라고 묻자, 할아버지는 환하게 웃으며 말씀하셨습니다. “저건 추운 겨울을 보내야 하는 산새들을 위한 까치밥이란다.”",
          "vi": "Khi đứa cháu nhỏ thắc mắc: “Ông ơi, mình phải hái hết cả mấy quả trên cao kia nữa chứ ạ!”, ông hiền từ mỉm cười đáp: “Mấy quả ấy là phần cơm để dành cho chim rừng vượt qua mùa đông giá lạnh đấy cháu ạ.”"
        }
      ]
    },
    {
      "title": "제2장: 나눔이 만드는 따뜻한 겨울",
      "titleVi": "Chương 2: Sự sẻ chia làm nên mùa đông ấm áp",
      "paragraphs": [
        {
          "en": "하얀 눈이 내린 겨울 아침, 정말로 까치 두 마리가 날아와 빨갛게 익은 홍시를 맛있게 쪼아 먹는 모습을 보며 손자는 큰 감동을 받았습니다.",
          "vi": "Vào một sáng mùa đông tuyết trắng rơi, tận mắt nhìn thấy hai chú chim ác là bay tới mổ ăn ngon lành trái hồng chín đỏ, cậu cháu nhỏ đã vô cùng xúc동."
        },
        {
          "en": "내 것을 끝까지 다 채우기보다 주변과 조금씩 나누어 가질 때 세상이 훨씬 더 따뜻해진다는 옛 어른들의 지혜는 오늘날 우리에게도 깊은 울림을 줍니다.",
          "vi": "Trí tuệ của người xưa — rằng thế gian sẽ ấm áp hơn biết bao khi ta biết chừa lại một phần nhỏ để sẻ chia với xung quanh thay vì gom hết cho riêng mình — đến hôm nay vẫn để lại dư âm sâu lắng."
        }
      ]
    }
  ]
},
{
  "id": "ko_book_convenience_night",
  "lang": "ko",
  "topicTag": "daily",
  "title": "시험 기간 밤을 밝혀 주는 학교 앞 작은 식당",
  "titleVi": "Quán Ăn Nhỏ Trước Cổng Trường Thắp Sáng Đêm Mùa Thi",
  "author": "Tele Hàn Ngữ Đời Sống",
  "cefr": "TOPIK 1–2",
  "genre": "Đời Sống Thường Nhật",
  "coverGradient": "linear-gradient(135deg, #1D4ED8 0%, #60A5FA 55%, #DBEAFE 100%)",
  "estMins": 5,
  "chapters": [
    {
      "title": "제1장: 따뜻한 순두부찌개 한 그릇",
      "titleVi": "Chương 1: Một thố canh đậu phụ non nóng hổi",
      "paragraphs": [
        {
          "en": "대학교 도서관에서 밤 아홉 시까지 시험공부를 하고 나오면 배가 아주 고파요. 그럴 때마다 저는 학교 정문 앞에 있는 작은 한식당에 자주 가요.",
          "vi": "Mỗi khi ngồi ôn thi ở thư viện trường đại học đến chín giờ tối rồi bước ra, bụng tôi đói cồn cào. Những lúc như thế tôi rất hay ghé vào quán ăn Hàn Quốc nhỏ ngay trước cổng chính của trường."
        },
        {
          "en": "식당 아주머니는 학생들에게 늘 밥을 가득 담아 주시고 따뜻한 보리차도 내어 주세요. 보글보글 끓는 순두부찌개를 먹으면 추위가 금방 사라져요.",
          "vi": "Cô chủ quán lúc nào cũng xới đầy ắp cơm cho sinh viên và mang ra cả trà lúa mạch ấm. Thưởng thức thố canh đậu phụ non sôi sùng sục là cái lạnh tan biến ngay tức khắc."
        },
        {
          "en": "비록 고향에서 멀리 떨어져 지내고 있지만, 이렇게 정이 넘치는 동네 식당 덕분에 유학 생활이 외롭지 않아요.",
          "vi": "Mặc dù đang sống xa quê hương, nhưng nhờ có quán ăn xóm nhỏ chan chứa tình người như vậy mà cuộc sống du học của tôi chẳng hề cô đơn."
        }
      ]
    }
  ]
},
{
  "id": "ko_book_jeju_haenyeo",
  "lang": "ko",
  "topicTag": "culture",
  "title": "제주 푸른 바다와 해녀들의 공동체 정신",
  "titleVi": "Biển Xanh Đảo Jeju & Tinh Thần Cộng Đồng Của Các Hải Nữ Haenyeo",
  "author": "Văn Hóa & Di Sản Hàn Quốc (TOPIK 3)",
  "cefr": "TOPIK 3",
  "genre": "Văn Hóa & Đất Nước",
  "coverGradient": "linear-gradient(135deg, #0369A1 0%, #0EA5E9 55%, #BAE6FD 100%)",
  "estMins": 6,
  "chapters": [
    {
      "title": "제1장: 바다를 아끼며 함께 숨 쉬는 삶",
      "titleVi": "Chương 1: Cuộc sống trân quý đại dương và cùng nhau hít thở",
      "paragraphs": [
        {
          "en": "유네스코 인류무형문화유산으로 등재된 제주 해녀들은 산소통 없이 오직 자신의 호흡만으로 바닷속에 들어가 해산물을 채취합니다.",
          "vi": "Các Hải nữ (Haenyeo) đảo Jeju — di sản văn hóa phi vật thể của nhân loại được UNESCO công nhận — lặn xuống lòng biển thu hoạch hải sản chỉ bằng hơi thở của chính mình mà không dùng bình dưỡng khí."
        },
        {
          "en": "해녀들은 바다의 생태계를 지키기 위해 너무 작은 전복이나 소라는 절대 잡지 않으며, 항상 여럿이 함께 바다에 나가 서로의 안전을 보살핍니다.",
          "vi": "Để bảo vệ hệ sinh thái biển, các Hải nữ tuyệt đối không bao giờ bắt những con bào ngư hay ốc biển còn quá nhỏ, và luôn ra khơi theo nhóm để chăm lo an toàn cho nhau."
        },
        {
          "en": "물 위로 올라올 때 내쉬는 ‘숨비소리’에는 자연과 조화를 이루며 강인하게 살아온 제주 여성들의 지혜와 생명력이 담겨 있습니다.",
          "vi": "Trong tiếng huýt thở “Sumbisori” vang lên mỗi khi trồi lên mặt nước ẩn chứa trí tuệ và sức sống mãnh liệt của những người phụ nữ Jeju sống hài hòa cùng thiên nhiên."
        }
      ]
    }
  ]
},
{
  "id": "ko_book_teamwork_feedback",
  "lang": "ko",
  "topicTag": "career",
  "title": "직장에서 신뢰를 얻는 경청과 피드백 기술",
  "titleVi": "Kỹ Năng Lắng Nghe & Phản Hồi Xây Dựng Tín Nhiệm Nơi Công Sở",
  "author": "Thư Viện Phát Triển Sự Nghiệp TOPIK 4",
  "cefr": "TOPIK 4",
  "genre": "Công Việc & Phát Triển",
  "coverGradient": "linear-gradient(135deg, #3730A3 0%, #6366F1 55%, #C7D2FE 100%)",
  "estMins": 7,
  "chapters": [
    {
      "title": "제1장: 사람을 움직이는 부드러운 말 한마디",
      "titleVi": "Chương 1: Một lời nói khéo léo lay động lòng người",
      "paragraphs": [
        {
          "en": "많은 직장인이 업무 능력만 뛰어나면 자연스럽게 인정받을 것이라고 생각하지만, 실제 프로젝트의 성패는 팀원 간의 원활한 의사소통에서 결정되는 경우가 많습니다.",
          "vi": "Nhiều người đi làm cho rằng chỉ cần năng lực chuyên môn xuất sắc thì tự khắc sẽ được ghi nhận, nhưng trên thực tế thành bại của dự án phần lớn được quyết định bởi sự giao tiếp trôi chảy giữa các thành viên."
        },
        {
          "en": "동료의 기획안에 수정이 필요할 때 단점부터 지적하기보다 먼저 잘된 부분을 구체적으로 인정해 주면, 상대방도 열린 마음으로 개선 의견을 받아들이게 됩니다.",
          "vi": "Khi bản kế hoạch của đồng nghiệp cần chỉnh sửa, thay vì chỉ trích khuyết điểm ngay từ đầu, nếu ta ghi nhận cụ thể những điểm làm tốt trước thì đối phương cũng sẽ cởi mở đón nhận góp ý cải thiện."
        },
        {
          "en": "상대의 말을 끝까지 경청하고 핵심을 요약해 확인하는 작은 습관이야말로 조직 내에서 대체 불가능한 리더로 성장하는 지름길입니다.",
          "vi": "Thói quen nhỏ lắng nghe trọn vẹn lời đối phương và tóm tắt xác nhận lại ý cốt lõi chính là con đường ngắn nhất để trưởng thành thành người dẫn dắt không thể thay thế trong tổ chức."
        }
      ]
    }
  ]
},
{
  "id": "ko_book_smart_society",
  "lang": "ko",
  "topicTag": "science",
  "title": "초연결 사회에서의 디지털 리터러시와 인간다움",
  "titleVi": "Năng Lực Thẩm Định Số & Giá Trị Nhân Bản Trong Xã Hội Siêu Kết Nối",
  "author": "Chuyên San Khoa Học & Xã Hội TOPIK 5–6",
  "cefr": "TOPIK 5–6",
  "genre": "Khoa Học & Xã Hội",
  "coverGradient": "linear-gradient(135deg, #0F172A 0%, #1E40AF 55%, #60A5FA 100%)",
  "estMins": 8,
  "chapters": [
    {
      "title": "제1장: 정보의 홍수 속에서 진실을 분별하는 눈",
      "titleVi": "Chương 1: Đôi mắt phân định sự thật giữa cơn lũ thông tin",
      "paragraphs": [
        {
          "en": "알고리즘이 개인의 취향에 맞춘 정보만을 선별하여 제공하는 초연결 시대에는 확증 편향에 빠지지 않도록 스스로 다양한 관점을 탐색하려는 노력이 필수적이다.",
          "vi": "Trong kỷ nguyên siêu kết nối nơi thuật toán chỉ chọn lọc cung cấp những thông tin hợp thị hiếu cá nhân, nỗ lực chủ động tìm kiếm các góc nhìn đa dạng để không rơi vào thiên kiến xác nhận là điều thiết yếu."
        },
        {
          "en": "디지털 리터러시란 단순히 새로운 기기를 능숙하게 다루는 기술을 넘어, 출처의 신뢰성을 검증하고 타인의 권리를 존중하며 책임감 있게 정보를 활용하는 태도를 뜻한다.",
          "vi": "Năng lực hiểu biết số vượt lên trên kỹ năng sử dụng thành thạo thiết bị mới; nó hàm ý thái độ kiểm chứng độ tin cậy của nguồn tin, tôn trọng quyền lợi người khác và khai thác thông tin có trách nhiệm."
        },
        {
          "en": "기술이 고도화될수록 비판적 사고력과 따뜻한 공동체 의식을 겸비한 시민의 역할이 미래 사회의 건강성을 좌우하게 될 것이다.",
          "vi": "Công nghệ càng phát triển tinh vi bao nhiêu thì vai trò của những công dân hội tụ cả tư duy phản biện lẫn ý thức cộng đồng ấm áp sẽ càng quyết định sự lành mạnh của xã hội tương lai bấy nhiêu."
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
function splitTextIntoParagraphs(rawText) {
return String(rawText || '')
.replace(/\r\n/g,'\n')
.split(/\n{2,}|\n(?=[A-Z"“])/)
.map((p) => p.replace(/\s+/g,' ').trim())
.filter((p) => p.length >=6)
.slice(0,800);
}
function createBilingualReaderController({
getUserProfile,
speakText,
onWordClickLookup
}) {
let container =null;
let customBooks =[];
let readerPrefs ={
activeBookId:BUILTIN_BOOKS[0].id,
activeChapterIdx:0,
mode:'bilingual_stack',
fontSize:17,
serifFont:true,
cefrFilter:'ALL',
topicFilter:'ALL',
langFilter:'ACTIVE',
bookmarks:{} 
};
let revealedParagraphSet =new Set();
let readingAloudIdx =-1;
let isReadingChapter =false;
async function loadPersistedState() {
const stored =await root.TeleCore?.Storage?.safeStorageGet?.(['bilingualReaderPrefs']);
if (stored?.bilingualReaderPrefs && typeof stored.bilingualReaderPrefs ==='object') {
readerPrefs ={...readerPrefs,...stored.bilingualReaderPrefs };
}
const savedCustom =await root.TeleCore?.IDB?.idbGetAll?.('custom_books',30);
customBooks =Array.isArray(savedCustom) ? savedCustom :[];
}
async function savePersistedPrefs() {
await root.TeleCore?.Storage?.safeStorageSet?.({bilingualReaderPrefs:readerPrefs });
}
function getAllBooks() {
return [...customBooks,...BUILTIN_BOOKS];
}
function getActiveBook() {
const all =getAllBooks();
return all.find((b) => b.id ===readerPrefs.activeBookId) || all[0];
}
function stopChapterReadAloud() {
  isReadingChapter = false;
  readingAloudIdx = -1;
  if (window.TeleCore?.VoiceStudio?.stopSpeaking) {
    window.TeleCore.VoiceStudio.stopSpeaking();
  }
}
function playChapterReadAloud(paragraphs, startIdx = 0) {
  if (!Array.isArray(paragraphs) || !paragraphs.length) return;
  stopChapterReadAloud();
  isReadingChapter = true;
  let idx = startIdx;
  const speakNext = async () => {
    if (!isReadingChapter || idx >= paragraphs.length) {
      isReadingChapter = false;
      readingAloudIdx = -1;
      render();
      return;
    }
    readingAloudIdx = idx;
    render();
    const bkLang = getActiveBook()?.lang || 'en';
    const ttsMap = { en: 'en-US', zh: 'zh-CN', ko: 'ko-KR', ja: 'ja-JP', fr: 'fr-FR', de: 'de-DE', es: 'es-ES' };
    const langTag = ttsMap[bkLang] || 'en-US';
    try {
      if (window.TeleCore?.VoiceStudio?.speak) {
        const res = await window.TeleCore.VoiceStudio.speak(paragraphs[idx].en, {
          lang: langTag,
          rate: 0.96,
          style: 'podcast'
        });
        if (!isReadingChapter || res?.cancelled) return;
        idx += 1;
        setTimeout(() => { if (isReadingChapter) speakNext(); }, 260);
      } else {
        isReadingChapter = false;
        readingAloudIdx = -1;
        render();
      }
    } catch {
      isReadingChapter = false;
      readingAloudIdx = -1;
      render();
    }
  };
  speakNext();
}
function buildInteractiveEnglishParagraph(enText) {
const pNode =el('p',{className:'tele-book-en-p' });
const rawStr =String(enText || '');
const isCjkNoSpace =/[\u3040-\u30ff\u3400-\u9fff]/.test(rawStr) && !rawStr.includes(' ');
if (isCjkNoSpace) {
let segs =[];
if (typeof Intl !=='undefined' && Intl.Segmenter) {
const bkLang =getActiveBook()?.lang || 'zh';
const seg =new Intl.Segmenter(bkLang ==='ja' ? 'ja' :'zh',{granularity:'word' });
segs =Array.from(seg.segment(rawStr)).map((s) => ({text:s.segment,isWord:s.isWordLike }));
} else {
segs =Array.from(rawStr).map((ch) => ({text:ch,isWord:/[\p{L}\p{N}]/u.test(ch) }));
}
segs.forEach((s) => {
if (!s.isWord) {
pNode.appendChild(document.createTextNode(s.text));
return;
}
const span =el('span',{
className:'tele-book-word',
text:s.text,
title:'Bấm để tra nghĩa chuyên sâu từ này',
onClick:(ev) => {
ev.stopPropagation();
onWordClickLookup?.({word:s.text,context:rawStr,anchorRect:span.getBoundingClientRect() });
}
});
pNode.appendChild(span);
});
return pNode;
}
const tokens =rawStr.split(/(\s+)/);
tokens.forEach((tok) => {
if (!tok.trim()) {
pNode.appendChild(document.createTextNode(tok));
return;
}
const match =tok.match(/^([^\p{L}\p{N}]*)([\p{L}\p{N}'’-]+)([^\p{L}\p{N}]*)$/u);
if (!match) {
pNode.appendChild(document.createTextNode(tok));
return;
}
const [,prefix,coreWord,suffix] =match;
if (prefix) pNode.appendChild(document.createTextNode(prefix));
const span =el('span',{
className:'tele-book-word',
text:coreWord,
title:'Bấm để tra nghĩa & xem chi tiết từ này',
onClick:(ev) => {
ev.stopPropagation();
const sel =window.getSelection?.()?.toString?.()?.trim?.() || '';
const queryTerm =sel.length >=2 && sel.includes(' ') ? sel :coreWord;
onWordClickLookup?.({
word:queryTerm,
context:enText,
anchorRect:span.getBoundingClientRect()
});
}
});
pNode.appendChild(span);
if (suffix) pNode.appendChild(document.createTextNode(suffix));
});
pNode.addEventListener('mouseup',(ev) => {
const sel =window.getSelection?.();
const raw =sel ? sel.toString().replace(/\s+/g,' ').trim() :'';
if (raw.includes(' ') && raw.length >=3 && raw.length <=140) {
ev.stopPropagation();
let rect =pNode.getBoundingClientRect();
try {
if (sel.rangeCount > 0) rect =sel.getRangeAt(0).getBoundingClientRect();
} catch {}
onWordClickLookup?.({
word:raw,
context:enText,
anchorRect:rect
});
}
});
return pNode;
}
function openImportBookModal() {
const modalBackdrop =document.getElementById('actionModal');
const modalTitle =document.getElementById('modalTitle');
const modalBody =document.getElementById('modalBody');
if (!modalBackdrop || !modalBody) return;
const curLang = root.TeleCore?.LearningTracks?.normalizeLanguageId ? root.TeleCore.LearningTracks.normalizeLanguageId(getUserProfile?.()?.studyLanguage || 'en') : 'en';
const curMeta = root.TeleCore?.LearningTracks?.getLanguageMeta?.(curLang) || { nameVi: 'Tiếng Anh', code: 'EN' };
modalTitle.textContent = `📚 Nhập Sách / Bài Đọc ${curMeta.nameVi} Của Riêng Bạn`;
const titleInp =el('input',{
type:'text',
className:'form-control',
placeholder:'Tên sách hoặc bài đọc (VD: Chapter 1 - Atomic Habits)...'
});
const cefrSel =el('select',{className:'form-control' },[
el('option',{value:'A2',text:'Cấp độ ước lượng: A2 (Sơ cấp)' }),
el('option',{value:'B1',text:'Cấp độ ước lượng: B1 (Trung cấp)' }),
el('option',{value:'B2',text:'Cấp độ ước lượng: B2 (Trung cao cấp)' }),
el('option',{value:'C1',text:'Cấp độ ước lượng: C1 (Nâng cao)' })
]);
cefrSel.value ='B1';
const fileUploadInp =el('input',{type:'file',accept:'.txt,.md',className:'hidden' });
const textArea =el('textarea',{
className:'form-control',
rows:'7',
style:'resize:vertical;min-height:150px;line-height:1.55;',
placeholder:`Dán nội dung truyện, chương sách hoặc bài báo ${curMeta.nameVi} vào đây (mỗi đoạn cách nhau 1 dòng trống)...`
});
fileUploadInp.addEventListener('change',async () => {
const f =fileUploadInp.files?.[0];
if (!f) return;
const txt =await f.text();
textArea.value =txt.slice(0,35000);
if (!titleInp.value.trim()) {
titleInp.value =f.name.replace(/\.(txt|md)$/i,'');
}
});
const statusLine =el('div',{className:'feedback-line' });
const createBtn =el('button',{
type:'button',
className:'emerald-action-btn',
text:'✨ Tạo Sách Song Ngữ & Mở Đọc Ngay',
onClick:async () => {
const rawParagraphs =splitTextIntoParagraphs(textArea.value);
if (rawParagraphs.length ===0) {
statusLine.style.color ='#EF4444';
statusLine.textContent = `⚠️ Vui lòng dán ít nhất 1 đoạn văn ${curMeta.nameVi}.`;
return;
}
createBtn.disabled =true;
statusLine.style.color ='var(--teal)';
statusLine.textContent =`⏳ Đang dịch song ngữ chuẩn xác ${rawParagraphs.length} đoạn văn...`;
const translations =[];
const CHUNK =24;
for (let i =0;i < rawParagraphs.length;i +=CHUNK) {
const slice =rawParagraphs.slice(i,i + CHUNK);
const resp =await root.TeleCore?.Storage?.safeSendMessage?.({
type:'TRANSLATE_BATCH',
texts:slice,
targetLang:'vi'
});
if (resp?.ok && Array.isArray(resp.translations)) {
translations.push(...resp.translations);
} else {
translations.push(...slice.map(() => ''));
}
}
const newBook ={
id:`custom_book_${Date.now()}`,
isCustom:true,
lang:curLang,
title:titleInp.value.trim() || `Sách cá nhân (${new Date().toLocaleDateString('vi-VN')})`,
titleVi:'Tủ sách cá nhân của bạn',
author:'Tự thêm',
cefr:cefrSel.value || 'B1',
genre:'Tủ Sách Riêng',
coverGradient:'linear-gradient(135deg, #2563EB 0%, #4F46E5 100%)',
estMins:Math.max(2,Math.round(rawParagraphs.join(' ').split(/\s+/).length / 160)),
createdAt:new Date().toISOString(),
chapters:[
{
title:titleInp.value.trim() || 'Full Reading',
titleVi:'Bản đọc song ngữ tự động',
paragraphs:rawParagraphs.map((en,idx) => ({
en,
vi:translations[idx] || ''
}))
}
]
};
await root.TeleCore?.IDB?.idbPut?.('custom_books',newBook);
customBooks.unshift(newBook);
readerPrefs.activeBookId =newBook.id;
readerPrefs.activeChapterIdx =0;
await savePersistedPrefs();
modalBackdrop.classList.add('hidden');
render();
}
});
modalBody.replaceChildren(
el('div',{style:'display:flex;gap:8px;align-items:center;justify-content:space-between;' },[
el('span',{className:'section-sub',text:'Dán văn bản hoặc tải file .TXT / .MD từ máy tính:' }),
el('button',{type:'button',className:'outline-action-btn',text:'📂 Chọn file .TXT/.MD',onClick:() => fileUploadInp.click() }),
fileUploadInp
]),
titleInp,
cefrSel,
textArea,
statusLine,
createBtn
);
modalBackdrop.classList.remove('hidden');
}
function render() {
if (!container) return;
const studyLang =root.TeleCore?.LearningTracks?.normalizeLanguageId
  ? root.TeleCore.LearningTracks.normalizeLanguageId(getUserProfile?.()?.studyLanguage || 'en')
  :String(getUserProfile?.()?.studyLanguage || 'en').toLowerCase();
const langMeta =root.TeleCore?.LearningTracks?.getLanguageMeta?.(studyLang) || {nameVi:'Tiếng Anh',code:'EN',ttsLang:'en-US' };
const curLangName =langMeta.nameVi;
if (readerPrefs._lastLang && readerPrefs._lastLang !==studyLang) {
  stopChapterReadAloud();
  readerPrefs.cefrFilter ='ALL';
  readerPrefs.topicFilter ='ALL';
  revealedParagraphSet.clear();
}
readerPrefs._lastLang =studyLang;
// CÔ LẬP TUYỆT ĐỐI 100%: Chỉ lấy sách thuộc đúng ngôn ngữ studyLang
const allBooks =getAllBooks().filter((b) => (b.lang || 'en') ===studyLang);
if (!allBooks.some((b) => b.id ===readerPrefs.activeBookId) && allBooks[0]) {
  readerPrefs.activeBookId =allBooks[0].id;
  readerPrefs.activeChapterIdx =0;
}
const levelPillsByLang ={
  en:['ALL','A2','B1','B2','C1'],
  zh:['ALL','HSK 1–2','HSK 3','HSK 4','HSK 5–6'],
  ko:['ALL','TOPIK 1–2','TOPIK 3','TOPIK 4','TOPIK 5–6'],
  de:['ALL','A1–A2','B1','B2','C1'],
  ja:['ALL','N5','N4','N3','N2–N1']
}[studyLang] || ['ALL','A2','B1','B2','C1'];
if (!levelPillsByLang.includes(readerPrefs.cefrFilter)) {
  readerPrefs.cefrFilter ='ALL';
}
const resolveBookTopicTag =(b) => {
  if (b.topicTag) return b.topicTag;
  const g =String(b.genre || '').toLowerCase();
  if (g.includes('khoa học') || g.includes('xã luận') || g.includes('học thuật')) return 'science';
  if (g.includes('kỹ năng') || g.includes('tư duy') || g.includes('phương pháp') || g.includes('công việc')) return 'career';
  if (g.includes('truyện') || g.includes('trinh thám') || g.includes('ngụ ngôn')) return 'story';
  if (g.includes('văn hóa') || g.includes('du lịch')) return 'culture';
  return 'daily';
};
const TOPIC_TABS =[
  ['ALL','Tất cả chủ đề'],
  ['daily','Đời sống'],
  ['culture','Văn hóa & Đất nước'],
  ['story','Truyện kể & Ngụ ngôn'],
  ['career','Công việc & Tư duy'],
  ['science','Khoa học & Xã hội']
];
if (!TOPIC_TABS.some(([tk]) => tk ===readerPrefs.topicFilter)) {
  readerPrefs.topicFilter ='ALL';
}
const filteredBooks =allBooks.filter((b) => {
  const matchLvl =readerPrefs.cefrFilter ==='ALL' || String(b.cefr || '').includes(readerPrefs.cefrFilter);
  const matchTopic =readerPrefs.topicFilter ==='ALL' || resolveBookTopicTag(b) ===readerPrefs.topicFilter;
  return matchLvl && matchTopic;
});
const activeBook =filteredBooks.find((b) => b.id ===readerPrefs.activeBookId) || filteredBooks[0] || allBooks[0];
const chIdx =Math.min(
Math.max(0,Number(readerPrefs.activeChapterIdx) || 0),
Math.max(0,(activeBook?.chapters?.length || 1) - 1)
);
const chapter =activeBook?.chapters?.[chIdx] || activeBook?.chapters?.[0];
const modeSwitchGroup =el('div',{className:'tele-reader-mode-group',role:'tablist','aria-label':'Chế độ đọc sách' },[
el('button',{
type:'button',
className:`tele-reader-mode-btn ${readerPrefs.mode === 'bilingual_stack' ? 'active' : ''}`,
text:'📖 Song ngữ',
onClick:() => {
readerPrefs.mode ='bilingual_stack';
savePersistedPrefs();
render();
}
}),
el('button',{
type:'button',
className:`tele-reader-mode-btn ${readerPrefs.mode === 'bilingual_split' ? 'active' : ''}`,
text:'▥ Song ngữ 2 cột',
onClick:() => {
readerPrefs.mode ='bilingual_split';
savePersistedPrefs();
render();
}
}),
el('button',{
type:'button',
className:`tele-reader-mode-btn ${readerPrefs.mode === 'english_only' ? 'active' : ''}`,
text:`📖 Nguyên bản (${langMeta.code})`,
onClick:() => {
readerPrefs.mode ='english_only';
revealedParagraphSet.clear();
savePersistedPrefs();
render();
}
})
]);
const typographyControls =el('div',{className:'tele-reader-typo-bar' },[
el('button',{
type:'button',
className:`outline-action-btn ${isReadingChapter ? 'active-tts' : ''}`,
text:isReadingChapter ? '⏹ Dừng đọc' :'🔊 Đọc cả chương',
onClick:() => {
if (isReadingChapter) {
stopChapterReadAloud();
render();
} else if (chapter?.paragraphs) {
playChapterReadAloud(chapter.paragraphs,0);
}
}
}),
el('button',{
type:'button',
className:'outline-action-btn',
title:'Đổi phông chữ Sách in Serif / Không chân Sans',
text:readerPrefs.serifFont ? 'Aa Serif' :'Aa Sans',
onClick:() => {
readerPrefs.serifFont =!readerPrefs.serifFont;
savePersistedPrefs();
render();
}
}),
el('button',{
type:'button',
className:'outline-action-btn',
title:'Giảm cỡ chữ',
text:'A−',
onClick:() => {
readerPrefs.fontSize =Math.max(14,(readerPrefs.fontSize || 17) - 1);
savePersistedPrefs();
render();
}
}),
el('span',{className:'tele-reader-sz-lbl',text:`${readerPrefs.fontSize || 17}px` }),
el('button',{
type:'button',
className:'outline-action-btn',
title:'Tăng cỡ chữ',
text:'A+',
onClick:() => {
readerPrefs.fontSize =Math.min(24,(readerPrefs.fontSize || 17) + 1);
savePersistedPrefs();
render();
}
}),
el('button',{
type:'button',
className:'emerald-action-btn',
text:'+ Nhập sách riêng',
onClick:openImportBookModal
})
]);
const toolbarCard =el('div',{className:'tele-reader-toolbar-card' },[
modeSwitchGroup,
typographyControls
]);
const cefrPills =el('div',{className:'tele-reader-cefr-strip' });
levelPillsByLang.forEach((lvl) => {
cefrPills.appendChild(
el('button',{
type:'button',
className:`tele-filter-pill ${readerPrefs.cefrFilter === lvl ? 'active' : ''}`,
text:lvl ==='ALL' ? 'Tất cả' :lvl,
onClick:() => {
readerPrefs.cefrFilter =lvl;
savePersistedPrefs();
render();
}
})
);
});
const shelfList =el('div',{className:'tele-bookshelf-list' });
filteredBooks.forEach((bk) => {
const isCurrent =bk.id ===activeBook?.id;
const card =el('div',{
className:`tele-book-shelf-item ${isCurrent ? 'active' : ''}`,
onClick:() => {
stopChapterReadAloud();
readerPrefs.activeBookId =bk.id;
readerPrefs.activeChapterIdx =readerPrefs.bookmarks?.[bk.id] || 0;
revealedParagraphSet.clear();
savePersistedPrefs();
render();
}
},[
el('div',{className:'tele-book-spine',style:`background:${bk.coverGradient};` },[
el('span',{text:bk.cefr })
]),
el('div',{className:'tele-book-shelf-meta' },[
el('strong',{className:'tele-book-shelf-title',text:bk.title }),
el('span',{className:'tele-book-shelf-vi',text:bk.titleVi }),
el('div',{className:'tele-book-shelf-tags' },[
el('span',{text:bk.genre }),
el('span',{text:`• ${bk.estMins} phút đọc` })
])
]),
bk.isCustom
? el('button',{
type:'button',
className:'tele-book-del-btn',
title:'Xóa sách tự thêm',
text:'✕',
onClick:async (ev) => {
ev.stopPropagation();
await root.TeleCore?.IDB?.idbDelete?.('custom_books',bk.id);
customBooks =customBooks.filter((x) => x.id !==bk.id);
if (readerPrefs.activeBookId ===bk.id) {
readerPrefs.activeBookId =BUILTIN_BOOKS[0].id;
readerPrefs.activeChapterIdx =0;
}
render();
}
})
:null
]);
shelfList.appendChild(card);
});
const topicPills =el('div',{className:'tele-reader-cefr-strip',style:'margin-top:6px;' },
TOPIC_TABS.map(([tk,tlbl]) =>
  el('button',{
    type:'button',
    className:`tele-filter-pill ${readerPrefs.topicFilter === tk ? 'active' : ''}`,
    style:'font-size:11.5px;padding:4px 9px;',
    text:tlbl,
    onClick:() => {
      readerPrefs.topicFilter =tk;
      savePersistedPrefs();
      render();
    }
  })
)
);
const leftShelfCol =el('aside',{className:'tele-reader-shelf-col' },[
el('div',{className:'tele-shelf-head' },[
el('strong',{text:`Thư viện ${curLangName} (${filteredBooks.length}/${allBooks.length} tác phẩm)` }),
cefrPills,
topicPills
]),
shelfList
]);
const chapterTabs =el('div',{className:'tele-chapter-tabs' });
if ((activeBook?.chapters?.length || 0) > 1) {
activeBook.chapters.forEach((ch,idx) => {
chapterTabs.appendChild(
el('button',{
type:'button',
className:`tele-filter-pill ${idx === chIdx ? 'active' : ''}`,
text:`Chương ${idx + 1}`,
onClick:() => {
stopChapterReadAloud();
readerPrefs.activeChapterIdx =idx;
readerPrefs.bookmarks ={...(readerPrefs.bookmarks || {}),[activeBook.id]:idx };
revealedParagraphSet.clear();
savePersistedPrefs();
render();
}
})
);
});
}
const paragraphsContainer =el('div',{
className:`tele-book-paragraphs mode-${readerPrefs.mode} ${readerPrefs.serifFont ? 'font-serif-book' : ''}`,
style:`--book-font-size: ${readerPrefs.fontSize || 17}px;`
});
(chapter?.paragraphs || []).forEach((para,pIdx) => {
const pKey =`${activeBook.id}_${chIdx}_${pIdx}`;
const isPeekRevealed =revealedParagraphSet.has(pKey);
const showVi =readerPrefs.mode !=='english_only' || isPeekRevealed;
const enBlock =el('div',{className:'tele-para-en-col' },[
buildInteractiveEnglishParagraph(para.en),
el('div',{className:'tele-para-actions' },[
el('button',{
type:'button',
className:'tele-para-mini-btn',
title:'Nghe phát âm đoạn này',
text:'🔊 Nghe đoạn',
onClick:() => speakText?.(para.en,0.92,langMeta.ttsLang || studyLang)
}),
readerPrefs.mode ==='english_only' && para.vi
? el('button',{
type:'button',
className:`tele-para-mini-btn ${isPeekRevealed ? 'active' : ''}`,
text:isPeekRevealed ? '🙈 Ẩn dịch đoạn' :'👁 Xem nghĩa đoạn này',
onClick:() => {
if (isPeekRevealed) revealedParagraphSet.delete(pKey);
else revealedParagraphSet.add(pKey);
render();
}
})
:null
])
]);
const viBlock =showVi && para.vi
? el('div',{className:'tele-para-vi-col' },[
el('p',{className:'tele-book-vi-p',text:para.vi })
])
:null;
paragraphsContainer.appendChild(
el('article',{
className:`tele-book-para-row ${readingAloudIdx === pIdx ? 'is-speaking' : ''}`
},[enBlock,viBlock])
);
});
const pageCanvasCol =el('div',{className:'tele-reader-page-card' },[
el('header',{className:'tele-book-page-header' },[
el('div',{},[
el('div',{className:'tele-book-meta-badges' },[
el('span',{className:'pill-badge emerald',text:(studyLang === 'en' || studyLang === 'de') ? `CEFR ${activeBook.cefr}` : activeBook.cefr }),
el('span',{className:'pill-badge teal',text:activeBook.genre }),
el('span',{className:'tele-book-author-lbl',text:`Tác giả: ${activeBook.author}` })
]),
el('h2',{className:'tele-book-main-title',text:activeBook.title }),
readerPrefs.mode !=='english_only'
? el('p',{className:'tele-book-sub-vi',text:`${activeBook.titleVi} — ${chapter?.titleVi || ''}` })
:el('p',{className:'tele-book-sub-vi',text:`${chapter?.title || ''} • Chế độ Đọc Nguyên Bản ${curLangName} (Bấm vào từ bất kỳ để tra nghĩa sâu)` })
]),
chapterTabs.childNodes.length > 0 ? chapterTabs :null
]),
el('div',{className:'tele-book-tip-strip' },[
el('span',{
text:'💡 Mẹo đọc hiệu quả: Bấm trực tiếp vào từ mới hoặc bôi đen cụm từ bất kỳ trên trang sách để mở thẻ Từ Điển Chuyên Sâu (Cấp độ, Loại từ, Cụm từ, Đồng nghĩa & Lỗi sai).'
})
]),
paragraphsContainer
]);
const splitGrid =el('div',{className:'tele-reader-layout-grid' },[
leftShelfCol,
pageCanvasCol
]);
container.replaceChildren(toolbarCard,splitGrid);
}
async function mount(targetNode) {
container =targetNode;
await loadPersistedState();
render();
}
return {
mount,
render,
setCefrFilter:(lvl) => {
readerPrefs.cefrFilter =lvl || 'ALL';
savePersistedPrefs();
render();
},
stopAudio:stopChapterReadAloud
};
}
function createWebPageBilingualEngine({ safeSendMessage, onProgressToast } = {}) {
  const SKIP_TAGS = new Set([
    'SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE', 'KBD', 'SAMP',
    'SVG', 'CANVAS', 'VIDEO', 'AUDIO', 'IFRAME', 'OBJECT', 'EMBED',
    'TEXTAREA', 'INPUT', 'SELECT', 'OPTION', 'BUTTON', 'NAV', 'HEAD', 'META', 'LINK', 'HEADER', 'FOOTER'
  ]);
  const TARGET_TAGS = new Set([
    'P', 'LI', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6',
    'BLOCKQUOTE', 'TD', 'TH', 'FIGCAPTION', 'DT', 'DD', 'SUMMARY',
    'ARTICLE', 'SECTION', 'DIV', 'YT-FORMATTED-STRING', 'YTD-TEXT-INLINE-EXPANDER'
  ]);
  const BLOCK_CHILD_SELECTOR = 'p, li, h1, h2, h3, h4, h5, h6, blockquote, td, th, figcaption, dt, dd, summary, ul, ol, table, pre, yt-formatted-string';
  const EXCLUDED_ANCESTOR_SELECTOR = [
    '#halow-global-shadow-host',
    '#halow-media-shadow-host',
    '#tele-yt-studio-host',
    '.halow-bilingual-block',
    'nav',
    'header nav',
    '[role="navigation"]',
    '[role="menubar"]',
    '[role="menu"]',
    '[role="toolbar"]',
    '[aria-hidden="true"]',
    '[contenteditable="true"]',
    'code',
    'pre',
    '#movie_player',
    '.watch-video',
    '#masthead-container',
    'ytd-masthead',
    'ytd-mini-guide-renderer',
    'ytd-guide-renderer',
    '#chips-wrapper',
    '.tele-exam-section-card',
    '.quiz-stage-wrap'
  ].join(', ');

  let isActive = false;
  let activeRunId = 0;
  let targetLang = 'vi';
  let intersectionObs = null;
  let mutationObs = null;
  let mutationTimer = null;
  let healInterval = null;
  let spaNavHandler = null;

  const viewportQueue = [];
  const backgroundQueue = [];
  let queuedSet = new WeakSet();
  const elementSourceTextMap = new WeakMap();
  const healThrottleMap = new WeakMap();
  const pageMemCache = new Map();

  function hasLiveBilingualChild(element) {
    if (!element || !element.children) return false;
    for (let i = 0; i < element.children.length; i++) {
      if (element.children[i].classList?.contains('halow-bilingual-block')) return true;
    }
    return false;
  }
  let activeWorkers = 0;
  let totalDiscovered = 0;
  let totalCompleted = 0;

  function detectDarkText(element) {
    try {
      const color = getComputedStyle(element).color || '';
      const m = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (!m) return true;
      const lum = Number(m[1]) * 0.299 + Number(m[2]) * 0.587 + Number(m[3]) * 0.114;
      return lum < 145;
    } catch {
      return true;
    }
  }

  function extractCleanOwnBlockText(element) {
    if (!element) return '';
    const clone = element.cloneNode(true);
    clone.querySelectorAll('.halow-bilingual-block, ul, ol, script, style, code, pre, svg, button, [aria-hidden="true"]').forEach((n) => n.remove());
    return (clone.innerText || clone.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function isQuizOrInteractiveControl(node) {
    if (!node || !node.querySelector) return false;
    if (node.tagName === 'LABEL') return true;
    if (node.querySelector('input[type="radio"], input[type="checkbox"], input[type="text"], select, textarea')) return true;
    return false;
  }

  function isElementTranslatable(node) {
    if (!node || node.nodeType !== 1) return false;
    const tag = node.tagName;
    const isDescExpander = node.id === 'description-inline-expander';
    if (!TARGET_TAGS.has(tag) && !isDescExpander) return false;
    if (node.getAttribute('data-halow-bilingual-skip') === '1') return false;
    if (node.getAttribute('data-halow-bilingual-done') === '1' && hasLiveBilingualChild(node)) return false;
    if (queuedSet.has(node) && (node.getAttribute('data-halow-bilingual-done') !== '1' || hasLiveBilingualChild(node))) return false;
    if (node.classList.contains('halow-bilingual-block')) return false;
    if (node.closest(EXCLUDED_ANCESTOR_SELECTOR)) return false;
    if (isQuizOrInteractiveControl(node)) return false;

    try {
      const style = getComputedStyle(node);
      if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) {
        return false;
      }
    } catch {}

    // Special handling for YouTube rich text blocks (comments, descriptions, community posts)
    if (tag === 'YT-FORMATTED-STRING') {
      const id = node.id || '';
      const isCommentOrDesc =
        id === 'content-text' ||
        id === 'description-text' ||
        node.closest('#description-inline-expander, ytd-comment-view-model, ytd-comment-renderer, ytd-backstage-post-renderer');
      if (!isCommentOrDesc && (node.textContent || '').trim().length < 28) {
        return false;
      }
      if (node.parentElement?.closest('yt-formatted-string, #description-inline-expander[data-halow-bilingual-done="1"]')) {
        return false;
      }
    } else if (isDescExpander || tag === 'YTD-TEXT-INLINE-EXPANDER') {
      if (node.querySelector('yt-formatted-string#content-text')) return false;
    } else if (tag === 'DIV' || tag === 'SECTION' || tag === 'ARTICLE') {
      // Accept leaf text containers (including multi-span/rich-text divs in articles, descriptions & comments)
      // while skipping layout wrappers that contain inner block paragraphs or sub-divs with substantial text
      if (node.querySelector(BLOCK_CHILD_SELECTOR)) return false;
      const childBlockDiv = Array.from(node.children).some((ch) => {
        if (ch.classList?.contains('halow-bilingual-block')) return false;
        if (ch.tagName === 'DIV' || ch.tagName === 'SECTION' || ch.tagName === 'ARTICLE') {
          return (ch.textContent || '').trim().length >= 12;
        }
        return false;
      });
      if (childBlockDiv) return false;
    } else if (tag === 'LI') {
      if (node.querySelector('p, h1, h2, h3, h4, h5, h6, blockquote')) return false;
    } else if (tag === 'TD' || tag === 'TH') {
      if (node.querySelector('p, li, div, table')) return false;
    }

    const text = extractCleanOwnBlockText(node);
    const minLen = (tag === 'DIV' || tag === 'SECTION' || tag === 'ARTICLE' || tag === 'YT-FORMATTED-STRING') ? 14 : 4;
    if (text.length < minLen || text.length > 4200) return false;
    if ((tag === 'DIV' || tag === 'SPAN') && text.split(/\s+/).length < 3 && !/[\u3040-\u9fff]/.test(text)) {
      return false;
    }
    if (!/[\p{L}]{2,}/u.test(text)) return false;
    if (/^https?:\/\/\S+$/i.test(text)) return false;
    if (/^(\d+\s*(views|lượt xem|likes|comments|bình luận|subscribers|followers|ago|trước)|reply|phản hồi|show more|ẩn bớt|chia sẻ|share|save|lưu)$/i.test(text)) {
      return false;
    }
    return true;
  }

  function scanRootWithTreeWalker(rootNode) {
    if (!rootNode || typeof document === 'undefined') return [];
    const discovered = [];
    if (rootNode.nodeType === 1 && isElementTranslatable(rootNode)) {
      discovered.push(rootNode);
      if (rootNode.id === 'description-inline-expander' || rootNode.tagName === 'YT-FORMATTED-STRING') {
        return discovered;
      }
    }
    const walker = document.createTreeWalker(rootNode, NodeFilter.SHOW_ELEMENT, {
      acceptNode(node) {
        if (SKIP_TAGS.has(node.tagName)) return NodeFilter.FILTER_REJECT;
        if (
          node.id === 'halow-global-shadow-host' ||
          node.id === 'halow-media-shadow-host' ||
          node.id === 'tele-yt-studio-host' ||
          node.classList?.contains('halow-bilingual-block') ||
          node.getAttribute?.('aria-hidden') === 'true' ||
          node.getAttribute?.('role') === 'navigation'
        ) {
          return NodeFilter.FILTER_REJECT;
        }
        if (isElementTranslatable(node)) {
          return NodeFilter.FILTER_ACCEPT;
        }
        return NodeFilter.FILTER_SKIP;
      }
    });

    let cur;
    while ((cur = walker.nextNode())) {
      // Avoid translating a child if an accepted ancestor in `discovered` already encloses it
      if (cur.parentElement?.closest('[data-halow-bilingual-done="1"]')) continue;
      if (discovered.some((anc) => anc !== cur && anc.contains(cur))) continue;
      discovered.push(cur);
    }
    return discovered;
  }

  function injectTranslationIntoBlock(element, translatedStr, originalStr) {
    if (!element || !element.isConnected) return false;
    if (hasLiveBilingualChild(element)) return true;
    const cleanTrans = String(translatedStr || '').replace(/\[\[#?TL_\d+#?\]\]/gi, '').trim();
    if (!cleanTrans || cleanTrans.toLowerCase() === String(originalStr || '').trim().toLowerCase()) {
      element.setAttribute('data-halow-bilingual-skip', '1');
      return false;
    }
    const surfaceClass = detectDarkText(element) ? 'halow-bilingual-on-light' : 'halow-bilingual-on-dark';
    const isHeading = /^H[1-6]$/.test(element.tagName);
    const span = el('span', {
      className: `halow-bilingual-block ${surfaceClass}${isHeading ? ' halow-bilingual-heading' : ''}`,
      text: cleanTrans
    });
    if (originalStr) elementSourceTextMap.set(element, originalStr);
    element.setAttribute('data-halow-bilingual-done', '1');
    const nestedList = element.tagName === 'LI' ? element.querySelector(':scope > ul, :scope > ol') : null;
    if (nestedList) {
      element.insertBefore(span, nestedList);
    } else {
      element.appendChild(span);
    }
    return true;
  }

  function allowElementSelfHeal(element) {
    const now = Date.now();
    const rec = healThrottleMap.get(element);
    if (!rec || now - rec.windowStart > 2000) {
      healThrottleMap.set(element, { windowStart: now, count: 1 });
      return true;
    }
    if (rec.count < 6) {
      rec.count += 1;
      return true;
    }
    return false;
  }

  function healElementFromCache(element, runId) {
    if (!isActive || runId !== activeRunId || !element || !element.isConnected) return false;
    if (hasLiveBilingualChild(element)) return true;
    if (!allowElementSelfHeal(element)) return false;

    const liveText = extractCleanOwnBlockText(element);
    const prevText = elementSourceTextMap.get(element) || '';
    const candidateText = (liveText && pageMemCache.has(`${targetLang}::${liveText}`))
      ? liveText
      : (prevText && (!liveText || liveText === prevText) ? prevText : liveText);

    if (candidateText) {
      const cached = pageMemCache.get(`${targetLang}::${candidateText}`);
      if (cached) {
        return injectTranslationIntoBlock(element, cached, candidateText);
      }
    }

    element.removeAttribute('data-halow-bilingual-done');
    queuedSet.delete(element);
    if (isElementTranslatable(element)) {
      registerDiscoveredElements([element], runId);
    }
    return false;
  }

  function sweepAndHealTranslatedBlocks(runId) {
    if (!isActive || runId !== activeRunId || typeof document === 'undefined') return;
    const marked = document.querySelectorAll('[data-halow-bilingual-done="1"]');
    for (let i = 0; i < marked.length; i++) {
      const node = marked[i];
      if (!hasLiveBilingualChild(node)) {
        healElementFromCache(node, runId);
      }
    }
  }

  async function translateBatchWithRetry(texts, tl, runId, maxAttempts = 3) {
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      if (!isActive || runId !== activeRunId) return null;
      try {
        const resp = await safeSendMessage?.({
          type: 'TRANSLATE_BATCH',
          texts,
          targetLang: tl
        });
        if (resp?.ok && Array.isArray(resp.translations) && resp.translations.length === texts.length) {
          return resp.translations;
        }
      } catch {}
      const backoffMs = 350 * Math.pow(2, attempt);
      await new Promise((r) => setTimeout(r, backoffMs));
    }
    return null;
  }

  function dequeueNextBatch(batchSize = 10) {
    const batch = [];
    const pickFrom = (arr) => {
      while (arr.length > 0 && batch.length < batchSize) {
        const item = arr.shift();
        if (!item?.el || !item.el.isConnected) continue;
        if (item.el.getAttribute('data-halow-bilingual-done') === '1' && hasLiveBilingualChild(item.el)) continue;
        batch.push(item);
      }
    };
    pickFrom(viewportQueue);
    if (batch.length < batchSize) pickFrom(backgroundQueue);
    return batch;
  }

  async function pumpQueueWorkers(runId) {
    const MAX_CONCURRENT = 3;
    while (isActive && runId === activeRunId && activeWorkers < MAX_CONCURRENT) {
      const nextBatch = dequeueNextBatch(10);
      if (nextBatch.length === 0) break;
      activeWorkers += 1;
      (async (batchItems) => {
        try {
          const toTranslate = [];
          const pendingItems = [];
          for (const it of batchItems) {
            const cached = pageMemCache.get(`${targetLang}::${it.text}`);
            if (cached) {
              injectTranslationIntoBlock(it.el, cached, it.text);
              totalCompleted += 1;
            } else {
              toTranslate.push(it.text);
              pendingItems.push(it);
            }
          }
          if (toTranslate.length > 0) {
            const translations = await translateBatchWithRetry(toTranslate, targetLang, runId, 3);
            if (!isActive || runId !== activeRunId) return;
            if (Array.isArray(translations)) {
              pendingItems.forEach((it, idx) => {
                const tr = String(translations[idx] || '').trim();
                if (tr) pageMemCache.set(`${targetLang}::${it.text}`, tr);
                injectTranslationIntoBlock(it.el, tr, it.text);
                totalCompleted += 1;
              });
            }
          }
          if (isActive && runId === activeRunId && totalDiscovered > 0 && totalCompleted === totalDiscovered) {
            onProgressToast?.({
              title: 'Đã dịch song ngữ toàn trang',
              message: `Hoàn tất ${totalCompleted} đoạn văn bản • Tự dịch tiếp khi bạn cuộn trang`,
              badge: 'DONE',
              tone: 'emerald'
            });
          }
        } finally {
          activeWorkers = Math.max(0, activeWorkers - 1);
          if (isActive && runId === activeRunId && (viewportQueue.length > 0 || backgroundQueue.length > 0)) {
            pumpQueueWorkers(runId);
          }
        }
      })(nextBatch);
    }
  }

  function registerDiscoveredElements(elements, runId) {
    if (!elements.length || !isActive || runId !== activeRunId) return 0;
    let added = 0;
    const winH = typeof window !== 'undefined' ? window.innerHeight || 800 : 800;

    for (const elem of elements) {
      if (elem.getAttribute('data-halow-bilingual-skip') === '1') continue;
      if (elem.getAttribute('data-halow-bilingual-done') === '1' && hasLiveBilingualChild(elem)) continue;
      if (queuedSet.has(elem) && hasLiveBilingualChild(elem)) continue;
      const text = extractCleanOwnBlockText(elem);
      if (!text || text.length < 4) continue;
      queuedSet.add(elem);

      // 0ms Instant Cache Hit (Zero API Call on SPA re-render or toggle re-enable)
      const instantCached = pageMemCache.get(`${targetLang}::${text}`);
      if (instantCached) {
        injectTranslationIntoBlock(elem, instantCached, text);
        totalDiscovered += 1;
        totalCompleted += 1;
        continue;
      }

      const item = { el: elem, text };
      totalDiscovered += 1;
      added += 1;

      let inInitialViewport = false;
      try {
        const r = elem.getBoundingClientRect();
        inInitialViewport = r.bottom >= -260 && r.top <= winH + 520;
      } catch {}

      if (inInitialViewport) {
        viewportQueue.push(item);
      } else {
        backgroundQueue.push(item);
        intersectionObs?.observe(elem);
      }
    }
    if (added > 0) {
      pumpQueueWorkers(runId);
    }
    return added;
  }

  async function start(tl = 'vi') {
    stop(false);
    isActive = true;
    activeRunId += 1;
    const runId = activeRunId;
    targetLang = tl || 'vi';
    totalDiscovered = 0;
    totalCompleted = 0;

    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObs = new IntersectionObserver(
        (entries) => {
          if (!isActive || runId !== activeRunId) return;
          let promoted = false;
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const targetEl = entry.target;
            intersectionObs?.unobserve(targetEl);
            const idx = backgroundQueue.findIndex((x) => x.el === targetEl);
            if (idx >= 0) {
              const [picked] = backgroundQueue.splice(idx, 1);
              viewportQueue.push(picked);
              promoted = true;
            }
          }
          if (promoted) pumpQueueWorkers(runId);
        },
        { rootMargin: '520px 0px 520px 0px', threshold: 0.01 }
      );
    }

    const initialElements = scanRootWithTreeWalker(document.body);
    if (initialElements.length === 0) {
      stop(false);
      return { ok: false, count: 0, error: 'Không tìm thấy đoạn văn bản phù hợp trên trang.' };
    }

    registerDiscoveredElements(initialElements, runId);

    if (typeof MutationObserver !== 'undefined' && document.body) {
      const pendingMutatedRoots = new Set();
      mutationObs = new MutationObserver((mutations) => {
        if (!isActive || runId !== activeRunId) return;
        for (const m of mutations) {
          if (m.type === 'childList') {
            const targetEl = m.target?.nodeType === 1 ? m.target : null;

            // Self-Healing in 0ms if SPA framework removed `.halow-bilingual-block` from a translated block
            if (m.removedNodes && m.removedNodes.length > 0 && targetEl && targetEl.isConnected) {
              let lostBilingualChild = targetEl.getAttribute('data-halow-bilingual-done') === '1' && !hasLiveBilingualChild(targetEl);
              if (!lostBilingualChild) {
                for (const rem of m.removedNodes) {
                  if (rem.nodeType === 1 && (rem.classList?.contains('halow-bilingual-block') || rem.querySelector?.('.halow-bilingual-block'))) {
                    lostBilingualChild = true;
                    break;
                  }
                }
              }
              if (lostBilingualChild && targetEl.getAttribute('data-halow-bilingual-done') === '1') {
                healElementFromCache(targetEl, runId);
              }
            }

            for (const added of m.addedNodes) {
              if (added.nodeType === 1) {
                if (
                  added.classList?.contains('halow-bilingual-block') ||
                  added.id === 'halow-global-shadow-host' ||
                  added.id === 'halow-media-shadow-host' ||
                  added.closest?.('.halow-bilingual-block')
                ) {
                  continue;
                }
                pendingMutatedRoots.add(added);
              } else if (added.nodeType === 3 && targetEl && !targetEl.closest?.('.halow-bilingual-block')) {
                if (targetEl.getAttribute('data-halow-bilingual-done') === '1' && !hasLiveBilingualChild(targetEl)) {
                  healElementFromCache(targetEl, runId);
                } else {
                  pendingMutatedRoots.add(targetEl);
                }
              }
            }
          }
        }
        if (pendingMutatedRoots.size === 0) return;
        clearTimeout(mutationTimer);
        mutationTimer = setTimeout(() => {
          if (!isActive || runId !== activeRunId) return;
          sweepAndHealTranslatedBlocks(runId);
          const roots = Array.from(pendingMutatedRoots);
          pendingMutatedRoots.clear();
          const fresh = [];
          for (const r of roots) {
            if (r.isConnected) fresh.push(...scanRootWithTreeWalker(r));
          }
          if (fresh.length > 0) registerDiscoveredElements(fresh, runId);
        }, 200);
      });
      mutationObs.observe(document.body, { childList: true, subtree: true });
    }

    // Lightweight periodic self-healing sweep for aggressive Virtual-DOM exam timers (e.g. yourhomework.net)
    healInterval = setInterval(() => {
      if (!isActive || runId !== activeRunId) return;
      if (typeof document !== 'undefined' && !document.hidden) {
        sweepAndHealTranslatedBlocks(runId);
      }
    }, 1000);

    spaNavHandler = () => {
      if (!isActive || runId !== activeRunId) return;
      setTimeout(() => {
        if (!isActive || runId !== activeRunId || !document.body) return;
        sweepAndHealTranslatedBlocks(runId);
        const fresh = scanRootWithTreeWalker(document.body);
        if (fresh.length > 0) registerDiscoveredElements(fresh, runId);
      }, 650);
    };
    window.addEventListener('yt-navigate-finish', spaNavHandler);
    window.addEventListener('popstate', spaNavHandler);

    return { ok: true, translated: true, count: initialElements.length };
  }

  function stop(removeDomBlocks = true) {
    isActive = false;
    activeRunId += 1;
    clearTimeout(mutationTimer);
    if (healInterval) {
      clearInterval(healInterval);
      healInterval = null;
    }
    try { intersectionObs?.disconnect(); } catch {}
    try { mutationObs?.disconnect(); } catch {}
    if (spaNavHandler) {
      window.removeEventListener('yt-navigate-finish', spaNavHandler);
      window.removeEventListener('popstate', spaNavHandler);
      spaNavHandler = null;
    }
    intersectionObs = null;
    mutationObs = null;
    viewportQueue.length = 0;
    backgroundQueue.length = 0;
    queuedSet = new WeakSet();
    activeWorkers = 0;

    if (removeDomBlocks && typeof document !== 'undefined') {
      document.querySelectorAll('.halow-bilingual-block').forEach((n) => n.remove());
      document.querySelectorAll('[data-halow-bilingual-done], [data-halow-bilingual-skip]').forEach((n) => {
        n.removeAttribute('data-halow-bilingual-done');
        n.removeAttribute('data-halow-bilingual-skip');
      });
    }
  }

  return {
    start,
    stop,
    isActive: () => isActive,
    getStats: () => ({ discovered: totalDiscovered, completed: totalCompleted })
  };
}

root.TeleCore.BilingualReader = {
  BUILTIN_BOOKS,
  createBilingualReaderController,
  createWebPageBilingualEngine
};
})();
