# Round 1 — Creative / Art Director

## 1. Why v2 fails (brutally)

The client is right. v2 is three unrelated products stuck together: a **generic purple-to-cyan SaaS gradient** (the default "AI startup" palette of 2023), a **grey/green low-poly stock map** with nothing Uzbek in it, and a **glossy toy camel** pasted onto both. Emoji as the main art make it read as "web app with stickers".

| Screen | Specific failure |
|---|---|
| 01 Profiles | 80% empty gradient, an emoji train as hero, one dashed card in the corner. No character, no world. It says "settings page". |
| 02 Map | Grey hex plinths, generic pine trees, grey cone mountains: this could be any country. Station labels are cut off at the edges ("qand", "Fa"). The Toshkent label collides with the I/II qism toggle. There are three competing navigation layers (quarter toggle, station chip row, 6-tab bar) and no single "PLAY" call to action. Bo‘tajon is tiny and pushed to a corner. Brown void at the top edge. |
| 03 Station sheet | A white web modal over a blurred map. The lock icon is drawn on top of the lesson text, which then can't be read. The boss card is a grey box. The reward row (lock + gift emoji) looks unfinished. |
| 04/05 Play | The task card fills about 40% of the screen. The rest is gradient. The keypad is a 6×2 calculator strip floating mid-screen, which isn't a calculator layout. Hint and listen are text list items, not tools. The progress bar is a row of white dots. Where kids spend 90% of their time is the least designed screen. |
| 06 Boss | A red blob with teeth on a pink strip. "Yalmog‘iz kampir" is a famous folklore witch, and she's rendered as a gumball. There's no arena and no stakes, and the layout is identical to a normal lesson. Emoji hearts. |
| 07 Results | Confetti noise covers the 3rd star, so the most important information is hidden. Stat tiles look like a dashboard. Three equal-weight buttons. |
| 08–11 Meta | Emoji on translucent cards in 6-column grids. Locked items (~70%) are grey ghosts, so collections feel like lists of what you lack. Confetti falls on menus. |

**Root cause:** no material system, no light source, no cultural anchor, no hierarchy rule. Recolouring alone will fail a third time.

---

## 2. Candidate directions

### A. "Oltin Yo‘l" (Golden Road): sunlit ceramic diorama ★ RECOMMENDED

**Mood:** golden-hour Silk Road as a handmade tabletop diorama of glazed ceramic, painted wood and silk. Tactile, cheerful, expensive.
**References:** tilt-shift toy-diorama city builders; jewel-box "impossible architecture" puzzle games; chunky beveled brawler HUDs; Rishtan ceramics and Samarkand majolica.

**Palette** (used identically in CSS and three.js vertex colours):
| Role | Name | Hex |
|---|---|---|
| Primary / brand | Samarkand turquoise | `#17A2B8` (deep `#0E6F86`) |
| Secondary | Lapis | `#1F4FA8` (deep `#16357A`) |
| CTA / reward | Saffron gold | `#F7B32B` (base `#C97F0A`) |
| Earth / warm | Terracotta | `#D8643A` |
| Ground | Desert sand | `#EFD9AE` |
| Surface (panels) | Ivory paper | `#FFF7E8` |
| Text ink | Plum ink | `#2B1D3A` (secondary `#6B5A7A`) |
| Success | Pistachio | `#5DBB63` |
| Error / hearts | Pomegranate | `#E23B4E` |
| Sky | Morning haze | `#BFE7EE` → `#FCE9C8` |
No purple-pink gradients anywhere. Gradients may only be sky (vertical) and glaze highlights.

**Typography**
- Display (titles, station names, reward numbers): **Unbounded 800/900** (@fontsource, has Latin and Cyrillic; check that ‘ U+2018 renders well in o‘/g‘). Wide and geometric, it reads as "game logo". 32–56px.
- UI / body / task text: **Nunito 800** (already self-hosted). Task text 22px tablet, 19px phone, line-height 1.35.
- Math digits: **Rubik 700, `font-variant-numeric: tabular-nums`**, 56–72px in expressions, 34px in columns, plum ink `#2B1D3A`. Never violet.

**Shape language: "tile & arch"**
- Primary frames use the **peshtaq arch** (an ogee-pointed top), e.g. the station sheet, task board header and boss arena.
- Buttons are **glazed tiles**: 16px radius, 1.5px light rim on top (`rgba(255,255,255,.55)` inset), and a 6px solid darker "clay base" underneath (no blurred purple shadow). Pressed state: translate 4px, base 2px.
- Achievements, stars and badge frames use the **8-point girih star**.
- Ribbons and progress bars use the **atlas/ikat** zig-zag pattern.
- Radii: cards 22px, buttons 16px, chips 999px. Minimum target 64px tablet, 56px phone.

**Lighting / material**
- One sun, upper-left, warm `#FFE2B0`, intensity 2.2. Hemisphere fill sky `#BFE7EE` / ground `#E8B987`.
- 3D uses `MeshLambertMaterial` or Toon with a 3-step gradient map plus vertex-colour baked AO. Drop the PCFSoft shadow map in favour of **blob shadow decals** (performance budget).
- Warm haze fog `#F6DDB0`.
- UI shadows obey the same sun: offset down-right, colour `rgba(122,59,30,.28)`. Never purple, never black.
- Panels are **ivory glazed tile** with a 6px turquoise border and corner girih ornaments (inline SVG). Glassmorphism is gone.

**How UI and world unify:** every screen sits *in* the world. The map stays alive (dimmed and blurred 6px) behind sheets. Play screens use the current station's landscape as a 3-layer parallax backdrop (CSS/SVG silhouettes: sky, landmark, dunes). Each station gets an accent colour that tints the backdrop and the progress ribbon (Buxoro terracotta, Xiva clay-gold, Chimyon pine-teal, Farg‘ona silk-magenta `#C2366B`, and so on).

**Uzbek identity:** shown through *landmarks, crafts and patterns*, not flags.
- Landmarks: Toshkent TV tower and the Hast Imom dome; Buxoro Kalon minaret; Samarqand Registan triple portal; Xiva Kalta Minor and Ichan Qal‘a walls; Termiz stupa; Chimyon/Zomin peaks with yurts; Farg‘ona atlas fabric and Rishtan plates; Namangan flower gardens.
- Coins are *tanga* with an 8-star stamp.
- Bo‘tajon's do‘ppi uses the real Chust black-and-white *qalampir* (pepper) motif.
- Music icons are a doira and a dutar, not emoji notes.

### B. "Lojuvard Kecha" (Lapis Night): glowing geometric dream

**Mood:** dusk-to-night Silk Road. Deep lapis skies, lantern light, girih patterns that glow like neon in tile, mysterious and premium.
**Palette:** night lapis `#101A4A`, indigo `#24307A`, glow turquoise `#3FE0E0`, lantern amber `#FFB547`, rose dome `#FF6F91`, moon ivory `#FFF4DC`, ink `#0B0F2A`.
**Type/shape/light:** Unbounded plus Nunito, white on dark; clean isometric geometry, dark tiles with emissive edges; lantern halos, no sun.
**Risk:** dark UI tires 8-year-olds over long reading sessions, the mood is tense, and glow is expensive on mid-range Android. It's **best reserved for boss fights and the final Al-Xorazmiy test**, which is what I propose.

### Recommendation: **A "Oltin Yo‘l", with B used as the "boss / night mode" sub-palette.**
Reasons:
1. Unmistakably Uzbek at thumbnail size (turquoise dome, sand, saffron).
2. A bright ivory reading surface suits long math sessions (plum on ivory ≈ 15:1 contrast).
3. The ceramic-tile material makes every button feel "made of something", the premium signal v2 lacked.
4. Cheap to render: Lambert/Toon, vertex colours, blob shadows, no post-processing.
5. Day-to-night for bosses adds drama without a second art style.

---

## 3. North Star: three hero screens

### Map ("Yo‘l xaritasi")
A 3/4 tabletop diorama (camera 35°, CSS-mask tilt-shift at edges). One **sand road with a turquoise-railed track** snakes bottom-left to top-right across terracotta terrain, pistachio oases, poplars and a lapis river.
- **Stations:** **round glazed plinths** (turquoise rim, ivory top) carrying chunky landmarks 2× tree size. Locked = unglazed matte clay `#D9C2A0`; unlocking "fires the glaze" up the model.
- **The active station** has a floating 8-point-star banner above it with the name in Unbounded 28px and a gold star counter.
- **Train and mascot:** the white-and-turquoise Afrosiyob puffs at the platform; Bo‘tajon waves, ~18% of screen height.
- **HUD:** avatar in a girih-star medallion (settings inside), ivory currency tiles, a right rail of 4 round tiles (Shop, Album, Games, Parents). Bottom centre: one **saffron CTA tile, 300×76px: "▶ Davom etish · Toshkent, 3-dars"**. The chip row and the 6-tab bar are removed.
- **Quarter switch:** I/II qism becomes a brass dial top-centre that pans to the road's second half.

### Play screen
The backdrop is the current station's parallax silhouette: Registan portals in soft haze, sand dunes in front, dimmed 20% and desaturated 30%.
- **Task board (tablet):** ivory **tile board**, left 62% width, 6px turquoise border, girih corner rosettes, terracotta header with the instruction (Nunito 22px) and a round doira "listen" button.
- **Expression and answer slot:** the expression is centred at 64px plum Rubik. The answer slot is a recessed saffron-outlined socket that glows softly when active.
- **Keypad:** on the right, a **3×4 phone-style keypad of 76×76px glazed tiles** (ivory digits, a pistachio ✓ that spans 2 cells, a terracotta ⌫).
- **Bo‘tajon:** at the board edge, reacting (nods / scratches head); the hint is a chiroq lamp beside him.
- **Progress:** top strip is an ikat ribbon with the little train moving across 10 lantern stops; done lanterns light up saffron.
- **Phone:** stacked: ribbon, board, keypad (64px keys), Bo‘tajon peeking from the board corner.

### Boss fight
The scene shifts to the **Lapis Night** palette: the sky fades from `#101A4A` to a pomegranate horizon `#E23B4E`. The arena is a circular tiled courtyard under a huge peshtaq arch, with lanterns lit.
- **The boss:** a proper character, not a blob. Yalmog‘iz kampir is a hunched silhouette with a long patterned shawl, glowing amber eyes and a broom-staff, stylised and more funny-spooky than scary. She takes up the top 45% of the screen. Her HP is a **cracked ceramic bar** that shatters in chunks with each correct answer.
- **The player side:** Bo‘tajon faces her in the lower-left. The child's 5 hearts are glossy pomegranates.
- **Feedback:** correct → Bo‘tajon throws a saffron 8-point star (4px shake, 120ms); wrong → she cackles, a pomegranate drops.
- **Layout continuity:** the task board is identical to normal play: no new cognitive load, only new stakes.
- **Victory:** sunrise; palette tweens back over 1.2s, the boss crumbles to clay, a postcard flips in.

---
**Non-negotiables for all screens:** one primary CTA per screen; the locked state is "unglazed clay", never grey ghosts; confetti only on Results, for 1.5s max, never over stars; no emoji as primary art (emoji allowed only inside chat bubbles); every colour comes from the table above.
