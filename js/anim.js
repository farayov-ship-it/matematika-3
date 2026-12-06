/* Animatsiyalar: Bo‘tajon jonli harakatlari (ko‘z qisish, gapirish, sakrash), uchqunlar, sanoq, ketma-ket chiqish */
'use strict';
const calmOn = () => document.documentElement.classList.contains('calm') || matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Bo‘tajon: kadrlar almashinuvi + CSS harakatlari ---------- */
const Mascot = {
  frame(m) { return (typeof Stage3D !== 'undefined') ? Stage3D.sprite(m) : ''; },
  /* kayfiyat: idle | happy | think | help | talk */
  set(img, mood = 'idle', talkSec = 0) {
    if (!img) return;
    mood = mood === 'sad' ? 'think' : mood === 'cheer' ? 'happy' : mood || 'idle';
    img.dataset.mood = mood; img.src = this.frame(mood);
    img.classList.remove('m-happy', 'm-think', 'm-help', 'm-idle');
    void img.offsetWidth; img.classList.add('m-' + mood);
    if (talkSec > 0) img.dataset.talkUntil = String(Date.now() + talkSec * 1000);
    if (mood === 'happy' || mood === 'help') setTimeout(() => { if (img.dataset.mood === mood) { img.dataset.mood = 'idle'; if (!this.talking(img)) img.src = this.frame('idle'); img.classList.remove('m-' + mood); img.classList.add('m-idle'); } }, 2200);
  },
  talking(img) { return +(img.dataset.talkUntil || 0) > Date.now(); },
  _t: 0,
  tick() {
    const now = Date.now(); this._t++;
    document.querySelectorAll('img.mimg').forEach(img => {
      const mood = img.dataset.mood || 'idle';
      if (this.talking(img)) {
        img.classList.add('m-talking');
        const open = (this._t + (img._ph || 0)) % 2 === 0 || Math.random() < .25;
        const want = open ? 'talk' : (mood === 'happy' ? 'happy' : 'idle');
        if (img._f !== want) { img.src = this.frame(want); img._f = want; }
        return;
      }
      if (img.classList.contains('m-talking')) { img.classList.remove('m-talking'); img.src = this.frame(mood); img._f = mood; }
      if (!img._nb) img._nb = now + 1500 + Math.random() * 2500;
      if (now > img._nb && mood !== 'happy') {
        img.src = this.frame('blink'); img._f = 'blink';
        setTimeout(() => { if (img._f === 'blink') { img.src = this.frame(img.dataset.mood || 'idle'); img._f = img.dataset.mood; } }, 140);
        img._nb = now + 2600 + Math.random() * 3200 * (Math.random() < .2 ? .1 : 1);
      }
    });
  },
  /* matn uzunligiga qarab gapirish davomiyligi (ovoz o‘chiq bo‘lsa ham og‘iz qimirlaydi) */
  talkFor(text, voiceSec) { return voiceSec || Math.min(3, .6 + String(text || '').length * .045); },
};
setInterval(() => Mascot.tick(), 120);

/* ---------- uchqunlar, sanoq, ketma-ketlik ---------- */
const Anim = {
  COLORS: ['#3EA6F5', '#7ED957', '#FFC928', '#FF6FA8', '#9B5CF6', '#FF9F1C'],
  burst(el, n = 12, opts = {}) {
    if (!el || !el.getBoundingClientRect) return;
    const r = el.getBoundingClientRect(); const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    if (calmOn()) n = Math.min(n, 4);
    for (let i = 0; i < n; i++) {
      const star = i % 3 === 0;
      const d = document.createElement('span'); d.className = 'spark' + (star ? ' st' : '');
      const c = opts.color || this.COLORS[i % this.COLORS.length];
      d.style.cssText = `left:${cx}px;top:${cy}px;background:${c};`;
      document.body.append(d);
      const a = (i / n) * Math.PI * 2 + Math.random() * .4, dist = (opts.dist || 70) + Math.random() * 40;
      requestAnimationFrame(() => { d.style.transform = `translate(${Math.cos(a) * dist}px, ${Math.sin(a) * dist}px) scale(${star ? 1.2 : .6}) rotate(${Math.random() * 360}deg)`; d.style.opacity = '0'; });
      setTimeout(() => d.remove(), 750);
    }
  },
  countUp(el, to, ms = 900, prefix = '') {
    if (!el) return; const from = 0, t0 = performance.now();
    if (calmOn()) { el.textContent = prefix + to; return; }
    const step = t => { const k = Math.min(1, (t - t0) / ms); const e = 1 - Math.pow(1 - k, 3); el.textContent = prefix + Math.round(from + (to - from) * e); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  },
  stagger(root, sel, step = 55, base = 0) {
    if (!root) return; const list = root.querySelectorAll(sel);
    list.forEach((e, i) => { e.style.animationDelay = (base + i * step) + 'ms'; e.classList.add('st-in'); });
  },
  puff(el) { /* poyezd tutuni */
    if (!el || calmOn()) return; const r = el.getBoundingClientRect();
    for (let i = 0; i < 3; i++) { const d = document.createElement('span'); d.className = 'puff'; d.style.left = (r.left + r.width * .75) + 'px'; d.style.top = (r.top + 4) + 'px'; document.body.append(d); setTimeout(() => { d.style.transform = `translate(${10 + i * 8}px, ${-18 - i * 8}px) scale(${1.4 + i * .4})`; d.style.opacity = '0'; }, 30 + i * 90); setTimeout(() => d.remove(), 900); }
  },
};

/* ---------- harakatlanuvchi bulutlar foni ---------- */
(function clouds() {
  const make = () => {
    if (document.getElementById('clouds')) return;
    const wrap = document.createElement('div'); wrap.id = 'clouds'; wrap.setAttribute('aria-hidden', 'true');
    [[8, 70, 1], [24, 95, .8], [14, 120, 1.2], [32, 85, .6]].forEach(([top, dur, sc], i) => {
      const c = document.createElement('div'); c.className = 'cloud';
      c.style.top = top + '%'; c.style.animationDuration = dur + 's'; c.style.animationDelay = (-i * dur / 3.3) + 's'; c.style.setProperty('--s', sc);
      wrap.append(c);
    });
    document.body.prepend(wrap);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', make); else make();
})();
