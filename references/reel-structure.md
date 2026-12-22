# Short-form reel structure and retention

How each beat of a 20–60 s vertical reel should be directed so viewers don't swipe.

## Beat by beat

**Hook (0–3 s, sometimes to ~5 s)**
- Frame 0 is already in motion (camera moving, elements mid-flight). A still first frame loses viewers in the first 0.5 s.
- On-screen text states the core claim plainly in ≤ 7 words within the first second, placed in the upper-middle safe area. It stays readable for at least 1.5 s.
- Show scale or contrast instantly: lots of something, a number counting up, a before/after, a surprising object.
- The first spoken number/claim gets the biggest hit of the reel (counter slam + thud + pulse).
- Hint the hero object or metaphor so it can pay off later.

**Twist / problem (next 2–4 s)**
- Visualise the pain physically (the thing that fails, jams, takes forever, gets uploaded).
- End with a **0.3–0.5 s hold** on the problem (silence or music dip) before the reveal — contrast makes the reveal land.

**Meet / reveal (2–3 s)**
- The problem object transforms into the product (morph, particle reform, collapse→bloom). Don't cut to a blank title card; keep the world continuous.
- Brand moment: name/logo with one push-in emphasis, a flash frame on the merge, badges for "free", "open-source" dropping in on their words.

**How it works / demo (the longest part)**
- Show, don't tell: a real or replica UI, big, cropped, with a large cursor. One action per phrase.
- Every listed item (specs, formats, labels) gets its own hit on its spoken frame — in the order spoken.
- Use the metaphor to explain the hardest idea. This is where the reel earns saves.
- Insert real product proof (screenshot/footage crop) on the claim it proves.
- Vary shot scale every 1.5–2.5 s: wide → close → detail → wide, with something changing inside each shot every 0.5–0.8 s (a move, a push-in, a value swap).

**Extras / compatibility (3–5 s)**
- Highest energy, and the reel's one **spectacle** shot (1.5–2.5 s, the shot that could never be a slide). Pick it from what the line claims, not by habit. A plain row of logos popping on each name is the template look; logos appear inside the shot below, still hitting their spoken frames.

| The line claims | Shot | What it is |
|---|---|---|
| works everywhere ("Windows, Mac and Linux", "with Ollama and LM Studio") | **object-lock swap** | the hero object/artefact stays fixed at frame centre while each host world (its real logo + a quick light replica of its screen/desktop) swaps in behind it on that name's spoken frame |
| speed, automation, "at once" | **cascade** | one action ripples through 20–40 objects in a chain, 4 f apart at first and accelerating, camera riding the front |
| quantity ("hundreds", "every file") | **wall, pulled back from** | many real items (≈ 40 in view at the widest), one event crossing them |
| precision ("to the exact…") | **dive to the detail** | one continuous **scale dive** (3–5 levels × 0.35–0.45 s, about 1.8 s; `references/move-list.md`) down to the one digit/pixel/line it got right, landing on a clean diagram |
| transformation ("turns X into Y") | **morph chain** | one element becomes 4–6 things in a row with no cut |
| variety ("any format", "anything") | **accelerating montage** | 8–12 examples on hard cuts at 7, 7, 5, 5, 4, 3, 3 f, each framed differently |

- Whatever the shot, it starts on the reel's hero object, large; its smallest label is ≥ 28 px and every item is real content.
- Split screens stay right for a genuine A vs B.

**CTA (last 3–4 s)**
- **repo-reel: the CTA is the kit default only** (the user's rule, 2026-12-10). Direct only its transition in; add no bookend objects, logo landings, glints or other effects to the CTA frame. The bullets below apply to pipelines that build their own CTA.
- Bookend the hook: elements from the opening return and converge (forming the keyword, orbiting a comment box).
- Comment-box replica, cursor click, keyword typed letter by letter on its spoken frame, send pulse.
- Hero object lands last.
- Hold the final frame ≥ 1 s with gentle breathing; never a hard cut to black (also loops better).

## Clarity of action (every cursor click, tap, drag, drop)

A viewer must be able to say what happened. Every action shows three phases:
- **Before (8–15 f):** the cursor and its target are in one frame; the cursor travels to it on an arc (and hesitates 2–4 f); the camera may push toward the target.
- **During (1–3 f contact, then 10–30 f of work):** on the click frame the target visibly flips state (pressed colour, toggle, check). Any working state says what it does in words or a counter ("Converting 12 files"), never a bare spinner.
- **After (20–45 f):** the result appears *where the action happened*, big enough to read, held until read, then it becomes the next shot's object.

A click is always answered by its target. A scroll needs a reader (a counter or marker saying what's scrolling) and a stop with a reason (it travels to the one row that matters and picks it out). The camera holds while the cursor acts and moves when the product responds.

## Escalation: one, then more, then many

- Show one thing first, alone and large, for 1.5–2 s; the second for 0.8–1 s; then the cadence compresses while the camera pulls back.
- Lists, swarms and tag runs **accelerate, never march.** Gaps between items: 9, 9, 9, 7, 5, 4, 3, 3 frames. Items the viewer must read stay 5–6 f apart at the fastest and get at most ~5 readable steps; past that the rest arrives as one compressing run.
- For emphasis, the reverse: a run that *slows* (2, 2, 2, 3, 4, 4 f) makes the last item feel heavy; holding back the final item ~14 f is the punch.
- The run ends in a dense "many" frame, then gathers into one object (the product, the result, the keyword).
- When items are spoken (formats, platforms), the voice sets the timing: each still hits its word; only the unspoken fill between them compresses.

## Shot types (label every shot)

Every shot in the brief carries one label in brackets after its timestamp, so the animator (and your self-review) can see the variety at a glance:

| Label | What's in frame | Typical use |
|---|---|---|
| `[window]` | one app window / light replica, big, cursor acting in it | the core demo action |
| `[close-up]` | one detail at 3–6×: a toggle, a button, a number, one row | the moment of a click or a result |
| `[big word]` | 1–3 words or a number at 20–40% of frame height, alone | hook claim, the product's result |
| `[many]` | many of a thing (tags, files, models, dots) | scale, "all of it", the problem piling up |
| `[split]` | two states side by side / stacked (before–after, A vs B) | proof, comparison, platforms |
| `[prop]` | one hero object or logo, large, lit | the Meet beat, the metaphor |
| `[screenshot]` | a real product screenshot or footage crop | proof of a claim |

Rules:
1. **No single label runs longer than ~4 s.** If a window must stay on screen longer, cut to a `[close-up]` inside it (the toggle being clicked, the total changing) and back, or change the label another way.
2. **The demo has at least one `[close-up]`**, on the click or the result, not on chrome.
3. **The product's result is seen once as a `[big word]`** (120 px or more): "75 GB", "281 ms", "8× faster", the converted file name. It lands big first, then shrinks into the UI where it belongs.
4. **A reel uses at least 4 different labels** across Hook → Extras.
5. **One scale jump per reel:** a cut or camera move from very big to very small (or the reverse) on the same subject, e.g. a `[big word]` that shrinks into a status bar, or a `[close-up]` that pulls back to a `[many]`.
6. **The CTA is exempt** (it is the fixed house ending).

## Reading time

Every piece of on-screen text stays **fully settled and readable for at least words ÷ 3 + 0.5 s** (a 6-word hook text = 2.5 s, a 2-word tag = 1.2 s, the CTA keyword ≥ 1.0 s). If a beat is shorter than that, cut words from the graphic, never the hold. While text reads, the frame still changes every 0.5–0.8 s around it (a push-in, a pop, a second element); a frame with nothing moving stays under 1.2 s. Captions are exempt (they follow the voice).

## Energy curve

A reel is shaped like music: peaks need valleys. Rate every hit in the brief from E1 to E5 and draw the line before directing the shots.

| Level | What it looks like |
|---|---|
| **E1** rest | a hold: only the breathing of the subject; text being read |
| **E2** explain | one element moves (a cursor travels, a label rises, a window opens) |
| **E3** hit | a word hit: a pop or a landing with a camera settle; the house rhythm |
| **E4** big hit | a hero landing with the full chain, a scale jump, a signature join, a big word slam |
| **E5** climax | the single biggest moment of the reel: the metaphor's payoff or the Extras spectacle |

Rules for the line:
- **Hook peak:** an E4 (or the E5, if the hook *is* the payoff) inside the first 2.5 s.
- **Valley before every peak:** at least 0.3 s of E1–E2 right before each E4/E5. This is the hold before a reveal.
- **One E5,** placed at 55–80% of the reel (the metaphor payoff or the Extras shot), never in the CTA.
- **No dead stretch:** never more than ~4 s without an E3 or higher (the CTA's final breathe is exempt).
- **No wall:** at most 3 hits in any 1 s window, except one declared escalation run (a list or swarm) per section; at most 2 primary motions on screen at once, everything else secondary.
- **Peaks are spaced:** E4+ at least ~3 s apart; never three E4 in a row without an E2 between.
- **The CTA lands soft:** E3 for the keyword, then E1 for the last second.

Put the line in section 0 as one row per second (`0s ▆▇▃▂▅▃ … 30s`, using ▁▂▃▅▇ for E1–E5 of the strongest hit in that second) and mark the E5. `scripts/hits.mjs` draws the same line from the hit list and flags dead stretches, walls and missing valleys.

## Retention rules

- Change something visible every 0.5–0.8 s (a cut, a camera move, a new element, a value swap), and never leave the frame still longer than about 1.2 s. The one exception is a **hold** on a key number, up to 2 s, while the captions keep the frame alive (`references/move-list.md`). `hits.mjs` warns on any gap over 1.2 s between hits.
- One focal point per moment; dim everything else.
- Captions: karaoke/word-by-word with a highlighted keyword box; keywords are the nouns and numbers that carry the claim.
- Pattern interrupts every ~6–8 s: a scale change, a colour flip, a sound drop, a direction change.
- The loop: the last frame should visually rhyme with the first so a replay feels seamless.

## Colour & system

- Tie colour to meaning (status, family, category) and never break the mapping — it becomes a language.
- One accent colour for "the product/answer"; red reserved for problems/failures; green for success.
- Background stays consistent across the reel (one world), changing only for a deliberate reveal.
