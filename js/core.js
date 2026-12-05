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
    if (!this.data) this.data = { profiles: [], current: null, settings: { sound: true, music: false, lang: 'uz' } };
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
  bad() { this.tone(220, 0.18, 'sawtooth', 0.07, 0, 0.7); this.tone(180, 0.22, 'triangle', 0.08, 0.12, 0.8); },
  coin() { this.tone(988, 0.07, 'square', 0.06); this.tone(1319, 0.18, 'square', 0.06, 0.07); },
  win() { [523, 659, 784, 1047, 784, 1047].forEach((f, k) => this.tone(f, 0.16, 'triangle', 0.16, k * 0.11)); },
  boss() { this.tone(110, 0.3, 'sawtooth', 0.08, 0, 1.5); this.tone(90, 0.4, 'square', 0.05, 0.2, 0.6); },
  hit() { this.tone(300, 0.08, 'square', 0.1, 0, 0.5); this.tone(150, 0.15, 'noise' === 'x' ? 'sine' : 'triangle', 0.1, 0.05); },
  letter() { this.tone(1200, 0.06, 'sine', 0.1); this.tone(1600, 0.09, 'sine', 0.08, 0.05); },
};

/* ---------- speech (read task aloud) ---------- */
const Voice = {
  voices: [],
  init() { if (!('speechSynthesis' in window)) return; const load = () => { this.voices = speechSynthesis.getVoices(); }; load(); speechSynthesis.onvoiceschanged = load; },
  find(lang) { return this.voices.find(v => v.lang && v.lang.toLowerCase().startsWith(lang)); },
  can() { return 'speechSynthesis' in window && !!this.find(I18N.lang === 'ru' ? 'ru' : 'uz'); },
  say(text) {
    if (!('speechSynthesis' in window)) return false;
    const v = this.find(I18N.lang === 'ru' ? 'ru' : 'uz');
    if (!v) return false;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/·/g, I18N.lang === 'ru' ? ' умножить на ' : ' karra ').replace(/ : /g, I18N.lang === 'ru' ? ' разделить на ' : ' bo‘lingan ').replace(/□/g, I18N.lang === 'ru' ? ' окошко ' : ' katakcha '));
    u.voice = v; u.lang = v.lang; u.rate = 0.92; speechSynthesis.speak(u); return true;
  }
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
    const cols = ['#ffbe0b', '#fb5607', '#ff006e', '#8338ec', '#3a86ff', '#06d6a0', '#1fb5c4'];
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
};

function toast(html, ms = 2600) {
  let box = $('#toasts'); if (!box) { box = h('div#toasts'); document.body.append(box); }
  const t = h('div.toast', { html }); box.append(t);
  setTimeout(() => t.classList.add('out'), ms); setTimeout(() => t.remove(), ms + 500);
}
