/* SVG visuals for tasks: shapes, money, clocks, place-value blocks, groups, charts */
const SVGNS = 'http://www.w3.org/2000/svg';
function svg(w, hgt, inner, cls = 'vis') {
  const d = document.createElement('div'); d.className = cls;
  d.innerHTML = `<svg viewBox="0 0 ${w} ${hgt}" xmlns="${SVGNS}" role="img">${inner}</svg>`;
  return d;
}
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const VIS = {
  /* rectangle with side labels */
  rect({ w, hh, a, b, unit = 'cm', sq }) {
    const W = 300, H = sq ? 300 * 0.62 : 170, x = 60, y = 30, rw = sq ? H : W - 120;
    const la = a ?? '?', lb = b ?? '?';
    return svg(420, H + 70, `
      <rect x="${x}" y="${y}" width="${rw}" height="${H}" rx="6" fill="#ffe8a3" stroke="#e09f3e" stroke-width="5"/>
      <pattern id="pt" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 8h16M8 0v16" stroke="#f6d27a" stroke-width="1"/></pattern>
      <rect x="${x + 8}" y="${y + 8}" width="${rw - 16}" height="${H - 16}" fill="url(#pt)"/>
      <text x="${x + rw / 2}" y="${y - 8}" class="lbl" text-anchor="middle">${esc(la)} ${unit}</text>
      <text x="${x + rw + 10}" y="${y + H / 2 + 7}" class="lbl">${esc(lb)} ${unit}</text>`);
  },
  /* regular polygon */
  poly({ n = 5, side = '?', unit = 'cm' }) {
    const cx = 160, cy = 120, R = 90; let pts = [];
    for (let k = 0; k < n; k++) { const an = -Math.PI / 2 + k * 2 * Math.PI / n; pts.push([cx + R * Math.cos(an), cy + R * Math.sin(an)]); }
    const mid = [(pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2];
    return svg(320, 240, `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="#bde0fe" stroke="#3a86ff" stroke-width="5" stroke-linejoin="round"/>
      <text x="${mid[0] + 14}" y="${mid[1] - 4}" class="lbl">${esc(side)} ${unit}</text>`);
  },
  /* broken line with segment labels */
  segs({ list, unit = 'cm' }) {
    let x = 20, y = 120, out = '', pts = [[x, y]];
    list.forEach((L, k) => { x += 70 + (k % 2) * 10; y = k % 2 ? 130 : 40; pts.push([x, y]); });
    out += `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#e76f51" stroke-width="5" stroke-linejoin="round"/>`;
    pts.forEach(p => out += `<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#264653"/>`);
    list.forEach((L, k) => { const a = pts[k], b = pts[k + 1]; out += `<text x="${(a[0] + b[0]) / 2 - 10}" y="${(a[1] + b[1]) / 2 - 8}" class="lbl sm">${esc(L)}</text>`; });
    return svg(x + 40, 160, out);
  },
  /* banknotes: notes=[[value,count],...] */
  money({ notes }) {
    const col = { 500: '#c9a227', 1000: '#a68a64', 2000: '#7aa95c', 5000: '#9d6bd0', 10000: '#e76f51', 20000: '#2a9d8f', 50000: '#d1495b', 100000: '#3a86ff', 200000: '#6d597a' };
    const d = document.createElement('div'); d.className = 'vis money';
    notes.forEach(([v, c]) => {
      const grp = h('div.notegrp');
      const show = Math.min(c, 6);
      for (let k = 0; k < show; k++) grp.append(h('div.bnote', { style: { background: col[v] || '#888', marginLeft: k ? '-46px' : '0', transform: `rotate(${(k - show / 2) * 3}deg)` } }, h('b', fmt(v)), h('small', 'so‘m')));
      if (c > 1) grp.append(h('div.notecount', '× ' + c));
      d.append(grp);
    });
    return d;
  },
  /* analog clock(s): times = ['9:00','17:00'] */
  clock({ times, labels }) {
    const d = document.createElement('div'); d.className = 'vis clocks';
    times.forEach((t, k) => {
      const [hh, mm] = t.split(':').map(Number);
      const ha = ((hh % 12) + mm / 60) * 30, ma = mm * 6;
      let ticks = '';
      for (let i = 0; i < 60; i++) { const an = i * 6 * Math.PI / 180, r1 = i % 5 ? 84 : 76; ticks += `<line x1="${100 + 90 * Math.sin(an)}" y1="${100 - 90 * Math.cos(an)}" x2="${100 + r1 * Math.sin(an)}" y2="${100 - r1 * Math.cos(an)}" stroke="#334" stroke-width="${i % 5 ? 1.5 : 4}"/>`; }
      let nums = ''; for (let i = 1; i <= 12; i++) { const an = i * 30 * Math.PI / 180; nums += `<text x="${100 + 64 * Math.sin(an)}" y="${100 - 64 * Math.cos(an) + 7}" text-anchor="middle" class="cn">${i}</text>`; }
      const s = svg(200, 200, `<circle cx="100" cy="100" r="96" fill="#fff" stroke="#1b4f9c" stroke-width="7"/>${ticks}${nums}
        <line x1="100" y1="100" x2="${100 + 45 * Math.sin(ha * Math.PI / 180)}" y2="${100 - 45 * Math.cos(ha * Math.PI / 180)}" stroke="#1b4f9c" stroke-width="8" stroke-linecap="round"/>
        <line x1="100" y1="100" x2="${100 + 72 * Math.sin(ma * Math.PI / 180)}" y2="${100 - 72 * Math.cos(ma * Math.PI / 180)}" stroke="#e63946" stroke-width="5" stroke-linecap="round"/>
        <circle cx="100" cy="100" r="7" fill="#1b4f9c"/>`, 'clock');
      const wrap = h('div.clockwrap', s, labels && labels[k] ? h('div.clocklbl', tr(labels[k])) : null);
      d.append(wrap);
    });
    return d;
  },
  /* place-value blocks for numbers up to 9999 */
  blocks({ n }) {
    const th = Math.floor(n / 1000), hu = Math.floor(n / 100) % 10, te = Math.floor(n / 10) % 10, on = n % 10;
    const d = h('div.vis.blocks');
    const add = (cls, c, label) => { if (!c) return; const g = h('div.bgrp'); for (let k = 0; k < c; k++) g.append(h('div.' + cls)); g.append(h('small', label)); d.append(g); };
    add('cube', th, '1 000'); add('flat', hu, '100'); add('rod', te, '10'); add('one', on, '1');
    return d;
  },
  /* place value table */
  pv({ n, hide }) {
    const digits = String(n).padStart(6, ' ').split('');
    const names = I18N.lang === 'ru' ? ['сот. тыс.', 'дес. тыс.', 'ед. тыс.', 'сотни', 'десятки', 'единицы'] : ['yuz minglar', 'o‘n minglar', 'minglar', 'yuzlar', 'o‘nlar', 'birlar'];
    const cls = I18N.lang === 'ru' ? ['класс тысяч', 'класс единиц'] : ['minglar sinfi', 'birlar sinfi'];
    const t = h('table.pvt',
      h('tr', h('th.c1', { colspan: 3 }, cls[0]), h('th.c2', { colspan: 3 }, cls[1])),
      h('tr', names.map((x, k) => h('td.nm' + (k < 3 ? '.k1' : '.k2'), x))),
      h('tr', digits.map((x, k) => h('td.dg' + (k < 3 ? '.k1' : '.k2'), hide === k ? '?' : x.trim()))));
    return h('div.vis', t);
  },
  /* objects split into groups (division with remainder) */
  groups({ n, d, icon = '🍎' }) {
    const box = h('div.vis.groups');
    const q = Math.floor(n / d), r = n % d;
    for (let k = 0; k < q; k++) { const g = h('div.grp'); for (let i = 0; i < d; i++) g.append(h('span', icon)); box.append(g); }
    if (r) { const g = h('div.grp.rest'); for (let i = 0; i < r; i++) g.append(h('span', icon)); box.append(g); }
    return box;
  },
  /* plain row of icons: n items */
  icons({ n, icon = '⭐', per = 10 }) {
    const box = h('div.vis.iconsrow');
    for (let k = 0; k < n; k++) box.append(h('span', icon));
    box.style.maxWidth = (per * 2.2) + 'em';
    return box;
  },
  /* bar chart: data=[[label{uz,ru}, value]], unit */
  bars({ data, unit = '' }) {
    const max = Math.max(...data.map(x => x[1]));
    const box = h('div.vis.bars');
    data.forEach(([lab, v], k) => box.append(h('div.cbar', h('div.bv', { style: { height: (12 + 150 * v / max) + 'px', background: ['#3a86ff', '#ff006e', '#ffbe0b', '#06d6a0', '#8338ec', '#fb5607'][k % 6] } }, h('span', fmt(v))), h('div.bl', tr(lab)))));
    return box;
  },
  /* simple table: rows of cells (strings or {uz,ru}) */
  table({ rows }) {
    return h('div.vis', h('table.dtable', rows.map((r, i) => h('tr', r.map(c => h(i ? 'td' : 'th', typeof c === 'number' ? fmt(c) : tr(c)))))));
  },
  /* emoji picture with caption list: items=[[emoji, text]] */
  pics({ items }) {
    return h('div.vis.pics', items.map(([e, t]) => h('div.pic', h('div.pe', e), h('div.pt', tr(t)))));
  },
  /* balance scale */
  scale({ left, right }) {
    return h('div.vis.scale', h('div.pan', left), h('div.beam', '⚖️'), h('div.pan', right));
  },
};
/* ---- v8: qo‘shimcha ko‘rgazmalar ---- */
/* rangli doirachalardagi sonlar: list = [[matn, rang]] */
VIS.nums = ({ list, shape = 'c' }) => h('div.vis.numsrow', list.map(x => { const [t, c] = Array.isArray(x) ? x : [x, '#3EA6F5']; return h('span.numdot' + (shape === 's' ? '.sq' : ''), { style: { background: c } }, typeof t === 'number' ? fmt(t) : t); }));
/* katakli maydon: rows = ['..AA.', ...], harf = rang kaliti */
VIS.grid = ({ rows, colors = {}, cell = 26, label }) => {
  const pal = { A: '#3EA6F5', B: '#7ED957', C: '#FF6FA8', D: '#FFB21E', E: '#9B5CF6', F: '#FF8A4C', ...colors };
  const lists = Array.isArray(rows[0]) ? rows : [rows];
  return h('div.vis.gridrow', lists.map((rws, gi) => { const w = Math.max(...rws.map(r => r.length)), hh = rws.length; let s = '';
    rws.forEach((r, y) => [...r.padEnd(w, '.')].forEach((ch, x) => { s += `<rect x="${x * cell + 1}" y="${y * cell + 1}" width="${cell}" height="${cell}" fill="${pal[ch] || '#fff'}" stroke="#C9D3E2" stroke-width="1"/>`; }));
    return h('div.gridbox', { html: `<svg viewBox="0 0 ${w * cell + 2} ${hh * cell + 2}" style="width:${Math.min(w * cell, 300)}px">${s}</svg>` + (label && label[gi] ? `<small>${esc(typeof label[gi] === 'string' ? label[gi] : tr(label[gi]))}</small>` : '') }); }));
};
/* amallar zanjiri: start, ops = ['· 6', ': 4', ...] */
VIS.chain = ({ start, ops, end = '?' }) => h('div.vis.chain', h('span.chbox.st', typeof start === 'number' ? fmt(start) : start), ops.map(o => [h('span.charrow', h('small', o), h('i', '→')), h('span.chbox.mid', '')]).flat().slice(0, -1), h('span.chbox.en', end));
/* erkin SVG chizma */
VIS.svg = ({ s, w = 420, hh = 160, mw = 440 }) => h('div.vis', { html: `<svg viewBox="0 0 ${w} ${hh}" style="width:100%;max-width:${mw}px">${s}</svg>` });
/* sxema: kesma bo‘laklari va qavs. parts=[[yorliq, uzunlik, rang?]], total=yorliq */
VIS.scheme = ({ rows, brace }) => { let y = 28, s = ''; const C = ['#3EA6F5', '#7ED957', '#FFB21E', '#FF6FA8', '#9B5CF6']; const mx = Math.max(...rows.map(r => r.parts.reduce((a, p) => a + p[1], 0)));
  rows.forEach((r, ri) => { let x = 110; s += `<text x="100" y="${y + 20}" text-anchor="end" class="cn">${esc(tr(r.name || ''))}</text>`; r.parts.forEach((p, pi) => { const w = 250 * p[1] / mx; s += `<rect x="${x}" y="${y}" width="${w}" height="28" rx="8" fill="${p[2] || C[(ri + pi) % 5]}"/><text x="${x + w / 2}" y="${y + 20}" text-anchor="middle" class="lbl sm" style="fill:#fff">${esc(typeof p[0] === 'object' ? tr(p[0]) : String(p[0]))}</text>`; x += w + 2; }); y += 44; });
  if (brace) s += `<path d="M372 26 q12 0 12 12 V${(y - 16) / 2 + 2} q0 8 8 8 q-8 0 -8 8 V${y - 28} q0 12 -12 12" fill="none" stroke="#9B5CF6" stroke-width="3"/><text x="398" y="${(y - 16) / 2 + 22}" class="lbl" style="fill:#7A3FE0">${esc(typeof brace === 'object' ? tr(brace) : String(brace))}</text>`;
  return h('div.vis', { html: `<svg viewBox="0 0 460 ${y}" style="width:100%;max-width:480px">${s}</svg>` }); };
/* tarozi: chap va o‘ng pallalar (matnlar ro‘yxati) */
VIS.balance = ({ left, right }) => { const it = (arr, x0) => arr.map((t, i) => `<g transform="translate(${x0 + i * 46},0)"><rect x="-20" y="46" width="40" height="32" rx="8" fill="${String(t).includes('?') ? '#9B5CF6' : '#FFB21E'}"/><text x="0" y="68" text-anchor="middle" class="lbl sm" style="fill:#fff">${esc(String(t))}</text></g>`).join('');
  const lw = left.length * 46, rw = right.length * 46;
  return h('div.vis', { html: `<svg viewBox="0 0 440 150" style="width:100%;max-width:440px"><rect x="212" y="60" width="16" height="70" fill="#6B7A99"/><rect x="170" y="126" width="100" height="12" rx="6" fill="#6B7A99"/><rect x="30" y="80" width="380" height="8" rx="4" fill="#24304A"/><path d="M40 88 h150 l-16 14 h-118z M250 88 h150 l-16 14 h-118z" fill="#C9D3E2"/>${it(left, 115 - lw / 2 + 23)}${it(right, 325 - rw / 2 + 23)}</svg>` }); };
/* o‘qli ustunli diagramma: data=[[yorliq, qiymat]], step, max — qiymatlar yozilmaydi, o‘qdan o‘qiladi */
VIS.chart = ({ data, step = 5, max, unit }) => { const mx = max || Math.ceil(Math.max(...data.map(d => d[1])) / step) * step; const off = mx >= 10000 ? 24 : 0, nt = Math.round(mx / step), H = 170, W = 70 + off + data.length * 78, y = v => 14 + H - H * v / mx; let s = '';
  for (let v = 0; v <= mx; v += step) s += `<line x1="${46 + off}" x2="${W - 6}" y1="${y(v)}" y2="${y(v)}" stroke="#DDE5EF" stroke-width="1.5"/>` + (nt > 9 && Math.round(v / step) % 2 ? '' : `<text x="${40 + off}" y="${y(v) + 5}" text-anchor="end" class="cn" style="font-size:12px">${fmt(v)}</text>`);
  const C = ['#3EA6F5', '#FF6FA8', '#FFB21E', '#7ED957', '#9B5CF6', '#FF8A4C'];
  data.forEach(([lab, v], k) => { const x = 62 + off + k * 78; s += `<rect x="${x}" y="${y(v)}" width="46" height="${H * v / mx}" rx="6" fill="${C[k % 6]}"/><text x="${x + 23}" y="${H + 32}" text-anchor="middle" class="cn" style="font-size:13px">${esc(tr(lab))}</text>`; });
  if (unit) s += `<text x="4" y="10" class="cn" style="font-size:12px">${esc(tr(unit))}</text>`;
  return h('div.vis', { html: `<svg viewBox="0 0 ${W} ${H + 42}" style="width:100%;max-width:${Math.min(W * 1.15, 560)}px">${s}</svg>` }); };
function makeVis(spec) {
  if (!spec) return null;
  if (spec instanceof Node) return spec;
  const f = VIS[spec.k];
  return f ? f(spec) : null;
}
