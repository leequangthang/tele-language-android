/*! Tele Language v5.4.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
const root =typeof globalThis !=='undefined' ? globalThis :self;
root.TeleCore =root.TeleCore || {};
if (root.TeleCore.__VOCAB_VISUALS_LOADED__) return;
root.TeleCore.__VOCAB_VISUALS_LOADED__ =true;
if (root.TeleCore.VocabVisuals) return;
const ABSTRACT_NO_PHOTO_WORDS =new Set([
'instead','rapidly','require','requires','required','consistent','consistently',
'however','therefore','although','though','unless','whether','whereas','moreover',
'furthermore','nevertheless','meanwhile','otherwise','quite','rather','almost',
'nearly','already','still','yet','perhaps','probably','certainly','actually',
'indeed','complex','proactive','resilient','overwhelm','overwhelmed','effort',
'priority','priorities','prioritize','change','changing','clear','clearly',
'feeling','allocate','deliberate','sustainable','perspective','effective',
'effectively','essential','significant','available','necessary','possible',
'likely','various','similar','general','specific','particular','common',
'frequent','frequently','gradually','eventually','immediately','recently'
]);
const SEMANTIC_PHOTO_LIBRARY =[
{
id:'architecture_building',
enWords:['building','buildings','skyscraper','architecture','tower','construction','city','downtown','urban','street','bridge','apartment','house','housing'],
viPhrases:['tòa nhà','cao ốc','kiến trúc','thành phố','đô thị','căn hộ','ngôi nhà'],
photos:[
'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=760&q=80'
]
},
{
id:'workplace_office',
enWords:['workplace','office','desk','company','corporate','coworking','headquarters','department','manager','employee','employer','career','profession'],
viPhrases:['nơi làm việc','văn phòng','công sở','doanh nghiệp','nhân viên','quản lý'],
photos:[
'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=760&q=80'
]
},
{
id:'digital_technology',
enWords:['digital','computer','software','hardware','laptop','code','coding','programming','algorithm','database','network','cyber','internet','website','smartphone','technology','robot'],
viPhrases:['kỹ thuật số','máy tính','phần mềm','lập trình','công nghệ','trực tuyến','mạng máy tính'],
photos:[
'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=760&q=80'
]
},
{
id:'education_learner',
enWords:['learner','learners','student','students','university','college','school','classroom','campus','teacher','professor','lecture','library','book','textbook','scholarship','graduation','exam'],
viPhrases:['người học','sinh viên','học sinh','đại học','trường học','lớp học','thư viện','giáo viên'],
photos:[
'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=760&q=80'
]
},
{
id:'assignment_notebook',
enWords:['assignment','assignments','homework','essay','report','document','notebook','journal','contract','invoice','resume','certificate','agenda','schedule','planner'],
viPhrases:['bài tập','nhiệm vụ được giao','báo cáo','tài liệu','hợp đồng','hóa đơn','sổ tay','lịch trình'],
photos:[
'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=760&q=80'
]
},
{
id:'habit_morning_routine',
enWords:['habit','habits','routine','morning','sunrise','meditation','yoga','jogging','workout','fitness','exercise','gym'],
viPhrases:['thói quen','sinh hoạt hàng ngày','buổi sáng','tập thể dục','rèn luyện'],
photos:[
'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=760&q=80'
]
},
{
id:'team_collaboration',
enWords:['collaborate','collaboration','colleague','colleagues','team','teamwork','meeting','conference','discussion','negotiation','partner','community','family','friend','friends'],
viPhrases:['hợp tác','đồng nghiệp','cuộc họp','thảo luận','gia đình','bạn bè'],
photos:[
'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=760&q=80'
]
},
{
id:'coffee_food_break',
enWords:['coffee','cafe','espresso','tea','breakfast','lunch','dinner','meal','restaurant','kitchen','cooking','chef','bakery','bread','fruit','vegetable','grocery','supermarket'],
viPhrases:['cà phê','nhà hàng','nấu ăn','bữa sáng','bữa trưa','bữa tối','thực phẩm','siêu thị'],
photos:[
'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=760&q=80'
]
},
{
id:'sleep_night',
enWords:['sleep','sleeping','asleep','awake','midnight','bedroom','pillow','blanket','stay up late','insomnia'],
viPhrases:['thức khuya','giấc ngủ','phòng ngủ','nửa đêm'],
photos:[
'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=760&q=80'
]
},
{
id:'travel_aviation',
enWords:['travel','trip','journey','airport','flight','airplane','airline','hotel','luggage','baggage','passport','boarding','train','station','subway','tourist','vacation'],
viPhrases:['du lịch','sân bay','chuyến bay','khách sạn','hộ chiếu','hành lý','nhà ga'],
photos:[
'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=760&q=80'
]
},
{
id:'nature_environment',
enWords:['nature','mountain','mountains','forest','jungle','river','lake','ocean','beach','island','coast','valley','garden','flower','tree','climate','environment','wildlife'],
viPhrases:['thiên nhiên','núi','rừng','bãi biển','đại dương','hòn đảo','môi trường','khí hậu'],
photos:[
'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=760&q=80'
]
},
{
id:'health_medical',
enWords:['hospital','doctor','nurse','clinic','medicine','pharmacy','patient','vaccine','surgery','therapy','nutrition','vitamin'],
viPhrases:['bệnh viện','bác sĩ','dược phẩm','bệnh nhân','dinh dưỡng','y tế'],
photos:[
'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=760&q=80'
]
},
{
id:'home_furniture',
enWords:['furniture','living room','sofa','chair','table','lamp','curtain','balcony','bathroom','wardrobe','mirror','appliance'],
viPhrases:['nội thất','phòng khách','bàn ghế','ban công','đồ gia dụng'],
photos:[
'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=760&q=80'
]
},
{
id:'music_art_culture',
enWords:['music','concert','guitar','piano','violin','painting','museum','gallery','cinema','theater','camera','photography','festival'],
viPhrases:['âm nhạc','nhạc cụ','bảo tàng','nhiếp ảnh','điện ảnh','lễ hội'],
photos:[
'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=760&q=80'
]
},
{
id:'finance_shopping',
enWords:['bank','banking','currency','budget','investment','stock','market','retail','payment','credit card','wallet','salary'],
viPhrases:['ngân hàng','tài chính','đầu tư','ngân sách','tiền lương','thanh toán'],
photos:[
'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=760&q=80'
]
}
];
const EDITORIAL_GENERAL_POOL =[
'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=760&q=80',
'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=760&q=80'
];
const memPhotoCache =new Map();
function hashString(str) {
let h =2166136261;
const s =String(str || '');
for (let i =0;i < s.length;i++) {
h ^=s.charCodeAt(i);
h =Math.imul(h,16777619);
}
return Math.abs(h);
}
function escapeRegex(str) {
return String(str || '').replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
}
function matchesEnglishWhole(termLower,candidate) {
if (!termLower || !candidate) return false;
if (termLower ===candidate) return true;
return new RegExp(`\\b${escapeRegex(candidate)}\\b`,'i').test(termLower);
}
function matchesViWhole(viLower,phrase) {
if (!viLower || !phrase) return false;
const esc =escapeRegex(phrase.toLowerCase());
return new RegExp(`(^|[\\s,.;:/()\\-])${esc}($|[\\s,.;:/()\\-])`,'i').test(viLower);
}
function isAbstractNonVisualItem(item) {
const key =String(item?.word || '').trim().toLowerCase();
if (!key || ABSTRACT_NO_PHOTO_WORDS.has(key)) return true;
const pos =String(item?.grammarTag || item?.pos || '').toLowerCase();
if (
pos ==='adv' ||
pos ==='prep' ||
pos ==='conj' ||
pos ==='pron' ||
pos ==='det' ||
pos.includes('trạng từ') ||
pos.includes('liên từ') ||
pos.includes('giới từ') ||
pos.includes('đại từ')
) {
return true;
}
return false;
}
function resolveInstantCardImage(item,variantOffset =0) {
if (!item) return '';
if (item.imageUrl && /^https:\/\//i.test(item.imageUrl) && variantOffset ===0) {
return item.imageUrl;
}
const key =String(item.word || '').trim().toLowerCase();
if (!key) return '';
if (variantOffset ===0 && isAbstractNonVisualItem(item)) {
return '';
}
if (variantOffset ===0 && memPhotoCache.has(key)) {
return memPhotoCache.get(key);
}
if (variantOffset ===0 && item.videoThumbnail && /^https:\/\//i.test(item.videoThumbnail)) {
return item.videoThumbnail;
}
if (variantOffset ===0 && item.url && item.url.includes('youtube.com/watch')) {
const m =item.url.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
if (m?.[1]) return `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg`;
}
const viLower =String(item.translation || '').trim().toLowerCase();
const h =hashString(key) + variantOffset;
for (const cat of SEMANTIC_PHOTO_LIBRARY) {
const hitEn =cat.enWords.some((ew) => matchesEnglishWhole(key,ew));
const hitVi =!hitEn && cat.viPhrases.some((vp) => matchesViWhole(viLower,vp));
if (hitEn || hitVi) {
return cat.photos[h % cat.photos.length];
}
}
if (variantOffset > 0) {
return EDITORIAL_GENERAL_POOL[h % EDITORIAL_GENERAL_POOL.length];
}
return '';
}
function hydrateLiveVocabPhoto(item,imgElement,onResolvedUrl =null) {
if (!item || !imgElement) return;
if (item.imageUrl && /^https:\/\//i.test(item.imageUrl)) return;
if (isAbstractNonVisualItem(item)) return;
const key =String(item.word || '').trim().toLowerCase();
if (!key) return;
if (memPhotoCache.has(key)) {
const cached =memPhotoCache.get(key);
if (cached) {
imgElement.src =cached;
onResolvedUrl?.(cached);
}
return;
}
if (typeof chrome !=='undefined' && chrome.runtime?.id) {
chrome.runtime.sendMessage(
{
type:'FETCH_VOCAB_IMAGE',
word:item.word || '',
translation:item.translation || ''
},
(resp) => {
void chrome.runtime?.lastError;
if (resp?.ok && resp.imageUrl && /^https:\/\//i.test(resp.imageUrl)) {
memPhotoCache.set(key,resp.imageUrl);
imgElement.src =resp.imageUrl;
onResolvedUrl?.(resp.imageUrl);
}
}
);
}
}
root.TeleCore.VocabVisuals ={
SEMANTIC_PHOTO_LIBRARY,
EDITORIAL_GENERAL_POOL,
resolveInstantCardImage,
hydrateLiveVocabPhoto
};
})();
