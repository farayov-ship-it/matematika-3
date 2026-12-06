# 04 — UI Visual: Round 2 (debate)

## 1. Agreements
- **No glass, no purple gradients** (all ten). Opaque surfaces with a bold outline; blur only on the modal scrim (10).
- **Day palette "Oltin Yo‘l"** (01, 08); **Lapis Night** only for bosses and the final (01-B). (I withdraw all-lapis.)
- **3×4 keypad** (`1 2 3 / 4 5 6 / 7 8 9 / ⌫ 0 ✔`): right dock on tablet, bottom dock on phone, never moves; ✔ disabled until input (02, 03, 09, 10).
- **No emoji in the chrome**: SVG icon sprite plus baked 3D sprites (06).
- **No bottom nav on the map**: one saffron PLAY CTA, Parents behind a gate (01, 02, 03). (I withdraw my nav.)
- No ornament behind math (08). First miss is orange, never red (03, 09). No "xato" count shown (03).

## 2. Disagreements
- **01: "6px turquoise border on panels" and buttons with a light rim only.** It competes with the turquoise CTA, and outline-less buttons go muddy over sand.
  - Counter-proposal: **3px ink outline** on everything tappable (matches 05/06 3D hulls); panels get **2px ink + 6px inner station-tinted band** (08 hoshiya). I accept 01's bevel: darker shade of the fill.
- **01: Unbounded for all display text.** Too wide: "Контрольная работа" won't fit a 320px banner at 28px.
  - Counter-proposal: Unbounded only for wordmark, station names, result banners (≤18 chars); other titles Nunito 800.
- **08: lapis as the primary *action* colour.** Lapis is our heading/number colour; lapis buttons read as text blocks.
  - Counter-proposal: **firuza is the action colour** with ink text (white = 2.96:1, fails).
- **10: right = teal, wrong = orange.** Teal collides with the CTA.
  - Counter-proposal: right is **pistachio `#4CB963` + ✓**, try again is **orange `#F08A3C` + ↻**; icon + motion mandatory.
- **03: hint in sky `#38BDF8`.** A fifth bright hue is noise.
  - Counter-proposal: hints and revealed answers use one accent, **plum `#5B3FB8`** (6.98:1 on paper), small doses (also 07's revealed answer).
- **02: keypad "right of centre under the task".** It steals card height from column/long-division.
  - Counter-proposal: fixed right column (03, 09, 10).

## 3. Conflicts to resolve (my vote)
| Conflict | Options | Vote |
|---|---|---|
| Ink/outline colour | 04 indigo, 01 plum, 08 chust, 06 brown | **Plum `#2B1D3A`**. 3D keeps its brown hull (similar value). |
| Surface | 01 ivory, 08 ganch | Both: **paper `#FFF8EC`** for the task card, **ganch `#F4EADB`** for panels and page backgrounds. |
| Turquoise | `#17A2B8`, `#1FA5B4`, `#18C2C9` | **`#1FA5B4`** for fills, **`#0E6F86`** for the deep shade and white text. |
| Saffron | `#F7B32B`, `#F2A918`, `#FFB31A` | **`#F2A918`** for fills, **`#C97F0A`** for the base. |
| Pomegranate | `#E23B4E`, `#C8283A` | **`#C8283A`** (white text 5.5:1). |
| Fonts | cap ≤6 files / 110 KB (10) | **Unbounded 800** L+C (35 KB), **Nunito 700/800** L+C (50 KB), **Rubik 800 Latin** digits only (19 KB): **7 files / 104 KB**: under the KB cap, one file over the count; 10 please accept. |
| Task text size | 22 / 26 / 24 | **24px tablet / 22px phone**, Nunito 800; word problems Nunito 700 22/20. |
| Keypad keys | 72 / 76 / 88×72 / ≥64 | **88×72 tablet, 64×60 minimum phone**, 10px gap. Standard grid, no double-width ✔. |
| Math colour | violet / plum / lapis | **Lapis `#1F3F8F`** (9.2:1 on paper). |

## 4. My 5 non-negotiables
1. **One colour, one meaning.** Turquoise means act, saffron means reward, pistachio means correct, orange means try again, pomegranate means boss and hearts, plum means hint.
2. **3px ink outline and a solid-colour bevel on every tappable thing.**
3. **All text meets 4.5:1 and math meets 7:1.** White only on lapis, deep teal, pomegranate.
4. **Only 4 radii (10/16/24/pill) and a 4-pt spacing grid.**
5. **A single SVG icon sprite** with one stroke weight and one grid. Emoji only inside content stickers.

## 5. Final tokens (contrast computed with WCAG 2.1 math)
| Token | Hex | Role | Contrast check |
|---|---|---|---|
| `--ink` | `#2B1D3A` | text, outlines | 14.9 on paper, 13.2 on ganch |
| `--ink-2` | `#5E4E70` | secondary text | 7.1 paper, 6.3 ganch |
| `--paper` / `--ganch` | `#FFF8EC` / `#F4EADB` | task card / panels, page bg | — |
| `--disabled` | `#D8CFC0` | locked fills | ink-2 on it 4.86 |
| `--lapis` / `--lapis-dk` | `#1F3F8F` / `#132A63` | headings, numerals, header plates | 9.2 on paper; white on it 9.7 / 13.6 |
| `--firuza` / `--firuza-dk` | `#1FA5B4` / `#0E6F86` | primary CTA fill / bevel and white text | ink on firuza 5.3; white on dk 5.8 |
| `--zafaron` / `--zafaron-dk` | `#F2A918` / `#C97F0A` | reward, coins, stars, PLAY | ink on it 7.8 |
| `--ok` / `--ok-dk` | `#4CB963` / `#2E8A45` | correct (+ ✓) | ink on ok 6.3 |
| `--retry` / `--retry-dk` | `#F08A3C` / `#B85A12` | first miss (+ ↻) | ink on it 6.3 |
| `--anor` / `--anor-dk` | `#C8283A` / `#8E1A2A` | boss, hearts, damage | white on it 5.5 |
| `--plum` | `#5B3FB8` | hint, revealed answer | 7.0 on paper |
| `--night` | `#14204A` | boss / final background | white 15.7, saffron-light `#FFD36B` 11.1 |
| `--sh-day` / `--sh-night` | `rgba(122,59,30,.28)` / `rgba(5,8,30,.5)` | hard offset shadows | — |
| geometry | `--ol` 3px (2px phone); `--bevel` 6px in `--*-dk`; radii 10/16/24/999 | — | — |

Station accents (08 §5) tint only header bands, pins and vignettes.
