# 07 — Motion & Game-Feel ("Juice") — Round 1

## 1. Critique of current motion

**Overall:** the game has a lot of animation but no motion language. Almost everything uses one overshoot curve (`cubic-bezier(.2,.9,.3,1.1)` / `(.2,1.3,.4,1)`) and fires at the same instant, so it feels "bouncy web page", not "premium game". Juice is plentiful but has no rhythm (anticipation → impact → settle → reward).

| Area | Problem (from code + screenshots) |
|---|---|
| Screen transitions | `.screen` plays `scrIn` on every `render()`, so each new task re-animates the whole play screen (header, train track, keypad) rather than just swapping the task card. There is no exit animation, so screens hard-cut and then fade in. Map → station sheet is fine (`sheetUp`), but the sheet has no drag-to-dismiss and no exit. |
| Button press | `.btn:active` is a 100 ms linear `translateY(4px)` with no release spring and no squash. Keypad keys give no feedback inside the field (the digit just appears). Feedback on touch-up (not touch-down) adds latency on tablets. |
| Correct | Five things fire on the same frame: `Snd.ok`, `FX.stars`, `floatText "+7 🪙"`, a 150 px `bigcheck` emoji **over the task**, and the mascot's happy line. The child can't see their own correct answer get confirmed, because the giant ✅ covers it. Coins float up and vanish. They never travel to the counter, so the counter `pop` is unrelated to them. |
| Wrong | The same `shake` (±8 px, 400 ms) is used for wrong answers, hearts, an empty name and "not enough coins". It is fine for errors but too punitive for an 8-year-old's first miss. Red disappears after 900 ms, with no "try again" cue on the field. |
| Combo | Text only (`🔥 3 combo`) with a `pop`, and nothing escalates. Combo 10 feels the same as combo 2. |
| Results | `FX.confetti` fires at t = 0 from the centre while the stars land at 250/500/750 ms, so confetti covers star 2 (visible in `tablet_07_results.png`). Stats are static, with no count-up. Stars all use the same `starIn`, with no thud, sparkle or per-star sound. |
| Chest | The infinite `wiggle` in the idle state is constant noise. Opening it swaps the text to 🪙, with no anticipation, lid, burst or coin shower. |
| Boss | `#hp` is a 500 ms width transition with no hit flash, no hit-stop and no "ghost" damage bar. Hearts are re-rendered as text (`❤️❤️🖤`), so the lost heart doesn't break, the row just shakes. A monster defeat gets 600 ms and then the results screen. |
| Tech | Confetti physics is frame-based (`vy += .32` per frame), so on a 30 fps Android tablet it runs at half speed. The canvas is full DPR with 180 particles. There is no `prefers-reduced-motion` and no haptics anywhere. |

## 2. Motion tokens

```css
:root{
  /* easing */
  --e-out:      cubic-bezier(.22,1,.36,1);     /* default enter (easeOutQuint) */
  --e-in:       cubic-bezier(.55,0,.75,.2);    /* exits, fast & decisive */
  --e-inout:    cubic-bezier(.65,0,.35,1);     /* camera, train, progress */
  --e-spring:   cubic-bezier(.34,1.56,.64,1);  /* small overshoot: buttons, chips */
  --e-bounce:   cubic-bezier(.18,1.9,.5,1);    /* big reward pops: stars, badges */
  --e-snap:     cubic-bezier(.2,0,0,1);        /* press-down, instant feel */
  /* durations */
  --t-press: 70ms;  --t-release: 220ms; --t-micro: 160ms;
  --t-ui: 260ms;    --t-screen: 380ms;  --t-reward: 600ms; --t-hero: 900ms;
}
```

Rules: (1) **Press on `pointerdown`**, act on `pointerup`. (2) Enter = `--e-out`, exit = `--e-in` at ~70% of the enter duration. (3) Overshoot only on rewards and toys, never on text the child must read. (4) Only `transform` and `opacity` are animated (no `width`, no `filter` animation, no `backdrop-filter` on moving layers). (5) A max of **one hero animation at a time**. Everything else gets staggered 60–120 ms.

## 3. Juice table

| Event | Visual | Dur / easing | Sound | Haptic |
|---|---|---|---|---|
| Tap (any button) | scale .94 + y+3, shadow collapses; release springs to 1.03 → 1 | 70 ms snap / 220 ms spring | click | — |
| Keypad key | key squash; digit drops into the field (y −12→0, scale 1.25→1); field glows 1 frame | 70 / 180 ms spring | key (random pitch ±5%) | 8 ms |
| Backspace | digit shrinks/fades left | 140 ms in | low tick | 8 ms |
| **Correct** (sequenced) | t0: the field turns green and scales 1.08→1, plus a ring burst (pure CSS). t+120: 8–12 star sparks from the field. t+200: coin sprites fly along a bezier to the HUD counter. t+700: the counter ticks up and bumps. The mascot cheers. **No full-screen ✅ over the task** (a small ✓ badge pins to the field instead). | ≈900 ms total | ok, then a coin "tink" per coin arriving (pitch rising) | 15 ms |
| Wrong (1st try) | gentle shake ±5 px ×2, field tints rose, mascot tilts head "hmm". Digits shake **then fade out** and the cursor returns. | 320 ms | soft "bonk" (not a sawtooth buzz) | 30 ms |
| Wrong (2nd, reveal) | the correct answer types in, digit by digit, in blue (a teaching moment, not a punishment) | 80 ms/digit | — | — |
| Combo 3 | flame chip slides in at the HUD, scale-spring | 260 ms | +1 semitone on ok | 15 ms |
| Combo 5 | the chip grows and gets a flame flicker loop. Card border gets a gold shimmer sweep (one pass). Mascot dance. | 600 ms | sparkle sting | 15-40-15 |
| Combo 10 | a "OLOVLI!" banner swoops through (skew-in, hold 500 ms, out). Background hue warms. Coin rain from the top (30 coins). | 1.4 s | fanfare stinger | 20-40-20-40-60 |
| Combo break | the chip "extinguishes" (smoke puff, fade). No negative sound. | 300 ms | — | — |
| Level 1★ | panel rises, 1 star thuds in, stats count up, the camel waves | 0.4 s + 1.2 s | single star chime | 30 |
| Level 2★ | as above, 2 stars, light confetti **after** the last star | +0.35 s/star | 2 chimes, pitch rising | 30 per star |
| Level 3★ | 3 stars with a camera punch-in (scale 1.04) on star 3, golden rays, full confetti, "Mukammal!" stamp | ~2.4 s | 3 chimes + win jingle | 30/30/80 |
| Coin fly-to-counter | 3–8 coins (capped) on a quadratic bezier with a 40 ms stagger, scale 1→.6. The counter odometer rolls. | 550 ms `--e-inout` | tink each | 5 each (max 3) |
| New badge | dim overlay. The badge flips in (rotateY 90°→0) with a bounce, a light sweep crosses it, then it minimises into the Badges nav icon (fly + icon bump). | 1.6 s | sting | 40-30-80 |
| Chest open | anticipation shake that increases (3 pulses, 600 ms), squash, lid pops (rotate −35°, y −20), light beam, coins burst out in an arc and then fly to the counter, amount counts up | 2.2 s | rattle, pop, coin cascade | 10-10-10-120 |
| Station unlock | the lock icon shakes, breaks into 2 halves (fall + fade), the station colour floods in (grey→colour lerp in 3D over 800 ms), flag rises, sparkle ring | 1.5 s | unlock clang + chord | 60-40-100 |
| Train travel (map) | camera dolly with `--e-inout` (replace cubic ease-out). The train follows a spline with a slight bank, a steam puff every 300 ms and a whistle on depart. Arrival: small bounce, then the station sheet slides up. | 1.6–2.4 s (distance-scaled) | chug loop + whistle | 20 on arrival |
| Boss hit (child correct) | orb projectile. On impact: **hit-stop 70 ms** (pause 3D anim), monster white flash 2 frames, squash/knockback, damage number pops. HP bar: the front bar drops instantly, a pale "ghost" bar drains after 300 ms. Mild screen shake 4 px. | 600 ms | hit + crunch | 40 |
| Boss attack (child wrong) | the monster winds up (scale-back 200 ms), lunges. One heart **cracks and pops** (2 halves fall). Vignette pulses rose 1× (opacity .25). **No full-screen shake.** | 700 ms | whoosh + soft thud | 60 |
| Boss defeat | slow-mo (0.4× speed for 600 ms), the monster squashes, spins, poofs into stars and coins. Coins fly to the counter. The camel jumps. Then results. | 2 s | big stinger | 50-50-50-200 |
| Hearts low (1) | the last heart pulses (scale 1↔1.12, 900 ms loop) | loop | — | — |

**JS sequencing helper** (replaces the instant cluster in `Play.submit`):

```js
const seq = (...steps) => steps.reduce((p,[ms,fn]) => p.then(()=>sleep(ms)).then(fn), Promise.resolve());
seq([0,  ()=>{ el.classList.add('ok-pop'); Snd.ok(); haptic(15); }],
    [120,()=> FX.stars(el, 10)],
    [80, ()=> FX.coinsTo(el, $('#coinCount'), Math.min(gain,8))],
    [0,  ()=> this.say(tr(pick(PHRASES.ok)),'happy')]);
```

**Coin flight** (DOM sprites with Web Animations API, compositor-only):

```js
FX.coinsTo = (from, to, n) => { const a=from.getBoundingClientRect(), b=to.getBoundingClientRect();
  for (let i=0;i<n;i++){ const c=h('div.flycoin','🪙'); document.body.append(c);
    const dx=b.left-a.left, dy=b.top-a.top, mx=dx*.3+rnd(-60,60), my=dy-120;
    c.animate([{transform:`translate(${a.left}px,${a.top}px) scale(1)`},
               {transform:`translate(${a.left+mx}px,${a.top+my}px) scale(1.2)`,offset:.45},
               {transform:`translate(${b.left}px,${b.top}px) scale(.6)`,opacity:.9}],
      {duration:550,delay:i*40,easing:'cubic-bezier(.65,0,.35,1)'})
     .onfinish=()=>{c.remove(); Snd.coin(); bumpCounter();};
  }};
```

**Key CSS snippets:**

```css
.btn,.key{transition:transform var(--t-release) var(--e-spring),box-shadow var(--t-release) var(--e-spring)}
.btn.is-down,.key.is-down{transform:translateY(3px) scale(.94);transition-duration:var(--t-press);transition-timing-function:var(--e-snap)}
@keyframes okPop{0%{transform:scale(1)}35%{transform:scale(1.08)}100%{transform:scale(1)}}
@keyframes ring{from{transform:scale(.6);opacity:.9}to{transform:scale(1.8);opacity:0}}
.field.ok::before{content:'';position:absolute;inset:-6px;border-radius:inherit;border:4px solid var(--mint);animation:ring .5s var(--e-out) forwards}
@keyframes softShake{0%,100%{transform:none}25%{transform:translateX(-5px)}50%{transform:translateX(4px)}75%{transform:translateX(-2px)}}
@keyframes starThud{0%{transform:scale(2.2) rotate(-25deg);opacity:0}60%{transform:scale(.9);opacity:1}100%{transform:scale(1)}}
@keyframes heartBreak{to{transform:translateY(30px) rotate(25deg);opacity:0}}
@keyframes chestCharge{0%,100%{transform:rotate(0)}20%{transform:rotate(-4deg)}40%{transform:rotate(5deg) scale(1.04)}60%{transform:rotate(-7deg) scale(1.08)}80%{transform:scaleY(.86) scaleX(1.1)}}
.hpghost{transition:transform .5s .3s var(--e-out);transform-origin:left}  /* scaleX, not width */
```

**Count-up stats:** `rAF` lerp from 0 to the value over 700 ms with `--e-out`, starting after the last star. It ticks a soft sound every 4th increment.

## 4. Screen transitions

Use one consistent metaphor, **"the journey moves forward"**:
- **Map → Play:** the tapped tile zooms (shared element, FLIP) into the task card while the map blurs and dims. 380 ms.
- **Task → next task:** only the card animates. The old card exits left (x −40, opacity 0, 180 ms `--e-in`), the new one enters from the right (x 60→0, 320 ms `--e-out`). The train on the progress track chugs to the next dot (`--e-inout`, 400 ms) with a puff. The HUD and keypad **never re-render**. Remove `scrIn` from `.screen` during play (render the card into a persistent shell).
- **Play → Results:** the card lifts and fades, the backdrop warms to gold, and the panel rises with a spring.
- **Modal / sheet:** enter 300 ms `--e-out`, exit 200 ms `--e-in`. The sheet supports a downward swipe with rubber-banding.
- **Back:** mirror direction (enter from left).

Implementation: use the View Transitions API where supported (Chrome Android 111+) and a class-based fallback (`.leaving` → wait `animationend` → swap) elsewhere.

## 5. Idle animations (a calm baseline, so rewards stand out)

- Camel: breathing (scaleY 1↔1.015, 3.2 s), blink every 3–6 s (random), occasional ear flick or look at the task. **No constant bobbing of every emoji.** Remove `bob` from logos and tiles.
- Ready chest / next station: a *periodic* nudge (one wiggle every 4 s plus a shimmer sweep), not an infinite wiggle.
- Next level tile: a soft glow pulse (opacity of a pseudo-element, 2 s).
- Background: slow parallax clouds/ornament drift (≥40 s loops). The results rays spin at 30 s.
- After 8 s of inactivity on a task, the camel points at the field and the active field gets a gentle "breath" glow (help, not nagging).

## 6. Reduced motion

```css
@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{animation-duration:1ms!important;animation-iteration-count:1!important;transition-duration:1ms!important}
  .fx-optional{display:none}            /* rays, rain, banners */
}
```

```js
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches || Store.data.settings.calm;
```

In reduced mode: confetti becomes a static star burst image that fades in 200 ms; coin flights become a counter crossfade; shakes become a colour tint plus an icon; there is no camera shake, slow-mo or 3D camera fly (cut with a 200 ms fade). Add a **"Tinch rejim / Спокойный режим"** toggle in settings for parents, because many kids' tablets have no OS setting enabled.

## 7. Haptics

```js
const haptic = p => { if (!RM && Store.data.settings.haptics!==false && navigator.vibrate) navigator.vibrate(p); };
```

Durations are listed in the table. Rules: never vibrate more than once per 100 ms, keep patterns ≤300 ms total, keep wrong-answer haptics short (30 ms), use none on the keypad when sound is off and the child is in "focus" tests (control works), and add a settings toggle. iOS Safari ignores `vibrate`, so the visual and sound feedback must carry the feel on their own.

## 8. Performance guardrails

- Confetti: switch to time-based physics (`dt`), cap the DPR at 1.5, use ≤120 particles (≤60 on low tier), and pool particles.
- Use `scaleX` on HP and progress bars instead of `width`. Use `will-change` only during an animation.
- Cap simultaneous WAAPI sprites at about 12. Skip coin flights if the frame time is above 40 ms (adaptive tier from the perf engineer).
- 3D hit-stop and slow-mo are done by scaling `dt` in the `Stage3D` loop, which needs no extra cost.
