# Round 2 — Game UX Lead: debate

## 1. Agreements (settled)
- **3×4 phone keypad in a fixed dock** (right column on tablet, bottom on phone); **✔ disabled until input** (03, 04, 09, 10, 01).
- **One primary CTA per screen**; results has one dominant "Keyingi" (01, 03, 04, 07).
- **Declutter the map**: no I/II switch, no chip row, no clipped labels; add one "next lesson" beacon (01, 03, 05).
- **Station sheet becomes a node path with a boss gate**; locked items look like readable clay, not grey ghosts (01, 03, 04).
- **Kind failure**: amber on the first miss, no "xato" count, the task re-queued (03, 07, 09).
- **Sequenced rewards**: stars, then coins, then the item; confetti never over stars (03, 07).

## 2. Disagreements
- **04 keeps a 5-tab bottom nav.** A tab bar is app chrome, and that is exactly why the client says "web page". The hub needs PLAY plus at most 3 game buttons.
- **01's brass I/II dial and 05's overview camera as the default.** The child asks "where next?". Default to the **focus pose on the current station**, with overview on pinch-out. Use one continuous rail and group quarters only inside the Path.
- **03 and 09 allow 3 attempts per task.** On choice or compare tasks that means brute-forcing the options. **Choice/compare get 2 attempts, keypad tasks get 3, and step widgets count per step** (09).
- **09 charges coins for hints in boss mode.** That punishes asking for help in a control test. Hints stay free; a hinted task just loses its first-try bonus.
- **05 wants a waterfall, birds and a cloud sea now.** Readability comes first.
- **07 wants a combo-10 banner and coin rain.** In a 10-task lesson that would land on the results screen and inflate rewards. Fold it into the "Mukammal!" beat instead.
- **My own R1 (a 340×300 mascot on the play screen).** I concede to 03, 04 and 06: a ~160 px corner portrait that reacts. The math owns the stage.
- **Palette:** 01/04/08 offer three near-identical token tables. Ship one; the AD decides.

## 3. Conflicts and my vote
- **Navigation**
  - No bar on the map.
  - PLAY is bottom-right on tablet, bottom-center on phone.
  - Three game buttons: Kolleksiya, O'yinlar, Do'kon.
  - ⚙ → math gate → Parents.
  - Max depth 3; a 64 px back button top-left; Android back works.
- **3D map scope**
  - Now: camera, light and palette; labels for the current and next station only; route states; the beacon; render only on change; DPR ≤1.5.
  - Later: landmarks (Registan first), then 10's single renderer, then ambient life.
  - The 2D fallback is P1, and it must be designed, not emoji.
- **Boss flow**
  - Gate → skippable 2.5 s versus splash → arena (top 40%) over **the same task board** → postcard.
  - **Hearts are lost per task on the final miss, never per wrong digit.** Today `stepWrong()` calls `bossHit()` on every step error, so one long division can cost 3 hearts.
  - At 0 hearts, "Bo'tajon yordam beradi" continues the test with help: no trophy, but no dead end.
  - HP shows as a number (7/10). Yalmog'iz is redesigned first (06).
- **Collection**
  - **Kolleksiya**: one screen with 3 tabs (Postcards · Badges · Wardrobe, where the child equips owned items).
  - **Do'kon** is buy-only and has no confetti.

## 4. Five non-negotiables
1. **One loop, one button.** "▶ Davom etish · Buxoro 3-dars" on the map starts the next lesson directly.
2. **The play shell never moves.** The dock, ✔ and the HUD stay fixed; only the card swaps. **The keypad never covers the active field** (the phone_06 bug).
3. **No dead ends, no shame.** The reveal CTA replaces ✔ in the dock, not inside the card. At 0 boss hearts, play continues with help.
4. **Rewards land somewhere.** Coins fly to a counter, the train advances, and the stars drop one by one. No full-screen ✅ over the answer.
5. **Adult screens are gated.** Parents and settings sit behind ⚙ plus a gate. The daily chest is an on-map object, never an auto-modal.

## 5. ~1 day plan
**P0**
1. Keypad as a 3×4 grid in a fixed dock. On phone, add `padding-bottom` equal to the dock height and `scrollIntoView` on the active field.
2. Remove `bottomNav()` from the map; add 3 corner buttons and ⚙ → `parentsGate()`.
3. The map PLAY CTA calls `startLesson(next)`. Remove the I/II tabs and chip row; show labels for the current and next station only.
4. Remove the `.bigcheck` overlay. "Tushunarli ➡" replaces ✔ in the dock. First miss is amber.
5. Boss: call `bossHit()` only on the task's final miss; HP as "7/10"; a continue path at 0 hearts.
6. Results: one Next button, ↻/🗺 as 64 px icons, "9 ta birinchi urinishda" instead of a mistakes count, confetti after star 3.
7. Daily chest: no auto-modal; show it as a button on the map.

**P1**
8. Station node path with the boss gate and a star-jar chest.
9. Persistent play shell: animate only the card (no `scrIn` per task); the train advances on the progress rail.
10. Coins fly to the counter (07's `FX.coinsTo`).
11. Boss versus splash and SVG hearts.
12. Kolleksiya screen (merge Album and Badges, add Wardrobe).
13. First run: language → name and avatar → coach-marked first lesson.

**Not today:** landmarks, boss models, 09's long-division loop and word-problem beats, the single renderer.
