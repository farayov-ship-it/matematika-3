/* 3D sahna (v3 "Oltin Yo‘l"): chibi Bo‘tajon (toon + kontur), ertak bosslari, mimika rasmlarini bir marta "pishirish" */
'use strict';
const Stage3D = (() => {
  const T = window.THREE;
  const OUT = '#3A2414';
  let renderer, scene, camera, canvas, clock, running = false, built = false;
  let camel, monster = null, mode = 'solo', mood = 'idle', moodT = 0, talkT = 0, fx = [], typing = false;
  let grad = null; const matCache = {};

  /* ---------- toon kit (06 charKit) ---------- */
  function gradientMap() {
    if (grad) return grad;
    const d = new Uint8Array([90, 170, 230, 255]); grad = new T.DataTexture(d, 4, 1, T.RedFormat); grad.minFilter = grad.magFilter = T.NearestFilter; grad.needsUpdate = true; return grad;
  }
  const toon = (c, o = {}) => { const k = c + JSON.stringify(o); if (!o.unique && matCache[k]) return matCache[k]; const m = new T.MeshToonMaterial({ color: c, gradientMap: gradientMap(), ...o }); delete m.unique; if (!o.unique) matCache[k] = m; return m; };
  const outlineMat = () => matCache.__ol || (matCache.__ol = new T.MeshBasicMaterial({ color: OUT, side: T.BackSide }));
  function mesh(geo, c, o) { const m = new T.Mesh(geo, toon(c, o)); return m; }
  const sph = (r, c, o, seg = 22) => mesh(new T.SphereGeometry(r, seg, Math.round(seg * .75)), c, o);
  const cap = (r, l, c, o) => mesh(new T.CapsuleGeometry(r, l, 6, 14), c, o);
  const cyl = (r1, r2, hh, c, seg = 16, o) => mesh(new T.CylinderGeometry(r1, r2, hh, seg), c, o);
  const cone = (r, hh, c, seg = 10, o) => mesh(new T.ConeGeometry(r, hh, seg), c, o);
  function outline(g, w = .045) {
    const list = []; g.traverse(o => { if (o.isMesh && !o.userData.noOutline && !o.userData.isOutline) list.push(o); });
    list.forEach(o => { const ol = new T.Mesh(o.geometry, outlineMat()); ol.userData.isOutline = true; const s = o.geometry.boundingSphere || (o.geometry.computeBoundingSphere(), o.geometry.boundingSphere); const k = 1 + w / Math.max(.15, s.radius); ol.scale.setScalar(k); o.add(ol); });
    return g;
  }
  function dopTexture() {
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 64; const c = cv.getContext('2d');
    c.fillStyle = '#1D1A26'; c.fillRect(0, 0, 256, 64);
    c.fillStyle = '#FFFFFF';
    for (let i = 0; i < 4; i++) { const x = 32 + i * 64; c.beginPath(); c.moveTo(x - 10, 44); c.quadraticCurveTo(x - 14, 14, x + 2, 10); c.quadraticCurveTo(x + 14, 26, x + 4, 46); c.closePath(); c.fill(); c.fillRect(x - 2, 46, 4, 8); }
    const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.wrapS = T.RepeatWrapping; return t;
  }

  /* ---------- Bo‘tajon (chibi, yuzi oldinga) ---------- */
  function makeCamel() {
    const g = new T.Group(), FUR = '#DFA25A', FD = '#B97A3A', LT = '#F2D3A0';
    const body = sph(.78, FUR); body.scale.set(1.12, .92, .98); body.position.y = 1.0; g.add(body);
    const belly = sph(.6, LT); belly.scale.set(.95, .8, .5); belly.position.set(0, .92, .42); g.add(belly);
    const hump = sph(.42, FD); hump.scale.set(1, .85, .9); hump.position.set(-.05, 1.62, -.25); g.add(hump);
    const legs = [];
    [[-.42, .3], [.42, .3], [-.42, -.3], [.42, -.3]].forEach(([x, z]) => { const lg = new T.Group(); const l = cap(.17, .32, FUR); l.position.y = -.2; lg.add(l); const f = sph(.2, '#7A4B22'); f.scale.set(1.15, .55, 1.25); f.position.set(0, -.5, .03); lg.add(f); lg.position.set(x, .58, z); g.add(lg); legs.push(lg); });
    const tail = cap(.06, .32, FD); tail.position.set(0, 1.0, -.82); tail.rotation.x = .9; g.add(tail);
    const scarf = new T.Mesh(new T.TorusGeometry(.5, .13, 8, 22), toon('#1FA5B4')); scarf.rotation.x = Math.PI / 2; scarf.position.set(0, 1.58, .05); g.add(scarf);
    const knot = sph(.16, '#F2A918'); knot.position.set(.25, 1.5, .48); g.add(knot);
    const bell = sph(.12, '#E7B53C'); bell.position.set(0, 1.36, .55); g.add(bell);
    const head = new T.Group(); head.position.set(0, 2.32, .12); g.add(head);
    const hd = sph(.86, FUR, {}, 28); hd.scale.set(1.02, .95, .95); head.add(hd);
    const muzzle = sph(.5, LT); muzzle.scale.set(1.08, .72, .78); muzzle.position.set(0, -.3, .62); head.add(muzzle);
    [-.14, .14].forEach(x => { const n = sph(.055, '#5A3416', {}, 10); n.scale.set(1.3, .8, .6); n.position.set(x, -.2, 1.0); n.userData.noOutline = true; head.add(n); });
    const mouth = new T.Mesh(new T.TorusGeometry(.15, .035, 6, 14, Math.PI), toon('#6B2E14')); mouth.rotation.z = Math.PI; mouth.position.set(0, -.4, .98); mouth.userData.noOutline = true; head.add(mouth);
    const mouthO = sph(.13, '#6B2E14', {}, 12); mouthO.scale.set(1.2, .85, .5); mouthO.position.set(0, -.44, .96); mouthO.visible = false; mouthO.userData.noOutline = true; head.add(mouthO);
    const eyes = [], lids = [], brows = [], pupils = [];
    [-.34, .34].forEach(x => {
      const e = sph(.25, '#FFFFFF', {}, 18); e.scale.set(1, 1.12, .5); e.position.set(x, .12, .74); e.userData.noOutline = true; head.add(e); eyes.push(e);
      const p = sph(.15, '#1D1A26', {}, 14); p.scale.set(1, 1.1, .5); p.position.set(x, .1, .84); p.userData.noOutline = true; head.add(p); pupils.push(p);
      const s = new T.Mesh(new T.SphereGeometry(.05, 8, 6), new T.MeshBasicMaterial({ color: '#ffffff' })); s.position.set(x + .05, .17, .91); head.add(s); p.userData.spark = s;
      const lid = sph(.27, FUR, {}, 16); lid.scale.set(1.04, .2, .55); lid.position.set(x, .38, .74); lid.userData.noOutline = true; head.add(lid); lids.push(lid);
      const br = cap(.04, .22, '#5A3416'); br.rotation.z = Math.PI / 2; br.position.set(x, .5, .8); br.userData.noOutline = true; head.add(br); brows.push(br);
    });
    [-.78, .78].forEach(x => { const ear = sph(.2, FD); ear.scale.set(.55, 1, .45); ear.position.set(x, .42, -.05); ear.rotation.z = x > 0 ? -.7 : .7; head.add(ear); });
    /* Chust do‘ppisi */
    const dop = new T.Group(); dop.position.set(0, .74, -.02); dop.rotation.set(-.12, 0, .12); head.add(dop);
    const dtx = dopTexture(); const side = new T.MeshToonMaterial({ map: dtx, gradientMap: gradientMap() });
    const dc = new T.Mesh(new T.CylinderGeometry(.5, .56, .34, 4, 1, true), side); dc.rotation.y = Math.PI / 4; dop.add(dc);
    const top = new T.Mesh(new T.ConeGeometry(.5, .14, 4), toon('#1D1A26')); top.rotation.y = Math.PI / 4; top.position.y = .24; dop.add(top);
    g.userData = { body, legs, head, eyes, lids, brows, pupils, tail, mouth, mouthO };
    outline(g, .04);
    return g;
  }
  function poseCamel(c, m, t = 0) {
    const u = c.userData;
    const blink = m === 'blink' || (m !== 'happy' && m !== 'cheer' && (t % 3.6) < .12);
    let lid = blink ? 1 : .2, brL = 0, brR = 0, brY = .5, pupX = 0, pupY = 0, open = false;
    if (m === 'happy' || m === 'cheer' || m === 'help') { brY = .56; brL = .2; brR = -.2; open = true; lid = m === 'happy' ? .45 : .2; }
    else if (m === 'think' || m === 'sad') { brL = -.25; brR = -.05; brY = .54; pupX = .06; pupY = .06; lid = .45; }
    else if (m === 'talk') { open = (Math.sin(t * 14) > 0); }
    u.lids.forEach(l => { l.scale.y = .2 + lid * .9; l.position.y = .38 - lid * .18; });
    u.brows[0].rotation.x = 0; u.brows[0].position.y = brY; u.brows[1].position.y = brY + (m === 'think' ? .06 : 0);
    u.brows[0].rotation.y = 0; u.brows[0].rotation.z = Math.PI / 2 + brL; u.brows[1].rotation.z = Math.PI / 2 + brR;
    u.pupils.forEach((p, i) => { p.position.x = (i ? .34 : -.34) + pupX; p.position.y = .1 + pupY; p.userData.spark.position.set(p.position.x + .05, p.position.y + .07, .91); });
    u.mouth.visible = !open; u.mouthO.visible = open;
  }

  /* ---------- bosslar: har birining o‘z silueti (06 + 08 tuzatishlari) ---------- */
  function face(g, y, z, r = .3, gap = .42, eyesN = 2, browCol = '#1D1A26') {
    const eyes = [];
    const xs = eyesN === 1 ? [0] : [-gap, gap];
    xs.forEach(x => { const e = sph(eyesN === 1 ? r * 1.5 : r, '#FFFFFF', {}, 16); e.scale.z = .6; e.position.set(x, y, z); e.userData.noOutline = true; g.add(e); const p = sph((eyesN === 1 ? r * 1.5 : r) * .5, '#1D1A26', {}, 12); p.position.set(x, y - .02, z + r * .55); p.userData.noOutline = true; g.add(p); const b = cap(.05, r * 1.4, browCol); b.rotation.z = Math.PI / 2 + (x < 0 ? -.35 : x > 0 ? .35 : 0); b.position.set(x, y + r + .1, z + .05); b.userData.noOutline = true; g.add(b); eyes.push(e, p); });
    return eyes;
  }
  function smile(g, y, z, w = .5, col = '#5C1020') { const m = new T.Mesh(new T.TorusGeometry(w / 2, .06, 6, 14, Math.PI), toon(col)); m.rotation.z = Math.PI; m.position.set(0, y, z); m.userData.noOutline = true; g.add(m); [-w * .25, w * .25].forEach(x => { const t = cone(.07, .16, '#FFFFFF', 4); t.rotation.x = Math.PI; t.position.set(x, y - .05, z + .02); t.userData.noOutline = true; g.add(t); }); return m; }
  const BOSS = {
    dev(c) { // Ko‘k dev — shoxli dev, gurzi bilan
      const g = new T.Group(); const body = sph(1.3, c); body.scale.set(1.05, 1.15, .9); body.position.y = 1.7; g.add(body);
      const belly = sph(.9, '#BFE2FF'); belly.scale.set(1, .9, .5); belly.position.set(0, 1.55, .7); g.add(belly);
      const eyes = face(g, 2.35, 1.0); smile(g, 1.95, 1.1, .6);
      [-.6, .6].forEach(x => { const h2 = cone(.22, .8, '#FFF1C1'); h2.position.set(x, 3.05, .1); h2.rotation.z = x < 0 ? .35 : -.35; g.add(h2); });
      const arms = [-1, 1].map(s => { const a = cap(.28, .7, c); a.position.set(s * 1.4, 1.6, .2); a.rotation.z = s * .5; g.add(a); return a; });
      const club = new T.Group(); const hnd = cyl(.09, .12, 1.4, '#7A5236', 8); hnd.position.y = .7; club.add(hnd); const hd2 = sph(.38, '#8A6A4A', {}, 12); hd2.position.y = 1.5; club.add(hd2);
      club.position.set(1.75, 1.0, .5); club.rotation.z = -.4; g.add(club);
      [-.55, .55].forEach(x => { const f = sph(.4, c); f.scale.set(1.1, .5, 1.3); f.position.set(x, .22, .2); g.add(f); });
      return { g, body, eyes, arms, weapon: club };
    },
    serpent(c, heads = 1) { // Sonxo‘r ajdaho / Uch boshli ajdar — ilonsimon, qanotsiz
      const g = new T.Group(); let body = null;
      for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 1.7; const s = sph(.62 - i * .03, i % 2 ? c : new T.Color(c).offsetHSL(0, 0, .06).getStyle()); s.position.set(Math.cos(a) * 1.1, .55 + i * .05, Math.sin(a) * .7 - .3); g.add(s); if (!body) body = s; }
      const eyes = []; const necks = heads === 3 ? [-.9, 0, .9] : [0];
      necks.forEach((x, k) => {
        const nk = cap(.3, 1.3, c); nk.position.set(x * .8, 1.7, .4); nk.rotation.z = -x * .3; g.add(nk);
        const hd = new T.Group(); hd.position.set(x * 1.25, 2.6 + (k === 1 ? .3 : 0), .7); g.add(hd);
        const skull = sph(.55, c); skull.scale.set(1, .85, 1.05); hd.add(skull); const snout = sph(.36, new T.Color(c).offsetHSL(0, 0, .12).getStyle()); snout.scale.set(1.1, .7, 1); snout.position.set(0, -.12, .45); hd.add(snout);
        eyes.push(...face(hd, .18, .42, .17, .25)); smile(hd, -.2, .78, .32);
        for (let f = 0; f < 3; f++) { const fin = cone(.12, .45, '#F2A918', 4); fin.position.set(0, .45 - f * .05, -.15 - f * .25); fin.rotation.x = -.5; hd.add(fin); }
      });
      return { g, body, eyes, arms: [], weapon: null };
    },
    witch(c) { // Yalmog‘iz — bukchaygan, mis tirnoqlar, chiroqli hassa (supurgisiz)
      const g = new T.Group(); const robe = cone(1.2, 2.6, c, 14); robe.position.y = 1.3; g.add(robe); const body = robe;
      const head = new T.Group(); head.position.set(.15, 2.75, .35); g.add(head);
      const skin = sph(.62, '#B98A6A'); head.add(skin); const nose = cone(.13, .55, '#A87A5A', 8); nose.rotation.x = Math.PI / 2; nose.position.set(0, -.05, .7); head.add(nose);
      const eyes = face(head, .15, .5, .16, .24); const tooth = cone(.06, .22, '#FFFFFF', 4); tooth.rotation.x = Math.PI; tooth.position.set(.1, -.32, .55); head.add(tooth);
      for (let i = 0; i < 7; i++) { const hr = sph(.3, '#5C5C6E', {}, 10); const a = -1.2 + i * .4; hr.position.set(Math.sin(a) * .62, .35 + Math.cos(a) * .2, -.2); head.add(hr); }
      const arm = cap(.15, .7, c); arm.position.set(-.85, 1.9, .4); arm.rotation.z = .9; g.add(arm);
      for (let i = 0; i < 3; i++) { const n = cone(.04, .28, '#C87533', 4); n.position.set(-1.25 + i * .07, 1.62, .55); n.rotation.z = 2.6; g.add(n); }
      const staff = new T.Group(); const st = cyl(.06, .08, 3.2, '#5A3A22', 6); st.position.y = 1.6; staff.add(st); const lamp = sph(.24, '#FFD36B', { emissive: '#F2A918', emissiveIntensity: .6 }, 12); lamp.position.y = 3.3; staff.add(lamp);
      staff.position.set(1.2, 0, .4); staff.rotation.z = -.15; g.add(staff);
      return { g, body, eyes, arms: [arm], weapon: staff };
    },
    spice(c) { // Ziravor sehrgari — mis qumg‘on ustidagi ziravor tutuni (chiroq/salla yo‘q)
      const g = new T.Group(); const pot = new T.Group();
      const pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push(new T.Vector2(.35 + Math.sin(t * Math.PI) * .7 - t * .15, t * 1.3)); }
      const vase = new T.Mesh(new T.LatheGeometry(pts, 18), toon('#C87533')); pot.add(vase); const spout = cyl(.06, .12, .9, '#C87533', 8); spout.position.set(.75, .8, 0); spout.rotation.z = -.9; pot.add(spout); g.add(pot);
      const cols = ['#F2A918', '#D07A3E', '#E8B85A', '#B5653A']; let body = null;
      for (let i = 0; i < 6; i++) { const s = sph(.75 - i * .06, cols[i % 4]); s.position.set(Math.sin(i * 1.3) * .25, 1.7 + i * .45, 0); g.add(s); if (i === 3) body = s; }
      const eyes = face(g, 3.0, .62, .22, .3); smile(g, 2.62, .66, .42);
      const arms = [-1, 1].map(s => { const a = sph(.3, '#E8B85A'); a.scale.set(1.5, .7, .7); a.position.set(s * 1.05, 2.5, .1); g.add(a); return a; });
      return { g, body, eyes, arms, weapon: pot };
    },
    bear(c) { // Ayiq polvon — Zarafshon ayig‘i, polvon kamari
      const g = new T.Group(); const body = sph(1.25, c); body.scale.set(1.05, 1.1, .95); body.position.y = 1.55; g.add(body);
      const belly = sph(.85, '#D9B08C'); belly.scale.set(1, .95, .5); belly.position.set(0, 1.45, .72); g.add(belly);
      const belt = new T.Mesh(new T.TorusGeometry(1.2, .14, 6, 24), toon('#F2A918')); belt.rotation.x = Math.PI / 2; belt.position.y = 1.15; belt.scale.set(1.05, .95, 1); g.add(belt);
      const head = new T.Group(); head.position.set(0, 3.0, .2); g.add(head); const hd = sph(.78, c); head.add(hd);
      [-.55, .55].forEach(x => { const e = sph(.24, c); e.position.set(x, .6, -.05); head.add(e); });
      const sn = sph(.36, '#D9B08C'); sn.scale.set(1.1, .8, .8); sn.position.set(0, -.2, .62); head.add(sn); const nose = sph(.1, '#2B1D3A', {}, 10); nose.position.set(0, -.08, .9); head.add(nose);
      const eyes = face(head, .18, .62, .16, .28); smile(head, -.36, .85, .3);
      const arms = [-1, 1].map(s => { const a = cap(.3, .6, c); a.position.set(s * 1.35, 1.75, .3); a.rotation.z = s * .7; g.add(a); return a; });
      [-.55, .55].forEach(x => { const f = sph(.42, c); f.scale.set(1.1, .5, 1.3); f.position.set(x, .22, .2); g.add(f); });
      return { g, body, eyes, arms, weapon: belt };
    },
    wolf(c) { // Kulrang bo‘ri
      const g = new T.Group(); const body = sph(1.0, c); body.scale.set(1.3, .9, .85); body.position.set(0, 1.25, -.2); g.add(body);
      const head = new T.Group(); head.position.set(0, 2.35, .45); g.add(head); const hd = sph(.75, c); head.add(hd);
      const sn = cone(.4, .9, '#C9CED8', 12); sn.rotation.x = Math.PI / 2; sn.position.set(0, -.18, .75); head.add(sn); const nose = sph(.11, '#1D1A26', {}, 10); nose.position.set(0, -.16, 1.2); head.add(nose);
      [-.45, .45].forEach(x => { const ear = cone(.24, .6, c, 4); ear.position.set(x, .75, 0); ear.rotation.z = x < 0 ? .25 : -.25; head.add(ear); });
      const eyes = face(head, .2, .58, .17, .28, 2, '#2B2D42');
      const tail = cone(.3, 1.3, c, 8); tail.position.set(0, 1.4, -1.5); tail.rotation.x = -1.1; g.add(tail);
      [[-.6, .4], [.6, .4], [-.6, -.7], [.6, -.7]].forEach(([x, z]) => { const l = cap(.17, .55, c); l.position.set(x, .45, z); g.add(l); });
      return { g, body, eyes, arms: [], weapon: tail };
    },
    scorpion(c) { // Qora chayon — qum rangli qirralar
      const g = new T.Group(); const body = sph(1.0, c); body.scale.set(1.2, .55, 1.4); body.position.y = .75; g.add(body);
      const edge = new T.Mesh(new T.TorusGeometry(1.15, .08, 6, 24), toon('#E2B977')); edge.rotation.x = Math.PI / 2; edge.position.y = .75; edge.scale.set(1.05, 1.25, 1); g.add(edge);
      const eyes = face(g, 1.15, 1.25, .2, .3);
      const arms = [-1, 1].map(s => { const a = new T.Group(); const arm = cap(.15, .8, c); arm.rotation.x = Math.PI / 2; arm.position.z = .4; a.add(arm); const claw = sph(.38, c); claw.scale.set(1, .6, 1.3); claw.position.z = 1.05; a.add(claw); a.position.set(s * 1.0, .85, .9); a.rotation.y = -s * .4; g.add(a); return a; });
      let prev = null; const tail = new T.Group(); tail.position.set(0, 1.0, -1.1); g.add(tail);
      for (let i = 0; i < 5; i++) { const seg = sph(.3 - i * .02, c); seg.position.set(0, i * .42, -Math.sin(i / 4 * Math.PI) * .5); tail.add(seg); prev = seg; }
      const sting = cone(.16, .5, '#C8283A', 6); sting.position.set(0, 2.05, .25); sting.rotation.x = 2.3; tail.add(sting);
      for (let i = 0; i < 3; i++) [-1, 1].forEach(s => { const l = cap(.07, .6, c); l.position.set(s * 1.1, .4, -.4 + i * .45); l.rotation.z = s * 1.0; g.add(l); });
      return { g, body, eyes, arms, weapon: tail };
    },
    whirl(c) { // Qora quyun — ko‘zli girdob
      const g = new T.Group(); let body = null;
      for (let i = 0; i < 7; i++) { const r = .35 + i * .22; const t = new T.Mesh(new T.TorusGeometry(r, .22 + i * .02, 8, 24), toon(i % 2 ? c : new T.Color(c).offsetHSL(0, 0, .1).getStyle())); t.rotation.x = Math.PI / 2; t.position.y = .3 + i * .45; g.add(t); if (i === 4) body = t; }
      const eyes = face(g, 2.3, 1.25, .26, .45); smile(g, 1.85, 1.3, .5);
      return { g, body, eyes, arms: [], weapon: null, spin: true };
    },
    snow(c) { // Qor devi
      const r = BOSS.dev(c); r.weapon.children[1].material = toon('#FFFFFF'); return r;
    },
    sage(c) { // Sirli munajjim — to‘qima munajjim (al-Xorazmiy emas), yulduzli hassa
      const g = new T.Group(); const robe = cone(1.15, 2.8, c, 16); robe.position.y = 1.4; g.add(robe);
      for (let i = 0; i < 6; i++) { const s = sph(.07, '#F2A918', { emissive: '#F2A918', emissiveIntensity: .4 }, 8); const a = i * 1.1; s.position.set(Math.sin(a) * .8, .6 + (i % 3) * .55, Math.cos(a) * .55 + .3); g.add(s); }
      const head = sph(.55, '#C99A72'); head.position.set(0, 3.05, .1); g.add(head);
      const beard = cone(.42, .8, '#ECE6DA', 10); beard.rotation.x = Math.PI; beard.position.set(0, 2.6, .35); g.add(beard);
      const hat = cone(.6, 1.1, '#132A63', 12); hat.position.set(0, 3.75, 0); g.add(hat);
      const eyes = face(g, 3.12, .5, .13, .2);
      const staff = new T.Group(); const st = cyl(.06, .06, 3.4, '#C9842B', 6); st.position.y = 1.7; staff.add(st);
      const star = new T.Mesh(new T.OctahedronGeometry(.32), toon('#F2A918', { emissive: '#F2A918', emissiveIntensity: .5 })); star.position.y = 3.5; staff.add(star);
      staff.position.set(1.15, 0, .3); g.add(staff);
      return { g, body: robe, eyes, arms: [], weapon: staff };
    },
  };
  const MONSTERS = {
    '👹': ['dev', '#4FA8FF'], '🐉': ['serpent', '#3E9E52'], '👺': ['witch', '#7A5236'], '🧞': ['spice', '#D07A3E'], '🌶️': ['spice', '#D07A3E'], '🐗': ['bear', '#8A5A3B'], '🐻': ['bear', '#8A5A3B'],
    '🐺': ['wolf', '#7D8597'], '🦂': ['scorpion', '#3A3D52'], '🌪️': ['whirl', '#5A5E7A'], '🐲': ['serpent3', '#2E7FA0'], '☃️': ['snow', '#BDE0FE'], '🧙': ['sage', '#1F3F8F'],
  };
  function makeMonster(emoji) {
    const [kind, col] = MONSTERS[emoji] || MONSTERS['👹'];
    const r = kind === 'serpent3' ? BOSS.serpent(col, 3) : BOSS[kind](col);
    outline(r.g, .05);
    /* saffron rim light (06: tungi arenada ko‘rinsin) */
    r.g.userData = { ...r, flash: 0, hurtT: 0, attackT: 0, tellT: 0, dead: 0 };
    return r.g;
  }

  /* ---------- scene ---------- */
  function init() {
    if (built) return;
    canvas = document.createElement('canvas'); canvas.className = 'stage3d';
    renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5)); renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.toneMapping = T.NeutralToneMapping || T.ACESFilmicToneMapping;
    scene = new T.Scene(); camera = new T.PerspectiveCamera(30, 1, .1, 100);
    scene.add(new T.HemisphereLight('#FFF1DC', '#C99A66', 1.6));
    const key = new T.DirectionalLight('#FFE2B0', 2.3); key.position.set(-3, 8, 7); scene.add(key);
    const rim = new T.DirectionalLight('#FFD36B', 1.4); rim.position.set(4, 3, -6); scene.add(rim);
    const blob = new T.Mesh(new T.CircleGeometry(1, 32), new T.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .18, depthWrite: false })); blob.rotation.x = -Math.PI / 2; blob.position.y = .01; blob.scale.set(1.3, 1, 1); scene.add(blob); scene.userData.blob = blob;
    camel = makeCamel(); scene.add(camel);
    clock = new T.Clock(); built = true;
  }
  function layout() {
    const blob = scene.userData.blob;
    if (mode === 'duel') {
      camel.position.set(-3.1, 0, 0); camel.rotation.y = .35; camel.scale.setScalar(.85); blob.position.x = -3.1;
      if (monster) { monster.position.set(3.0, 0, -.3); monster.rotation.y = -.35; const b2 = scene.userData.blob2 || (scene.userData.blob2 = blob.clone()); b2.position.set(3, .01, -.3); b2.scale.set(2, 1.5, 1); scene.add(b2); }
      camera.fov = 30; camera.position.set(0, 2.9, 12.6); camera.lookAt(0, 1.55, 0);
    } else {
      camel.position.set(0, 0, 0); camel.rotation.y = .3; camel.scale.setScalar(1); blob.position.x = 0; if (scene.userData.blob2) scene.remove(scene.userData.blob2);
      camera.fov = 30; camera.position.set(.3, 2.4, 9.5); camera.lookAt(0, 1.75, 0);
    }
    camera.updateProjectionMatrix();
  }
  function resize() { if (!canvas || !canvas.parentNode) return; const w = canvas.parentNode.clientWidth || 200, h2 = canvas.parentNode.clientHeight || 200; renderer.setSize(w, h2, false); camera.aspect = w / h2; camera.updateProjectionMatrix(); }
  function mount(el, m = 'solo', monsterEmoji) {
    if (!window.THREE) return false;
    init(); mode = m; el.append(canvas);
    if (monster) { scene.remove(monster); monster = null; }
    if (m === 'duel') { monster = makeMonster(monsterEmoji); monster.userData.enterT = 1.1; scene.add(monster); }
    fx.forEach(f => scene.remove(f.m)); fx = [];
    layout(); resize(); requestAnimationFrame(resize);
    if (!running) { running = true; loop(); }
    return true;
  }
  function setMood(m) { mood = m === 'sad' ? 'think' : m; moodT = 0; }
  function talk(sec = 2) { talkT = Math.max(talkT, sec); }
  function setTyping(v) { typing = v; }
  const orbGeo = () => matCache.__orb || (matCache.__orb = new T.IcosahedronGeometry(.32, 1));
  function shoot(fromCamel, onHit) {
    if (!monster) { onHit && onHit(); return; }
    const from = fromCamel ? new T.Vector3(camel.position.x + 1, 2.4, .5) : new T.Vector3(monster.position.x - 1, 2, .6);
    const to = fromCamel ? new T.Vector3(monster.position.x, 1.9, .4) : new T.Vector3(camel.position.x + .5, 2.0, .4);
    const col = fromCamel ? '#F2A918' : '#C8283A';
    const orb = new T.Mesh(orbGeo(), new T.MeshBasicMaterial({ color: col })); orb.position.copy(from); scene.add(orb);
    fx.push({ kind: 'orb', m: orb, from, to, t: 0, onHit, fromCamel });
  }
  function burst(pos, col, n = 14, coin) {
    const geo = coin ? new T.CylinderGeometry(.14, .14, .05, 10) : new T.IcosahedronGeometry(.1, 0);
    for (let i = 0; i < n; i++) { const m = new T.Mesh(geo, new T.MeshBasicMaterial({ color: col, transparent: true })); m.position.copy(pos); const v = new T.Vector3((Math.random() - .5) * 6, Math.random() * 5 + 1, (Math.random() - .5) * 3); scene.add(m); fx.push({ kind: 'p', m, v, life: .9 }); }
  }
  function loop() {
    if (!running) return; requestAnimationFrame(loop);
    if (!canvas.isConnected) return;
    const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime; moodT += dt; talkT = Math.max(0, talkT - dt);
    const u = camel.userData;
    let m = mood; if (moodT > 2.2 && (m === 'happy' || m === 'cheer' || m === 'think')) m = 'idle'; if (talkT > 0 && m === 'idle') m = 'talk';
    poseCamel(camel, m, t);
    u.body.scale.y = .92 + Math.sin(t * 2.2) * .012;
    u.tail.rotation.z = Math.sin(t * 3) * .3;
    let baseY = 0;
    if ((mood === 'happy' || mood === 'cheer') && moodT < 1.2) { baseY = Math.abs(Math.sin(moodT * 7)) * .6 * (1 - moodT / 1.2); u.head.rotation.z = Math.sin(moodT * 8) * .08; }
    else if (mood === 'think' && moodT < 2) { u.head.rotation.z = .12 * Math.min(1, moodT * 4); }
    else { u.head.rotation.z *= .9; }
    if (talkT > 0) u.head.rotation.x = Math.sin(t * 7) * .04; else u.head.rotation.x *= .9;
    camel.position.y = baseY;
    if (monster) {
      const k = monster.userData, base = 3.0;
      if (k.enterT > 0) { k.enterT = Math.max(0, k.enterT - dt); const e = 1 - k.enterT / 1.1; const b = e < .55 ? (1 - e / .55) * 7 : Math.abs(Math.sin((e - .55) / .45 * Math.PI * 2)) * .6 * (1 - e); monster.position.y = b; monster.scale.set(1 + (e > .5 && e < .7 ? .15 : 0), 1 - (e > .5 && e < .7 ? .15 : 0), 1); }
      else if (!k.dead) { monster.position.y = typing ? Math.sin(t * 1.4) * .04 : Math.abs(Math.sin(t * 1.6)) * .08; monster.scale.set(1 + Math.sin(t * 2.2) * .012, 1 - Math.sin(t * 2.2) * .012, 1); }
      if (k.spin) k.g.children.forEach((c, i) => { if (c.geometry && c.geometry.type === 'TorusGeometry') c.rotation.z += dt * (1 + i * .3); });
      k.flash = Math.max(0, k.flash - dt * 3);
      if (k.body && k.body.material.emissive) { if (!k.body.material.userData.own) { k.body.material = k.body.material.clone(); k.body.material.userData.own = true; } const tellGlow = k.tellT > 0 ? .6 + Math.sin(t * 30) * .3 : 0; k.body.material.emissive.set(k.tellT > 0 ? '#F2A918' : '#FFFFFF'); k.body.material.emissiveIntensity = Math.max(k.flash, tellGlow); }
      if (k.hurtT > 0) { k.hurtT -= dt; monster.position.x = base + Math.sin(k.hurtT * 40) * .12; } else if (!k.dead && k.attackT <= 0) monster.position.x = base;
      if (k.tellT > 0) { k.tellT -= dt; if (k.tellT <= 0) { k.attackT = .5; } }
      if (k.attackT > 0) { k.attackT -= dt; monster.position.x = base - Math.sin((1 - k.attackT / .5) * Math.PI) * 1.3; if (k.weapon) k.weapon.rotation.x = -Math.sin((1 - k.attackT / .5) * Math.PI) * .8; if (k.attackT <= 0) { k.onAttack && k.onAttack(); k.onAttack = null; if (k.weapon) k.weapon.rotation.x = 0; } }
      (k.arms || []).forEach((a, i) => a.rotation.x = typing ? 0 : Math.sin(t * 2 + i) * .15);
      if (k.dead) { k.dead += dt; const s = Math.max(.55, 1 - k.dead * .6); monster.scale.setScalar(s); monster.rotation.z = Math.sin(k.dead * 6) * .15 * Math.min(1, k.dead); monster.rotation.y = -.35 + Math.sin(k.dead * 2) * .3; if (k.weapon && k.weapon.visible && k.dead > .3) k.weapon.visible = false; }
    }
    fx = fx.filter(f => {
      if (f.kind === 'orb') { f.t += dt * 2.2; const p = new T.Vector3().lerpVectors(f.from, f.to, Math.min(1, f.t)); p.y += Math.sin(Math.min(1, f.t) * Math.PI) * 1.4; f.m.position.copy(p);
        if (f.t >= 1) { scene.remove(f.m); burst(p, f.fromCamel ? '#F2A918' : '#C8283A', 10); if (f.fromCamel && monster) { monster.userData.flash = 1; monster.userData.hurtT = .4; } f.onHit && f.onHit(); return false; } return true; }
      f.life -= dt; f.v.y -= 9 * dt; f.m.position.addScaledVector(f.v, dt); f.m.rotation.x += dt * 8; f.m.material.opacity = Math.max(0, f.life / .9); if (f.life <= 0) { scene.remove(f.m); return false; } return true;
    });
    renderer.render(scene, camera);
  }
  /* hujum: 0.4 s ogohlantiruvchi yorug‘lik, keyin hamla (06/09) */
  function monsterAttack(onHit) { if (!monster) { onHit && onHit(); return; } const k = monster.userData; k.tellT = .4; k.onAttack = () => shoot(false, () => { setMood('think'); onHit && onHit(); }); }
  function monsterDie() { if (!monster) return; const k = monster.userData; k.dead = .001; const p = monster.position.clone(); p.y = 2; burst(p, '#F2A918', 16, true); }

  /* ---------- mimika rasmlari: bir marta render qilinadi, 🐫 o‘rniga hamma joyda ---------- */
  const SPRITES = {};
  function bake() {
    if (!window.THREE || SPRITES.idle) return SPRITES;
    try {
      const S = 256, cv = document.createElement('canvas'); cv.width = cv.height = S;
      const r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(S, S, false); r.outputColorSpace = T.SRGBColorSpace; r.toneMapping = T.NeutralToneMapping || T.ACESFilmicToneMapping;
      const sc = new T.Scene(); sc.add(new T.HemisphereLight('#FFF1DC', '#C99A66', 1.7)); const k = new T.DirectionalLight('#FFE2B0', 2.3); k.position.set(-3, 8, 7); sc.add(k);
      const c = makeCamel(); c.rotation.y = .32; sc.add(c);
      const cam = new T.PerspectiveCamera(26, 1, .1, 50); cam.position.set(.2, 2.2, 10); cam.lookAt(0, 1.7, 0);
      ['idle', 'blink', 'happy', 'think', 'talk', 'help'].forEach(m => { poseCamel(c, m, 1); c.userData.head.rotation.z = m === 'think' ? .12 : m === 'happy' ? -.06 : 0; r.render(sc, cam); SPRITES[m] = cv.toDataURL('image/png'); });
      r.dispose(); if (r.forceContextLoss) r.forceContextLoss();
    } catch (e) { console.warn('bake', e); }
    return SPRITES;
  }
  const FALLBACK = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><ellipse cx="60" cy="108" rx="34" ry="6" fill="#0002"/><ellipse cx="60" cy="88" rx="34" ry="24" fill="#DFA25A" stroke="#3A2414" stroke-width="4"/><circle cx="60" cy="48" r="32" fill="#DFA25A" stroke="#3A2414" stroke-width="4"/><ellipse cx="60" cy="62" rx="18" ry="11" fill="#F2D3A0"/><circle cx="48" cy="44" r="8" fill="#fff"/><circle cx="72" cy="44" r="8" fill="#fff"/><circle cx="49" cy="45" r="4.5" fill="#1D1A26"/><circle cx="73" cy="45" r="4.5" fill="#1D1A26"/><path d="M53 66q7 6 14 0" stroke="#6B2E14" stroke-width="3" fill="none"/><path d="M40 20h40l-4 -10h-32z" fill="#1D1A26" stroke="#3A2414" stroke-width="3"/><ellipse cx="60" cy="80" rx="22" ry="6" fill="#1FA5B4" stroke="#3A2414" stroke-width="3"/></svg>');
  function sprite(m = 'idle') { const s = bake(); m = m === 'sad' ? 'think' : m === 'cheer' ? 'happy' : m; return s[m] || s.idle || FALLBACK; }

  return { mount, setMood, talk, setTyping, shoot: cb => { setMood('happy'); shoot(true, cb); }, monsterAttack, monsterDie, resize, sprite, bake, get ok() { return !!window.THREE; } };
})();
