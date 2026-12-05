/* Matematika sayohati — application: profiles, map, play, rewards, shop, album, arcade, parents */
'use strict';

/* ================= catalogue ================= */
const AVATARS = [
  { id: 'a1', e: '🧒', p: 0 }, { id: 'a2', e: '👧', p: 0 }, { id: 'a3', e: '👦', p: 0 }, { id: 'a4', e: '🧑‍🎓', p: 0 },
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
  return `<span class="ava${big ? ' big' : ''}" style="--xp:${pct}"><span class="em">${a.e}</span>${hat && hat.e ? `<span class="hat">${hat.e}</span>` : ''}</span>`;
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
  if (!cls.startsWith('map3d') && window.World3D && World3D.ok) World3D.stop();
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
  if (!ok) ms.append(h('div.fallback', '🐫'));
}
/* Bo‘tajon gapiradi: pufakcha + 3D harakat + ovoz */
function speak(text, mood, opts = {}) {
  $$('.mascot .bubble').forEach(b => { if (!b.closest('.sheet') || opts.sheet) b.textContent = text; });
  $$('.mascot').forEach(m => { m.classList.remove('happy', 'sad'); if (mood) m.classList.add(mood); });
  if (window.THREE) { Stage3D.setMood(mood || 'idle'); }
  const dur = opts.silent ? 0 : Voice.say(opts.voice || text, opts.extra);
  if (window.THREE && dur) Stage3D.talk(dur);
}
function modal(content, opts = {}) {
  const bg = h('div.modalbg', { onclick: e => { if (e.target === bg && !opts.sticky) close(); } });
  const box = h('div.modal' + (opts.cls ? '.' + opts.cls : ''), content);
  bg.append(box); document.body.append(bg);
  function close() { bg.classList.add('out'); setTimeout(() => bg.remove(), 250); if (opts.onClose) opts.onClose(); }
  box.close = close; return box;
}
function topbar(p, title, backFn) {
  const r = rankOf(p.xp);
  return h('div.topbar',
    backFn ? h('button.btn.round.backbtn', { onclick: () => { Snd.click(); backFn(); }, title: T('back') }, '⬅') : null,
    h('div.tb-player', { html: avatarHTML(p) + `<div><b>${esc(p.name)}</b><small>${tr(r.name)}</small></div>`, onclick: () => Screens.profileCard() }),
    title ? h('div.tb-title', title) : h('div.tb-title'),
    h('div.pill.coins', { title: T('coins') }, '🪙 ', h('b#coinCount', fmt(p.coins))),
    h('div.pill.stars', '⭐ ', h('b', String(Object.values(p.lessons).reduce((s, x) => s + (x.stars || 0), 0)))),
    h('button.btn.round', { onclick: () => { Snd.click(); Screens.settings(); }, title: T('settings') }, '⚙️'),
    h('button.btn.round.lang', { onclick: () => { setLang(I18N.lang === 'uz' ? 'ru' : 'uz'); Screens.refresh(); } }, I18N.lang === 'uz' ? 'RU' : 'UZ'),
  );
}
function setLang(l) { I18N.lang = l; Store.data.settings.lang = l; document.documentElement.lang = l; save(); }

function bottomNav(active) {
  const items = [['map', '🗺️', 'map', () => Screens.map()], ['games', '🎮', 'games', () => Screens.arcade()], ['shop', '🛍️', 'shop', () => Screens.shop()], ['album', '📒', 'album', () => Screens.album()], ['badges', '🏅', 'badges', () => Screens.badges()], ['parents', '👨‍👩‍👧', 'parents', () => Screens.parentsGate()]];
  return h('nav.bottomnav', items.map(([id, e, key, fn]) => h('button.nav' + (active === id ? '.on' : ''), { onclick: () => { Snd.click(); fn(); } }, h('span.ne', e), h('span.nt', T(key)))));
}
function mascot(text, mood = '', opts = {}) {
  if (opts.flat) return h('div.mascot' + (mood ? '.' + mood : ''), h('div.mface', '🐫'), h('div.bubble', text));
  return h('div.mascot' + (mood ? '.' + mood : ''), h('div.mstage', { 'data-mode': opts.mode || 'solo', 'data-monster': opts.monster || '' }), h('div.bubble', text));
}

/* ================= screens ================= */
const Screens = {
  current: null,
  refresh() { (this.current || this.map).call(this); },

  /* ---- profiles ---- */
  profiles() {
    this.current = this.profiles;
    const d = Store.data;
    const s = screen('profiles',
      h('div.hero', h('div.logo', '🚂'), h('h1', T('appName')), h('p.sub', T('appSub')),
        h('div.langsw', ['uz', 'ru'].map(l => h('button.btn' + (I18N.lang === l ? '.on' : ''), { onclick: () => { setLang(l); this.profiles(); } }, l === 'uz' ? 'O‘zbekcha' : 'Русский')))),
      h('h2', T('who')),
      h('div.plist',
        d.profiles.map(p => h('button.pcard', { onclick: () => { Snd.init(); Snd.click(); d.current = p.id; save(); onLogin(); } }, h('div', { html: avatarHTML(p, true) }), h('b', p.name), h('small', T('doneLessons', doneCount(p), LEVELS.filter(x => !x.isBoss).length)))),
        h('button.pcard.add', { onclick: () => { Snd.init(); this.newPlayer(); } }, h('div.plus', '+'), h('b', T('newPlayer')))),
      h('p.note', T('playersHint')), h('p.note.small', T('install')));
  },
  newPlayer() {
    let ava = 'a1', name = '', teacher = false;
    const inp = h('input.nameinp', { maxlength: 16, placeholder: T('yourName'), oninput: e => name = e.target.value });
    const grid = h('div.avagrid', AVATARS.filter(a => a.p === 0).concat(AVATARS.filter(a => a.id === 'a5')).map(a => h('button.avabtn' + (a.id === ava ? '.on' : ''), { onclick: e => { ava = a.id; $$('.avabtn', grid).forEach(b => b.classList.remove('on')); e.currentTarget.classList.add('on'); Snd.click(); } }, a.e)));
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

  /* ---- map (3D) ---- */
  map(part, openCh) {
    this.current = () => this.map(part);
    const p = P(); part = part || p.lastPart || 1; p.lastPart = part; save();
    const chs = CHAPTERS.filter(c => c.part === part);
    const prog = c => { const d = c.lessons.filter(l => p.lessons[l.key] && p.lessons[l.key].done).length; return { d, t: c.lessons.length, s: chapterStars(p, c) }; };
    let cur = chs.find(c => isUnlocked(p, c.lessons[0]) && !chapterDone(p, c));
    const finalOpen = part === 2 && isUnlocked(p, FINAL);
    const curId = cur ? cur.id : (finalOpen ? 'final' : chs[chs.length - 1].id);
    const states = {};
    CHAPTERS.forEach(c => {
      const pr = prog(c), un = isUnlocked(p, c.lessons[0]);
      states[c.id] = c.part !== part ? { state: 'other', title: tr(c.city), sub: '' }
        : { state: !un ? 'locked' : c.id === curId ? 'current' : chapterDone(p, c) ? 'done' : 'open', title: tr(c.city), sub: (un ? '' : '🔒 ') + `${pr.d}/${pr.t} · ★ ${pr.s}/${pr.t * 3}` };
    });
    states.final = part === 2 ? { state: finalOpen ? (curId === 'final' ? 'current' : 'open') : 'locked', title: tr(L('Al-Xorazmiy', 'Аль-Хорезми')), sub: (finalOpen ? '' : '🔒 ') + T('finalTest') } : { state: 'other', title: '', sub: '' };
    const pickSt = id => { if (id === 'final') { if (!finalOpen) { toast('🔒 ' + T('locked')); return; } bossIntro(FINAL); return; } const c = CHAPTERS.find(x => x.id === id); if (!c) return; if (c.part !== part) { this.map(c.part, c); return; } this.station(c); };
    const chips = h('div.stationlist', chs.map(c => { const pr = prog(c); const un = isUnlocked(p, c.lessons[0]); return h('button.schip' + (un ? '' : '.locked') + (c.id === curId ? '.cur' : '') + (chapterDone(p, c) ? '.done' : ''), { onclick: () => { Snd.click(); if (window.THREE) World3D.focus(c.id); pickSt(c.id); } }, h('span.se', un ? c.emoji : '🔒'), tr(c.city), h('small', ` ${pr.d}/${pr.t}`)); }),
      part === 2 ? h('button.schip' + (finalOpen ? '' : '.locked'), { onclick: () => pickSt('final') }, h('span.se', '🎓'), tr(L('Al-Xorazmiy', 'Аль-Хорезми'))) : null);
    const ww = h('div.worldwrap');
    const phrase = pickPhraseMap(p);
    screen('map3d', ww,
      h('div.maphud', topbar(p, null), h('div.parttabs', [1, 2].map(n => h('button.ptab' + (n === part ? '.on' : ''), { onclick: () => { Snd.click(); this.map(n); } }, T('part' + n), h('small', n === 1 ? L('I chorak', 'I четверть')[I18N.lang] : L('II chorak', 'II четверть')[I18N.lang]))))),
      h('div.mapside', h('button.btn', { title: '🎯', onclick: () => { Snd.click(); if (window.THREE) World3D.focus(curId); } }, '🎯'), h('button.btn', { onclick: () => { Snd.click(); Music.setOn(!Music.on); Store.data.settings.bgm = Music.on; save(); toast(Music.on ? '🎵' : '🔇'); } }, '🎵')),
      h('div.mapmascot', mascot(phrase.text)), chips, bottomNav('map'));
    if (window.THREE) {
      try { World3D.mount(ww, { part, states, current: curId, trainColor: null, onPick: pickSt }); }
      catch (e) { console.warn(e); ww.append(h('div.center', { style: { color: '#fff', paddingTop: '40vh', fontWeight: 900 } }, '3D')); }
    }
    Music.play('map');
    if (openCh) setTimeout(() => this.station(openCh), 350);
    else { setTimeout(() => speak(phrase.text, 'happy', { voice: phrase.voice }), 700); dailyGift(); }
  },

  /* ---- station: xarita ustidagi panel ---- */
  station(c) {
    if (!$('.screen.map3d') || (P().lastPart || 1) !== c.part) { this.map(c.part, c); return; }
    this.current = () => this.station(c);
    const p = P();
    if (!isUnlocked(p, c.lessons[0])) { toast('🔒 ' + T('lockedStation')); speak(T('lockedStation'), 'sad', { silent: true }); return; }
    $$('.sheet, .sheetbg').forEach(x => x.remove());
    if (window.THREE) World3D.focus(c.id);
    const grid = h('div.lgrid');
    c.lessons.forEach(l => {
      const st = p.lessons[l.key] || {}; const un = isUnlocked(p, l);
      grid.append(h('button.ltile' + (un ? '' : '.locked') + (st.done ? '.done' : ''), {
        style: { '--sc': c.color },
        onclick: () => { Snd.click(); if (!un) { toast('🔒 ' + T('locked')); return; } startLesson(l); }
      },
        h('div.lnum', l.n), h('div.ltitle', tr(l.title)),
        h('div.lstars', [1, 2, 3].map(i => h('span' + (st.stars >= i ? '.on' : ''), '★'))),
        l.cipher ? h('div.lbadge', { title: T('secretWord') }, p.cards[l.key] ? '🔓' : '🔐') : null,
        un ? null : h('div.lock', '🔒')));
    });
    const bst = p.lessons[c.boss.key] || {}; const bun = isUnlocked(p, c.boss);
    grid.append(h('button.ltile.boss' + (bun ? '' : '.locked') + (bst.done ? '.done' : ''), { onclick: () => { Snd.click(); if (!bun) { toast('🔒 ' + T('locked')); return; } bossIntro(c.boss); } },
      h('div.lnum', c.boss.monster), h('div.ltitle', tr(c.boss.title)), h('div.lsub', tr(c.boss.name)), bst.done ? h('div.lstars', '🏆') : null, bun ? null : h('div.lock', '🔒')));
    const complete = chapterDone(p, c);
    const chest = h('button.chest' + (complete ? (p.postcards[c.id] ? '.opened' : '.ready') : '.closed'), {
      onclick: () => {
        if (!complete) { toast(T('chapterDone') + ' → 🎁'); return; }
        if (!p.postcards[c.id]) { p.postcards[c.id] = Date.now(); addCoins(150); save(); Snd.win(); Music.jingle('win'); FX.confetti(); showPostcard(c, true); this.station(c); }
        else showPostcard(c);
      }
    }, complete ? (p.postcards[c.id] ? '📬' : '🎁') : '🔒🎁');
    const close = () => { sh.remove(); bg.remove(); this.current = () => this.map(c.part); };
    const bg = h('div.sheetbg', { onclick: close });
    const sh = h('div.sheet', h('div.grip'),
      h('div.sthead', { style: { '--sc': c.color } }, h('div.sthemoji', c.emoji), h('div', h('h2', tr(c.city)), h('p', tr(c.title)), h('small', tr(c.range))), h('button.btn.round.xbtn', { onclick: () => { Snd.click(); close(); } }, '✖')),
      mascot(tr(c.intro), 'happy', { flat: true }), h('h3.lhead', T('chooseLesson')), grid,
      h('div.chestrow', chest, h('div', tr(L('Bekatni to‘liq tugating va otkritka oling!', 'Пройди всю станцию и получи открытку!')))));
    document.body.append(bg, sh);
    speak(tr(c.intro), 'happy', { sheet: true });
  },

  finalIntro() { bossIntro(FINAL); },

  /* ---- results ---- */
  results(r) {
    const p = P();
    const s = screen('results',
      h('div.resbox',
        h('h1', r.boss ? (r.win ? T('bossWin') : T('gameOver')) : T('levelDone')),
        r.boss ? h('div.bigemoji', r.win ? '🏆' : r.lvl.monster || '👹') : h('div.bigstars', [1, 2, 3].map(i => h('span.bs' + (r.stars >= i ? '.on' : ''), { style: { animationDelay: (i * .25) + 's' } }, '★'))),
        mascot(r.boss ? (r.win ? T('bossWin') : T('bossLose')) : r.stars === 3 ? T('greatJob') : T('levelDone'), r.win === false ? 'sad' : 'happy'),
        h('div.resstats',
          h('div', h('b', '+' + r.coins), h('small', '🪙 ' + T('coins'))),
          h('div', h('b', r.correct + '/' + r.total), h('small', '✅')),
          h('div', h('b', String(r.mistakes)), h('small', '❌ ' + T('mistakes'))),
          h('div', h('b', '+' + r.xp), h('small', 'XP'))),
        r.rewards.length ? h('div.rewards', r.rewards) : null,
        h('div.btnrow',
          h('button.btn.big', { onclick: () => { Snd.click(); r.again(); } }, '🔄 ' + T('again')),
          r.next ? h('button.btn.big.go', { onclick: () => { Snd.click(); r.next(); } }, T('next') + ' ➡') : null,
          h('button.btn.big', { onclick: () => { Snd.click(); r.back(); } }, '🗺️ ' + T('toMap')))));
    Music.stop();
    if (r.win !== false && (r.stars >= 2 || r.win)) { Music.jingle('win'); FX.confetti(r.stars === 3 || r.win ? 180 : 90); } else if (r.win === false) Music.jingle('lose'); else Music.jingle('win');
    const msg = $('.resbox .bubble'); if (msg) setTimeout(() => speak(msg.textContent, r.win === false ? 'sad' : 'happy'), 600);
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
        h('div.sie', it.e || '∅'), it.n ? h('div.sin', tr(it.n)) : null,
        own ? h('button.btn' + (on ? '.on' : ''), { onclick: () => { p[field] = it.id; save(); Snd.click(); this.shop(tab); } }, on ? '✔ ' + T('wearing') : T('wear'))
          : h('button.btn.buy', {
            onclick: e => {
              if (p.coins < it.p) { toast('🪙 ' + T('notEnough')); FX.shake(e.currentTarget); return; }
              p.coins -= it.p; p.owned.push(it.id); p.stats.bought = (p.stats.bought || 0) + 1; p[field] = it.id; save(); Snd.coin(); FX.confetti(50); checkBadges(); this.shop(tab);
            }
          }, '🪙 ' + it.p)));
    });
    screen('shop', topbar(p, T('shop')),
      h('div.shophero', { html: avatarHTML(p, true) }),
      h('div.tabs', Object.keys(cats).map(k => h('button.tab' + (k === tab ? '.on' : ''), { onclick: () => this.shop(k) }, T(k)))),
      grid, h('div.spacer'), bottomNav('shop'));
  },

  /* ---- album ---- */
  album() {
    this.current = this.album;
    const p = P();
    const pc = h('div.cardgrid', CHAPTERS.map(c => p.postcards[c.id]
      ? h('button.pcardmini', { style: { '--sc': c.color }, onclick: () => showPostcard(c) }, h('div.pe', c.emoji), h('b', tr(c.city)))
      : h('div.pcardmini.locked', h('div.pe', '❔'), h('b', tr(c.city)))));
    const facts = [];
    LEVELS.forEach(l => { if (l.cipher) facts.push(l); });
    const fc = h('div.cardgrid', facts.map(l => p.cards[l.key]
      ? h('button.factmini', { onclick: () => showFact(l) }, h('b', l.cipher.letters.join('')), h('small', T('lesson', l.n) + (l.chapter.part === 2 ? ' · II' : '')))
      : h('div.factmini.locked', h('b', '🔐'), h('small', T('lesson', l.n) + (l.chapter.part === 2 ? ' · II' : '')))));
    screen('album', topbar(p, T('album')),
      h('h2', '📮 ' + T('postcards') + ` (${Object.keys(p.postcards).length}/${CHAPTERS.length})`), pc,
      h('h2', '🔐 ' + T('facts') + ` (${Object.keys(p.cards).length}/${facts.length})`), fc, h('div.spacer'), bottomNav('album'));
  },
  badges() {
    this.current = this.badges;
    const p = P(); checkBadges(true);
    screen('badgesS', topbar(p, T('badges')),
      h('h2', '🏅 ' + T('badges') + ` (${Object.keys(p.badges).length}/${BADGES.length})`),
      h('div.badgegrid', BADGES.map(b => h('div.badge' + (p.badges[b.id] ? '.on' : ''), h('div.be', b.e), h('b', tr(b.n)), h('small', tr(b.d))))),
      h('div.spacer'), bottomNav('badges'));
  },

  /* ---- parents ---- */
  parentsGate() {
    let timer = null, prog = 0;
    const fill = h('div.holdfill');
    const btn = h('button.btn.big.hold', {
      onpointerdown: () => { prog = 0; timer = setInterval(() => { prog += 5; fill.style.width = prog + '%'; if (prog >= 100) { clearInterval(timer); m.close(); this.parents(); } }, 100); },
      onpointerup: () => { clearInterval(timer); fill.style.width = '0'; }, onpointerleave: () => { clearInterval(timer); fill.style.width = '0'; }
    }, fill, h('span', '👨‍👩‍👧 ' + T('parents')));
    const m = modal(h('div', h('h2', T('parents')), h('p', T('holdToOpen')), btn));
  },
  parents() {
    this.current = this.parents;
    const p = P();
    const acc = p.stats.answered ? Math.round(100 * p.stats.correct / p.stats.answered) : 0;
    const sk = Object.entries(p.stats.skills).map(([k, v]) => ({ k, r: v[0], t: v[1], pct: Math.round(100 * v[0] / Math.max(1, v[1])) })).sort((a, b) => a.pct - b.pct);
    const weak = sk.filter(x => x.t >= 3 && x.pct < 75).slice(0, 4);
    const lessonRows = LEVELS.map(l => { const st = p.lessons[l.key]; return h('tr', h('td', l.isBoss ? (l.isFinal ? '🎓' : '⚔️') : (l.chapter.part === 1 ? 'I' : 'II') + ' · ' + l.n), h('td', tr(l.title)), h('td', st && st.done ? '★'.repeat(st.stars || 0) || '✔' : '—'), h('td', st ? String(st.plays || 0) : '0'), h('td', h('button.btn.sm', { onclick: () => l.isBoss ? bossIntro(l) : startLesson(l) }, '▶'))); });
    screen('parents', topbar(p, T('parents'), () => this.map()),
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
      h('div.setrow', h('span', '🌐 ' + T('language')), h('div', ['uz', 'ru'].map(l => h('button.btn.sm' + (I18N.lang === l ? '.on' : ''), { onclick: e => { setLang(l); Voice.loadPack(l); e.target.closest('.modalbg').remove(); Screens.refresh(); } }, l === 'uz' ? 'O‘zbekcha' : 'Русский')))),
      h('div.voicehint', voiceOk ? '✅ ' + tr(L('Ovoz ishlayapti.', 'Озвучка работает.')) : '💡 ' + tr(L('Bu brauzerda o‘zbekcha ovoz topilmadi. Microsoft Edge brauzerida tabiiy o‘zbekcha ovoz (Madina, Sardor) bor. Ruscha ovoz deyarli hamma qurilmada ishlaydi.', 'В этом браузере нет узбекского голоса. В Microsoft Edge есть естественные узбекские голоса (Мадина, Сардор). Русский голос работает почти везде.')))));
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
  if (after.i > before) setTimeout(() => { Snd.win(); FX.confetti(150); modal(h('div.center', h('div.bigemoji', '🎖️'), h('h2', T('rank') + ': ' + tr(after.name)), mascot(tr(VOICE_MISC[1]), 'happy', { flat: true }))); Voice.say(tr(VOICE_MISC[1])); }, 900);
}
function checkBadges(silent) {
  const p = P(); const got = [];
  BADGES.forEach(b => { if (!p.badges[b.id] && b.test(p)) { p.badges[b.id] = Date.now(); got.push(b); } });
  save();
  if (!silent) got.forEach((b, k) => setTimeout(() => { Snd.coin(); toast(`<span class="tb">${b.e}</span> <b>${T('newBadge')}</b><br>${tr(b.n)}`, 3500); }, 600 + k * 900));
  return got;
}
function dailyGift() {
  const p = P(); const t = today();
  if (p.lastDay !== t) {
    const y = new Date(); y.setDate(y.getDate() - 1); const yd = y.getFullYear() + '-' + (y.getMonth() + 1) + '-' + y.getDate();
    p.streak = p.lastDay === yd ? p.streak + 1 : 1; p.lastDay = t; save();
  }
  if (p.giftDay === t) return;
  const amount = 20 + Math.min(p.streak, 7) * 10;
  const chest = h('button.bigchest', {
    onclick: () => {
      p.giftDay = t; addCoins(amount); save(); Snd.coin(); Snd.win(); FX.confetti(120);
      chest.textContent = '🪙'; chest.disabled = true; info.innerHTML = `<b>+${amount}</b> 🪙`; checkBadges(); setTimeout(() => m.close(), 1600);
    }
  }, '🎁');
  const info = h('div.giftinfo', T('openChest'));
  const m = modal(h('div.center', h('h2', T('dailyGift')), h('div.streak', '🔥 ' + T('dailyStreak', p.streak)), chest, info), { cls: 'gift' });
  setTimeout(() => Voice.say(tr(VOICE_MISC[4])), 900);
}
function showPostcard(c, isNew) {
  modal(h('div.postcard', { style: { '--sc': c.color } }, isNew ? h('div.newtag', T('newCard')) : null, h('div.pcemoji', c.emoji), h('h2', tr(c.city)), h('p', tr(c.post)), isNew ? h('div.reward', '+150 🪙') : null), { onClose: () => Voice.stop() });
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
  const m = modal(h('div.bossintro', h('div.monster', b.monster), h('h2', tr(b.title)), h('h3', tr(b.name)), h('p', T('bossIntro', tr(b.name))),
    h('div.hearts', '❤️'.repeat(b.hearts || 5)), h('button.btn.big.go', { onclick: () => { m.close(); Snd.boss(); Play.start({ lvl: b, tasks, mode: 'boss', title: tr(b.title), sub: tr(b.name), hearts: b.hearts || 5 }); } }, '⚔️ ' + T('play'))), { onClose: () => Voice.stop() });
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
    Object.assign(this, { res: [], cfg, idx: 0, mistakes: 0, correct: 0, combo: 0, coins: 0, xp: 0, attempts: 0, stepMist: 0, t0: Date.now(), hearts: cfg.hearts || 0, bossHP: cfg.tasks.length, rewards: [], fixedIdx: [] });
    this.render();
  },
  get task() { return this.cfg.tasks[this.idx]; },
  render() {
    const p = P(); const cfg = this.cfg; const t = this.task;
    Fields.reset(); this.attempts = 0; this.stepMist = 0; this.locked = false;
    const n = cfg.tasks.length, pct = k => (n > 1 ? 100 * k / (n - 1) : 0);
    const trainE = (TRAINS.find(x => x.id === p.train) || TRAINS[0]).e;
    this.res = this.res || [];
    const dots = h('div.ptrack', h('div.rail'), h('div.fill', { style: { width: pct(this.idx) + '%' } }), cfg.tasks.map((x, k) => h('div.stop' + (k < this.idx ? (this.res[k] === false ? '.bad' : '.done') : ''), { style: { left: pct(k) + '%' } })), h('div.tr', { style: { left: pct(this.idx) + '%' } }, trainE));
    const card = h('div.card' + (t.src === 'gen' ? '.gen' : ''));
    const tag = h('div.ttag' + (t.src === 'gen' ? '.g' : ''), t.src === 'gen' ? '🧩 ' + T('extraTask') : '📖 ' + T('textbookTask') + (t.ex ? ' · ' + tr(t.ex) : ''));
    card.append(tag);
    const body = h('div.tbody'); card.append(body);
    let wfn = W[t.type] || W.num;
    this.widget = wfn(t, body);
    const bossBar = cfg.mode === 'boss' ? h('div.bossarena', h('div.mstage', { 'data-mode': 'duel', 'data-monster': cfg.lvl.monster }), h('div.hud', h('div.hearts#hearts', '❤️'.repeat(Math.max(0, this.hearts)) + '🖤'.repeat(Math.max(0, cfg.hearts - this.hearts))), h('div.hpbar', h('div#hp', { style: { width: (100 * this.bossHP / cfg.tasks.length) + '%' } })), h('div.bossname', cfg.lvl.monster + ' ' + tr(cfg.lvl.name)))) : null;
    const tools = h('div.tools',
      h('button.btn.tool', { onclick: () => this.showHint() }, '💡 ' + T('hint')),
      h('button.btn.tool', { onclick: () => this.listen() }, '🔊 ' + T('listen')),
      h('div.combo#combo', this.combo >= 2 ? `🔥 ${this.combo} ${T('combo')}` : ''));
    this.mascotEl = cfg.mode === 'boss' ? mascot(tr(pick(PHRASES.start)), '', { flat: true }) : mascot(tr(pick(PHRASES.start)));
    screen('play' + (cfg.mode === 'boss' ? ' bossmode' : ''),
      h('div.playtop', h('button.btn.round', { onclick: () => this.quit() }, '✖'), h('div.ptitle', h('b', cfg.title), h('small', cfg.sub)), h('div.pill.coins', '🪙 ', h('b#coinCount', fmt(p.coins)))),
      dots, bossBar,
      h('div.playmain', card, h('div.side', this.mascotEl, tools)),
      this.widget.keypad ? Keypad(() => this.okPressed()) : null);
    this.active = true;
    Music.play(cfg.mode === 'boss' ? 'boss' : 'play');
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
  say(text, mood, silent) { if (!this.mascotEl) return; $('.bubble', this.mascotEl).textContent = text; this.mascotEl.className = 'mascot' + (mood ? ' ' + mood : ''); if (window.THREE) Stage3D.setMood(mood || 'idle'); if (!silent) { const d = Voice.say(text.replace(/^💡 /, '')); if (d && window.THREE) Stage3D.talk(d); } },
  okPressed() {
    if (this.locked || !this.widget || !this.widget.check) return;
    const r = this.widget.check();
    if (r === null || r === undefined) { Snd.click(); return; }
    if (r === 'step') { return; }
    this.submit(r, Fields.active || $('.card'));
  },
  stepWrong(el) {
    this.mistakes++; this.stepMist++; this.combo = 0; Snd.bad(); if (el) FX.shake(el);
    this.say(tr(pick(PHRASES.bad)), 'sad'); this.updCombo(); this.recordSkill(false);
    this.recordMistake();
    if (this.cfg.mode === 'boss') this.bossHit();
  },
  submit(ok, el) {
    if (this.locked) return;
    const t = this.task, p = P();
    if (ok) {
      this.locked = true;
      const first = this.attempts === 0 && this.stepMist === 0;
      this.correct++;
      if (first) { this.combo++; p.stats.bestCombo = Math.max(p.stats.bestCombo, this.combo); }
      const gain = first ? 5 + Math.min(this.combo, 6) + (t.type === 'cipher' ? 15 : 0) + (t.type === 'ldiv' || t.type === 'col' ? 3 : 0) : 2;
      this.coins += gain; this.xp += first ? 10 : 4; addCoins(gain);
      this.recordSkill(true);
      Snd.ok(); if (el) { FX.stars(el); FX.floatText(el, '+' + gain + ' 🪙'); }
      this.res[this.idx] = first; const bc = h('div.bigcheck', first ? (this.combo >= 5 ? '🔥' : '✅') : '👍'); document.body.append(bc); setTimeout(() => bc.remove(), 950);
      this.say(tr(pick(PHRASES.ok)), 'happy'); this.updCombo();
      if (this.cfg.mode === 'boss') this.bossDamage();
      if (this.cfg.mode === 'mistakes') this.fixedIdx.push(this.idx);
      /* cipher reward card */
      if (t.type === 'cipher' && this.cfg.lvl.key && !this.cfg.lvl.isBoss) {
        const isNew = !p.cards[this.cfg.lvl.key]; p.cards[this.cfg.lvl.key] = Date.now();
        save();
        setTimeout(() => { Music.jingle('win'); FX.confetti(140); const m = modal(h('div.factcard', isNew ? h('div.newtag', T('newCard')) : null, h('div.fword', t.letters.map(x => h('span', x))), h('p', tr(t.info))), { onClose: () => { Voice.stop(); this.next(); } }); Voice.say(tr(t.info)); }, 700);
        return;
      }
      setTimeout(() => this.next(), t.type === 'ldiv' || t.type === 'col' ? 1300 : 900);
    } else {
      this.attempts++; this.mistakes++; this.combo = 0; Snd.bad(); if (el) FX.shake(el);
      this.res[this.idx] = false;
      this.recordSkill(false); this.recordMistake(); this.updCombo();
      if (this.cfg.mode === 'boss') { this.bossHit(); if (this.locked) return; }
      if (this.attempts >= 2) {
        this.locked = true;
        this.widget.reveal && this.widget.reveal();
        this.say(T('answerWas', this.widget.answerText ? this.widget.answerText() : ''), 'sad');
        const nb = h('button.btn.big.go.nextbtn', { onclick: () => { nb.remove(); this.next(); } }, T('next') + ' ➡');
        $('.card').append(nb);
        if (t.hint) $('.card').append(h('div.hintbox', '💡 ' + tr(t.hint)));
      } else {
        this.say(tr(pick(PHRASES.bad)) + (t.hint ? '' : ''), 'sad');
        setTimeout(() => { $$('.field.bad').forEach(f => { if (!f.disabled) f.classList.remove('bad'); }); $$('.choice.bad').forEach(b => b.classList.remove('bad')); }, 900);
      }
    }
  },
  recordSkill(ok) {
    const p = P(); const sk = this.task.skill || 'word';
    p.stats.answered++; if (ok) p.stats.correct++;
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
  updCombo() { const c = $('#combo'); if (c) { c.textContent = this.combo >= 2 ? `🔥 ${this.combo} ${T('combo')}` : ''; if (this.combo >= 2) FX.pop(c); } },
  bossDamage() { this.bossHP--; const upd = () => { const hp = $('#hp'); if (hp) hp.style.width = (100 * Math.max(0, this.bossHP) / this.cfg.tasks.length) + '%'; Snd.hit(); }; if (window.THREE) Stage3D.shoot(upd); else upd(); if (this.bossHP <= 0 && window.THREE) setTimeout(() => Stage3D.monsterDie(), 600); },
  bossHit() {
    this.hearts--; const hs = $('#hearts'); if (hs) { hs.textContent = '❤️'.repeat(Math.max(0, this.hearts)) + '🖤'.repeat(Math.max(0, (this.cfg.hearts) - Math.max(0, this.hearts))); FX.shake(hs); }
    if (window.THREE) Stage3D.monsterAttack(() => Snd.hit());
    if (this.hearts <= 0) { this.locked = true; setTimeout(() => this.finish(false), 900); }
  },
  next() {
    if (this.idx >= this.cfg.tasks.length - 1) return this.finish(true);
    this.idx++; this.render();
  },
  showHint() {
    const t = this.task; Snd.click();
    const generic = { order: HINTS.order, col: HINTS.col, ldiv: HINTS.ldiv, qr: HINTS.rem, cmp: HINTS.compare, time: HINTS.time, eq: HINTS.eqAdd };
    const hint = t.hint || generic[t.type] || L('Masalani diqqat bilan o‘qing: nima ma’lum va nimani topish kerak?', 'Прочитай задачу внимательно: что известно и что нужно найти?');
    this.say('💡 ' + tr(hint));
  },
  listen() {
    const { main, extra } = this.promptOf(this.task);
    const d = Voice.say(main, extra, { force: true });
    if (!d) { toast('🔇 ' + T('noVoice')); Screens.settings(); } else if (window.THREE) Stage3D.talk(d);
  },
  quit() { this.active = false; Voice.stop(); const l = this.cfg.lvl; if (l.chapter && !l.isFinal) Screens.station(l.chapter); else Screens.map(); },
  finish(completed) {
    this.active = false;
    const p = P(); const cfg = this.cfg; const l = cfg.lvl; const key = l.key;
    p.stats.time += Math.round((Date.now() - this.t0) / 1000);
    const total = cfg.tasks.length;
    let stars = this.mistakes <= 1 ? 3 : this.mistakes <= 3 ? 2 : 1;
    const boss = cfg.mode === 'boss';
    const win = boss ? completed && this.hearts > 0 : true;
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
      if (boss) rewards.push(h('div.rw', '🏆 ' + tr(l.title)));
      if (l.isFinal) rewards.push(h('div.rw', '🎓 ' + T('finalTest')));
    } else { const st = p.lessons[key] || (p.lessons[key] = { stars: 0, plays: 0 }); st.plays = (st.plays || 0) + 1; }
    addXP(xp);
    save();
    checkBadges().forEach(b => rewards.push(h('div.rw', b.e + ' ' + tr(b.n))));
    const idx = LEVELS.indexOf(l); const nxt = LEVELS[idx + 1];
    Screens.results({
      lvl: l, boss, win: boss ? win : undefined, stars, coins: this.coins, xp, correct: this.correct, total, mistakes: this.mistakes, rewards,
      again: () => l.key === 'mistakes' ? startMistakes() : boss ? bossIntro(l) : startLesson(l),
      next: win && nxt && cfg.mode !== 'mistakes' ? () => { if (nxt.isBoss) { Screens.station(l.chapter); setTimeout(() => bossIntro(nxt), 200); } else if (nxt.chapter !== l.chapter && l.chapter) { Screens.station(nxt.chapter); } else startLesson(nxt); } : null,
      back: () => (l.chapter ? Screens.station(l.chapter) : Screens.map()),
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
  Voice.init(); buildLevels();
  document.addEventListener('pointerdown', () => { Snd.init(); if (Music.on && !Music._started) { Music._started = true; const c = Screens.current; Music.play(Play.active ? (Play.cfg.mode === 'boss' ? 'boss' : 'play') : 'map'); } }, { once: true });
  if (Store.data.current && P()) onLogin(); else Screens.profiles();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { });
});
