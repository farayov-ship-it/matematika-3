/* Arcade mini-games */
const Arcade = {
  timer: null,
  stop() { clearInterval(this.timer); this.timer = null; Play.active = false; if (typeof PlayOk === 'function') Play.okPressed = PlayOk; },
  menu() {
    this.stop();
    const p = P();
    const games = [
      ['sprint', '⚡', 'sprintD', () => this.sprint()], ['race', '🚂', 'raceD', () => this.race()], ['shopGame', '🛒', 'shopGameD', () => this.market()],
      ['balloons', '🎈', 'balloonsD', () => this.balloons()], ['clockGame', '⏰', 'clockGameD', () => this.clocks()],
    ];
    screen('arcade', topbar(p, T('arcadeTitle')),
      mascot(tr(L('Darsdan keyin dam olamizmi? Bu o‘yinlarda ham tanga yig‘ish mumkin!', 'Отдохнём после урока? В этих играх тоже можно заработать монеты!'))),
      h('div.agrid', games.map(([k, e, d, fn]) => h('button.agame', { onclick: () => { Snd.click(); fn(); } }, h('div.ae', { html: ico(e, 72) }), h('b', T(k)), h('small', T(d)), h('div.abest', '🏆 ' + T('best') + ': ' + (p.best[k === 'shopGame' ? 'market' : k === 'clockGame' ? 'clock' : k] || 0))))),
      h('div.spacer'), bottomNav('games'));
  },
  skillsUnlocked() {
    const p = P(); const set = new Set(['add100', 'tab', 'divtab']);
    LEVELS.forEach(l => { if (!l.isBoss && p.lessons[l.key] && p.lessons[l.key].done) l.skills.forEach(s => set.add(s)); });
    return [...set].filter(s => !['word', 'money', 'time', 'perim', 'length', 'pv', 'readwrite', 'round', 'compare', 'roman'].includes(s) || s === 'length');
  },
  hud(id, title) {
    return h('div.ahud', h('button.btn.round', { onclick: () => { this.stop(); this.menu(); } }, '✖'), h('b', title), h('div.pill', '⏱ ', h('b#atime', '60')), h('div.pill', '⭐ ', h('b#ascore', '0')));
  },
  runTimer(sec, onEnd) {
    let left = sec; const tEl = () => $('#atime');
    tEl().textContent = left;
    this.timer = setInterval(() => { left--; if (tEl()) tEl().textContent = left; if (left <= 5 && left > 0) Snd.tone(880, .05, 'square', .05); if (left <= 0) { this.stop(); onEnd(); } }, 1000);
  },
  over(key, score) {
    quest('arcade', 1);
    const p = P(); const prev = p.best[key] || 0; const rec = score > prev; if (rec) p.best[key] = score; else if (!(key in p.best)) p.best[key] = score;
    const coins = Math.min(80, score * 2); addCoins(coins); p.stats.time += 60; save(); checkBadges();
    Snd.win(); if (rec) FX.confetti(140);
    const m = modal(h('div.center', h('h2', T('gameOver')), h('div.bigemoji', rec ? '🏆' : '⭐'), h('h1', String(score)), rec ? h('div.newtag', T('newRecord')) : h('small', T('best') + ': ' + prev), h('div.reward', '+' + coins + ' 🪙'),
      h('div.btnrow', h('button.btn.big.go', { onclick: () => { m.close(); this[key === 'market' ? 'market' : key === 'clock' ? 'clocks' : key](); } }, '🔄 ' + T('again')), h('button.btn.big', { onclick: () => { m.close(); this.menu(); } }, T('back')))), { sticky: true });
  },

  /* 1. sprint */
  sprint() {
    const skills = this.skillsUnlocked(); let score = 0, task;
    const area = h('div.sprintarea');
    const s = screen('arcadeplay', this.hud('sprint', T('sprint')), area, Keypad(() => ok()));
    Play.active = true;
    Play.okPressed = () => ok();
    const nextT = () => {
      Fields.reset(); area.innerHTML = '';
      do { task = genFor(skills); } while (!['num', 'eq'].includes(task.type) || task.q);
      const f = Fields.make({ max: 7 });
      area.append(h('div.ansrow.big', task.type === 'eq' ? h('span.expr.inl', prettyExprKeepEq(task.expr.replace('□', '?'))) : h('span.expr.inl', prettyExpr(task.expr)), h('span.eqs', task.type === 'eq' ? '? =' : '='), f));
    };
    const ok = () => {
      const f = Fields.active; if (!f || f.value === '') return;
      if (+f.value === task.a) { score++; Snd.ok(); FX.stars(f); $('#ascore').textContent = score; nextT(); }
      else { Snd.bad(); FX.shake(f); f.classList.add('bad'); setTimeout(nextT, 500); }
    };
    nextT(); this.runTimer(60, () => this.over('sprint', score));
  },

  /* 2. compare race */
  race() {
    let score = 0, pos = 0, task;
    const track = h('div.track', h('div.rtrain#rtrain.svgtr', { html: ico((TRAINS.find(t => t.id === P().train) || TRAINS[0]).e, 64) }), h('div.flag', { html: ico('🏁', 46) }));
    const area = h('div.racearea');
    screen('arcadeplay', this.hud('race', T('race')), track, area);
    const nextT = () => {
      task = Math.random() < .5 ? GEN.compare() : mkCmp(...(() => { const a = rnd(2, 9), b = rnd(2, 9), c = rnd(2, 9), d = rnd(2, 9); return [`${a} · ${b}`, `${c} · ${d}`]; })(), 'tab');
      area.innerHTML = '';
      area.append(h('div.cmprow', h('div.cmpside', /[+·:]/.test(task.l) ? prettyExpr(task.l) : task.l), h('div.cmpslot', '?'), h('div.cmpside', /[+·:]/.test(task.r) ? prettyExpr(task.r) : task.r)),
        h('div.cmpbtns', ['<', '=', '>'].map(sg => h('button.cmpbtn', { onclick: e => { if (sg === task.a) { score++; pos = Math.min(100, pos + 6); Snd.ok(); } else { pos = Math.max(0, pos - 4); Snd.bad(); FX.shake(e.currentTarget); } $('#ascore').textContent = score; $('#rtrain').style.left = `calc(${pos}% - ${pos * .5}px)`; if (pos >= 100) { this.stop(); this.over('race', score + 5); return; } nextT(); } }, sg))));
    };
    nextT(); this.runTimer(60, () => this.over('race', score));
  },

  /* 3. market: pay exact sum */
  market() {
    let score = 0, price = 0, paid = 0;
    const goods = [['🍉', L('Tarvuz', 'Арбуз')], ['🍞', L('Non', 'Лепёшка')], ['🧸', L('O‘yinchoq', 'Игрушка')], ['📒', L('Albom', 'Альбом')], ['⚽', L('To‘p', 'Мяч')], ['🖍️', L('Bo‘yoqlar', 'Краски')], ['🍯', L('Asal', 'Мёд')], ['🎒', L('Ryukzak', 'Рюкзак')], ['🧢', L('Kepka', 'Кепка')], ['📚', L('Kitoblar', 'Книги')]];
    const notes = [1000, 2000, 5000, 10000, 20000, 50000, 100000];
    const area = h('div.marketarea');
    screen('arcadeplay', this.hud('market', T('shopGame')), area);
    const nextT = () => {
      const g = pick(goods); price = rnd(2, 150) * 1000; paid = 0; area.innerHTML = '';
      const paidEl = h('b', '0');
      const tray = h('div.tray');
      area.append(h('div.good', h('div.ge', g[0]), h('div', h('b', tr(g[1])), h('div.price', T('price') + ': ' + fmt(price) + ' so‘m'))),
        h('div.paidrow', T('paid') + ': ', paidEl, ' so‘m'), tray,
        h('div.notebtns', notes.map(v => h('button.notebtn', { 'data-v': v, onclick: e => { paid += v; paidEl.textContent = fmt(paid); tray.append(h('span.mininote', { 'data-v': v }, fmt(v))); Snd.coin(); FX.pop(e.currentTarget); } }, fmt(v)))),
        h('div.btnrow', h('button.btn', { onclick: () => { paid = 0; paidEl.textContent = '0'; tray.innerHTML = ''; } }, '🧹 ' + T('clear')),
          h('button.btn.big.go', { onclick: e => { if (paid === price) { score++; $('#ascore').textContent = score; Snd.win(); FX.confetti(40); nextT(); } else { Snd.bad(); FX.shake(e.currentTarget); toast(paid > price ? tr(L('Ko‘p to‘ladingiz!', 'Слишком много!')) : tr(L('Yetmayapti!', 'Не хватает!'))); } } }, '💵 ' + T('pay'))));
    };
    nextT(); this.runTimer(90, () => this.over('market', score)); $('#atime').textContent = 90;
  },

  /* 4. balloons */
  balloons() {
    let score = 0;
    const rules = [
      [L('7 ga bo‘linadigan sonlar', 'Числа, которые делятся на 7'), n => n % 7 === 0, () => rnd(10, 99)],
      [L('Yaxlit sonlar', 'Круглые числа'), n => n % 10 === 0, () => Math.random() < .45 ? rnd(1, 99) * 10 : rnd(11, 999)],
      [L('Juft sonlar', 'Чётные числа'), n => n % 2 === 0, () => rnd(10, 999)],
      [L('9 ga bo‘linadigan sonlar', 'Числа, которые делятся на 9'), n => n % 9 === 0, () => rnd(10, 99)],
      [L('1 000 dan katta sonlar', 'Числа больше 1 000'), n => n > 1000, () => rnd(500, 1500)],
      [L('Minglar xonasida 5 turgan sonlar', 'Числа с цифрой 5 в разряде тысяч'), n => Math.floor(n / 1000) % 10 === 5, () => Math.random() < .4 ? rnd(5000, 5999) : rnd(1000, 9999)],
      [L('8 ga bo‘lganda qoldiq 1 qoladigan sonlar', 'Числа, дающие остаток 1 при делении на 8'), n => n % 8 === 1, () => Math.random() < .4 ? 8 * rnd(1, 11) + 1 : rnd(9, 90)],
    ];
    const [rn, test, gen] = pick(rules);
    const sky = h('div.sky');
    screen('arcadeplay', this.hud('balloons', T('balloons')), h('div.rulebar', '🎯 ' + T('rule') + ': ', h('b', tr(rn))), sky);
    const cols = ['#ff006e', '#3a86ff', '#ffbe0b', '#06d6a0', '#8338ec', '#fb5607'];
    const spawn = () => {
      if (!this.timer) return;
      const n = gen(); const b = h('button.balloon', { style: { left: rnd(2, 85) + '%', background: pick(cols), animationDuration: (5 + Math.random() * 3) + 's' } }, fmt(n));
      b.onclick = () => { if (b.popped) return; b.popped = true; if (test(n)) { score++; Snd.ok(); FX.stars(b, 8); } else { score = Math.max(0, score - 1); Snd.bad(); } $('#ascore').textContent = score; b.classList.add('pop'); setTimeout(() => b.remove(), 250); };
      b.addEventListener('animationend', () => b.remove());
      sky.append(b);
    };
    this.runTimer(60, () => { clearInterval(sp); this.over('balloons', score); });
    const sp = setInterval(() => { if (!this.timer) { clearInterval(sp); return; } spawn(); }, 750);
  },

  /* 5. clocks */
  clocks() {
    let score = 0, t;
    const area = h('div.sprintarea');
    screen('arcadeplay', this.hud('clock', T('clockGame')), area, Keypad(() => ok()));
    Play.active = true; Play.okPressed = () => ok();
    let f1, f2;
    const nextT = () => {
      Fields.reset(); area.innerHTML = '';
      t = { h: rnd(1, 12), m: pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]) };
      area.append(makeVis({ k: 'clock', times: [`${t.h}:${t.m}`] }));
      f1 = Fields.make({ max: 2 }); f2 = Fields.make({ max: 2, raw: true, small: true });
      f1.onInput = () => { if (f1.value.length === 2 || +f1.value > 1) Fields.focus(f2); };
      area.append(h('div.ansrow', f1, h('span.eqs', ':'), f2));
    };
    const ok = () => {
      if (f1.value === '' || f2.value === '') { Fields.nextEmpty(); return; }
      if (+f1.value % 12 === t.h % 12 && +f2.value === t.m) { score++; Snd.ok(); FX.stars(f2); $('#ascore').textContent = score; nextT(); }
      else { Snd.bad(); FX.shake(f1); f1.classList.add('bad'); f2.classList.add('bad'); toast(`${t.h}:${String(t.m).padStart(2, '0')}`); setTimeout(nextT, 800); }
    };
    nextT(); this.runTimer(60, () => this.over('clock', score));
  },
};
const PlayOk = Play.okPressed;
