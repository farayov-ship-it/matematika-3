# 03 — Child UX: Round 2 (debate)

Test I apply to every idea: **does it make the task harder, pull the eye off the math, or add a decision an 8-year-old shouldn't have to make?**

## 1. Agreements
- **3×4 keypad** (01, 02, 04, 09, 10), docked in one place, not covering the field (02 found the phone_06 overlap bug).
- **One primary CTA per screen.** Results get one dominant "Keyingi" button (01, 02, 04). No error count shown to the child (02).
- **Opaque ivory/ganch reading surface. No ornament behind math** (01, 04, 08, 10).
- **Stars land one by one, confetti only after them** (01, 07). Coins fly to the counter (02, 07). The train moves on the progress rail.
- **Parent area behind a gate**; guided 3-task first lesson (02).
- **Hint ladder and step-level escalation** (09). This is the strongest learning idea on the team.

## 2. Disagreements
- **02 §6 / 04 §5: first wrong answer = red field + shake + field clears.** *Harder and shaming.* Red reads as "you failed"; clearing forces retyping. Amber + ↻, keep digits, edit.
- **02 / 07: answer revealed after the 2nd miss.** *Harder for learning.* Two misses are normal at this age. Use the 3-level ladder from 09, counted per step.
- **07 combo 10: "OLOVLI!" banner, 30-coin rain, background hue shift (1.4 s) during the task run.** *Distracting* and inflates rewards. Mid-task effects stay ≤900 ms, inside the HUD.
- **09: hints cost coins in boss mode.** *Punishes asking for help*, which is exactly the behaviour we want. Hints are always free.
- **09: word problem, 4 mandatory beats including tapping a "qisqa shart".** *Too complicated* as default (~8 taps before solving). Required only in the lesson teaching the short condition; elsewhere beats 2–3 are hints.
- **01: the boss "cackles" on a wrong answer.** *Mocks the child.* The boss attacks (06's wind-up is fine) but never laughs at a mistake.
- **02: 3D mascot 340×300 next to the task.** *Distracting*: it competes with the equation.
- **04: phone labels 13 px, `--t-label` 15/13.** Below the 16 px floor. Shorten labels instead of shrinking type.
- **05: clouds drifting in front of the camera.** They hide the map while the child looks for the next station.
- **10: teal/orange feedback pair.** Kids already know green = right. Keep green + ✓ / amber + ↻; shape and sound cover colour-blindness.

## 3. Conflicts to resolve (my vote)
| # | Conflict | Options | Vote |
|---|---|---|---|
| C1 | Keypad order | 1-2-3 top (01, 02, 03, 09) vs 7-8-9 top (04) | **1-2-3 top.** Phones are what kids use; calculators are not. |
| C2 | "Wrong" colour | red/pom (02, 04), rose (07), amber (03, 09), orange (10) | **Amber + ↻**. Red only for boss hearts. |
| C3 | Misses before reveal | 2 (02, 07) vs 3-step ladder (03, 09) | **3, per step.** Child copies the answer; item re-queued. |
| C4 | Digits after a miss | clear (02, 07) vs keep (03, 09) | **Keep, editable**, wrong digit amber. |
| C5 | Map navigation | no bottom nav (01, 02) vs 5 tabs (04) | **No tab bar.** 3–4 large corner buttons with icon + one word. |
| C6 | Mascot in play | 340 px 3D (02), 160 px (06), 96 px (03, 04) | **≤160 tablet / 64 phone**, still unless reacting. |
| C7 | Mid-task juice | escalating banners (07) vs HUD-only (03) | **HUD-only, ≤900 ms.** Combo visuals peak at results. |
| C8 | Hint cost in boss | coins (09) vs free | **Free.** |
| C9 | Boss at 0 hearts | not specified | **"Bo‘tajon yordam beradi"**: continue with a hint. No game over on a control test. |

## 4. My 5 non-negotiables
1. **The play skeleton never moves.** Task card, keypad and ✔ sit in the same place on every task type, boss included. Compare and choice answers use the same dock. ✔ is disabled until the answer is complete. Nothing ever covers the active field.
2. **No shame, ever.** No red on a first miss. No error counts shown to the child. Digits are kept. A 3-step ladder leads to copying the answer, which still earns 1 coin. Hints are free. No game over on control tests. No loss-framed streaks or timers.
3. **Readable for an 8-year-old.**
   - Nothing child-facing under 16 px.
   - Task text ≥22 px, math ≥44 px (tablet).
   - Bubbles ≤8 words, word problems ≤4 lines.
   - Label boxes sized for Uzbek length + 20%.
   - Word problems get a 🔊 button next to them.
4. **One focus at a time.** During a task the only things that move are the active slot and a short mascot reaction. One CTA per screen. Every celebration is ≤2.5 s and skippable. Big celebrations only at lesson end, streak results and boss defeat.
5. **We test with children before polish.** A paper/HTML prototype of map → play → results goes to 6 children (3 Uzbek, 3 Russian, mixed boys and girls). Pass criteria:
   - Finds the next lesson in under 10 s without help.
   - Finishes a column-addition task without an adult.
   - Recovers from a wrong answer without asking.

   Any fail blocks visual polish on that screen.
