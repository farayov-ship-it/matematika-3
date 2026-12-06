# 10 — Tablet performance, accessibility & feasibility (Round 1)

**Target device:** a 2–3 year old mid-range Android tablet (Mali-G57/Adreno 610 class, 3–4 GB RAM, DPR ~1.5–2) on Chrome, and an iPad 9 on Safari. **Requirement:** steady 60 fps on map and play screens, never below 30, even in battery saver. The current v2 would not meet it.

## 1. Findings in the current code
- **Two WebGL contexts.** `world3d.js` and `stage3d.js` each own a `WebGLRenderer`. `World3D.stop()` cancels rAF but keeps the context, the scene and the 2048² shadow map in memory. Neither module handles `webglcontextlost`, so a lost context leaves a blank canvas.
- **Stage rAF never stops.** It keeps scheduling frames after the canvas is detached and simply returns early.
- **Fill rate:** `antialias:true`, DPR up to 1.75 (map) or 2 (stage), ACES tone mapping, plus `PCFSoftShadowMap` at 2048² over a ±95-unit frustum. Together that is roughly 4–5 MP of MSAA per frame, the main cost on Mali.
- **GC and shader hitches.** A new `MeshStandardMaterial` is created for every smoke puff. Each hit creates 18 meshes and materials in `burst()`. A `PointLight` is attached to each projectile, which recompiles shaders on the first shot. The map re-renders while idle. Landmarks are many unmerged meshes (I estimate 150–300 draw calls).
- **three.min.js is 708 KB, parsed synchronously** before `app.js`, so the profile screen waits about 0.3–0.6 s for 3D code it never uses.
- **21 `backdrop-filter` declarations** (blur 12–24 px plus `saturate`) sit over a fixed 5-gradient background. On the map, about 8 blurred layers sit over a live WebGL canvas, so the blur is recomputed every frame. This is the second-biggest cost.
- **Layout.** `#app` and `#fx` use `100vh`, so the sticky keypad and nav can end up hidden behind Android's URL bar. There is `viewport-fit=cover` but no `env(safe-area-inset-*)`. `user-scalable=no` blocks zoom, which fails WCAG 1.4.4. The only breakpoints are width-based (860 and 480 px), with no landscape or short-height handling.
- **Fonts:** 16 woff2 files (about 210 KB), with 4 weights each of Rubik and Nunito.
- **Service worker** is network-first with no timeout, so it is slow on flaky school Wi-Fi.

## 2. Contrast audit (WCAG 2.1, computed)

| Pair | Ratio | Result |
|---|---|---|
| White on `.btn.go` `#10c08a` | **2.35** | Fail, even for large text |
| White on mint / cyan / gold | 1.93 / 2.05 / 1.55 | Fail |
| White on rose `#ff4d79` | 3.19 | Large text only |
| White on violet `#6d4aff` | 5.15 | Pass |
| White `h2` over yellow / pink background zones | 1.42 / 2.37 | Fail |
| `.lsub` `#cfc4ff` on white | **1.62** | Fail |
| `.abest` `#d18b00` on white | 2.84 | Fail |
| `--ink2` on 78% glass over gradient | ≈3.4 | Fail for body text |
| Keypad `#3b2bb5` on white | 9.55 | Pass |

Other a11y gaps:
- Nav labels are 11.5 px and `.ltitle` is 14 px.
- Right/wrong feedback is green vs. rose only, which deuteranopes cannot reliably tell apart.
- There is no `:focus-visible` style, no `aria-label` on emoji-only buttons, and no `prefers-reduced-motion` handling at all, while infinite bob, wiggle and spin animations run everywhere.

## 3. Budget for the final design

| Resource | High | Medium | Low |
|---|---|---|---|
| WebGL contexts | 1 shared | 1 | 1 / none |
| Render scale (DPR cap) | 1.5 | 1.25 | 1.0 (dynamic to 0.75) |
| Draw calls (map) | ≤120 | ≤90 | ≤60 |
| Triangles visible | 150k | 100k | 60k |
| Shadows | 1024² `PCFShadowMap`, tight frustum | blob/baked | none |
| MSAA | on | on | off (FXAA-free; rely on DPR) |

Global limits:
- **Backdrop blur:** at most **2** visible at once, ≤ 10 px, never over live WebGL, never on repeated items.
- **Continuous CSS animations:** ≤ 3 visible, using `transform`/`opacity` only.
- **JS before first screen:** ≤ 250 KB (three.js deferred).
- **Fonts:** ≤ 6 files and ≤ 110 KB.
- **Cold start:** ≤ 2 s to the profile screen, ≤ 3.5 s to an interactive map.
- **GPU textures:** ≤ 24 MB, with labels in one atlas.

## 4. Guardrails (code-level)

**4.1 One renderer.** A single `Gfx` module owns one full-screen canvas behind the UI. Map, camel stage, boss and arcade are *scene + camera views*. Small views render through `setViewport`/`setScissor` into a DOM placeholder's rect.
```js
function frame(){ if(!views.size){ raf=0; return; } raf=requestAnimationFrame(frame);
  for (const v of views) if (v.animating || dirty) v.render(renderer); dirty=false; }
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); App.use2D(); });
document.addEventListener('visibilitychange', () => document.hidden ? Gfx.pause() : Gfx.resume());
```

**4.2 Auto quality tier + governor.**
```js
const r = gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info')?.UNMASKED_RENDERER_WEBGL ?? gl.RENDERER);
const mem = navigator.deviceMemory || 4;
tier = !gl ? 'none'
  : /SwiftShader|llvmpipe|Mali-(T|G5[0-2])|Adreno \(TM\) [3-5]\d\d|PowerVR/i.test(r) || mem <= 3 ? 'low'
  : /Apple|Adreno \(TM\) (6[4-9]|7)\d\d|Mali-G7[6-9]/i.test(r) && mem >= 6 ? 'high' : 'medium';
```
- **Governor:** if p90 frame time stays above 22 ms over 2 s, lower the render scale by 0.125 and then drop a tier. Step back up after 10 s below 12 ms.
- **Persistence and control:** the tier is saved, and the parent panel gets a "Graphics: Auto / Simple / Beautiful" setting.
- **Tier `none`:** loads a designed **2D SVG map + SVG camel** and never fetches three.js. This fallback needs real design, not an emoji.

**4.3 Lazy three.js.** Remove it from `index.html` and inject it via `requestIdleCallback` after the profile screen paints. Show a code-drawn SVG poster of the map until the scene is ready.

**4.4 Rules for 3D art.**
- Merge each landmark (`mergeGeometries`) and use vertex colors with **one shared `MeshLambertMaterial`** or a toon gradient material. No `MeshStandardMaterial` at Low.
- Create no materials at runtime. Pool particles in one `InstancedMesh`/`Points`.
- No dynamic `PointLight`s; use additive glow sprites instead.
- Render the map only on camera or train motion, and cap idle animation at 30 fps on Medium and Low.

**4.5 CSS.**
- Replace glass with **opaque surfaces plus an inner highlight and bold outline**. Allow blur only on the modal scrim, inside `@supports`, and remove it entirely when `html.q-low` is set.
- Drop `background-attachment: fixed`, which is broken on iOS anyway.
- Put `contain: layout paint` on cards, tiles and keypad, and `content-visibility: auto` on badge, album and shop grids.
- Apply `will-change` only during an animation.

**4.6 Layout.**
- App shell height is `100dvh`, with `100vh` as fallback. Insets use `max(12px, env(safe-area-inset-*))`.
- Remove `user-scalable=no` and add `touch-action: manipulation` to controls.
- Play screen grid:
  - **Landscape** (≥ 900 px wide): task card on the left, a fixed keypad column on the right.
  - **Portrait:** keypad docked at the bottom.
  - **`max-height: 600px`:** hide the mascot strip.
- Answer fields get `inputmode="none"` and `readonly`, so the OS keyboard never opens. Only the name input uses `visualViewport` to stay in view.
- Tap targets are ≥ 56 px with 8 px spacing, and keypad keys are ≥ 64 px.

**4.7 Accessibility.**
- Text must reach ≥ 4.5:1, or 3:1 for text ≥ 24 px bold. Bright fills (gold, mint, cyan) take dark ink `#3d2a00`/`#1b1f3b`. White over the 3D scene gets a stroke or scrim.
- Feedback uses **color + icon (✓/✗) + motion + sound**, with a teal vs. orange pair instead of green vs. red.
- `:focus-visible { outline: 4px solid #1b1f3b; outline-offset: 3px; box-shadow: 0 0 0 7px #fff; }`
- Icon buttons get bilingual `aria-label`s. Feedback is announced through an `aria-live="polite"` region.
- `prefers-reduced-motion` and an in-app toggle stop the looping animations, reduce confetti, replace camera flights with cuts, and freeze idle 3D.
- Minimum text sizes: 16 px UI labels, 18 px body, 24 px task text.

**4.8 Robustness.**
- **Service worker:** cache-first for the app shell, stale-while-revalidate for everything else, with a versioned cache name.
- **Audio/TTS:** wrapped in try/catch and never required to progress.

## 5. Ask to the team
Design for **solid, opaque UI with bold outlines over a low-poly/toon world with baked lighting**. It reads as premium mobile-game quality and costs little to render. Glassmorphism over live 3D is the one look we cannot ship at 60 fps on the target tablet.
