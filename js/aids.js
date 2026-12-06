/* O‘quv yordamchilari: matnli masala chizmasi (kesmalar), amallar tartibi raqamlari */
'use strict';

/* ---------- amallar tartibi: har bir amal belgisi ustida 1, 2, 3 ---------- */
function opOrder(expr) {
  const src = normExpr(expr).replace(/\s+/g, '');
  const toks = src.match(/\d+|[-+*/()]/g) || [];
  let i = 0, opCount = 0; const order = {}; let n = 0;
  const peek = () => toks[i];
  function prim() { if (peek() === '(') { i++; const v = sum(); i++; return v; } i++; return 0; }
  function prod() { prim(); while (peek() === '*' || peek() === '/') { const k = i++; prim(); order[k] = ++n; opCount++; } }
  function sum() { prod(); while (peek() === '+' || peek() === '-') { const k = i++; prod(); order[k] = ++n; opCount++; } }
  try { sum(); } catch (e) { return null; }
  return { toks, order, opCount };
}
function orderExprEl(expr) {
  const o = opOrder(expr); if (!o || o.opCount < 2) return null;
  const sym = { '*': '·', '/': ':', '+': '+', '-': '−' };
  const el = h('span.expr.inl.oexpr');
  o.toks.forEach((t, k) => {
    if (/\d/.test(t)) el.append(h('span.on', fmt(+t)));
    else if (t === '(' || t === ')') el.append(h('span.par', t));
    else el.append(h('span.op', { 'data-n': o.order[k] }, sym[t]));
  });
  el.showOrder = () => { if (el.classList.contains('shown')) return; el.classList.add('shown'); $$('.op', el).sort((a, b) => a.dataset.n - b.dataset.n).forEach((op, j) => setTimeout(() => { op.classList.add('nb'); Snd.key(); }, 220 * j)); };
  return el;
}

/* ---------- matnli masala: sonlar ajratiladi, qisqa shart va kesmali chizma ---------- */
const WP = {
  numRe: /\d{1,3}(?:[\s  ]\d{3})+|\d+/g,
  kwRe: /(?<![\p{L}‘’'])(qanchaga|necha marta|marta|ko‘p|kam|jami|hammasi|qoldi|qolgan|teng|har bir|nechtadan|на сколько|во сколько раз|раза?|больше|меньше|всего|вместе|осталось|поровну|в каждой|в каждом|по сколько)(?![\p{L}‘’'])/giu,
  parse(text) {
    const nums = (text.match(this.numRe) || []).map(s => +s.replace(/\D/g, ''));
    const low = text.toLowerCase();
    const sents = text.split(/(?<=[.!?])\s+/); const question = sents.filter(x => x.includes('?')).pop() || sents[sents.length - 1];
    let kind = null;
    const has = re => re.test(low);
    if (nums.length === 2) {
      const [a, b] = nums;
      if (has(/qanchaga|на сколько/)) kind = 'diff';
      else if (has(/necha marta|во сколько раз/)) kind = 'times';
      else if (has(/teng taqsim|teng bo‘l|nechtadan|поровну|по сколько/)) kind = 'div';
      else if (has(/qoldi|qolgan|ortib qol|осталось|остался|осталась/)) kind = 'remain';
      else if (has(/har bir|har birida|в каждой|в каждом|в каждый/)) kind = 'mult';
      else if (has(/(ko‘p|kam|больше|меньше)/) && has(/(jami|hammasi|всего|вместе)/) && !has(/marta|раз/)) kind = has(/kam|меньше/) ? 'lessTotal' : 'moreTotal';
      else if (has(/(jami|hammasi|всего|вместе|birgalikda)/) && !has(/marta|раз/)) kind = 'sum';
      if (kind === 'remain' && a < b) kind = null;
    }
    return { nums, question, kind };
  },
  highlight(text) {
    return esc(text).replace(this.numRe, m => `<b class="numhl">${m}</b>`).replace(this.kwRe, m => `<u class="kwhl">${m}</u>`);
  },
  /* SVG kesmali chizma */
  diagram(kind, nums) {
    const W = 520, x0 = 20, L = 440; const [a, b] = nums; const mx = Math.max(a, b);
    const len = v => Math.max(56, L * v / mx);
    const C = { b: '#3EA6F5', g: '#7ED957', p: '#9B5CF6', o: '#FFB21E', k: '#FF6FA8' };
    const bar = (x, y, w, c, lbl, dash) => `<rect x="${x}" y="${y}" width="${w}" height="30" rx="10" fill="${dash ? '#fff' : c}" stroke="${c}" stroke-width="3" ${dash ? 'stroke-dasharray="7 6"' : ''}/>` + (lbl !== '' ? `<text x="${x + w / 2}" y="${y + 21}" text-anchor="middle" class="dl${dash ? ' dk' : ''}">${lbl}</text>` : '');
    const brace = (x, y, w, lbl, up = true) => {
      const m = x + w / 2;
      if (up) { const y1 = y - 4, y2 = y - 14, y3 = y - 24; return `<path d="M${x} ${y1} V${y2} H${m - 9} L${m} ${y3} L${m + 9} ${y2} H${x + w} V${y1}" fill="none" stroke="${C.p}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><text x="${m}" y="${y3 - 6}" text-anchor="middle" class="dq">${lbl}</text>`; }
      const y1 = y + 34, y2 = y + 44, y3 = y + 54; return `<path d="M${x} ${y1} V${y2} H${m - 9} L${m} ${y3} L${m + 9} ${y2} H${x + w} V${y1}" fill="none" stroke="${C.p}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><text x="${m}" y="${y3 + 20}" text-anchor="middle" class="dq">${lbl}</text>`;
    };
    let body = '', H = 150;
    const f = fmt;
    if (kind === 'sum') { const wa = L * a / (a + b), wb = L - wa; body = bar(x0, 70, Math.max(50, wa), C.b, f(a)) + bar(x0 + Math.max(50, wa), 70, wb - (Math.max(50, wa) - wa), C.g, f(b)) + brace(x0, 70, L, '?'); }
    else if (kind === 'diff') { const big = Math.max(a, b), sm = Math.min(a, b); body = bar(x0, 40, len(big), C.b, f(big)) + bar(x0, 92, len(sm), C.g, f(sm)) + (len(big) - len(sm) > 20 ? bar(x0 + len(sm), 92, len(big) - len(sm), C.p, '?', true) : `<text x="${x0 + len(big) + 10}" y="113" class="dq">?</text>`); H = 140; }
    else if (kind === 'remain') { const big = Math.max(a, b), sm = Math.min(a, b); const ws = Math.max(56, L * sm / big); body = bar(x0, 70, L - ws, C.g, '?') + bar(x0 + L - ws, 70, ws, C.k, '−' + f(sm), true) + brace(x0, 70, L, f(big)) + brace(x0, 70, L - ws - 4, '?', false); H = 175; }
    else if (kind === 'mult') { const size = a, cnt = Math.min(b, 10); const w = L / cnt; let s = ''; for (let k = 0; k < cnt; k++) s += bar(x0 + k * w, 70, w - 4, k % 2 ? C.o : C.b, w >= 40 ? f(size) : ''); body = s + brace(x0, 70, L, '?') + (b > 10 ? `<text x="${x0 + L / 2}" y="130" text-anchor="middle" class="dl2">${b} × ${f(size)}</text>` : ''); }
    else if (kind === 'div') { const tot = Math.max(a, b), parts = Math.min(Math.min(a, b), 10); const w = L / parts; let s = ''; for (let k = 0; k < parts; k++) s += bar(x0 + k * w, 70, w - 4, k % 2 ? C.o : C.b, w > 30 ? '?' : ''); body = s + brace(x0, 70, L, f(tot)); }
    else if (kind === 'times') { const big = Math.max(a, b), sm = Math.min(a, b); const wu = Math.max(40, L * sm / big); const k = Math.round(big / sm); let s = bar(x0, 40, wu, C.g, f(sm)); for (let j = 0; j < Math.min(k, 12); j++) s += bar(x0 + j * (L / Math.min(k, 12)), 92, L / Math.min(k, 12) - 4, C.b, ''); body = s + `<text x="${x0 + L / 2}" y="148" text-anchor="middle" class="dq">${f(big)} — ? ${T('timesW')}</text>`; H = 160; }
    else if (kind === 'moreTotal' || kind === 'lessTotal') { const more = kind === 'moreTotal'; const s2 = more ? a + b : Math.max(a - b, 1); const m2 = Math.max(a, s2); const l1 = L * .8 * a / m2, l2 = L * .8 * s2 / m2;
      body = bar(x0, 40, l1, C.b, f(a)) + (more ? bar(x0, 92, l1, C.g, '?') + bar(x0 + l1, 92, Math.max(40, l2 - l1), C.o, '+' + f(b)) : bar(x0, 92, l2, C.g, '?') + bar(x0 + l2, 92, Math.max(40, l1 - l2), C.k, '−' + f(b), true))
        + `<path d="M${x0 + L * .84 + 20} 38 q14 0 14 14 V68 q0 10 10 10 q-10 0 -10 10 V110 q0 14 -14 14" fill="none" stroke="${C.p}" stroke-width="3"/><text x="${x0 + L * .84 + 56}" y="86" class="dq">?</text>`; H = 140; }
    else return null;
    return `<svg class="wpd" viewBox="0 0 ${W} ${H}" role="img" aria-label="${T('aidBtn')}">${body}</svg>`;
  },
  /* topshiriq kartasiga qo‘llanadi */
  enhance(task, root) {
    if (!task.q) return null;
    const text = tr(task.q); const p = this.parse(text);
    if (p.nums.length < 2) return null;
    const qt = $('.qtext', root); if (qt) qt.innerHTML = this.highlight(text);
    /* chizma faqat javobga mos kelsa chiqadi — noto‘g‘ri yo‘l ko‘rsatmaslik uchun */
    const [x, y] = p.nums, big = Math.max(x, y), sm = Math.min(x, y);
    const implied = { sum: x + y, diff: big - sm, remain: big - sm, mult: x * y, div: big / sm, times: big / sm, moreTotal: x + x + y, lessTotal: x + x - y }[p.kind];
    const svg = p.kind && typeof task.a === 'number' && implied === task.a ? this.diagram(p.kind, p.nums) : null;
    const panel = h('div.wpaid',
      h('div.wprow', h('span.wpk', '📌 ' + T('knownW') + ':'), ...p.nums.map(n => h('b.numchip', fmt(n)))),
      h('div.wprow', h('span.wpk', '❓ ' + T('askedW') + ':'), h('span.wpq', p.question)),
      svg ? h('div.wpsvg', { html: svg }) : null);
    panel.hidden = true;
    const btn = h('button.btn.sm.wpbtn', { onclick: () => toggle() }, '📊 ' + T('aidBtn'));
    const toggle = force => { const show = force === undefined ? panel.hidden : force; panel.hidden = !show; btn.classList.toggle('on', show); if (show) { Snd.click(); panel.classList.remove('b-in'); void panel.offsetWidth; panel.classList.add('b-in'); } };
    const pr = $('.prompt', root); if (pr) pr.after(h('div.wpbar', btn), panel); else root.append(h('div.wpbar', btn), panel);
    return { show: () => toggle(true) };
  },
};
