/* Task widgets: answer fields + on-screen keypad + every task type */

/* ---------- answer fields (tablet friendly, no native keyboard) ---------- */
const Fields = {
  list: [], active: null, onOk: null,
  reset() { this.list = []; this.active = null; },
  make(opts = {}) {
    const f = h('div.field' + (opts.small ? '.small' : '') + (opts.cls ? '.' + opts.cls : ''), { tabindex: -1 });
    f.value = ''; f.max = opts.max || 7;
    f.addEventListener('pointerdown', e => { e.preventDefault(); this.focus(f); });
    f.render = () => { f.textContent = f.value === '' ? (opts.ph ?? '') : (opts.raw ? f.value : fmt(+f.value)); f.classList.toggle('empty', f.value === ''); };
    f.render();
    this.list.push(f);
    if (!this.active || opts.focus) this.focus(f);
    return f;
  },
  focus(f) { if (!f || f.disabled) return; this.list.forEach(x => x.classList.remove('active')); this.active = f; f.classList.add('active'); if (f.onFocus) f.onFocus(f); if (window.innerWidth <= 980 && f.isConnected) setTimeout(() => f.scrollIntoView({ block: 'center', behavior: 'smooth' }), 30); if (window.Keypad && Keypad.sync) Keypad.sync(); },
  key(k) {
    const f = this.active; if (!f || f.disabled) return;
    if (k === 'back') f.value = f.value.slice(0, -1);
    else if (/^\d$/.test(k)) { if (f.classList.contains('bad')) f.value = ''; if (f.max === 1) f.value = k; else { if (f.value.length >= f.max) return; f.value = (f.value === '0' ? '' : f.value) + k; } }
    f.classList.remove('bad', 'good'); f.render(); Snd.key();
    if (f.onInput) f.onInput(f);
    Keypad.sync();
  },
  nextEmpty() { const i = this.list.indexOf(this.active); for (let k = 1; k <= this.list.length; k++) { const f = this.list[(i + k) % this.list.length]; if (!f.disabled && f.value === '') { this.focus(f); return true; } } return false; },
};

/* 3×4 telefon tartibi: 1-2-3 tepada; ✔ maydon bo‘sh bo‘lsa o‘chiq */
function Keypad(onOk) {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'back', '0', 'ok'];
  const pad = h('div.keypad', { role: 'group' }, keys.map(k => h('button.key' + (k === 'ok' ? '.okk' : k === 'back' ? '.bk' : ''), {
    'aria-label': k === 'back' ? '⌫' : k === 'ok' ? '✔' : k,
    onpointerdown: e => { e.preventDefault(); const b = e.currentTarget; b.classList.add('pressed'); setTimeout(() => b.classList.remove('pressed'), 90); if (k === 'ok') { if (b.classList.contains('dis')) { Snd.click(); if (Fields.active) FX.pop(Fields.active); return; } onOk(); } else Fields.key(k); }
  }, k === 'back' ? '⌫' : k === 'ok' ? '✔' : k)));
  Keypad.el = pad;
  return pad;
}
Keypad.sync = () => { const ok = Keypad.el && $('.okk', Keypad.el); if (!ok) return; const any = Fields.list.some(f => !f.disabled && f.value !== '' && !f.classList.contains('bad')); ok.classList.toggle('dis', !any); };
document.addEventListener('keydown', e => {
  if (!Play.active) return;
  if (/^\d$/.test(e.key)) Fields.key(e.key);
  else if (e.key === 'Backspace') Fields.key('back');
  else if (e.key === 'Enter') Play.okPressed();
  else if (e.key === 'Tab') { e.preventDefault(); const i = Fields.list.indexOf(Fields.active); Fields.focus(Fields.list[(i + 1) % Fields.list.length]); }
});

/* render prompt text with inline expression highlighting */
function promptBox(task, defKey) {
  const box = h('div.prompt');
  const q = task.q ? tr(task.q) : (defKey ? T(defKey) : '');
  if (q) box.append(h('div.qtext', q));
  return box;
}
function exprBig(expr) { return h('div.expr', prettyExpr(expr)); }

/* ---------- widgets ---------- */
const W = {};

/* numeric answer */
W.num = (task, root) => {
  root.append(promptBox(task, task.expr ? 'compute' : null));
  const vis = makeVis(task.vis || autoArt(task)); if (vis) root.append(vis);
  const row = h('div.ansrow');
  const oe = task.expr ? orderExprEl(task.expr) : null;
  if (task.expr) row.append(oe || h('span.expr.inl', prettyExpr(task.expr)), h('span.eqs', '='));
  else row.append(h('span.anslbl', T('answer') + ':'));
  const f = Fields.make({ max: 9 });
  row.append(f);
  if (task.unit) row.append(h('span.unit', tr(task.unit)));
  root.append(row);
  const aid = WP.enhance(task, root);
  return {
    keypad: true, aid, showOrder: oe ? oe.showOrder : null,
    check() { if (f.value === '') return null; const ok = +f.value === task.a; f.classList.add(ok ? 'good' : 'bad'); return ok; },
    reveal() { f.value = String(task.a); f.render(); f.classList.add('shown'); },
    answerText: () => fmt(task.a) + (task.unit ? ' ' + tr(task.unit) : ''),
  };
};

/* equation with □ */
W.eq = (task, root) => {
  root.append(promptBox(task, 'solveEq'));
  const vis = makeVis(task.vis || autoArt(task)); if (vis) root.append(vis);
  const row = h('div.ansrow.eqrow');
  let f;
  const parts = prettyExpr(task.expr).split('□');
  parts.forEach((p, k) => {
    if (p.trim()) row.append(h('span.expr.inl', p.trim()));
    if (k < parts.length - 1) { f = Fields.make({ max: 9, cls: 'box' }); row.append(f); }
  });
  root.append(row);
  return {
    keypad: true,
    check() { if (f.value === '') return null; const ok = +f.value === task.a; f.classList.add(ok ? 'good' : 'bad'); return ok; },
    reveal() { f.value = String(task.a); f.render(); f.classList.add('shown'); },
    answerText: () => fmt(task.a),
  };
};
function prettyExprKeepEq(s) { return prettyExpr(s); }

/* compare  < = > */
W.cmp = (task, root) => {
  root.append(promptBox(task, 'compare'));
  const slot = h('div.cmpslot', '?');
  const side = s => task.raw ? s : (/[+−\-·:()]/.test(String(s)) ? prettyExpr(s) : s);
  root.append(h('div.cmprow', h('div.cmpside', side(task.l)), slot, h('div.cmpside', side(task.r))));
  const btns = h('div.cmpbtns', ['<', '=', '>'].map(s => h('button.cmpbtn', { onclick: () => { slot.textContent = s; Play.submit(s === task.a, slot); } }, s)));
  root.append(btns);
  return { keypad: false, reveal() { slot.textContent = task.a; slot.classList.add('shown'); }, answerText: () => task.a };
};

/* multiple choice */
W.choice = (task, root) => {
  root.append(promptBox(task));
  const vis = makeVis(task.vis || autoArt(task)); if (vis) root.append(vis);
  const opts = task.opts.map(tr);
  const box = h('div.choices');
  opts.forEach((o, k) => box.append(h('button.choice', {
    onclick: e => { const ok = task.a === -1 ? task.check(o) : k === task.a; e.currentTarget.classList.add(ok ? 'good' : 'bad'); Play.submit(ok, e.currentTarget); }
  }, o)));
  root.append(box);
  return {
    keypad: false,
    reveal() { [...box.children].forEach((b, k) => { if (task.a === -1 ? task.check(opts[k]) : k === task.a) b.classList.add('shown'); }); },
    answerText: () => task.a === -1 ? opts.filter(task.check).join(', ') : opts[task.a],
  };
};

/* bir nechtasini tanlash: items, ok = to‘g‘ri indekslar */
W.pick = (task, root) => {
  root.append(promptBox(task));
  const vis = makeVis(task.vis || autoArt(task)); if (vis) root.append(vis);
  const box = h('div.picks'); const sel = new Set();
  const btns = task.items.map((it, k) => { const b = h('button.pickb', { onclick: () => { if (b.disabled) return; Snd.key(); sel.has(k) ? sel.delete(k) : sel.add(k); b.classList.toggle('on', sel.has(k)); b.classList.remove('bad'); okb.classList.toggle('dis', sel.size === 0); } }, typeof it === 'number' ? fmt(it) : tr(it)); box.append(b); return b; });
  const okb = h('button.btn.big.go.dis.pickok', { onclick: () => { if (sel.size === 0) return; const want = new Set(task.ok); const ok = sel.size === want.size && [...sel].every(k => want.has(k)); btns.forEach((b, k) => { b.classList.remove('bad', 'good'); if (sel.has(k)) b.classList.add(want.has(k) ? 'good' : 'bad'); }); if (!ok) setTimeout(() => btns.forEach((b, k) => { if (b.classList.contains('bad')) { b.classList.remove('on'); sel.delete(k); } }), 500); Play.submit(ok, box); } }, '✔ ' + T('check'));
  root.append(h('div.tip', T('pickAll')), box, h('div.center', okb));
  return {
    keypad: false,
    reveal() { btns.forEach((b, k) => { b.disabled = true; b.classList.remove('bad', 'on', 'good'); if (task.ok.includes(k)) b.classList.add('shown'); }); okb.remove(); },
    answerText: () => task.ok.map(k => { const it = task.items[k]; return typeof it === 'number' ? fmt(it) : tr(it); }).join(', '),
  };
};

/* tap numbers in order */
W.order = (task, root) => {
  root.append(promptBox(task, task.dir === 'desc' ? 'tapOrderDesc' : 'tapOrderAsc'));
  const sorted = task.items.slice().sort((a, b) => task.dir === 'desc' ? b - a : a - b);
  const line = h('div.orderline');
  const box = h('div.ordertiles');
  let step = 0;
  shuffle(task.items).forEach(n => box.append(h('button.tile', {
    onclick: e => {
      const b = e.currentTarget;
      if (n === sorted[step]) {
        Snd.letter(); b.classList.add('used');
        const lt = task.lw ? (task.lw.find(x => x[1] === n) || [])[0] : null;
        line.append(lt ? h('span.otile.let', lt, h('small', fmt(n))) : h('span.otile', fmt(n))); step++;
        if (step === sorted.length) { if (task.info) setTimeout(() => Play.say('💡 ' + tr(task.info), 'happy'), 950); Play.submit(true, line); }
      }
      else { b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 400); Play.stepWrong(b); }
    }
  }, fmt(n))));
  root.append(line, box);
  return { keypad: false, multi: true, reveal() { line.innerHTML = ''; sorted.forEach(n => { const lt = task.lw ? (task.lw.find(x => x[1] === n) || [])[0] : null; line.append(lt ? h('span.otile.let', lt, h('small', fmt(n))) : h('span.otile', fmt(n))); }); }, answerText: () => sorted.map(fmt).join(', ') };
};

/* division with remainder */
W.qr = (task, root) => {
  root.append(promptBox(task, task.expr ? 'remDiv' : null));
  const vis = makeVis(task.vis || autoArt(task)); if (vis) root.append(vis);
  const row = h('div.ansrow');
  if (task.expr) row.append(h('span.expr.inl', prettyExpr(task.expr)), h('span.eqs', '='));
  const f1 = Fields.make({ max: 5 }), f2 = Fields.make({ max: 3, small: true });
  row.append(h('div.lblf', f1, h('small', T('quotient'))), h('span.qrp', '(' + T('remainder')), h('div.lblf', f2), h('span.qrp', ')'));
  f1.onInput = () => { };
  root.append(row);
  const aid = WP.enhance(task, root);
  return {
    aid,
    keypad: true,
    check() { if (f1.value === '' || f2.value === '') { Fields.nextEmpty(); return null; } const ok1 = +f1.value === task.a[0], ok2 = +f2.value === task.a[1]; f1.classList.add(ok1 ? 'good' : 'bad'); f2.classList.add(ok2 ? 'good' : 'bad'); return ok1 && ok2; },
    reveal() { f1.value = String(task.a[0]); f2.value = String(task.a[1]); f1.render(); f2.render(); f1.classList.add('shown'); f2.classList.add('shown'); },
    answerText: () => `${task.a[0]} (${T('remainder')} ${task.a[1]})`,
  };
};

/* duration hours/minutes */
W.time = (task, root) => {
  root.append(promptBox(task));
  const vis = makeVis(task.vis || autoArt(task)); if (vis) root.append(vis);
  const f1 = Fields.make({ max: 2 }), f2 = Fields.make({ max: 2, small: true });
  root.append(h('div.ansrow', f1, h('span.unit', T('hours')), f2, h('span.unit', T('minutes'))));
  return {
    keypad: true,
    check() { if (f1.value === '' && f2.value === '') return null; const a = +(f1.value || 0), b = +(f2.value || 0); const ok = a === task.a[0] && b === task.a[1]; f1.classList.add(ok ? 'good' : 'bad'); f2.classList.add(ok ? 'good' : 'bad'); return ok; },
    reveal() { f1.value = String(task.a[0]); f2.value = String(task.a[1]); f1.render(); f2.render(); },
    answerText: () => `${task.a[0]} ${T('hours')} ${task.a[1]} ${T('minutes')}`,
  };
};

/* clock reading (time of day) */
W.clockread = (task, root) => {
  root.append(promptBox(task, 'whatTime'));
  root.append(makeVis({ k: 'clock', times: [task.t] }));
  const [hh, mm] = task.t.split(':').map(Number);
  const f1 = Fields.make({ max: 2 }), f2 = Fields.make({ max: 2, small: true, raw: true });
  root.append(h('div.ansrow', f1, h('span.eqs', ':'), f2));
  return {
    keypad: true,
    check() { if (f1.value === '' || f2.value === '') { Fields.nextEmpty(); return null; } const a = +f1.value, b = +f2.value; const ok = (a % 12) === (hh % 12) && b === mm; f1.classList.add(ok ? 'good' : 'bad'); f2.classList.add(ok ? 'good' : 'bad'); return ok; },
    reveal() { f1.value = String(hh); f2.value = String(mm).padStart(2, '0'); f1.render(); f2.render(); },
    answerText: () => task.t,
  };
};

/* column arithmetic: + − (any size), · (multi-digit × one digit) */
W.col = (task, root) => {
  root.append(promptBox(task, 'colCalc'));
  const xs = String(task.x), ys = String(task.y), rs = String(task.a);
  const n = Math.max(xs.length, ys.length, rs.length), width = n + 1;
  const grid = h('div.colgrid', { style: { gridTemplateColumns: `repeat(${width}, var(--cw))` } });
  const right = (s, k) => { const p = width - s.length; return k >= p ? s[k - p] : ''; };
  const pn = T('placeNames').split('|'); for (let k = 0; k < width; k++) { const fromR = width - 1 - k; grid.append(h('div.colhdr', k >= 1 && fromR < 4 ? pn[3 - fromR] : '')); }
  for (let k = 0; k < width; k++) { if (k >= 1 && k < width - 1) grid.append(Fields.make({ max: 1, small: true, cls: 'carry', ph: '' })); else grid.append(h('div.cc')); }
  for (let k = 0; k < width; k++) grid.append(h('div.cc', right(xs, k)));
  for (let k = 0; k < width; k++) grid.append(h('div.cc', k === 0 ? (task.op === '·' ? '×' : task.op) : right(ys, k)));
  grid.append(h('div.colline', { style: { gridColumn: `1 / span ${width}` } }));
  const res = [];
  grid.append(h('div.cc'));
  for (let k = 1; k < width; k++) { const f = Fields.make({ max: 1, cls: 'digit', ph: '' }); res.push(f); grid.append(f); }
  const beam = h('div.colbeam'); grid.append(beam);
  res.forEach((f, i) => { f.onInput = () => { if (f.value !== '' && i > 0) Fields.focus(res[i - 1]); }; f.onFocus = () => { beam.style.left = f.offsetLeft + 'px'; beam.style.display = f.offsetLeft ? '' : 'none'; }; });
  Fields.focus(res[res.length - 1]); requestAnimationFrame(() => { const a = Fields.active; if (a && a.onFocus) a.onFocus(a); });
  root.append(h('div.colwrap', grid), h('div.tip', T('carryTip')));
  const value = () => res.map(f => f.value || '').join('');
  return {
    keypad: true,
    check() {
      const v = value(); if (v === '') return null;
      if (res.slice(-1)[0].value === '') { Fields.focus(res[res.length - 1]); return null; }
      const want = rs.padStart(res.length, ' ');
      res.forEach((f, i) => { const w = want[i].trim(); const g = f.value || ''; if (g === w || (w === '' && (g === '' || g === '0'))) { if (w !== '') f.classList.add('good'); } else f.classList.add('bad'); });
      return +v === task.a;
    },
    reveal() { const want = rs.padStart(res.length, ' '); res.forEach((f, i) => { f.value = want[i].trim(); f.render(); f.classList.remove('bad'); f.classList.add('shown'); }); },
    answerText: () => fmt(task.a),
  };
};

/* long division (burchak usulida) — step by step */
W.ldiv = (task, root) => {
  /* Burchak usulida bo‘lish: bola har qadamda 4 amalni o‘zi bajaradi — bo‘l → ko‘paytir → ayir → tushir */
  root.append(promptBox(task, 'longDiv'));
  const X = String(task.x), d = task.y;
  const steps = []; let cur = 0, i = 0;
  while (i < X.length && cur * 10 + +X[i] < d && steps.length === 0 && i < X.length - 1) { cur = cur * 10 + +X[i]; i++; }
  for (; i < X.length; i++) {
    cur = cur * 10 + +X[i];
    const qd = Math.floor(cur / d); steps.push({ idx: i, part: cur, qd, prod: qd * d, rest: cur - qd * d }); cur = cur - qd * d;
  }
  const q = steps.map(st => st.qd).join('');
  const remainder = steps[steps.length - 1].rest;
  const area = h('div.ldiv'), left = h('div.ldl'), right = h('div.ldr');
  const dividend = h('div.ldnum', X.split('').map((c, k) => h('span.dg', { 'data-i': k }, c)));
  left.append(dividend);
  const qrow = h('div.ldq'); right.append(h('div.ldd', String(d)), qrow);
  area.append(left, right); root.append(h('div.ldwrap', area));
  const stepNames = T('stepsLD').split('|');
  const chips = h('div.ldsteps', stepNames.map((n, k) => h('span' + (k === 0 ? '.on' : ''), (k ? '→ ' : '') + n)));
  const msg = h('div.tip.ldtip'); root.append(chips, msg);
  const setPhase = (k, text) => { $$('span', chips).forEach((x, j) => x.classList.toggle('on', j === k)); msg.textContent = text; if (Play.mascotEl && Play.mascotEl.isConnected) Play.say(text, 'idle', true); msg.classList.remove('b-in'); void msg.offsetWidth; msg.classList.add('b-in'); };
  const markPart = st => { $$('.dg', dividend).forEach(sp => sp.classList.toggle('part', !!st && +sp.dataset.i <= st.idx && !sp.classList.contains('used'))); };
  const digits = str => str.split('').map(c => h('span.dg', c));
  let s = 0, phase = 'q', curF = null, restLine = null;
  const fmtT = (key, ...a) => T(key).replace(/\{(\d)\}/g, (_, k) => a[+k]);
  const lineAt = (endCol, len, cls = '') => h('div.ldline' + cls, { style: { marginLeft: (endCol + 1 - len) + 'em' } });
  function askQ() {
    const st = steps[s]; phase = 'q'; markPart(st);
    curF = Fields.make({ max: 1, cls: 'digit', focus: true }); qrow.append(curF); Fields.focus(curF);
    setPhase(0, fmtT('ldQ', st.part, d));
  }
  function askP() {
    const st = steps[s]; phase = 'p'; const len = String(st.prod).length;
    const line = lineAt(st.idx, len); line.append(h('span.minus', '−'));
    curF = Fields.make({ max: len, cls: 'ldf', focus: true }); curF.style.setProperty('--n', len); line.append(curF); left.append(line); Fields.focus(curF);
    setPhase(1, fmtT('ldP', st.qd, d));
  }
  function askR() {
    const st = steps[s]; phase = 'r'; const len = Math.max(String(st.prod).length, String(st.part).length);
    left.append(h('div.ldul', { style: { marginLeft: (st.idx + 1 - len) + 'em', width: len + 'em' } }));
    const rl = String(st.rest).length; restLine = lineAt(st.idx, rl, '.rest');
    curF = Fields.make({ max: rl, cls: 'ldf', focus: true }); curF.style.setProperty('--n', rl); restLine.append(curF); left.append(restLine); Fields.focus(curF);
    setPhase(2, fmtT('ldR', st.part, st.prod));
  }
  function bringDown() {
    const st = steps[s]; const nx = X[st.idx + 1];
    setPhase(3, fmtT('ldB', nx));
    const src = $(`.dg[data-i="${st.idx + 1}"]`, dividend); if (src) { src.classList.add('bring'); }
    const v = (st.rest ? String(st.rest) : '') + nx;
    const nl = lineAt(st.idx + 1, v.length, '.rest'); nl.append(...digits(v)); nl.lastChild.classList.add('dropin');
    restLine.replaceWith(nl);
  }
  /* bo‘linma raqami 0 bo‘lsa: ko‘paytirish/ayirish shart emas, darhol tushiramiz */
  function afterQ() {
    const st = steps[s];
    if (st.qd === 0 && s > 0) { $$('.dg', dividend).forEach(sp => { if (+sp.dataset.i <= st.idx) sp.classList.add('used'); }); s++; if (s >= steps.length) return finish(); const prevRest = left.querySelector('.ldline.rest:last-of-type'); restLine = prevRest || lineAt(st.idx, 1, '.rest'); askQ(); return 'step'; }
    askP(); return 'step';
  }
  function finish() { setPhase(3, `${fmt(task.x)} : ${d} = ${fmt(+q)}` + (remainder ? ` (${T('remainder')} ${remainder})` : '')); $$('span', chips).forEach(x => x.classList.add('on')); markPart(null); return true; }
  askQ();
  return {
    keypad: true, multi: true,
    check() {
      if (!curF || curF.value === '') return null;
      const st = steps[s];
      const want = phase === 'q' ? st.qd : phase === 'p' ? st.prod : st.rest;
      if (+curF.value !== want) { curF.classList.add('bad'); Play.stepWrong(curF); return 'step'; }
      curF.classList.add('good'); curF.disabled = true; Snd.letter(); Anim.burst(curF, 6, { dist: 40 });
      if (phase === 'q') return afterQ();
      if (phase === 'p') { askR(); return 'step'; }
      /* phase r */
      $$('.dg', dividend).forEach(sp => { if (+sp.dataset.i <= st.idx) sp.classList.add('used'); });
      if (st.idx + 1 < X.length) { bringDown(); s++; setTimeout(askQ, 650); return 'step'; }
      s++; return finish();
    },
    reveal() {
      const show = (f, v) => { if (!f) return; f.value = String(v); f.render(); f.classList.remove('bad'); f.classList.add('shown'); f.disabled = true; };
      let guard = 0;
      while (s < steps.length && guard++ < 40) {
        const st = steps[s];
        if (phase === 'q') { show(curF, st.qd); if (st.qd === 0 && s > 0) { s++; if (s < steps.length) askQ(); continue; } askP(); }
        if (phase === 'p') { show(curF, st.prod); askR(); }
        if (phase === 'r') { show(curF, st.rest); if (st.idx + 1 < X.length) { bringDown(); s++; askQ(); } else s++; }
      }
      markPart(null); setPhase(3, `${fmt(task.x)} : ${d} = ${fmt(+q)}` + (remainder ? ` (${T('remainder')} ${remainder})` : ''));
    },
    answerText: () => fmt(+q),
  };
};

/* secret word cipher: several expressions, each gives a letter */
W.cipher = (task, root) => {
  /* task.items: [[letter, expr or value, answer]], task.word, task.mode: given/asc/desc/steps, task.seq (values in word order) */
  const head = h('div.cipherhead', h('div.ctitle', '🔐 ' + T('secretWord')), task.q ? h('div.qtext', tr(task.q)) : null,
    h('div.tip', T({ asc: 'orderAsc', desc: 'orderDesc', given: 'orderGiven', steps: 'orderSteps' }[task.mode] || 'orderGiven')));
  root.append(head);
  if (task.expr) root.append(h('div.expr.big', prettyExpr(task.expr)));
  const slots = h('div.wordslots');
  const word = task.letters; // array of letters in final order
  const valAt = p => { const it = task.items.find(x => (x.pos || []).includes(p)); return it ? fmt(it.v) : ''; };
  const slotEls = word.map((l, p) => { const s = h('div.slot', task.mode === 'given' ? null : null); slots.append(s); return s; });
  root.append(slots);
  const list = h('div.cipherlist');
  const rows = [];
  task.items.forEach((it, k) => {
    const f = Fields.make({ max: 6, focus: k === 0 });
    const isEq = it.e && it.e.includes('□');
    const row = h('div.crow', h('span.cl', it.l), h('span.ce', it.e ? prettyExpr(it.e) : ''), h('span.eqs', isEq ? '□ =' : '='), f);
    f.addEventListener('pointerdown', () => { });
    rows.push({ row, f, it });
    list.append(row);
  });
  root.append(list);
  let solved = 0;
  return {
    keypad: true, multi: true,
    check() {
      const r = rows.find(x => x.f === Fields.active) || rows.find(x => !x.f.disabled && x.f.value !== '');
      if (!r || r.f.value === '') { Fields.nextEmpty(); return null; }
      if (+r.f.value !== r.it.v) { r.f.classList.add('bad'); Play.stepWrong(r.f); return 'step'; }
      r.f.classList.add('good'); r.f.disabled = true; r.row.classList.add('done'); solved++;
      Snd.letter();
      (r.it.pos || []).forEach(p => { slotEls[p].textContent = word[p]; slotEls[p].classList.add('open'); FX.pop(slotEls[p]); });
      if (solved >= rows.length) { slots.classList.add('win'); return true; }
      Fields.nextEmpty(); return 'step';
    },
    reveal() { rows.forEach(r => { r.f.value = String(r.it.v); r.f.render(); r.f.disabled = true; }); slotEls.forEach((s, p) => { s.textContent = word[p]; s.classList.add('open'); }); },
    answerText: () => word.join(''),
    after: task.info,
  };
};

/* turn raw cipher spec into widget-ready task */
function buildCipher(c) {
  /* c: {word:'BIN-KENT' letters separated by '-' or array, items:[[letter, expr]], mode, seq?(values for given order)} */
  const letters = Array.isArray(c.word) ? c.word : c.word.split('-');
  const items = c.items.map(([l, e, v]) => ({ l, e: typeof e === 'string' ? e : null, v: v ?? (typeof e === 'number' ? e : evalExpr(e)) }));
  let order = [];
  if (c.mode === 'asc' || c.mode === 'desc') {
    const used = items.filter(x => !c.skip || !c.skip.includes(x.l + ':' + x.v)).filter(x => c.filter ? c.filter(x.v) : true);
    order = used.slice().sort((a, b) => c.mode === 'asc' ? a.v - b.v : b.v - a.v);
    order.forEach((it, p) => { it.pos = (it.pos || []).concat(p); });
  } else {
    const seq = c.seq || items.map(x => x.v);
    seq.forEach((v, p) => {
      const same = x => x.v === v && x.l === letters[p];
      const it = items.find(x => same(x) && !x.pos) || items.find(same) || items.find(x => x.v === v);
      if (it) it.pos = (it.pos || []).concat(p);
    });
  }
  return { type: 'cipher', q: c.q, expr: c.expr, letters, items: c.mode === 'steps' ? items : items, mode: c.mode || 'given', info: c.info, skill: 'cipher', src: 'tb', ex: c.ex, hint: c.hint || (c.mode === 'steps' ? HINTS.order : null) };
}
