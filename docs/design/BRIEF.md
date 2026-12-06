# Design brief — "Matematika sayohati" (3rd-grade math quest game, Uzbekistan)

## Product
A browser game (tablet-first, also phone & PC) for 8–9-year-old children in Uzbekistan, built strictly on the national
3rd-grade math textbook (2 quarters, 72 lessons). Bilingual: Uzbek (Latin script) and Russian.
Kids travel with a mascot — the Bactrian camel calf **Bo‘tajon** wearing a do‘ppi — on the "Afrosiyob" train across
10 stations (Toshkent, Buxoro, Farg‘ona, Samarqand, Chimyon, Zarafshon, Zomin, Termiz, Namangan, Xiva) + final "Al-Xorazmiy" test.
Each station = textbook chapter; each lesson = level with textbook exercises + generated practice.
Task types: number answer via on-screen keypad, equations with □, compare (< = >), multiple choice, column arithmetic
(+ − × digit-by-digit with carries), long division ("burchak usulida", step by step), division with remainder,
time/clock, money (banknotes), ordering, "secret word" cipher (solve expressions → letters reveal a word + fact card).
Meta: coins, stars, XP ranks, badges, postcards album, shop (avatars/hats/trains/themes), daily chest, boss fights
(10 bosses, 4 are textbook control tests) with hearts, 5 arcade mini-games, parent/teacher panel.
Audio: procedural Uzbek-style music (doira/dutar/ney), SFX, voice reading (TTS / neural voice pack).

## The client's verdict (verbatim, translated)
v1 (flat 2D): "design is old-fashioned, not modern, 2D; must be a modern, very powerful game — better than tablet
educational games for kids". v2 (current: three.js 3D floating-island map, 3D camel, 3D blob monsters, glassmorphism +
candy buttons on a purple/pink/cyan gradient): **"No, I still don't like the design."**
=> We need a decisive, cohesive, premium art direction — the look of a top-grossing modern mobile game for kids
(think quality bar of Duolingo, Toca Boca, Monument Valley, Brawl Stars UI, Clash Royale UI, Genshin-style polish,
Prodigy Math), but with authentic Uzbek identity, and fully usable for learning math on a tablet.

## Current state (look at these!)
- Screenshots of EVERY screen, tablet (1180×820) and phone (412×900): /home/claude/design/current/*.png
  (01 profiles, 02 3D map, 03 station sheet, 04/05 play screens for each task type, 06 boss, 07 results, 08+ shop/album/badges/arcade/parents)
  Note: headless renderer has no emoji font for some glyphs and software WebGL; judge design, not those artifacts.
- Code (vanilla JS, no build step, offline PWA, GitHub Pages): /home/claude/game/
  - css/style.css (all styling), js/app.js (screens, play flow, rewards), js/widgets.js (task widgets),
    js/visuals.js (SVG visuals), js/world3d.js (three.js island map), js/stage3d.js (3D camel + monsters),
    js/music.js, js/voice.js, js/arcade.js, index.html. Fonts self-hosted: Rubik + Nunito (Latin+Cyrillic).
  - vendor/three.min.js (three r170 global, plus OrbitControls, RoundedBoxGeometry, mergeGeometries)

## Hard constraints
- No build tools; plain HTML/CSS/JS + three.js; must run offline; must stay fast on a mid-range Android tablet (WebGL budget!).
- No copyrighted characters/brands; no images downloaded from the web; all art must be made in code (CSS/SVG/three.js/canvas)
  or emoji. Self-hosted fonts only (npm @fontsource packages are available to install).
- Must keep all game logic/content; this is a visual/UX/feel redesign.
- Children 8–9: big touch targets (≥56px), readable text (≥18px for task text), low cognitive load, no dark patterns.
