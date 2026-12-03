# Example briefs

Two briefs the user approved. Match their density, specificity and the way every bullet starts with a spoken word + timestamp. Don't copy their content or metaphors.

---

## Example A — llmfit (voice-locked timings)

Script: "Over 20,000 AI models, and one command tells you which ones your PC can run. So you never download a huge model that won't even load. Meet llmfit, an open-source tool. It checks your RAM, CPU and graphics card. Then it rates every model from Perfect to Too Tight, with an estimated speed. If one's too big, it tries a smaller version that still fits. It works with Ollama and LM Studio, on Windows, Mac and Linux. Comment "FIT" and I'll DM you the GitHub repo link!"

# llmfit reel — motion direction

**Format:** 1080×1920, 30 fps, 29.8 s. Timings are locked to narration.wav word timings; the voice matches Script.txt word for word.

**Assets on hand:** RamPNG / cpuPNG / gpuPNG are alpha cut-outs (hero props). llmfitDemo.gif is 1527×841 landscape, dark TUI, 29 s; text is tiny, so never show it full-frame, crop 35–50%. Useful ranges: 0–2 s full model list · 2–6 s search filtering to 4 results · 8–12 s Hardware Simulation popup · ~15 s detail/score breakdown · ~22 s Plan view (run paths, tok/s). SVGs: ollama, lm-studio, windows, macos, linux.

## 0. System
- **Core metaphor: a model has to fit.** Every model is a **model card** (rounded slab: name, GB size, fit pill). Your PC is a **slot**, a glowing open box whose depth is your memory. Cards that fit drop in; cards that don't hit the rim and bounce off. Every scene is a variation of this.
- **Fit colours (llmfit's own labels):** Perfect `#3DDC84`, Good lime `#C6F432` (accent), Marginal amber `#FFB020`, Too Tight red `#FF4D4D`.
- **Motion:** pops back.out(1.6) 0.35 s; camera expo.out; never linear except spins and progress bars. Cards have mass: fall power2.in, land with a 6% squash, slot glows on landing; too big → hit the rim, tilt 12°, bounce out.
- **Depth:** 3 card layers (sharp / 70% + blur / 40% at 50% opacity), parallax drift on holds. Cuts only on phrase starts; change something every ≤ 2.5 s.
- **Safe zones:** no key content in top 220 / bottom 420 / right 140 px. Captions at 62–70% height.
- **On-screen hook:** WHICH AI MODELS CAN YOUR PC RUN?
- **Caption keywords:** 20,000 · one command · your PC · huge · llmfit · RAM · CPU · graphics card · Perfect · Too Tight · speed · smaller · Ollama · LM Studio · FIT

## 1. Hook — 0.00–5.36 s
- **Frame 0:** model cards already raining from above on all 3 depth layers, motion-blurred. Hook text pinned top.
- **"20,000" (0.48):** giant counter slams in centre, rolls 0 → 20,000 by 1.36; rain density follows the count until the frame is a wall. Heavy thud on land.
- **"one command" (2.64–3.28):** everything freezes mid-fall. `> llmfit` types in centre, key click per letter; Enter press lands on "command" (2.88).
- **"tells you which ones" (3.28):** a scan line sweeps down the frozen wall; each card it passes flips to show its fit pill.
- **"your PC can run" (4.40–5.30):** red/amber cards drop out (power2.in), green pull into a neat column, camera pushes in 10%.
- **SFX:** rain ticks → thud → key clicks → scanner sweep → whoosh as red cards fall.

## 2. Twist — 5.36–8.40 s
- **"download a huge model" (6.08–7.36):** one oversized card `70B · 40 GB` (red outline) downloads into a dark slot; progress bar runs, a corner clock spins hours (time-lapse).
- **"won't even load" (7.52–8.40):** at 100% the card drops, hits the rim, jams, cracks. Red **Too Tight** stamp on 7.84 ("even") with 3 px shake. Hold 0.3 s on the stuck card.
- **SFX:** download whirr → metallic clunk → denied buzz.

## 3. Meet — 8.48–11.10 s
- **"llmfit" (8.96):** cracked card dissolves to particles that reform into the **llmfit** wordmark (heavy mono, terminal-green glow); 1-frame flash at 40% on the merge.
- The slot from shot 2 slides under the wordmark, now glowing green — the problem's own object becomes the fix.
- **"open-source" (10.24):** `OPEN SOURCE` pill with GitHub mark drops in with a bounce. Faint card wall stays in the back layer.

## 4. How it works — 11.20–22.40 s
- **4a "It checks your RAM, CPU and graphics card":** camera tilts down into a dark PC bay; props rim-lit, slow 3–4° turn, floor shadow. **RAM (11.84)** → RamPNG, **CPU (12.48)** → cpuPNG, **graphics card (13.28)** → gpuPNG, each popping on its word with a scan beam and a spec chip. On "card" (13.84) they slide into a row and a crop of the real GIF header (detected CPU/RAM/GPU) slides under as proof, lime underline.
- **4b "rates every model from Perfect to Too Tight":** push in on a GIF crop of Model/Score/Fit columns, rows scrolling behind. **"every model" (15.12):** lime bar runs down the Fit column. **"Perfect" (16.00):** big green PERFECT pill pops toward camera. **"Too Tight" (16.72):** red TOO TIGHT pill pops opposite; a gradient scale draws between them (green → lime → amber → red) and the pills snap to its ends.
- **4c "with an estimated speed" (17.52–18.90):** recrop to the tok/s column (or Plan view `tps=13.4`); speedometer needle swings up with a small overshoot.
- **4d "If one's too big… still fits" (18.96–22.40) — metaphor payoff:** **"too big" (19.52):** `Q8 · 15 GB` card hovers over the slot, red bottom edge past the rim, rim flashes red. **"smaller version" (20.88–21.60):** card compresses in 3 pixel-stepped squashes (steps, mechanical click each), label ticks Q8 → Q6 → Q4 · 8 GB, outline red → amber → green. **"still fits" (22.00):** drops cleanly in, squash, green flash, PERFECT pill. Hold 0.3 s.

## 5. Extras — 22.48–26.80 s
- **"Ollama" (22.96), "LM Studio" (23.92):** the slot becomes a hub; logo cards slide in from left/right and plug in (connector draws on, click on contact). Optional GIF crop of `Ollama: installed`.
- **"Windows" (25.12), "Mac" (25.68), "Linux" (26.24):** OS badges drop in a row, one per word — 0.56 s apart, so each must land on its word. On "Linux" all five logos pulse once.

## 6. CTA — 26.88–29.84 s
- **"Comment" (26.88):** every green card from the reel rushes back and stacks into giant **FIT** letters (bookends the hook rain).
- **"FIT" (27.36):** light comment box slides up, cursor clicks, `FIT` types on the word, send arrow pulses. **"GitHub" (28.72):** GitHub badge pops beside it.
- **Last 1.0 s:** breathing hold, faint slot glow. No hard cut.

## Sound bed
Music ducked to −18 dB under voice (110–120 BPM pluck/synth). One sound per action: tick = card, thud = number, click = key/plug, clunk = too big, chime = fits. Clunk and chime are never used for anything else.

## Frame-exact checklist
Counter lands 1.36 · Enter 2.88 · TOO TIGHT stamp 7.84 · wordmark 8.96 · RAM/CPU/GPU 11.84/12.48/13.28 · Perfect/Too Tight 16.00/16.72 · fits 22.00 · Windows/Mac/Linux 25.12/25.68/26.24 · FIT typed 27.36.

---

## Example B — Filee (no voice yet → estimated timings), condensed

Script: "You can now convert over 250 file formats on your PC, without uploading anything. And there's no app window. The formats pop up right at your cursor. Meet Filee, a free, open-source file converter. All you do is hold Ctrl, drag your files, and drop them on a format in the ring. It only shows formats that fit those files, like PDF, Word, MP4 or JPG. The new file lands right next to the original. And it can convert many files at once, on Windows and Linux. Comment "CONVERT" and I'll DM you the GitHub repo link!"

User's own direction to build on: colourful format tags; hook starts zoomed on one tag and slowly zooms out while many tags appear.

Highlights of how the brief handled it:
- **Script note:** flagged "it can converts" → "it can convert".
- **System:** tag = rounded pill, uppercase extension, 2 px darker stroke, soft drop shadow. Colour per format family (documents blue/red-for-PDF, images green, video purple, audio orange, archives yellow), never broken. Hero tag `.PDF` opens the hook, gets dragged in the demo, lands last in the CTA. Stagger from centre/cursor, never left→right.
- **Hook:** improved the user's idea instead of replacing it — open on an extreme macro of `.PDF` already pulling back (expo.out 2.5 s, no still first frame); tags pop in concentric rings (8 → 20 → 60 → field, ~0.15 s per ring); on "250" a counter slams behind the hero and every tag pulses once; on "on your PC" a match-zoom reveals the field is on a laptop screen; on "without uploading" a dotted upload arrow rises to a cloud, snaps back, red ✕, 3 px shake.
- **Twist:** a generic converter window slides up, holds 0.4 s, then is sucked into the cursor (power4.in); 0.3 s hold on an empty desktop; the format ring blooms out of the cursor tip on curved paths with overshoot, ring outline draws on, camera pushes in 15%.
- **Meet:** ring orbits, accelerates, collapses into the Filee logo with a 1-frame flash; `FREE` and `OPEN SOURCE` badges drop in on their words.
- **Demo:** 3D-ish Ctrl keycap presses and stays lit through the drag; dragged file tilts 8° with ghost trail and lag; the same ring bloom from the twist returns (recognition); magnetic hover on DOCX (1.2×, neighbours push 5 px); drop → shockwave. "Only formats that fit" shown as the ring morphing in place (purple tags flip out on rotateY 90°, green flip in) when a video vs an image is dragged; PDF / Word / MP4 / JPG each flash on the frame they're spoken. "Lands next to the original": progress ring at the cursor, new file pops out and bounces into the slot beside the original.
- **Extras:** 10–15 files swarm into one ring with a `1 → 12 files` counter (highest energy); vertical split Windows | Linux running the ring in sync, badges popping on their words.
- **CTA:** all tags rush back to form CONVERT / orbit a comment box; keyword typed letter by letter; hero `.PDF` lands last; 1 s breathing hold.
- **Pacing checklist:** motion in first 3 frames; change ≤ every 2.5 s; every spoken format has a same-frame flash; a ≥ 0.3 s hold before each big reveal.
