# OLTIN YO‘L — Final design concept (v3)
Synthesised from 10 Round 1 proposals plus 10 Round 2 debates (01 Art Director, 02 Game UX, 03 Child UX, 04 UI Visual, 05 3D World, 06 Characters, 07 Motion, 08 Uzbek Culture, 09 EdTech, 10 Perf/A11y).

## 0. Vision
**UZ:** Bo‘tajon bilan birga Oltin Yo‘l bo‘ylab sayohat. Har bir shahar — sopol-koshindan yasalgan jonli diorama, har bir dars — yo‘lning bir bekati. Matematika maydoni tinch va toza: bezak chetda, raqamlar markazda.
**EN:** A sunlit ceramic diorama of the Silk Road, with Bo‘tajon as guide. Every city is a glazed-tile landmark and every lesson is one stop on the road. The math board is calm and clean: ornament at the edges, numbers in the centre, and bosses waiting in a lapis night arena.

## 1. Decision log
| Conflict | Decision | From | Why |
|---|---|---|---|
| Overall look | Glass and purple gradients removed. Opaque glazed-ceramic tiles: 3px ink outline plus a solid bevel in a darker shade of the fill. | 01, 04 | All 10 agree. "Toy box" feel; biggest GPU win (10). |
| Day/night | Day "Oltin Yo‘l" everywhere. "Lojuvard kecha" (lapis night) only for the boss arena and the final test. | 01, 04, 08 | Daytime learning stays light. |
| Ink | `--ink #2B1D3A` for text and UI outlines. Math numerals in lapis `#1F3F8F`. | 04 (01 alt) | 14.9:1 on paper; one ink system. Not violet: it reads near-black. |
| Surfaces | Task card paper `#FFF8EC`, page and panel ganch `#F4EADB`. | 04, 08 | Craft-rooted, warm. |
| Primary action | Turquoise `#1FA5B4` fill with **ink text**; bevel `#0E6F86`. | 04 | White on turquoise fails at 2.96 (10). |
| Reward | Saffron `#F2A918`, used only for coins, stars and rewards. | 01, 04 | One colour, one meaning. |
| Correct | Light leaf fill `#D8F2DC` + border `#2E9A3C` + ✓ badge + pop motion. | 10, 07 | Luminance distinct from "try again" (colour-blind safe). |
| Try again | Light amber fill `#FFE3A3` + border `#B85A12` + ↻ badge + wobble. The digit stays, struck through and editable. | 03, 09, 10, 07 | No red, no shame. Shape and motion differ from "correct". |
| Boss and hearts | Pomegranate `#C8283A`, used for nothing else. | all | |
| Hint colour | One hint colour, **deep turquoise `#0E6F86`**, for the bulb, highlights and revealed answer. | 09 (vs 04 plum, 08 no-violet) | Avoids violet (08); stays distinct from correct and try again. |
| Fonts | Rubik 800/900 for titles and digits (tabular), Nunito 700/800 for body. **No Unbounded.** The logo is stroked Rubik 900. | 10, 01, 08 | 6 files, Cyrillic. Unbounded is too wide for Russian (04). |
| o‘ g‘ glyph | U+2018 ‘ (as now). U+02BB is not in Rubik. | 08 | Tested. |
| Keypad | 3×4 phone order `1 2 3 / 4 5 6 / 7 8 9 / ⌫ 0 ✔`. Fixed right column on tablet (≥ 900px wide, landscape); bottom dock on phone. ✔ is disabled while empty. The dock never covers the field. | 02, 03, 04, 09, 10 | Fixes the phone_06 bug. |
| Mascot size on play | Baked 3D sprite portrait: 120px tablet, 72px phone, in the card corner. Live 3D only on map, boss, results. | 06, 09, 03 | Math owns the stage. |
| Tries | Keypad tasks: 3 per step. Choice/compare: 2. Then a worked reveal ("Tushunarli ➡" button replaces ✔), and the task is re-queued at the end of the lesson. | 02, 09 | Stops brute-force guessing; gives coaching. |
| Hint ladder | 💡 L1 "where to look" → L2 method highlight → L3 does this step. Hints are free; a hinted task loses its first-try bonus only. | 09, 02, 03 | Asking for help is a skill. |
| Boss heart | One heart per **task**, lost only on that task's final miss (bug fix: `stepWrong` no longer calls `bossHit`). At 0 hearts: "Bo‘tajon yordam beradi" — play continues, but no trophy. No game over. | 02, 03, 09, 07 | |
| Boss behaviour | The boss stays silent and still while the child types. A 0.4 s glow tell, then the attack, only after ✔. Defeat = "reformed": the threat object breaks into coins and the boss shrinks and waves. | 06, 09 | Friendly-scary. |
| Map camera | Default focus on the current station; pinch or wheel out to overview. Camera clamped. | 02, 05 | "Where next?" answered instantly. |
| Map navigation | No tab bar. Top-left profile plate, top-right coin chip and ⚙. Bottom: one big turquoise "▶ Davom etish · <lesson>" button and 3 round game buttons (Kolleksiya, O‘yinlar, Do‘kon). ⚙ → settings; Parents behind a math gate. | 02, 03, 01 | One loop, one button. |
| Station | Bottom sheet becomes a **lesson node path** (zig-zag tiles, boss gate at the end). Locked = unglazed clay `#D9C2A0` + lock medallion, never grey. | 02, 01, 03 | |
| Celebrations | Automatic celebrations ≤ 2.5 s, skippable by tap. Big effects only between tasks or on results. Per step: a quiet tick. Coins fly to the HUD counter once per task. | 07, 09, 03 | |
| Calm mode | "Tinch rejim / Спокойный режим" in settings, also on `prefers-reduced-motion`; designed equivalents (fades), not deletion. | 07, 10 | |
| Behind sheets | The map renders one last frame then stops; a flat scrim (`rgba(20,32,74,.45)`), no blur over WebGL. | 10, 05, 07 | |
| Language select | Text labels "O‘zbekcha / Русский", **no flags**. | 08 | |
| 3D outline | Brown `#3A2414` for 3D models, ink for UI. | 05, 06 | Similar value; warmer in the world. |

## 2. Tokens (ready-to-paste)
```css
:root{
 --ink:#2B1D3A; --ink-2:#57486A; --paper:#FFF8EC; --ganch:#F4EADB; --ganch-2:#EADBC3; --clay:#D9C2A0; --clay-dk:#A8875C;
 --lapis:#1F3F8F; --lapis-dk:#132A63; --firuza:#1FA5B4; --firuza-dk:#0E6F86; --firuza-lt:#BFE9EE;
 --zafaron:#F2A918; --zafaron-dk:#C97F0A; --zafaron-lt:#FFE7A8;
 --ok:#2E9A3C; --ok-lt:#D8F2DC; --retry:#B85A12; --retry-lt:#FFE3A3;
 --anor:#C8283A; --anor-dk:#8E1A2A; --hint:#0E6F86; --night:#14204A; --night-2:#1E2F66;
 --ochre:#C9842B; --terracotta:#B5653A;
 --ol:3px; --bevel:6px; --r1:10px; --r2:16px; --r3:24px; --rp:999px;
 --sh:0 6px 0 rgba(122,59,30,.22); --sh-night:0 6px 0 rgba(5,8,30,.5);
 --f-display:'Rubik',sans-serif; --f-body:'Nunito',sans-serif;
 --fs-task:24px; --fs-math:52px; --fs-body:18px; --fs-small:16px;
 --e-out:cubic-bezier(.22,1,.36,1); --e-spring:cubic-bezier(.34,1.56,.64,1); --e-reward:cubic-bezier(.18,1.7,.5,1);
 --t-press:70ms; --t-release:200ms; --t-micro:150ms; --t-ui:250ms; --t-screen:350ms; --t-reward:600ms; --t-hero:900ms; --t-advance:900ms;
}
@media (max-width:700px){ :root{ --ol:2px; --bevel:4px; --fs-task:22px; --fs-math:40px; } }
.calm{ --t-micro:1ms; --t-reward:200ms; --t-hero:250ms; --e-spring:var(--e-out); --e-reward:var(--e-out); }
```
Verified pairs: ink on paper 14.9, ink on firuza 5.3, ink on zafaron 7.8, white on firuza-dk 5.8, white on lapis 9.7, white on anor 5.5, lapis on paper 9.2, ink-2 on ganch ≥ 6. Never: white on firuza, saffron, leaf, or light station colours.

Station accents (header bands, pins and vignettes only): Toshkent `#1FA5B4`, Buxoro `#B5653A`, Samarqand `#1F3F8F`, Xiva `#2E7FA0`, Farg‘ona `#3E9E52`, Zarafshon `#C9842B`, Termiz `#D07A3E`, Namangan `#7A8F3A`, Zomin `#2F6E4E`, Chimyon `#4F7FB8`, Final `#F2A918`. White text on a band only via `color-mix(in srgb,var(--sc) 70%,#132A63)`.

## 3. Screens
- **Profile pick:** ganch page, stroked Rubik logo "Matematika · Oltin Yo‘l", profile tiles (paper + ink outline + bevel), turquoise "+ Yangi" tile, language pill (text, no flags).
- **Map (3D + HUD):** full-bleed 3D. Top-left: avatar and name plate (paper, outlined). Top-right: coin chip (saffron icon) and ⚙ round button. Bottom: big turquoise CTA "▶ Davom etish" with the lesson name; to its left, 3 round 64px buttons (Kolleksiya, O‘yinlar, Do‘kon). Part I/II switch becomes a small segmented control top-centre. HTML label only for the current station; other stations get medallion pins.
- **Station sheet:** paper sheet with a station-tinted header band and landmark title; lesson node path: round tiles 72px in a zig-zag joined by a dotted gold road; states done (saffron fill + stars), current (turquoise, pulsing ring once), locked (clay + lock). Boss gate tile is a pomegranate arch at the end.
- **Play:** ganch backdrop with the station colour vignette. Top HUD: back (64px), ikat progress ribbon with train, hint 💡 button. Task card on paper, task text 24/22px, math in lapis Rubik 52/40px tabular. Mascot sprite in the card's corner with a speech bubble ≤ 8 words. Keypad dock (right column / bottom). Feedback states on fields: active (turquoise ring), ok (leaf), retry (amber + strike), revealed (hint colour, typed in).
  - Column arithmetic: place-value header (m · y · o · b / т · с · д · е), the active column gets a turquoise beam, carry cells visible.
  - Long division: a bracket corner layout with 1em digit grid, first-incomplete-dividend arc, step chip "bo‘l → ko‘paytir → ayir → tushir".
  - Order of operations: numbered arcs above the operators (1, 2, 3) in the hint colour.
  - Cipher: the slot shows its number underneath; the letter flies to its slot; no duplicated □.
- **Result:** paper panel, 3 stars landing one by one (saffron), coin count-up, "N ta birinchi urinishda" (never mistakes), one big "Keyingi ➡" CTA, ↻ and 🗺 as 64px icon buttons. Rotating shamsa behind the stars (calm: static).
- **Boss arena:** night background `--night` with stars and a lapis ground disc; boss in the top 40% (32% phone), saffron rim light. HP shown as pomegranate hearts and a number. The same task card below. Victory: night → sunrise gradient.
- **Collection / Shop:** Kolleksiya with 3 tabs (Postcards · Badges · Wardrobe). Do‘kon buy-only. Tiles: paper, ink outline, saffron price pill.
- **Settings + parent gate:** switches (sound, music, voice, calm mode, language as text). "Ota-onalar" opens a gate: "7 × 8 = ?" with 3 choices.
- **Arcade:** same tokens; timers allowed only here.

## 4. 3D world
- Camera FOV 30. Focus pose: distance ~70 from the station, polar ~0.9 rad. Overview distance 150. Clamp: minDistance 40, maxDistance 170, maxPolar 1.15.
- Light: NeutralToneMapping (fallback ACES if not available); hemisphere `#bfe9ff`/`#e8b07a` at 1.6; warm sun `#ffe2b0` at 2.6; cool rim `#7fd7ff` at 0.9. Sky: gradient dome `#7cc6f0` (top) → `#fde8c4` (horizon). Fog `#cdeeff`.
- Palette (one step darker than the UI): desert sand `#E2B977`, oasis grass `#7FB55A`, Fergana `#5FA04E`, mountains `#9C8A74`/snow `#F4F1EA`, water `#35A7C8`, cliff `#B07A4F` → `#7A5236`, route gold `#E7B53C`.
- Trees ≤ 160, instanced; landmarks ≥ 3× tree height. Landmark list: Toshkent — TV tower + ribbed turquoise dome (no Hazrati Imom); Buxoro — Kalon minaret; Samarqand — Registan portal trio; Xiva — Kalta Minor; Farg‘ona — atlas-stripe pavilion; Zarafshon — mountain gate; Termiz — clay stupa; Namangan — flower garden arch; Zomin — pines + peak; Chimyon — snowy peak; Final — gold astrolabe (not a person).
- Not allowed: Aral lake, cotton fields, yurts, religious sites, real train liveries.
- Route: done = gold ribbon, ahead = cream, locked = dashed sand. Stations: current = gold ring plus a beam; done = flag; locked = darker clay + gold padlock (never grey).
- Train: white body + turquoise ikat stripe (fictional livery).
- Budget: ≤ 120 draw calls, DPR ≤ 1.5 (1.0 on Low), shadow maps off (blob shadows), render loop stopped when a sheet covers the map or the screen isn't the map.

## 5. Characters
- **Bo‘tajon:** chibi camel calf. Head ≈ 45% of height (sphere r 1.0 on a body capsule r 0.75), both eyes front (white sclera r .26, dark pupil r .15, highlight), lids and brows, small muzzle, one hump; fur `#DFA25A`, belly `#F2D3A0`, outline `#3A2414`. Chust do‘ppi (black `#1D1A26` with white qalampir motif) and a turquoise ikat scarf. Moods: idle, talk, think, happy, cheer, sad→"think" on mistakes, help.
  - Sprites: render 6 moods once to 256px PNG data-URLs; use them everywhere instead of 🐫.
- **Bosses** (silhouette · palette · attack → reformed). Each also gets a saffron rim light.
  - Ko‘k dev (Toshkent) — giant horned dev, club · `#4FA8FF` · club slam → the club breaks into coins.
  - Sonxo‘r ajdaho (Buxoro) — serpentine coiled body, fin crests, no wings · `#3E9E52` · tail sweep.
  - Yalmog‘iz (1-nazorat) — hunched, copper nails, lantern staff, no broom · `#7A5236` · nail flick.
  - Ziravor sehrgari (Samarqand) — **replaces "Bozor jini"**: a spice-smoke spirit over a copper qumg‘on, saffron/terracotta, no turban, no lamp · smoke puff.
  - Ayiq polvon (Zarafshon) — **replaces the boar**: a Zarafshon brown bear wrestler with a belt · `#8A5A3B` · bear hug.
  - Kulrang bo‘ri (3-nazorat) — wolf · `#7D8597` · howl.
  - Qora chayon (Termiz) — scorpion, sand-coloured edges · `#2B2D42` · stinger.
  - Qora quyun (Namangan) — whirlwind with eyes · `#4A4E69` · gust.
  - Uch boshli ajdar (4-nazorat) — three necks off a coiled body, no bat wings · `#2E7FA0` · triple roar.
  - Qor devi (Chimyon) · `#BDE0FE` · snowball.
  - Sirli munajjim (Final) — fictional robed astronomer with a star staff; revealed as a kind sage.

## 6. Motion / juice P0
Press: bevel collapse 70ms, then a 200ms spring release. Correct: field pop + ✓ + coins fly to the HUD. Try again: amber wobble ±5px 320ms on the field only, ↻, soft sound. Reveal: hint-colour type-in at 80ms/digit. Task swap: the card slides out left, the new one slides in right, and the train advances. Results: stars every 350ms, then count-up, then ≤1.5s confetti. Boss: 70ms hit-stop, white flash, heart crack. No screen shake on mistakes.

## 7. Implementation plan
**P0 (this pass)**
1. `css/style.css`: full rewrite on the tokens (ceramic tiles, outlines, bevels, ganch/paper, no glass/blur, calm mode). *Accept:* no `backdrop-filter` except the scrim; no purple gradients.
2. Keypad 3×4 dock (`widgets.js` Keypad + layout): right column on tablet, bottom on phone; ✔ disabled when the field is empty; the active field scrolls into view. *Accept:* phone boss column task: the answer row is visible.
3. Mistake flow (`app.js`): amber retry state that keeps the digits; tries 3/2; reveal button in the dock; re-queue. Boss heart only on a final miss; 0 hearts → continue with help.
4. Map HUD (`app.js`): remove the chip row/tab bar; one CTA "Davom etish"; 3 game buttons; ⚙; parent gate.
5. Station sheet → node path with locked clay.
6. 3D (`world3d.js`): camera/FOV, light, sky dome, fog, palette, fewer trees, locked clay states, padlock, render stop under sheets, Toshkent landmark corrected, white ikat train.
7. Characters (`stage3d.js`): chibi Bo‘tajon rebuild; baked mood sprites replace 🐫; boss arena night palette; quiet while typing; reformed defeat; boar → bear, jinn → spice spirit.
8. Results sequencing, coins fly to the counter, calm mode setting, language text labels.

**P1:** hint ladder L1–L3 with on-task highlights, the full long-division 4-step loop, order-of-operations arcs, word-problem bar model, compare scale, the Collection screen merge, and the 2D SVG fallback map.
**P2:** ambient life (birds, water shader), avatar kit, trophy minis, and the quality governor.

## 8. Cultural Do / Don't
Do: glazed turquoise and lapis, ganch, ochre islimi line, ikat stripes, Chust do‘ppi, pomegranate hearts, 8-point khatam stars for ratings, ‘ for o‘/g‘. Don't: religious symbols and sites, turbans or genie clichés, pigs, cotton picking, Aral Sea, yurts as Uzbek, national flags in the language switcher, bread on the ground, violet palettes, real brand liveries, ornament behind the math.
