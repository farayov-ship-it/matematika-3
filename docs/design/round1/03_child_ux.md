# 03 — Child UX & Learning Motivation (Round 1)

## Diagnosis: why an 8–9 year old (and the client) shrugs

1. **It reads as "for little kids" and "for nobody" at once.** The 3D blob monster, emoji avatars (unicorn, robot) and pastel candy buttons read as *babyish* to a 3rd-grader. At 8–9, kids want to look older: they like Brawl Stars / Clash-style chunky heroes, real vehicles (the Afrosiyob train is a strong "cool" asset that we barely use), collections, ranks and "power". The purple→pink→cyan gradient with a dot grid shows no place. It has no Uzbek identity and no sense of a world.
2. **No visual hierarchy on play screens.** The task card, the camel, the speech bubble, Yordam/Eshitish, the "Darslikdan · 2-topshiriq" pill, the lesson subtitle and the coin counter all have similar weight. The eye has no single starting point. Attention should go: **question → answer slot → keypad → check**. Today the camel (large, top-right) is the brightest object and pulls the eye away from the math.
3. **Wasted space and drifting layouts.** On tablet the compare screen leaves about 45% of the screen empty, and the keypad moves vertically from screen to screen (y≈580 on expr, y≈650 on boss, missing on compare). Children build motor memory. **The keypad and the ✔ button must never move.**
4. **The map fails as navigation.** The overlapping labels ("Chimyon tog'lari" behind the quarter switch, a clipped "qand 0/21", "Fa" cut off) and the grey, desaturated 3D mean a child can't answer "where am I, where do I go next?" The I/II qism switch is adult curriculum language placed over the hero object. The bottom chip row duplicates the map.
5. **The station sheet is mostly locks.** 3 of 6 tiles are locked and faded at about 30% opacity with overlapping padlocks (illegible). The boss tile is a grey mask. Locked content should create *anticipation* (silhouette + "soon!"), not look broken.
6. **Results lack an emotional peak.** The stars are covered by confetti, "Barakalla!" sits in a wide empty bubble, and the four stat tiles (+80, 9/10, 1 xato, +120 XP) all have the same weight. Showing "1 ❌ xato" as a headline number on the victory screen is a mild shame cue. Three equal buttons create choice paralysis.
7. **The badges screen is a wall of 24 semi-transparent cards** with 2-line descriptions under each. That's too much text, and locked items sit at low contrast on purple. The bottom nav covers the last row.
8. **Text load.** The phone word problem runs 5 lines at about 17px next to a camel bubble, two buttons, a pill and a header. Small grey helper lines ("Eslab qolinadigan sonni kichik katakchaga yozishingiz mumkin", "Harflar berilgan sonlar tartibida joylashadi") are about 13px grey-on-white, so a child won't read them. They are effectively invisible instructions.

## Hard rules (proposed team standard)

### Typography (Nunito/Rubik; tablet value / phone value)
| Role | Size | Weight | Notes |
|---|---|---|---|
| Math expression / digits in task | **44–56px / 34–40px** | 800 | tabular numerals; ≥0.2em gap around operators |
| Answer slot digits | same as expression | 800 | slot ≥ 1.4× digit height |
| Task instruction ("Hisoblang") | **26px / 22px** | 800 | ≤ 6 words |
| Word problems | **22px / 20px**, line-height 1.45 | 600 | ≤ **9 words per line**, ≤ 4 lines, then scroll is NOT allowed: split into 2 steps |
| Mascot bubble | 20px / 18px | 700 | ≤ **8 words**, one sentence |
| Labels on buttons/nav | 18px / 15px | 800 | never 2-line labels |
| Absolute minimum anywhere child-facing | **16px** | — | 13px helper text is banned; turn it into voice + an icon |

- **Bilingual length:** Uzbek strings run 30–60% longer than Russian ("O'quvchi" vs "Ученик", "Ota-ona / o'qituvchi"). Design every label box for the **Uzbek length + 20%**. Use `hyphens: manual` with soft hyphens in long Uzbek words, never mid-word truncation with "…". Bottom-nav labels must be **one word** (Xarita, O'yinlar, Do'kon, Albom, Nishonlar, **Kattalar** / **Взрослым**), and the parent entry becomes a lock icon behind a hold-to-open gesture.
- The apostrophe letters **o' g'** must use the proper ʻ (U+02BB) glyph from the font. Check rendering: "O'zbekcha" and "bo'lish" currently mix glyphs.

### Touch & layout
- Primary targets **≥ 72px** tall on tablet and **≥ 60px** on phone. Secondary targets ≥ 56px. Gap between targets ≥ 12px.
- **Keypad:** 3×4 phone layout (1-2-3 / 4-5-6 / 7-8-9 / ⌫-0-✔) instead of 6×2. It's familiar from phones and calculators and gives bigger keys. Key size 88×72 tablet, 64×60 phone. Docked **bottom-right on tablet** (thumb zone for a tablet held in landscape) and **full-width bottom on phone**. Same position on every task type. On types that don't use it (compare, choice), the answer buttons take the same dock.
- ✔ is the **only** saturated green element on screen and is disabled (40% saturation) until the answer is complete.
- One **focus slot** at a time with a pulsing outline (1.2s loop, scale 1→1.04). Show the next empty cell in column/long-division automatically, with a 250ms slide of the highlight.

### Contrast & color semantics
- Text ≥ **4.5:1** and math ≥ **7:1** (dark indigo #1E1B4B on near-white card). No white text on mid-purple pills below 18px bold.
- Reserve feedback colors and never use them as decoration:
  - Correct: **#22C55E** green + ✔ shape
  - Try again: **#F59E0B** warm amber + ↻ shape (**never red** for a child's first wrong answer)
  - Red **#EF4444** only for boss hearts/damage
  - Hint: **#38BDF8** sky + 💡
- Always pair color with a shape and a sound (colour-blind boys are about 8%).

### Motion & timing
- Tap response < **100ms** (press-down 80ms, scale 0.94).
- Correct: 400ms burst + coin fly to counter 600ms. Auto-advance after **900ms**, or immediately on tap.
- Wrong: 300ms gentle shake (±6px, 3 cycles, no screen flash). The slot turns amber and keeps the child's digits so they can edit, not retype.
- Celebrations ≤ **2.5s**, skippable by tap. Big celebration only at lesson end, streak 5/10, and boss defeat. Per-answer effects stay small, otherwise reward inflation sets in.
- `prefers-reduced-motion`: no shakes or confetti; use colour + icon only.

## Failure handling (the most important learning-motivation lever)
- **Attempt 1 wrong:** amber state, camel says a *process* hint ("Avval ko'paytiramiz!" / "Сначала умножаем!"). Don't praise or blame the person.
- **Attempt 2 wrong:** a **worked scaffold**: highlight the sub-step on the expression itself (e.g. underline `6·8`, show `48` ghosted), or for column arithmetic highlight the column and show the carry.
- **Attempt 3:** show the correct answer, the child copies it (active), and the item **re-queues later in the lesson**. Stars count first-try accuracy, but the copy step still pays 1 coin. Nobody leaves a task with nothing.
- Never show "❌ xato" counts to the child. Results say **"9 ta birinchi urinishda!"** (positive framing). Error detail goes to the parent panel.
- Boss hearts: lose a heart only on attempt 2. At 0 hearts, offer "Bo'tajon yordam beradi" (continue with a hint), never a dead "Game over" for a textbook control test.

## Reward pacing
- **Micro** (each answer): sound + small coin. **Meso** (every 3–4 correct): the train advances one station dot on the progress rail with a whistle. That makes the progress line *the train journey*, which is our strongest metaphor. **Macro** (lesson end): stars reveal one by one (3 × 350ms, rising pitch), then coins, then the single next action.
- Results screen: **one primary button "Keyingisi ➜" (≥ 80px)**. "Qayta" and "Xarita" become small icon buttons. Earned badges appear as their own full-screen moment (one per screen, max 2 per session) instead of a pill.
- Daily chest + streaks: **no loss-framing** ("streak will be lost!"), no timers, no paid currency, no shop pressure on the play path. This matters for parent trust.

## Per-screen changes
- **Profiles:** large avatar cards (160px) with the child's name. The title gets the train and a Registan-style skyline in a real illustrated scene. Move the PWA install text to the parent area (adults only).
- **Map:** one clear "next lesson" beacon (pulsing, gold) the child can tap with the camel standing on it. Labels never overlap (one label at a time, the current station only; others show icons + progress rings). Remove the I/II qism switch from the map; the train route runs continuously. Remove the duplicate chip row.
- **Station sheet:** a path of 5 large lesson nodes plus a boss gate, instead of a grid. Locked = silhouette + small lock at 70% opacity (readable). Lesson titles max 2 lines, 18px.
- **Play (all types):** fixed zones in a 3-zone layout (tablet landscape): **left 60%** task card, **right 40%** keypad dock, mascot as a **small 96px portrait** in the card corner that animates only when talking. Yordam/Eshitish become 64px round icon buttons inside the card (🔊 next to the instruction, 💡 next to the answer). Drop "Darslikdan · N-topshiriq" to a tiny book icon (parents care; kids don't).
- **Cipher:** larger letter tiles (72px) that flip with a satisfying 400ms reveal. One equation is active at a time; the others are dimmed.
- **Compare:** the two expressions go into big scales (balance) that tip after the answer. That's a visual payoff and it teaches meaning.
- **Long division:** show the whole "burchak" frame from the start as faint guides, so the child sees the goal shape.
- **Boss:** a real character with a cultural flavour (Yalmog'iz as a stylised figure, not a red blob). The HP bar should be thick, with damage numbers popping.
- **Badges/Album:** show 6–8 per page with large art. Description only on tap. Show the "next achievable" badge with a progress bar.
- **Parents:** behind a hold-3s or simple multiplication gate. Show per-topic mastery (green/amber/red), minutes per day, and errors by type. Sober, adult typography. This page sells the app.
