/* Matematika 3 — Kvest. Core helpers: DOM, numbers, expression engine, storage, audio, effects */
'use strict';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* h('div.cls#id', {attrs}, children...) */
function h(sel, attrs, ...kids) {
  const m = sel.match(/^([a-z0-9]+)?((?:[.#][\w-]+)*)$/i);
  const el = document.createElement((m && m[1]) || 'div');
  if (m && m[2]) m[2].replace(/([.#])([\w-]+)/g, (_, t, v) => { if (t === '.') el.classList.add(v); else el.id = v; });
  if (attrs && (typeof attrs !== 'object' || attrs instanceof Node || Array.isArray(attrs))) { kids.unshift(attrs); attrs = null; }
  if (attrs) for (const k in attrs) {
    const v = attrs[k];
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'style' && typeof v === 'object') { for (const p in v) { if (p.startsWith('--')) el.style.setProperty(p, v[p]); else el.style[p] = v[p]; } }
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat(Infinity)) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };

/* ---------- numbers ---------- */
const NB = ' '; // narrow no-break space (thousands)
function fmt(n) {
  if (typeof n !== 'number') return n;
  const s = String(Math.abs(n));
  const g = s.length >= 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, NB) : s;
  return (n < 0 ? '−' : '') + g;
}

/* Expression engine. Accepts textbook notation: 3 876 + 4 821, 6 · 8, 54 : 6, (…), −. */
function normExpr(s) {
  return String(s)
    .replace(/(\d)[   ](?=\d{3}(?!\d))/g, '$1')
    .replace(/[·∙×˟⋅]/g, '*').replace(/:/g, '/').replace(/[−–—]/g, '-');
}
function evalExpr(src) {
  const s = normExpr(src).replace(/\s+/g, '');
  let i = 0;
  const peek = () => s[i];
  function num() {
    let j = i; while (i < s.length && /\d/.test(s[i])) i++;
    if (j === i) throw new Error('num expected at ' + i + ' in ' + src);
    return +s.slice(j, i);
  }
  function factor() {
    if (peek() === '(') { i++; const v = expr(); if (s[i] !== ')') throw new Error(') expected in ' + src); i++; return v; }
    if (peek() === '-') { i++; return -factor(); }
    return num();
  }
  function term() {
    let v = factor();
    while (peek() === '*' || peek() === '/') {
      const op = s[i++]; const r = factor();
      if (op === '*') v *= r; else { if (r === 0 || v % r !== 0) throw new Error('non-integer division in ' + src); v /= r; }
    }
    return v;
  }
  function expr() {
    let v = term();
    while (peek() === '+' || peek() === '-') { const op = s[i++]; const r = term(); v = op === '+' ? v + r : v - r; }
    return v;
  }
  const v = expr();
  if (i !== s.length) throw new Error('trailing in ' + src);
  return v;
}
/* Pretty print: 3876+4821 -> 3 876 + 4 821 */
function prettyExpr(src) {
  return normExpr(src).replace(/\s+/g, '')
    .replace(/\d+/g, d => fmt(+d))
    .replace(/\*/g, ' · ').replace(/\//g, ' : ').replace(/\+/g, ' + ').replace(/(^|[^(])-/g, (m, p) => p + ' − ')
    .replace(/=/g, ' = ').replace(/\( /g, '(').replace(/ \)/g, ')').replace(/^\s+/, '').replace(/\s{2,}/g, ' ');
}

/* ---------- language ---------- */
const I18N = { lang: 'uz' };
/* tr({uz,ru}) or string */
function tr(x) {
  if (x == null) return '';
  if (typeof x === 'string' || typeof x === 'number') return String(x);
  if (Array.isArray(x)) return x.map(tr).join('');
  return x[I18N.lang] ?? x.uz ?? '';
}
function T(key, ...args) {
  const e = UI[key];
  if (!e) return key;
  let s = e[I18N.lang] ?? e.uz;
  args.forEach((a, k) => { s = s.replace('{' + k + '}', a); });
  return s;
}

/* ---------- storage ---------- */
const STORE_KEY = 'm3kvest_v1';
const Store = {
  data: null,
  load() {
    try { this.data = JSON.parse(localStorage.getItem(STORE_KEY)) || null; } catch (e) { this.data = null; }
    if (!this.data) this.data = { profiles: [], current: null, settings: { sound: true, bgm: true, voice: true, calm: false, lang: 'uz' } };
    return this.data;
  },
  save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(this.data)); } catch (e) { } },
};

/* ---------- audio (synthesised, no files) ---------- */
const Snd = {
  ctx: null, on: true,
  init() { if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); },
  tone(freq, dur = 0.12, type = 'sine', vol = 0.18, when = 0, slide = 0) {
    if (!this.on || !this.ctx) return;
    const t = this.ctx.currentTime + when;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.ctx.destination); o.start(t); o.stop(t + dur + 0.05);
  },
  click() { this.tone(660, 0.05, 'triangle', 0.08); },
  key() { this.tone(520 + Math.random() * 80, 0.04, 'triangle', 0.06); },
  ok() { this.tone(660, 0.1, 'triangle'); this.tone(880, 0.12, 'triangle', 0.18, 0.09); this.tone(1320, 0.16, 'sine', 0.12, 0.18); },
  bad() { this.tone(330, 0.12, 'sine', 0.08, 0, 0.85); this.tone(262, 0.16, 'sine', 0.07, 0.1, 0.9); },
  coin() { this.tone(988, 0.07, 'square', 0.06); this.tone(1319, 0.18, 'square', 0.06, 0.07); },
  whistle() { [[740, 0], [932, 0], [740, .55], [932, .55]].forEach(([f, w]) => this.tone(f, .42, 'triangle', .05, w)); },
  win() { [523, 659, 784, 1047, 784, 1047].forEach((f, k) => this.tone(f, 0.16, 'triangle', 0.16, k * 0.11)); },
  boss() { this.tone(110, 0.3, 'sawtooth', 0.08, 0, 1.5); this.tone(90, 0.4, 'square', 0.05, 0.2, 0.6); },
  hit() { this.tone(300, 0.08, 'square', 0.1, 0, 0.5); this.tone(150, 0.15, 'noise' === 'x' ? 'sine' : 'triangle', 0.1, 0.05); },
  letter() { this.tone(1200, 0.06, 'sine', 0.1); this.tone(1600, 0.09, 'sine', 0.08, 0.05); },
};

/* ---------- confetti / effects ---------- */
const FX = {
  cv: null, parts: [], raf: 0,
  ensure() {
    if (this.cv) return;
    this.cv = h('canvas#fx'); document.body.append(this.cv);
    const rs = () => { this.cv.width = innerWidth * devicePixelRatio; this.cv.height = innerHeight * devicePixelRatio; };
    rs(); addEventListener('resize', rs);
  },
  confetti(n = 120, x = innerWidth / 2, y = innerHeight / 3) {
    this.ensure();
    const cols = ['#F2A918', '#1FA5B4', '#1F3F8F', '#C8283A', '#2E9A3C', '#FFF8EC', '#B5653A'];
    if (document.documentElement.classList.contains('calm')) n = Math.min(n, 30);
    for (let k = 0; k < n; k++) this.parts.push({ x, y, vx: (Math.random() - .5) * 14, vy: -Math.random() * 13 - 3, r: 4 + Math.random() * 6, c: pick(cols), a: Math.random() * 6, va: (Math.random() - .5) * .4, life: 120 + Math.random() * 60, star: Math.random() < .25 });
    if (!this.raf) this.loop();
  },
  stars(el, n = 14) {
    const b = el.getBoundingClientRect();
    this.ensure();
    for (let k = 0; k < n; k++) this.parts.push({ x: b.left + b.width / 2, y: b.top + b.height / 2, vx: (Math.random() - .5) * 9, vy: (Math.random() - .5) * 9 - 2, r: 5 + Math.random() * 5, c: pick(['#ffd60a', '#ffc300', '#fff3b0']), a: 0, va: .2, life: 50 + Math.random() * 20, star: true });
    if (!this.raf) this.loop();
  },
  loop() {
    const c = this.cv.getContext('2d'), d = devicePixelRatio;
    c.clearRect(0, 0, this.cv.width, this.cv.height);
    this.parts = this.parts.filter(p => p.life-- > 0);
    for (const p of this.parts) {
      p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va;
      c.save(); c.translate(p.x * d, p.y * d); c.rotate(p.a); c.globalAlpha = Math.min(1, p.life / 30); c.fillStyle = p.c;
      if (p.star) { c.beginPath(); for (let i = 0; i < 10; i++) { const rr = (i % 2 ? p.r * .45 : p.r) * d; const an = i * Math.PI / 5; c.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } c.fill(); }
      else c.fillRect(-p.r * d / 2, -p.r * d / 4, p.r * d, p.r * d / 2);
      c.restore();
    }
    this.raf = this.parts.length ? requestAnimationFrame(() => this.loop()) : (c.clearRect(0, 0, this.cv.width, this.cv.height), 0);
  },
  floatText(el, text, color = '#ffb703') {
    const b = el.getBoundingClientRect();
    const f = h('div.floattext', { style: { left: (b.left + b.width / 2) + 'px', top: (b.top) + 'px', color } }, text);
    document.body.append(f); setTimeout(() => f.remove(), 1100);
  },
  shake(el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); },
  pop(el) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); },
  /* tangalar HUD hisoblagichiga uchib boradi (07 motion: coins fly to counter) */
  coinsTo(fromEl, n = 6) {
    const to = $('#coinCount'); if (!fromEl || !to) return;
    const a = fromEl.getBoundingClientRect(), b = to.getBoundingClientRect();
    n = document.documentElement.classList.contains('calm') ? 2 : Math.min(n, 8);
    for (let k = 0; k < n; k++) {
      const c = h('span.coin.flycoin', { style: { left: (a.left + a.width / 2 - 14) + 'px', top: (a.top + a.height / 2 - 14) + 'px' } });
      document.body.append(c);
      setTimeout(() => { c.style.transform = `translate(${b.left - a.left - a.width / 2 + 14 + (Math.random() - .5) * 10}px, ${b.top - a.top - a.height / 2 + 4}px) scale(.8)`; }, 30 + k * 70);
      setTimeout(() => { c.remove(); if (k === n - 1) FX.pop(to.parentNode); }, 700 + k * 70);
    }
  },
};

function toast(html, ms = 2600) {
  let box = $('#toasts'); if (!box) { box = h('div#toasts'); document.body.append(box); }
  const t = h('div.toast', { html }); box.append(t);
  setTimeout(() => t.classList.add('out'), ms); setTimeout(() => t.remove(), ms + 500);
}

/* ---------- SVG ikonlar (bitta chiziq qalinligi, 24px to‘r) ---------- */
const ICONS = {
  back: '<path d="M15 5l-7 7 7 7"/>', gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
  hint: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
  sound: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>', play: '<path d="M7 4.5v15l13-7.5z"/>',
  album: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 3v18M11 8h6M11 12h6"/>',
  games: '<rect x="2.5" y="7" width="19" height="11" rx="5"/><path d="M7 10.5v4M5 12.5h4"/><circle cx="16" cy="11" r=".8"/><circle cx="18" cy="14" r=".8"/>',
  shop: '<path d="M4 8h16l-1.5 12h-13z"/><path d="M8.5 8a3.5 3.5 0 0 1 7 0"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>', music: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  map: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>', retry: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/>',
  next: '<path d="M5 12h13M13 6l6 6-6 6"/>', parents: '<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3 20c0-3 2.2-5 5-5s5 2 5 5M13.5 20c0-2.3 1.6-4 3.5-4s3.5 1.7 3.5 4"/>',
  chest: '<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M3 9a9 5 0 0 1 18 0M12 12v3"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
};
const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const ic = (n, cls) => { const s = document.createElement('span'); s.style.display = 'contents'; s.innerHTML = icon(n, cls); return s.firstChild; };
