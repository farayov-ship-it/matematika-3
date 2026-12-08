/* Dev bilan olishuv sahnasi (chizilgan, 2D): Bo‘taloq va dev — SVG qahramonlar, harakatlar Web Animations orqali.
   Eski 3D sahna bilan bir xil interfeys: mount, setMood, talk, setTyping, shoot, monsterAttack, monsterDie. */
const Stage3D = (() => {
  let root = null, hero = null, boss = null, mood = 'idle', talkUntil = 0, timer = 0, dead = false, mode = 'solo', typing = false;
  const TORSO = { '👹': '#4FA8E8', '👺': '#6B3E1D', '🐲': '#E8553A', '🐺': '#8E9AB5', '🐻': '#A06B36', '🦂': '#5A3F96', '🌪️': '#9AA7C7', '🌶️': '#E8372C', '☃️': '#FFFFFF', '🧙': '#5B3FBF', '🐉': '#2E9E6A' };
  const calm = () => document.documentElement.classList.contains('calm') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* devning to‘liq gavdasi: bosh — PICS.AV dagi yuz, tana va oyoq-qo‘llar qo‘shiladi */
  function bossSVG(e) {
    const raw = (PICS.AV[e] || PICS.AV['👹']).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '').replace(/^<circle cx="60" cy="60" r="60"[^>]*\/>/, '');
    const c = TORSO[e] || '#4FA8E8', legless = e === '🌪️' || e === '🌶️';
    const body = legless ? '' : `<path d="M30 150 C10 150 6 176 16 186" stroke="${c}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M110 150 C130 150 134 176 124 186" stroke="${c}" stroke-width="16" fill="none" stroke-linecap="round"/><circle cx="15" cy="188" r="10" fill="${c}"/><circle cx="125" cy="188" r="10" fill="${c}"/><circle cx="15" cy="188" r="10" fill="#000" opacity=".18"/><circle cx="125" cy="188" r="10" fill="#000" opacity=".18"/>
      <rect x="40" y="196" width="24" height="34" rx="11" fill="${c}"/><rect x="76" y="196" width="24" height="34" rx="11" fill="${c}"/><path d="M36 222 h30 v4 a8 8 0 0 1 -8 8 h-14 a8 8 0 0 1 -8 -8Z M74 222 h30 v4 a8 8 0 0 1 -8 8 h-14 a8 8 0 0 1 -8 -8Z" fill="#000" opacity=".35"/>
      <ellipse cx="70" cy="168" rx="46" ry="44" fill="${c}"/><ellipse cx="70" cy="178" rx="28" ry="26" fill="#fff" opacity=".2"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 240" class="bossfig" aria-hidden="true"><ellipse cx="70" cy="232" rx="52" ry="7" fill="#000" opacity=".22"/>${body}<g transform="translate(${legless ? -2 : 4} ${legless ? 70 : 8}) scale(${legless ? 1.2 : 1.1})">${raw}</g></svg>`;
  }
  const heroHTML = m => mascotSVG(m === 'help' ? 'happy' : m);
  function drawHero(m) { if (hero && hero._m !== m) { hero._m = m; hero.innerHTML = heroHTML(m); } }
  function tick() {
    if (!root || !root.isConnected) { clearInterval(timer); timer = 0; return; }
    const now = Date.now();
    if (now < talkUntil) drawHero(hero._m === 'talk' ? (mood === 'happy' ? 'happy' : 'idle') : 'talk');
    else if (mood === 'idle' && Math.random() < .12) { drawHero('blink'); setTimeout(() => { if (mood === 'idle' && Date.now() >= talkUntil) drawHero('idle'); }, 160); }
    else drawHero(mood);
  }
  function mount(el, m = 'solo', monsterEmoji) {
    mode = m; dead = false; mood = 'idle'; talkUntil = 0; el.innerHTML = '';
    root = document.createElement('div'); root.className = 'stage2d ' + m;
    hero = document.createElement('div'); hero.className = 'shero'; drawHero('idle'); root.append(hero);
    boss = null;
    if (m === 'duel') { boss = document.createElement('div'); boss.className = 'sboss'; boss.innerHTML = bossSVG(monsterEmoji); root.append(boss); }
    el.append(root); clearInterval(timer); timer = setInterval(tick, 170);
    return true;
  }
  function setMood(m) { mood = m === 'sad' ? 'think' : m === 'cheer' || m === 'help' ? 'happy' : m || 'idle'; if (Date.now() >= talkUntil) drawHero(mood); if (mood === 'happy' && hero && !calm()) hero.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-14%)' }, { transform: 'translateY(0)' }], { duration: 420, easing: 'cubic-bezier(.3,1.6,.5,1)' }); if (mood === 'happy') setTimeout(() => { if (mood === 'happy') { mood = 'idle'; } }, 1600); }
  function talk(sec) { talkUntil = Date.now() + Math.min(12, sec) * 1000; }
  function setTyping(v) { typing = v; if (hero) hero.classList.toggle('typing', !!v); }
  function burst(xPct, yPct, colors, n = 12) {
    if (!root || calm()) return;
    for (let i = 0; i < n; i++) { const s = document.createElement('i'); s.className = 'sspark'; s.style.cssText = `left:${xPct}%;top:${yPct}%;background:${colors[i % colors.length]}`; root.append(s); const a = Math.random() * 6.28, d = 30 + Math.random() * 60;
      s.animate([{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d}px)) scale(.2)`, opacity: 0 }], { duration: 520 + Math.random() * 260, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => s.remove(); }
  }
  function orb(fromHero, onHit) {
    if (!root || !boss) { onHit && onHit(); return; }
    const o = document.createElement('i'); o.className = 'sorb ' + (fromHero ? 'good' : 'bad'); o.innerHTML = fromHero ? '<svg viewBox="0 0 40 40"><path d="M20 2 l5.200 11.600 12.600 1.400 -9.400 8.600 2.600 12.400 -11 -6.400 -11 6.400 2.600 -12.400 -9.400 -8.600 12.600 -1.400Z" fill="#FFD43B" stroke="#fff" stroke-width="2.500" stroke-linejoin="round"/></svg>' : '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="#6B2FA8"/><circle cx="20" cy="20" r="9" fill="#B06BFF"/><circle cx="15" cy="15" r="3.500" fill="#fff" opacity=".7"/></svg>';
    root.append(o); const a = fromHero ? ['24%', '76%'] : ['76%', '24%'];
    const an = o.animate([{ left: a[0], top: '52%', transform: 'translate(-50%,-50%) scale(.5) rotate(0deg)' }, { left: '50%', top: '26%', transform: 'translate(-50%,-50%) scale(1.15) rotate(260deg)', offset: .5 }, { left: a[1], top: '50%', transform: 'translate(-50%,-50%) scale(1) rotate(520deg)' }], { duration: calm() ? 1 : 480, easing: 'linear' });
    an.onfinish = () => { o.remove(); const t = fromHero ? boss : hero; if (t && !calm()) { t.animate([{ transform: 'translateX(0)', filter: 'brightness(1)' }, { transform: `translateX(${fromHero ? 10 : -10}px) rotate(${fromHero ? 5 : -5}deg)`, filter: 'brightness(1.9)' }, { transform: `translateX(${fromHero ? -6 : 6}px)`, filter: 'brightness(1)' }, { transform: 'translateX(0)' }], { duration: 380 }); } burst(fromHero ? 76 : 24, 50, fromHero ? ['#FFD43B', '#fff', '#FF8FC0'] : ['#B06BFF', '#6B2FA8', '#fff']); onHit && onHit(); };
  }
  function shoot(cb) { setMood('happy'); if (hero && !calm()) hero.animate([{ transform: 'translateX(0) rotate(0)' }, { transform: 'translateX(-8px) rotate(-6deg)', offset: .3 }, { transform: 'translateX(14px) rotate(6deg)', offset: .6 }, { transform: 'translateX(0) rotate(0)' }], { duration: 420 }); setTimeout(() => orb(true, cb), 140); }
  function monsterAttack(onHit) {
    if (!boss || dead) { onHit && onHit(); return; }
    if (!calm()) boss.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.12) translateY(-4%)', offset: .45 }, { transform: 'scale(1) translateX(-9%)', offset: .7 }, { transform: 'scale(1)' }], { duration: 620, easing: 'ease-in-out' });
    setTimeout(() => orb(false, () => { mood = 'think'; drawHero('think'); setTimeout(() => { if (mood === 'think') mood = 'idle'; }, 1400); onHit && onHit(); }), calm() ? 0 : 380);
  }
  function monsterDie() {
    if (!boss || dead) return; dead = true; burst(76, 48, ['#FFD43B', '#fff', '#FF8FC0', '#6FF0FF'], 22);
    const an = boss.animate([{ transform: 'scale(1) rotate(0)', opacity: 1 }, { transform: 'scale(1.15) rotate(-12deg)', opacity: 1, offset: .25 }, { transform: 'scale(.1) rotate(540deg) translateY(-40%)', opacity: 0 }], { duration: calm() ? 1 : 950, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'forwards' });
    an.onfinish = () => { burst(76, 40, ['#FFD43B', '#fff'], 14); mood = 'happy'; drawHero('happy'); };
  }
  return { mount, setMood, talk, setTyping, shoot, monsterAttack, monsterDie, resize() { }, sprite: m => mascotURL(m), bake() { return {}; }, get ok() { return true; } };
})();
