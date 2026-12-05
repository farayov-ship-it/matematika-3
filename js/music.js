/* Musiqa: o‘zbekona ohanglar (dutor, nay, doira) — WebAudio orqali real vaqtda sintez qilinadi */
'use strict';
const Music = (() => {
  let ctx, master, musicBus, rev, on = true, cur = null, timer = 0, step = 0, nextT = 0, duckG;
  const NOTE = n => 440 * Math.pow(2, (n - 69) / 12);
  function init() {
    if (ctx) return; ctx = Snd.ctx || new (window.AudioContext || window.webkitAudioContext)(); Snd.ctx = ctx;
    master = ctx.createGain(); master.gain.value = .9; master.connect(ctx.destination);
    duckG = ctx.createGain(); duckG.gain.value = 1; duckG.connect(master);
    musicBus = ctx.createGain(); musicBus.gain.value = .32; musicBus.connect(duckG);
    /* sun’iy zal aks-sadosi */
    rev = ctx.createConvolver(); const len = ctx.sampleRate * 1.8, ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
    rev.buffer = ir; const rg = ctx.createGain(); rg.gain.value = .22; rev.connect(rg).connect(musicBus);
  }
  function env(g, t, a, d, peak, sus = 0) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(Math.max(.0001, sus), t + a + d); }
  /* dutor — Karplus-Strongga o‘xshash tez so‘nuvchi tor */
  function dutar(n, t, vel = 1, len = .5) {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    o.type = 'sawtooth'; o2.type = 'triangle'; o.frequency.value = NOTE(n); o2.frequency.value = NOTE(n) * 1.003;
    f.type = 'lowpass'; f.Q.value = 6; f.frequency.setValueAtTime(3800, t); f.frequency.exponentialRampToValueAtTime(500, t + len * .8);
    env(g, t, .004, len, .16 * vel); o.connect(f); o2.connect(f); f.connect(g); g.connect(musicBus); g.connect(rev);
    o.start(t); o2.start(t); o.stop(t + len + .1); o2.stop(t + len + .1);
  }
  /* nay (ney) — vibratoli puflama */
  function ney(n, t, len) {
    const o = ctx.createOscillator(), lfo = ctx.createOscillator(), lg = ctx.createGain(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    o.type = 'sine'; o.frequency.value = NOTE(n); lfo.frequency.value = 5.5; lg.gain.value = NOTE(n) * .012; lfo.connect(lg).connect(o.frequency);
    const nz = ctx.createBufferSource(); nz.buffer = noiseBuf(); const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = NOTE(n) * 2; nf.Q.value = 3; const ng = ctx.createGain(); ng.gain.value = .02;
    f.type = 'lowpass'; f.frequency.value = 2600;
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .08); g.gain.setValueAtTime(.12, t + len * .75); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(f).connect(g); nz.connect(nf).connect(ng).connect(g); g.connect(musicBus); g.connect(rev);
    o.start(t); lfo.start(t); nz.start(t); o.stop(t + len + .05); lfo.stop(t + len + .05); nz.stop(t + len + .05);
  }
  function bass(n, t, len) { const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter(); o.type = 'triangle'; o.frequency.value = NOTE(n); f.type = 'lowpass'; f.frequency.value = 600; env(g, t, .01, len, .28, .05); o.connect(f).connect(g).connect(musicBus); o.start(t); o.stop(t + len + .1); }
  function pad(ns, t, len) { ns.forEach(n => { const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = NOTE(n); o.detune.value = (Math.random() - .5) * 14; f.type = 'lowpass'; f.frequency.value = 900; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.025, t + len * .3); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(f).connect(g); g.connect(musicBus); g.connect(rev); o.start(t); o.stop(t + len + .05); }); }
  let nb; function noiseBuf() { if (nb) return nb; nb = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return nb; }
  /* doira: “bum” (markaz) va “tak” (chet) */
  function doira(kind, t, vel = 1) {
    if (kind === 'D') { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(55, t + .18); env(g, t, .003, .25, .5 * vel); o.connect(g).connect(musicBus); o.start(t); o.stop(t + .3); }
    const s = ctx.createBufferSource(); s.buffer = noiseBuf(); const f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = kind === 'D' ? 'lowpass' : 'bandpass'; f.frequency.value = kind === 'D' ? 900 : kind === 'S' ? 9000 : 3200; f.Q.value = kind === 'S' ? .7 : 1.4;
    env(g, t, .002, kind === 'S' ? .05 : .09, (kind === 'D' ? .25 : kind === 'S' ? .09 : .22) * vel); s.connect(f).connect(g); g.connect(musicBus); if (kind === 'T') g.connect(rev); s.start(t); s.stop(t + .2);
  }
  /* ---- kuylar ---- (har bir qadam = 1/8) */
  const THEMES = {
    map: { bpm: 112, root: 62, scale: [0, 2, 4, 5, 7, 9, 10, 12, 14, 16], prog: [0, 0, 5, 4, 3, 3, 4, 0], drum: 'D.TTD.T.D.TTD.TS', lead: 'ney',
      motif: [[7, 2], [9, 1], [7, 1], [5, 2], [4, 2], [5, 1], [4, 1], [2, 2], [0, 2], [2, 2], [4, 3], [null, 1], [7, 1], [8, 1], [9, 2], [7, 2], [5, 2], [4, 1], [5, 1], [4, 2], [2, 2], [0, 4], [null, 2]] },
    play: { bpm: 84, root: 57, scale: [0, 2, 4, 7, 9, 12, 14, 16, 19, 21], prog: [0, 5, 3, 4], drum: 'D...T...D.T.T...', lead: 'dutar', sparse: true,
      motif: [[4, 2], [5, 2], [4, 1], [2, 1], [3, 4], [null, 2], [2, 2], [1, 2], [0, 4], [null, 4]] },
    boss: { bpm: 138, root: 50, scale: [0, 1, 4, 5, 7, 8, 10, 12, 13, 16], prog: [0, 0, 1, 0, 5, 4, 1, 0], drum: 'DTTDTTD.DTTDTSTS', lead: 'dutar', fast: true,
      motif: [[4, 1], [3, 1], [2, 1], [1, 1], [2, 2], [4, 2], [5, 1], [4, 1], [3, 1], [2, 1], [1, 4], [7, 1], [6, 1], [5, 1], [4, 1], [3, 2], [2, 2], [1, 1], [2, 1], [1, 1], [0, 1], [0, 4]] },
  };
  const CHORD = { 0: [0, 4, 7], 1: [1, 5, 8], 3: [5, 9, 12], 4: [7, 11, 14], 5: [9, 12, 16] };
  function schedule() {
    const th = THEMES[cur]; if (!th) return;
    const spb = 60 / th.bpm / 2; // 1/8
    while (nextT < ctx.currentTime + .25) {
      const s = step, bar = Math.floor(s / 16), pos = s % 16, deg = th.prog[bar % th.prog.length];
      const root = th.root + (th.scale[deg % th.scale.length] || 0) - (deg > 6 ? 12 : 0);
      /* doira */
      const ch = th.drum[pos]; if (ch && ch !== '.') doira(ch, nextT, pos % 4 === 0 ? 1 : .7);
      if (th.fast && pos % 2 === 1) doira('S', nextT, .5);
      /* bas */
      if (pos === 0 || pos === 6 || (pos === 10 && !th.sparse)) bass(root - 12, nextT, spb * 3);
      /* akkord fon */
      if (pos === 0) pad((CHORD[deg] || [0, 4, 7]).map(x => th.root + x - (th.fast ? 0 : 0)), nextT, spb * 16);
      /* dutor arpejio */
      if (!th.sparse || pos % 2 === 0) { const ar = (CHORD[deg] || [0, 4, 7]); const n = th.root + 12 + ar[(pos >> (th.sparse ? 1 : 0)) % 3] + (pos % 8 >= 4 ? 12 : 0); if (pos % 2 === 0 || th.fast) dutar(n, nextT, .45, spb * 2); }
      /* kuy */
      if (bar % 4 !== 3 || th.fast) {
        const mi = melodyAt(th, s);
        if (mi) { const n = th.root + 12 + th.scale[Math.min(mi.deg, th.scale.length - 1)]; if (th.lead === 'ney') ney(n, nextT, mi.len * spb * .95); else dutar(n + 12, nextT, 1.1, mi.len * spb * 1.4); }
      }
      nextT += spb; step++;
    }
  }
  function melodyAt(th, s) {
    const total = th.motif.reduce((a, m) => a + m[1], 0); let p = s % total, acc = 0;
    const variant = Math.floor(s / total) % 3;
    for (const [d, l] of th.motif) { if (p === acc) return d === null ? null : { deg: d + (variant === 1 && d < 5 ? 2 : 0), len: l }; acc += l; }
    return null;
  }
  function play(name) {
    if (!on) { cur = name; return; }
    try { init(); } catch (e) { return; }
    if (ctx.state === 'suspended') ctx.resume();
    if (cur === name && timer) return;
    stop(true); cur = name; step = 0; nextT = ctx.currentTime + .1;
    musicBus.gain.cancelScheduledValues(ctx.currentTime); musicBus.gain.setValueAtTime(.0001, ctx.currentTime); musicBus.gain.exponentialRampToValueAtTime(name === 'play' ? .22 : .32, ctx.currentTime + 1.2);
    timer = setInterval(schedule, 60); schedule();
  }
  function stop(keep) { clearInterval(timer); timer = 0; if (!keep) cur = null; }
  function jingle(kind) {
    try { init(); } catch (e) { return; }
    const t = ctx.currentTime + .02, R = 62;
    const seq = kind === 'win' ? [[0, 0], [4, .12], [7, .24], [12, .36], [7, .5], [12, .62], [16, .74]] : kind === 'lose' ? [[7, 0], [6, .2], [5, .4], [4, .6]] : [[0, 0], [7, .1], [12, .2]];
    seq.forEach(([n, d]) => dutar(R + 12 + n, t + d, 1.4, .6));
    if (kind === 'win') { doira('D', t); doira('T', t + .24); doira('D', t + .5); doira('T', t + .62); doira('T', t + .74); pad([R + 12, R + 16, R + 19], t + .74, 1.6); }
  }
  function duck(v) { if (!ctx) return; duckG.gain.cancelScheduledValues(ctx.currentTime); duckG.gain.setTargetAtTime(v ? .25 : 1, ctx.currentTime, .12); }
  function setOn(v) { on = v; if (!v) stop(true); else if (cur) { const c = cur; cur = null; play(c); } }
  return { play, stop, jingle, duck, setOn, get on() { return on; } };
})();
