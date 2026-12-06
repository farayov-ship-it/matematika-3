# Round 2 — Creative / Art Director: debate

All 10 proposals independently land on **lapis + turquoise + saffron + cream ceramic**. The direction is settled; what's left is fixing roles.

## 1. Adopted (I change my Round 1 to match)

- **04:** **3px ink outline** + hard bevel on every interactive object (beats my outline-less tile), 4-pt grid, 4 radii, SVG icon sprite instead of emoji.
- **08:** **ganch `#F7F0E3`** surface, motifs M1–M6, station colour table, the full Do/Don't list.
- **02:** hub-and-spoke, **no tab bar on the map**, Station Path, boss versus-intro, numeric HP, sequenced results, onboarding.
- **03:** fixed keypad dock, failure ladder, **no "xato" count**, ≤8-word bubbles.
- **05:** FOV-30 diorama camera, NeutralToneMapping, biome palette, HTML labels, landmarks ≥3× trees, white Afrosiyob-style train, Registan as hero asset.
- **06:** chibi Bo‘tajon, 6 expressions as cached sprites (one mascot everywhere), boss rules, "defeat = reformed".
- **07:** motion tokens, one hero animation at a time, confetti after the last star.
- **09:** hint ladder, step mode, full long-division loop.
- **10:** **one WebGL renderer**, quality tiers, lazy three.js, ≤6 font files, blur only on the scrim.

## 2. Disagreements

- **04, lapis as the world background.** Dark full-screen lapis makes daytime learning feel like night and fights the warm 3D world. **Counter:** ganch backdrop tinted by station colour plus a faint landmark silhouette. Lapis only for HUD plates, keypad tray, boss arena and the final test.
- **04, locked = `#C9C4DA` lilac-grey.** Purple residue that reads "broken". **Counter:** **unglazed clay `#D9C2A0`** + lock medallion in UI and 3D.
- **05, map scope.** Cloud sea, waterfall, balloon, sheep and a shadow map are too much for v3. **Counter:** island silhouette, biome palette, ≤160 swaying trees, water shader, one bird flock, **blob shadows** (shadow map on High tier only). Waterfall/balloon are COULD. Landmarks and route first.
- **05, outline `#3a2414` (brown) in 3D vs ink `#1A1540` in UI.** **Counter:** one ink, `#1A1540`, everywhere.
- **06, 11 bespoke bosses at ≤25 draw calls each.** Right direction, too big for one pass. **Counter:** the 4 control-test bosses + finale at full quality first; the other 6 on `charKit` with simpler rigs.
- **02, 340×300 3D mascot on the play screen** vs **03/04, 96px portrait.** One steals the eye, the other can't carry emotion. **Counter:** a 160px live scissor view above the keypad, never larger than the expression.
- **Me (Round 1), saffron PLAY button.** Withdrawn: saffron = reward only; primary action is turquoise.

## 3. Conflicts and my vote

| Conflict | Options | Vote | Reason |
|---|---|---|---|
| Display font | Unbounded (01) vs Rubik 900 stroked (04) | **Rubik 800/900** for titles and numerals. **Unbounded 900** only for the logo and station title cards. | Self-hosted, Cyrillic, tabular digits, fits the 6-file budget. |
| Body | Nunito | **Nunito 700/800** | Everyone agrees. Drop 600/900. |
| Text and numeral ink | plum `#2B1D3A` (01), `#1E1B4B` (03), `#1A1540` (04), lapis (08) | **Text and outlines `#1A1540`. Math numerals `#1B2F8A`.** | One ink system. Lapis digits on ganch ≈ 9:1. |
| Terracotta vs ochre | terracotta `#D8643A` (01) vs Rishton ochre `#C9842B` (08) | **Both, with separate roles:** ochre = islimi line / ornament stroke. Terracotta brick `#B5653A` = Buxoro accent and the 3D brick colour. | Warm earth is in the 3D biomes (05). In the UI it would compete with saffron. |
| Primary action | lapis (08) vs turquoise (04) | **Turquoise glaze** (`--g-turq`, ink text) | Lapis is surface/HUD; turquoise is the clearest "tap me". |
| Base surface | ivory `#FFF7E8` vs ganch `#F7F0E3` vs paper `#FFFBF2` | **Ganch `#F7F0E3`**, with task slate `#FFFBF2` | Craft-rooted, warmer. |
| "Try again" colour | amber (03, 09), pomegranate (04), orange (10) | **Coral outline `#F2785C` + ↻ icon** (never a fill). Pomegranate `#C8283A` = boss and hearts only. | Amber collides with reward saffron; red shames. |
| Correct | `#22C55E` / `#4CC94F` / `#3E9E52` | **`#4CC94F` fill, `#2E9A3C` outline + ✓** | Use it only for feedback, nowhere else. |
| Keypad order | 1-2-3 top (03) vs 7-8-9 top (04) | **1-2-3 on top** | Children know phones, not calculators. |
| Map navigation | right rail (01), lapis tab bar (04), corner game buttons (02) | **02 corner buttons plus one turquoise PLAY** | Fewest targets. |
| o‘/g‘ glyph | U+02BB (03) vs U+2018 | **U+2018** in content, checked by rendering | In the Latin subset; U+02BB needs extra font files. |

## 4. My 5 non-negotiables

1. **One token file, one colour = one meaning.** No violet, glass or rainbow mesh; every hex from the agreed table.
2. **One material and one light for UI and 3D.** Ganch/glazed ceramic, `#1A1540` outline, hard bevel, warm top-left sun; 3D Toon/Lambert in the same palette. UI and 3D must look like one box of toys.
3. **Identity through landmarks and edge ornament.** Each station: own silhouette + accent colour. Ornament on frames, headers, medallions, livery, **never behind math**.
4. **A sacred play screen.** Task board left, 3×4 keypad right (phone: bottom), never moving between task types; one glowing target, one primary button, task text ≥22px.
5. **Bosses are characters in a night arena.** No blobs, no "game over" on control tests, night-to-sunrise victory, same task board as normal play.
