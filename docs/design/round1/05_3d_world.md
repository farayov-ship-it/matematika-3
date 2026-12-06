# 05 — 3D World / Technical Art: Round 1 critique + proposal

Role: 3D environment & technical artist. Scope: the three.js island map (`js/world3d.js`), screenshots `*_02_map3d.png`, `*_03_station_sheet.png`.

## 1. Critique: what the map looks like now and why it reads as "cheap"

1. **No composition.** Camera at station + `(4, 46, 58)`, FOV 38: the frame is wall-to-wall beige terrain and trees. The island silhouette, sky and under-clouds (the one striking "floating island" idea) are never seen; the rock underside shows as a muddy band top-left, like a render bug.
2. **Inverted scale hierarchy.** 420 trees (1.5–2.5 u) vs landmarks of 4–9 u: trees are the loudest element; landmarks are grey dioramas lost in a forest. Chimyon's cone looks like background; Zomin's landmark is just more trees.
3. **Washed-out palette.** ACES desaturates sand `#e9d29a` and greens; plinths are white/grey; locked stations are lerped 70% to `#b8bcc6`. Result: beige-grey-green mush with no focal colour, under purple UI chips, so the 3D and 2D layers look like two games.
4. **Flat "default PBR" lighting.** Standard materials, hemisphere 1.2 + high sun 2.4: no rim, no warm/cool split, no mood.
5. **Route illegible.** r=.09 rails vanish at this distance; no "here → next" reading; parts I/II not separated.
6. **Weak states.** Current = tiny sparkles + ±0.08 rad wobble; locked = grey (reads "broken"); done = nothing. Sprite labels (12.8×5 u, 15 u up) collide with HUD (the I/II qism tabs cover "Toshkent"), clip off-screen ("Fa…", "…qand"), and are grey-on-grey when locked.
7. **Train** is a 3.2-unit red smudge, and a steam loco, while Afrosiyob is a white high-speed train.
8. **Perf waste.** PCFSoft 2048² shadows over 190×140 units; 10–40 unmerged meshes per landmark (Namangan flowers = 26 draw calls); a new material per smoke puff; DPR 1.75 + MSAA; full render every frame even when idle.

## 2. Art direction for the world: "Sun-baked diorama on a turquoise sky"

Warm late-afternoon tabletop diorama; Uzbek identity via **turquoise tile + ochre brick + gold** (turquoise = interactive, gold = reward/current, ochre = world). Smaller, denser island with sky around it.

### Camera
- `PerspectiveCamera(fov 30, near 1, far 600)`. A lower FOV gives the flattened diorama look and less perspective distortion of labels.
- **Overview pose** (default when entering the map): target the part centroid, distance 150, polar angle 0.95 rad (≈54° from vertical), azimuth −0.35 rad. The full island silhouette must fit with about 8% sky margin, computed from a bounding sphere: `dist = R / Math.sin(fov/2 · π/180) · 1.05`, with a phone-portrait fallback (`aspect < 0.8`) that uses `R_effective = R / aspect` and a polar angle of 0.85.
- **Focus pose** (on station tap or arrival): distance 55, same angles, target = station + (0, 3, 0). Fly with `easeInOutCubic` over 0.9 s and **also tween FOV 30→26** for a subtle "lens push".
- Clamp the controls: `minDistance 40`, `maxDistance 170`, polar 0.75–1.05, azimuth ±0.6 around the default. Clamp the target to the island bounds (`controls.target.clamp(min,max)` in `change`). The child must never get lost or see under the island.
- Offset the focus target so the current station lands at **55% height**, never under the top HUD (90 px) or bottom dock (200 px).

### Lighting rig (three r170, physically correct units)
```js
renderer.toneMapping = T.NeutralToneMapping; // keeps saturated hexes honest (or NoToneMapping)
renderer.toneMappingExposure = 1.0;
const hemi = new T.HemisphereLight('#bfe9ff', '#e8b07a', 1.6);   // cool sky / warm bounce
const sun  = new T.DirectionalLight('#ffe2b0', 2.8);              // warm key
sun.position.set(-70, 110, 60);
const rim  = new T.DirectionalLight('#7fd7ff', 1.2);               // cool back rim, no shadows
rim.position.set(60, 40, -90);
```
Shadows: `PCFShadowMap`, 1024², **only landmarks + train cast**; trees get blob shadows baked into terrain vertex colours; `shadowMap.autoUpdate = false`, update only when the train moves.

### Sky and fog
- Sky: a large `SphereGeometry(400, 32, 16)` with a `ShaderMaterial` (`side: BackSide`, `depthWrite false`) doing a 3-stop gradient on `normalize(vPos).y`: zenith `#4aa8ff`, horizon `#bdeeff`, below horizon `#ffd9a8` (a warm haze under the island). Add a soft sun disc (`pow(max(dot(dir,sunDir),0.),64.)`).
- Fog: `new T.Fog('#cdeeff', 180, 420)`. It should only tint far clouds and the island underside, never the playable area.
- Underside: vertex gradient `#c98a52` → `#7a4a2e` → fog colour, 6–8 hanging rock spikes, and a drifting **cloud sea** (20–30 merged puffs, y = −30). This sells "floating".

### Palette per biome (vertex colours, flat shaded, no texture)
| Biome / stations | Base | Light | Shadow-side tint |
|---|---|---|---|
| Kyzylkum desert (Xiva, Buxoro) | `#F2C27B` | `#FFDCA0` | `#D9925A` |
| Oasis/cotton fields (Toshkent, Samarqand, Zarafshon) | `#8FD16A` | `#B7E77E` | `#4FA65A` |
| Fergana valley orchards (Farg'ona, Namangan) | `#6CCB7E` | `#A6E59A` | `#3E9E6B` |
| Mountains (Chimyon, Zomin) | rock `#B79C86`, snow `#FFFFFF` w/ `#CFE6FF` shade | | `#8C7468` |
| South (Termiz) | `#E9B06C` | `#F6CF8F` | `#C4834E` |
| Water (Amu/Sirdaryo, Aral hint) | `#2FC6E8` | foam `#E8FBFF` | deep `#1386B8` |
| Road/route | done `#FFC93C`, ahead `#FFFFFF` 60% | | locked dash `#D7C3A6` |

Apply a fake slope-AO in `colorAt`: `c.multiplyScalar(0.82 + 0.18 * normal.y)` and darken 15% at the height-field cavities (`h < avg of 4 neighbours`).

### Stylization without post-processing
- **Toon material:** `MeshToonMaterial` with a 4-px `DataTexture` gradient map (`[90,170,230,255]`, `NearestFilter`). Use it for landmarks, the train and the mascot so the map matches the 3D camel. Terrain stays `MeshLambertMaterial` with vertex colours (cheaper than Standard).
- **Outlines:** inverted hull only on landmarks + train (`BackSide`, `MeshBasicMaterial('#3a2414')`, scale via a normal-offset in `onBeforeCompile`: `transformed += normal * 0.06;`). No outlines on trees or terrain, which keeps the foreground clean.
- **Merge per landmark:** build with helpers, then `mergeGeometries` grouped by material (aim for ≤4 draw calls per landmark: brick, tile, gold, outline). Put colours in vertex colours so one toon material serves all.
- **Tile pattern:** one shared 256² canvas-drawn girih texture (ornament designer's motifs) on domes/portal frames only.

## 3. Landmarks: redesign priorities
Rule: **landmark height ≥ 3× tree height**, footprint 12–14 units, silhouette recognisable at 120 px on a phone.
1. **Samarqand Registan:** three pishtaqs with real arched cut-outs (Shape + `ExtrudeGeometry` with a pointed-arch hole), ribbed turquoise domes (`LatheGeometry` with a sinusoidal radius, 16 ribs), and a gold courtyard. This is the hero asset.
2. **Bukhara Kalon:** a tapered minaret with 4 brick-band rings and a lantern top, next to the Poi-Kalon dome.
3. **Xiva Kalta Minor:** a fat turquoise-banded stump plus crenellated Ichan-Kala wall arcs.
4. **Toshkent:** the TV tower plus a stylised Amir Temur square (dome + horse-rider silhouette in gold). Drop the generic blue skyscrapers.
5. **Chimyon/Zomin:** merge into the mountain range itself, with the station plinth on a ledge and a cable-car/archa grove as the marker.
6. Others: upright Rishtan *lagan* plate + atlas awnings (Farg'ona), flower spiral (Namangan), stupa (Termiz), cotton + wheat (Zarafshon), gold astrolabe arc for Al-Xorazmiy (no human figure).

Plinths: replace grey hexes with **round tiled podiums** (r=6, h=.9). The station colour appears only on a 0.25-unit-high ring band, and the top is cream `#FFF4DE` with an 8-point star inlay (a flat `ShapeGeometry` decal).

## 4. Route, markers and states
- **Route:** a raised *road ribbon* (custom strip geometry along the curve, width 2.4, 0.15 above terrain) with rails as two thin dark lines in vertex colour. The done segment is gold `#FFC93C`, and a `MeshBasicMaterial` emissive strip on top with animated UV dashes (`map.offset.x -= dt*0.4`) shows "flow" towards the current station. The ahead segment is cream with dots. Locked segments are dashed `#D7C3A6`. Part II's route stays visible but desaturated 40% (not grey) from part I's view.
- **Current:** a gold ground ring (`RingGeometry` 6.2–7, additive, pulsing 0.9↔1.1 scale at 1.2 Hz), a soft vertical light beam (open `CylinderGeometry` with a vertical alpha gradient, additive, `depthWrite false`), a landmark gentle bob (+0.3) and the camel standing beside the train.
- **Done:** a gold 3-star crest on the plinth band, landmark colours fully saturated, and a small flag with the station colour.
- **Locked:** *not grey*. Keep hues, lower value (`lerp('#6d5a7a', .35)`), add a swaying gold toon padlock (1.8 u) and a cloud wisp round the plinth. A tap gives a wiggle + hint.
- **Labels:** replace sprites with **HTML labels positioned by `vector.project(camera)`** + CSS `translate3d`: crisp, UI font, cullable. Overview shows current/next/done only; 18–20 px name + progress pill, ≥56 px target; hidden inside HUD-safe rects.

## 5. Train
Replace the steam loco with a **Afrosiyob-style** high-speed train: a white body with a turquoise stripe, a rounded nose (a `CapsuleGeometry` scaled 1:1:3, front half), 3 cars, a total length of about 12 units (≈ 2.5× today). It uses the shop colour on the stripe only. The camel's head pokes out of the first window. Wheel spin is irrelevant at this scale, so drop it. Replace smoke with 6 pooled "speed sparkle" sprites behind the train.

## 6. Ambient life (all pooled, all cheap)
- **Birds:** 6–8 flocks of "V" quads, one InstancedMesh, vertex-shader flap, circling at y=25.
- **Water:** rivers as a flat ribbon with a `ShaderMaterial` that scrolls 2 sine bands into foam-white highlights, plus 1 bigger Aral-sea lake at the island edge with a waterfall spilling off it (a scrolling UV cylinder plus a mist sprite). The waterfall is the "wow" shot for screenshots.
- **Clouds:** 2 layers, a sea below the island and 6 puffy merged clouds above that occasionally drift *in front* of the camera (alpha 0.85, fade when within 20 units of the camera).
- **Small life:** wandering sheep near Buxoro, an ikat hot-air balloon circling Chimyon (≤1 draw call each).
- Trees: cut to **≈160 instances** in clusters (Poisson-disk + biome mask), use 3 species (poplar `#3E9E6B`, round chinar `#7CC85E`, archa `#2E7D5B`) and **sway via vertex shader**. Keep a 14-unit clearing around plinths.

## 7. Tablet performance budget (mid-range Android, Adreno 610 / Mali-G52 class)
| Item | Budget |
|---|---|
| Frame | 60 fps target while interacting, **30 fps cap when idle**, 0 fps when a modal/sheet covers the map (`stop()` + render 1 static frame) |
| Draw calls | ≤ 120 (terrain 1, rivers 2, trees 3 instanced, landmarks ≤ 4×11, route 3, train ≤ 6, clouds 2, birds 1, FX ≤ 10) |
| Triangles | ≤ 150k (terrain 120×90 grid ≈ 21k; island fits 140×100 world units) |
| Textures | ≤ 6, all ≤ 512² except the tile atlas 256²; total GPU tex < 8 MB |
| Shadows | 1 map at 1024², updated on demand only; disable entirely on the "low" tier |
| Pixel ratio | `min(dpr, 1.5)` high, `1.25` mid, `1.0` low; MSAA on only when DPR ≤ 1.5 |
| Materials | Lambert/Toon/Basic only; no Standard/Physical |
| Allocation | zero per-frame `new` (pool puffs/vectors); dispose canvases on label change |
| Tiering | auto-detect: measure the median frame time over the first 90 frames; if > 22 ms drop a tier (shadows off → DPR 1.0 → hide birds/clouds-in-front) |
| Load | world build < 400 ms on mid tablet; build terrain in a single loop, cache `height()` in a Float32Array grid and sample it bilinearly (currently `height()` loops over POS per call) |

## 8. Order of work
Camera/light/palette (largest gain) → route + states + HTML labels → trees/biomes/underside → landmarks (Registan first) → train, ambient life, perf tiering.
