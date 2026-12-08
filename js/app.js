/* Matematika sayohati — application: profiles, map, play, rewards, shop, album, arcade, parents */
'use strict';

/* ================= catalogue ================= */
const AVATARS = [
  { id: 'a1', kid: 1, p: 0 }, { id: 'a2', kid: 1, p: 0 }, { id: 'a3', kid: 1, p: 0 }, { id: 'a4', kid: 1, p: 0 },
  { id: 'k5', kid: 1, p: 60 }, { id: 'k6', kid: 1, p: 60 }, { id: 'k7', kid: 1, p: 90 }, { id: 'k8', kid: 1, p: 90 },
  { id: 'a5', e: '🐫', p: 60 }, { id: 'a6', e: '🦌', p: 80 }, { id: 'a7', e: '🐻‍❄️', p: 100 }, { id: 'a8', e: '🦅', p: 120 },
  { id: 'a9', e: '🐆', p: 150 }, { id: 'a10', e: '🦊', p: 150 }, { id: 'a11', e: '🐢', p: 180 }, { id: 'a12', e: '🦉', p: 200 },
  { id: 'a13', e: '🐉', p: 400 }, { id: 'a14', e: '🦄', p: 500 }, { id: 'a15', e: '🤖', p: 350 }, { id: 'a16', e: '🧙', p: 600 },
];
const HATS = [
  { id: 'h0', e: '', p: 0, n: L('Yo‘q', 'Нет') }, { id: 'h1', e: '🧢', p: 50 }, { id: 'h2', e: '👑', p: 300 }, { id: 'h3', e: '🎩', p: 150 },
  { id: 'h4', e: '🎓', p: 250 }, { id: 'h5', e: '⛑️', p: 120 }, { id: 'h6', e: '🪖', p: 160 }, { id: 'h7', e: '🎀', p: 90 }, { id: 'h8', e: '🌸', p: 90 },
];
const TRAINS = [
  { id: 't1', e: '🚂', p: 0 }, { id: 't2', e: '🚃', p: 100 }, { id: 't3', e: '🚄', p: 200 }, { id: 't4', e: '🚅', p: 300 }, { id: 't5', e: '🚀', p: 800 }, { id: 't6', e: '🛸', p: 1000 },
];
const THEMES = [
  { id: 'th1', n: L('Cho‘l', 'Пустыня'), cls: 'th-desert', p: 0, e: '🏜️' }, { id: 'th2', n: L('Bahor', 'Весна'), cls: 'th-spring', p: 150, e: '🌷' },
  { id: 'th3', n: L('Tog‘lar', 'Горы'), cls: 'th-mount', p: 200, e: '🏔️' }, { id: 'th4', n: L('Tun', 'Ночь'), cls: 'th-night', p: 300, e: '🌙' }, { id: 'th5', n: L('Qish', 'Зима'), cls: 'th-winter', p: 250, e: '❄️' },
];
const RANKS = [
  [0, L('Yangi sayyoh', 'Новичок-путешественник')], [200, L('Hisobchi', 'Счетовод')], [600, L('Bilimdon', 'Знаток')], [1200, L('Zukko', 'Умник')],
  [2200, L('Matematik', 'Математик')], [3500, L('Usta hisobchi', 'Мастер счёта')], [5200, L('Olim', 'Учёный')], [7500, L('Al-Xorazmiy shogirdi', 'Ученик аль-Хорезми')],
];
const BADGES = [
  { id: 'first', e: '🎫', n: L('Birinchi chipta', 'Первый билет'), d: L('Birinchi darsni tugating', 'Пройди первый урок'), test: p => doneCount(p) >= 1 },
  { id: 'l10', e: '🧭', n: L('Sayyoh', 'Путешественник'), d: L('10 ta darsni tugating', 'Пройди 10 уроков'), test: p => doneCount(p) >= 10 },
  { id: 'l30', e: '🗺️', n: L('Kashfiyotchi', 'Исследователь'), d: L('30 ta darsni tugating', 'Пройди 30 уроков'), test: p => doneCount(p) >= 30 },
  { id: 'l60', e: '🌍', n: L('Buyuk sayyoh', 'Великий путешественник'), d: L('60 ta darsni tugating', 'Пройди 60 уроков'), test: p => doneCount(p) >= 60 },
  { id: 'c50', e: '✅', n: L('50 ta to‘g‘ri', '50 верных'), d: L('50 ta misolni to‘g‘ri yeching', 'Реши 50 примеров верно'), test: p => p.stats.correct >= 50 },
  { id: 'c200', e: '💯', n: L('200 ta to‘g‘ri', '200 верных'), d: L('200 ta misolni to‘g‘ri yeching', 'Реши 200 примеров верно'), test: p => p.stats.correct >= 200 },
  { id: 'c500', e: '🏅', n: L('500 ta to‘g‘ri', '500 верных'), d: L('500 ta misolni to‘g‘ri yeching', 'Реши 500 примеров верно'), test: p => p.stats.correct >= 500 },
  { id: 'combo10', e: '🔥', n: L('Olovli seriya', 'Огненная серия'), d: L('10 ta misolni ketma-ket xatosiz yeching', 'Реши 10 примеров подряд без ошибок'), test: p => p.stats.bestCombo >= 10 },
  { id: 'combo25', e: '☄️', n: L('Kometa', 'Комета'), d: L('25 ta misol ketma-ket xatosiz', '25 примеров подряд без ошибок'), test: p => p.stats.bestCombo >= 25 },
  { id: 'stars3', e: '🌟', n: L('Uch yulduz', 'Три звезды'), d: L('Darsni 3 yulduz bilan tugating', 'Пройди урок на 3 звезды'), test: p => Object.values(p.lessons).some(x => x.stars === 3) },
  { id: 'word5', e: '🔐', n: L('Sir ochuvchi', 'Разгадчик'), d: L('5 ta sirli so‘zni toping', 'Разгадай 5 тайных слов'), test: p => Object.keys(p.cards).length >= 5 },
  { id: 'word20', e: '🗝️', n: L('Sirlar ustasi', 'Мастер тайн'), d: L('20 ta sirli so‘zni toping', 'Разгадай 20 тайных слов'), test: p => Object.keys(p.cards).length >= 20 },
  { id: 'boss1', e: '⚔️', n: L('Botir', 'Богатырь'), d: L('Birinchi devni yenging', 'Победи первого великана'), test: p => Object.keys(p.lessons).some(k => k.includes('boss') && p.lessons[k].done) },
  { id: 'boss4', e: '🛡️', n: L('Pahlavon', 'Паҳлавон'), d: L('4 ta nazorat ishini yenging', 'Победи 4 контрольные'), test: p => Object.keys(p.lessons).filter(k => k.includes('boss') && p.lessons[k].done).length >= 4 },
  { id: 'part1', e: '🏆', n: L('I qism chempioni', 'Чемпион I части'), d: L('I qismdagi barcha bekatlarni tugating', 'Пройди все станции I части'), test: p => CHAPTERS.filter(c => c.part === 1).every(c => chapterDone(p, c)) },
  { id: 'part2', e: '🏆', n: L('II qism chempioni', 'Чемпион II части'), d: L('II qismdagi barcha bekatlarni tugating', 'Пройди все станции II части'), test: p => CHAPTERS.filter(c => c.part === 2).every(c => chapterDone(p, c)) },
  { id: 'final', e: '🎓', n: L('Al-Xorazmiy merosxo‘ri', 'Наследник аль-Хорезми'), d: L('Yakuniy sinovdan o‘ting', 'Пройди итоговое испытание'), test: p => p.lessons.final && p.lessons.final.done },
  { id: 'rich', e: '💰', n: L('Boy savdogar', 'Богатый купец'), d: L('1000 tanga to‘plang', 'Собери 1000 монет'), test: p => p.stats.coinsTotal >= 1000 },
  { id: 'shop', e: '🛍️', n: L('Xaridor', 'Покупатель'), d: L('Do‘kondan birinchi xaridni qiling', 'Сделай первую покупку'), test: p => (p.stats.bought || 0) >= 1 },
  { id: 'streak3', e: '📅', n: L('3 kun ketma-ket', '3 дня подряд'), d: L('3 kun ketma-ket o‘ynang', 'Играй 3 дня подряд'), test: p => p.streak >= 3 },
  { id: 'streak7', e: '🗓️', n: L('Bir hafta!', 'Целая неделя!'), d: L('7 kun ketma-ket o‘ynang', 'Играй 7 дней подряд'), test: p => p.streak >= 7 },
  { id: 'fix', e: '🩹', n: L('Xatolar ustida ishlash', 'Работа над ошибками'), d: L('Xatolar ustida ishlash mashqini bajaring', 'Пройди работу над ошибками'), test: p => p.stats.fixDone >= 1 },
  { id: 'sprint20', e: '⚡', n: L('Chaqmoq', 'Молния'), d: L('Tezkor hisobda 20 ochko', '20 очков в «Быстром счёте»'), test: p => (p.best.sprint || 0) >= 20 },
  { id: 'arcade', e: '🎮', n: L('O‘yinchi', 'Игрок'), d: L('Barcha 5 o‘yinni o‘ynab ko‘ring', 'Сыграй во все 5 игр'), test: p => Object.keys(p.best).length >= 5 },
];

/* ================= profile helpers ================= */
function newProfile(name, avatar, teacher) {
  return {
    id: 'p' + Date.now(), name, avatar, hat: 'h0', train: 't1', theme: 'th1', teacher: !!teacher,
    owned: ['a1', 'a2', 'a3', 'a4', 'h0', 't1', 'th1', avatar], coins: 50, xp: 0,
    lessons: {}, cards: {}, postcards: {}, badges: {}, best: {},
    stats: { answered: 0, correct: 0, bestCombo: 0, coinsTotal: 50, time: 0, fixDone: 0, skills: {} },
    mistakes: [], streak: 0, lastDay: null, giftDay: null, created: Date.now(), lastPart: 1,
  };
}
const P = () => Store.data.profiles.find(p => p.id === Store.data.current);
const save = () => Store.save();
const doneCount = p => Object.keys(p.lessons).filter(k => p.lessons[k].done && !k.includes('boss') && k !== 'final').length;
function rankOf(xp) { let r = RANKS[0], i = 0; RANKS.forEach((x, k) => { if (xp >= x[0]) { r = x; i = k; } }); const next = RANKS[i + 1]; return { i, name: r[1], from: r[0], to: next ? next[0] : r[0] }; }
function avatarHTML(p, big) {
  const a = AVATARS.find(x => x.id === p.avatar) || AVATARS[0]; const hat = HATS.find(x => x.id === p.hat);
  const r = rankOf(p.xp); const pct = r.to > r.from ? Math.round(100 * (p.xp - r.from) / (r.to - r.from)) : 100;
  return `<span class="ava${big ? ' big' : ''}${a.kid || PICS.AV[a.e] ? ' haskid' : ''}" style="--xp:${pct}"><span class="em">${a.kid ? kidSVG(a.id) : ico(a.e)}</span>${hat && hat.e ? `<span class="hat">${ico(hat.e)}</span>` : ''}</span>`;
}

/* ordered list of all levels for unlocking */
let LEVELS = [];
function buildLevels() {
  LEVELS = [];
  CHAPTERS.forEach(c => {
    c.lessons.forEach(l => { l.key = `p${c.part}l${l.n}`; l.chapter = c; LEVELS.push(l); });
    c.boss.key = c.id + '_boss'; c.boss.chapter = c; c.boss.isBoss = true; LEVELS.push(c.boss);
  });
  FINAL.key = 'final'; FINAL.isBoss = true; FINAL.isFinal = true; LEVELS.push(FINAL);
}
function isUnlocked(p, lvl) {
  if (p.teacher) return true;
  const i = LEVELS.indexOf(lvl); if (i <= 0) return true;
  if (lvl.chapter && lvl === lvl.chapter.lessons[0] && CHAPTERS.find(c => c.part === lvl.chapter.part) === lvl.chapter) return true; /* har bir qism (chorak) o‘z yo‘lidan boshlanadi */
  const prev = LEVELS[i - 1];
  return !!(p.lessons[prev.key] && p.lessons[prev.key].done) || !!(p.lessons[lvl.key] && p.lessons[lvl.key].done);
}
function chapterDone(p, c) { return c.lessons.every(l => p.lessons[l.key] && p.lessons[l.key].done) && p.lessons[c.boss.key] && p.lessons[c.boss.key].done; }
function chapterStars(p, c) { return c.lessons.reduce((s, l) => s + ((p.lessons[l.key] || {}).stars || 0), 0); }

/* ================= screen manager ================= */
const app = () => $('#app');
function screen(cls, ...kids) {
  Play.active = false;
  Voice.stop();
  document.body.className = '';
  document.body.style.removeProperty('--sc');
  if (!cls.startsWith('map3d') && (typeof World3D !== 'undefined') && World3D.ok) World3D.stop();
  $$('.sheet, .sheetbg').forEach(x => x.remove());
  const s = h('div.screen.' + cls, ...kids);
  app().innerHTML = ''; app().append(s); app().scrollTop = 0; window.scrollTo(0, 0);
  mountStage(s);
  return s;
}
function mountStage(root) {
  const ms = $('.mstage', root); if (!ms) return;
  let ok = false;
  try { ok = window.THREE && Stage3D.mount(ms, ms.dataset.mode || 'solo', ms.dataset.monster); } catch (e) { console.warn(e); }
  if (!ok) ms.append(h('div.fallback', h('img.mimg', { src: spriteOf('idle'), alt: '' })));
}
const spriteOf = m => mascotURL(m);
function applyCalm() { document.documentElement.classList.toggle('calm', !!Store.data.settings.calm); }
/* Bo‘tajon gapiradi: pufakcha + mimika rasmi + ovoz */
function speak(text, mood, opts = {}) {
  const dur = opts.silent ? 0 : Voice.say(opts.voice || text, opts.extra);
  $$('.mascot').forEach(m => { if (m.closest('.sheet') && !opts.sheet) return; const b = $('.bubble', m); if (b) { b.textContent = text; b.classList.remove('b-in'); void b.offsetWidth; b.classList.add('b-in'); } Mascot.set($('img.mimg', m), mood || 'idle', Mascot.talkFor(text, dur)); });
  if (window.THREE) { Stage3D.setMood(mood || 'idle'); }
  if (window.THREE && dur) Stage3D.talk(dur);
}
function modal(content, opts = {}) {
  const bg = h('div.modalbg', { onclick: e => { if (e.target === bg && !opts.sticky) close(); } });
  const box = h('div.modal' + (opts.cls ? '.' + opts.cls : ''), content);
  bg.append(box); document.body.append(bg);
  function close() { bg.classList.add('out'); setTimeout(() => bg.remove(), 250); if (opts.onClose) opts.onClose(); }
  box.close = close; return box;
}
const icBtn = (name, onclick, title, cls = '') => h('button.btn.round' + cls, { onclick: () => { Snd.click(); onclick(); }, title, 'aria-label': title, html: icon(name) });
const coinChip = p => h('div.chip', h('span.coin'), h('b#coinCount', fmt(p.coins)));
function topbar(p, title, backFn) {
  const r = rankOf(p.xp);
  return h('div.topbar',
    icBtn('back', backFn || (() => Screens.map()), T('back')),
    h('div.tb-player', { html: avatarHTML(p) + `<div><b>${esc(p.name)}</b><small>${tr(r.name)}</small></div>`, onclick: () => Screens.profileCard() }),
    title ? h('div.tb-title', title) : h('div.tb-title'),
    coinChip(p),
    icBtn('gear', () => Screens.settings(), T('settings')),
  );
}
function setLang(l) { I18N.lang = l; Store.data.settings.lang = l; document.documentElement.lang = l; save(); }
function bottomNav() { return null; }
function mascot(text, mood = '', opts = {}) {
  if (opts.live) return h('div.mascot' + (mood ? '.' + mood : ''), h('div.mstage', { 'data-mode': opts.mode || 'solo', 'data-monster': opts.monster || '' }), h('div.bubble', text));
  const md = mood === 'sad' ? 'think' : mood || 'idle';
  return h('div.mascot' + (opts.sm ? '.sm' : ''), h('img.mimg.m-' + md, { src: spriteOf(md), alt: T('mascotName'), 'data-mood': md }), h('div.bubble', text));
}
/* keyingi o‘ynaladigan dars (xaritadagi bitta katta tugma uchun) */
function nextLevel(p) {
  for (const l of LEVELS) { if (!isUnlocked(p, l)) continue; const st = p.lessons[l.key]; if (!st || !st.done) return l; }
  return null;
}
function playLevel(l) { if (!l) return; if (l.isBoss) bossIntro(l); else startLesson(l); }

/* ================= screens ================= */
const Screens = {
  current: null,
  refresh() { (this.current || this.map).call(this); },

  /* ---- profiles ---- */
  profiles() {
    this.current = this.profiles;
    const d = Store.data;
    screen('profiles',
      h('div.hero', h('div.logo', h('img.mimg.m-happy', { src: spriteOf('happy'), alt: '', 'data-mood': 'happy' })), h('h1.wordmark', { html: tr(L('Matematika <span>sayohati</span>', 'Математическое <span>путешествие</span>')) }), h('p.sub', T('appSub')),
        h('div.langsw', ['uz', 'ru'].map(l => h('button.btn' + (I18N.lang === l ? '.on' : ''), { onclick: () => { setLang(l); Voice.loadPack(l); this.profiles(); } }, l === 'uz' ? 'O‘zbekcha' : 'Русский')))),
      h('h2.center', T('who')),
      h('div.plist',
        d.profiles.map(p => h('button.pcard', { onclick: () => { Snd.init(); Snd.click(); d.current = p.id; save(); onLogin(); } }, h('div', { html: avatarHTML(p, true) }), h('b', p.name), h('small', T('doneLessons', doneCount(p), LEVELS.filter(x => !x.isBoss).length)))),
        h('button.pcard.add', { onclick: () => { Snd.init(); this.newPlayer(); } }, h('div.plus', '+'), h('b', T('newPlayer')))),
      h('p.note', T('playersHint')), h('p.note.small', T('install')));
    Anim.stagger($('.plist'), '.pcard', 70, 150);
  },
  newPlayer() {
    let ava = 'a1', name = '', teacher = false;
    const inp = h('input.nameinp', { maxlength: 16, placeholder: T('yourName'), oninput: e => name = e.target.value });
    const grid = h('div.avagrid', AVATARS.filter(a => a.p === 0).concat(AVATARS.filter(a => a.id === 'a5')).map(a => h('button.avabtn' + (a.id === ava ? '.on' : ''), { onclick: e => { ava = a.id; $$('.avabtn', grid).forEach(b => b.classList.remove('on')); e.currentTarget.classList.add('on'); Snd.click(); }, html: a.kid ? kidSVG(a.id) : a.e })));
    const m = modal(h('div.newp', h('h2', T('newPlayer')), inp, h('h3', T('pickAvatar')), grid,
      h('label.chk', h('input', { type: 'checkbox', onchange: e => teacher = e.target.checked }), ' ', T('teacherMode')),
      h('button.btn.big.go', {
        onclick: () => {
          if (!name.trim()) { FX.shake(inp); inp.focus(); return; }
          const p = newProfile(name.trim(), ava, teacher); Store.data.profiles.push(p); Store.data.current = p.id; save(); m.close(); onLogin(true);
        }
      }, T('start'))));
    setTimeout(() => inp.focus(), 50);
  },
  profileCard() {
    const p = P(); const r = rankOf(p.xp);
    const pct = r.to > r.from ? Math.round(100 * (p.xp - r.from) / (r.to - r.from)) : 100;
    const m = modal(h('div.pcardm', h('div', { html: avatarHTML(p, true) }), h('h2', p.name), h('div.rank', T('rank') + ': ' + tr(r.name)),
      h('div.xpbar', h('div', { style: { width: pct + '%' } })), h('small', `XP ${p.xp}` + (r.to > r.from ? ` / ${r.to}` : '')),
      h('div.btnrow', h('button.btn', { onclick: () => { m.close(); Store.data.current = null; save(); this.profiles(); } }, '👥 ' + T('switchPlayer')), h('button.btn', { onclick: () => { m.close(); this.shop(); } }, '🛍️ ' + T('shop')))));
  },

  /* ---- map (3D): bitta katta "Davom etish" tugmasi, 3 ta o‘yin tugmasi, ⚙ ---- */
  map(part, openCh) {
    this.current = () => this.map(part);
    const p = P(); part = part || p.lastPart || 1; p.lastPart = part; touchStreak(p); save();
    const chs = CHAPTERS.filter(c => c.part === part);
    const prog = c => { const d = c.lessons.filter(l => p.lessons[l.key] && p.lessons[l.key].done).length; return { d, t: c.lessons.length, s: chapterStars(p, c) }; };
    let cur = chs.find(c => isUnlocked(p, c.lessons[0]) && !chapterDone(p, c));
    const finalOpen = part === 2 && isUnlocked(p, FINAL);
    const curId = cur ? cur.id : (finalOpen ? 'final' : chs[chs.length - 1].id);
    const states = {};
    CHAPTERS.forEach(c => {
      const pr = prog(c), un = isUnlocked(p, c.lessons[0]);
      states[c.id] = c.part !== part ? { state: 'other', title: tr(c.city), sub: '' }
        : { state: !un ? 'locked' : c.id === curId ? 'current' : chapterDone(p, c) ? 'done' : 'open', title: tr(c.city), sub: `${pr.d}/${pr.t} · ★ ${pr.s}` };
    });
    states.final = part === 2 ? { state: finalOpen ? (curId === 'final' ? 'current' : 'open') : 'locked', title: tr(L('Yakuniy sinov', 'Итоговое испытание')), sub: '' } : { state: 'other', title: '', sub: '' };
    const pickSt = id => { if (id === 'final') { if (!finalOpen) { toast('🔒 ' + T('locked')); return; } bossIntro(FINAL); return; } const c = CHAPTERS.find(x => x.id === id); if (!c) return; if (c.part !== part) { this.map(c.part, c); return; } this.station(c); };
    /* keyingi dars: shu qismdagi birinchi tugallanmagan */
    const partLevels = LEVELS.filter(l => (l.chapter ? l.chapter.part === part : part === 2));
    const nxt = partLevels.find(l => isUnlocked(p, l) && !(p.lessons[l.key] && p.lessons[l.key].done));
    const ctaSub = nxt ? (nxt.isBoss ? (nxt.isFinal ? T('finalTest') : `${tr(nxt.chapter.city)} · ${tr(nxt.title)}`) : `${tr(nxt.chapter.city)} · ${T('lesson', nxt.n)}`) : T('allDone');
    const ww = h('div.worldwrap');
    const phrase = pickPhraseMap(p);
    const r = rankOf(p.xp);
    const t = today(); const giftReady = p.giftDay !== t;
    screen('map3d', ww,
      h('div.maptop',
        h('div.plate.mplate', { onclick: () => Screens.profileCard(), html: avatarHTML(p) + `<div><b>${esc(p.name)}</b><small>${tr(r.name)}</small></div>` }),
        h('div.grow'),
        h('div.partseg', [1, 2].map(n => h('button' + (n === part ? '.on' : ''), { onclick: () => { Snd.click(); this.map(n); } }, n === 1 ? tr(L('I chorak', 'I четверть')) : tr(L('II chorak', 'II четверть'))))),
        h('div.grow'),
        h('div.hudr', p.streak > 1 ? h('div.chip.streak', '🔥 ', h('b', String(p.streak))) : null, coinChip(p), icBtn('gear', () => Screens.settings(), T('settings')))),
      h('button.questbtn#questBtn', { onclick: () => { Snd.click(); showQuests(); } }, h('span.qi', { html: ico('🎯', 26) }), h('span.qt', T('quests')), h('b', questsDone(p) + '/3'), h('span.qtrack', h('span.qfill', { style: { width: (questsDone(p) / 3 * 100) + '%' } }))),
      giftReady ? h('div.chestbtn', h('button.btn.ready', { onclick: () => dailyGift(true), title: T('dailyGift'), 'aria-label': T('dailyGift') }, '🎁')) : null,
      h('div.mapmascot', mascot(phrase.text, 'happy')),
      h('div.mapbottom',
        h('div.gbtns',
          h('div.gbtn', h('button.btn.round', { onclick: () => { Snd.click(); this.collection(); }, 'aria-label': T('collection'), html: ico('🏆', 34) }), h('span.t', T('collection'))),
          h('div.gbtn', h('button.btn.round', { onclick: () => { Snd.click(); this.arcade(); }, 'aria-label': T('gamesBtn'), html: ico('🎮', 34) }), h('span.t', T('gamesBtn'))),
          h('div.gbtn', h('button.btn.round', { onclick: () => { Snd.click(); this.shop(); }, 'aria-label': T('shop'), html: ico('🛍️', 34) }), h('span.t', T('shop')))),
        h('button.btn.cta', { onclick: () => { Snd.click(); if (nxt) { if (nxt.isBoss && !nxt.isFinal) { this.station(nxt.chapter); setTimeout(() => bossIntro(nxt), 250); } else playLevel(nxt); } else if (cur) this.station(cur); }, html: `<span class="play">${icon('play')}</span><span><b>${T('continueBtn')}</b><small>${esc(ctaSub)}</small></span>` })));
    if (window.THREE) {
      try { World3D.mount(ww, { part, states, current: curId, trainColor: null, onPick: pickSt }); }
      catch (e) { console.warn(e); }
    }
    Anim.stagger($('.mapbottom'), '.gbtn, .cta', 90, 250); Anim.stagger($('.maptop'), '.plate, .partseg, .hudr', 70, 100);
    Music.play('map');
    p.seenSt = p.seenSt || [];
    const fresh = cur && !p.seenSt.includes(cur.id) && p.seenSt.length > 0;
    const prevId = p.seenSt[p.seenSt.length - 1];
    if (cur && !p.seenSt.includes(cur.id)) { p.seenSt.push(cur.id); save(); }
    if (openCh) setTimeout(() => this.station(openCh), 350);
    else if (fresh) setTimeout(() => travelTo(prevId, cur), 700);
    else setTimeout(() => speak(phrase.text, 'happy', { voice: phrase.voice }), 700);
  },

  /* ---- station: darslar yo‘li (node path) ---- */
  station(c) {
    if (!$('.screen.map3d') || (P().lastPart || 1) !== c.part) { this.map(c.part, c); return; }
    this.current = () => this.station(c);
    const p = P();
    if (!isUnlocked(p, c.lessons[0])) { toast('🔒 ' + T('lockedStation')); return; }
    $$('.sheet, .sheetbg').forEach(x => x.remove());
    if (window.THREE) World3D.focus(c.id);
    const path = h('div.path');
    const nx = c.lessons.find(l => isUnlocked(p, l) && !(p.lessons[l.key] && p.lessons[l.key].done));
    c.lessons.forEach(l => {
      const st = p.lessons[l.key] || {}; const un = isUnlocked(p, l);
      const cls = !un ? '.locked' : l === nx ? '.cur' : st.done ? '.done' : '';
      path.append(h('button.node' + cls, { onclick: () => { Snd.click(); if (!un) { toast('🔒 ' + T('locked')); return; } startLesson(l); }, 'aria-label': T('lesson', l.n) + ': ' + tr(l.title) },
        h('div.disc', String(l.n), un ? null : null, !un ? h('span.lockm', { html: icon('lock') }) : null),
        l.cipher ? h('div.lbadge', { title: T('secretWord') }, p.cards[l.key] ? '🔓' : '🔐') : null,
        h('div.ltitle', tr(l.title)),
        h('div.stars', [1, 2, 3].map(i => h('span.star' + (st.stars >= i ? '.on' : ''))))));
    });
    const bst = p.lessons[c.boss.key] || {}; const bun = isUnlocked(p, c.boss);
    path.append(h('button.node.boss' + (bun ? '' : '.locked') + (bst.done ? '.done' : ''), { onclick: () => { Snd.click(); if (!bun) { toast('🔒 ' + T('locked')); return; } bossIntro(c.boss); } },
      h('div.disc.mon', { html: ico(c.boss.monster) }, !bun ? h('span.lockm', { html: icon('lock') }) : null), h('div.ltitle', tr(c.boss.title)), h('small', tr(c.boss.name))));
    const complete = chapterDone(p, c);
    const chest = h('button.chest' + (complete ? (p.postcards[c.id] ? '.opened' : '.ready') : '.closed'), {
      onclick: () => {
        if (!complete) { toast(T('chapterDone') + ' → 🎁'); return; }
        if (!p.postcards[c.id]) { p.postcards[c.id] = Date.now(); addCoins(150); save(); Snd.win(); Music.jingle('win'); FX.confetti(); showPostcard(c, true); this.station(c); }
        else showPostcard(c);
      }
    }, complete ? (p.postcards[c.id] ? '📬' : '🎁') : '🎁');
    const close = () => { sh.remove(); bg.remove(); if ((typeof World3D !== 'undefined')) World3D.pause(false); this.current = () => this.map(c.part); };
    const bg = h('div.sheetbg', { onclick: close });
    const sh = h('div.sheet', h('div.grip'),
      h('div.sthead', { style: { '--sc': c.color } }, h('div.sthemoji.scn', { html: cityScene(c.id) }), h('div', h('h2', tr(c.city)), h('p', tr(c.title)), h('small', tr(c.range))), icBtn('close', close, T('back'), '.xbtn')),
      mascot(tr(c.intro), 'happy', { sm: true }), h('h3.lhead', T('chooseLesson')), path,
      h('div.chestrow', chest, h('div', tr(L('Bekatni to‘liq tugating va otkritka oling!', 'Пройди всю станцию и получи открытку!')))));
    document.body.append(bg, sh); Anim.stagger(path, '.node', 70, 220);
    setTimeout(() => { if ((typeof World3D !== 'undefined') && sh.isConnected) World3D.pause(true); }, 900);
    speak(tr(c.intro), 'happy', { sheet: true });
  },

  finalIntro() { bossIntro(FINAL); },

  /* ---- results: yulduzlar ketma-ket, bitta asosiy tugma ---- */
  results(r) {
    const p = P();
    const helped = r.boss && !r.win;
    const title = r.boss ? (r.win ? T('bossWin') : T('bossHelped')) : T('levelDone');
    const msg = r.boss ? (r.win ? T('bossWin') : T('bossHelped')) : tr(pick(PHRASES['res' + Math.min(3, Math.max(1, r.stars || 1))]));
    const nextBtn = r.next ? h('button.btn.big.go', { onclick: () => { Snd.click(); r.next(); } }, T('next'), ic('next')) : h('button.btn.big.go', { onclick: () => { Snd.click(); helped ? r.again() : r.back(); } }, helped ? T('again') : T('toMap'), ic(helped ? 'retry' : 'map'));
    screen('results',
      h('div.resbox',
        h('h1', title),
        r.boss ? h('div.bigemoji', { html: ico(r.win ? '🏆' : '🤝', 110) }) : h('div.bigstars', [1, 2, 3].map(i => h('span.bs' + (r.stars >= i ? '.on' : ''), { style: { animationDelay: (i * .35) + 's' } }))),
        mascot(msg, 'happy'),
        h('div.resstats',
          h('div', h('b', h('span.coin'), h('span#rcoins', '+0')), h('small', T('coins'))),
          h('div', h('b', r.firstTry + '/' + r.total), h('small', T('firstTry'))),
          h('div', h('b', '+' + r.xp), h('small', 'XP'))),
        r.rewards.length ? h('div.rewards', r.rewards) : null,
        h('div.resbtns',
          icBtn('retry', () => r.again(), T('again')),
          nextBtn,
          icBtn('map', () => r.back(), T('toMap')))));
    Music.stop();
    Music.jingle('win');
    Anim.stagger($('.resstats'), 'div', 90, 900); Anim.countUp($('#rcoins'), r.coins, 1000, '+');
    $$('.bs.on').forEach((st, i) => setTimeout(() => { Anim.burst(st, 10, { dist: 60 }); Snd.coin(); }, 350 * (i + 1) + 300));
    const big = r.win || r.stars === 3; setTimeout(() => FX.confetti(big ? 120 : 60), r.boss ? 300 : 1250);
    if (r.boss && r.win && window.THREE) { /* tong otdi */ }
    setTimeout(() => speak(msg, 'happy'), 600);
  },

  /* ---- shop ---- */
  shop(tab = 'avatars') {
    this.current = () => this.shop(tab);
    const p = P();
    const cats = { avatars: [AVATARS, 'avatar'], hats: [HATS, 'hat'], trains: [TRAINS, 'train'], themes: [THEMES, 'theme'] };
    const [items, field] = cats[tab];
    const grid = h('div.shopgrid');
    items.forEach(it => {
      const own = p.owned.includes(it.id), on = p[field] === it.id;
      grid.append(h('div.sitem' + (on ? '.on' : ''),
        it.kid || PICS.AV[it.e] ? h('div.sie', { html: it.kid ? kidSVG(it.id) : ico(it.e) }) : h('div.sie' + (PICS.AV[it.e] ? '.av' : ''), { html: ico(it.e, 56) || '∅' }), it.n ? h('div.sin', tr(it.n)) : null,
        own ? h('button.btn' + (on ? '.on' : ''), { onclick: () => { p[field] = it.id; save(); Snd.click(); this.shop(tab); } }, on ? '✔ ' + T('wearing') : T('wear'))
          : h('button.btn.buy.sm', {
            onclick: e => {
              if (p.coins < it.p) { toast('🪙 ' + T('notEnough')); FX.shake(e.currentTarget); return; }
              p.coins -= it.p; p.owned.push(it.id); p.stats.bought = (p.stats.bought || 0) + 1; p[field] = it.id; save(); Snd.coin(); checkBadges(); this.shop(tab);
            }
          }, h('span.coin'), String(it.p))));
    });
    screen('shop', topbar(p, T('shop')),
      h('div.shophero', { html: avatarHTML(p, true) }),
      h('div.tabs', Object.keys(cats).map(k => h('button.tab' + (k === tab ? '.on' : ''), { onclick: () => this.shop(k) }, T(k)))),
      grid, h('div.spacer'), bottomNav('shop'));
  },

  /* ---- Kolleksiya: otkritkalar · sirli so‘zlar · nishonlar ---- */
  collection(tab = 'post') {
    this.current = () => this.collection(tab);
    const p = P(); checkBadges(true);
    const facts = LEVELS.filter(l => l.cipher);
    const tabs = { post: T('postcards2') + ` ${Object.keys(p.postcards).length}/${CHAPTERS.length}`, facts: T('facts') + ` ${Object.keys(p.cards).length}/${facts.length}`, badges: T('badges') + ` ${Object.keys(p.badges).length}/${BADGES.length}` };
    let body;
    if (tab === 'post') body = h('div.cardgrid', CHAPTERS.map(c => p.postcards[c.id]
      ? h('button.pcardmini', { style: { '--sc': c.color }, onclick: () => showPostcard(c) }, h('div.pe.scn', { html: cityScene(c.id) }), h('b', tr(c.city)))
      : h('div.pcardmini.locked', { style: { '--sc': c.color } }, h('div.pe.scn.lk', { html: cityScene(c.id) }), h('b', tr(c.city)))));
    else if (tab === 'facts') body = h('div.cardgrid', facts.map(l => p.cards[l.key]
      ? h('button.factmini', { onclick: () => showFact(l) }, h('b', l.cipher.letters.join('')), h('small', T('lesson', l.n) + (l.chapter.part === 2 ? ' · II' : '')))
      : h('div.factmini.locked', h('b', '🔐'), h('small', T('lesson', l.n) + (l.chapter.part === 2 ? ' · II' : '')))));
    else body = h('div.badgegrid', BADGES.map(b => h('div.badge' + (p.badges[b.id] ? '.on' : ''), h('div.be', { html: ico(b.e, 58) }), h('b', tr(b.n)), h('small', tr(b.d)))));
    screen('collectionS', topbar(p, T('collection')),
      h('div.tabs', Object.keys(tabs).map(k => h('button.tab' + (k === tab ? '.on' : ''), { onclick: () => { Snd.click(); this.collection(k); } }, tabs[k]))),
      body, h('div.spacer'));
  },
  album() { this.collection('post'); },
  badges() { this.collection('badges'); },

  /* ---- parents ---- */
  parentsGate() {
    const x = rnd(6, 9), y = rnd(6, 9), ans = x * y;
    const opts = shuffle([ans, ans + x, ans - y]);
    const m = modal(h('div.gate', h('h2', T('parents')), h('p', T('gateQ')), h('div.q', `${x} × ${y} = ?`),
      h('div.opts', opts.map(o => h('button.btn.big', { onclick: () => { if (o === ans) { m.close(); this.parents(); } else { Snd.bad(); m.close(); } } }, String(o))))));
  },
  parents() {
    this.current = this.parents;
    const p = P();
    const acc = p.stats.answered ? Math.round(100 * p.stats.correct / p.stats.answered) : 0;
    const sk = Object.entries(p.stats.skills).map(([k, v]) => ({ k, r: v[0], t: v[1], pct: Math.round(100 * v[0] / Math.max(1, v[1])) })).sort((a, b) => a.pct - b.pct);
    const weak = sk.filter(x => x.t >= 3 && x.pct < 75).slice(0, 4);
    const lessonRows = LEVELS.map(l => { const st = p.lessons[l.key]; return h('tr', h('td', l.isBoss ? (l.isFinal ? '🎓' : '⚔️') : (l.chapter.part === 1 ? 'I' : 'II') + ' · ' + l.n), h('td', tr(l.title)), h('td', st && st.done ? '★'.repeat(st.stars || 0) || '✔' : '—'), h('td', st ? String(st.plays || 0) : '0'), h('td', h('button.btn.sm', { onclick: () => l.isBoss ? bossIntro(l) : startLesson(l) }, '▶'))); });
    screen('parents', topbar(p, T('parents')),
      h('div.pgrid',
        h('div.pbox', h('b', String(doneCount(p))), h('small', T('lessonsDone'))),
        h('div.pbox', h('b', String(p.stats.answered)), h('small', T('solved'))),
        h('div.pbox', h('b', acc + '%'), h('small', T('accuracy'))),
        h('div.pbox', h('b', Math.round(p.stats.time / 60) + ' ' + T('minutesShort')), h('small', T('timePlayed')))),
      weak.length ? h('div.weak', h('b', '⚠️ ' + T('weakTopics')), ' ', weak.map(w => tr(SKILLS[w.k] || w.k)).join(', ')) : null,
      h('h3', T('bySkill')),
      h('div.skilllist', sk.length ? sk.map(x => h('div.skrow', h('span', tr(SKILLS[x.k] || x.k)), h('div.bar', h('div', { style: { width: x.pct + '%', background: x.pct >= 80 ? '#06d6a0' : x.pct >= 60 ? '#ffbe0b' : '#ef476f' } })), h('small', `${x.pct}% (${x.r}/${x.t})`))) : h('p', '—')),
      h('div.btnrow',
        h('button.btn.big.go', { onclick: () => startMistakes() }, '🩹 ' + T('mistakesWork') + ` (${p.mistakes.length})`),
        h('button.btn.big', { onclick: () => { p.teacher = !p.teacher; save(); this.parents(); } }, (p.teacher ? '🔓 ' : '🔒 ') + T('unlockAll') + (p.teacher ? ' ✔' : '')),
        h('button.btn.big', { onclick: () => { setLang(I18N.lang === 'uz' ? 'ru' : 'uz'); this.parents(); } }, '🌐 ' + T('language') + ': ' + (I18N.lang === 'uz' ? 'O‘zbekcha' : 'Русский'))),
      h('h3', T('lessonList')),
      h('table.ltable', h('tr', h('th', '№'), h('th', tr(L('Dars', 'Урок'))), h('th', '⭐'), h('th', '🔁'), h('th', '')), lessonRows),
      h('div.btnrow',
        h('button.btn', { onclick: () => { Store.data.current = null; save(); this.profiles(); } }, '👥 ' + T('switchPlayer')),
        h('button.btn.danger', { onclick: () => { if (confirm(T('confirmDelete'))) { p.lessons = {}; p.cards = {}; p.postcards = {}; p.badges = {}; p.mistakes = []; p.xp = 0; p.stats = newProfile('', 'a1').stats; save(); this.parents(); } } }, '♻️ ' + T('resetProgress')),
        h('button.btn.danger', { onclick: () => { if (confirm(T('confirmDelete'))) { Store.data.profiles = Store.data.profiles.filter(x => x.id !== p.id); Store.data.current = null; save(); this.profiles(); } } }, '🗑️ ' + T('deletePlayer'))),
      h('div.spacer'), bottomNav('parents'));
  },

  arcade() { this.current = this.arcade; Arcade.menu(); Music.play('play'); },
  settings() {
    const st = Store.data.settings;
    const row = (label, val, fn) => { const sw = h('button.switch' + (val ? '.on' : '')); sw.onclick = () => { const v = !sw.classList.contains('on'); sw.classList.toggle('on', v); fn(v); save(); Snd.click(); }; return h('div.setrow', h('span', label), sw); };
    const voiceOk = Voice.can();
    modal(h('div', h('h2', '⚙️ ' + T('settings')),
      row('🔊 ' + T('sound'), st.sound !== false, v => { st.sound = v; Snd.on = v; }),
      row('🎵 ' + tr(L('Musiqa', 'Музыка')), st.bgm !== false, v => { st.bgm = v; Music.setOn(v); }),
      row('🗣️ ' + tr(L('Ovozli o‘qib berish', 'Озвучка заданий')), st.voice !== false, v => { st.voice = v; Voice.on = v; if (v) speak(tr(pick(PHRASES.start)), 'happy'); }),
      row('🌿 ' + T('calmMode'), !!st.calm, v => { st.calm = v; applyCalm(); }),
      h('div.setrow', h('span', '🌐 ' + T('language')), h('div', ['uz', 'ru'].map(l => h('button.btn.sm' + (I18N.lang === l ? '.on' : ''), { onclick: e => { setLang(l); Voice.loadPack(l); e.target.closest('.modalbg').remove(); Screens.refresh(); } }, l === 'uz' ? 'O‘zbekcha' : 'Русский')))),
      h('div.voicehint', voiceOk ? '✅ ' + tr(L('Ovoz ishlayapti.', 'Озвучка работает.')) : '💡 ' + tr(L('Bu brauzerda o‘zbekcha ovoz topilmadi. Microsoft Edge brauzerida tabiiy o‘zbekcha ovoz (Madina, Sardor) bor. Ruscha ovoz deyarli hamma qurilmada ishlaydi.', 'В этом браузере нет узбекского голоса. В Microsoft Edge есть естественные узбекские голоса (Мадина, Сардор). Русский голос работает почти везде.'))),
      h('div.btnrow', h('button.btn', { onclick: e => { e.target.closest('.modalbg').remove(); Screens.parentsGate(); }, html: icon('parents') + ' ' + T('parents') }), h('button.btn', { onclick: e => { e.target.closest('.modalbg').remove(); Store.data.current = null; save(); Screens.profiles(); } }, '👥 ' + T('switchPlayer')))));
  },
};

function pickPhraseMap(p) {
  const done = Object.keys(p.lessons).filter(k => p.lessons[k].done).length;
  if (done === 0) return { text: T('welcome', p.name), voice: tr(VOICE_WELCOME) };
  const ph = pick(VOICE_MISC.slice(5, 10));
  return { text: tr(ph), voice: tr(ph) };
}

/* ================= rewards ================= */
function addCoins(n) {
  const p = P(); p.coins += n; p.stats.coinsTotal += n;
  const c = $('#coinCount'); if (c) { c.textContent = fmt(p.coins); FX.pop(c.parentNode); }
}
function addXP(n) {
  const p = P(); const before = rankOf(p.xp).i; p.xp += n; const after = rankOf(p.xp);
  if (after.i > before) setTimeout(() => { Snd.win(); FX.confetti(150); modal(h('div.center', h('div.bigemoji', { html: ico('🎖️', 110) }), h('h2', T('rank') + ': ' + tr(after.name)), mascot(tr(VOICE_MISC[1]), 'happy', { flat: true }))); Voice.say(tr(VOICE_MISC[1])); }, 900);
}
function checkBadges(silent) {
  const p = P(); const got = [];
  BADGES.forEach(b => { if (!p.badges[b.id] && b.test(p)) { p.badges[b.id] = Date.now(); got.push(b); } });
  save();
  if (!silent) got.forEach((b, k) => setTimeout(() => { Snd.coin(); toast(`<span class="tb">${ico(b.e, 34)}</span> <b>${T('newBadge')}</b><br>${tr(b.n)}`, 3500); }, 600 + k * 900));
  return got;
}
function touchStreak(p) {
  const t = today();
  if (p.lastDay !== t) {
    const y = new Date(); y.setDate(y.getDate() - 1); const yd = y.getFullYear() + '-' + (y.getMonth() + 1) + '-' + y.getDate();
    p.streak = p.lastDay === yd ? p.streak + 1 : 1; p.lastDay = t; save();
  }
}
/* poyezd sayohati: oldingi bekatdan yangisiga, keyin bayram */
function travelTo(prevId, c) {
  const prev = CHAPTERS.find(x => x.id === prevId);
  if (!(window.THREE && typeof World3D !== 'undefined' && World3D.ok && prev && prev.part === c.part)) { newStationCelebrate(c); return; }
  const banner = h('div.travelban', h('img.mimg.m-happy', { src: spriteOf('happy'), alt: '', 'data-mood': 'happy' }), h('div', h('small', '🚆 ' + tr(prev.city) + ' → ' + tr(c.city)), h('b', T('travelTo').replace('{0}', tr(c.city)))));
  $('.screen.map3d').append(banner); Mascot.set($('img', banner), 'happy', 2.5);
  Snd.whistle ? Snd.whistle() : Snd.coin();
  Voice.say(T('travelTo').replace('{0}', tr(c.city)));
  $$('.mapmascot, .mapbottom, .questbtn, .chestbtn').forEach(x => x.classList.add('hidetrip'));
  World3D.travel(prev.id, c.id, () => { banner.classList.add('out'); setTimeout(() => banner.remove(), 400); $$('.hidetrip').forEach(x => x.classList.remove('hidetrip')); newStationCelebrate(c); });
}

/* yangi bekat ochilganda bayram */
function newStationCelebrate(c) {
  Snd.win(); Music.jingle('win'); FX.confetti(140);
  const m = modal(h('div.newst', { style: { '--sc': c.color } },
    h('div.nsrays'), h('div.nsbadge.scn', { html: cityScene(c.id) }), h('small.nstag', T('newStation')), h('h2', tr(c.city)), h('p', tr(c.title)),
    mascot(tr(c.intro), 'happy', { sm: true }),
    h('button.btn.big.go', { onclick: () => { m.close(); Screens.station(c); } }, T('goThere'), ic('next'))));
  Voice.say(T('newStation') + ' ' + tr(c.city));
}

/* ================= kunlik vazifalar ================= */
const QUESTS = {
  correct: { e: '✅', g: 15, n: L('{0} ta misolni to‘g‘ri yeching', 'Реши верно {0} примеров') },
  lessons: { e: '📘', g: 2, n: L('{0} ta darsni tugating', 'Пройди {0} урока') },
  stars3: { e: '⭐', g: 1, n: L('Bitta darsni 3 yulduz bilan tugating', 'Пройди урок на 3 звезды') },
  combo: { e: '🔥', g: 5, max: true, n: L('{0} ta misolni ketma-ket xatosiz yeching', 'Реши {0} примеров подряд без ошибок') },
  cipher: { e: '🔐', g: 1, n: L('Sirli so‘zni toping', 'Разгадай тайное слово') },
  arcade: { e: '🎮', g: 1, n: L('«O‘yinlar» bo‘limida o‘ynang', 'Сыграй в разделе «Игры»') },
};
function dailyQuests(p) {
  const t = today();
  if (!p.daily || p.daily.day !== t || p.daily.q.some(q => !QUESTS[q.id])) {
    let hsh = 0; for (const ch of t + p.id) hsh = (hsh * 31 + ch.charCodeAt(0)) >>> 0;
    const pool = ['lessons', 'stars3', 'combo', 'cipher', 'arcade'];
    const a = pool[hsh % pool.length]; const rest = pool.filter(x => x !== a); const b = rest[(hsh >>> 5) % rest.length];
    p.daily = { day: t, q: ['correct', a, b].map(id => ({ id, prog: 0 })), claimed: false }; save();
  }
  return p.daily;
}
function quest(kind, val = 1, max) {
  const p = P(); if (!p) return; const d = dailyQuests(p);
  d.q.forEach(q => {
    if (q.id !== kind) return; const def = QUESTS[q.id]; if (q.prog >= def.g) return;
    q.prog = Math.min(def.g, max ? Math.max(q.prog, val) : q.prog + val);
    if (q.prog >= def.g) { addCoins(20); setTimeout(() => { Snd.coin(); toast(`<span class="tb">${ico(def.e, 34)}</span> <b>${T('questDone')}</b><br>${tr(def.n).replace('{0}', def.g)} · +20`, 3200); }, 400); }
  });
  save(); updQuestBtn();
}
function questsDone(p) { const d = dailyQuests(p); return d.q.filter(q => q.prog >= QUESTS[q.id].g).length; }
function updQuestBtn() { const b = $('#questBtn'); const p = P(); if (!b || !p) return; const n = questsDone(p); b.querySelector('b').textContent = n + '/3'; b.classList.toggle('ready', n === 3 && !p.daily.claimed); b.querySelector('.qfill').style.width = (n / 3 * 100) + '%'; }
function showQuests() {
  const p = P(); const d = dailyQuests(p); const all = questsDone(p) === 3;
  const m = modal(h('div.quests', h('h2', '🎯 ' + T('quests')), h('p.note', T('questHint')),
    d.q.map(q => { const def = QUESTS[q.id]; const done = q.prog >= def.g; return h('div.qcard' + (done ? '.done' : ''), h('div.qe', { html: ico(def.e, 40) }), h('div.qbody', h('b', tr(def.n).replace('{0}', def.g)), h('div.qbar', h('div', { style: { width: (100 * q.prog / def.g) + '%' } })), h('small', `${q.prog}/${def.g} · +20`)), h('div.qcheck', done ? '✓' : '')); }),
    h('div.qchest' + (all && !d.claimed ? '.ready' : d.claimed ? '.open' : ''), h('div.qce', d.claimed ? '📭' : '🎁'),
      all && !d.claimed ? h('button.btn.big.go', { onclick: e => { d.claimed = true; addCoins(100); addXP(50); save(); Snd.win(); Music.jingle('win'); FX.confetti(140); Anim.burst(e.currentTarget, 18); e.currentTarget.closest('.qchest').querySelector('.qce').textContent = '🪙'; e.currentTarget.remove(); updQuestBtn(); } }, T('questOpen') + ' · +100') : h('small', d.claimed ? '✓' : T('questLeft').replace('{0}', 3 - questsDone(p))))));
  Anim.stagger(m, '.qcard', 90, 150);
}

function dailyGift() {
  const p = P(); const t = today(); touchStreak(p);
  if (p.giftDay === t) return;
  const amount = 20 + Math.min(p.streak, 7) * 10;
  const chest = h('button.bigchest', {
    onclick: () => {
      p.giftDay = t; addCoins(amount); save(); Snd.coin(); Snd.win(); FX.confetti(120);
      chest.textContent = '🪙'; chest.disabled = true; info.innerHTML = `<b>+${amount}</b>`; checkBadges(); $$('.chestbtn').forEach(x => x.remove()); setTimeout(() => m.close(), 1400);
    }
  }, '🎁');
  const info = h('div.giftinfo', T('openChest'));
  const m = modal(h('div.center', h('h2', T('dailyGift')), h('div.streak', '🔥 ' + T('dailyStreak', p.streak)), chest, info), { cls: 'gift' });
  setTimeout(() => Voice.say(tr(VOICE_MISC[4])), 900);
}
function showPostcard(c, isNew) {
  modal(h('div.postcard', { style: { '--sc': c.color } }, isNew ? h('div.newtag', T('newCard')) : null, h('div.pcemoji.scn', { html: cityScene(c.id) }), h('h2', tr(c.city)), h('p', tr(c.post)), isNew ? h('div.reward', '+150 🪙') : null), { onClose: () => Voice.stop() });
  Voice.say(tr(c.post));
}
function showFact(l) {
  const ci = l.cipher;
  modal(h('div.factcard', h('div.fword', ci.letters.map(x => h('span', x))), h('p', tr(ci.info)), h('small', `${tr(l.chapter.city)} · ${T('lesson', l.n)}`)), { onClose: () => Voice.stop() });
  Voice.say(tr(ci.info));
}

/* ================= start levels ================= */
function prepTask(t) {
  if (t.cipherSpec) return buildCipher(t.cipherSpec);
  return t;
}
function lessonTasks(l) {
  let tb = (l.tasks || []).map(prepTask);
  const max = 9;
  /* keep cipher always; sample others if too many */
  let ciph = tb.filter(t => t.type === 'cipher'); let rest = tb.filter(t => t.type !== 'cipher');
  if (rest.length > max - ciph.length - 2) rest = shuffle(rest).slice(0, max - ciph.length - 2).sort((a, b) => tb.indexOf(a) - tb.indexOf(b));
  const gens = []; const need = Math.max(2, 10 - rest.length - ciph.length);
  for (let k = 0; k < need; k++) { const g = genFor(l.skills); g.src = 'gen'; gens.push(g); }
  /* textbook tasks first, extras interleaved, cipher last as the treasure */
  const out = [];
  rest.forEach((t, k) => { out.push(t); if (k % 2 === 1 && gens.length) out.push(gens.shift()); });
  out.push(...gens, ...ciph);
  return out.map(t => ({ ...t, src: t.src || 'tb' }));
}
function startLesson(l) {
  const tasks = lessonTasks(l);
  Play.start({ lvl: l, tasks, mode: 'lesson', title: `${tr(l.chapter.city)} · ${T('lesson', l.n)}`, sub: tr(l.title) });
}
function bossIntro(b) {
  const tasks = b.isFinal ? FINAL.make() : bossTasks(b);
  const n = b.hearts || 5;
  const m = modal(h('div.bossintro',
    h('h2', tr(b.title)),
    h('div.vs', h('img.mimg.m-help', { src: spriteOf('help'), alt: '', 'data-mood': 'help' }), h('b', 'VS'), h('div.mon', b.monster)),
    h('h3', tr(b.name)), h('p', T('bossIntro', tr(b.name))),
    h('div.hearts', { style: { justifyContent: 'center', margin: '10px 0' } }, Array.from({ length: n }, () => h('span.heart'))),
    h('button.btn.big.go', { onclick: () => { m.close(); Snd.boss(); Play.start({ lvl: b, tasks, mode: 'boss', title: tr(b.title), sub: tr(b.name), hearts: n }); } }, '⚔️ ' + T('play'))), { cls: 'night', onClose: () => Voice.stop() });
  Music.play('boss'); Voice.say(T('bossIntro', tr(b.name)));
}
function bossTasks(b) {
  const c = b.chapter; const out = [];
  (b.tasks || []).map(prepTask).forEach(t => out.push({ ...t, src: 'tb' }));
  while (out.length < (b.count || 12)) out.push(genFor(b.skills || c.lessons.flatMap(l => l.skills)));
  return out;
}
function startMistakes() {
  const p = P();
  if (!p.mistakes.length) { toast('🎉 ' + T('noMistakes')); return; }
  const refs = p.mistakes.slice(-10);
  const tasks = refs.map(m => ({ ...m.task, _recorded: true }));
  Play.start({ lvl: { key: 'mistakes', title: L('Xatolar ustida ishlash', 'Работа над ошибками') }, tasks, refs, mode: 'mistakes', title: T('mistakesWork'), sub: '' });
}

/* ================= PLAY ================= */
const Play = {
  active: false,
  start(cfg) {
    Object.assign(this, { res: [], cfg, idx: 0, mistakes: 0, correct: 0, firstTry: 0, combo: 0, coins: 0, xp: 0, attempts: 0, stepMist: 0, t0: Date.now(), hearts: cfg.hearts || 0, bossHP: cfg.tasks.length, bossTotal: cfg.tasks.length, rewards: [], fixedIdx: [], requeued: 0, helped: false });
    this.render();
  },
  get task() { return this.cfg.tasks[this.idx]; },
  heartsEl() { return Array.from({ length: this.cfg.hearts }, (_, k) => h('span.heart' + (k < this.hearts ? '' : '.off'))); },
  render() {
    const p = P(); const cfg = this.cfg; const t = this.task; const boss = cfg.mode === 'boss';
    this.rid = (this.rid || 0) + 1; Fields.reset(); this.attempts = 0; this.stepMist = 0; this.locked = false; this.hintLvl = 0; this.hinted = false; this.stepHit = false; this.revealed = false;
    const n = cfg.tasks.length, pct = k => (n > 1 ? 100 * k / (n - 1) : 0);
    const trainE = (TRAINS.find(x => x.id === p.train) || TRAINS[0]).e;
    const ribbon = h('div.ribbon', h('div.rail', h('div.fill', { style: { width: pct(this.idx) + '%' } }), cfg.tasks.map((x, k) => h('div.stop' + (k < this.idx ? (this.res[k] === false ? '.retry' : '.done') : ''), { style: { left: pct(k) + '%' } })), h('div.tr' + (PICS.has(trainE) ? '.svgtr' : ''), { style: { left: pct(this.idx) + '%' }, html: ico(trainE, 34) })));
    const card = h('div.card' + (t.src === 'gen' ? '.gen' : ''));
    this.mascotEl = h('div.cmascot.mascot', h('img.mimg.m-idle', { src: spriteOf('idle'), alt: T('mascotName'), 'data-mood': 'idle' }), h('div.bubble', tr(pick(PHRASES.start))));
    card.append(this.mascotEl);
    card.append(h('div.ttag' + (t.src === 'gen' ? '.g' : ''), t.src === 'gen' ? '🧩 ' + T('extraTask') : '📖 ' + T('textbookTask') + (t.ex ? ' · ' + tr(t.ex) : '')));
    const body = h('div.tbody'); card.append(body);
    const wfn = W[t.type] || W.num;
    this.widget = wfn(t, body);
    const bossBar = boss ? h('div.bossarena', h('div.bossbg', { html: bossScene(Math.max(0, CHAPTERS.findIndex(c => c.boss === cfg.lvl))) }), h('div.mstage', { 'data-mode': 'duel', 'data-monster': cfg.lvl.monster }),
      h('div.hud', h('div.hearts#hearts', this.heartsEl()), h('div.hpbar', h('div#hp', { style: { width: (100 * this.bossHP / this.bossTotal) + '%' } })), h('div.hpnum#hpnum', `${Math.max(0, this.bossHP)}/${this.bossTotal}`)),
      h('div.bossname', tr(cfg.lvl.name))) : null;
    const tools = h('div.tools',
      h('button.btn.tool.hintb', { onclick: () => this.showHint(), html: icon('hint') + ' ' + T('hint') }),
      h('button.btn.tool', { onclick: () => this.listen(), html: icon('sound') + ' ' + T('listen') }));
    const keys = !!this.widget.keypad;
    this.dock = h('div.dock', tools, keys ? Keypad(() => this.okPressed()) : null);
    screen('play' + (keys ? '.haskeys' : '.nokeysS') + (boss ? '.bossmode' : ''),
      h('div.playhud', icBtn('back', () => this.quit(), T('back')), h('div.ptitle', cfg.title, h('small', cfg.sub)), ribbon, h('div.chip.combochip#comboChip', { style: { display: this.combo >= 3 ? '' : 'none' } }, '🔥', h('b', '×' + this.combo)), coinChip(p)),
      bossBar,
      h('div.playmain' + (keys ? '' : '.nokeys'), card, this.dock));
    document.body.classList.add('playing'); if (boss) document.body.classList.add('bossbody');
    const col = cfg.lvl.chapter ? cfg.lvl.chapter.color : '#F2A918'; document.body.style.setProperty('--sc', col);
    if (keys) Keypad.sync();
    if (this.idx > 0) setTimeout(() => Anim.puff($('.ribbon .tr')), 300);
    Anim.stagger(card, '.ttag, .tbody > *', 60, 120);
    if (keys && innerWidth <= 980 && Fields.active) setTimeout(() => { const f = Fields.active; if (f && f.isConnected) f.scrollIntoView({ block: 'center' }); }, 60);
    this.active = true;
    if (boss && window.THREE) Stage3D.setTyping(true);
    Music.play(boss ? 'boss' : 'play');
    if (t.type === 'cipher') { this.say(tr(VOICE_MISC[0]), 'happy', true); setTimeout(() => this.readTask(), 50); }
    else setTimeout(() => this.readTask(), 350);
  },
  promptOf(t) {
    const key = { num: t.expr ? 'compute' : null, eq: 'solveEq', cmp: 'compare', col: 'colCalc', ldiv: 'longDiv', qr: t.expr ? 'remDiv' : null, clockread: 'whatTime', order: t.dir === 'desc' ? 'tapOrderDesc' : 'tapOrderAsc' }[t.type];
    const main = t.q ? tr(t.q) : key ? T(key) : T('compute');
    let extra = '';
    if (t.expr && !t.q) extra = prettyExpr(t.expr);
    else if (t.type === 'cmp') extra = (/[+−·:]/.test(t.l) ? prettyExpr(t.l) : t.l) + ' ... ' + (/[+−·:]/.test(t.r) ? prettyExpr(t.r) : t.r);
    else if (t.type === 'col') extra = `${t.x} ${t.op === '·' ? '·' : t.op} ${t.y}`;
    else if (t.type === 'ldiv') extra = `${t.x} : ${t.y}`;
    return { main, extra };
  },
  readTask() { if (!this.active) return; const { main, extra } = this.promptOf(this.task); const d = Voice.say(main, extra); if (d && window.THREE) Stage3D.talk(d); },
  say(text, mood, silent, voiceText) {
    if (!this.mascotEl) return 0;
    const b = $('.bubble', this.mascotEl); b.textContent = text; b.classList.remove('b-in'); void b.offsetWidth; b.classList.add('b-in');
    const d = silent ? 0 : Voice.say((voiceText || text).replace(/^💡 /, ''));
    Mascot.set($('img.mimg', this.mascotEl), mood || 'idle', Mascot.talkFor(text, d));
    if (d && window.THREE && this.cfg.mode === 'boss') Stage3D.talk(d);
    return d;
  },
  okPressed() {
    if (this.revealed) { this.next(); return; }
    if (this.locked || !this.widget || !this.widget.check) return;
    const r = this.widget.check();
    if (r === null || r === undefined) { Snd.click(); return; }
    if (r === 'step') { Keypad.sync(); return; }
    this.submit(r, Fields.active || $('.card'));
  },
  /* ko‘p qadamli vidjetlarda (bo‘lish, shifr, tartib) bitta qadam xatosi */
  stepWrong(el) {
    this.mistakes++; this.stepMist++; this.combo = 0; this.updCombo(); Snd.bad(); if (el) FX.shake(el);
    this.say(T('tryAgainStep'), 'think');
    if (this.stepMist === 1) { this.recordSkill(false); this.recordMistake(); }
    if (this.stepMist === 2 && !this.hinted) this.showHint(2);
    if (this.cfg.mode === 'boss' && this.stepMist === 3 && !this.stepHit) { this.stepHit = true; this.bossHit(); }
  },
  submit(ok, el) {
    if (this.locked) return;
    const t = this.task, p = P(); const boss = this.cfg.mode === 'boss';
    if (ok) {
      this.locked = true;
      const first = this.attempts === 0 && this.stepMist === 0 && !this.hinted;
      this.correct++; if (first) this.firstTry++;
      if (first) { this.combo++; p.stats.bestCombo = Math.max(p.stats.bestCombo, this.combo); quest('combo', this.combo, true); this.updCombo(); }
      const gain = first ? 5 + Math.min(this.combo, 5) + (t.type === 'cipher' ? 15 : 0) + (t.type === 'ldiv' || t.type === 'col' ? 3 : 0) : 2;
      this.coins += gain; this.xp += first ? 10 : 4; addCoins(gain);
      if (this.stepMist === 0 && this.attempts === 0) this.recordSkill(true);
      Snd.ok(); if (el) { Anim.burst(el, 14); FX.floatText(el, '+' + gain); FX.coinsTo(el, Math.min(8, 2 + Math.round(gain / 3))); }
      this.res[this.idx] = this.attempts === 0 && this.stepMist === 0;
      const praise = first && [3, 5, 10].includes(this.combo) ? PHRASES['combo' + this.combo] : first && this.combo > 10 && this.combo % 5 === 0 ? PHRASES.combo10 : this.attempts > 0 || this.stepMist > 0 ? PHRASES.okAfter : PHRASES.ok;
      const pd = this.say(tr(pick(praise)), 'happy', !Voice.hasPack()) || 0;
      if (boss) { if (window.THREE) Stage3D.setTyping(false); this.bossDamage(); }
      if (this.cfg.mode === 'mistakes') this.fixedIdx.push(this.idx);
      if (t.type === 'cipher' && this.cfg.lvl.key && !this.cfg.lvl.isBoss) {
        const isNew = !p.cards[this.cfg.lvl.key]; p.cards[this.cfg.lvl.key] = Date.now(); quest('cipher', 1);
        save();
        setTimeout(() => { Music.jingle('win'); FX.confetti(90); modal(h('div.factcard', isNew ? h('div.newtag', T('newCard')) : null, h('div.fword', t.letters.map(x => h('span', x))), h('p', tr(t.info))), { onClose: () => { Voice.stop(); this.next(); } }); Voice.say(tr(t.info)); }, 700);
        return;
      }
      ((rid) => setTimeout(() => { if (rid === this.rid && this.active) this.next(); }, Math.max(t.type === 'ldiv' || t.type === 'col' ? 1100 : 900, Math.min(3600, pd * 1000 + 150))))(this.rid);
    } else {
      const maxTries = this.widget.keypad ? 3 : 2;
      this.attempts++; this.mistakes++; this.combo = 0; this.updCombo(); Snd.bad(); if (el) FX.shake(el);
      this.res[this.idx] = false;
      if (this.attempts === 1) { this.recordSkill(false); this.recordMistake(); if (this.widget.showOrder) this.widget.showOrder(); if (this.widget.aid) this.widget.aid.show(); }
      if (this.attempts >= maxTries) {
        this.locked = true; this.revealed = true;
        $$('.field.bad, .choice.bad').forEach(f => f.classList.remove('bad'));
        this.widget.reveal && this.widget.reveal();
        this.say(T('answerWas', this.widget.answerText ? this.widget.answerText() : ''), 'think', false, Voice.hasPack() ? tr(pick(PHRASES.reveal)) : null);
        if (t.hint && !$('.hintbox')) $('.card').append(h('div.hintbox', { html: icon('hint') + ' ' }, tr(t.hint)));
        const nb = h('button.btn.big.go.revealbtn', { onclick: () => { Snd.click(); this.next(); } }, T('understood'), ic('next'));
        const kp = $('.keypad', this.dock); if (kp) kp.replaceWith(nb); else this.dock.append(nb);
        /* xato topshiriqqa o‘xshashini dars oxiriga qo‘shamiz (09: re-queue) */
        if (this.cfg.mode === 'lesson' && this.requeued < 2 && t.skill && t.type !== 'cipher') { try { const g = genFor([t.skill]); if (g) { g.src = 'gen'; this.cfg.tasks.push(g); this.requeued++; } } catch (e) { } }
        if (boss) this.bossHit();
      } else {
        this.say(tr(pick(this.attempts >= 2 ? PHRASES.bad2 : PHRASES.bad)), 'think');
        if (this.attempts === maxTries - 1 && maxTries === 3) this.showHint(2);
      }
    }
  },
  recordSkill(ok) {
    const p = P(); const sk = this.task.skill || 'word';
    p.stats.answered++; if (ok) { p.stats.correct++; quest('correct', 1); }
    const s = p.stats.skills[sk] || (p.stats.skills[sk] = [0, 0]); s[1]++; if (ok) s[0]++;
  },
  recordMistake() {
    if (this.cfg.mode === 'mistakes') return;
    const p = P(); const t = this.task;
    if (t.type === 'cipher' || t._recorded) return; t._recorded = true;
    const copy = JSON.parse(JSON.stringify(t, (k, v) => typeof v === 'function' ? undefined : v));
    if (copy.type === 'choice' && copy.a === -1) return;
    p.mistakes.push({ task: copy, at: Date.now() }); if (p.mistakes.length > 60) p.mistakes.shift();
  },
  updCombo() { const c = $('#comboChip'); if (!c) return; c.style.display = this.combo >= 3 ? '' : 'none'; if (this.combo >= 3) { c.querySelector('b').textContent = '×' + this.combo; FX.pop(c); } },
  bossDamage() {
    this.bossHP--;
    const upd = () => { const hp = $('#hp'); if (hp) hp.style.width = (100 * Math.max(0, this.bossHP) / this.bossTotal) + '%'; const hn = $('#hpnum'); if (hn) hn.textContent = `${Math.max(0, this.bossHP)}/${this.bossTotal}`; Snd.hit(); };
    if (window.THREE) Stage3D.shoot(upd); else upd();
    if (this.bossHP <= 0) { if (window.THREE) setTimeout(() => Stage3D.monsterDie(), 600); if (!this.helped) setTimeout(() => { const a = $('.bossarena'); if (a) a.classList.add('win'); }, 700); }
  },
  bossHit() {
    if (this.helped) { if (window.THREE) Stage3D.monsterAttack(() => Snd.hit()); return; }
    this.hearts--; const hs = $('#hearts'); if (hs) { hs.innerHTML = ''; hs.append(...this.heartsEl()); FX.shake(hs); }
    if (window.THREE) Stage3D.monsterAttack(() => Snd.hit());
    if (this.hearts <= 0) { this.helped = true; setTimeout(() => { this.say(T('bossHelp'), 'help'); toast('🤝 ' + T('bossHelp'), 3500); }, 700); }
  },
  next() {
    if (this.idx >= this.cfg.tasks.length - 1) return this.finish(true);
    this.idx++; this.render();
  },
  /* yordam zinapoyasi: 1) qayerga qarash 2) usul (karta ichida) 3) birinchi raqam */
  showHint(force) {
    const t = this.task; Snd.click();
    this.hintLvl = force ? Math.max(this.hintLvl, force) : this.hintLvl + 1;
    const generic = { order: HINTS.order, col: HINTS.col, ldiv: HINTS.ldiv, qr: HINTS.rem, cmp: HINTS.compare, time: HINTS.time, eq: HINTS.eqAdd };
    const hint = tr(t.hint || (t.type === 'num' && this.widget.showOrder ? HINTS.order : null) || generic[t.type] || L('Masalani diqqat bilan o‘qing: nima ma’lum va nimani topish kerak?', 'Прочитай задачу внимательно: что известно и что нужно найти?'));
    if (this.widget.showOrder) this.widget.showOrder();
    if (this.widget.aid) this.widget.aid.show();
    if (this.hintLvl <= 1) { this.say('💡 ' + hint, 'think'); if (Fields.active) FX.pop(Fields.active); return; }
    this.hinted = true;
    let box = $('.card .hintbox'); if (!box) { box = h('div.hintbox'); $('.card').append(box); }
    let extra = '';
    if (this.hintLvl >= 3 && typeof t.a === 'number' && !this.widget.multi) extra = ' ' + tr(L('Javob {0} bilan boshlanadi.', 'Ответ начинается с {0}.')).replace('{0}', String(t.a)[0]);
    box.innerHTML = icon('hint') + ' '; box.append(hint + extra);
    this.say('💡 ' + hint + extra, 'think', !!force);
  },
  listen() {
    const { main, extra } = this.promptOf(this.task);
    const d = Voice.say(main, extra, { force: true });
    if (!d) { toast('🔇 ' + T('noVoice')); Screens.settings(); }
  },
  quit() { this.active = false; Voice.stop(); const l = this.cfg.lvl; if (l.chapter && !l.isFinal) Screens.station(l.chapter); else Screens.map(); },
  finish(completed) {
    this.active = false;
    const p = P(); const cfg = this.cfg; const l = cfg.lvl; const key = l.key;
    p.stats.time += Math.round((Date.now() - this.t0) / 1000);
    const total = cfg.tasks.length;
    const ratio = this.firstTry / Math.max(1, total);
    let stars = ratio >= .9 ? 3 : ratio >= .65 ? 2 : 1;
    const boss = cfg.mode === 'boss';
    const win = boss ? completed && !this.helped : true;
    const rewards = [];
    let xp = this.xp;
    if (cfg.mode === 'mistakes') {
      const fixed = new Set(this.fixedIdx.map(i => cfg.refs[i]));
      p.mistakes = p.mistakes.filter(m => !fixed.has(m));
      p.stats.fixDone++;
    } else if (win) {
      const st = p.lessons[key] || (p.lessons[key] = { stars: 0, plays: 0 });
      const firstTime = !st.done;
      st.plays = (st.plays || 0) + 1; st.done = true; if (!boss) st.stars = Math.max(st.stars || 0, stars); else st.stars = Math.max(st.stars || 0, 3);
      st.last = Date.now();
      const bonus = boss ? (l.isFinal ? 500 : 120) : firstTime ? 20 + stars * 10 : stars * 5;
      addCoins(bonus); this.coins += bonus; xp += boss ? 150 : 30 + stars * 10;
      if (!boss) { quest('lessons', 1); if (stars === 3) quest('stars3', 1); }
      if (boss) rewards.push(h('div.rw', '🏆 ' + tr(l.title)));
      if (l.isFinal) rewards.push(h('div.rw', '🎓 ' + T('finalTest')));
    } else { const st = p.lessons[key] || (p.lessons[key] = { stars: 0, plays: 0 }); st.plays = (st.plays || 0) + 1; addCoins(30); this.coins += 30; }
    addXP(xp);
    save();
    checkBadges().forEach(b => rewards.push(h('div.rw', { html: ico(b.e, 26) + ' ' + esc(tr(b.n)) })));
    const idx = LEVELS.indexOf(l); const nxt = LEVELS[idx + 1];
    Screens.results({
      lvl: l, boss, win: boss ? win : undefined, stars, coins: this.coins, xp, correct: this.correct, firstTry: this.firstTry, total, mistakes: this.mistakes, rewards,
      again: () => l.key === 'mistakes' ? startMistakes() : boss ? bossIntro(l) : startLesson(l),
      next: win && nxt && cfg.mode !== 'mistakes' ? () => { if (nxt.isFinal) { Screens.map(2); setTimeout(() => bossIntro(nxt), 400); } else if (nxt.isBoss) { Screens.station(l.chapter || nxt.chapter); setTimeout(() => bossIntro(nxt), 300); } else if (nxt.chapter !== l.chapter && l.chapter) { Screens.station(nxt.chapter); } else startLesson(nxt); } : null,
      back: () => (l.chapter && !l.isFinal ? Screens.station(l.chapter) : Screens.map()),
    });
  },
};

/* ================= boot ================= */
function onLogin(isNew) {
  const p = P(); if (!p) return Screens.profiles();
  const fix = (arr, field) => { if (!arr.find(x => x.id === p[field])) p[field] = arr[0].id; };
  fix(AVATARS, 'avatar'); fix(HATS, 'hat'); fix(TRAINS, 'train'); fix(THEMES, 'theme');
  Screens.map(p.lastPart || 1);

}
window.addEventListener('DOMContentLoaded', () => {
  Store.load(); I18N.lang = Store.data.settings.lang || 'uz'; document.documentElement.lang = I18N.lang;
  Snd.on = Store.data.settings.sound !== false; Voice.on = Store.data.settings.voice !== false; Music.setOn(Store.data.settings.bgm !== false); Music.stop(true);
  Voice.init(); buildLevels(); applyCalm();
  setTimeout(() => { try { if ((typeof Stage3D !== 'undefined')) Stage3D.bake(); } catch (e) { } }, 0);
  document.addEventListener('pointerdown', () => { Snd.init(); if (Music.on && !Music._started) { Music._started = true; const c = Screens.current; Music.play(Play.active ? (Play.cfg.mode === 'boss' ? 'boss' : 'play') : 'map'); } }, { once: true });
  if (Store.data.current && P()) onLogin(); else Screens.profiles();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { });
});
