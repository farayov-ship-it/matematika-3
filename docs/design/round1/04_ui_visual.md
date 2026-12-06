# 04 — UI Visual Design: critique + token system (Round 1)

Role: Senior UI Visual Designer. Inputs: BRIEF.md, every screenshot in `current/`, `css/style.css` (448 lines).

## 1. Diagnosis: why it reads as "generic web", not "premium game"

1. **No material language. Everything is a frosted white rounded rectangle.** `.card`, `.pcard`, `.sitem`, `.agame`, `.pbox`, `.tab`, `.schip`, `.topbar`, `.keypad` all use the same recipe: `--glass` + `backdrop-filter: blur` + a 1.5px white line + a soft purple shadow. That is the 2021 SaaS/iOS-widget look. Game UIs (Clash Royale, Brawl Stars) use *physical* materials: a thick dark outline, a solid fill, a hard bevel. Blur over a WebGL canvas also costs a lot on mid-range Android.
2. **The background is a purple/pink/cyan/mint mesh with no setting.** It is the default "AI gradient" and has nothing Uzbek about it.
3. **Weak hierarchy.** The HUD, cards, keypad and side buttons all have the same value, the same white and the same radius (18–38px, with 12 radius values in use), so nothing leads the eye. On tablet_04 the most important object (the equation) gets the same visual weight as the "Yordam" button.
4. **Color has no roles.** Violet is used for selection, for headings, for numbers (`#3b2bb5`) and for nav. Mint means "go", "done" *and* "correct". Gold means coins, stars, the selected outline *and* buy. Dozens of one-off near-identical lavenders (`#e2ddff`, `#f3f1ff`, `#eef0ff`…); no tokens.
5. **Candy buttons are half-done.** A white button with a lavender 5px drop and a gloss streak (`.btn::after`) reads as a "web button with a shadow". No outline, an over-wide gloss blob, and white as the *default* button; in games the default is colored and white is for neutral actions.
6. **Emoji as the main iconography.** Emoji render differently on Samsung, iOS and Windows, can't be recolored, have mismatched perspective (3D emoji next to flat ones) and look "chat app".
7. **Typography is flat.** Rubik 900 is set as plain dark text with no stroke; the gradient-clip headline ("Dars yakunlandi!") is a web-landing trope. Game headings need stroke plus hard drop.
8. **Locked/disabled states are a grey filter at 55% opacity** (station sheet), which makes them illegible. Text overlaps the lock icons.
9. **Spacing is ad hoc**: 6/7/8/9/10/11/12/13/14 px gaps. There is no 4-pt grid.

## 2. Art direction for the UI layer: "Lapis & Saffron"

The UI should feel like **lacquered, tiled objects from a Silk Road caravanserai**: deep lapis and turquoise glaze (Registan domes), saffron/gold trim, pomegranate red for danger and emphasis, warm *ivory paper* panels for reading, and a **thick dark-indigo ink outline** around every interactive object. The outline is the single biggest change; it turns web widgets into game pieces. Background: deep lapis or the 3D world, never a rainbow mesh. Ornament (girih, islimi) only as low-contrast texture on headers, frames and nav, never behind math.

## 3. Tokens (CSS-ready)

```css
:root{
 /* ink & neutrals */
 --ink-900:#1A1540;  /* outlines, text on light */
 --ink-700:#2E2766;  /* secondary text */
 --ink-500:#6A64A0;  /* captions, disabled text (4.6:1 on ivory) */
 --paper-50:#FFFBF2; --paper-100:#FBF1DC; --paper-200:#F1DFBC; /* reading surfaces */
 --paper-edge:#D9BF8C;                                         /* panel bevel */
 /* brand: Uzbek ceramic */
 --lapis-900:#0E1A4F; --lapis-700:#1B2F8A; --lapis-500:#2D4BD1;  /* world bg, primary panels */
 --turq-600:#0F9AA8; --turq-500:#18C2C9; --turq-300:#7FE6E2;     /* primary action (glaze) */
 --saffron-600:#E08A00; --saffron-500:#FFB31A; --saffron-300:#FFD978; /* rewards, coins, stars */
 --pom-600:#B3173D; --pom-500:#E8335A;                            /* danger, boss, hearts */
 --leaf-600:#2E9A3C; --leaf-500:#4CC94F;                          /* correct ONLY */
 --plum-500:#8A4FD8;                                              /* hint / "shown answer" */
 /* semantic roles */
 --c-primary:var(--turq-500);  --c-primary-dk:var(--turq-600);
 --c-reward:var(--saffron-500); --c-reward-dk:var(--saffron-600);
 --c-correct:var(--leaf-500);  --c-wrong:var(--pom-500);
 --c-select:var(--saffron-500); /* selection ring */
 --c-focus:#FFFFFF;             /* keyboard focus ring on dark */
 --c-number:var(--lapis-700);   /* all math numerals */
 /* geometry: 4-pt grid */
 --s1:4px;--s2:8px;--s3:12px;--s4:16px;--s5:24px;--s6:32px;--s7:48px;
 --r-sm:10px; --r-md:16px; --r-lg:24px; --r-pill:999px;   /* only 4 radii */
 --ol:3px;        /* universal outline, 2px on phone <480 */
 --ol-c:var(--ink-900);
 --bevel:6px;     /* button depth, 4px for small */
 /* elevation (hard, game-like; no big blurry purple glows) */
 --e-contact:0 4px 0 rgba(14,26,79,.35);
 --e-panel:0 8px 0 rgba(14,26,79,.30), 0 16px 32px -12px rgba(14,26,79,.45);
 --hl:inset 0 3px 0 rgba(255,255,255,.55);              /* top glaze highlight */
 --sh-in:inset 0 -4px 0 rgba(0,0,0,.18);                 /* lower lip shading */
 /* gradients */
 --g-turq:linear-gradient(180deg,#5FE3DE 0%,#18C2C9 55%,#0FA3B0 100%);
 --g-saffron:linear-gradient(180deg,#FFE08A 0%,#FFB31A 60%,#F29A00 100%);
 --g-pom:linear-gradient(180deg,#FF7A93 0%,#E8335A 60%,#C4204A 100%);
 --g-leaf:linear-gradient(180deg,#8BE77B 0%,#4CC94F 60%,#36A93D 100%);
 --g-lapis:linear-gradient(180deg,#3A5BE0 0%,#1B2F8A 100%);
 --g-paper:linear-gradient(180deg,#FFFBF2 0%,#FBF1DC 100%);
 --g-night:radial-gradient(120% 80% at 50% 0%,#2D4BD1 0%,#1B2F8A 45%,#0E1A4F 100%);
}
```

Rules. Turquoise means "do the main thing" (Check, Start, Next). Saffron means "you earned / you spend". Leaf green appears **only** as answer feedback. Pomegranate means wrong, boss and hearts. Plum means a hint or a revealed answer. One color, one meaning. All text on paper uses `--ink-900` or `--ink-700`. Text on turquoise or saffron buttons is `--ink-900` (contrast ≥ 7:1), not white. White text appears only on lapis, pomegranate or plum.

## 4. Typography

I checked the npm `@fontsource` packages for Cyrillic woff2 files. **Fredoka, Baloo 2, Lilita One, Luckiest Guy, Bowlby One and Lexend have NO Cyrillic**, so they are rejected. Those with Cyrillic: Rubik (300–900), Nunito (200–900), M PLUS Rounded 1c (100–900), Unbounded (200–900), Onest, Exo 2, Montserrat, Jost, Comfortaa, Russo One, Seymour One, Days One, Dela Gothic One, Balsamiq Sans, Andika.

Recommendation (2 families, ~6 woff2 files):
- **Display + numerals: Rubik 800/900** (already self-hosted). Use `font-variant-numeric: tabular-nums lining-nums` on all math so the column-arithmetic digits align.
- **Body/UI text: Nunito 700/800**. Drop the 600 and 900 weights.
- **Optional wordmark only: Unbounded 900** (latin+cyrillic, ~25 KB), for the logo "Matematika sayohati" and the station title cards. Never for task text.

Scale (tablet / phone):

| token | size | font | use |
|---|---|---|---|
| `--t-hero` | 56 / 36 | Unbounded 900 or Rubik 900, stroked | logo, "Barakalla!" banner |
| `--t-h1` | 32 / 26 | Rubik 900 | screen/station titles |
| `--t-h2` | 24 / 20 | Rubik 800 | panel titles |
| `--t-math-xl` | 56 / 40 | Rubik 800 tnum | main expression |
| `--t-math` | 36 / 28 | Rubik 800 tnum | column/ldiv digits, fields |
| `--t-task` | 22 / 19 | Nunito 800 | task instruction (≥18 rule) |
| `--t-body` | 18 / 17 | Nunito 700 | bubbles, cards |
| `--t-label` | 15 / 13 | Nunito 800, +0.02em | chips, nav labels, captions |

The game title treatment (white or saffron fill, ink stroke, hard drop):
```css
.title-game{font:900 var(--t-h1)/1.05 Rubik;color:#fff;
 -webkit-text-stroke:6px var(--ink-900);paint-order:stroke fill;
 text-shadow:0 4px 0 var(--ink-900);letter-spacing:.01em}
```
Math numerals are solid `--c-number` and get no stroke; readability wins.

## 5. Component anatomy

**Button (primary/reward/danger/neutral).** Min height 56px (64 for primary CTAs, 72 for the keypad).
```css
.btn{min-height:56px;padding:0 var(--s5);border-radius:var(--r-md);
 border:var(--ol) solid var(--ol-c);background:var(--g-turq);color:var(--ink-900);
 font:800 20px/1 Rubik;box-shadow:var(--hl),var(--sh-in),0 var(--bevel) 0 var(--ol-c);
 transform:translateY(0);transition:transform 80ms,box-shadow 80ms}
.btn:active{transform:translateY(var(--bevel));box-shadow:var(--hl),var(--sh-in),0 0 0 var(--ol-c)}
.btn:focus-visible{outline:4px solid var(--c-focus);outline-offset:3px}
.btn[disabled]{background:#C9C4DA;color:var(--ink-500);box-shadow:0 var(--bevel) 0 #8E88AA;border-color:#8E88AA}
.btn.reward{background:var(--g-saffron)} .btn.danger{background:var(--g-pom);color:#fff}
.btn.neutral{background:var(--g-paper)}
```
The bevel is the **outline color**, not a tinted lavender. That one choice is what makes Clash/Brawl buttons feel solid. States are default, pressed (translate plus bevel collapse), disabled (desaturated plus a lock glyph, never under 100% opacity on text), and selected (a 4px saffron ring outside the outline plus a checkmark badge in the corner).

**Panel (the "tile frame").** The paper body has a 3px ink outline, `--r-lg`, `--e-panel`, and an optional **header plate**: a lapis band with a girih SVG pattern at 8% opacity and a stroked title, overlapping the top edge by 50% (ribbon style). The close button is a 48px round pomegranate button with a white ✕ SVG that sits on the corner, half outside. Replace every `backdrop-filter` with opaque paper. Keep blur for at most one element: the modal scrim.

**Task card.** A paper panel with an inner "slate" area for the math (`--paper-50`, 2px `--paper-edge` inset border). This is the only place with this much empty space. The "Darslikdan" chip becomes a lapis bookmark tab on the card edge.

**Answer field.** 72px tall, `--r-md`, white, 3px `--ink-700` dashed when empty. When active it gets a solid ink outline plus a 4px saffron outer ring and a caret in `--c-number`. Correct: leaf fill tint `#E6F8DF` and leaf outline plus a ✓ badge. Wrong: pomegranate outline plus a shake. Never fill red (reads as punishment).

**Keypad.** A lapis tray (`--g-lapis`, ink outline, `--r-lg`) docked to the bottom on phone and to the right column on tablet landscape. On tablet, use a 3×4 phone layout (7-8-9 / 4-5-6 / 1-2-3 / ⌫-0-✓) instead of the current 6×2 strip, which wastes the screen's height and is not the layout kids know. Keys are paper buttons (`.btn.neutral`), 72×72 min, Rubik 800 34px in `--c-number`. ⌫ is a neutral key with an SVG icon in pomegranate. ✓ is a turquoise key that is twice as wide or spans two rows. The gap is 10px.

**HUD chips (coins, stars, hearts, XP).** Use a pill with an ink outline on a dark translucent lapis fill (`rgba(14,26,79,.75)`), white Rubik 800 numerals, and the **icon overlapping the left edge**, sized at 120% of the chip height. Hearts are SVG hearts: pomegranate when full and an ink-outlined empty shape when lost. Never show emoji hearts.

**Top bar.** It stops being a floating white glass pill. Instead: avatar medallion at the left (circle, saffron XP ring, ink outline, rank shield below it), currency chips at the right, and nothing in the middle on the map. On play screens use back ✕, a progress rail and coins only. Progress rail: lapis track, saffron fill, **medallion** stops instead of 6px dots.

**Bottom nav.** A solid lapis bar with a girih strip on its top edge (the ornament's one big moment). It has 5 tabs; the Parents tab moves to settings behind a hold-gate, which also shortens the labels. The active tab rises 8px as a turquoise tile with an outline; inactive tabs show cream icons with labels.

**Lesson tiles.** Square paper tiles with a big station-colored numeral medallion (8-point Uzbek star shape *instead of* a rotated rounded square) and three star slots below it. Locked tiles are solid `#C9C4DA` with a large lock medallion centered and *no* title text behind it, so nothing overlaps. Current lesson: saffron ring plus bounce. The boss tile gets a pomegranate frame with spikes and a portrait.

**Results / reward modal.** A lapis sunburst (a conic gradient that rotates very slowly), a ribbon banner with the stroked title, three huge stars that each have an outline, and count-up reward chips.

## 6. Icons

Replace emoji in the **chrome** (nav, HUD, buttons, locks, close/back, hint/listen, hearts, coins, stars, chest) with one inline **SVG sprite** (`<symbol>` in index.html, ~25 icons). All icons share one style: 3px ink stroke, flat fill from the palette, one highlight shape, and the same 24-unit grid. Emoji may stay **inside content** (counting pictures, shop avatars, task illustrations), always placed on a paper "sticker" disc with an outline so their style differences are contained.

## 7. Spacing and layout

Use a 4-pt grid only (`--s1`–`--s7`). Inside a panel, padding is `--s5` on tablet and `--s4` on phone. Grid gaps are `--s4`. Tablet play layout (1180×820): task card at left (flex 1), keypad tray at right (360px), mascot inset at the top-left of the card at 96px (not a 220px side column). Phone: card on top, keypad docked at the bottom, mascot as a 64px avatar in the card header.

## 8. Performance notes

- Remove all `backdrop-filter` except the modal scrim (about 15 instances).
- Replace large blurred shadows with hard offset shadows, which are cheaper to paint.
- The girih pattern is one small inline SVG data-URI reused everywhere.
- Fonts: 6 woff2 files total, preload Rubik 800 latin.
