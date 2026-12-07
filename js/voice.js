/* Ovoz: 1) audio/uz/, audio/ru/ — neyron ovoz kliplari (har bir gap alohida mp3, index.json — kalitlar ro‘yxati)
         2) bo‘lmasa — brauzerning eng tabiiy ovozi (Edge: “Madina/Sardor Online (Natural)”, ruscha — deyarli hamma joyda) */
'use strict';
const Voice = {
  packs: {}, loading: {}, voices: [], cur: null, on: true,
  key(text) { const s = String(text).replace(/\s+/g, ' ').trim(); let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return 'v' + h.toString(36); },
  init() {
    if ('speechSynthesis' in window) { const load = () => { this.voices = speechSynthesis.getVoices(); }; load(); speechSynthesis.onvoiceschanged = load; }
    this.loadPack(I18N.lang);
  },
  /* audio/<til>/index.json — tayyor kliplar kalitlari; har bir klip alohida mp3 (audio/<til>/<kalit>.mp3) */
  loadPack(lang) {
    if (this.packs[lang] || this.loading[lang] || !location.protocol.startsWith('http')) return;
    this.loading[lang] = fetch(`audio/${lang}/index.json`).then(r => r.ok ? r.json() : null).then(j => { if (Array.isArray(j) && j.length) this.packs[lang] = new Set(j); }).catch(() => { });
  },
  hasPack() { return !!this.packs[I18N.lang] && this.on; },
  best(lang) {
    const L = lang === 'ru' ? 'ru' : 'uz';
    const cand = this.voices.filter(v => v.lang && v.lang.toLowerCase().replace('_', '-').startsWith(L));
    const score = v => (/natural|online|neural/i.test(v.name) ? 10 : 0) + (/google/i.test(v.name) ? 5 : 0) + (/madina|svetlana|dariya|milena/i.test(v.name) ? 2 : 0) + (v.localService ? 0 : 1);
    return cand.sort((a, b) => score(b) - score(a))[0] || null;
  },
  can() { return !!(this.packs[I18N.lang] || this.best(I18N.lang)); },
  stop() { this.tok = (this.tok || 0) + 1; if (this.cur) { this.cur.pause(); this.cur = null; } if ('speechSynthesis' in window) speechSynthesis.cancel(); Music.duck(false); },
  speakable(s) {
    return String(s).replace(/□/g, I18N.lang === 'ru' ? ' окошко ' : ' katakcha ').replace(/ · /g, I18N.lang === 'ru' ? ' умножить на ' : ' karra ')
      .replace(/ : /g, I18N.lang === 'ru' ? ' разделить на ' : ' bo‘lingan ').replace(/ − /g, I18N.lang === 'ru' ? ' минус ' : ' ayirish ').replace(/ = \?/g, '').replace(/(\d)[   ](?=\d{3}\b)/g, '$1');
  },
  /* main — paketda bo‘lishi mumkin bo‘lgan matn; extra — faqat brauzer ovozi uchun (masalan, ifoda) */
  say(main, extra, opts = {}) {
    if (!this.on && !opts.force) return 0;
    this.stop();
    const pack = this.packs[I18N.lang]; const k = this.key(main);
    if (pack && pack.has(k)) {
      /* bitta umumiy <audio> (iOS’da birinchi bosishda “ochiladi”); klip blob sifatida olinadi — SW keshidan oflayn ham ishlaydi */
      const a = this.el || (this.el = new Audio()); const tok = this.tok = (this.tok || 0) + 1; this.cur = a; Music.duck(true);
      a.onended = a.onerror = () => { if (tok === this.tok) { Music.duck(false); this.cur = null; } };
      fetch(`audio/${I18N.lang}/${k}.mp3`).then(r => r.ok ? r.blob() : Promise.reject()).then(b => { if (tok !== this.tok) return; if (this.url) URL.revokeObjectURL(this.url); this.url = URL.createObjectURL(b); a.src = this.url; a.volume = 1; return a.play(); }).catch(() => { if (tok === this.tok) Music.duck(false); });
      return Math.max(.9, this.speakable(main).length / 14);
    }
    if (opts.packOnly) return 0;
    const v = this.best(I18N.lang); if (!v || !('speechSynthesis' in window)) return 0;
    const u = new SpeechSynthesisUtterance(this.speakable(main + (extra ? '. ' + extra : '')));
    u.voice = v; u.lang = v.lang; u.rate = I18N.lang === 'ru' ? 1 : .95; u.pitch = 1.15;
    Music.duck(true); u.onend = () => Music.duck(false); u.onerror = () => Music.duck(false);
    speechSynthesis.speak(u);
    return Math.max(1.2, (main.length + (extra || '').length) / 13);
  },
};

/* Ovozlashtiriladigan barcha matnlar (Colab skripti uchun) — o‘yindagi gaplar bilan aynan bir xil */
const VOICE_WELCOME = L('Salom! Men Bo‘tajonman. Afrosiyob poyezdida O‘zbekiston bo‘ylab matematik sayohatga chiqamiz!', 'Привет! Я верблюжонок Ботажон. На поезде «Афросиаб» отправимся в математическое путешествие по Узбекистану!');
const VOICE_MISC = [
  L('Sirli so‘zni topamiz! Har bir misol bitta harfni ochadi.', 'Найдём тайное слово! Каждый пример открывает одну букву.'),
  L('Yangi daraja! Sen tobora kuchliroq matematik bo‘lyapsan!', 'Новый уровень! Ты становишься всё сильнее!'),
  L('Darsdan keyin dam olamizmi? Bu o‘yinlarda ham tanga yig‘ish mumkin!', 'Отдохнём после урока? В этих играх тоже можно заработать монеты!'),
  L('Masalani diqqat bilan o‘qing: nima ma’lum va nimani topish kerak?', 'Прочитай задачу внимательно: что известно и что нужно найти?'),
  L('Sandiqni och! Bugungi sovg‘ang tayyor.', 'Открой сундук! Твой сегодняшний подарок готов.'),
  L('Har bir dars — yangi yulduzlar va tangalar!', 'Каждый урок — новые звёзды и монеты!'),
  L('Sirli so‘zlarni topib, albomni to‘ldir!', 'Разгадывай тайные слова и собирай альбом!'),
  L('Do‘konda yangi qahramonlar seni kutmoqda!', 'В магазине тебя ждут новые герои!'),
  L('Bugun yana bir bekatga yetib boramizmi?', 'Доедем сегодня до новой станции?'),
  L('Barmog‘ing bilan xaritani sur va bekatni bos!', 'Двигай карту пальцем и нажимай на станцию!'),
];
function collectVoiceLines() {
  /* uslublar: cheer — quvnoq maqtov; warm — iliq dalda; read — topshiriqni aniq, xotirjam-quvnoq o‘qish; story — hikoya ohangi */
  const out = { uz: new Map(), ru: new Map() };
  const add = (x, st = 'read') => { if (!x) return; if (typeof x === 'object' && x.uz) { if (!out.uz.has(x.uz)) out.uz.set(x.uz, st); if (x.ru && !out.ru.has(x.ru)) out.ru.set(x.ru, st); } };
  add(VOICE_WELCOME, 'cheer'); VOICE_MISC.forEach(x => add(x, 'cheer'));
  ['ok', 'okAfter', 'combo3', 'combo5', 'combo10', 'start', 'res3', 'res2'].forEach(k => PHRASES[k].forEach(x => add(x, 'cheer')));
  ['bad', 'bad2', 'reveal', 'res1'].forEach(k => PHRASES[k].forEach(x => add(x, 'warm')));
  Object.values(HINTS).forEach(x => add(x, 'read'));
  ['levelDone', 'greatJob', 'bossWin', 'noMistakes', 'newRecord', 'chapterDone'].forEach(k => add(UI[k], 'cheer'));
  ['tryAgainStep', 'bossHelp', 'bossHelped', 'bossLose', 'gameOver'].forEach(k => add(UI[k], 'warm'));
  ['compute', 'compare', 'solveEq', 'colCalc', 'longDiv', 'remDiv', 'whatTime', 'tapOrderAsc', 'tapOrderDesc', 'qDigit', 'pickAll'].forEach(k => add(UI[k], 'read'));
  const addTask = t => {
    if (t.cipherSpec) { add(t.cipherSpec.q); add(t.cipherSpec.info, 'story'); add(t.cipherSpec.hint); return; }
    add(t.q); add(t.hint); add(t.info, 'story');
  };
  CHAPTERS.forEach(c => {
    add(c.intro, 'story'); add(c.post, 'story');
    add({ uz: UI.bossIntro.uz.replace('{0}', c.boss.name.uz), ru: UI.bossIntro.ru.replace('{0}', c.boss.name.ru) }, 'story');
    c.lessons.forEach(l => l.tasks.forEach(addTask)); (c.boss.tasks || []).forEach(addTask);
  });
  add({ uz: UI.bossIntro.uz.replace('{0}', FINAL.name.uz), ru: UI.bossIntro.ru.replace('{0}', FINAL.name.ru) }, 'story');
  ['testA', 'testB', 'testD'].forEach(k => FINAL[k].forEach(addTask));
  return { uz: [...out.uz], ru: [...out.ru] };
}
