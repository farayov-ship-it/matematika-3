# 10 — Performance & Accessibility: Round 2

## 1. Agreements
- Glass is gone (01/04/08): opaque ganch/paper, hard offset shadows, 3 px ink outline. This is the biggest GPU win.
- Lambert/Toon, vertex colours, blob shadows, no post-processing (01/05/06). 05's budget matches mine: ≤120 draw calls, ≤150k tris, DPR 1.5/1.25/1.0, 1024² on-demand shadow, 30 fps idle, 0 fps under sheets.
- HTML labels projected from 3D (05).
- Fixed 3×4 keypad that never covers the active field (02/03/04/09).
- No bottom nav over the map (02).
- 07's motion rules (transform/opacity only, `scaleX` bars, time-based confetti, sprite cap, calm-mode toggle).
- Colour + icon + sound feedback (03/09).
- 06's baked mascot sprites replacing 🐫.

## 2. Disagreements
- **01 "map alive, blurred 6 px behind sheets" + tilt-shift mask.** Live blur over WebGL is the cost we are deleting. Render one last frame, `stop()`, then a flat scrim; do tilt-shift as a gradient vignette.
- **01/04 Unbounded as a third font.** It breaks the 6-file budget. Ship the logo and station titles as SVG outline paths instead: zero font bytes.
- **04 `--ink-500` "4.6:1".** It measures 4.06 on paper-200 and 3.14 on the disabled grey. Locked or disabled labels still need 4.5:1, so darken it to `#57518A`.
- **05 ambient life** (front clouds, mist, river shader, birds, balloon, sheep, sway). Together that is a lot of overdraw.
  - Medium drops front clouds, mist and the balloon.
  - Low also drops the inverted-hull outlines (they double landmark draw calls), birds and sway.
  - The waterfall stays on every tier.
- **06 avatars cached in localStorage.** That hits the 5 MB quota; use IndexedDB. Baking needs three.js, which is lazy-loaded, so the profile screen shows an SVG avatar first.
- **07 combo-10 30-coin rain, animated hue warm-up, full-screen punch-in.** Cap at 12 sprites. Warm-up becomes an opacity crossfade of a static overlay. Scale only the panel layer.
- **07 global `*{animation-duration:1ms}`.** It kills loaders and focus cues. Use opt-in `.fx-optional` / `.motion-loop` classes instead.
- **08 ikat `filter: blur` (animated while loading).** Bake the feathered edge into gradient stops. Ochre `#C9842B` on ganch is 2.72, so ornament only.
- **03 green `#22C55E` vs amber `#F59E0B`** (and 04 leaf vs saffron). Both pairs have **identical luminance (ratio 1.00)**, so they are invisible to deuteranopes and in grayscale.
  - Correct: dark leaf `#2E9A3C` with a white ✓.
  - Try-again: light amber `#FFD27A` with an ink ↻.
  - That gives about a 2.2:1 luminance gap plus a shape difference.

## 3. Conflicts and my vote
- **Palette:** 04's token structure + 08's ganch & lapis surfaces (most contrast-safe). 01's turquoise-as-white-text-fill fails.
- **Wrong answer:** light amber + ↻. Pomegranate is for boss/hearts only.
- **Boss "Lapis Night":** yes, with emissive colours only and no bloom.
- **Tablet keypad:** right column (360 px), with a left-hand mirror option.
- **Station sheet:** DOM node path (02/03) over a frozen map.
- **Map navigation:** 02's corner buttons. Neither 04's bar nor 01's rail over WebGL.
- **Fonts:** Rubik 800 + Nunito 700/800 = 6 files (≤110 KB).

## 4. My five non-negotiables
1. **One WebGL context.** three.js lazy-loaded; designed 2D SVG map + camel for no-WebGL, context loss and the Low tier.
2. **No `backdrop-filter` over a live canvas.** At most one blur on screen (modal scrim), none on Low.
3. **Auto tiers + frame-time governor.** DPR ≤ 1.5, ≤120 draw calls, no per-frame allocation, rAF stopped when no 3D is visible.
4. **Contrast floors.** Text ≥4.5:1, math ≥7:1, icons and boundaries ≥3:1. Never white on turquoise, saffron, leaf or light station colours.
5. **Layout safety.** `100dvh` + safe-area insets; pinch-zoom allowed; targets ≥56/64 px; keypad never covers the field; `:focus-visible`; bilingual `aria-label`s; reduced-motion + calm toggle.

## 5. Contrast check (WCAG ratio)
| Pair | Ratio | Verdict |
|---|---|---|
| ink-900 `#1A1540` / paper `#FFFBF2` | 16.6 | ✔ |
| plum `#2B1D3A` / ivory `#FFF7E8` | 14.7 | ✔ |
| lapis `#1F3F8F` / ganch `#F7F0E3` | 8.55 | ✔ math |
| ink-2 `#6B5A7A` / ivory, / sand | 5.85, 4.51 | ✔, borderline |
| ink-500 `#6A64A0` / paper-200, / disabled | **4.06, 3.14** | ✘ darken |
| ink / turquoise `#18C2C9`, `#0FA3B0` | 7.83, 5.07 | ✔ labels |
| **white / turquoise** 04, 01, 08 | **2.19, 3.04, 2.96** | ✘ use `#0E6F86` (5.77) |
| ink / saffron `#FFB31A` | 9.56 | ✔ |
| **white / saffron** 01, 08 | **1.84, 2.01** | ✘ |
| white / lapis `#1B2F8A` | 11.5 | ✔ |
| white / pomegranate `#E8335A`, `#C8283A` | 4.16, 5.5 | use `#C8283A` |
| white / plum hint `#8A4FD8` | 5.01 | ✔ |
| **white / leaf `#4CC94F`, pistachio** | **2.15, 2.40** | ✘ (ink 7.98 ✔) |
| white / atlas pink `#D6246E` | 4.84 | ✔ |
| saffron / night `#0E1A4F` | 9.16 | ✔ boss HUD |
| turquoise or leaf edge / paper | 2.1 | needs ink outline |

**Station colours (08) with white text:** Zomin 5.0 and Buxoro 4.3 pass. Namangan 3.63, Xiva 3.31, Toshkent 2.96, Zarafshon 2.30, Termiz 2.16 and Chimyon 1.94 fail. Rule: headers use `color-mix(in srgb, var(--sc) 70%, #132A63)` behind white text, or lapis-deep ink on the raw colour. In Round 3 I'll run the final tokens through an automated checker.
