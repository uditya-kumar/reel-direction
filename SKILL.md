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

1. **Find the moat and the metaphor.** What's the one claim? What physical/visual idea makes it obvious without words? Pick one hero object that appears in the hook, gets used in the demo and returns in the CTA (bookending).
2. **Build the system** (section 0 of the brief): colour language tied to meaning (e.g. fit status, file family), shape language, motion language (default entrance/exit/emphasis eases + durations), depth layers, sound palette (one sound per action, reused).
3. **Map beats to timestamps.** Split the script into its sections (Hook / Twist / Meet / How it works / Extras / CTA, or whatever the script uses). For each, list the key words with timestamps — those are your hit points.
4. **Direct each shot.** For every hit point: the visual event, ease, duration, stagger, camera, transition in/out, SFX. Read `references/motion-vocabulary.md`, `references/transitions.md`, `references/camera.md` and `references/sound-design.md` for the vocabulary and the rules of when each tool is right — pick deliberately; variety for its own sake is noise. Every cursor action follows *Clarity of action*, every list or swarm follows *Escalation*, and the Extras section gets its shot from the claim table (all in `references/reel-structure.md`). Fill the join table from the *Join test* in `references/transitions.md`.
5. **Self-review like a director** (see the checklist below) and fix the brief before handing it over.

For the beat-by-beat retention logic of short-form (what the first 0.5 s must do, where holds go, how CTAs land) read `references/reel-structure.md`. For two complete briefs at the expected quality level, read `references/examples.md` — match their density and specificity, not their content.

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
- Colour language (hex + meaning)
- Motion language (entrance / exit / emphasis / camera eases + durations; stagger rules), plus how the 12 animation principles apply to this reel's objects: how much squash & stretch, what anticipation looks like, how far exaggeration goes for this tone, and one light direction for solid drawing
- Depth layers + parallax
- Safe zones + caption placement + caption keywords
- On-screen hook text (with its reading time: words ÷ 3 + 0.5 s)
- **Poster frame:** the one frame (timestamp) that works as the reel's cover and grid thumbnail. It is a crafted image (the hero object lit and big, a real contrast of scale, the product's result at full size), never a centred line of text. Animators build it first.
- **Extras shot:** the claim type (works everywhere / speed / quantity / precision / transformation) and the matching shot from `references/reel-structure.md` → Extras

## 1. <Section> — <start>–<end> s
*"<spoken line>"*
- **"<word>" (<t> s) [shot type]:** <what happens> — <ease, duration, stagger> — <camera> — <SFX>
- Transition out: <type, duration, what it matches on>

… one block per section …

## Join table
| time | last subject of A | first subject of B | what is carried | class | covered at switch? |
|---|---|---|---|---|---|
One row per section seam (rules: `references/transitions.md` → Join test).

## Sound bed
Music (BPM, ducking), the SFX palette (one sound per action), silence moments.

## Frame-exact checklist
A short list of the hits an animator must land on the frame, with timestamps.
```

Write in plain, direct sentences. Bold the spoken word + timestamp at the start of each bullet so the animator can scan by time. Give numbers (px, %, degrees, seconds, dB, hex). Keep each bullet to what the animator needs; skip film-school theory in the output.

## Director's self-review (do this before answering)

- Does frame 0 already move, and does the on-screen text state the claim within the first second?
- Is there a visual change at least every 2.5 s, and a 0.3 s+ hold before each big reveal?
- Does every named thing (a format, a spec, a platform, a keyword) get a visual hit on the frame it's spoken?
- Is the metaphor reused in the demo and paid off later, and does the hero object return in the CTA?
- Does every transition have a reason (a match on shape, colour, motion direction or the metaphor), or is it a random wipe?
- **Does the join table pass?** Each carried thing is the subject of A's last frame and at least ~1/6 of the frame tall (a dot, chip or small tag is a token: carry something bigger or make it a hard cut on a phrase start). The whole frame is covered at the switch, the ground never changes before the object, and no three joins in a row are the same class.
- **Does every cursor action show before, during and after?** The cursor and its target are in one frame first, the target visibly flips state on the click frame, and the result appears where the click happened and is held until read. No click goes unanswered; every scroll has a reason to stop.
- **Do lists and swarms accelerate** (gaps that shrink, ≤ 5 readable steps, then one compressing run) instead of marching at a fixed stagger?
- **Is every piece of on-screen text up for its reading time** (words ÷ 3 + 0.5 s, fully settled), including the hook text, tags, the claim and the CTA keyword?
- **Is the poster frame named and actually a crafted image?**
- **Do the shot-type labels vary?** Every shot has a label (`references/reel-structure.md` → Shot types). No label runs over ~4 s, the demo has a `[close-up]`, the result appears once as a `[big word]` at 120 px or more, at least 4 labels are used before the CTA, and there is one scale jump.
- **Does the Extras shot match the claim** (not a plain row of logos popping)?
- **Does anything stop dead?** Every landing has a 12–20 frame tail, zooms change scale by a constant ratio, digital things step and physical things ease, and the signature returns 3–8 times by a different move each time (no hero entrance used more than twice).
- **Do the 12 principles of animation all show up?** Squash & stretch, anticipation, staging, straight-ahead vs pose-to-pose, follow-through & overlap, slow in/out, arcs, secondary action, timing, exaggeration, solid drawing, appeal. Each should be applied somewhere in the brief (see `references/motion-vocabulary.md` §3). If one is missing, add it where it fits; don't force it where it doesn't.
- Do the 1–3 hero moves get the full chain (anticipation → acceleration → action → overshoot → recovery → settle), while small pops stay short?
- Are eases varied with intent — elastic/bounce reserved for playful emphasis, expo for camera, back for pops, steps for mechanical — and never linear on anything that starts or stops?
- Is all key content inside the safe zones, and is every screenshot crop readable on a phone?
- Is there one sound per action, reused consistently, and does the music duck under the voice?
- Does the final second hold and breathe instead of hard-cutting?

## After the brief

Offer the natural next step (e.g. building it with the user's reel pipeline) but don't start building unless asked. If the user's style puts rendering in their hands, don't render.
