/* 3D dunyo: osmonda suzuvchi O‘zbekiston oroli, bekatlar, poyezd, bulutlar (three.js) */
'use strict';
const World3D = (() => {
  const T = window.THREE;
  let renderer, scene, camera, controls, canvas, raf = 0, running = false, clock;
  let terrainH = () => 0, stations = [], trackGroup, train, trainT = 0, trainTarget = 0, curve = null, smoke = [], clouds = [], onPick = null, sparkle = null;
  let fly = null, part = 1, built = false, labelCache = {}, labelsEl = null, paused = false; const _v = new (window.THREE ? THREE.Vector3 : Object)();
  const POS = { // x = sharq, z = janub
    c10: [-52, -2], c2: [-27, 6], c6: [-33, -14], c4: [-6, 9], c9: [36, -9], c3: [46, 2], c1: [17, -16], c5: [27, -25], c7: [6, -3], c8: [-3, 30], final: [-58, 8],
  };
  const mat = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: .82, metalness: 0, flatShading: true, ...o });
  const M = {};

  /* ---------- noise ---------- */
  function hash(x, z) { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); }
  function vnoise(x, z) {
    const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi;
    const u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf);
    const a = hash(xi, zi), b = hash(xi + 1, zi), c = hash(xi, zi + 1), d = hash(xi + 1, zi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  const fbm = (x, z) => vnoise(x, z) * .5 + vnoise(x * 2.1, z * 2.1) * .25 + vnoise(x * 4.3, z * 4.3) * .125;
  const RX = 90, RZ = 58;
  function islandR(x, z) { const a = Math.atan2(z / RZ, x / RX); return 1 + (fbm(Math.cos(a) * 2 + 5, Math.sin(a) * 2 + 5) - .45) * .25; }
  function height(x, z) {
    const r = Math.hypot(x / RX, z / RZ) / islandR(x, z);
    if (r > 1) return -5 - (r - 1) * 420;
    let hgt = .6 + fbm(x * .06, z * .06) * 1.4;
    const mt = (cx, cz, s, hh) => { const d = Math.hypot(x - cx, z - cz) / s; return d < 1 ? hh * Math.pow(1 - d, 1.6) * (.75 + fbm(x * .25, z * .25) * .5) : 0; };
    hgt += mt(30, -33, 15, 12) + mt(44, -25, 13, 10) + mt(56, -6, 12, 9) + mt(22, 12, 11, 7) + mt(13, -38, 9, 8) + mt(60, 18, 12, 7);
    if (x < -10) hgt += Math.sin(x * .55 + z * .3) * .35 + Math.sin(x * .23 - z * .5) * .3; // qum barxanlari
    for (const k in POS) { const [sx, sz] = POS[k]; const d = Math.hypot(x - sx, z - sz); if (d < 9) hgt = hgt * (d / 9) + 1.2 * (1 - d / 9); }
    const edge = Math.max(0, r - .9) / .1; hgt *= 1 - edge * .7;
    return hgt;
  }
  function colorAt(x, z, y) {
    const c = new T.Color();
    if (y < -1) return y < -14 ? c.set('#EAF6FF') : c.set('#E2B47A').lerp(new T.Color('#EAF6FF'), Math.min(1, (-y - 1) / 13));
    if (y > 8.5) return c.set('#F4F1EA');
    if (y > 5) return c.set('#9C8A74');
    const green = Math.max(0, 1 - Math.min(...Object.values(POS).map(([sx, sz]) => Math.hypot(x - sx, z - sz))) / 16);
    const river = Math.max(riverNear(x, z, RIV1), riverNear(x, z, RIV2));
    const sand = new T.Color(x < -12 ? '#F2D28E' : '#EBD39A');
    const g = new T.Color('#8BD45A').lerp(new T.Color('#6CC24A'), fbm(x * .2, z * .2));
    c.copy(sand).lerp(g, Math.min(1, green * 1.2 + river));
    if (y > 3) c.lerp(new T.Color('#9C9A6E'), .5);
    return c;
  }
  const RIV1 = [[-4, 34], [-14, 26], [-30, 18], [-42, 8], [-56, -10], [-66, -26]]; // Amudaryo
  const RIV2 = [[52, 4], [40, -2], [26, -8], [14, -24], [-4, -32], [-26, -38]]; // Sirdaryo
  function riverNear(x, z, R) { let m = 99; for (let i = 0; i < R.length - 1; i++) { const [ax, az] = R[i], [bx, bz] = R[i + 1]; const dx = bx - ax, dz = bz - az; const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); m = Math.min(m, Math.hypot(x - ax - dx * t, z - az - dz * t)); } return Math.max(0, 1 - m / 7); }

  /* ---------- builders ---------- */
  function terrain() {
    const g = new T.PlaneGeometry(RX * 2.3, RZ * 2.4, 170, 120); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position, cols = [];
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = height(x, z); p.setY(i, y); const c = colorAt(x, z, y); cols.push(c.r, c.g, c.b); }
    g.setAttribute('color', new T.Float32BufferAttribute(cols, 3)); g.computeVertexNormals();
    const m = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: .95 }));
    m.receiveShadow = true; scene.add(m);
    /* orol osti — tosh */
    const rock = new T.ConeGeometry(1, 1, 40, 6, true); const rp = rock.attributes.position;
    for (let i = 0; i < rp.count; i++) { const x = rp.getX(i), y = rp.getY(i), z = rp.getZ(i); const a = Math.atan2(z, x); const k = islandR(Math.cos(a) * RX, Math.sin(a) * RZ) * (1 + (hash(i, 3) - .5) * .08); rp.setXYZ(i, x * RX * k * .98, y * 34 - 19, z * RZ * k * .98); }
    rock.rotateX(Math.PI); rock.computeVertexNormals();
    { const rc = [], top = new T.Color('#E2B47A'), bot = new T.Color('#EAF6FF'); for (let i = 0; i < rp.count; i++) { const k = Math.min(1, Math.max(0, (rp.getY(i) - 37 + 35) / 34)); const c = bot.clone().lerp(top, Math.pow(k, .6)); rc.push(c.r, c.g, c.b); } rock.setAttribute('color', new T.Float32BufferAttribute(rc, 3)); }
    const rm = new T.Mesh(rock, mat('#ffffff', { side: T.DoubleSide, vertexColors: true })); rm.position.y = -37; scene.add(rm);
    /* daryolar */
    [RIV1, RIV2].forEach(R => {
      const pts = R.map(([x, z]) => new T.Vector3(x, height(x, z) + .25, z));
      const cv = new T.CatmullRomCurve3(pts); const tube = new T.TubeGeometry(cv, 120, .9, 6, false); tube.scale(1, .25, 1);
      const w = new T.Mesh(tube, new T.MeshStandardMaterial({ color: '#35A7C8', roughness: .25, metalness: .05, emissive: '#0E6F86', emissiveIntensity: .2 }));
      w.position.y = .05; scene.add(w);
    });
  }
  function trees() {
    const trunk = new T.CylinderGeometry(.12, .16, .8, 5), crown = new T.ConeGeometry(.75, 1.8, 6), round = new T.IcosahedronGeometry(.75, 0);
    const N = 160; const im1 = new T.InstancedMesh(trunk, mat('#7a5230'), N), im2 = new T.InstancedMesh(crown, mat('#3E9E4A'), N / 2), im3 = new T.InstancedMesh(round, mat('#5DBB4A'), N / 2);
    const d = new T.Object3D(); let a = 0, b = 0, c = 0, tries = 0;
    while (a < N && tries < 8000) {
      tries++; const x = (Math.random() - .5) * RX * 2, z = (Math.random() - .5) * RZ * 2; const y = height(x, z);
      if (y < .5 || y > 6) continue; const col = colorAt(x, z, y); if (col.g < col.r * .95) continue;
      if (Object.values(POS).some(([sx, sz]) => Math.hypot(x - sx, z - sz) < 5)) continue;
      const s = .7 + Math.random() * .7;
      d.position.set(x, y + .4 * s, z); d.scale.setScalar(s); d.rotation.y = Math.random() * 6; d.updateMatrix(); im1.setMatrixAt(a++, d.matrix);
      d.position.y = y + 1.4 * s; d.updateMatrix();
      if (y > 3 || Math.random() < .5) { if (b < N / 2) im2.setMatrixAt(b++, d.matrix); } else if (c < N / 2) im3.setMatrixAt(c++, d.matrix);
    }
    im1.count = a; im2.count = b; im3.count = c;
    [im1, im2, im3].forEach(m => { scene.add(m); });
  }
  /* qushlar galasi: orol ustida aylanadi, qanot qoqadi */
  let birds = [];
  function birdsMake() {
    const wingGeo = new T.BufferGeometry(); wingGeo.setAttribute('position', new T.Float32BufferAttribute([0, 0, -.5, 0, 0, .5, 1.8, 0, .1], 3)); wingGeo.computeVertexNormals();
    const m = new T.MeshBasicMaterial({ color: '#FDFDFD', side: T.DoubleSide });
    for (let i = 0; i < 9; i++) {
      const b = new T.Group(); const body = new T.Mesh(new T.SphereGeometry(.35, 6, 4), m); body.scale.set(1, .7, 2); b.add(body);
      const l = new T.Mesh(wingGeo, m), r = new T.Mesh(wingGeo, m); r.scale.x = -1; b.add(l, r);
      b.userData = { l, r, ph: Math.random() * 6, off: new T.Vector3((i % 3) * 3 - 3, Math.random() * 2, Math.floor(i / 3) * 3), flock: i < 5 ? 0 : 1 };
      b.scale.setScalar(.85); scene.add(b); birds.push(b);
    }
  }
  function birdsTick(t) {
    birds.forEach(b => {
      const u = b.userData, k = u.flock ? -1 : 1, R = u.flock ? 55 : 75, sp = u.flock ? .11 : .08;
      const a = t * sp * k + u.flock * 2.5, cx = Math.cos(a) * R, cz = Math.sin(a) * R * .65;
      b.position.set(cx + u.off.x, 19 + u.flock * 4 + u.off.y + Math.sin(t + u.ph) * 1.2, cz + u.off.z);
      b.rotation.y = -a * k + (k > 0 ? Math.PI : 0);
      const f = Math.sin(t * 9 + u.ph) * .7; u.l.rotation.z = f; u.r.rotation.z = -f;
    });
  }
  function cloudsMake() {
    const g = new T.IcosahedronGeometry(1, 1), m = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 1, flatShading: true, transparent: true, opacity: .95 });
    for (let k = 0; k < 14; k++) {
      const c = new T.Group(); const n = 4 + Math.floor(Math.random() * 4);
      for (let i = 0; i < n; i++) { const s = new T.Mesh(g, m); s.scale.setScalar(1 + Math.random() * 1.4); s.position.set(i * 2.2 - n, Math.random() * 1.2, (Math.random() - .5) * 2.5); c.add(s); }
      const below = k < 7;
      c.position.set((Math.random() - .5) * 220, below ? -22 - Math.random() * 14 : 30 + Math.random() * 10, below ? (Math.random() - .5) * 160 : -40 - Math.random() * 50);
      c.userData.v = .6 + Math.random() * 1.2; scene.add(c); clouds.push(c);
    }
  }
  /* ---- landmarks ---- */
  const tile = '#1fa5c4', tileD = '#16708f', brick = '#d8b27a', brickD = '#b98d55', white = '#f7f3ea', gold = '#ffc93c';
  function dome(r, color = tile) { const g = new T.SphereGeometry(r, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2); const m = new T.Mesh(g, mat(color, { roughness: .4, metalness: .1 })); const tip = new T.Mesh(new T.ConeGeometry(r * .12, r * .5, 6), mat(gold, { metalness: .6, roughness: .3 })); tip.position.y = r + r * .2; const grp = new T.Group(); grp.add(m, tip); return grp; }
  function box(w, h2, d, c) { const m = new T.Mesh(new T.BoxGeometry(w, h2, d), mat(c)); m.position.y = h2 / 2; return m; }
  function cyl(r1, r2, h2, c, seg = 12) { const m = new T.Mesh(new T.CylinderGeometry(r1, r2, h2, seg), mat(c)); m.position.y = h2 / 2; return m; }
  function portal(w, h2, c = brick) {
    const g = new T.Group(); const b = box(w, h2, 1, c); g.add(b);
    const arch = box(w * .45, h2 * .62, 1.05, tileD); arch.position.y = h2 * .31; g.add(arch);
    const frame = box(w * .58, h2 * .74, 1.02, tile); frame.position.y = h2 * .37; frame.position.z = -.01; g.add(frame); arch.position.z = .02;
    return g;
  }
  function minaret(h2, r, c = brickD) { const g = new T.Group(); const t = cyl(r * .75, r, h2, c); g.add(t); const band = cyl(r * .8, r * .8, h2 * .08, tile); band.position.y = h2 * .7; g.add(band); const top = cyl(r * 1.05, r * .8, h2 * .1, c); top.position.y = h2 + h2 * .05; g.add(top); const cap = dome(r * .8, tile); cap.position.y = h2 + h2 * .1; g.add(cap); return g; }
  const LANDMARK = {
    c1() { // Toshkent: teleminora + osmono‘par binolar
      const g = new T.Group(); const tw = cyl(.25, .55, 9, '#d9dde6', 8); g.add(tw); const pod = new T.Mesh(new T.SphereGeometry(.9, 12, 8), mat('#1FA5B4')); pod.position.y = 6.5; g.add(pod); const rd = dome(1.6); rd.position.set(0, 1.9, 2.8); const db = cyl(1.7, 1.7, 1.9, '#F4EADB'); db.position.z = 2.8; g.add(db, rd); const sp = cyl(.08, .08, 3, '#F2A918', 6); sp.position.y = 10.5; g.add(sp);
      [[2.6, 4.5, '#5aa9e6'], [3.8, 3.2, '#7fc8f8'], [-2.4, 3.8, '#a0c4ff'], [-3.5, 2.5, '#5aa9e6']].forEach(([x, h2, c]) => { const b = box(1.4, h2, 1.4, c); b.material = mat(c, { roughness: .3, metalness: .3 }); b.position.x = x; b.position.z = (x > 0 ? 1 : -1) * .6; g.add(b); });
      return g;
    },
    c2() { // Buxoro: Kalon minorasi + masjid gumbazi
      const g = new T.Group(); const m = minaret(8.5, .75); m.position.x = -1.6; g.add(m);
      const base = box(4, 2, 3, brick); base.position.x = 1.6; g.add(base); const d = dome(1.3); d.position.set(1.6, 2, 0); g.add(d); return g;
    },
    c3() { // Farg‘ona: Rishton sopol ko‘za + atlas ustunlari
      const g = new T.Group(); const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push(new T.Vector2(.5 + Math.sin(t * Math.PI) * 1.4 - t * .2 + (t > .85 ? .5 : 0), t * 4)); }
      const v = new T.Mesh(new T.LatheGeometry(pts, 16), mat('#2b7bd6', { roughness: .35 })); g.add(v);
      const band = new T.Mesh(new T.TorusGeometry(1.75, .12, 6, 20), mat(gold)); band.rotation.x = Math.PI / 2; band.position.y = 2; g.add(band);
      ['#C8283A', '#F2A918', '#1FA5B4', '#2E9A3C'].forEach((c, i) => { const p = box(.5, 2.4, .1, c); p.position.set(2.6 + i * .55, 0, .2); p.position.y = 1.2; g.add(p); });
      return g;
    },
    c4() { // Samarqand: Registon (3 ta peshtoq)
      const g = new T.Group(); [-3.4, 0, 3.4].forEach((x, i) => { const p = portal(2.8, i === 1 ? 4.2 : 3.8); p.position.x = x; p.rotation.y = i === 0 ? .5 : i === 2 ? -.5 : 0; p.position.z = i === 1 ? -1 : .4; g.add(p); const d = dome(.9); d.position.set(x * 1.05, i === 1 ? 4.2 : 3.8, (i === 1 ? -1 : .4) - .9); g.add(d); const mn = minaret(4.6, .3, brick); mn.position.set(x + (i === 0 ? -1.6 : 1.6), 0, .2); g.add(mn); });
      return g;
    },
    c5() { // Chimyon: qorli cho‘qqi + bayroqcha
      const g = new T.Group(); const m = new T.Mesh(new T.ConeGeometry(3.2, 6.5, 7), mat('#8d8578')); m.position.y = 3.25; g.add(m);
      const s = new T.Mesh(new T.ConeGeometry(1.4, 2.3, 7), mat('#ffffff')); s.position.y = 5.4; g.add(s);
      const f = box(.08, 1.4, .08, '#333'); f.position.y = 6.6; g.add(f); const fl = box(.8, .5, .05, '#F2A918'); fl.position.set(.4, 7, 0); g.add(fl); return g;
    },
    c6() { // Zarafshon: bug‘doy dalasi + ferma
      const g = new T.Group(); const h1 = box(2.4, 1.6, 2, '#e76f51'); h1.position.x = -2; g.add(h1); const roof = new T.Mesh(new T.ConeGeometry(1.9, 1.2, 4), mat('#8d3b2a')); roof.rotation.y = Math.PI / 4; roof.position.set(-2, 2.2, 0); g.add(roof);
      const wh = new T.InstancedMesh(new T.ConeGeometry(.12, .9, 4), mat('#f4c542'), 120); const d = new T.Object3D(); let k = 0;
      for (let i = 0; i < 12; i++) for (let j = 0; j < 10; j++) { d.position.set(.6 + i * .3, .45, -1.4 + j * .3); d.updateMatrix(); wh.setMatrixAt(k++, d.matrix); }
      g.add(wh); const silo = cyl(.6, .6, 2.6, '#cfd8dc'); silo.position.x = -4; g.add(silo); return g;
    },
    c7() { // Zomin: archazor + bug‘u
      const g = new T.Group(); for (let i = 0; i < 9; i++) { const c = new T.Mesh(new T.ConeGeometry(.7 + Math.random() * .4, 2.4 + Math.random(), 6), mat('#1f6f43')); const a = i / 9 * Math.PI * 2; c.position.set(Math.cos(a) * 2.6, 1.4, Math.sin(a) * 2.2); g.add(c); }
      const deer = new T.Group(); const b = box(1.2, .6, .5, '#b5651d'); b.position.y = 1.1; deer.add(b); [[-.45, -.18], [.45, -.18], [-.45, .18], [.45, .18]].forEach(([x, z]) => { const l = box(.12, .8, .12, '#8b4513'); l.position.set(x, 0, z); l.position.y = .4; deer.add(l); });
      const nk = box(.25, .7, .25, '#b5651d'); nk.position.set(.6, 1.5, 0); deer.add(nk); const hd = box(.5, .3, .3, '#b5651d'); hd.position.set(.8, 1.8, 0); deer.add(hd);
      [-.1, .1].forEach(z => { const an = box(.04, .5, .04, '#f5deb3'); an.position.set(.7, 2.2, z); an.rotation.z = .3; deer.add(an); }); g.add(deer); return g;
    },
    c8() { // Termiz: qadimiy stupa + kitob
      const g = new T.Group(); const base = cyl(2.4, 2.6, .8, brick, 16); g.add(base); const st = new T.Mesh(new T.SphereGeometry(1.9, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(brickD)); st.position.y = .8; g.add(st);
      const sp = cyl(.12, .3, 1.6, gold); sp.position.y = 2.6; g.add(sp);
      const bk = box(1.8, .25, 1.3, '#1F3F8F'); bk.position.set(3.2, 0, 1); bk.rotation.y = .4; g.add(bk); const pg = box(1.6, .15, 1.15, '#fff'); pg.position.set(3.2, .28, 1); pg.rotation.y = .4; g.add(pg); return g;
    },
    c9() { // Namangan: gullar + stadion
      const g = new T.Group(); const ring = new T.Mesh(new T.TorusGeometry(2.4, .45, 6, 24), mat('#ef476f')); ring.rotation.x = Math.PI / 2; ring.position.y = .5; g.add(ring);
      const field = cyl(2, 2, .1, '#2a9d4b', 24); g.add(field); const ball = new T.Mesh(new T.IcosahedronGeometry(.35, 1), mat('#ffffff')); ball.position.y = .5; g.add(ball);
      const cols = ['#C8283A', '#F2A918', '#D07A3E', '#1FA5B4', '#ffffff']; for (let i = 0; i < 26; i++) { const f = new T.Mesh(new T.IcosahedronGeometry(.22, 0), mat(cols[i % 5])); const a = i / 26 * Math.PI * 2; f.position.set(Math.cos(a) * 3.4, .35, Math.sin(a) * 3.4); g.add(f); }
      return g;
    },
    c10() { // Xiva: qal’a devori + Kalta minor
      const g = new T.Group(); for (let i = 0; i < 7; i++) { const w = box(1.4, 1.8, .7, brick); const a = -1 + i * .33; w.position.set(Math.cos(a) * 3.6 - 1, 0, Math.sin(a) * 3.6); w.position.y = .9; w.rotation.y = -a + Math.PI / 2; g.add(w); const t = cyl(.45, .55, 2.3, brickD, 8); t.position.set(Math.cos(a) * 3.6 - 1, 0, Math.sin(a) * 3.6); g.add(t); }
      const km = cyl(1.3, 1.6, 4.2, '#1aa0b8', 16); km.material = mat('#1aa0b8', { roughness: .35 }); g.add(km); [1, 2.2, 3.4].forEach(y => { const b = cyl(1.42, 1.42, .3, '#f1faee', 16); b.position.y = y; g.add(b); }); return g;
    },
    final() { // Oltin usturlob (astrolyabiya) — shaxs tasviri emas
      const g = new T.Group(); const p = cyl(1.6, 2, 1.2, '#E7B53C', 8); p.material = mat('#E7B53C', { metalness: .5, roughness: .3 }); g.add(p);
      const st = cyl(.25, .35, 1.4, '#C9842B', 8); st.position.y = 1.2; g.add(st);
      const astro = new T.Group(); astro.position.y = 4.2; g.add(astro);
      [[2.2, 0], [1.6, Math.PI / 2], [1.2, Math.PI / 4]].forEach(([r, ry]) => { const ring = new T.Mesh(new T.TorusGeometry(r, .14, 8, 36), mat('#F2A918', { metalness: .6, roughness: .25 })); ring.rotation.y = ry; astro.add(ring); });
      const core = new T.Mesh(new T.IcosahedronGeometry(.55, 0), mat('#1F3F8F', { roughness: .3 })); astro.add(core);
      g.userData.spin = astro; return g;
    },
  };
  function platform(color) {
    const g = new T.Group(); const p = new T.Mesh(new T.CylinderGeometry(5.2, 5.6, .7, 6), mat(color, { roughness: .5 })); p.position.y = .35; p.receiveShadow = true; g.add(p);
    const t = new T.Mesh(new T.CylinderGeometry(5.25, 5.25, .12, 6), mat('#ffffff', { roughness: .4 })); t.position.y = .72; g.add(t); return g;
  }
  function makeLabel(text, sub, color, state) {
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 200; const c = cv.getContext('2d');
    let fs = 60; c.font = `900 ${fs}px Rubik, Nunito, sans-serif`; let w1 = c.measureText(text).width; while (w1 > 440 && fs > 30) { fs -= 4; c.font = `900 ${fs}px Rubik, Nunito, sans-serif`; w1 = c.measureText(text).width; }
    c.font = '800 36px Nunito, sans-serif'; const w2 = c.measureText(sub).width;
    const W = Math.min(504, Math.max(w1, w2) + 70), x0 = (512 - W) / 2;
    c.fillStyle = 'rgba(0,0,0,.18)'; rr(c, x0 + 4, 14, W, 150, 40); c.fill();
    c.fillStyle = state === 'locked' ? '#9aa3b5' : '#ffffff'; rr(c, x0, 6, W, 150, 40); c.fill();
    c.fillStyle = color; rr(c, x0, 6, 16, 150, 8); c.fill();
    c.textAlign = 'center'; c.fillStyle = state === 'locked' ? '#eef1f6' : '#1d2b4f'; c.font = `900 ${fs}px Rubik, Nunito, sans-serif`; c.fillText(text, 256, 80);
    c.fillStyle = state === 'locked' ? '#eef1f6' : '#6b7a99'; c.font = '800 36px Nunito, sans-serif'; c.fillText(sub, 256, 132);
    c.beginPath(); c.moveTo(236, 156); c.lineTo(276, 156); c.lineTo(256, 186); c.fillStyle = state === 'locked' ? '#9aa3b5' : '#ffffff'; c.fill();
    const tex = new T.CanvasTexture(cv); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
    const sp = new T.Sprite(new T.SpriteMaterial({ map: tex, depthWrite: false })); sp.scale.set(12.8, 5, 1); sp.renderOrder = 10; return sp;
  }
  function rr(c, x, y, w, h2, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h2, r); c.arcTo(x + w, y + h2, x, y + h2, r); c.arcTo(x, y + h2, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }

  /* ---- train ---- */
  function makeTrain(colorA = '#F4F1EA') {
    const g = new T.Group();
    const loco = new T.Group(); const body = box(1.6, 1.1, 3.2, colorA); body.position.y = .9; loco.add(body);
    const nose = new T.Mesh(new T.SphereGeometry(.85, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(colorA)); nose.rotation.x = Math.PI / 2; nose.scale.set(.95, 1.4, .7); nose.position.set(0, 1.0, 1.6); loco.add(nose); const stripe = box(1.64, .22, 3.3, '#1FA5B4'); stripe.position.y = 1.05; loco.add(stripe); const win = box(1.3, .4, .3, '#132A63'); win.position.set(0, 1.55, 1.3); loco.add(win);
    const cab = box(1.7, 1.2, 1.2, colorA); cab.position.set(0, 1.5, -.9); loco.add(cab); const roof = box(1.9, .15, 1.4, '#1F3F8F'); roof.position.set(0, 2.15, -.9); loco.add(roof);
    const ch = new T.Object3D(); ch.position.set(0, 2.1, 1.6); loco.add(ch); loco.userData.chimney = ch;
    const lamp = new T.Mesh(new T.SphereGeometry(.2, 8, 8), new T.MeshStandardMaterial({ color: '#fff3b0', emissive: '#ffd166', emissiveIntensity: 1.5 })); lamp.position.set(0, 1.3, 2.05); loco.add(lamp);
    const wheels = [];
    [-1, 0, 1].forEach(z => [-.85, .85].forEach(x => { const w = new T.Mesh(new T.CylinderGeometry(.38, .38, .18, 12), mat('#3A3D52', { metalness: .3 })); w.rotation.z = Math.PI / 2; w.position.set(x, .4, z); loco.add(w); wheels.push(w); }));
    g.add(loco);
    const wagons = [];
    ['#F4F1EA', '#F4F1EA'].forEach((c, i) => {
      const w = new T.Group(); const b = box(1.6, 1.3, 2.8, c); b.position.y = .85; w.add(b); const r = box(1.8, .15, 3, '#1F3F8F'); r.position.y = 1.65; w.add(r); const sp2 = box(1.64, .18, 2.82, i ? '#F2A918' : '#1FA5B4'); sp2.position.y = .55; w.add(sp2);
      [-.6, .6].forEach(z => { const win = box(1.62, .45, .6, '#132A63'); win.position.set(0, 1.1, z); w.add(win); });
      [-.9, .9].forEach(z => [-.85, .85].forEach(x => { const wh = new T.Mesh(new T.CylinderGeometry(.34, .34, .16, 12), mat('#264653')); wh.rotation.z = Math.PI / 2; wh.position.set(x, .38, z); w.add(wh); wheels.push(wh); }));
      g.add(w); wagons.push(w);
    });
    g.traverse(o => { if (o.isMesh) o.castShadow = true; });
    g.userData = { loco, wagons, wheels }; return g;
  }
  function setTrainColor(hex) { if (!train) return; train.userData.loco.children.forEach(m => { if (m.isMesh && m.material.color && (m.geometry.type === 'BoxGeometry') && m.position.y > .5 && m.position.y < 2) m.material.color.set(hex); }); }

  /* ---- track ---- */
  function buildTrack(ids) {
    if (trackGroup) { scene.remove(trackGroup); trackGroup.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
    trackGroup = new T.Group();
    const pts = []; ids.forEach((id, i) => {
      const [x, z] = POS[id]; pts.push(new T.Vector3(x, 0, z));
      if (i < ids.length - 1) { const [x2, z2] = POS[ids[i + 1]]; const mx = (x + x2) / 2 + (z2 - z) * .18, mz = (z + z2) / 2 - (x2 - x) * .18; pts.push(new T.Vector3(mx, 0, mz)); }
    });
    curve = new T.CatmullRomCurve3(pts, false, 'catmullrom', .5);
    const N = 400, rails = [[], []], up = new T.Vector3(0, 1, 0);
    const sleeper = new T.BoxGeometry(1.7, .12, .32), sm = new T.InstancedMesh(sleeper, mat('#7b5e3b'), N); const d = new T.Object3D();
    for (let i = 0; i <= N; i++) {
      const t = i / N, p = curve.getPointAt(t), tan = curve.getTangentAt(t); const side = new T.Vector3().crossVectors(tan, up).normalize();
      const y = Math.max(height(p.x, p.z), .6) + .35;
      rails[0].push(new T.Vector3(p.x + side.x * .55, y + .12, p.z + side.z * .55)); rails[1].push(new T.Vector3(p.x - side.x * .55, y + .12, p.z - side.z * .55));
      if (i < N) { d.position.set(p.x, y, p.z); d.lookAt(p.x + side.x, y, p.z + side.z); d.updateMatrix(); sm.setMatrixAt(i, d.matrix); }
    }
    sm.receiveShadow = true; trackGroup.add(sm);
    rails.forEach(r => { const m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(r), 500, .09, 5, false), mat('#9aa5b1', { metalness: .7, roughness: .3 })); trackGroup.add(m); });
    scene.add(trackGroup);
  }
  function stationT(id) { if (!curve) return 0; const [x, z] = POS[id]; let best = 0, bd = 1e9; for (let i = 0; i <= 300; i++) { const p = curve.getPointAt(i / 300); const dd = (p.x - x) ** 2 + (p.z - z) ** 2; if (dd < bd) { bd = dd; best = i / 300; } } return best; }
  function placeTrain(t) {
    const car = (tt, obj) => { tt = Math.max(0, Math.min(1, tt)); const p = curve.getPointAt(tt), tan = curve.getTangentAt(tt); const y = Math.max(height(p.x, p.z), .6) + .45; obj.position.set(p.x, y, p.z); obj.lookAt(p.x + tan.x, y, p.z + tan.z); };
    const L = curve.getLength();
    car(t, train.userData.loco); train.userData.wagons.forEach((w, i) => car(t - (3.6 + i * 3.3) / L, w));
  }

  /* ---------- init ---------- */
  /* ---------- mayda detallar: qishloqlar, o‘tovlar, toshlar, gullar, qo‘ylar, shamol tegirmonlari, havo sharlari ---------- */
  let propsDone = false, balloons = [], mills = [];
  function props() {
    if (propsDone || !curve) return; propsDone = true;
    const rail = []; for (let i = 0; i <= 260; i++) { const p = curve.getPointAt(i / 260); rail.push([p.x, p.z]); }
    const stP = Object.values(POS);
    const free = (x, z, rs = 7.5, rr2 = 2.6) => !stP.some(([sx, sz]) => Math.hypot(x - sx, z - sz) < rs) && !rail.some(([rx, rz]) => Math.hypot(x - rx, z - rz) < rr2);
    const spot = (ok, tries = 400) => { for (let i = 0; i < tries; i++) { const x = (Math.random() - .5) * RX * 1.8, z = (Math.random() - .5) * RZ * 1.8, y = height(x, z); if (y > .6 && y < 5 && ok(x, z, y)) return [x, y, z]; } return null; };
    const green = (x, z, y) => { const c = colorAt(x, z, y); return c.g >= c.r * .95; };
    const d = new T.Object3D(), col = new T.Color();
    /* qishloq uychalari */
    const HN = 46, wall = new T.InstancedMesh(new T.BoxGeometry(1.5, 1.1, 1.2), mat('#FFF1DC'), HN), roofG = new T.ConeGeometry(1.25, .9, 4); roofG.rotateY(Math.PI / 4);
    const roof = new T.InstancedMesh(roofG, mat('#ffffff'), HN), door = new T.InstancedMesh(new T.BoxGeometry(.34, .6, .06), mat('#7a5230'), HN); let hn = 0;
    const roofs = ['#E8553A', '#D9793B', '#3EA6F5', '#C4553A', '#F2A918'];
    for (let v = 0; v < 11 && hn < HN; v++) {
      const c = spot((x, z, y) => free(x, z, 10, 4) && y < 3.2); if (!c) continue;
      const n = 3 + Math.floor(Math.random() * 3);
      for (let k = 0; k < n && hn < HN; k++) {
        const x = c[0] + (Math.random() - .5) * 7, z = c[2] + (Math.random() - .5) * 7, y = height(x, z); if (y < .6 || !free(x, z, 8, 2.8)) continue;
        const ry = Math.random() * 6, sc = .85 + Math.random() * .5;
        d.rotation.set(0, ry, 0); d.scale.setScalar(sc); d.position.set(x, y + .5 * sc, z); d.updateMatrix(); wall.setMatrixAt(hn, d.matrix);
        d.position.y = y + 1.5 * sc; d.updateMatrix(); roof.setMatrixAt(hn, d.matrix); roof.setColorAt(hn, col.set(roofs[(v + k) % roofs.length]));
        d.position.set(x + Math.sin(ry) * .62 * sc, y + .3 * sc, z + Math.cos(ry) * .62 * sc); d.updateMatrix(); door.setMatrixAt(hn, d.matrix); hn++;
      }
    }
    wall.count = roof.count = door.count = hn; if (roof.instanceColor) roof.instanceColor.needsUpdate = true; scene.add(wall, roof, door);
    /* o‘tovlar (cho‘l tomonda) */
    const YN = 10, yg = new T.SphereGeometry(1, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), yurt = new T.InstancedMesh(yg, mat('#FBF6EA'), YN), band = new T.InstancedMesh(new T.CylinderGeometry(1.02, 1.02, .22, 10), mat('#D1495B'), YN); let yn = 0;
    for (let k = 0; k < 40 && yn < YN; k++) { const c = spot((x, z, y) => free(x, z, 9, 3.2) && !green(x, z, y) && y < 3); if (!c) break; const sc = .9 + Math.random() * .4; d.rotation.set(0, 0, 0); d.scale.set(sc, sc * .8, sc); d.position.set(c[0], c[1], c[2]); d.updateMatrix(); yurt.setMatrixAt(yn, d.matrix); d.scale.setScalar(sc); d.position.y = c[1] + .22; d.updateMatrix(); band.setMatrixAt(yn, d.matrix); yn++; }
    yurt.count = band.count = yn; scene.add(yurt, band);
    /* toshlar */
    const RN = 70, rock = new T.InstancedMesh(new T.IcosahedronGeometry(.5, 0), mat('#A9A294'), RN); let rn = 0;
    for (let k = 0; k < RN; k++) { const c = spot((x, z) => free(x, z, 7, 1.8)); if (!c) break; d.rotation.set(Math.random() * 3, Math.random() * 3, 0); d.scale.set(.5 + Math.random() * 1.1, .4 + Math.random() * .6, .5 + Math.random()); d.position.set(c[0], c[1] + .1, c[2]); d.updateMatrix(); rock.setMatrixAt(rn, d.matrix); rock.setColorAt(rn, col.set(Math.random() < .5 ? '#B8B0A0' : '#958C7C')); rn++; }
    rock.count = rn; if (rock.instanceColor) rock.instanceColor.needsUpdate = true; scene.add(rock);
    /* gulzorlar */
    const FN = 420, fl = new T.InstancedMesh(new T.IcosahedronGeometry(.16, 0), new T.MeshBasicMaterial({ color: '#ffffff' }), FN); let fn = 0; const fc = ['#FF5C9A', '#FFC93C', '#ffffff', '#F0453A', '#9B5CF6'];
    for (let v = 0; v < 34 && fn < FN; v++) { const c = spot((x, z, y) => free(x, z, 7, 1.6) && green(x, z, y)); if (!c) continue; const n = 8 + Math.floor(Math.random() * 8), cc = fc[v % fc.length];
      for (let k = 0; k < n && fn < FN; k++) { const x = c[0] + (Math.random() - .5) * 4, z = c[2] + (Math.random() - .5) * 4; d.rotation.set(0, 0, 0); d.scale.setScalar(.8 + Math.random() * .8); d.position.set(x, height(x, z) + .16, z); d.updateMatrix(); fl.setMatrixAt(fn, d.matrix); fl.setColorAt(fn, col.set(Math.random() < .75 ? cc : fc[(v + 1) % fc.length])); fn++; } }
    fl.count = fn; if (fl.instanceColor) fl.instanceColor.needsUpdate = true; scene.add(fl);
    /* qo‘y podalari */
    const SN = 40, sb = new T.InstancedMesh(new T.IcosahedronGeometry(.34, 1), mat('#FBF8F0'), SN), shd = new T.InstancedMesh(new T.IcosahedronGeometry(.17, 0), mat('#3A3A46'), SN); let sn = 0;
    for (let v = 0; v < 7 && sn < SN; v++) { const c = spot((x, z, y) => free(x, z, 8, 2.4) && green(x, z, y) && y < 3.5); if (!c) continue; const n = 4 + Math.floor(Math.random() * 3);
      for (let k = 0; k < n && sn < SN; k++) { const x = c[0] + (Math.random() - .5) * 4.5, z = c[2] + (Math.random() - .5) * 4.5, y = height(x, z), ry = Math.random() * 6; d.rotation.set(0, ry, 0); d.scale.set(1.25, .95, .95); d.position.set(x, y + .36, z); d.updateMatrix(); sb.setMatrixAt(sn, d.matrix); d.scale.setScalar(1); d.position.set(x + Math.cos(ry) * .42, y + .46, z - Math.sin(ry) * .42); d.updateMatrix(); shd.setMatrixAt(sn, d.matrix); sn++; } }
    sb.count = shd.count = sn; scene.add(sb, shd);
    /* shamol tegirmonlari */
    for (let k = 0; k < 3; k++) { const c = spot((x, z, y) => free(x, z, 11, 4) && y > 1.2 && y < 4.5); if (!c) continue; const g = new T.Group();
      const body = new T.Mesh(new T.CylinderGeometry(.55, .9, 3.2, 8), mat('#F4E7C6')); body.position.y = 1.6; const cap = new T.Mesh(new T.ConeGeometry(.75, .9, 8), mat('#C4553A')); cap.position.y = 3.65;
      const hub = new T.Group(); hub.position.set(0, 3.1, .7); for (let b = 0; b < 4; b++) { const bl = new T.Mesh(new T.BoxGeometry(.34, 2.3, .06), mat('#fffaf0')); bl.position.y = 1.15; const arm = new T.Group(); arm.add(bl); arm.rotation.z = b * Math.PI / 2; hub.add(arm); }
      g.add(body, cap, hub); g.position.set(c[0], c[1], c[2]); g.rotation.y = Math.random() * 6; scene.add(g); mills.push(hub); }
    /* havo sharlari */
    [['#F0453A', '#FFC93C'], ['#3EA6F5', '#ffffff'], ['#9B5CF6', '#FF8FC0'], ['#4CB944', '#FFC93C']].forEach(([c1, c2], k) => { const g = new T.Group();
      for (let sgm = 0; sgm < 8; sgm++) { const gs = new T.SphereGeometry(2.2, 4, 10, sgm * Math.PI / 4, Math.PI / 4); const m = new T.Mesh(gs, mat(sgm % 2 ? c1 : c2)); m.scale.y = 1.2; g.add(m); }
      const neck = new T.Mesh(new T.CylinderGeometry(.75, .45, .9, 8), mat(c1)); neck.position.y = -2.7; const bas = new T.Mesh(new T.BoxGeometry(.8, .6, .8), mat('#8A5A2B')); bas.position.y = -4.1;
      [[-.35, -.35], [.35, -.35], [-.35, .35], [.35, .35]].forEach(([x, z]) => { const r = new T.Mesh(new T.CylinderGeometry(.03, .03, 1.2, 4), mat('#5C3B1A')); r.position.set(x, -3.4, z); g.add(r); });
      g.add(neck, bas); g.userData = { a: k * 1.7, r: 46 + k * 9, y: 25 + k * 3, v: (.022 + k * .005) * (k % 2 ? -1 : 1), cx: (k - 1.5) * 8, cz: -8 }; scene.add(g); balloons.push(g); });
  }
  function propsTick(t, dt) {
    mills.forEach((m, i) => { m.rotation.z += dt * (1.1 + i * .25); });
    balloons.forEach(b => { const u = b.userData; u.a += dt * u.v; b.position.set(u.cx + Math.cos(u.a) * u.r, u.y + Math.sin(t * .6 + u.r) * .9, u.cz + Math.sin(u.a) * u.r * .55); b.rotation.y += dt * .12; });
  }
  function init() {
    if (built) return;
    canvas = document.createElement('canvas'); canvas.className = 'world3d';
    renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5)); renderer.shadowMap.enabled = false;
    renderer.toneMapping = T.NeutralToneMapping || T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0; renderer.outputColorSpace = T.SRGBColorSpace;
    scene = new T.Scene();
    const sky = document.createElement('canvas'); sky.width = 4; sky.height = 256; const sc = sky.getContext('2d'); const gr = sc.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#3FA2F2'); gr.addColorStop(.5, '#8FD0FF'); gr.addColorStop(1, '#E6F6FF'); sc.fillStyle = gr; sc.fillRect(0, 0, 4, 256);
    const st = new T.CanvasTexture(sky); st.colorSpace = T.SRGBColorSpace; scene.background = st; scene.fog = new T.Fog('#D6F0FF', 170, 360);
    camera = new T.PerspectiveCamera(30, 1, .5, 900); camera.position.set(0, 95, 95);
    scene.add(new T.HemisphereLight('#BFE9FF', '#E8B07A', 1.6)); const rimL = new T.DirectionalLight('#7FD7FF', .9); rimL.position.set(70, 40, -80); scene.add(rimL);
    const sun = new T.DirectionalLight('#FFE2B0', 2.6); sun.position.set(-60, 90, 40);
    Object.assign(sun.shadow.camera, { left: -95, right: 95, top: 70, bottom: -70, near: 10, far: 260 }); sun.shadow.bias = -.0005; scene.add(sun);
    terrain(); trees(); cloudsMake(); birdsMake();
    for (const id in POS) {
      const g = new T.Group(); const [x, z] = POS[id]; const y = height(x, z); g.position.set(x, y, z);
      const ch = CHAPTERS.find(c => c.id === id); const color = ch ? ch.color : '#ffc93c';
      const pl = platform(color); g.add(pl); const lm = LANDMARK[id](); lm.position.y = .78; lm.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); g.add(lm);
      const hit = new T.Mesh(new T.SphereGeometry(7, 8, 6), new T.MeshBasicMaterial({ visible: false })); hit.position.y = 3; g.add(hit);
      const ring = new T.Mesh(new T.TorusGeometry(6.2, .35, 8, 48), new T.MeshBasicMaterial({ color: '#F2A918' })); ring.rotation.x = Math.PI / 2; ring.position.y = .9; ring.visible = false; g.add(ring);
      const beam = new T.Mesh(new T.CylinderGeometry(1.2, 2.6, 34, 20, 1, true), new T.MeshBasicMaterial({ color: '#FFE7A8', transparent: true, opacity: .28, depthWrite: false, side: T.DoubleSide })); beam.position.y = 17; beam.visible = false; g.add(beam);
      const lock = new T.Group(); const lb = new T.Mesh(new T.BoxGeometry(2.2, 1.8, .8), mat('#F2A918', { metalness: .4, roughness: .35 })); lock.add(lb); const sh = new T.Mesh(new T.TorusGeometry(.7, .2, 8, 16, Math.PI), mat('#C97F0A', { metalness: .4 })); sh.position.y = .9; lock.add(sh); lock.position.y = 11; lock.visible = false; g.add(lock);
      scene.add(g); stations.push({ id, group: g, landmark: lm, hit, label: null, platform: pl, color, ring, beam, lock });
    }
    train = makeTrain(); scene.add(train);
    /* uchqunlar */
    const sg = new T.BufferGeometry(); const sp = new Float32Array(60 * 3); sg.setAttribute('position', new T.BufferAttribute(sp, 3));
    sparkle = null;
    controls = new OrbitControls(camera, canvas); controls.enableDamping = true; controls.dampingFactor = .08; controls.minDistance = 40; controls.maxDistance = 175;
    controls.minPolarAngle = .35; controls.maxPolarAngle = 1.15; controls.screenSpacePanning = false; controls.rotateSpeed = .6; controls.panSpeed = 1.1;
    controls.touches = { ONE: T.TOUCH.PAN, TWO: T.TOUCH.DOLLY_ROTATE }; controls.mouseButtons = { LEFT: T.MOUSE.PAN, MIDDLE: T.MOUSE.DOLLY, RIGHT: T.MOUSE.ROTATE };
    let down = null;
    canvas.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY, performance.now()]; fly = null; });
    canvas.addEventListener('pointerup', e => { if (!down) return; const moved = Math.hypot(e.clientX - down[0], e.clientY - down[1]); if (moved < 8 && performance.now() - down[2] < 600) pick(e); down = null; });
    addEventListener('resize', resize);
    clock = new T.Clock(); built = true;
  }
  function pick(e) {
    const r = canvas.getBoundingClientRect(); const v = new T.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    const rc = new T.Raycaster(); rc.setFromCamera(v, camera);
    const hits = rc.intersectObjects(stations.map(s => s.hit)); if (!hits.length) return;
    const s = stations.find(s => s.hit === hits[0].object); if (s && onPick) { Snd.click(); onPick(s.id); }
  }
  function resize() { if (!canvas || !canvas.parentNode) return; const w = canvas.parentNode.clientWidth, h2 = canvas.parentNode.clientHeight; renderer.setSize(w, h2, false); camera.aspect = w / h2; camera.updateProjectionMatrix(); }

  /* ---------- public ---------- */
  function mount(el, opts) {
    init(); el.append(canvas); labelsEl = document.createElement('div'); labelsEl.className = 'maplabels'; el.append(labelsEl); stations.forEach(s => s.el = null); labelCache = {}; paused = false; onPick = opts.onPick; resize(); requestAnimationFrame(resize);
    update(opts);
    if (!running) { running = true; loop(); }
  }
  function update({ part: pt, states, current, trainColor }) {
    const ids = CHAPTERS.filter(c => c.part === pt).map(c => c.id); if (pt === 2) ids.push('final');
    if (pt !== part || !curve) { part = pt; buildTrack(ids); }
    props();
    if (trainColor) setTrainColor(trainColor);
    stations.forEach(s => {
      const st = states[s.id] || { state: 'other', title: '', sub: '' };
      const key = st.title + st.sub + st.state;
      if (!s.el || !s.el.isConnected) { s.el = document.createElement('div'); labelsEl.append(s.el); labelCache[s.id] = ''; }
      if (labelCache[s.id] !== key) { s.el.className = 'maplabel ' + (st.state === 'current' ? 'cur' : st.state); s.el.style.setProperty('--sc', s.color); s.el.innerHTML = `<div class="lb">${st.state === 'locked' ? '🔒 ' : ''}${st.title}<small>${st.sub || ''}</small></div><div class="tail"></div>`; labelCache[s.id] = key; }
      s.el.style.display = st.state === 'other' ? 'none' : '';
      const dim = st.state === 'locked' || st.state === 'other';
      s.group.traverse(o => { if (o.isMesh && o.material && o.material.color && o !== s.hit && o !== s.ring && o !== s.beam && !s.lock.children.includes(o)) { if (!o.userData.own) { o.material = o.material.clone(); o.userData.own = true; } o.material.transparent = false; if (o.userData.base === undefined) o.userData.base = o.material.color.getHex(); const c = new T.Color(o.userData.base); if (dim) c.lerp(new T.Color('#C9A77A'), st.state === 'other' ? .35 : .6); o.material.color.copy(c); } });
      s.ring.visible = s.beam.visible = st.state === 'current'; s.lock.visible = st.state === 'locked';
      s.state = st.state;
    });
    const cur = current || ids[0];
    const tt = stationT(cur);
    if (Math.abs(trainTarget - tt) > .001 || !train.userData.placed) { trainTarget = tt; if (!train.userData.placed) { trainT = Math.max(0, tt - .08); train.userData.placed = true; } }
    focus(cur, true);
  }
  /* bekatlar orasidagi sayohat: kamera poyezdni kuzatib boradi */
  let chase = null; const _off = new (window.THREE ? THREE.Vector3 : Object)(22, 30, 36), _tmp = new (window.THREE ? THREE.Vector3 : Object)();
  function travel(fromId, toId, cb) {
    if (!curve || !POS[fromId] || !POS[toId]) { cb && cb(); return; }
    trainT = stationT(fromId); trainTarget = stationT(toId); train.userData.placed = true; fly = null; placeTrain(trainT);
    chase = { cb, toId, spd: Math.max(Math.abs(trainTarget - trainT) / 4.2, .025), t: 0 };
    controls.enabled = false;
  }
  function focus(id, smooth) {
    const [x, z] = POS[id]; const y = height(x, z);
    const target = new T.Vector3(x, y + 2, z + 6); const pos = new T.Vector3(x + 4, y + 50, z + 66);
    if (!smooth) { controls.target.copy(target); camera.position.copy(pos); return; }
    fly = { t: 0, from: controls.target.clone(), fromP: camera.position.clone(), to: target, toP: pos };
  }
  function loop() {
    if (!running) return; raf = requestAnimationFrame(loop);
    const dt = Math.min(clock.getDelta(), .05), time = clock.elapsedTime;
    if (fly) { fly.t = Math.min(1, fly.t + dt * .9); const e = 1 - Math.pow(1 - fly.t, 3); controls.target.lerpVectors(fly.from, fly.to, e); camera.position.lerpVectors(fly.fromP, fly.toP, e); if (fly.t >= 1) fly = null; }
    controls.update();
    /* poyezd */
    if (curve) {
      const diff = trainTarget - trainT; const spd = chase ? chase.spd * Math.min(1, .25 + chase.t * 1.2) : .06;
      if (Math.abs(diff) > .0005) { trainT += Math.sign(diff) * Math.min(Math.abs(diff), dt * spd); train.userData.wheels.forEach(w => w.rotation.x += dt * (chase ? 16 : 8)); }
      placeTrain(trainT);
      if (chase) {
        chase.t += dt; const lp = train.userData.loco.position;
        controls.target.lerp(lp, Math.min(1, dt * 3)); _tmp.copy(lp).add(_off); camera.position.lerp(_tmp, Math.min(1, dt * 2.2));
        if (Math.abs(trainTarget - trainT) <= .0006 || chase.t > 9) { const c = chase.cb, id = chase.toId; chase = null; controls.enabled = true; focus(id, true); setTimeout(() => c && c(), 1300); }
      }
    }
    smoke = smoke.filter(s => { s.life -= dt; s.m.position.y += dt * 1.6; s.m.scale.multiplyScalar(1 + dt * .9); s.m.material.opacity = Math.max(0, s.life / 2) * .8; if (s.life <= 0) { scene.remove(s.m); return false; } return true; });
    clouds.forEach(c => { c.position.x += c.userData.v * dt; if (c.position.x > 110) c.position.x = -110; }); birdsTick(time); propsTick(time, dt);
    if (paused) return;
    const W2 = canvas.clientWidth / 2, H2 = canvas.clientHeight / 2;
    stations.forEach((s, i) => {
      if (s.landmark.userData.spin) s.landmark.userData.spin.rotation.y += dt * .5;
      if (s.state === 'current') { s.ring.scale.setScalar(1 + Math.sin(time * 2.4) * .04); s.landmark.scale.set(1 - Math.sin(time * 3) * .012, 1 + Math.sin(time * 3) * .02, 1 - Math.sin(time * 3) * .012); }
      if (s.lock.visible) s.lock.rotation.y = Math.sin(time + i) * .3;
      if (s.el && s.el.style.display !== 'none') { _v.set(s.group.position.x, s.group.position.y + 13, s.group.position.z).project(camera); const sy = -_v.y * H2 + H2; const vis = _v.z < 1 && Math.abs(_v.x) < 1.05 && sy > 120 && sy < H2 * 2 - 120; s.el.style.visibility = vis ? 'visible' : 'hidden'; if (vis) s.el.style.transform = `translate(${(_v.x * W2 + W2).toFixed(1)}px, ${(-_v.y * H2 + H2).toFixed(1)}px) translate(-50%, -100%)`; }
    });
    const cur = stations.find(s => s.state === 'current');
    if (cur && sparkle) { const p = sparkle.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const a = time * .7 + i * 1.7, r = 5 + (i % 5) * .3; p.setXYZ(i, cur.group.position.x + Math.cos(a) * r, cur.group.position.y + 1 + ((time * 1.5 + i * .37) % 6), cur.group.position.z + Math.sin(a) * r); } p.needsUpdate = true; sparkle.visible = true; } else if (sparkle) sparkle.visible = false;
    renderer.render(scene, camera);
  }
  const puffGeo = () => M.puff || (M.puff = new T.IcosahedronGeometry(.35, 0));
  function puff() {
    if (smoke.length > 40) return; const ch = train.userData.loco.userData.chimney; const p = new T.Vector3(); ch.getWorldPosition(p);
    const m = new T.Mesh(puffGeo(), new T.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: .8, flatShading: true })); m.position.copy(p); m.position.y += .5; scene.add(m); smoke.push({ m, life: 2 });
  }
  function stop() { running = false; cancelAnimationFrame(raf); }
  function pause(v) { paused = !!v; }
  return { mount, update, stop, pause, travel, focus: id => focus(id, true), get ok() { return !!window.THREE; } };
})();
