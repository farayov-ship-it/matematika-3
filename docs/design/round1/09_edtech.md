# 09 — EdTech Instructional & Math-Visualization Design (Round 1)

## 1. Diagnosis: the widgets test answers but don't teach
- **Expression `6·8+21:7 = □`**: one box for the whole answer. This is the order-of-operations lesson, but the order is never shown: no arcs, no step numbers, no partial results. A left-to-right error looks the same as an arithmetic slip.
- **Column arithmetic**:
  - The structure is right: carry row, then the line, then focus moving right to left.
  - Carry boxes are optional and never checked.
  - There are no place-value labels and no highlight on the active column.
  - The grid is faint, and the key instruction is 14px grey.
  - Feedback arrives only after the whole number is entered.
- **Long division (*burchak usulida*)**: the corner shape is correct, but the child types **only quotient digits**. Products, subtractions and brought-down digits draw themselves, which skips 3 of the textbook's 4 steps (*bo‘l → ko‘paytir → ayir → tushir*). The layout also lacks two things teachers mark on the board: the arc under the first incomplete dividend and the dots predicting how many digits the quotient has. Digit positions are hard-coded em margins.
- **Cipher**: each row reads `□+46=99−17  □ = [ ]`, so the □ appears twice. The dark "???" slots have no visible link to the rows, and the ordering rule is abstract grey text.
- **Compare**: the big buttons are good, but "267+245 ? 267+275" is a strategy task (equal parts cancel) and nothing points at it.
- **Hints / errors**:
  - One static sentence per task type; pressing hint again repeats it.
  - A wrong answer gets a random "bad" phrase plus a shake.
  - After 2 misses the whole answer pops in, and only then does the explanation appear, with no worked steps.
- **Keypad**: a 6×2 layout that matches no layout kids know, centred far from the fields. ✔ looks active even when every field is empty.

## 2. Principles
1. **One glowing target at a time**: a pressed key's digit visibly flies to that cell.
2. **Show the method**: multi-step widgets follow the textbook's steps, and partial results stay on screen.
3. **Diagnose, then nudge**: match wrong answers against known error patterns and give a specific message.
4. **Hint ladder**:
   - **L1 Nudge**: spotlight where to look, plus ≤8 spoken words.
   - **L2 Strategy**: a visual of the method drawn on the task itself.
   - **L3 Worked step**: show only the current step as a ghost; the child confirms it.
5. **Kind errors**: no red X. A wrong digit turns amber, wobbles once and stays faintly visible (struck through) beside the next attempt. The mascot says "Keling, tekshiramiz" (let's check), never "Noto‘g‘ri".
6. **Game framing**: widgets are world objects (slate, cipher chest, caravan scale), not form boxes.

## 3. Widget redesigns

**Expression (order of operations).**
- Large glyphs (≥40px) on a slate.
- Numbered tokens ①② drop above the operators in the correct order, and arcs join each operation's operands. Brackets get a tinted background.
- **Step mode** (for order-of-operations lessons, and automatically after a miss):
  - A mini answer pill appears under each arc: `6·8=[48]`, then `21:7=[3]`.
  - Each solved part folds into its value, leaving `48+3=[ ]`.
- **Express mode** (one box) once the skill is mastered. If the answer equals the left-to-right result, the arcs light up with: "Avval ko‘paytirish va bo‘lish!"

**Column arithmetic.**
- Structure:
  - Place-value chips (`y | o‘ | b`) on top.
  - High-contrast graph-paper cells in a *katak daftar* style.
  - A thick ruled line above the result row.
- A gold **column beam** lights the current column (both digits plus the result cell).
- **Per-column checking**.
- **Carries**:
  - The first two times, typing "13" places the 3 and floats the 1 into the next carry box.
  - After that the carry is **required**, and its box glows when needed.
- **Subtraction borrow**: the lent digit gets a soft strike with the reduced digit above it, and a "10" badge sits over the receiving digit.
- **Multiplication**: the multiplier digit glows, and a ghost "×8" slides over each top digit.
- **Diagnoses**:
  - Off by one in the next column → glow the empty carry box.
  - Smaller-minus-larger → wobble the top digit and say "2 − 5? Qo‘shni xonadan 1 o‘nlik olamiz".
  - Wrong single fact → show that fact as a chip in the beam.
- **Reveal**: animate right to left, column by column, with narration.

**Long division (full loop).**
- Follow the Uzbek notebook layout on a CSS grid, so digits align exactly.
- **Setup**:
  - The child taps dividend digits to choose the first incomplete dividend, and an arc snaps under them.
  - Dots appear for the quotient digits.
  - If the choice is too small (e.g. 6 < 7), the arc bounces: "6 < 7, yetmaydi".
- **Loop**: a phase chip lights the current step.
  1. **Bo‘l**: type the quotient digit into the next dot. L2 hint: a d×1…d×9 "times strip" slides out.
  2. **Ko‘paytir**: type the product, right-aligned under the partial dividend.
  3. **Ayir**: the line draws in and the child types the difference. If the difference ≥ the divisor: "Qoldiq bo‘luvchidan katta, bo‘linmani oshiramiz", and the quotient digit becomes editable again.
  4. **Tushir**: drag or tap the next digit down. It travels with a dotted trail and snaps into place. This is the most game-like moment.
- Zero quotient digits get an explicit "0 marta" bubble.
- **Adaptive**: after 3 clean problems, Ko‘paytir and Ayir fill in automatically (today's behaviour). Mistakes mode restores the full loop.
- **Finish**: a *tekshirish* (check) strip shows `quotient × divisor (+ remainder) = dividend`.

**Division with remainder.** Show `23 : 5 = [ ] (q. [ ])` next to the groups visual, which animates as the child types: apples hop into baskets, and leftovers sit outside labelled "qoldiq". If the remainder ≥ the divisor, a rule card appears: "Qoldiq bo‘luvchidan kichik".

**Secret-word cipher ("Sirli sandiq", the secret chest).**
- Top: the chest lock with letter slots.
  - "Given" mode: each slot has a **number socket** below it.
  - Asc/desc mode: a `kichik → katta` (small → big) arrow runs across the slots.
- Below: **cards**, each with a letter medallion, the expression, and a status gem.
  - The □ *is* the input; there's no duplicate "□ =".
  - The active card is full opacity; the others dim.
- Correct answer: the medallion flies to its slot(s) and the matching socket lights up, so the ordering rule becomes visible.
- Phone: one card at a time, with swipe dots; the lock stays pinned.
- Completion: the chest opens and the fact postcard rises out.

**Compare.**
- The two sides sit on the pans of a **caravan scale**, with the symbol slot as the pivot.
- In the first station only, the symbols show "mouth" icons.
- **Hints**:
  - L1: identical parts (`267 +`) shimmer and fade out, leaving `245 ? 275`.
  - L2: digits are compared pairwise by place value.
- **Correct or reveal**: the pans tilt toward the bigger side.

**Word problems (*masala*), in 4 beats.**
1. **O‘qi** (read): karaoke-highlighted text read aloud. Numbers with units are tappable chips.
2. **Qisqa shart** (short condition, the textbook's known/unknown summary): the child taps chips into the panel, e.g. `Olma — 24 kg`, `Nok — ?, 6 kg ko‘p`.
3. **Chizma** (diagram): an auto-built proportional **bar model** with a "?" brace and a difference brace. The child picks an operation (`+ − · :`) shown on the bars.
4. **Yech va javob** (solve and answer): the expression line, an answer box with the unit chip attached, and an assembled "Javob: … kg".
   - Multi-step problems are split into sub-questions `1) … 2) …`.

- On first exposure all beats are required. Once mastered, beats 2–3 become L1/L2 hints.
- Diagnosis: if the child added where subtraction was needed, highlight "…ga kam" (…less) in the text and the difference brace.

## 4. Feedback escalation (all widgets)
| Event | Response |
|---|---|
| Hint 1 / 2 / 3 | L1 / L2 / L3. Free in practice; small coin cost in boss mode only |
| 1st miss | Diagnosed message plus auto-L1; the wrong value stays visible in amber |
| 2nd miss | Auto-L2; only the faulty sub-step resets |
| 3rd miss | Animated worked solution, then a **similar task re-queued** later and logged to Mistakes |

- Escalation counts per **step**, not per task: today two misses kill the whole long division.
- Answers recovered after a mistake are still celebrated ("Uddaladik!" (we did it!), with a smaller reward), so persistence is rewarded.

## 5. Keypad
- **Layout**: classic 3×4 grid (`1 2 3 / 4 5 6 / 7 8 9 / ⌫ 0 ✔`), keys ≥64px.
  - Tablet: docked in the right column under the mascot, beside the task.
  - Phone: bottom dock.
- **Context strip**: `◀ ▶` field navigation for multi-field widgets; the ":" key appears only for clock tasks.
- **✔ states**:
  - Disabled while the active field is empty.
  - Pulses once the step is complete.
  - In multi-step widgets it reads "Keyingi qadam →" (next step).
- **Feel**: 3px key travel and a wood-block "tak" sound.
- **Accessibility**:
  - Never colour alone: amber + strike + icon.
  - An aria-live label on the active cell (e.g. "o‘nlar xonasi, eslab qolingan 1", tens place, carried 1).
  - Reduced motion swaps fly-ins for fades.
  
## 6. Data needs
Per-step/per-column objects already computed in widgets.js (ldiv steps, column carries) must be exposed for input. Expressions need an operator-order tree. Word problems need an optional authored `schema` (knowns, unknown, relation, bar type).
