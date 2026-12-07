/* SVG visuals for tasks: shapes, money, clocks, place-value blocks, groups, charts */
const SVGNS = 'http://www.w3.org/2000/svg';
function svg(w, hgt, inner, cls = 'vis') {
  const d = document.createElement('div'); d.className = cls;
  d.innerHTML = `<svg viewBox="0 0 ${w} ${hgt}" xmlns="${SVGNS}" role="img">${inner}</svg>`;
  return d;
}
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

/* emoji -> chizilgan rasm (bor bo'lsa) */
const EMOJI_ART = { '🍎': 'apple', '🍐': 'pear', '🍇': 'grapes', '🥕': 'carrot', '🍅': 'tomato', '🥒': 'cucumber', '🌸': 'flower', '🌷': 'tulip', '🌳': 'tree', '📚': 'book', '📕': 'book', '📓': 'notebook', '✏️': 'pencil', '⚽': 'ball', '🏀': 'ball', '🚗': 'car', '🚌': 'bus', '🚚': 'truck', '🚆': 'train', '🚲': 'bicycle', '⛵': 'boat', '✈️': 'plane', '🏠': 'house', '📦': 'box', '🟫': 'cube', '🧺': 'crate', '🪣': 'bucket', '🫗': 'bottle', '🍚': 'sack', '🍞': 'bread', '🍪': 'cookie', '🍬': 'candy', '🍦': 'icecream', '🥛': 'milk', '🍯': 'honey', '🐝': 'bee', '🐦': 'bird', '🐟': 'fish', '🐑': 'sheep', '🐄': 'cow', '🐎': 'horse', '🐪': 'camel', '🐔': 'chicken', '🥚': 'egg', '🪙': 'coins', '🎀': 'ribbon', '⭐': 'star', '🔘': 'button', '🧒': 'kid', '🧱': 'brick', '🎫': 'ticket' };
const DOTS = { '🔵': '#3EA6F5', '🟢': '#4CB944', '⚪': '#F4F7FC', '🔴': '#F0453A', '🟡': '#FFC93C', '🟣': '#9B5CF6', '🟠': '#FF9F1C' };
function emojiArt(str, size = 34) {
  const seg = typeof Intl !== 'undefined' && Intl.Segmenter ? [...new Intl.Segmenter('en', { granularity: 'grapheme' }).segment(String(str))].map(x => x.segment) : Array.from(String(str));
  return seg.map(e => EMOJI_ART[e] && typeof ART !== 'undefined' ? ART.svgOf(EMOJI_ART[e], size) : DOTS[e] ? `<svg viewBox="0 0 40 40" width="${size}" height="${size}" class="artsvg"><circle cx="20" cy="21" r="16" fill="#1B2A4E" opacity=".12"/><circle cx="20" cy="19" r="16" fill="${DOTS[e]}" stroke="#1B2A4E" stroke-opacity=".15" stroke-width="1.500"/><ellipse cx="14" cy="13" rx="4.500" ry="3" fill="#fff" opacity=".6" transform="rotate(-30 14 13)"/></svg>` : esc(e)).join('');
}
const VIS = {
  /* rectangle with side labels */
  rect({ w, hh, a, b, unit = 'cm', sq }) {
    const na = parseFloat(String(a).replace(/\s/g, '')), nb = parseFloat(String(b).replace(/\s/g, ''));
    let ratio = sq ? 1 : (na > 0 && nb > 0 ? na / nb : 1.6); ratio = Math.max(.45, Math.min(2.6, ratio));
    let rw = 250, H = rw / ratio; if (H > 190) { H = 190; rw = H * ratio; }
    const x = 50 + (250 - rw) / 2, y = 34, la = a ?? '?', lb = b ?? '?', cell = Math.max(12, Math.min(26, rw / 10));
    const id = 'pt' + Math.round(rw) + Math.round(H);
    return svg(430, H + 62, `
      <rect x="${x + 4}" y="${y + 6}" width="${rw}" height="${H}" rx="8" fill="#1B2A4E" opacity=".10"/>
      <rect x="${x}" y="${y}" width="${rw}" height="${H}" rx="8" fill="#FFF0C2" stroke="#E6A100" stroke-width="5"/>
      <pattern id="${id}" width="${cell}" height="${cell}" patternUnits="userSpaceOnUse"><path d="M0 ${cell}H${cell}V0" fill="none" stroke="#F6D27A" stroke-width="1.5"/></pattern>
      <rect x="${x + 3}" y="${y + 3}" width="${rw - 6}" height="${H - 6}" rx="5" fill="url(#${id})"/>
      <path d="M${x} ${y - 12}h${rw}M${x} ${y - 17}v10M${x + rw} ${y - 17}v10" stroke="#3A56C5" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M${x + rw + 12} ${y}v${H}M${x + rw + 7} ${y}h10M${x + rw + 7} ${y + H}h10" stroke="#3A56C5" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="${x + rw / 2 - 46}" y="${y - 30}" width="92" height="26" rx="13" fill="#fff"/><text x="${x + rw / 2}" y="${y - 10}" class="lbl" text-anchor="middle">${esc(la)} ${unit}</text>
      <text x="${x + rw + 24}" y="${y + H / 2 + 8}" class="lbl">${esc(lb)} ${unit}</text>`);
  },
  /* regular polygon */
  poly({ n = 5, side = '?', unit = 'cm' }) {
    const cx = 150, cy = 122, R = 92; let pts = [];
    for (let k = 0; k < n; k++) { const an = -Math.PI / 2 + k * 2 * Math.PI / n + (n === 4 ? Math.PI / 4 : 0); pts.push([cx + R * Math.cos(an), cy + R * Math.sin(an)]); }
    const P = pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' '), mid = [(pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2];
    const ticks = pts.map((p, k) => { const q = pts[(k + 1) % n], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), nx = -dy / L * 6, ny = dx / L * 6; return `<path d="M${mx - nx} ${my - ny}L${mx + nx} ${my + ny}" stroke="#1B4F9C" stroke-width="2.5" stroke-linecap="round"/>`; }).join('');
    const label = `${side} ${unit}`, lw = label.length * 12 + 20;
    return svg(300 + lw, 244, `<polygon points="${P}" fill="#1B2A4E" opacity=".10" transform="translate(4 6)"/><polygon points="${P}" fill="#BDE0FE" stroke="#3A86FF" stroke-width="5" stroke-linejoin="round"/>${ticks}
      <path d="M${mid[0] + 8} ${mid[1] - 4} L${252} ${mid[1] - 4}" stroke="#3A56C5" stroke-width="2" stroke-dasharray="4 4"/>
      <rect x="252" y="${mid[1] - 20}" width="${lw}" height="32" rx="16" fill="#fff" stroke="#DDE5EF" stroke-width="2"/><text x="${252 + lw / 2}" y="${mid[1] + 3}" class="lbl" text-anchor="middle">${esc(label)}</text>`);
  },
  /* broken line with segment labels */
  segs({ list, unit = 'cm', straight }) {
    const n = list.length, flat = straight || n === 1, step = flat ? Math.max(90, Math.min(150, 420 / n)) : 110;
    let x = 30, pts = [[x, flat ? 70 : 118]], out = '';
    list.forEach((L, k) => { x += step; pts.push([x, flat ? 70 : (k % 2 ? 118 : 44)]); });
    const P = pts.map(p => p.join(',')).join(' ');
    out += `<polyline points="${P}" fill="none" stroke="#1B2A4E" opacity=".10" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" transform="translate(2 5)"/><polyline points="${P}" fill="none" stroke="#F0563A" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`;
    list.forEach((L, k) => { const a = pts[k], b = pts[k + 1], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, t = String(L) + (typeof L === 'number' ? ' ' + unit : ''), w = t.length * 9.5 + 18, up = flat || k % 2 === 0;
      const lx = flat ? mx : mx + (k % 2 ? 26 : -26), ly = flat ? my - 30 : my + (up ? -4 : 4);
      out += `<rect x="${lx - w / 2}" y="${ly - 14}" width="${w}" height="26" rx="13" fill="#fff" stroke="#DDE5EF" stroke-width="2"/><text x="${lx}" y="${ly + 5}" class="lbl sm" text-anchor="middle">${esc(t)}</text>`; });
    pts.forEach((p, k) => out += `<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#fff" stroke="#1B4F9C" stroke-width="4"/>` + (flat ? `<text x="${p[0]}" y="${p[1] + 32}" class="lbl sm" text-anchor="middle">${'ABCDEFGH'[k]}</text>` : ''));
    return svg(x + 40, flat ? 116 : 160, out);
  },
  /* banknotes: notes=[[value,count],...] */
  money({ notes }) {
    const col = { 500: ['#D9B23A', '#A9841B'], 1000: ['#B79C74', '#8A6F4B'], 2000: ['#8DBB6C', '#5D8F3F'], 5000: ['#A97FE0', '#7748B8'], 10000: ['#F0876A', '#C9543A'], 20000: ['#45B8A9', '#1F8275'], 50000: ['#E26A7A', '#B43A4C'], 100000: ['#5C9DFF', '#2A62C9'], 200000: ['#8B7598', '#5A4567'] };
    const d = document.createElement('div'); d.className = 'vis money2';
    notes.forEach(([v, c], gi) => {
      const [c1, c2] = col[v] || ['#9AA7C7', '#5C6784'], show = Math.min(c, 5), W = 150, H = 74, dx = 13, dy = 7, id = 'bn' + v + gi;
      let g = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>`;
      for (let k = show - 1; k >= 0; k--) {
        const x = 4 + k * dx, y = 4 + k * dy, top = k === 0;
        g += `<g transform="translate(${x} ${y})"><rect width="${W}" height="${H}" rx="9" fill="#1B2A4E" opacity=".14" transform="translate(2 4)"/><rect width="${W}" height="${H}" rx="9" fill="url(#${id})" stroke="#fff" stroke-width="2.5"/>` +
          (top ? `<rect x="7" y="7" width="${W - 14}" height="${H - 14}" rx="6" fill="none" stroke="#fff" stroke-width="1.5" opacity=".55" stroke-dasharray="2 4"/><circle cx="27" cy="${H / 2}" r="15" fill="#fff" opacity=".22"/><path d="M27 ${H / 2 - 10}l3 6.500 7 .800-5.200 4.800 1.500 7-6.300-3.600-6.300 3.600 1.500-7-5.200-4.800 7-.800z" fill="#fff" opacity=".85"/><text x="${W - 12}" y="${H / 2 + 4}" text-anchor="end" style="font:900 ${v >= 100000 ? 19 : 24}px Rubik,Nunito,sans-serif;fill:#fff">${fmt(v)}</text><text x="${W - 12}" y="${H - 12}" text-anchor="end" style="font:800 11px Nunito,sans-serif;fill:#fff;opacity:.9">so‘m</text><text x="12" y="17" style="font:800 9px Nunito,sans-serif;fill:#fff;opacity:.8">${fmt(v)}</text>` : '') + '</g>';
      }
      const w = W + 8 + (show - 1) * dx, hh = H + 10 + (show - 1) * dy;
      const grp = document.createElement('div'); grp.className = 'notegrp2';
      grp.innerHTML = `<svg viewBox="0 0 ${w} ${hh}" width="${w}" height="${hh}" xmlns="${SVGNS}">${g}</svg>` + `<span class="notex">× ${c}</span>`;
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
    const cube = () => { let g = '<path d="M6 20 L34 6 L62 20 V50 L34 64 L6 50Z" fill="#FFC93C"/><path d="M6 20 L34 34 V64 L6 50Z" fill="#F0A91E"/><path d="M34 34 L62 20 V50 L34 64Z" fill="#D98E0F"/>'; for (let i = 1; i < 5; i++) { const t = i / 5; g += `<path d="M${6 + 28 * t} ${20 + 14 * t}V${50 + 14 * t}M${34 + 28 * t} ${34 - 14 * t}V${64 - 14 * t}M6 ${20 + 30 * t}L34 ${34 + 30 * t}L62 ${20 + 30 * t}M${6 + 28 * t} ${20 - 14 * t}L${34 + 28 * t} ${34 - 14 * t}M${34 - 28 * t} ${34 - 14 * t}L${62 - 28 * t} ${20 - 14 * t}" stroke="#B87A08" stroke-width=".8" fill="none" opacity=".7"/>`; } return `<svg viewBox="0 0 68 70" width="62" height="64">${g}</svg>`; };
    const flat = () => { let g = '<rect x="3" y="5" width="50" height="50" rx="3" fill="#1B2A4E" opacity=".12"/><rect x="1" y="1" width="50" height="50" rx="3" fill="#6FC3FF" stroke="#2A7FD4" stroke-width="2"/>'; for (let i = 1; i < 10; i++) g += `<path d="M${1 + i * 5} 1V51M1 ${1 + i * 5}H51" stroke="#2A7FD4" stroke-width=".7" opacity=".7"/>`; return `<svg viewBox="0 0 54 56" width="50" height="52">${g}</svg>`; };
    const rod = () => { let g = '<rect x="3" y="4" width="9" height="50" rx="2" fill="#1B2A4E" opacity=".12"/><rect x="1" y="1" width="9" height="50" rx="2" fill="#7ED957" stroke="#3FA34D" stroke-width="1.800"/>'; for (let i = 1; i < 10; i++) g += `<path d="M1 ${1 + i * 5}H10" stroke="#3FA34D" stroke-width=".8"/>`; return `<svg viewBox="0 0 13 55" width="12" height="52">${g}</svg>`; };
    const one = () => '<svg viewBox="0 0 13 13" width="12" height="12"><rect x="1" y="1" width="10" height="10" rx="2" fill="#FF8FC0" stroke="#E0407F" stroke-width="1.800"/></svg>';
    const d = h('div.vis.blocks2');
    const add = (fn, c, label) => { if (!c) return; const g = h('div.bgrp2'), row = h('div.brow'); row.innerHTML = Array(c).fill(0).map(fn).join(''); g.append(row, h('small', label)); d.append(g); };
    add(cube, th, '1 000'); add(flat, hu, '100'); add(rod, te, '10'); add(one, on, '1');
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
    for (let k = 0; k < q; k++) { const g = h('div.grp'); g.innerHTML = Array(d).fill(emojiArt(icon, 30)).join(''); box.append(g); }
    if (r) { const g = h('div.grp.rest'); g.innerHTML = Array(r).fill(emojiArt(icon, 30)).join(''); box.append(g); }
    return box;
  },
  /* plain row of icons: n items */
  icons({ n, icon = '⭐', per = 10 }) {
    const box = h('div.vis.iconsrow');
    box.innerHTML = Array(n).fill(emojiArt(icon, n > 40 ? 22 : 28)).join('');
    box.style.maxWidth = (per * (n > 40 ? 26 : 32) + 20) + 'px';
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
    return h('div.vis.pics', items.map(([e, t]) => { const pe = h('div.pe'); pe.innerHTML = emojiArt(e, Array.from(String(e)).length > 6 ? 24 : 40); return h('div.pic', pe, h('div.pt', tr(t))); }));
  },
  /* balance scale */
  scale({ left, right }) {
    const beam = h('div.beam'); beam.innerHTML = typeof ART !== 'undefined' ? ART.svgOf('scale', 64) : '⚖️'; return h('div.vis.scale', h('div.pan', left), beam, h('div.pan', right));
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
/* bezak-rasm: 1–2 ta chizilgan obyekt yumshoq "sahna" ichida */
VIS.art = ({ items }) => { const d = document.createElement('div'); d.className = 'vis artrow'; d.innerHTML = items.map((n, i) => `<span class="artcard a${i}">${ART.svgOf(n, 84)}</span>`).join(''); return d; };
function makeVis(spec) {
  if (!spec) return null;
  if (spec instanceof Node) return spec;
  const f = VIS[spec.k];
  return f ? f(spec) : null;
}
