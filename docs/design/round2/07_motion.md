# 07 — Motion & Juice — Round 2

## 1. Agreements
- **Play loop** (02, 03, 04, 09): a fixed 3×4 keypad and a persistent shell, so only the task card swaps.
- **Sequencing** (01, 02, 03): stars land one by one, confetti comes after them, coins fly to a counter, and every beat is skippable.
- **Mistakes aren't punishments** (03, 09).
- **Perf rules** (05, 10): transform/opacity only, no blur over WebGL, render on demand.
- **Meaningful ornament motion** (01, 08): 01's glaze-fire unlock replaces my "lock breaks".

## 2. Disagreements
- **09 and 03 vs my R1 "wrong digits shake then fade":** I concede. The wrong digit stays amber and struck through, because 09's diagnosis needs it.
- **02 §6 "1st wrong: field turns red, 6px shake":** I object. Red contradicts 03 and 09. Use amber and a ±5px wobble (320ms) on the *field only*.
- **04 button press (80ms translate, no release):** I adopt the bevel collapse over my `scale(.94)`, since scaling ink outlines shimmers. I keep a 200ms release spring, because a dead release feels like a web button.
- **03 "focus slot pulses forever (1.2s loop)":** I object. 10 caps loops at 3, and a pulse beside digits is noise. The ring *travels* to the next cell (200ms), pulses once, and breathes again only after 8s idle.
- **03 "mascot animates only when talking":** Partly. A frozen character reads as broken, so keep blink and 1.5% breathing, but no bobbing or gestures while typing.
- **01 "map stays alive and blurred 6px behind sheets":** I object, citing 05 and 10. Freeze the map at 0 fps and use a dim scrim with no blur.
- **My own combo 10 (coin rain, hue shift, 1.4s banner):** I concede to 09 (no pressure) and 03 (inflation). Combo counts first-try answers, never speed, and caps at tier 5. A break is silent.
- **My R1 reduced-motion CSS (`*{animation-duration:1ms!important}`):** I retract it. It kills meaningful state changes. Override the tokens and use designed equivalents instead.

## 3. Conflicts to resolve (my vote)
| Conflict | Options | Vote |
|---|---|---|
| Correct colour | 03/04 leaf green vs 10 teal | **Leaf green + ✓ + pop** vs **amber + ↻ + wobble**. The motion differs too, for colour-blind kids. |
| Revealed answer colour | 02 amber / 04 plum / R1 blue | **Plum**, typed in at 80ms/digit |
| Auto-advance | 02 700ms / 03 900ms | **900ms, tap to skip** (column tasks 1100ms) |
| Boss heart loss | every miss / 03 2nd miss only | **2nd miss.** The 1st plays only 06's wind-up tell. |
| Boss intro | 02 2.5s versus splash | **2s max, skippable, once per boss** |
| Results ambient | 04 rotating sunburst / 08 shamsa | **Shamsa, 40s/turn**, using 1 loop slot |
| Celebration cap | 03 2.5s | **Agree: 2.5s max for anything automatic** |

## 4. My 5 non-negotiables
1. **Under 100ms touch response.** Feedback on `pointerdown`, and the verdict within 150ms of ✔.
2. **Never cover the child's answer.** One hero animation at a time, with no full-screen ✅ or confetti over stars.
3. **Gentle errors.** No screen shake, red flash or harsh sound on mistakes. Shake is only for the child *hitting* the boss.
4. **Budget.** Transform/opacity only, `dt`-based physics, ≤3 loops, ≤12 sprites, ≤120 particles (60 on low), all tier-aware.
5. **Calm mode is designed, not deleted.** `prefers-reduced-motion` plus a parent toggle "Tinch rejim / Спокойный режим", with an equivalent for every effect.

## 5. Final tokens and P0 list
```css
:root{
 --e-out:cubic-bezier(.22,1,.36,1);    --e-in:cubic-bezier(.55,0,.75,.2);
 --e-inout:cubic-bezier(.65,0,.35,1);  --e-snap:cubic-bezier(.2,0,0,1);
 --e-spring:cubic-bezier(.34,1.56,.64,1);  /* buttons, chips */
 --e-reward:cubic-bezier(.18,1.7,.5,1);    /* stars, badges only */
 --t-press:70ms; --t-release:200ms; --t-micro:150ms; --t-ui:250ms;
 --t-screen:350ms; --t-reward:600ms; --t-hero:900ms;
 --t-stagger:80ms; --t-lock:700ms; --t-advance:900ms; --t-celebrate-max:2500ms;
}
.calm{ --t-micro:1ms; --t-reward:200ms; --t-hero:250ms; --e-spring:var(--e-out); --e-reward:var(--e-out); }
```
Exits run at 70% of the enter duration. No overshoot on text. The camera uses `--e-inout` (05's 0.9s fly).

**P0 juice:**
1. **Press:** Bevel collapse, then spring. The digit drops into its cell (09).
2. **Correct:** Field pop and ring at t0, sparks at +120ms, and at +200ms up to 8 coins fly to the run counter, which rolls.
3. **Try again:** amber wobble, struck digit, soft "bonk", and the 💡 glows once.
4. **Reveal:** a plum type-in. Column tasks go right to left.
5. **Task swap:** the card goes out left (180ms) and in right (320ms), and the train advances one lantern.
6. **Results:** stars at 350ms with rising chimes, then count-up, then ≤1.5s of confetti, then Next.
7. **Boss:** 70ms hit-stop, white flash and a ghost HP bar; the heart cracks on the 2nd miss; "reformed" defeat (06).
8. **Plumbing:** the `seq()` helper, time-based confetti, `.calm`, and `haptic()`.

**P1:** chest, glaze-fire unlock, badge flip, combo chip, the "tushir" digit arc, and drawn-in operation arcs.
