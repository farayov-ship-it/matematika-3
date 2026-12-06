# 09 — EdTech / Math-Visualization: Round 2

## 1. Agreements
- **3×4 keypad**, in the same docked position on every task (01, 02, 03, 04, 10). **✔ disabled until the step is complete** (02, 03).
- **Calm reading surface** for math: ivory/ganch, tabular numerals, contrast ≥7:1, **no ornament behind digits** (01, 04, 08).
- **First miss is not red**: amber plus a shape (03). Colour is never the only cue (10).
- **Per-cell feedback in col/ldiv** (02). The reveal is a teaching moment, digit by digit (07). Missed items are **re-queued** (03).
- **HUD and keypad never re-render between tasks**; only the card swaps (07).
- **At most one hero animation at a time** (07). Reduced motion plus a "Tinch rejim" (calm mode) setting (07, 10).
- **Word problems ≤4 lines**; split longer ones (03).

## 2. Disagreements (file → point → counter)
- **02 / 07, wrong answer: "field clears after 600 ms" / "digits shake, then fade out".** Erasing the attempt erases the evidence (412 vs 402) and blocks diagnosis. Keep the digits, mark them amber with a strike-through, and make them editable (as 03 proposes).
- **02, "2nd miss → answer types itself in".** Too early. Escalate **per step**: miss 1 → targeted nudge, miss 2 → strategy shown on the task, miss 3 → worked step, then re-queue. In long division a slip on step 3 must not void steps 1–2.
- **07, combo 10 banner + coin rain + background warms; 30 coins.** **Big celebrations only between tasks or at results**, and never sweeping across the card.
- **07 / 02, per-answer coin flight + sparks + "+7" text.** For multi-step widgets these must not fire per step. Per step: a quiet tick and a tiny ✓. Coins fly once, when the task is complete. Floating numbers ("+7") near the answer field get confused with math; use coin icons, flying to the HUD.
- **06, boss 2 "glowing digits orbit it"; 01/07 boss idle taunts.** Decorative numerals next to real ones confuse 8-year-olds, so no digits in effects. **The boss idles silently while the child is typing**: no motion in peripheral vision during input. Attacks play only after ✔.
- **06, camel "sits down, sad" on a wrong answer.** Repeated sadness turns into a guilt cue. A first miss gets the **"thinking"** pose (process, not emotion); the encouraging nod comes right after.
- **01 boss "cackles" on miss.** In the 4 control-test bosses (nazorat ishi), keep stakes low: no cackle on the first miss.
- **03 "stars = first-try accuracy".** Pressing hint L1 voluntarily must **not** cost a star. Asking for help is a skill we want to reward.
- **02, 340×300 mascot panel.** It competes with the math. Use a **≤120 px mascot in the card corner** (03/04).
- **Timers**: **no countdowns in lessons or bosses**; speed lives only in the arcade.

## 3. Conflicts and my votes
| Conflict | Options | Vote |
|---|---|---|
| Wrong-answer colour | amber (03) / pomegranate outline (04) / rose tint (07) | **Amber + ↻ icon** in practice; pomegranate only for boss hearts |
| Hint colour | sky (03) / plum (04) | **One hint colour.** Plum is fine, but the same colour is used for L1–L3 highlights *and* the revealed answer |
| Math ink | plum `#2B1D3A` (01) / lapis-700 (04) / `#1E1B4B` (03) | **One dark ink ≥7:1 on ivory.** Not violet |
| Keypad order | 1-2-3 on top (02, 03) / 7-8-9 on top (04) | **1-2-3 on top** (phone order) |
| Keypad position, tablet | right column (03, 04, 10) / centred under task (02) | **Right column, full height.** The board keeps full height for col/ldiv |
| ✔ key size | 2 cells wide (01, 04) / 1 cell | 2 cells **only** if ⌫ stays ≥64 px |
| Task text size | 22 (01, 04) / 24 (10) / 26 instruction (03) | Instruction 26/22, word-problem body 22/20, math 56/40 |
| Hearts lost | each miss (current) / 2nd miss (03) | **2nd miss of a step**, plus "Bo‘tajon yordam" (Bo‘tajon helps) at 0 hearts (03) |
| Auto-TTS | first task only (02) | Yes, plus a parent "always read" setting |

## 4. My 5 non-negotiables
1. **Show the method.** Col: active-column beam, required carries, per-column check. Ldiv: full *bo‘l → ko‘paytir → ayir → tushir* loop for novices. Expressions: order arcs and partial results.
2. **Keep mistakes and coach them.** The attempt stays visible and editable. Diagnosed messages. A per-step hint ladder L1→L3. A worked solution before any bare answer. Then re-queue.
3. **The math zone is sacred.** No ornament, decorative numerals, confetti, or banners on the card. Nothing moves outside the card while the child is entering input.
4. **The keypad never moves and never covers the active field** (phone_06 bug). ✔ is disabled while the step is incomplete.
5. **No time pressure, no shame.** No timers. No mistake counts shown to the child. Control-test bosses can't end in "game over" (help-to-continue instead).

## 5. Pedagogical widget changes
**P0**
- Keypad 3×4, docked, safe-area aware; ✔ states; next-field `◀ ▶`.
- Wrong-answer handling: amber, keep digits, edit in place; escalation per step; re-queue a similar task.
- Hint ladder L1/L2/L3 with **on-task highlights** (not only mascot text).
- Col: place-value header, column beam, per-column check, required carries after intro, borrow strike notation.
- Ldiv: first-incomplete-dividend arc, quotient dots, grid alignment, full 4-phase input (adaptive auto-fill later), *tekshirish* (check) strip.
- Cipher: the □ is the input (no duplicate), letter flies to its slot, number sockets under the slots, one active card.
- Instructions ≥22 px; no 13 px grey helpers.

**P1**
- Expression step mode (arcs, fold-in partial results) plus left-to-right diagnosis.
- Word problems: read → *qisqa shart* (short condition) → bar model → solve with unit; sub-questions for multi-step.
- Compare: scale metaphor, equal-part fade hint, tilt on answer.
- Remainder: animated groups plus the rule card "qoldiq < bo‘luvchi" (remainder < divisor).
- Error-pattern library feeding the parent panel.
- Animated, narrated worked solutions.
