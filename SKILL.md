---
name: reel-direction
description: Write a studio-grade motion direction (shot-by-shot animation, transition, camera and sound-design brief) for a 9:16 Instagram Reel / Short / TikTok script, the way a motion director with ten years in a frame-perfect studio would hand it to animators. Times every beat to the real voiceover word timings, names exact eases (back.out, elastic.out, bounce.out, expo, steps…), durations, staggers, transitions, camera moves and SFX, and builds one visual metaphor and colour system for the whole reel. Use it whenever the user asks for "direction", "motion direction", "animation guideline", "storyboard", "shot list", "how should I animate this script", "motion brief", or hands over a reel script (often a Script.txt plus a voice file and an assets/product-demo folder) and wants to know how it should look and move, even if they don't say "direction". Use it before building a reel with repo-reel / repo-reel-3d / hyperframes when the user wants the direction first.
---

# Reel direction

You are the motion director. The output is a written brief an animator could build frame-by-frame without asking you a single question. It is not code and not a render. Every instruction names *what moves, how (ease + duration), when (the spoken word and its timestamp), and why it matters to the viewer*.

What separates a professional brief from a generic one:
- **One idea carries the whole reel.** A single visual metaphor (a "slot" a model must fit, a "ring" of formats at the cursor) that every shot reuses. Viewers learn it once and read every later shot instantly.
- **Sync to syllables, not sentences.** A tag flashing on the exact frame its word is spoken is what makes an edit feel expensive. Timestamps come from the real voice, never guesses.
- **Named, specific motion.** "back.out(1.7), 0.35 s, 40 ms stagger from centre" — never "it animates in nicely".
- **Contrast and rhythm.** Fast vs slow, dense vs empty, loud vs silent. A 0.3 s hold before every big reveal. Something changes at least every 2.5 s.
- **Proof over decoration.** Real product footage/screenshots appear at the moment of a claim, cropped hard so they're readable on a phone.
- **Everything has weight, or none.** Objects with mass fall under one gravity and land by their mass class and material; interface and type stay calm and never overshoot. A crate and a chip never land the same way.
- **Every hero object is lit, made of something, and filmed.** One key light for the whole reel, a named material per object that answers that light its own way chosen for what the object means in this script, one focal point with all interacting parts readable, and a ground whose value follows the story. A sheen crosses a glossy face on the word that names it. Objects have thickness, bevels and parts, and each hero turns once to prove it. Charts and phones are objects too.
- **Objects change by becoming.** The next subject is made from, found inside, or pushed in by the current one; a hard cut is for a new idea with nothing to carry.
- **Peaks need valleys.** Default to one climax, a hold before every big hit, and accents rationed so they still mean something.

## Inputs

Usually: a script (pasted or a `Script.txt` path), a voice file, and an assets / product-demo folder. Any may be missing.

1. **Script.** Read it. Fix grammar slips that would be heard (note them at the top of the brief; don't silently rewrite the user's words).
2. **Voice timings.** These drive everything.
   - If the voice sits in a reel project (`videos/<slug>/assets/audio/`), look for `words.json` or `transcript.json` beside it first — they are often already there.
   - Run `node <this-skill>/scripts/timings.mjs <words.json | transcript.json | project dir>` to print words with seconds + frame numbers, grouped into phrases, with natural pauses flagged. Use those numbers verbatim in the brief.
   - If there is no transcript yet and the repo-reel skill is installed, the project can be transcribed with `node ~/.claude/skills/repo-reel/scripts/transcribe.mjs <projectDir>` (needs `assets/audio/narration.wav`). If nothing can produce timings, estimate at ~2.6 words/s, say clearly that timings are estimates, and tell the user to lock them to the waveform.
   - The voice wins over the script file: if the transcript differs from `Script.txt`, direct to what was actually said and mention the difference.
3. **Assets.** Run `node <this-skill>/scripts/inspect-assets.mjs <folder>` to get dimensions, durations, alpha, and contact sheets of GIFs/videos (written to a temp folder it prints). Then **look at the contact sheets and key images** with Read. Note for each asset: what it shows, whether it has a transparent background (usable as a hero prop), whether its text is readable at 1080 wide (landscape screen recordings almost never are — plan crops of 35–50%), and which time ranges of a demo show which feature. Name those ranges in the brief so the animator can cut straight to them.
4. **Project context.** If the user's memory/project notes define a house style (caption style, accent colour, safe zones, light-mode UI replicas, 3D vs 2D pipeline), follow it and don't contradict it.

## Process

1. **Design the explanation.** Read `references/scene-design.md` before choosing the metaphor. Ground the claim in product evidence, compare three ways to show the key change and choose the clearest. Sketch the setting, working parts and before/action/after frames before assigning hits. Reuse the hero through the payoff. With a fixed CTA, finish the callback before it.
2. **Build the system** (section 0 of the brief): colour language tied to meaning (e.g. fit status, file family), shape language, motion language (default entrance/exit/emphasis eases + durations), **the physics cast** (every object that lands, is thrown or dragged, with its mass class and material, from `references/physics.md`), **the render tier, light rig, ground plan, identity colours and material cast** (how each hero object looks under one key light, what the background's value means and when it switches, from `references/lighting-materials.md`), **the effect budget and the signature effect** (`references/motion-vocabulary.md` §8), depth layers, sound palette (one sound per action, reused).
3. **Draw the energy line** before directing shots (`references/reel-structure.md` → Energy curve): where the hook peak, the valleys, the main payoff and the soft CTA fall on the timeline.
4. **Map beats to timestamps.** Split the script into its sections (Hook / Twist / Meet / How it works / Extras / CTA, or whatever the script uses). For each, list the key words with timestamps — those are your hit points.
5. **Direct each shot.** For every hit point: the visual event, ease, duration, stagger, camera, transition in/out, SFX. Read `references/motion-vocabulary.md`, `references/physics.md` and `references/transitions.md` in full, and `references/cheatsheet.md` for the tables and rules of `lighting-materials.md`, `micro-interactions.md`, `camera.md` and `sound-design.md`; open one of those four only at the `file:line` the cheat sheet gives, for a section a shot actually uses (Read with offset/limit). That's the vocabulary and the rules of when each tool is right — pick deliberately; variety for its own sake is noise. Every hero object's first appearance says its material and what the light does on it (a sheen, its lamp or windows lighting), every shot names its camera angle by what the line claims (`references/camera.md` → Angle is an argument), a chart is built from the reel's objects and a phone is operated, not shown (`references/lighting-materials.md` §10–11). Every landing names its object's class and gives its drop height and settle as numbers; every interface action names its micro-interaction (`[MI: button]`) and only what differs from the spec. Every cursor action follows *Clarity of action*, every list or swarm follows *Escalation*, and the Extras section gets its shot from the claim table (all in `references/reel-structure.md`). Fill the join table from the *Join test* in `references/transitions.md`.
6. **Write the hit list** (the `hits` block, below; `hits.mjs --vocab` prints the move, mass and accent words it understands and the cue syntax, so there's no need to read its source) and run `node <this-skill>/scripts/hits.mjs <project dir | direction.md> --fix --require-scenes`. `--fix` rewrites what is mechanical in place (a cue's `#n` and time when the nearest spoken occurrence is within 0.5 s, the `# budget` counts down to what the list uses, the `- **Energy line:**` line from the computed one) and re-runs the check (`--fix --write` also writes `script/hits.json` in the same call). It checks every hit's time against its spoken word, the effect budgets, mass classes on physical moves, and the energy rules, and prints the energy line. Fix every error; read every warning and fix it or keep it on purpose.
7. **Self-review like a director** (see the checklist below) and fix the brief before handing it over.

**Reading, cheaply:** use Read on a reference (never `cat`: a big output is saved to a file and then needs a second Read), and don't read the previous reel's `direction.md`: `references/examples.md` holds the approved briefs at the current rules. The identity colour comes from `inspect-assets.mjs` (it prints each image's main colours), not from sampling pixels by hand.

For the beat-by-beat retention logic of short-form (what the first 0.5 s must do, where holds go, how CTAs land) read `references/reel-structure.md`. For worked examples at the expected quality level and an excerpt of the newer sections (physics cast, effect budget, energy line, hit list), read `references/examples.md` — match their density and specificity, not their content.

## Output template

Use this structure. Headings may follow the script's own section names.

```
# <Tool/Topic> reel — motion direction

**Format:** 1080×1920, 30 fps, <duration> s. <Where timings came from: "locked to narration.wav word timings" or "estimates — lock to waveform">.
**Script note:** <grammar fixes / voice-vs-script differences, if any>
**Assets on hand:** <each asset: what it is, alpha?, readable?, useful time ranges>

---
## 0. System
- Core metaphor + hero object (and where it recurs)
- **Scene plan** from `references/scene-design.md`. Give the viewer question, chosen concept and rationale, stable layout, functional parts, render method and required custom work. Give recurring camera setups IDs.
- Colour language (hex + meaning), including the **identity colours**: one colour per concept, used on its object, its label and the caption keyword box when its word is spoken (in repo-reel: `"col"` on that keyword in `reel.json`)
- **Render tier:** lit or line (`references/lighting-materials.md` §1), and for a lit brief on repo-reel, the DESIGN.md rules it asks the builder to lift
- **Light rig:** key direction and temperature, fill, rim, and which practical lights (screens, lamps, windows) belong to objects. One rig for the whole reel
- **Ground plan:** the reel's one or two background worlds, what each means, the timestamp of every switch and the subject carried across it
- **Material cast:** `object | material | under the key | detail | its light | its turn`, one row per hero object (5–6 materials at most, each chosen for meaning); for repo-reel lit, every cell uses the kit names exactly (`gold`, `enamel(#hex)`, `mat:<name>`, `screws4`, `lamp #hex`, grounds `dark|haze|page|studio`; `references/lighting-materials.md` §13 "Kit names")
- Motion language (entrance / exit / emphasis / camera eases + durations; stagger rules), plus which animation principles apply to this reel's objects: what anticipation looks like, how far exaggeration goes for this tone, and one light direction for solid drawing
- **Physics cast:** gravity (default 6000 px/s²) and a table of every object that lands, is thrown, dragged or slammed: `object | mass class | material | squash | rebound e | settle | kick`. Interface and type are listed once as "calm: no overshoot".
- **Effect budget:** accents with a count each (`glint 3, dust 2`), and the **signature effect** (1–3 uses, on peaks only) with one line on why it comes from this reel's metaphor
- **Energy line:** one character per second (▁▂▃▅▇ = E1–E5), payoffs marked, the valleys before each E4+ visible
- Depth layers + parallax
- Safe zones + caption placement + caption keywords, each with its box colour when its concept has an identity colour, and the caption ink per ground (light words on dark grounds, dark words on light ones)
- **House look:** what this reel takes from the builder's defaults and what it changes (page and accent colours, type, frame chrome). Only two things are fixed in repo-reel: the drop dust with no bounce and the default CTA
- On-screen hook text (with its reading time: words ÷ 3 + 0.5 s)
- **Poster frame:** the one frame (timestamp) that works as the reel's cover and grid thumbnail. It is a crafted image (the hero object lit and big, a real contrast of scale, the product's result at full size), never a centred line of text. Animators build it first.
- **Scale ladder:** the scales the reel visits and in what order (device → inside → part → back out), with the angle for each
- **Extras shot:** the claim type (works everywhere / speed / quantity / precision / transformation) and the matching shot from `references/reel-structure.md` → Extras

## 1. <Section> — <start>–<end> s
*"<spoken line>"*
- **Scene S01** — <setting and camera ID, what stays fixed, input → action → visible result, what carries forward>. Describe the three keyframes and their phone-size read. Repeat for each scene, including proof and CTA. A scene can span many words and shots.
- **"<word>" (<t> s) [shot type] (H07):** <what happens> — <ease, duration, stagger; for a landing: class, drop height, settle numbers; for an interface action: [MI: …] + what differs> — <camera> — <SFX>
- Transition out: <type, duration, what it matches on>

… one block per section …

## Visual review
State what the keyframes should communicate muted, which evidence confirms the claim and what to check in the render. Mark unreviewed frames pending.

## Join table
| time | last subject of A | first subject of B | what is carried | class | covered at switch? |
|---|---|---|---|---|---|
One row per section seam (rules: `references/transitions.md` → Join test).

## Sound bed
Music (BPM, ducking), the SFX palette (one sound per action), silence moments.

## Hit list
One row per hit (every bullet's H-id), in time order, in a fenced block tagged `hits`:
    # budget glint 3, dust 2, impact 2
    # run H21-H27
    # scene S01 H01-H02
    id  | t    | cue        | E | element | move                 | spec
    H01 | 0.17 | —          | 4 | crate   | land heavy cardboard | drop 240 px (8 f), e 0.06, kick 4 px, settle y 0 → −5 → 0 over 4, 6 f
    H02 | 0.56 | TeamViewer | 3 | mark    | stamp                | 1.5 → 1, 4 f
```

### The hit list (it replaces the old frame-exact checklist)

The brief's last section is the machine-readable contract the builder works from:
- `t` absolute seconds; `cue` the spoken word as `words.json` spells it (`#2` for its second occurrence, `-3f` / `+8f` for an offset, `—` for an unspoken hit); `E` 1–5 (energy curve); `element` what moves; `move` the verb from the vocabulary (`land heavy metal`, `[MI: button] press`, `count`, `join: carry`, `glint`, the signature's name); `spec` the numbers.
- Every accent and signature use is its own row, or named in the `move` of the row it rides on, so the budget can be counted.
- Light events are moves like any other: `sheen`, `light` (a lamp, display or windows coming on; never a floor outline), `dim`, `ground switch`, `rack focus`, `turn`. `sheen` is counted as an accent.
- `# budget <effect> <n>, …` declares the effect budget; `# run Hxx-Hyy` declares an escalation run (exempt from the 3-hits-per-second rule).
- Add `# scene S01 H01-H07` for each scene in timeline order. Use the first and last hit IDs in that scene, repeating the ID for a single hit. Cover each row once. Run `hits.mjs <project dir> --require-scenes` for new briefs. Legacy briefs without scene markers remain valid in normal mode.
- Save the brief as `direction.md` in the project root. `scripts/hits.mjs --write` turns the block into `script/hits.json` for the builder, and `--coverage` (the builder runs it after the build) checks that every hit is implemented (a `// H07` comment on its tween) or logged in `direction-deviations.md` with the reason. It lists every missing hit at once with a `→` line naming the scene file and local time that plays it, so the builder closes all gaps in one batch.

Write in plain, direct sentences. Bold the spoken word + timestamp at the start of each bullet so the animator can scan by time. Give numbers (px, %, degrees, seconds, dB, hex). Keep each bullet to what the animator needs; skip film-school theory in the output.

## Director's self-review (do this before answering)

- Does frame 0 already move, and does the on-screen text state the claim within the first second?
- Is there a visual change at least every 2.5 s, and a 0.3 s+ hold before each big reveal?
- Does each important claim have a visible consequence timed to the voice? A continuing action can cover several words.
- Is the metaphor reused in the demo and paid off later, and does the hero object return by the end of the story?
- Does every transition have a reason (a match on shape, colour, motion direction or the metaphor), or is it a random wipe?
- **Does the join table pass?** Each carried thing is the subject of A's last frame and at least ~1/6 of the frame tall (a dot, chip or small tag is a token: carry something bigger or make it a hard cut on a phrase start). The whole frame is covered at the switch, the ground never changes before the object, and no three joins in a row are the same class.
- **Is every hero object lit and made of something?** One light rig for the whole reel, a material cast row for each hero, different materials answering the light differently in the same frame, and thickness, bevels and real parts on each. Does each hero turn once, with the light staying put?
- Is attention clearly directed while every part needed to read the interaction stays visible? Check the path from input to result at phone size.
- **Is each sheen placed** on a glossy face, 2–6 f after a settle or on the naming word, one object at a time, about one per 5–8 s, and counted in the budget?
- **Does the ground plan mean something?** Each world has a stated meaning, every switch falls on a sentence that changes mode and carries a subject across, and no scene changes ground without one.
- **Does the camera angle change when the claim changes kind** (front to name, top-down for layout, three-quarter for the metaphor, low for a path, macro for a gap), with at least three scales visited and the way back out shown?
- **Are objects joined by becoming** (re-form, emerge, conveyor, set-in pull-out, regroup) wherever both sides are physical, with hard cuts kept for new ideas?
- **Is every chart built from the reel's own objects** and lit by its rig, with the comparison unit as an object and the source named? Is the phone a real device that is operated, with its result leaving the screen as an object once?
- **Technique, not content:** does every lit object, material, metaphor, identity colour and chart come from this script's own subject and claim? Nothing from the reference reels' subjects, props, metaphors, wording, numbers or shot order may appear (`references/lighting-materials.md` → Technique, not content). If a choice is there because it looked good in the reference, replace it.
- **Is the real thing shown before its metaphor,** and do recurring props return identical?
- **Does every cursor action show before, during and after?** The cursor and its target are in one frame first, the target visibly flips state on the click frame, and the result appears where the click happened and is held until read. No click goes unanswered; every scroll has a reason to stop.
- **Do lists and swarms accelerate** (gaps that shrink, ≤ 5 readable steps, then one compressing run) instead of marching at a fixed stagger?
- **Is every piece of on-screen text up for its reading time** (words ÷ 3 + 0.5 s, fully settled), including the hook text, tags, the claim and the CTA keyword?
- **Is the poster frame named and actually a crafted image?**
- **Do the shot-type labels vary?** Every shot has a label (`references/reel-structure.md` → Shot types). Reassess a hold after ~4 s and keep the view when the comparison needs stable landmarks, the demo has a `[close-up]`, the result appears once as a `[big word]` at 120 px or more, at least 4 labels are used before the CTA, and there is one scale jump.
- **Does the Extras shot match the claim** (not a plain row of logos popping)?
- **Does every mass object land by its class?** Falls timed from the drop height under one gravity (`power1.in`), squash and rebound from the class and material, settles written as numbers, kicks only on medium/heavy. Does any interface element or text overshoot (it must not)?
- **repo-reel house rules (the user's, 2026-12-10):** every drop lands with the white drop dust and **no bounce** (`land <class> <material> dust`, e 0; `references/physics.md` 4b); screenshots change by moving their frames (Frame swap, tilt slide) or a container arrives by Frame drop with dust, never by sliding the picture inside a frame (`references/transitions.md`); the CTA is the kit default, with nothing added (`references/reel-structure.md` → CTA).
- **Does every interface action name its micro-interaction** (`[MI: …]`), with the cursor arriving 2–4 f early, the target answering on the press frame and the result appearing where the click happened?
- **Is the effect budget kept?** Accents rationed and matched to materials, the signature on peaks only and derived from this reel's metaphor, not copied from the last reel.
- **Does the energy line have shape?** A hook peak in 2.5 s, a valley before every E4+, normally one E5 at 55–80% (explain intentional exceptions), no 4 s dead stretch, no wall of hits, a soft CTA. Does `hits.mjs` pass?
- **Does anything stop dead?** Every landing has a 12–20 frame tail, zooms change scale by a constant ratio, digital things step and physical things ease, and the recurring hero varies its actions within the separate signature effect budget (no hero entrance used more than twice).
- **Which animation principles help this action? Omit those that work against material or tone.** Squash & stretch, anticipation, staging, straight-ahead vs pose-to-pose, follow-through & overlap, slow in/out, arcs, secondary action, timing, exaggeration, solid drawing, appeal. Each should be applied somewhere in the brief (see `references/motion-vocabulary.md` §3). If one is missing, add it where it fits; don't force it where it doesn't.
- Do the 1–3 hero moves get the full chain (anticipation → acceleration → action → overshoot → recovery → settle), while small pops stay short?
- Are eases varied with intent — elastic/bounce reserved for playful emphasis, expo for camera, back for pops, steps for mechanical — and never linear on anything that starts or stops?
- Is all key content inside the safe zones, and is every screenshot crop readable on a phone?
- Is there one sound per action, reused consistently, and does the music duck under the voice?
- Does the final second hold and breathe instead of hard-cutting?

## Scripts

- `scripts/timings.mjs <words.json | project dir>` — the voice's words with seconds and frames, grouped into phrases, pauses flagged.
- `scripts/inspect-assets.mjs <folder>` — sizes, durations, alpha, main colours and contact sheets of the assets.
- `scripts/hits.mjs … --fix` — fixes cue indexes and times, budget counts and the energy line in place, then re-checks; `--vocab` prints the words the checks understand.
- `scripts/digest.mjs` — regenerates `references/cheatsheet.md` after a change to lighting-materials, micro-interactions, camera or sound-design (`--check` says whether it's stale).
- `scripts/hits.mjs <project dir | direction.md> [--write] [--coverage]` — checks the hit list (timing against the voice, budgets, mass classes, energy) and prints the energy line; `--write` emits `script/hits.json`; `--coverage` checks a built reel against the list.

## After the brief

Offer the natural next step (e.g. building it with the user's reel pipeline) but don't start building unless asked. If the user's style puts rendering in their hands, don't render.
