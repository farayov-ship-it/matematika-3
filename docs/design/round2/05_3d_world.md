# 05: 3D World / Technical Art, Round 2

## 1. Agreements
- **Direction A "Oltin Yo'l"** (01) as the world look: a warm sunlit diorama with turquoise + brick + saffron. The night palette is for bosses only, never the map.
- **10's budget** (one renderer, DPR 1.5/1.25/1.0, ≤120/90/60 draw calls, merged landmarks, Lambert/Toon, no runtime materials, lazy three.js) matches my R1 numbers.
- **Map as hub** (02, 03): no bottom nav or chip row, one PLAY CTA, camel + train as the token, I/II qism off the map.
- **Locked = unglazed clay** (01), better than my darkened hue; unlocking "fires the glaze" (07's 800 ms flood).
- **08**: poplars/mulberry (pines only in the mountains), ribbed lathe domes, one shared 256² ornament atlas, a *fictional* ikat-stripe train (I retract copying the Afrosiyob nose).
- **06**: toon + inverted hull + blob shadows, so the world and camel share one material language.

## 2. Disagreements
- **01: "CSS-mask tilt-shift".** Blur over live WebGL recomputes every frame, which 10 bans. Counter: **fog + an unblurred DOM vignette + FOV 30**. Same diorama read, about zero cost.
- **01: palette on terrain.** Sand `#EFD9AE`, ivory panels `#FFF7E8` and clay `#D9C2A0` are three near-identical light warms: the UI melts into the map and locked plinths vanish into sand. Counter: terrain sits **one value step darker and more saturated** than UI: desert `#E9B872`/`#C98A52`, oasis `#7CC85E`/`#4FA65A`, water `#2FC6E8`. Locked clay gets a `#B08A64` band + gold padlock, so it separates by shape *and* value.
- **01: warm fog `#F6DDB0`** flattens the island edge into sand. Counter: **cool fog `#CDEEFF`** + warm sun; the warm/cool split *is* golden hour, and the silhouette pops.
- **01: Bo'tajon at 18% of screen height on the map** hides the route on phone. Counter: he rides the train at about 8–10%, and the big expressive camel appears only in the post-arrival speech moment.
- **01: landmarks "2× tree size".** With tall poplars that still reads as forest. Keep **≥3×** + 14-unit clearings.
- **10: "render only on motion".** A frozen world feels dead. Counter: idle at 30 fps on High/Medium with **shader-time animation only** (sway, water, beacon pulse; no CPU cost). Low and reduced-motion get a static frame.
- **10: PCF 1024² shadows on High.** Skip shadow maps on every tier: baked AO + blob decals look the same in toon style, save a pass, and avoid per-tier QA divergence.
- **10: SVG fallback map.** It's a second art pipeline, so P2.

## 3. Conflicts to resolve (my vote)
| Conflict | Options | Vote |
|---|---|---|
| Map framing | overview (my R1) vs one focused station centred, others dimmed (02) | **02's focus pose as the default** (dist 55, FOV 30) + pinch-out or a "Xarita" button for overview. ◀▶ arrows move focus |
| Labels | current/next/done (my R1) vs current only (03) | **03**: one HTML banner on the current/focused station. Others get a 56 px medallion pin (station colour, progress ring, padlock), HTML, HUD-safe |
| 3D outline colour | ink `#1A1540` (04) vs brown `#4A2A14` (06) vs chust `#1D1A26` (08) | World + characters: **warm brown `#3A2414`** (the sun is warm). UI keeps ink: different layers, and harmonious |
| Locked look | darkened hue (me) vs clay (01) | **Clay** + gold padlock + ring band |
| Route across quarters | two tracks (current) vs continuous (02/03) | **Continuous.** Quarter II is a gated section behind a stone archway/cloud gate |
| Shadows | PCF on High (10) vs none | **None**: baked AO + blobs on all tiers |

## 4. My 5 non-negotiables
1. **The island reads as an island**: silhouette + sky visible in the overview, camera clamped (polar 0.75–1.05, target inside bounds), the underside never seen up close.
2. **Landmarks dominate**: ≥3× tree height, ≤160 instanced trees in clusters, 14-unit clearings. The city is the hero, not the forest.
3. **Three states readable at thumbnail size**, never grey: current = gold beacon ring + light shaft + train; done = glazed + gold crest + flag; locked = clay + padlock.
4. **No text rendered in WebGL**: all labels are HTML, projected, collision- and HUD-aware, ≥18 px.
5. **Budget is law**: Lambert/Toon only, ≤4 draw calls per landmark, no runtime allocations, shader-only idle animation, DPR caps per tier.

## 5. One-day 3D plan (world3d.js only)
**P0 (~5 h): the biggest visual gain**
1. Camera: FOV 30, focus/overview poses, clamps, eased flights (reduced-motion = cut).
2. Light: `NeutralToneMapping`, hemi `#bfe9ff`/`#e8b07a` 1.6, sun `#ffe2b0` 2.8, rim `#7fd7ff` 1.2. Shadow map off. Gradient sky shader + fog `#CDEEFF` 180–420.
3. Terrain recolour to the biome table + slope AO in `colorAt`. `MeshLambertMaterial`. Cache `height()` in a grid.
4. Trees: 420 → 160 clusters, poplar/chinar/archa colours, landmark clearings.
5. States: clay for locked (replaces the grey lerp), gold ring + beam for current.
6. Perf: DPR 1.5, Standard → Lambert, pooled smoke, idle 30 fps, stop under sheets.

**P1 (~3 h)**
7. HTML labels/pins replace sprites (needs the UI team's medallion CSS).
8. Route ribbon: gold done / cream ahead / dashed locked, UV-scrolling flow strip. Continuous track for both quarters.
9. Merge landmarks per material (`mergeGeometries`) + toon gradient + brown outline hull. Blob shadows.

**P2 (later / next days)**
10. Landmark rebuilds (Registan → Kalon → Kalta Minor → Toshkent), fictional ikat-stripe train, camel on train.
11. Cloud sea, waterfall, birds, tree sway.
12. Quality governor, parent graphics setting, SVG fallback.
