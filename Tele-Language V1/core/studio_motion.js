/*! Tele Language v5.4.0 Protected Build | Copyright (c) Lee Quang Thang (thang13108@gmail.com) | RSA-2048 Tamper-Sealed */
(() => {
const root =typeof globalThis !=='undefined' ? globalThis :window;
root.TeleCore =root.TeleCore || {};
if (root.TeleCore.__STUDIO_MOTION_LOADED__) return;
root.TeleCore.__STUDIO_MOTION_LOADED__ =true;
const isReducedMotion =() =>
typeof window !=='undefined' &&
Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
function animateElementReveal(sectionEl) {
if (!sectionEl || isReducedMotion()) return;
sectionEl.classList.remove('tele-motion-reveal');
void sectionEl.offsetWidth;
sectionEl.classList.add('tele-motion-reveal');
const children =sectionEl.querySelectorAll?.(
'.pastel-feature-card, .kpi-card, .vocab-card, .tele-panel-card, .tele-desk-widget, .sp-card'
);
if (!children || !children.length) return;
const limit =Math.min(children.length,12);
for (let i =0;i < limit;i++) {
const card =children[i];
card.style.setProperty('--tele-stagger-i',String(i));
card.classList.remove('tele-stagger-item');
void card.offsetWidth;
card.classList.add('tele-stagger-item');
}
}
function animateActiveSection() {
if (typeof document ==='undefined' || isReducedMotion()) return;
requestAnimationFrame(() => {
const visibleSections =document.querySelectorAll('.hub-section:not(.hidden)');
visibleSections.forEach((sec) => animateElementReveal(sec));
});
}
function initPointerSpotlightAndTilt() {
if (typeof document ==='undefined' || typeof window ==='undefined') return;
let rafPending =false;
let lastClientX =0;
let lastClientY =0;
let activeTiltCard =null;
const resetTilt =(card) => {
if (!card) return;
card.style.setProperty('--tele-tilt-x','0deg');
card.style.setProperty('--tele-tilt-y','0deg');
};
window.addEventListener(
'pointermove',
(ev) => {
if (isReducedMotion()) return;
lastClientX =ev.clientX;
lastClientY =ev.clientY;
if (rafPending) return;
rafPending =true;
requestAnimationFrame(() => {
rafPending =false;
const target =document.elementFromPoint?.(lastClientX,lastClientY);
const spotCard =target?.closest?.('.pastel-feature-card, .kpi-card, .vocab-card');
if (spotCard) {
const rect =spotCard.getBoundingClientRect();
if (rect.width > 0 && rect.height > 0) {
const rx =Math.round(lastClientX - rect.left);
const ry =Math.round(lastClientY - rect.top);
spotCard.style.setProperty('--tele-spot-x',`${rx}px`);
spotCard.style.setProperty('--tele-spot-y',`${ry}px`);
if (spotCard.classList.contains('pastel-feature-card')) {
if (activeTiltCard && activeTiltCard !==spotCard) resetTilt(activeTiltCard);
activeTiltCard =spotCard;
const nx =(lastClientX - rect.left) / rect.width - 0.5;
const ny =(lastClientY - rect.top) / rect.height - 0.5;
spotCard.style.setProperty('--tele-tilt-x',`${(-ny * 4.2).toFixed(2)}deg`);
spotCard.style.setProperty('--tele-tilt-y',`${(nx * 4.2).toFixed(2)}deg`);
return;
}
}
}
if (activeTiltCard) {
resetTilt(activeTiltCard);
activeTiltCard =null;
}
});
},
{passive:true }
);
document.addEventListener(
'pointerdown',
(ev) => {
if (isReducedMotion()) return;
const btn =ev.target?.closest?.('.emerald-action-btn, .hero-launch-btn, .emerald-btn, .sp-btn.primary');
if (!btn || btn.disabled) return;
const rect =btn.getBoundingClientRect();
if (!rect.width || !rect.height) return;
const ripple =document.createElement('span');
ripple.className ='tele-click-ripple';
ripple.style.left =`${Math.round(ev.clientX - rect.left)}px`;
ripple.style.top =`${Math.round(ev.clientY - rect.top)}px`;
btn.appendChild(ripple);
setTimeout(() => ripple.remove(),500);
},
{passive:true }
);
}
if (typeof document !=='undefined') {
if (document.readyState ==='loading') {
document.addEventListener('DOMContentLoaded',() => {
initPointerSpotlightAndTilt();
animateActiveSection();
});
} else {
initPointerSpotlightAndTilt();
}
}
root.TeleCore.StudioMotion ={
animateElementReveal,
animateActiveSection
};
})();
