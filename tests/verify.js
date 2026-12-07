/* Javoblarni avtomatik tekshirish: node tests/verify.js */
const fs = require('fs'), vm = require('vm'), path = require('path');
const el = () => ({ classList: { add() {}, remove() {}, toggle() {} }, append() {}, setAttribute() {}, addEventListener() {}, style: {} });
const ctx = vm.createContext({ console, document: { addEventListener() {}, querySelector() {}, createElement: el }, window: {}, Node: function () {}, navigator: {}, location: { protocol: 'file:' }, localStorage: { getItem() { return null; }, setItem() {} }, Math, JSON, Date, setTimeout, clearTimeout, setInterval });
for (const f of ['core', 'i18n', 'art', 'visuals', 'gen', 'widgets', 'content1', 'content2', 'content3'])
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../js', f + '.js'), 'utf8').replace(/^const /gm, 'var ').replace(/^let /gm, 'var '), ctx, { filename: f });
vm.runInContext(`
let errors = 0, n = 0, words = [];
const bad = (where, msg) => { errors++; console.log('❌', where, '—', msg); };
const eqCheck = (expr, a) => { const [l, r] = expr.replace('□', '(' + a + ')').split('='); return evalExpr(l) === evalExpr(r); };
function checkTask(t, where) {
  n++;
  if (t.cipherSpec) {
    const c = buildCipher(t.cipherSpec);
    c.items.forEach(it => { if (it.e && it.e.includes('□')) { if (!eqCheck(it.e, it.v)) bad(where, 'cipher eq ' + it.e + ' ≠ ' + it.v); } else if (it.e) { if (evalExpr(it.e) !== it.v) bad(where, 'cipher expr ' + it.e); } });
    const filled = c.letters.map(() => null);
    c.items.forEach(it => (it.pos || []).forEach(p => { if (filled[p]) bad(where, 'slot twice ' + p); filled[p] = it.l; }));
    filled.forEach((l, p) => { if (l === null) bad(where, 'empty slot ' + p + ' in ' + c.letters.join('')); else if (l !== c.letters[p]) bad(where, 'slot ' + p + ' got ' + l + ' want ' + c.letters[p]); });
    if (c.mode === 'steps' && t.cipherSpec.expr) { const last = c.items[c.items.length - 1].v; if (evalExpr(t.cipherSpec.expr) !== last) bad(where, 'steps final ' + last + ' vs ' + evalExpr(t.cipherSpec.expr)); }
    words.push(c.letters.join(''));
    return;
  }
  switch (t.type) {
    case 'num': if (typeof t.a !== 'number' || !Number.isInteger(t.a) || t.a < 0) bad(where, 'bad answer ' + t.a); if (t.expr && evalExpr(t.expr) !== t.a) bad(where, 'expr'); break;
    case 'eq': if (!eqCheck(t.expr, t.a)) bad(where, 'eq ' + t.expr + ' with ' + t.a); break;
    case 'cmp': if (!['<', '>', '='].includes(t.a)) bad(where, 'cmp'); break;
    case 'choice': if (t.a !== -1 && (t.a < 0 || t.a >= t.opts.length)) bad(where, 'choice idx'); break;
    case 'col': { const v = t.op === '+' ? t.x + t.y : t.op === '−' ? t.x - t.y : t.x * t.y; if (v !== t.a) bad(where, 'col'); break; }
    case 'ldiv': if (t.x % t.y || t.x / t.y !== t.a) bad(where, 'ldiv'); break;
    case 'qr': { const [x, y] = normExpr(t.expr || (t.a[0] + '')).replace(/\\s/g, '').split('/').map(Number); if (t.expr && (Math.floor(x / y) !== t.a[0] || x % y !== t.a[1])) bad(where, 'qr'); break; }
    case 'time': if (t.a[1] > 59) bad(where, 'time'); break;
    case 'order': if (t.lw) words.push(t.items.slice().sort((a, b) => t.dir === 'desc' ? b - a : a - b).map(v => t.lw.find(x => x[1] === v)[0]).join('')); break;
    case 'pick': if (!Array.isArray(t.ok) || !t.ok.length || t.ok.some(i => i < 0 || i >= t.items.length) || new Set(t.ok).size !== t.ok.length) bad(where, 'pick ok'); break;
    default: bad(where, 'unknown type ' + t.type);
  }
  if (t.vis && typeof VIS[t.vis.k] !== 'function') bad(where, 'vis kind ' + t.vis.k);
  if (t.skill && typeof SKILLS !== 'undefined' && !SKILLS[t.skill]) bad(where, 'skill ' + t.skill);
  ['q', 'hint', 'unit'].forEach(k => { if (t[k] && typeof t[k] === 'object' && (!t[k].uz || !t[k].ru)) bad(where, 'missing translation ' + k); });
}
CHAPTERS.forEach(c => {
  c.lessons.forEach(l => { if (!l.title.ru) bad(c.id + ' L' + l.n, 'title ru'); l.tasks.forEach((t, i) => checkTask(t, c.id + ' L' + l.n + ' #' + i)); });
  (c.boss.tasks || []).forEach((t, i) => checkTask(t, c.id + ' boss #' + i));
});
['testA', 'testB', 'testD'].forEach(k => FINAL[k].forEach((t, i) => checkTask(t, 'final ' + k + i)));
/* generators */
Object.keys(GEN).forEach(s => { for (let k = 0; k < 1500; k++) { let t; try { t = GEN[s](); } catch (e) { bad('GEN ' + s, e.message); break; } if (t.type === 'choice') continue; checkTask(t, 'GEN ' + s); } });
console.log('Tekshirildi:', n, 'topshiriq; xatolar:', errors);
console.log('Sirli so‘zlar (' + words.length + '):', words.join(', '));
if (errors) process.exitCode = 1;
`, ctx);
