# 06 — Characters: Bo‘tajon, bosses, player avatars
*Character Designer, Round 1*

## 1. Critique of what we have now

**Bo‘tajon (stage3d.js `makeCamel`)**
- **Built like a realistic adult camel, not a mascot.** The head (r 0.55) is about 18% of the silhouette, the neck is long and the legs are thin capsules. At 110–220 px the face is only 15–25 px wide, so expressions can't be read.
- **Face mostly hidden.** The eyes sit on the sides of the head and the model is turned −0.5 rad, so you see one eye in profile. In play he looks *away* from the task card.
- **No emotion.** He has no brows or lids, and the mouth is a tiny torus. Happy and sad are whole-body moves (bounce, neck droop); the face never changes.
- **Flat material.** Plastic-looking tan MeshStandard that blends into the sand-colored map terrain.
- **The do‘ppi doesn't read.** A black box with white cones looks like a graduation cap; the real Chust motif is missing.
- **Two mascots.** The emoji 🐫 next to the speech bubble is a different character from the 3D camel.

**Bosses (`makeMonster`)**
- All 11 come from one template (sphere, belly, angry eyes, capsule mouth, three teeth, optional horn/spike/crown); only the color changes. "Yalmog‘iz kampir" (an old witch) appears as a red horned ball, contradicting her own name tag.
- Same silhouette, same height as the camel, same anger in every fight, and no wind-up before attacks, so kids can't see a hit coming.

## 2. Bo‘tajon redesign: "chibi caravan calf"

**Goal:** reads as a camel as a black silhouette at 64 px (humps, big head, leaf ears, muzzle). Both eyes are always visible, and the face carries every emotion.

**Proportions** (1 unit = head height; total height ≈ 2.6 u)
| Part | Primitive | Size / position |
|---|---|---|
| Head | Sphere r 0.5, scale (1.08, 0.95, 1.0) | Centered at y 2.0, sits directly over the chest; neck basically hidden (a 0.25 capsule) |
| Muzzle | Sphere r 0.32, scale (1.25, 0.8, 0.95) | Front-low on the head; split upper lip from 2 small spheres r 0.1 |
| Body | Sphere r 0.62, scale (1.15, 0.85, 0.9) | y 1.05; body height ≈ head height (1:1) |
| Humps | 2× sphere r 0.3, scale (1, 1.2, 0.9) | Soft fluffy humps; tufts are 3 small spheres each, darker |
| Legs | Capsule r 0.13, length 0.35 | Stubby, with knee "socks" in the muzzle color; hooves are flattened spheres |
| Eyes | Sphere r 0.13, scale (0.85, 1.1, 0.5) | **Front face**, 0.36 apart, each ≈ 26% of head width; iris r 0.09, pupil r 0.05, 2 emissive highlights |
| Lashes | 3 cones per eye (r 0.015, h 0.08) | Signature camel lashes; read at small sizes |
| Lids | Hemispheres in fur color, rotate on X | Used for blinks, sleepy, sad, and happy squint |
| Brows | Capsule r 0.025, length 0.12 | Rotate and lift; the main source of expression |
| Ears | Sphere scaled (0.3, 0.6, 0.15) | Leaf shape angled sideways ±40°; pink inner disc |
| Tail | Capsule plus a tuft sphere | Wags in every mood |

**Palette**
- Fur `#E9B872`, shade `#C98B4A`
- Muzzle/belly/socks `#F7E0B5`
- Tufts `#B7773D`, hooves `#6B4426`
- Iris `#3B2416`, pupil `#120A06`
- Cheeks `#FF9C8A` (transparent, 0.55)
- Inner ear `#F4A3A0`, outline `#4A2A14`

**Do‘ppi (Chust style)**
- `CylinderGeometry(0.34, 0.36, 0.2, 4)` rotated 45°, with a low square dome; one size too big and tilted 12°.
- One 256 px CanvasTexture: black `#15151F`, a white `#F5F1E6` qalampir motif on each side, and a thin white rim band. Crisper and cheaper than modeled cones.

**Accessories**
- Bo‘yinbog‘ (neck scarf) with an atlas-ikat zig-zag texture (`#E63946 / #FFD166 / #1D3557 / #2A9D8F`).
- A small brass bell (`#E0A526`, metalness 0.6) that jingles on "cheer".

**Rendering**
- MeshToonMaterial with a 3-step gradient map (cheaper than Standard on tablets).
- Inverted-hull outline (backface ×1.035, `#4A2A14`) on head and body, plus a warm rim light.
- Merge static parts with `mergeGeometries`, about 12 draw calls in total.

**Expression set** (brows / lids / mouth / body)
| State | Face | Body |
|---|---|---|
| idle | Neutral brows, blink every 2.5–4 s (random), soft smile arc | Breathing 2%, ear flick, tail sway, occasional look toward the task card |
| talking | Brows bob; mouth swaps between open-oval / O / smile at ~8 Hz, synced to the TTS boundary events | Head tilts ±6°, one front hoof gestures |
| thinking | One brow up, eyes look up-left (pupils offset), mouth a flat small capsule | Hoof on chin, head tilt 10°, a "…" bubble of 3 spheres |
| happy | Lids squint upward (^ ^), open smile with tongue `#FF8A8A` | Little hop, ears up, tail wag fast |
| cheer | Big open mouth, star-sparkle highlights in the eyes | Rears up on hind legs, front hooves up, bell rings, do‘ppi pops up 0.2 and lands |
| sad (wrong answer) | Brows angled inward and up, lids half down, small "o" mouth | Ears droop, sits down. **Never cries.** After 1.2 s he gives an encouraging nod, so a mistake isn't shameful |

**Framing**
- Always ¾ view, turned 25° toward the task card; camera at eye height, FOV 26.
- Play panel (about 160 px): head, humps and chest crop. Boss/map (110 px): full body ×1.2 with a blob shadow disc instead of shadow maps.
- **Replace the 🐫 emoji:** render the 6 expressions once offscreen and cache them as ~128 px sprites for bubbles, results, badges and parent screens. One mascot, no extra WebGL contexts.

## 3. Bosses: "friendly-scary" rules

1. **A unique silhouette and one signature primitive per boss.** Never reuse the blob body.
2. **Big readable eyes** (sclera, iris, highlight). Scariness comes from size, posture and color, never from realistic teeth or gore; teeth are rounded nubs.
3. **Scale contrast:** the boss is 1.4–2× Bo‘tajon's height, on the right, camera slightly low.
4. **Readable rhythm:** 0.4 s anticipation glow, then the attack, then recovery. Hurt = squash, white flash and a comic dizzy beat.
5. **Defeat = reformed, not killed:** the boss shrinks, smiles and waves, and its threat object turns friendly, like folk tales where the dev is tricked or tamed.
6. **Budget:** ≤ 25 draw calls, ≤ 12k triangles, toon material plus outline. State machine: `idle | taunt | windup | attack | hurt | defeat`.

| # | Boss | Silhouette and key features (primitives) | Palette | Attack / defeat |
|---|---|---|---|---|
| 1 | **Ko‘k dev** (Toshkent) | Pear-shaped giant, tiny head, short curved horns (torus arcs), huge curled mustache, chopon sash, club (cylinder + sphere) | `#3D6FE0` / `#1E3A8A` / horns `#F2C14E` | Raises club, ground slam sends an expanding torus shockwave. Defeat: club turns into a giant lollipop and he sits down. |
| 2 | **Sonxo‘r ajdaho** (Buxoro) | S-curve of 6 shrinking spheres, majolica-tile texture, gold belly plates, antler horns, whiskers; glowing digits orbit it | Turquoise `#1FA3A3`, gold `#F4D35E`, lapis `#1D3557` | Inhales the floating digits, then spits 3 turquoise fire-puffs. Defeat: hiccups the digits back out. |
| 3 | **Yalmog‘iz kampir** (Test 1) | Hunched cone dress with ikat shawl, long cone nose, one tooth, wild white hair (sphere cluster), copper fingernails (thin cones), lantern staff | Plum `#6A4C93`, copper `#C77B30`, spell green `#7CFC9A` | Waggles nails, lantern fires a swirling green orb, cackle-bounce. Defeat: hair poofs and she offers a non (bread). |
| 4 | **Bozor jini** (Samarqand) | Rises from a copper *oftoba* pitcher (LatheGeometry) on a translucent smoke tail; turban with gem, gold bangles (torus) | Violet `#7B2CBF`, gold `#FFC93C`, copper `#B87333` | Throws spinning coins (cylinders), which fits the money lessons. Defeat: shrinks back into the pitcher, waving. |
| 5 | **Qor devi** (Chimyon, Test 2) | Stacked flat-shaded icosahedron boulders, icicle beard (cones), frost-blue eyes, fur *telpak* | Snow `#EAF4FF`, ice `#9CC9F5`, deep `#4A7FB5` | Rolls a growing snowball. Hurt: chunks fall off. Defeat: melts into a friendly snowman. |
| 6 | **Yovvoyi to‘ng‘iz** (Zarafshon) | Low wide wedge, big snout disc, curved tusks (torus arcs), bristle mohawk of cones | Bark `#7A4E2D`, bristle `#3E2A1C`, tusk `#FFF3D6` | Scrapes the ground (dust particles), then a charge dash. Defeat: trips, rolls over, wags tail. |
| 7 | **Kulrang bo‘ri** (Zomin, Test 3) | Sits upright; cone snout, tall ears, bushy capsule-chain tail, crescent moon behind | Grey `#8D99AE`, chest `#EDF2F4`, eyes `#FFD23F` | Howl sends sound-ring tori. Defeat: lies down like a puppy and gets a scratch. |
| 8 | **Qora chayon** (Termiz) | Wide and low: 3 flat segments, big hinged pincers, 5-sphere tail arch with glowing stinger; 2 big eyes + 4 tiny | Indigo-black `#2B2D42`, sand rim `#E9C46A`, stinger `#FF2E88` | Tail curls back with a glow tell, then flicks a dart. Defeat: pincers clap applause. |
| 9 | **Qora quyun** (Namangan) | Funnel of 5 open cylinders/tori spinning at different speeds, eyes on the top ring; instanced debris (leaves, apples, a lost do‘ppi) | Slate `#4A4E69`, dust `#9A8C98`, leaf `#6A994E` | Sucks in, then a debris stream crosses the arena. Defeat: unwinds into a gentle breeze that drops flowers. |
| 10 | **Uch boshli ajdar** (Test 4) | Round body, three heads with different moods (grumpy, sly, sleepy), ShapeGeometry wings, crown on the middle head | Orange `#F77F00`, red `#D62828`, gold `#FCBF49` | Heads attack in turn. Every correct streak makes one head dizzy (spiral eyes). Defeat: all three fall asleep, snoring "Z" sprites. |
| 11 | **Sirli munajjim** (Final) | Fictional astronomer: star-textured robe cone, tall hat, white beard, shadowed face with glowing eyes; armillary astrolabe of 3 counter-rotating torus rings | Night `#1B1F5E`, gold `#E9C46A`, star `#FFF6D5` | Rings align and project constellation lines that form the puzzle. Defeat: hood drops to reveal a kind old sage who gives the diploma. |

## 4. Player avatars: the "Sayyoh" hero kit replaces emoji
Emoji avatars are off-style and some don't render on Android.
- **Kid heroes (free):** chibi busts from Bo‘tajon's kit. Pick a skin tone (`#F6D2B5`, `#E8B48F`, `#C98E69`, `#8D5A3B`), one of 6 hair styles (sphere/capsule clusters, braids included), 3 eye shapes, and a collar (chopon stripe, atlas dress, school shirt).
- **Animal companions (shop):** Uzbek fauna such as jayron, qor qoploni, lochin, Buxoro bug‘usi and toshbaqa, plus mini "reformed" bosses as trophies.
- **Shop hats layer onto the bust:** do‘ppi colors, kalpak, ro‘mol, telpak, crown.
- **Rendering and frame:** baked once to 256 px sprites and cached in localStorage. Circle frame with a rank-colored ring (bronze, silver, gold, lapis) and an 8-point girih star badge.

## 5. Implementation notes
- One `charKit.js` (eyes, brows, lids, outline, toon gradient, merge helper); each boss is a small spec function built on it.
- Build each boss only when its level opens and dispose it on exit. Cap pixelRatio at 1.5 and use no real-time shadows.
