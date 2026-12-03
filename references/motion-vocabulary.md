# Motion vocabulary

The words an animator expects in a brief: eases, durations, principles, and recipes. Names follow GSAP (the de-facto standard for HTML/HyperFrames); After Effects users map them to the same curves.

## Contents
1. Easing catalogue — what each feels like and when to use it
2. Duration table
3. The 12 principles of animation, applied
4. Stagger patterns
5. Entrance / emphasis / exit recipes
6. Text & number motion
7. Common mistakes to direct against

---

## 1. Easing catalogue

The ease carries the emotion. Choose it for what the object *is* (weight, material, mood), not for variety.

| Ease | Feel | Use for | Avoid for |
|---|---|---|---|
| `power1/sine.inOut` | gentle, breathing | idle drift, glow breathing, slow holds, loops | anything that should hit |
| `power2.out` | natural deceleration | default UI move, slides, most position moves | — |
| `power3.out` / `power4.out` | confident, snappy arrival | headline slides, panels, cards landing | soft/organic objects |
| `expo.out` | very fast start, long silky settle | **camera moves**, zoom-outs, reveals, big scale changes | small pops (too abrupt) |
| `expo.inOut` / `power4.inOut` | dramatic transfer | whip transitions, push-throughs, object moving across frame with intent | quick UI |
| `power2.in` / `power3.in` | accelerating away, gravity | **exits**, falls, things leaving frame, being sucked in | entrances (feels like it stalls) |
| `power4.in` | suction | collapse into a point / cursor / logo | — |
| `back.out(1.4–1.8)` | overshoot then settle; friendly, "pop" | **tag/pill/icon/badge entrances**, buttons, stickers | heavy objects, serious tone |
| `back.in(1.5)` | wind-up before leaving | exits with personality (anticipation) | fast cuts |
| `back.inOut` | anticipation + overshoot | swap / morph of a UI element | — |
| `elastic.out(1, 0.3–0.5)` | springy wobble, rubbery | **one hero emphasis** per section: a logo landing, a keyword stamp, a count landing, a toggle | lists, text blocks, anything repeated often — it becomes cartoony fast |
| `bounce.out` | dropped object hitting a floor | physical drops: a file landing in a folder, a card dropping into a slot, a badge falling on a shelf | sideways moves, UI (bounce only makes sense with gravity) |
| `steps(n)` | mechanical, digital, stop-motion | counters ticking, terminal typing, pixel squash, loading segments, retro/glitch | organic motion |
| `circ.out` | sharp arrival, abrupt settle | lightning-fast UI snaps, cursor snaps to target | gentle beats |
| `linear` / `none` | constant | continuous rotation, progress bars, marquee scrolls, particles | **anything that starts or stops** — it looks robotic |
| custom spring (stiffness/damping) | physical | when a sim feels better than a curve: magnetic hover, drag lag | — |

Rule of thumb: **expo for camera, back for pops, power for moves, power.in for exits, bounce for gravity, elastic once per section, steps for machines, linear only for loops.**

## 2. Duration table (at 30 fps)

| Action | Duration | Frames |
|---|---|---|
| Micro pop (tag, icon, dot) | 0.25–0.35 s | 8–10 |
| Card / panel entrance | 0.4–0.6 s | 12–18 |
| Headline / logo entrance | 0.5–0.8 s | 15–24 |
| Exit (always faster than entry) | 0.2–0.3 s | 6–9 |
| Camera push / pull | 0.8–2.5 s | 24–75 |
| Whip / smash transition | 0.15–0.3 s | 4–9 |
| Morph / match transition | 0.4–0.7 s | 12–21 |
| Hold before reveal | 0.3–0.5 s | 9–15 |
| Counter roll-up | 0.5–0.9 s | 15–27 |
| Flash frame | 1–2 frames | — |
| Final-frame breathe | ≥ 1.0 s | 30 |

Short-form runs faster than broadcast: when in doubt, cut 20% off.

## 3. The 12 principles of animation, applied to motion graphics

These are the foundation (Disney's 12 principles). A brief should apply every one of them somewhere, and name the principle when it matters to a shot. Each entry says what the principle means for reels and gives a concrete setting to write.

1. **Squash and stretch** (weight, flexibility). Stretch along the direction of travel by up to 10%, squash 6–12% on impact, and keep the volume constant (if x squashes by 10%, y grows by about 10%). Rigid objects like UI windows and hardware get 2–4% at most. Cards, tags and blobs can take the full amount.
2. **Anticipation** (prepare the action). Add a 2–4 frame wind-up opposite to the move: scale 0.95 before a pop, pull back 10 px before a launch, a cursor hesitating before a click. On a bigger scale, a 0.3–0.5 s hold or riser before a reveal is anticipation for the whole edit. Eases: `back.in`, `back.inOut`.
3. **Staging** (the main action reads clearly). Have one focal point per moment. Dim everything else (opacity 40–60%, blur 4–8 px), frame the subject in the upper-middle safe area, and never stage a key action under the captions or the Instagram UI. Give silhouettes contrast against the background.
4. **Straight ahead vs pose to pose** (how motion is built). Pose to pose is the default for motion graphics: define the key poses on the spoken hit frames and let eases fill in between (GSAP tweens and keyframes work this way). Straight ahead is for organic, unpredictable motion: particles, smoke, liquid, physics sims, scribbles drawing themselves, hand-drawn boil. In the brief, say which one a shot uses when it isn't obvious ("keys on 11.84 / 12.48 / 13.28" vs "simulated particle burst").
5. **Follow through and overlapping action** (parts move at different rates). Parts of an object arrive at different times: the card lands, its label settles 2 frames later, and its shadow 2 frames after that. A logo's letters overlap by 30–50 ms. A stopped object wobbles once (elastic or a small damped rotation). Nothing stops all at once.
6. **Slow in and slow out** (acceleration). Nothing starts or stops at full speed, which is the whole reason for eases. `power`/`expo` for moves, `sine` for breathing. `linear` only for things that never start or stop on screen.
7. **Arcs** (natural curved paths). Objects travel on slight curves, not straight lines. Tags fly out of a cursor along curved paths, dropped files arc into the folder, cameras orbit. Use motion paths or offset x/y eases (different eases on x and y create an arc).
8. **Secondary action** (supports the main move). Small actions that add to the main one without competing with it: a glow pulse when something lands, the shadow shrinking as an object lifts, a particle puff on impact, a slot rim flashing, a key press lighting up. Keep them smaller and shorter than the primary action.
9. **Timing** (duration = weight and mood). Fewer frames feel light, fast and snappy. More frames feel heavy, calm and important. Use the duration table: tags 8–10 frames, hero objects 15–24, exits faster than entrances. Contrast timings within a scene (a fast swarm and then a slow hero landing). Timing also covers the edit: every hit lands on a spoken word's frame.
10. **Exaggeration** (push it past realistic). Short-form needs bigger motion than broadcast: an overshoot of 8–15%, a 1.15–1.2× hover scale, a stamp starting at 1.6×, a crash zoom, a counter slamming in. Exaggerate the key hits only. If everything is exaggerated, nothing stands out. The tone sets the ceiling (playful allows more, finance/serious less).
11. **Solid drawing** (believable volume, form, light). Objects need consistent volume, perspective and light. Use one light direction for the whole reel and shadows that agree with it. Keep a consistent stroke weight and corner radius across the shape system, and isometric/3D props on one projection. Contact shadows sell weight, and in 3D use real materials (PBR). Don't break perspective during a move. Scale objects uniformly unless squash and stretch is intended.
12. **Appeal** (attractive and engaging). Clean, readable shapes and a limited palette tied to meaning. A charismatic hero object with a "personality" in how it moves (eager pop, heavy thud). Pleasing rhythm, generous negative space, good typography and polish (motion blur, subtle grain or glow). If a frame paused at random wouldn't look good as a still, fix it.

**Supporting craft that builds on the 12:**
- **Overshoot and settle:** the motion-graphics form of follow-through and exaggeration (`back`/`elastic`).
- **Drag and lag:** a dragged object trails its leader (the cursor) by 2–4 frames and tilts 5–10° toward travel (follow-through plus arcs).
- **Motion blur:** on anything moving more than about 40 px/frame, with a 180° shutter look. Whips need it.
- **Never fully still:** 1–2% scale drift or 2–4 px float on every hold.
- **Nothing stops dead:** every landing covers most of its distance in the first frames and settles over 12–20 more, so its speed reaches zero gently. "Stops dead" never appears in a brief; write the settle length instead.
- **No corners between moves:** when two moves follow each other, the second starts at the speed the first ends with.
- **Zooms are logarithmic:** scale changes by a constant ratio per frame (interpolate log(scale)), so a 1 → 4× zoom doesn't race at the start and crawl at the end.

**Two clocks: digital things step, physical things ease.**
- *Smooth clock (every frame):* camera, footage, light, objects with mass, cursor, windows.
- *Stepped clock (on twos/threes):* progress dots, pixel mosaics, terminal output, spinners (45° per frame), glyph scrambles, sprite cels, counters ticking.
- Put both in one shot (a stepped dot row under a smooth camera push): the contrast is what makes code-built imagery read as crafted. Never step position, scale or the camera. In the brief, say which elements run on the stepped clock.

**The signature varies when it returns.** The hero object/motif returns 3–8 times (hook, a few joins, the demo, the CTA), each time by a *different* move (it blooms, then it's dragged, then it's the thing the keyword forms around). No hero entrance or signature transition is used identically more than twice; a move and its own reverse (dive in, snap back out) count as one. Small word-hit tag pops are exempt — they are the house rhythm.

## 4. Stagger patterns

| Pattern | Reads as | Use |
|---|---|---|
| from centre outward | burst, abundance | "hundreds of X" reveals |
| from the cursor / source point | causation ("this made that") | UI popping at a click |
| radial ripple (rings) | scale, spreading | hook zoom-outs |
| random (with seed) | organic, chaotic | particle fields, rain |
| left→right / top→bottom | list, sequence, reading order | only for actual lists/steps |
| from edges inward | gathering, convergence | forming a word/logo, CTA |

Spacing: 30–50 ms per item for groups ≤ 20; for big fields stagger by ring/row (~0.1–0.15 s per ring) rather than per item. Cap the total stagger at ~0.6 s or it drags.

## 5. Recipes

**The hero move (the full action chain).** Anticipation → acceleration → primary action → overshoot → recovery → settle. Use the whole chain on the 1–3 most important moves of the reel (logo landing, the metaphor payoff, the CTA keyword), and shorter versions everywhere else. Stating every phase on every tag pop would make the brief bloated and the reel rubbery. Example for a card dropping into a slot: rises 8 px and squashes to 0.95 (3 f) → falls `power2.in` (8 f) → hits the rim of the slot (impact frame + SFX) → squashes 10% and sinks 6 px below its rest point (2 f) → springs back, stretching 4% (4 f) → settles with one small damped wobble (6 f).

**Physical behaviours to direct by name**
- *Spring motion*: physics-style easing (stiffness and damping, or `elastic.out(1, 0.4–0.6)` as a stand-in). Low damping is lively and wobbly, high damping is calm and premium. Use it for things that are dragged, hovered or flicked, because a curve can't react to the speed they're moving at.
- *Inertia & momentum*: a moving object keeps going after its driver stops. A flicked card slides on and decelerates (`power3.out`, distance in proportion to speed). A dragged file overshoots the cursor's stop point by 10–20 px and comes back. Heavy objects take longer to start and stop than light ones, and the difference is how weight reads.
- *Bounce & settle*: each bounce is about 40–50% of the height of the one before, with 2–3 bounces at most and then rest (`bounce.out`, or keyframed decaying hops). This only works with a floor or a surface to bounce off.
- *Elastic recovery*: after squash, impact or a press, the shape returns to its original form through a slight opposite overshoot (squash 10% → stretch 3% → 1). The press-and-release of a keycap or button is the classic use.
- *Magnetic snap*: when an element gets within about 40–60 px of its target it is pulled the rest of the way (`circ.out` or a stiff spring, 0.15–0.2 s), often with a tiny overshoot and a click. Pair it with magnetic hover (below) for drag-and-drop.
- *Subtle idle motion*: anything held on screen breathes. Scale 1 ↔ 1.015 or float ±3 px on a 2–3 s `sine.inOut` loop, with each element on a different phase so they don't move in sync.

**Entrances**
- *Pop*: scale 0 → 1.08 → 1, `back.out(1.7)`, 0.35 s, with 0→1 opacity in the first 40%.
- *Drop-in*: y −60 → 0, `bounce.out` 0.6 s, shadow scales from 0.6 → 1 as it lands.
- *Slide-and-settle*: x ±120 → 0, `power3.out` 0.45 s, 4–6 px motion blur.
- *Stamp*: scale 1.6 → 1, `power4.in` 0.15 s into an impact frame, then 2–3 px shake + dust/particle puff.
- *Flip-in*: rotateY 90° → 0, `back.out(1.4)` 0.4 s (good for swapping one label for another).
- *Draw-on*: stroke-dashoffset 100% → 0, `power2.inOut` 0.4–0.6 s (lines, rings, underlines, arrows).
- *Mask reveal*: clip-path/inset wipe, `expo.out` 0.5 s (text, screenshots).
- *Blur-in*: blur 12 px → 0 + scale 1.05 → 1, `power2.out` 0.5 s (premium, soft).
- *Particle reform*: particles converge to form the object, `expo.inOut` 0.6 s, flash frame on completion.

**Emphasis**
- *Pulse*: scale 1 → 1.05 → 1, `sine.inOut` 0.3 s (sync to a word or a beat).
- *Jiggle / wiggle*: rotation ±4°, 3 cycles, 0.3 s (attention, playful).
- *Shake (denial)*: x ±6 px, 4 cycles, 0.25 s, `steps` or `sine` (errors, "no").
- *Glow bloom*: glow opacity 0 → 1 → 0.6, 0.4 s.
- *Magnetic hover*: target scales 1.15–1.2, neighbours push away 4–8 px, `power2.out` 0.2 s.
- *Shockwave*: ring scale 0.5 → 2, opacity 1 → 0, `expo.out` 0.5 s on a successful drop/click.
- *Highlight sweep*: a light band slides across a surface, `power2.inOut` 0.6 s.
- *Underline / box*: draw-on under the keyword at the moment it's spoken.

**Exits** (faster than entrances)
- *Pop-out*: scale 1 → 0, `back.in(1.5)` 0.25 s.
- *Fall-away*: y +80, rotation ±10°, opacity → 0, `power2.in` 0.3 s.
- *Suck-in*: scale → 0 toward a point, `power4.in` 0.3 s.
- *Shatter / dissolve*: break into particles that drift and fade, 0.5 s.
- *Exit through the next shot*: let the transition carry the exit (preferred — saves time).

## 6. Text & number motion

- Kinetic headline: per-word (not per-letter) reveal for lines; per-letter only for 1–2 word punch text. Stagger 40–60 ms.
- Keyword hit: scale 1.15 → 1 + colour fill/box on the exact spoken frame.
- Typing: `steps(n)` per character at 25–40 ms/char, cursor blink 0.5 s period, key-click SFX per char.
- Counters: roll with `power2.out` (fast then settling) or `steps` for a mechanical odometer; land with a scale pulse + thud. Use tabular numerals so width doesn't jitter.
- Never fade body text in/out alone; pair opacity with 8–20 px movement or a mask.

## 7. Direct against these

- Everything on `back.out` — the reel feels rubbery. Vary by object.
- Elastic on more than one thing per section.
- Bounce on horizontal moves.
- Linear moves that start/stop.
- Exits as slow as entrances.
- Plain cross-dissolves between shots (lazy; use a motivated transition).
- Static holds with zero motion.
- Many things moving with equal importance (no focal point).
