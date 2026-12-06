# 06 — Characters: Round 2 (debate)

## 1. Agreements
- **Bosses become real characters, not gumballs** (01, 02, 03). Yalmog‘iz as a stylised, hunched witch is the reference.
- **Toon shading plus outline** (05, 10). Characters share the landmarks' 4-step gradient `[90,170,230,255]` and normal-offset hull, so the camel, train and world look like one game.
- **One renderer** (10). Characters are built once, materials cached, and the PointLight orbs and `burst()` allocations are replaced by pooled sprites.
- **Kind failure** (03, 07, 09). A heart is lost only on the 2nd try, and 0 hearts means "Bo‘tajon helps", so the mascot needs a **helping pose** (P0).
- **Chust qalampir do‘ppi** (01, 08 M6), base `#1D1A26`. The camel rides the train with his head out of the window (05), which needs a head-only LOD.

## 2. Disagreements
- **01: Yalmog‘iz with a "broom-staff".** A broom is the European witch. The Uzbek markers are copper/iron nails, one long tooth and wild hair. Give her a crooked lantern staff, no broom.
- **01 "boss crumbles to clay" / 07 "poofs into stars".** Destroying a character the child just faced reads as killing. Instead, the boss's **threat object** shatters into coins (the club, the nails, the stinger), and the boss shrinks, smiles and waves. That matches folk tales, where devs are tricked or tamed. The reformed mini becomes a trophy collectible.
- **07: 200 ms wind-up.** Too fast for 8-year-olds. Use a **0.4 s glow tell**, then the lunge. The attack should be readable, not a jump-scare.
- **03/04: mascot as a 96 px inset that only animates when talking.** I agree it must not outshine the math. But live 3D at 96 px wastes GPU, and a static camel is dead. Use **baked expression sprites** (128 px, 7 moods) swapped on every verdict, and keep live 3D for the map, boss, results and onboarding.
- **03: "cute reads babyish".** The fix is chunkier bosses, not a less cute mascot. Bo‘tajon gets attitude (confident brows, a rear-up cheer). Bosses get Brawl-style mass: big hands, thick outlines, grounded weight.
- **My own Round 1, corrected using 08's anti-stereotype rules:**
  - **Uch boshli ajdar loses the bat wings,** which are a European idea. The Central Asian azhdaho is serpentine: three necks off a coiled body, with fin crests.
  - **Bozor jini does not come out of a lamp or pitcher** (the Aladdin trope, too close to a famous film genie). He forms from bazaar spice smoke above a copper qumg‘on, in violet and saffron, not blue.
- **01: Lapis Night arena vs. my palettes.** This one is against myself. Ko‘k dev `#3D6FE0`, Chayon `#2B2D42` and Quyun `#4A4E69` vanish on `#101A4A`.
  - Every boss gets a saffron rim light and a lit ground disc.
  - Ko‘k dev moves to `#4FA8FF`.
  - Dark bosses get sand-coloured edges and emissive tells.
- **01: sand ground `#EFD9AE` vs. camel fur `#E9B872`.** The contrast is too low on the map. Fur moves to `#DFA25A` with a `#3A2414` outline.

## 3. Conflicts and my vote
| Conflict | Vote |
|---|---|
| Boss scene height: 01 45% / 02 40% | **40% tablet, 32% phone.** Math keeps priority. |
| Outline colour: 04 ink / 05 brown | **Brown `#3A2414` on 3D, ink on UI** |
| Boss defeat: crumble / poof / reformed | **Reformed, and the threat object shatters into coins** |
| Hearts: pomegranates / shields / SVG hearts | **Pomegranate hearts** (Uzbek, and they still read as hearts) |
| Sirli munajjim as a human figure (05: no human figure) | **Yes, a fictional robed astronomer**, explicitly not al-Xorazmiy: no religious dress, no likeness. The scholar appears only as a monument or astrolabe. |
| No-WebGL fallback mascot | **SVG Bo‘tajon** in the same proportions, 3 moods |

## 4. My 5 non-negotiables
1. **Bo‘tajon is face-forward.** ¾ view, both eyes always visible, head about 45% of his height, readable at 96 px, never looking away from the task.
2. **One mascot everywhere.** Model, sprites and SVG share one design. No 🐫 emoji anywhere.
3. **A unique silhouette for every boss,** passing a black-fill test at 120 px. Only the eyes, lids and brows are shared.
4. **Friendly-scary.** Big eyes, rounded teeth, no gore. Telegraphed attacks, a reformed defeat, and no tears or shaming.
5. **Budget.** One `charKit`, toon material plus outline, ≤ 12 draw calls for the camel and ≤ 25 per boss, zero allocations per frame.

## 5. Plan (~1 day)
**P0 (~5 h)**
- `charKit`: gradient, outline, eyes, lids, brows, merge helper, material cache.
- New Bo‘tajon with a CanvasTexture do‘ppi and 7 moods (idle, talk, think, happy, cheer, sad, help). Keep the `setMood`/`talk` API.
- Bake sprites and replace 🐫 in the bubbles.
- Boss framework: state machine `idle/windup/attack/hurt/defeat`, the 0.4 s tell, flash, reformed defeat. Keep the emoji keys in `MONSTERS`.
- First bosses: **Ko‘k dev, Sonxo‘r ajdaho, Yalmog‘iz.**

**P1 (~3 h)**
- The other 8 bosses, about 20 min each, with simple signature attacks.
- Rim light and contrast check against the arena.
- Baked portraits for 02's versus splash.

**P2 (stretch)**
- Train-window head LOD.
- "Sayyoh" kid-avatar kit and animal companions replacing the emoji avatars.
- Trophy minis.
- SVG Bo‘tajon.
- Tuft secondary motion and the bell jingle.
