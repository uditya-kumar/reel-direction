# Example briefs

These worked excerpts illustrate choices at different scales. A and B assume a custom renderer and CTA. C illustrates hit syntax and nonzero rebound in a custom pipeline. For repo-reel use the fixed CTA and dust with zero rebound. Include all scenes and hits in a production brief.

---

## Example A — llmfit (voice-locked timings)

Script: "Over 20,000 AI models, and one command tells you which ones your PC can run. So you never download a huge model that won't even load. Meet llmfit, an open-source tool. It checks your RAM, CPU and graphics card. Then it rates every model from Perfect to Too Tight, with an estimated speed. If one's too big, it tries a smaller version that still fits. It works with Ollama and LM Studio, on Windows, Mac and Linux. Comment "FIT" and I'll DM you the GitHub repo link!"

# llmfit reel — motion direction

**Format:** 1080×1920, 30 fps, 29.8 s. Timings are locked to narration.wav word timings; the voice matches Script.txt word for word.

**Assets on hand:** RamPNG / cpuPNG / gpuPNG are alpha cut-outs (hero props). llmfitDemo.gif is 1527×841 landscape, dark TUI, 29 s; text is tiny, so never show it full-frame, crop 35–50%. Useful ranges: 0–2 s full model list · 2–6 s search filtering to 4 results · 8–12 s Hardware Simulation popup · ~15 s detail/score breakdown · ~22 s Plan view (run paths, tok/s). SVGs: ollama, lm-studio, windows, macos, linux.

## 0. System
- **Core metaphor: a model has to fit.** Every model is a **model card** (rounded slab: name, GB size, fit pill). Your PC is a **slot**, a glowing open box whose opening width represents your memory. Cards that fit drop in; cards that don't hit the rim and bounce off. Every scene is a variation of this.
- **Scene plan.** A gauge can display capacity and a list can rank models. The slot makes the reason for rejection visible. Use a lit 3D bay with a fixed opening, two brushed rails and a recessed stop. Model **width** represents required memory. Keep the rear rail visible to judge clearance. The slot is a metaphor for the fit estimate. Use the actual tool output for the verdict.
- **Fit colours (llmfit's own labels):** Perfect `#3DDC84`, Good lime `#C6F432` (accent), Marginal amber `#FFB020`, Too Tight red `#FF4D4D`.
- **Motion:** interface and type calm (tags and pills blur-pop 0.3 s `E.out`, no overshoot); camera expo.out; never linear except progress bars.
- **Physics cast (G 6000 px/s²):** model card — light, plastic, squash 6%, e 0.28, settle 10 f · the slot — heavy, static (the surface: dips 2 px when a card lands) · RAM / CPU / GPU props — medium, metal, squash 2%, e 0.15, kick 2 px · OS badges — light, plastic. Interface: calm.
- **Effect budget:** glint 3 (metal props only), dust 0 (nothing here is cardboard). Signature: **the rim hit** (a card too big for the slot strikes the rim, tilts and falls out), because the claim is "fit"; used twice (7.84, 19.52).
- **Depth:** 3 card layers (sharp / 70% + blur / 40% at 50% opacity), parallax drift on holds. Cuts only on phrase starts; change something every ≤ 2.5 s.
- **Safe zones:** no key content in top 220 / bottom 420 / right 140 px. Captions at 62–70% height.
- **On-screen hook:** WHICH AI MODELS CAN YOUR PC RUN?
- **Caption keywords:** 20,000 · one command · your PC · huge · llmfit · RAM · CPU · graphics card · Perfect · Too Tight · speed · smaller · Ollama · LM Studio · FIT

## 1. Hook — 0.00–5.36 s
- **Frame 0:** model cards already raining from above on all 3 depth layers, motion-blurred. Hook text pinned top.
- **"20,000" (0.48):** giant counter (a heavy object: it lands, then counts) drops 240 px into the centre (8 f, `power1.in`), 2% squash, a 4 px camera kick, then rolls 0 → 20,000 by 1.36 (`E.outQ`, last 6 f ticking on twos); rain density follows the count until the frame is a wall.
- **"one command" (2.64–3.28):** everything freezes mid-fall. `> llmfit` types in centre, key click per letter; Enter press lands on "command" (2.88).
- **"tells you which ones" (3.28):** a scan line sweeps down the frozen wall; each card it passes flips to show its fit pill.
- **"your PC can run" (4.40–5.30):** red/amber cards drop out (power2.in), green pull into a neat column, camera pushes in 10%.
- **SFX:** rain ticks → thud → key clicks → scanner sweep → whoosh as red cards fall.

## 2. Twist — 5.36–8.40 s
- **"download a huge model" (6.08–7.36):** one oversized card `70B · 40 GB` (red outline) downloads into a dark slot; progress bar runs, a corner clock spins hours (time-lapse).
- **"won't even load" (7.52–8.40):** at 100% the card drops 180 px (7 f) and its corner hits the rim on 7.84 ("even"): the card tilts 12° around the contact point, the rim dips 2 px, and the card jams with a crack drawn across it. Red **Too Tight** stamp lands on the same frame (heavy, 2% squash, 4 px kick). Hold 0.3 s on the stuck card.
- **SFX:** download whirr → metallic clunk → denied buzz.

## 3. Meet — 8.48–11.10 s
- **"llmfit" (8.96):** cracked card dissolves to particles that reform into the **llmfit** wordmark (heavy mono, terminal-green glow); 1-frame flash at 40% on the merge.
- The slot from shot 2 slides under the wordmark, now glowing green — the problem's own object becomes the fix.
- **"open-source" (10.24):** `OPEN SOURCE` pill with GitHub mark drops 120 px onto the wordmark's shelf (light: 6 f fall, 6% squash, rebounds 34 px, settles `y 0 → −34 → 0 → −4 → 0 over 4, 4, 2, 2 f`). Faint card wall stays in the back layer.

## 4. How it works — 11.20–22.40 s
- **Scene S02 · hardware check, 11.20–18.96.** Setup A looks down 35° from horizontal, 38° vertical field of view. The PC bay spans 78% of frame width. Keep the slot centre at (46%, 48%) and the caption band clear. Before, the slot is empty, with the DIMMs left, socket behind and graphics board right. During, rack focus across the seated parts on **RAM (11.84)**, **CPU (12.48)** and **graphics card (13.28)**, 12 f each, sine.inOut. Each brings up its actual detected value with a quiet tick. On **card (13.84)** match the three values to the frontal GIF header in 8 f, expo.out. Hold the header over the next crop until readable. Keep the bay beneath it. No invented hardware scan order or summed memory figure.
- **4b "rates every model from Perfect to Too Tight":** push in on a GIF crop of Model/Score/Fit columns, rows scrolling behind. **"every model" (15.12):** lime bar runs down the Fit column. **"Perfect" (16.00):** big green PERFECT pill pops toward camera. **"Too Tight" (16.72):** red TOO TIGHT pill pops opposite; a gradient scale draws between them (green → lime → amber → red) and the pills snap to its ends.
- **4c "with an estimated speed" (17.52–18.90):** recrop to the tok/s column (or Plan view `tps=13.4`); speedometer needle swings up (`E.out`, 14 f) and ticks the last 2° on twos; no overshoot (it is an interface dial).
- **Scene S03 · fit, 18.96–22.40.** Return to A. On **too big (19.52)** the Q8 card spans both rails, visibly overhanging them. Hold the camera still. On **smaller version (20.88–21.60)** exchange variants in three stepped clicks. Keep the centre fixed as the card edges retract past the rails. On **still fits (22.00)** the Q4 card seats in the same opening, 160 px over 7 f, power1.in, soft click. Hold the visible clearance through the cut. Use verified sizes and status from the demo. This illustrates choosing another variant, never live conversion.
- **Visual review.** At phone size, hide captions and check that the first card overlaps both rails and the second clears both. If the near lip hides the gap, raise A for both attempts. Confirm the selected variant against the evidence crop. Render review pending.

## 5. Extras — 22.48–26.80 s
- **"Ollama" (22.96), "LM Studio" (23.92):** the slot becomes a hub; logo cards slide in from left/right and plug in (connector draws on, click on contact). Optional GIF crop of `Ollama: installed`.
- **"Windows" (25.12), "Mac" (25.68), "Linux" (26.24):** OS badges drop 120 px into a row (light, one rebound each), contact on each word — 0.56 s apart, so each lands on its word. On "Linux" all five logos pulse once.

## 6. CTA — 26.88–29.84 s
- **"Comment" (26.88):** every green card from the reel rushes back and stacks into giant **FIT** letters (bookends the hook rain).
- **"FIT" (27.36):** light comment box slides up, cursor clicks, `FIT` types on the word, send arrow pulses. **"GitHub" (28.72):** GitHub badge pops beside it.
- **Last 1.0 s:** breathing hold, faint slot glow. No hard cut.

## Sound bed
Music ducked to −18 dB under voice (110–120 BPM pluck/synth). One sound per action: tick = card, thud = number, click = key/plug, clunk = too big, chime = fits. Clunk and chime are never used for anything else.

## Hit list (excerpt; a full brief lists every hit)
```hits
# budget glint 3, rim hit 2
# scene S01 H01-H05
# scene S02 H06-H09
# scene S03 H10-H11
# scene S04 H12-H12
id  | t     | cue      | E | element        | move                       | spec
H01 | 0.48  | 20,000   | 4 | counter        | land heavy metal           | drop 240 px (8 f), squash 2%, kick 4 px
H02 | 1.36  | —        | 3 | counter        | count                      | lands 20,000, last 6 f on twos
H03 | 2.88  | command  | 3 | Enter key      | [MI: keycap] press         | down 2 f, up 4 f
H04 | 7.84  | even     | 4 | 70B card       | rim hit, land light plastic | drop 180 px (7 f), tilt 12° about the corner, rim dips 2 px
H05 | 8.96  | llmfit   | 4 | wordmark       | particle reform            | expo.inOut 0.6 s, 1-frame flash 40%
H06 | 11.84 | RAM | 3 | DIMMs | rack focus | 12 f
H07 | 12.48 | CPU | 3 | socket | rack focus | 12 f
H08 | 13.28 | graphics | 3 | board | rack focus | 12 f
H09 | 13.84 | card | 3 | header | match | 8 f
H10 | 19.52 | big      | 4 | Q8 card        | rim hit                    | hovers, rim flashes red
H11 | 22.00 | fits     | 5 | Q4 card        | land light plastic         | drop 160 px, contact on cue, settle 10 f
H12 | 27.36 | FIT      | 3 | comment box    | [MI: typing]               | 3 chars ending on the word
```

---

## Example B — Filee (no voice yet → estimated timings), condensed

Script: "You can now convert over 250 file formats on your PC, without uploading anything. And there's no app window. The formats pop up right at your cursor. Meet Filee, a free, open-source file converter. All you do is hold Ctrl, drag your files, and drop them on a format in the ring. It only shows formats that fit those files, like PDF, Word, MP4 or JPG. The new file lands right next to the original. And it can convert many files at once, on Windows and Linux. Comment "CONVERT" and I'll DM you the GitHub repo link!"

User's own direction to build on: colourful format tags; hook starts zoomed on one tag and slowly zooms out while many tags appear.

Highlights of how the brief handled it:
- **Script note:** flagged "it can converts" → "it can convert".
- **System:** tag = rounded pill, uppercase extension, 2 px darker stroke, soft drop shadow. Colour per format family (documents blue/red-for-PDF, images green, video purple, audio orange, archives yellow), never broken. Hero tag `.PDF` opens the hook, gets dragged in the demo, lands last in the CTA. Stagger from centre/cursor, never left→right.
- **Hook:** improved the user's idea instead of replacing it — open on an extreme macro of `.PDF` already pulling back (expo.out 2.5 s, no still first frame); tags pop in concentric rings (8 → 20 → 60 → field, ~0.15 s per ring); on "250" a counter slams behind the hero and every tag pulses once; on "on your PC" a match-zoom reveals the field is on a laptop screen; on "without uploading" a dotted upload arrow rises to a cloud, is refused (one 6 px nudge, slides back 10 f), red ✕.
- **Twist:** a generic converter window slides up, holds 0.4 s, then is sucked into the cursor (power4.in); 0.3 s hold on an empty desktop; the format ring blooms out of the cursor tip on curved paths (tags arrive calm, `E.out`, no overshoot: they are interface), ring outline draws on, camera pushes in 15%.
- **Meet:** ring orbits, accelerates, collapses into the Filee logo with a 1-frame flash; `FREE` and `OPEN SOURCE` badges drop in on their words.
- **Demo:** Ctrl keycap `[MI: keycap]` presses and stays lit through the drag; the dragged file (light, paper) `[MI: drag]` lifts 1.04, trails the cursor 2 f and tilts 8° into travel; the same ring bloom from the twist returns (recognition); magnetic hover on DOCX (1.2×, neighbours push 5 px); drop → shockwave. "Only formats that fit" shown as the ring morphing in place (purple tags flip out on rotateY 90°, green flip in) when a video vs an image is dragged; PDF / Word / MP4 / JPG each flash on the frame they're spoken. "Lands next to the original": progress ring at the cursor, the new file (light, paper) is tossed on a 90 px-high parabola into the slot beside the original: 8% squash, one 25 px rebound, settle 10 f.
- **Extras:** 10–15 files swarm into one ring with a `1 → 12 files` counter (highest energy); vertical split Windows | Linux running the ring in sync, badges popping on their words.
- **CTA:** all tags rush back to form CONVERT / orbit a comment box; keyword typed letter by letter; hero `.PDF` lands last; 1 s breathing hold.
- **Pacing checklist:** motion in first 3 frames; change ≤ every 2.5 s; every spoken format has a same-frame flash; a ≥ 0.3 s hold before each big reveal.

---

## Example C — the newer sections, excerpt (a hypothetical "tiny remote-desktop app" reel)

Shows only what the current SKILL.md adds to section 0 and the hit list. The hit list is cut down to ten rows (a full brief lists every bullet's hit), so `hits.mjs` would flag the gaps between them as dead stretches. Note how each object gets its own landing, accents follow materials, and the signature comes from the claim.

**Physics cast (G 6000 px/s²)**

| object | class | material | squash | rebound e | settle | kick |
|---|---|---|---|---|---|---|
| the rival's install crate | heavy | cardboard | 2% | 0.06 | 18 f | 5 px |
| the app's chip | light | metal | 2% (rigid) | 0.28 | 10 f | — |
| the phone | light | glass | 0 | 0.2 | 10 f | — |
| check / X tags, plates, windows, captions | interface | — | calm: blur pop, no overshoot | — | — | — |

**Effect budget:** dust 2 (cardboard landings only), glint 3 (metal and glass only), after-images 2. **Signature: the beam snaps straight** (a slack line from the chip to the phone pulls taut), because the claim is "nothing in between"; used twice, on the two peaks.

**Energy line:** `0s ▅▅▇▃▂▃▂▃▂▃▃▂▃▅▂▃▂▃▅▃▇̲▃▂▃▅▂▃▃▂▁▁ 31s` — hook peak at 2.6, valleys before 13.0 and 19.2, the E5 at 20.0 (65%), soft CTA.

```hits
# budget dust 2, glint 3, after-image 2, beam snap 2
id  | t     | cue        | E | element  | move                          | spec
H01 | 0.17  | —          | 4 | crate    | land heavy cardboard dust     | already falling at f0, contact f5, 2% squash, hop 4 px, kick 5 px, settle y 0 → −4 → 0 over 4, 8 f
H02 | 1.36  | alternative| 4 | camera   | dive                          | ×8.75 logarithmic, 14 f, lands 1.83
H03 | 2.32  | 0.4        | 2 | digits   | count                         | on twos
H04 | 2.60  | 0.4 +8f    | 4 | 0.4      | land heavy metal              | drop 200 px (8 f), 2% squash, kick 4 px
H05 | 6.80  | link,      | 3 | Copy link| [MI: button] press glint      | label → ✓ Copied on release + 2 f
H06 | 18.64 | straight   | 4 | beam     | beam snap                     | slack S → straight in 4 f, wobble 6 → 2 → 0 px over 4, 6 f
H07 | 20.00 | 120        | 5 | 120      | land heavy metal              | 3 f freeze before, drop 240 px, kick 6 px
H08 | 22.72 | server     | 4 | beam     | beam snap after-image         | queued frames shoot down
H09 | 26.96 | REMOTE     | 3 | keyword  | [MI: typing]                  | last char on the word
H10 | 29.44 | link!      | 2 | chip     | land light metal glint        | drop 120 px (6 f), rebound 34 px, settle 10 f
```

