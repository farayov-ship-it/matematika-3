# 08 — Uzbek Cultural & Ornament Design: "Neo-Uzbek" visual language

## 1. Critique: how Uzbek is the current look?

Not very. Apart from the camel, the do‘ppi, and the station names, nothing in the game says *Uzbekistan*.

- **The palette has no roots.** Purple → pink → cyan mesh gradients and dotted grids are the default "kids SaaS" look. No Uzbek craft uses violet as a main colour. Our real colours are lapis, turquoise, saffron, pomegranate, and the warm cream of ganch (carved plaster). The client's "I still don't like it" is partly a reaction to this missing identity.
- **There is no ornament anywhere.** Panels are plain white glass slabs with rounded corners. Buttons are glossy candy. A country that has some of the richest geometric and floral ornament in the world shows none of it.
- **The 3D map is generic low-poly.** Pine forests, a grey pyramid mountain, and a stadium could be anywhere. Toshkent is shown as a TV tower with blue glass boxes. None of the stations has its signature silhouette: no dome, no minaret, no iwan.
- **Station identity is weak.** The sheets use one flat teal header with a city emoji. Buxoro and Xiva would look exactly like Toshkent.
- **The boss and results screens** use a magenta void and a yellow sunburst with confetti. The natural Uzbek equivalents (a *shamsa* sun medallion, a festive suzani burst, an ikat-silk reveal) are missing.
- **The mascot's do‘ppi** shows as a black blob. It should be a readable Chust do‘ppi: black with four white *qalampir* (pepper) motifs. This is the cheapest identity win in the whole project.

**Goal:** keep the modern game-UI structure (clear hierarchy, chunky touch targets, depth, motion), but make the *materials* Uzbek: glazed tile, ganch plaster, atlas silk, carved wood. The result should feel like Monument Valley set in Samarkand, not like a museum or a souvenir shop.

## 2. Neo-Uzbek palette (rooted in crafts)

| Token | Hex | Source |
|---|---|---|
| `--lapis` (primary) | `#1F3F8F` | Samarkand dome-tile lapis / cobalt |
| `--lapis-deep` | `#132A63` | shadow side of lapis tiles; dark text on cream |
| `--firuza` (turquoise) | `#1FA5B4` | Shah-i-Zinda / Gur-Emir dome turquoise |
| `--firuza-light` | `#7FD6DA` | glaze highlight |
| `--ganch` (base surface) | `#F7F0E3` | carved alabaster plaster; replaces pure white |
| `--paxsa` (adobe) | `#D9B98C` | mud-brick walls, terrain |
| `--ochre` (Rishton) | `#C9842B` | Rishton ochre-brown glaze line |
| `--zafaron` (saffron, reward) | `#F2A918` | gold leaf / saffron; coins, stars |
| `--anor` (pomegranate, error/boss) | `#C8283A` | suzani red, pomegranate |
| `--atlas-pink` | `#D6246E` | khan-atlas magenta (accents only) |
| `--atlas-green` | `#3E9E52` | atlas / garden green; success |
| `--chust-black` | `#1D1A26` | do‘ppi black; outlines |
| `--tun` (night) | `#14204A` | Al-Xorazmiy night sky |

Rules: the default surface is ganch cream (`#F7F0E3`), with lapis for primary actions and headings. Saffron is used **only** for rewards. Pomegranate is used **only** for errors and bosses. Correct answers are green, and correct/wrong is always also shown by shape and icon, never by colour alone. Lapis on ganch gives about 9:1 contrast, so it is safe for task text.

## 3. Motif library (all reproducible in SVG/CSS)

### M1. *Khatam* 8-point star girih (Samarkand)
Two squares of circumradius R, one rotated 45°. The outer points sit at angles k·45° at radius R. The inner (concave) vertices sit at 22.5°+k·45° at radius r = R·cos45°/cos22.5° ≈ **0.7654 R**. When tiled on a square grid of pitch 2R with points touching, the gaps form the classic **star-and-cross** pattern. Uses: background texture, loading spinner, rating stars, map pins.

```svg
<!-- 40×40 tile, R=20. Tile with <pattern width="40" height="40">; the gaps form crosses -->
<path d="M40 20 L34.14 25.86 L34.14 34.14 L25.86 34.14 L20 40 L14.14 34.14 L5.86 34.14
         L5.86 25.86 L0 20 L5.86 14.14 L5.86 5.86 L14.14 5.86 L20 0 L25.86 5.86
         L34.14 5.86 L34.14 14.14 Z" fill="#1FA5B4"/>
<!-- inner octagon "eye": circle r=6 at 20,20, fill #F7F0E3 -->
```

### M2. Abr (ikat) stripe (Margilan atlas)
Vertical bands with **blurred, feathered edges** (abr means "cloud"). Each band holds a zigzag "flame" whose edges look bled. In CSS, use hard colour bands that blend over 3–6px, plus a zigzag mask.

```css
.ikat {
  background:
    linear-gradient(90deg,
      #D6246E 0 18%, #F2A918 22% 30%, #F7F0E3 34% 44%,
      #1F3F8F 48% 62%, #F7F0E3 66% 74%, #3E9E52 78% 86%, #D6246E 90%);
  background-size: 120px 100%;
  -webkit-mask: linear-gradient(135deg,#000 25%,transparent 25% 50%,#000 50% 75%,transparent 75%) 0 0/24px 24px,
                linear-gradient(#000 0 0);      /* zigzag edge only at top: apply to a 12px strip */
  filter: blur(.6px);                           /* the "abr" bleed — keep subtle */
}
```
Simpler use: an **ikat strip** 10–14px tall along the top of headers and the train livery. Change the stops per station.

### M3. Suzani rosette (*oy/lola* medallion)
From the centre outwards: a disc of radius 0.18 (pomegranate); a ring of 8 petals, each an ellipse rx 0.12 / ry 0.28 centred at radius 0.32 and rotated k·45°; a dotted ring of 16 dots of r 0.03 at radius 0.62; and an outer scalloped ring of 16 semicircles. All sizes are fractions of a 1-unit radius.

```svg
<g transform="translate(50 50) scale(45)">
  <circle r=".18" fill="#C8283A"/>
  <g fill="#F2A918">
    <ellipse cy="-.32" rx=".12" ry=".28"/>
    <ellipse cy="-.32" rx=".12" ry=".28" transform="rotate(45)"/>
    <!-- … repeat for 90…315 -->
  </g>
  <circle r=".08" fill="#F7F0E3"/>
  <circle r=".62" fill="none" stroke="#1F3F8F" stroke-width=".06" stroke-dasharray=".001 .243" stroke-linecap="round"/>
</g>
```
Uses: reward medallion, postcard seal, badge frames, results burst.

### M4. Islimi vine (border)
A sine-based spiral scroll. Along a baseline, alternate C-curves of amplitude h, each ending in a curled leaf (a cubic Bézier that turns 270°). One repeat unit: `M0 10 C10 0, 20 0, 25 10 S40 20, 50 10` plus a leaf `c3-6 9-6 9 0 s-6 6-9 0`. Use it as a 16px **hoshiya** (border band) inside panel frames, drawn at 1.5px stroke in `--ochre` on ganch.

### M5. Rishton glaze (material, not a motif)
A radial gradient from `#FFFFFF` at 0% to `#1FA5B4` at 70% to `#1F3F8F` at 100%, plus a 1px ochre rim (`#C9842B`). Add a faint **crackle**: 3–4 random thin lines at 8% opacity, made once on a canvas. This is the material for **primary buttons and the keypad**, replacing the candy gloss.

### M6. Chust do‘ppi *qalampir*
A teardrop (`M0 0 C6 -8 6 -18 0 -24 C-6 -18 -6 -8 0 0Z`) with a hooked tip. Four of them sit on black with a white zigzag band around the base. Use it on Bo‘tajon's hat, the profile avatar frame, and Namangan.

## 4. Where to use ornament

- **Panels:** ganch-cream card with a 2px lapis outline. Inside it, a 6px inset band using the M4 islimi (or a plain dotted line at small sizes). The corners get a **quarter M1 star** (a corner *kunj*). The top of each header gets a 12px M2 ikat strip in the station's colours.
- **Primary buttons:** M5 Rishton glaze with a solid 4px darker "tile edge" underneath for depth. No glossy highlight blob. **Keypad keys** are ganch tiles with a lapis digit; the check key is green-glazed and the delete key is anor-glazed.
- **Backgrounds:** play screens use ganch cream with an M1 star-and-cross pattern at 4–6% opacity, with a soft vignette toward the station colour. Task cards must stay **ornament-free** (see the rules).
- **Loading:** an M1 star draws itself in with `stroke-dashoffset`, then fills turquoise, and 8 small stars spin out (girih "growing").
- **Progress bar:** the train runs along a track. Completed nodes become small 8-point tiles; pending ones are outline octagons.
- **Station badges and postcards:** a *shamsa* medallion (12-point star frame) holding the landmark silhouette. A gold M3 rosette seal marks completion.
- **Results:** the sunburst becomes a rotating *shamsa* (alternating lapis and turquoise rays at 15% opacity). Stars are **khatam 8-point stars** in saffron. Confetti is small ikat-colour rhombs and rosette petals.
- **Boss arena:** a night-indigo iwan arch frames the arena, with anor-red ikat flames as "danger".
- **3D world:** build a CanvasTexture atlas once at load time (256–512px) holding M1 tile, brick hazarbaf, and the ikat strip, and share it across meshes. Domes are ribbed turquoise (a lathe geometry with vertex colours, no texture). Minarets use banded colour rings. Terrain is paxsa/adobe with poplar and mulberry trees (thin columnar poplars are *very* Uzbek), not pine forests except at Chimyon and Zomin. The train gets an ikat stripe livery (fictional, not a real brand).

## 5. Per-station identity

| # | Station | Signature colour | Motif | Landmark silhouette (3D + badge) |
|---|---|---|---|---|
| 1 | Toshkent | Firuza `#1FA5B4` | Chorsu dome radial lattice | Chorsu bazaar dome + TV tower (modern capital) |
| 2 | Buxoro | Brick terracotta `#B5653A` | Hazarbaf brick basket-weave | Kalon minaret with banded brick |
| 3 | Farg‘ona | Atlas magenta `#D6246E` | M2 abr ikat; Rishton plate | Silk loom + Rishton bowl |
| 4 | Samarqand | Lapis `#1F3F8F` | M1 khatam girih, majolica | Registan triple-iwan + ribbed dome |
| 5 | Chimyon | Glacier `#7CC3E6` | Zigzag mountain (terma band) | Snow peak + cable-car cabin |
| 6 | Zarafshon | Gold `#D9A21B` | Water ripple (concentric arcs) + coins | River with gold sparkles, Sarmishsoy rock figures |
| 7 | Zomin | Juniper `#2E7D5B` | *Sarv* cypress / archa tree | Juniper slope, mountain spring |
| 8 | Termiz | Desert ochre `#D7A86E` | Carved ganch rosettes | Stupa dome + Sultan Saodat arches |
| 9 | Namangan | Rose `#E0567A` + chust black | M6 qalampir; flowers | Mulla Kirg‘iz madrasa, flower festival |
| 10 | Xiva | Khiva teal `#1E9E8E` + adobe | Carved wooden column islimi | Kalta Minor (wide, banded, unfinished) |
| ★ | Al-Xorazmiy | Night `#14204A` + saffron | Astrolabe rings, 12-point star | Al-Xorazmiy monument, astrolabe |

Each station's colour tints three things: its sheet header (colour + ikat strip), its map pin medallion, and the background vignette of its play screens. The motif appears at most in one header strip and the badge.

## 6. Do / Don't (anti-kitsch rules)

**Do**
- Treat ornament as **material and framing**: edges, corners, medallions, textures at low opacity. Keep it geometric and crisp, with flat colour and no fake photo textures.
- Use **one** motif family per surface, and stick to 2–3 palette colours plus ganch.
- Simplify by about 70% from the real crafts. A modern 8-point star at 4% opacity reads more premium than a full-colour tile wall.
- Let colour and silhouette carry identity on the map (domes, minarets, poplars), with ornament only up close.
- Animate ornament meaningfully: stars assemble on success, and an ikat strip ripples while loading.
- Check motifs with an Uzbek native reviewer. Name things correctly in UI copy (the *atlas*, *girih*, and *suzani* fact cards are a learning bonus).

**Don't**
- Put patterns **behind numbers or task text**. Task cards stay calm ganch. Dense girih next to digits harms readability for 8-year-olds.
- Use pure-white glass with rainbow gradients, or purple as the primary colour.
- Stack ikat, suzani, and girih on one panel (the "souvenir shop" effect).
- Use religious inscriptions, calligraphy of Quranic text, or mosque *mihrab* imagery as decoration. Use architecture as landmarks only.
- Draw caricatures: men in chapan holding plov as decoration, carpet-everywhere, gold-overload "oriental" styling.
- Use real brand liveries (the real Afrosiyob train design) or photos.
- Mix in Arabic, Persian, or Turkish ornament stereotypes that are not local, such as Moroccan zellige colour schemes or Ottoman tulips as the main motif.

**One-line summary of the direction:** *a calm ganch-cream world, framed by lapis and turquoise glaze, decorated at the edges with crisp girih and ikat, where each city has its own colour and skyline.*
