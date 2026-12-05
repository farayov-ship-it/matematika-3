/* 3D sahna: tuyacha Bo‘tajon (ikki o‘rkachli, do‘ppili) va devlar bilan jang */
'use strict';
const Stage3D = (() => {
  const T = window.THREE;
  let renderer, scene, camera, canvas, clock, running = false, raf = 0, built = false;
  let camel, monster = null, mode = 'solo', mood = 'idle', moodT = 0, talkT = 0, fx = [], monsterSpec = null;
  const mat = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .55, ...o });
  const sph = (r, c, o) => new T.Mesh(new T.SphereGeometry(r, 24, 18), mat(c, o));
  const cap = (r, l, c) => new T.Mesh(new T.CapsuleGeometry(r, l, 6, 14), mat(c));

  function makeCamel() {
    const g = new T.Group(), C = '#e0a65b', D = '#c9873e', L = '#f3cf98';
    const body = sph(1, C); body.scale.set(1.45, .95, .95); body.position.y = 1.9; g.add(body);
    const belly = sph(.9, L); belly.scale.set(1.2, .7, .8); belly.position.set(0, 1.65, .12); g.add(belly);
    [-.55, .55].forEach(x => { const h = sph(.55, D); h.scale.set(1, 1.15, .9); h.position.set(x, 2.75, 0); g.add(h); const tuft = sph(.28, '#a86a2c'); tuft.position.set(x, 3.3, 0); g.add(tuft); });
    const legs = [];
    [[-.85, .45], [.85, .45], [-.85, -.45], [.85, -.45]].forEach(([x, z]) => { const lg = new T.Group(); const l = cap(.2, 1.1, C); l.position.y = -.55; lg.add(l); const f = sph(.27, '#8d5a2b'); f.scale.set(1.2, .6, 1.3); f.position.y = -1.25; lg.add(f); lg.position.set(x, 1.55, z); g.add(lg); legs.push(lg); });
    const neck = new T.Group(); neck.position.set(1.15, 2.1, 0); g.add(neck);
    const n = cap(.3, 1.2, C); n.rotation.z = -.55; n.position.set(.35, .6, 0); neck.add(n);
    const head = new T.Group(); head.position.set(.8, 1.45, 0); neck.add(head);
    const hd = sph(.55, C); hd.scale.set(1.15, .95, .95); head.add(hd);
    const snout = sph(.42, L); snout.scale.set(1.2, .8, .9); snout.position.set(.5, -.18, 0); head.add(snout);
    [-.12, .12].forEach(z => { const ns = sph(.05, '#5a3a1a'); ns.position.set(.98, -.08, z); head.add(ns); });
    const mouth = new T.Mesh(new T.TorusGeometry(.16, .035, 6, 12, Math.PI), mat('#7a3b1d')); mouth.rotation.set(0, Math.PI / 2, Math.PI); mouth.position.set(.86, -.34, 0); head.add(mouth);
    const eyes = [];
    [-.28, .28].forEach(z => { const e = sph(.2, '#ffffff', { roughness: .2 }); e.position.set(.25, .2, z); head.add(e); const p = sph(.11, '#1d1d2b', { roughness: .1 }); p.position.set(.38, .2, z * 1.05); head.add(p); const s = sph(.035, '#ffffff', { emissive: '#ffffff' }); s.position.set(.47, .26, z * 1.05 + .03); head.add(s); eyes.push(e, p, s); });
    [-.4, .4].forEach(z => { const ear = sph(.16, D); ear.scale.set(.6, 1.2, .5); ear.position.set(-.3, .5, z); ear.rotation.x = z > 0 ? -.5 : .5; head.add(ear); });
    /* do‘ppi */
    const dop = new T.Group(); dop.position.set(-.05, .48, 0); dop.rotation.z = -.15; head.add(dop);
    const dc = new T.Mesh(new T.CylinderGeometry(.42, .46, .28, 4), mat('#1b1b2f', { roughness: .7 })); dc.rotation.y = Math.PI / 4; dop.add(dc);
    for (let i = 0; i < 4; i++) { const p = new T.Mesh(new T.ConeGeometry(.09, .2, 3), mat('#ffffff')); const a = i * Math.PI / 2; p.position.set(Math.cos(a) * .3, 0, Math.sin(a) * .3); p.rotation.y = -a; p.rotation.z = Math.PI / 2; dop.add(p); }
    const top = new T.Mesh(new T.CylinderGeometry(.3, .42, .05, 4), mat('#1b1b2f')); top.rotation.y = Math.PI / 4; top.position.y = .16; dop.add(top);
    /* dum */
    const tail = cap(.07, .6, D); tail.position.set(-1.45, 1.8, 0); tail.rotation.z = -.4; g.add(tail);
    const tt = sph(.13, '#8d5a2b'); tt.position.set(-1.62, 1.45, 0); g.add(tt);
    /* jilov (bezak) */
    const scarf = new T.Mesh(new T.TorusGeometry(.33, .07, 6, 16), mat('#e63946')); scarf.rotation.y = Math.PI / 2; scarf.rotation.z = .55; scarf.position.set(1.3, 2.4, 0); g.add(scarf);
    g.traverse(o => { if (o.isMesh) o.castShadow = true; });
    g.userData = { body, legs, neck, head, eyes, tail, mouth };
    return g;
  }
  function makeMonster(spec) {
    const g = new T.Group(); const c = spec.color, b = new T.Color(c).lerp(new T.Color('#ffffff'), .45);
    const body = sph(1.35, c, { roughness: .45 }); body.scale.set(1, 1.08, .95); body.position.y = 1.6; g.add(body);
    const belly = sph(1.05, '#' + b.getHexString()); belly.scale.set(.9, .85, .6); belly.position.set(0, 1.45, .55); g.add(belly);
    const eyes = [];
    const ec = spec.eyes === 1 ? [0] : [-.42, .42];
    ec.forEach(x => { const r = spec.eyes === 1 ? .48 : .32; const e = sph(r, '#ffffff', { roughness: .2 }); e.position.set(x, 2.15, 1.05); g.add(e); const p = sph(r * .48, '#1b1b2f'); p.position.set(x, 2.13, 1.05 + r * .7); g.add(p); const brow = new T.Mesh(new T.BoxGeometry(r * 1.8, .1, .1), mat('#1b1b2f')); brow.position.set(x, 2.15 + r + .05, 1.1); brow.rotation.z = x < 0 ? -.35 : x > 0 ? .35 : 0; g.add(brow); eyes.push(e, p); });
    const mouth = new T.Mesh(new T.CapsuleGeometry(.15, .7, 4, 10), mat('#5c1020')); mouth.rotation.z = Math.PI / 2; mouth.position.set(0, 1.45, 1.22); g.add(mouth);
    [-.3, 0, .3].forEach((x, i) => { const tth = new T.Mesh(new T.ConeGeometry(.08, .2, 4), mat('#ffffff')); tth.position.set(x, 1.6, 1.3); tth.rotation.x = Math.PI; g.add(tth); });
    for (let i = 0; i < spec.horns; i++) { const hn = new T.Mesh(new T.ConeGeometry(.2, .8, 6), mat(spec.horn || '#fff1c1')); const a = spec.horns === 1 ? 0 : (i / (spec.horns - 1) - .5) * 1.4; hn.position.set(Math.sin(a) * .9, 2.8 + Math.cos(a) * .15, 0); hn.rotation.z = -a * .8; g.add(hn); }
    if (spec.spikes) for (let i = 0; i < 5; i++) { const s = new T.Mesh(new T.ConeGeometry(.16, .45, 4), mat(spec.horn || '#ffbe0b')); s.position.set(0, 2.4 - i * .45, -1.05 - Math.sin(i / 4 * Math.PI) * .2); s.rotation.x = -1.2; g.add(s); }
    const arms = []; [-1.35, 1.35].forEach(x => { const a = cap(.22, .6, c); a.position.set(x, 1.5, .2); a.rotation.z = x < 0 ? -.6 : .6; g.add(a); arms.push(a); });
    [-.55, .55].forEach(x => { const f = sph(.36, c); f.scale.set(1.1, .55, 1.3); f.position.set(x, .25, .2); g.add(f); });
    if (spec.crown) { const cr = new T.Mesh(new T.CylinderGeometry(.5, .45, .35, 6, 1, true), mat('#ffc93c', { metalness: .6, roughness: .3, side: T.DoubleSide })); cr.position.y = 3.05; g.add(cr); }
    g.traverse(o => { if (o.isMesh) o.castShadow = true; });
    g.userData = { body, eyes, arms, mouth, flash: 0 };
    return g;
  }
  const MONSTERS = {
    '👹': { color: '#3a86ff', horns: 2, eyes: 2 }, '🐉': { color: '#2a9d8f', horns: 2, eyes: 2, spikes: true }, '👺': { color: '#d62839', horns: 1, eyes: 2 },
    '🧞': { color: '#7b2cbf', horns: 0, eyes: 2, crown: true }, '☃️': { color: '#bde0fe', horns: 2, eyes: 1, horn: '#ffffff' }, '🐗': { color: '#6d4c41', horns: 2, eyes: 2, horn: '#fff8e1' },
    '🐺': { color: '#6c757d', horns: 0, eyes: 2, spikes: true, horn: '#adb5bd' }, '🦂': { color: '#1b1b2f', horns: 3, eyes: 1, horn: '#ff006e' }, '🌪️': { color: '#495057', horns: 0, eyes: 1, spikes: true },
    '🐲': { color: '#e85d04', horns: 3, eyes: 2, spikes: true, crown: true }, '🧙': { color: '#3c096c', horns: 0, eyes: 2, crown: true },
  };

  function init() {
    if (built) return;
    canvas = document.createElement('canvas'); canvas.className = 'stage3d';
    renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.outputColorSpace = T.SRGBColorSpace; renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
    scene = new T.Scene(); camera = new T.PerspectiveCamera(30, 1, .1, 100);
    scene.add(new T.HemisphereLight('#ffffff', '#d9a066', 1.5));
    const key = new T.DirectionalLight('#ffffff', 2.2); key.position.set(3, 8, 6); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); scene.add(key);
    const rim = new T.DirectionalLight('#8fd3ff', 1.2); rim.position.set(-5, 4, -6); scene.add(rim);
    const ground = new T.Mesh(new T.CircleGeometry(9, 40), new T.ShadowMaterial({ opacity: .22 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
    camel = makeCamel(); scene.add(camel);
    clock = new T.Clock(); built = true;
  }
  function layout() {
    if (mode === 'duel') { camel.position.set(-3.2, 0, 0); camel.rotation.y = -.15; camel.scale.setScalar(.9); if (monster) { monster.position.set(3.2, 0, 0); monster.rotation.y = -.5; } camera.position.set(0, 3.6, 15); camera.lookAt(0, 1.8, 0); }
    else { camel.position.set(-.3, 0, 0); camel.rotation.y = -.5; camel.scale.setScalar(1); camera.position.set(.2, 3.4, 11.5); camera.lookAt(.1, 1.9, 0); }
  }
  function resize() { if (!canvas.parentNode) return; const w = canvas.parentNode.clientWidth || 200, h = canvas.parentNode.clientHeight || 200; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  function mount(el, m = 'solo', monsterEmoji) {
    if (!window.THREE) return false;
    init(); mode = m; el.append(canvas);
    if (monster) { scene.remove(monster); monster = null; }
    if (m === 'duel') { monsterSpec = MONSTERS[monsterEmoji] || MONSTERS['👹']; monster = makeMonster(monsterSpec); scene.add(monster); }
    layout(); resize(); requestAnimationFrame(resize);
    if (!running) { running = true; loop(); }
    return true;
  }
  function setMood(m) { mood = m; moodT = 0; }
  function talk(sec = 2) { talkT = Math.max(talkT, sec); }
  function shoot(fromCamel, onHit) {
    if (!monster) { onHit && onHit(); return; }
    const from = fromCamel ? new T.Vector3(camel.position.x + 1.6, 3, 0) : new T.Vector3(monster.position.x - 1, 2, .6);
    const to = fromCamel ? new T.Vector3(monster.position.x, 1.9, .4) : new T.Vector3(camel.position.x + .5, 2.2, 0);
    const col = fromCamel ? '#ffd166' : '#ff006e';
    const orb = new T.Mesh(new T.IcosahedronGeometry(.32, 1), new T.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 2.5 }));
    const light = new T.PointLight(col, 12, 6); orb.add(light); orb.position.copy(from); scene.add(orb);
    fx.push({ kind: 'orb', m: orb, from, to, t: 0, onHit, fromCamel });
  }
  function burst(pos, col) {
    for (let i = 0; i < 18; i++) { const m = new T.Mesh(new T.IcosahedronGeometry(.1, 0), new T.MeshBasicMaterial({ color: col, transparent: true })); m.position.copy(pos); const v = new T.Vector3((Math.random() - .5) * 6, Math.random() * 5, (Math.random() - .5) * 4); scene.add(m); fx.push({ kind: 'p', m, v, life: .7 }); }
  }
  function loop() {
    if (!running) return; raf = requestAnimationFrame(loop);
    if (!canvas.isConnected) return;
    const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime; moodT += dt; talkT = Math.max(0, talkT - dt);
    const u = camel.userData;
    /* tuyacha */
    u.body.scale.y = .95 + Math.sin(t * 2.2) * .02;
    u.neck.rotation.z = Math.sin(t * 1.3) * .05; u.tail.rotation.z = -.4 + Math.sin(t * 3) * .25;
    const blink = (t % 3.4) < .12; u.eyes.forEach((e, i) => { if (i % 3 !== 2) e.scale.y = blink ? .1 : 1; });
    u.mouth.scale.set(1, 1, 1);
    if (talkT > 0) { u.head.rotation.z = Math.sin(t * 9) * .06; u.mouth.scale.y = 1 + Math.abs(Math.sin(t * 14)) * 1.6; }
    let baseY = 0;
    if (mood === 'happy' && moodT < 1.6) { baseY = Math.abs(Math.sin(moodT * 7)) * .9 * (1 - moodT / 1.6); camel.rotation.y = (mode === 'duel' ? -.15 : -.5) + Math.sin(moodT * 4) * .3; u.legs.forEach((l, i) => l.rotation.z = Math.sin(moodT * 14 + i) * .3); }
    else if (mood === 'sad' && moodT < 2) { u.neck.rotation.z = -.35 * Math.min(1, moodT * 3); u.head.rotation.x = Math.sin(moodT * 6) * .12; }
    else { u.legs.forEach(l => l.rotation.z *= .9); }
    camel.position.y = baseY;
    /* dev */
    if (monster) {
      const m = monster.userData; monster.position.y = Math.abs(Math.sin(t * 2.4)) * .18; m.arms.forEach((a, i) => a.rotation.x = Math.sin(t * 3 + i) * .3);
      m.flash = Math.max(0, m.flash - dt * 2.5); m.body.material.emissive.set('#ffffff'); m.body.material.emissiveIntensity = m.flash * 1.2;
      if (m.hurtT > 0) { m.hurtT -= dt; monster.position.x = 3.2 + Math.sin(m.hurtT * 40) * .15 * m.hurtT * 4; monster.rotation.z = Math.sin(m.hurtT * 30) * .1; } else { monster.rotation.z = 0; }
      if (m.attackT > 0) { m.attackT -= dt; monster.position.x = 3.2 - Math.sin((1 - m.attackT / .5) * Math.PI) * 1.4; }
      if (m.dead) { monster.scale.multiplyScalar(.94); monster.rotation.y += dt * 10; }
    }
    /* effektlar */
    fx = fx.filter(f => {
      if (f.kind === 'orb') { f.t += dt * 2.2; const p = new T.Vector3().lerpVectors(f.from, f.to, Math.min(1, f.t)); p.y += Math.sin(Math.min(1, f.t) * Math.PI) * 1.6; f.m.position.copy(p); f.m.rotation.x += dt * 9;
        if (f.t >= 1) { scene.remove(f.m); burst(p, f.fromCamel ? '#ffd166' : '#ff006e'); if (f.fromCamel && monster) { monster.userData.flash = 1; monster.userData.hurtT = .45; } f.onHit && f.onHit(); return false; } return true; }
      f.life -= dt; f.v.y -= 9 * dt; f.m.position.addScaledVector(f.v, dt); f.m.material.opacity = f.life / .7; if (f.life <= 0) { scene.remove(f.m); return false; } return true;
    });
    renderer.render(scene, camera);
  }
  function monsterAttack(onHit) { if (!monster) return; monster.userData.attackT = .5; setTimeout(() => shoot(false, () => { setMood('sad'); onHit && onHit(); }), 250); }
  function monsterDie() { if (monster) monster.userData.dead = true; }
  return { mount, setMood, talk, shoot: cb => shoot(true, cb), monsterAttack, monsterDie, resize, get ok() { return !!window.THREE; } };
})();
