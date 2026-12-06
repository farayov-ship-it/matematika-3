# 08 — Uzbek Cultural Designer: Round 2

## 1. Agreements
- **Purple, glass and emoji-as-hero-art go.** Panels become opaque ivory or ganch with turquoise or lapis glaze, and saffron means reward (01, 04, 10). This is the neo-Uzbek base I proposed.
- **01's daytime ceramic diorama, with the "Lapis Night" palette for bosses:** I fully support it.
- **04's ornament rule** (low contrast, never behind math) matches mine.
- **Chust do‘ppi with *qalampir* motifs on a CanvasTexture (01, 06):** our cheapest identity win.
- **05's landmark priorities:** Registan, Kalon, Kalta Minor, a ribbed `LatheGeometry` dome, one shared girih atlas.
- **09's textbook details:** the *burchak* layout, *bo‘l → ko‘paytir → ayir → tushir*, *katak daftar*. The slate gets a ganch texture; ornament only on the frame.
- **Locked = "unglazed clay"** (01, 05). It is a real craft metaphor: an unfired pot.

## 2. Disagreements and cultural corrections

| File | Point | Correction |
|---|---|---|
| 02 | Language chosen by **flag** buttons | No flags. A Russian flag is politically loaded, and many Uzbek children study in Russian. Use text tiles: **"Oʻzbekcha" / "Русский"**. |
| 05 | Aral-sea lake with a **waterfall** as the wow shot | The Aral is a national ecological tragedy. Use **Charvak reservoir** (turquoise, next to Chimyon). |
| 05 | "Cotton + wheat" at Zarafshon | Recalls forced child labour. A cotton-boll emblem is fine, but **never show anyone picking cotton**. Zarafshon = river and gold. |
| 05, 01 | Afrosiyob as "white body, turquoise stripe" | Too close to the real railway livery, and real brands are banned. Use a fictional nose and an **ikat-band livery**. |
| 01 | Toshkent = "Hast Imom" dome | Hazrati Imom is an active religious complex. Use the **Chorsu dome**, Kukeldosh madrasa or Amir Temur square. |
| 01 | Yurts at Chimyon/Zomin | Kazakh/Kyrgyz coding. Use a **choyxona *so‘ri*** under a chinar tree. |
| 01 | Doira as the "listen" button | A doira is a drum, so it means music. Use it for the music toggle only; TTS gets a speaker icon. |
| 06 | "**Bozor jini**" with turban and gem | A jinn is a Qur'anic being, and the turban plus lamp is the Aladdin cliché. Rename it **"Bozor ayyori"** (trickster); keep the oftoba pitcher and give it a telpak. |
| 06 | "**Yovvoyi to‘ng‘iz**" (wild boar) | A pig as a hero character is unwelcome in many Muslim homes. Swap in the **echkemar** (Kyzylkum desert monitor). |
| 06 | Yalmog‘iz offers **non** on defeat | Keep it (non means peace), but non **never falls or touches the ground**. She offers it with two hands. |
| 06 | Ikat scarf colours `#E63946/#FFD166/#1D3557/#2A9D8F` | Stock web palette. Re-map to atlas colours: `#D6246E/#F2A918/#1F3F8F/#3E9E52`. |
| 06 | "Sirli munajjim" final boss | OK only if he can never be read as al-Xorazmiy: no name link, and he ends as a kind sage. |
| 04 | `#2D4BD1` lapis, `#8A4FD8` plum hint | That is royal blue and violet sneaking back in. Real lapis is `#1F3F8F`–`#2A4FA8`. Hints should be light turquoise or ochre. |
| 03 | oʻ/gʻ must use U+02BB | I tested the shipped fonts: **Rubik latin has no U+02BB** (Nunito does). Every heading would fall back. See C1. |

## 3. Conflicts, with my votes
- **C1 Apostrophe.** U+2018 **‘** for oʻ/gʻ and U+2019 **’** for the *tutuq* (glottal stop), never ASCII `'`. These glyphs render in both of our current fonts. Any new display font (e.g. Unbounded) must pass a glyph test on "Oʻzbekiston, gʻalaba, ma’lumot" first.
- **C2 Panel surface** (01 `#FFF7E8` / 04 `#FFFBF2` / me `#F7F0E3`). One token, `--ganch #FAF3E6`.
- **C3 Outlines** (04 indigo / 05 brown). UI gets lapis-ink `#16224F` (glaze is outlined in cobalt); 3D gets warm brown (wood and clay).
- **C4 Stars.** **8-point khatam** for ratings, coins and badges. It is ours and still reads as "star".
- **C5 Boss HP bar.** 01's cracked ceramic bar (Rishton crackle).
- **C6 Station colours.** Adopt my 10 + 1 table as the single source of truth for both CSS and vertex colours.
- **C7 Feedback colours.** Correct = green `#3E9E52` + ✓. Try again = ochre-amber `#C9842B` + ↻. Pomegranate is only for boss damage.

## 4. My 5 non-negotiables
1. **No religious content as decoration:** no calligraphy, Qur'anic text, mihrab, active mosques or jinn. Only secular architecture and folk characters (dev, yalmog‘iz, ajdaho).
2. **No ornament behind numbers or task text.** Ornament goes on frames, headers, medallions and loading screens only, with background texture at ≤6% opacity.
3. **Only craft colours** (lapis, firuza, ganch, saffron, pomegranate, ochre, atlas). **No violet or purple** in brand, UI or hint colours. A villain accent is the only exception.
4. **Correct orthography:** ‘ and ’ (never `'`), language labels as text with no flags, and correct place names (Hazrati Imom, Kalta Minor, Ichan Qal‘a). A native speaker reviews all strings and motifs.
5. **Respect for symbols:** non never dropped, no pigs, no cotton picking, no Aral "lake", no turban or plov-and-chapan clichés, no real liveries.
