# Round 1 — Game UX Lead: critique + proposal

## 1. Diagnosis (why it still reads as "a web page")

1. **Every screen is the same layout: top pill bar + white cards on a gradient.** Map, shop, play, results all share one chrome, so nothing feels like a place. Games change the frame between modes: the world view, the "battle" view and the reward view each have their own look.
2. **The map is a scene with a website laid over it.** On tablet_02 there are 5 layers of UI over the 3D scene: top bar, I/II qism tabs, floating labels, a chapter chip strip, and a 6-item bottom nav with a 2-line label ("Ota-ona / o'qituvchi"). Labels are cut off at the edges ("qand 0/21", "Fa"). The camel is parked in a corner and isn't the player token. There's no single glowing **"PLAY next lesson"** button. A child has to choose between ~20 targets.
3. **The station sheet is a form.** It's a 5+1 card grid with numbered tiles. The lock badges show even on unlocked lessons (the 🔐 on 1–3). The boss is a grey, half-hidden tile. The chest is a footnote at the bottom.
4. **The play screen's hierarchy is backwards.** On tablet the task card fills 840×270 px and the content sits in roughly a 300 px area of it. Large empty purple space sits between the card and the keypad. The mascot has the best spot (top-right) but does nothing. Hint and Listen look like list rows, not game buttons. The progress "train" is a thin 2 px rail. The coin pill shows the wallet, not what the child earned in this lesson.
5. **The feedback loop is thin.** A right answer gives a ✅ emoji, a "+5 🪙" float and the next task after 900 ms. Coins don't fly into a counter, the train doesn't move forward, and there's no rising combo meter. A wrong answer gives a shake and a sad bubble. Two misses reveal the answer with an inline "Keyingi" button pushed into the card. Nothing builds over a 10-task run.
6. **The boss has no arena.** It uses the same layout with a 240 px 3D strip pushed in. On phone (phone_06) **the keypad covers the column answer row: a blocking bug.** The HP bar has no numbers, and the hearts are emoji. Damage isn't tied to the act of answering: a correct answer should *fire* at the boss.
7. **The results screen is a modal card on a gradient.** Four equal stat tiles (coins / 9/10 / 1 / XP) carry the same weight. The stars don't land one by one. The reward ("Birinchi chipta") is a tiny chip. There are three equal buttons, so "Next" doesn't dominate.
8. **There's no first session.** Profiles is an empty purple page with a dashed "+" box. No cinematic, no name-the-camel moment, and no guided first task. The daily chest pops up as a modal *before* the child sees the world.
9. **The meta loop is scattered.** Shop, Album and Badges are 3 separate tabs with similar grids. The shop opens with confetti for no reason. Rank and XP are hidden in the avatar ring.

## 2. Core loops (target)

- **Moment loop (5–15 s):** read → answer → instant juicy verdict → the train moves one sleeper forward → next.
- **Session loop (5–8 min):** Map → "Play" (auto-picks the next lesson) → 8–10 tasks → **star ceremony** → back to the map with the train *animating* to the next node. That map arrival is the main reward.
- **Station loop (days):** 5–8 lessons → boss unlocks (the gate visibly opens) → boss → postcard + city "lights up" on the map (color, animation, music layer).
- **Meta loop (weeks):** coins → wardrobe for Bo'tajon / train cosmetics. Stars → station chests. XP → rank title shown on the profile plate.

## 3. Screen map (must = M, should = S, could = C)

```
Splash/Boot (M)
 └ Profile Select (M) ──first time──▶ Onboarding: intro cutscene → pick name/avatar → guided 2-task tutorial (M)
      └ WORLD MAP (hub) (M)
          ├ Station Path (M)  [replaces sheet: vertical node path per station]
          │    ├ Lesson Intro (S, 1 tap, skippable) → PLAY (M) → Results (M) → back to Path w/ train advance (M)
          │    └ Boss Gate → Boss Intro (M) → BOSS PLAY (M) → Victory/Defeat (M) → Postcard reveal (M)
          ├ Daily Chest (M, as an on-map object, not an auto-modal)
          ├ Mistakes Gym "Mashq" (S, map side button)
          ├ Arcade (S)
          ├ Collection = Wardrobe + Postcards + Badges in one screen w/ 3 tabs (M merge)
          ├ Settings (M, gear)  └ Parent gate (math question) → Parent panel (M)
```
Bottom nav goes from 6 items to **none on the map**. Use 3 corner "game buttons" instead (Collection, Arcade, Shop/Wardrobe). The parent entry moves behind the gear plus a gate (that's standard practice, and it isn't a kid destination).

## 4. Navigation model

- **Hub-and-spoke, max depth 3.** Map → Path → Play. Every spoke has the same back affordance: a 64 px round button top-left, plus Android back / Esc.
- **Transitions carry meaning:** Map→Path = camera dive into the station (400 ms). Path→Play = the train enters the carriage (screen wipe 300 ms). Results→Path = reverse wipe, then the train hops a node. Never a bare page swap.
- **One primary CTA per screen**, always bottom-right on tablet and bottom-center on phone, as a 3D candy button ≥72 px tall.

## 5. Wireframes

### 5.1 World Map — tablet 1180×820
```
┌[Avatar plate 280×72: face, name, rank bar]───────────[🪙 1240][⭐ 37][⚙ 64]┐ y0–88
│                                                                            │
│      full-bleed 3D world; ONE focused station centered, others dimmed      │
│      Bo'tajon+train ON the rail at current station (player token)          │
│      [Station banner 320×80 floating over focus: "Buxoro  ★14/24"]         │
│ [◀ 72]                                                           [▶ 72]   │ swipe/arrows move focus
│[🎁 chest 96]                                                [Mashq 96]     │ y600–700, left/right
│[👕 Kolleksiya 88][🕹 O'yinlar 88]          [  ▶ O'YNASH  3-dars  320×96 ]   │ y700–800
└────────────────────────────────────────────────────────────────────────────┘
```
Phone 412×900: the top bar stays (72 px). The station banner sits under it. The two corner buttons sit at y 690–770. The full-width PLAY button is 380×88 at y 790. Quarter tabs (I/II qism) move inside Path. The map itself is one continuous rail.

### 5.2 Station Path (replaces the sheet)
Tablet: on the left, a 420 px column with the station art header and a camel line (TTS). On the right, a **winding node path** of lesson medallions (112 px circles: number + 3 star slots) that scrolls vertically. The current node pulses and has the camel standing on it. Done nodes are gold, locked nodes are stone with no number. The **boss gate** sits at the top as a 180 px arch with the monster silhouette behind bars. The chest is shown as a progress jar, "⭐ 9/15 → 🎁", pinned top-right. Phone: a single column path, with the header collapsed to 120 px.

### 5.3 Play screen — tablet 1180×820
```
y0   ┌[✖ 64] [🚂════●════○════○════○ 8/10, 28px track]  [🪙 +35 run counter]┐ 0–80
y88  │ ┌ TASK STAGE 760×380 ───────────────────────┐ ┌ Bo'tajon 3D 340×300 ┐ │
     │ │ prompt 22px (≤2 lines) + 🔊 inline 56px   │ │  reacts every answer │ │
     │ │                                           │ └──────────────────────┘ │
     │ │   6·8 + 21:7 = [  ]   expression 56–64px   │ [💡 Yordam 160×64][🔥x3] │
     │ └───────────────────────────────────────────┘                          │
y488 │        ┌ KEYPAD 3×4 numpad (1-9,⌫,0,✔) 420×300, keys 128×64 ┐          │
     │        └ ✔ key 2× visual weight, disabled-looking until input ┘        │ 500–800
└──────────────────────────────────────────────────────────────────────────────┘
```
- Keypad in **phone layout (3×4)**, not 6×2. It's familiar and thumb-friendly. On tablet, put it right of center under the task, and let the user choose left/right in settings.
- Column and long-division tasks: the task stage grows to 760×460 and the keypad shrinks to 64 px keys. **The keypad must never overlap the active field.** The active cell auto-scrolls into the safe area (fixes phone_06).
- Phone 412×900: top bar 64 → track 36 → mascot strip 96 (small 3D head and bubble, hint/listen as 56 px icons) → task stage flex → keypad fixed 4 rows×64 = 280 + 16 safe.

### 5.4 Boss screen
A separate arena frame. The top 40% (tablet 1180×330, phone 412×260) is the scene: the camel on the left, the boss on the right, **numeric HP bar** (e.g. 7/10) above the boss, and hearts as SVG shields above the camel. The bottom 60% is the same task stage and keypad as Play, re-skinned dark. Boss intro is a 2.5 s versus splash (portraits slam in, name, "Nazorat ishi" tag), then the fight starts.

### 5.5 Results
Full-screen, **sequenced** (each beat skippable by a tap):
1. Stars drop one by one (300 ms each, rising pitch).
2. Coins fly from the center into the top-right counter, which counts up.
3. XP bar fills; on rank-up, a separate beat.
4. New item (ticket/badge/postcard) shown as a card flip, 280×360.
5. Buttons: **[▶ Keyingi dars 320×88 primary]**, plus [↻] and [🗺] as 72 px round secondaries.

Accuracy appears as "9/10" under the stars. The mistake count is not shown separately (that's negative framing).

## 6. Moment-to-moment spec (Play)

| Event | 0–150 ms | 150–700 ms | after |
|---|---|---|---|
| Key press | key squash 0.92, click | digit pops into field | — |
| ✔ correct (1st try) | field turns green and grows 1.08, "ding" | 3–8 coin sprites fly to run counter; train slides one node; camel jump + cheer line | combo pill increments at ≥3 (🔥 x3, flame grows); auto-advance 700 ms (col/ldiv 1000) with task card slide-out-left / new slide-in-right |
| ✔ correct (2nd try) | green, softer sound | 1 coin; camel nod | advance |
| ✗ wrong, 1st | field turns red, 6 px shake 300 ms, soft "bonk" (never harsh) | camel "Hmm" + **Hint button glows** | field clears after 600 ms, cursor stays |
| ✗ wrong, 2nd | — | correct answer types itself in, in amber, with a short worked step | big "Tushunarli ➡" CTA replaces the ✔ key (not added inside the card) |
| Boss correct | as correct + camel fires a projectile | boss flinches, HP −1 ticks | — |
| Boss wrong | — | boss swipes, one shield cracks | — |
| Step tasks (col/ldiv) | per-cell green tick, carry digit animates up into its cell | — | — |

Rules: input is locked during verdict animations (≤700 ms). Respect reduce-motion (fades only). Auto-read TTS only on the first task and on 🔊 press; constant chatter overloads kids.

## 7. Onboarding / first session (must)
1. Boot: a 6 s skippable cutscene. The train pulls into Toshkent station and Bo'tajon waves.
2. Language is chosen with two big flag buttons (200×120) before anything else.
3. "What's your name?": big input + 8 avatars. No "Yangi o'yinchi" dashed box.
4. A guided first lesson: 3 easy tasks with a hand-pointer coach mark on the keypad and ✔.
5. First results, then the first chest is opened *by the child* on the map. The daily chest only starts appearing from day 2.

## 8. HUD spec
- Top bar height 80 px on tablet, 64 px on phone. Translucent dark plate, not white glass, so the 3D scene reads.
- Currency pills: 56 px tall, icon 32, number 24 px tabular. Tapping one opens where to earn more (never a store purchase).
- All buttons ≥64 px on tablet and ≥56 px on phone. Primary 88–96 px. Labels 18–22 px, one line, icon + word.
- Safe zones: a 16 px edge inset; nothing interactive within 24 px of the bottom on phone.

## 9. Priorities

**MUST:** fix the keypad/field overlap. Single PLAY CTA + camel-as-token map with no bottom nav. Station node path replacing the grid sheet. Play-screen re-layout with a 3×4 keypad and the run counter. Correct/wrong animation table above. Sequenced results with a dominant Next. Boss arena frame + intro splash + numeric HP. Onboarding flow. Parent panel behind a gate.
**SHOULD:** meaningful screen transitions. Merge Collection (wardrobe/postcards/badges). Station "lights up" on completion. Mistakes gym as a map object. Lesson intro card. Combo meter with escalating audio.
**COULD:** city-specific music layers. Map weather/day-night tied to real time. Camel idle micro-animations on long inactivity ("need a hint?" after 20 s). Left-hand keypad mirror. Seasonal events.
