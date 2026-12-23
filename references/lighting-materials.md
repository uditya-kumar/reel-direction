# Light, material and the object as a product shot

Read this for section 0's **light rig**, **material cast** and **ground plan**, and whenever a shot has an object the viewer should want to touch: a logo, a device, a chip, a coin, a chart, a phone.

Source: a frame-by-frame study (2026-12-11) of two reference reels the user rates for animation quality, `demo1` (a 137 s crypto-heist explainer) and `demo2` (a 63 s "why a 16 GB Mac beats a 32 GB PC" explainer). Timestamps below point into them. What they do that our briefs did not: **every hero object is lit, made of a named material, and filmed**, so the frame reads as a studio product shot that happens to explain something.

## Technique, not content (read first)

The two reels are studied for **how** they light, build and film things. Nothing they **show** is ours to reuse. Every "seen in" note and timestamp in this file is evidence that a technique works, never a shot to rebuild.

**Take:** the light rig, how a material answers light, the sheen's shape and timing, one lit subject per frame, a ground whose value means something, shadows by ground, thickness and bevels, one turn per hero, layers coming off, staged breaking, real thing before metaphor, charts built from the reel's own objects, a phone that is operated, counters, honesty lines.

**Never take:** their subjects and props (the exchange logo, the coin pile, the flag, the key plate, the signing server, the ice block, the rocket, the chip city, the courier scooters, the round table), their metaphors, their scripts or wording, their numbers and headlines, their colour codes for concepts, their shot order, their caption look or their presenter character. A brief that contains one of these as an object has copied.

**The test:** for every lit object, material, metaphor and chart in a brief, ask "does this come from *this* script's subject and claim?" The repo's own product, logo, real interface and real numbers supply the objects; the claim supplies the metaphor (SKILL.md → Process 1); the materials are picked for what they mean in this story. If the answer is "it looked good in the reference", replace it.

## Contents

1. Render tier (which of this a builder can do)
2. The light rig (one per reel)
3. Material cast (how each material answers the light)
4. The sheen (light sweep)
5. Glow and dimming: one lit subject
6. Ground plan: frame-level lighting that tells the story
7. Shadow, reflection and contact
8. Real geometry: thickness, bevels, parts, turning
9. Real object first, metaphor second
10. Charts as physical objects
11. The phone and app UI
12. The small things that add up
13. How to write it in the brief

---

## 1. Render tier

Say in section 0 which world style and which tier the reel is, because they change what the builder may draw. The **lit world** (`Style: lit world`, repo-reel DESIGN.md 0.3: rendered 3D objects on a near-black floor `#0f0f0f`–`#101010` with a soft radial lift, no grid, no hard cuts) is **lit by default**: write `Render tier: lit` unless the brief says otherwise. Its hero objects may be pre-rendered 3D images with transparent backgrounds (made in Blender, Spline or an image model, the user's choice) or the kit's lit objects. The **line world** is line by default.

| Tier | What it allows | Builder |
|---|---|---|
| **lit** | gradients on faces, bevel highlights, soft shadows, reflections, glow, sheen, blur as a pointer | `repo-reel` with its `lit.cjs` kit or rendered 3D images (DESIGN.md 0.3, 5.10), `repo-reel-3d` (real PBR), a `hyperframes` build; the default tier of the lit world |
| **line** | flat 3-tone fills and ink outlines; no gradients, shadows or glows | `repo-reel`'s line world (the default when the brief has no style or tier line) |

A **line** brief still uses sections 2, 5, 6, 8, 9, 10 and 12 of this file: one light direction decides which face is `g100` / `g300` / `g500`, one subject is lit and the rest drop to 45%, objects have thickness and parts, and charts are built from objects. It translates the rest: a sheen becomes a `glint` running along one ink edge, a shadow becomes the contact line (`physics.md` §9), a glow becomes the object's lamp lighting.

**What repo-reel's lit tier can build, so direct within it:**
- **Has:** bevelled slabs and device bodies in gold, brushed gold, steel, aluminium, gunmetal, plastic, glass, white, paper, PCB and any enamel colour (a reel may add its own material); screws, vents, recesses, printed labels, lit displays and lamps; coins and discs that turn edge-on to face; cylinder bars and glossy flat bars; an extruded hero number; a lit phone with a light UI and a touch mark; the sheen; contact by ground (pool, mirror reflection, drop shadow, studio shadow); four grounds (dark, haze, page, studio) and the ground switch; floor outline, halo, dim / rack focus. Write them in the brief by their kit names (§13 "Kit names").
- **Fixed in repo-reel, so don't direct against it:** the core rules (DESIGN.md 0.1: one subject per beat, a change every 0.5–0.8 s, no still past about 1.2 s, the hook object on screen by 0.5 s), the drop dust with no bounce on every landing, the default CTA scene with nothing added, and (a limit of the kit, not a rule) the key light from the upper-left. Everything else follows the brief: light grounds fill the whole frame and the captions turn to dark ink over them; a caption keyword box takes its concept's identity colour; page, accent and type are the house defaults only where the brief is silent. A light ground covers the scene-progress bars while it is up.
- **Not in the kit yet** (each is built new in that reel's project, or logged as a deviation; say so in the brief when you direct one): an object that turns in 3D other than a disc (a laptop flipping), re-form into grains, shatter-away, tilt-extrude from plan to three-quarter, a vortex, ice or cloth materials.

## 2. The light rig

One rig for the whole reel, written once in section 0 and never changed mid-reel (a change of rig reads as a different video).

- **Key:** upper-left, about 45° above the object, in front of it. Every face that looks up or left is the brightest, every face that looks down or right is the darkest. Both demos hold this for their whole length: the gold logo's upper-left arms are near-white while its lower-right arms are deep amber (demo1 0.0 s); the Ethereum crystal's upper-left facet is white, its right facets charcoal (demo1 78.0 s); the building roofs are lit and their right walls are in shade (demo2 10.0 s).
- **Fill:** low, from the opposite side, 20–30% of the key, so shade faces keep detail and never go to pure black.
- **Rim:** a thin bright line on the top and left edges of every bevel, and a dark line on the bottom and right edges. This single pair of lines is what makes a flat rectangle read as a machined plate (demo1's key plate, 33.5 s).
- **Practical lights** are the lights that belong to the object: a screen, an LED, lit windows, a digit display. They are the only saturated light in a frame, and they are how the reel points (section 5).
- **Colour temperature follows the story.** Demo1's hook is warm (gold haze behind the logo, 0.0–2.0 s), its machine scenes are neutral grey, its "frozen" scene is cold cyan-white (117–120 s). One temperature per scene; a change of temperature is a story beat.

Write it as one line: `Light rig: key upper-left 45°, warm; fill right 25%; rim on top/left bevels; practicals = screens and lamps only.`

## 3. Material cast

The physics cast (`physics.md` §3–4) says how an object lands. The **material cast** says how it looks under the rig. One table in section 0, one row per hero object, no more than 5–6 materials in a reel and each with one job.

| Material | Under the key light | Detail that sells it | Seen in |
|---|---|---|---|
| **brushed metal** (gold, steel, aluminium) | a broad highlight that follows the brush direction; brightness changes face by face, not smoothly | fine parallel brush lines, a bevelled edge with its own bright line, screws or rivets at the corners | demo1 logo 0.0 s, Ethereum crystal 78 s |
| **polished metal** | soft bright and dark bands that slide across the surface as it (or the camera) moves: it shows the room, not itself | rounded bevels, no texture | demo1 CTA logo 133.8–136 s (the bands drift for the whole hold) |
| **anodised / gunmetal** (servers, plates, laptops) | a vertical gradient, lighter at the top, with the rim pair on every edge | recessed panels with an inner shadow under their top-left lip, vents, engraved small caps, a sticker | demo1 key plate 33.5 s, signing server 21.9 s |
| **glass / screen** | dark and almost flat until the sheen crosses it; emits its own content | content sits 1–2 px behind the bezel; a faint diagonal reflection | demo2 laptop screens 0.2 s, demo1 key-plate glass 20.7 s |
| **coin / enamel** | a metal rim catching the key, a matte coloured face, an embossed mark with its own tiny highlight and shadow | visible thickness with a reeded edge; a different colour per kind | demo1 pile 2.3 s, big USDT coin 116 s |
| **PCB and silicon** | matte solder mask (blue or green), bright gold pads and traces, silk-screen text | real part numbers, a QR label, capacitors as small beige blocks | demo2 board 6.9 s, chip package 28–34 s |
| **plated lid** (memory, heat spreader) | a speckled gold or nickel face with etched serials that only show in the highlight | a corner dot, a soft outer glow when it is the subject | demo2 37.3 s |
| **ice / frost** | translucent, cyan-white, bright rim, the object inside is paler and slightly offset | frost crystals that grow across the surface, frost creeping on the floor | demo1 117.5–120 s |
| **cloth** | soft folds, light on the crest, shade in the trough, always moving | a pole or edge it hangs from | demo1 flag 2.2 s |
| **paper** | flat, warm off-white, a 1-step shadow under one edge | real text at reading size | demo2 document 42.5 s |
| **emissive** (windows, LEDs, digits) | does not take light; it is light | a grid of cells with some dark ones, so it looks inhabited | demo2 building windows 10 s |

Rules:
- **Different materials must answer the light differently in the same frame.** That contrast is the quality. Demo1's signing server (21.9 s) shows five at once: gunmetal body, black glass window, green digits, a gold mark, a white sticker.
- **Two-material objects read richer than one:** a bright material mounted on a dark one has something to shine against (the reference's hook object is polished plates on a dark frame).
- **A material never changes** for an object once set, in any shot or scale (the reference's recurring prop is the same drawing at 20 s, 33 s, 48 s and 128 s).
- **The material belongs to this reel's story.** Ask what the object *is* in the script (precious, secure, fragile, fast, cheap, official) and pick the material that says it. The table above is a list of how materials behave, not a palette to choose from by looks; a material with no reason in the script is decoration.

## 4. The sheen (light sweep)

A narrow band of light that crosses a glossy face once. It is the reels' most-used accent and the cheapest way to say "this is a real surface, look here".

- **Shape:** a soft-edged white band 15–20% of the face's width, tilted 20–25° from vertical, at 35–50% opacity, **clipped to the one face it crosses** (the screen, the plate glass, the chip lid), never over the bezel, the background or text beside the object.
- **Motion:** left to right (the same way as the key light travels), across the whole face in **6–10 frames**, `power1.inOut`. One pass. No loop, no return.
- **When:** 2–6 frames after the object settles, or on the word that names it. Demo2's hook hands the eye along with three sweeps in the order the voice names things: the Mac's screen (0.13–0.40 s), the PC's screen (0.93–1.13 s), the chip badge (1.33 s). Demo1 sweeps the key plate on "secret key" (20.66–20.80 s) and again on "nobody stole a private key" (128.5 s), and the chip die on "It's called" (28.33–28.53 s).
- **Only on glossy faces:** glass, polished and plated metal, a glossy card. Never on matte plastic, paper, PCB or cloth.
- **Budget:** an accent (`motion-vocabulary.md` §8). One sheen per hero object per appearance, never two objects sweeping at once, about one per 5–8 s at most. Name it `sheen` in the hit list.
- **A sheen is not a transition.** The transition's light leak crosses the whole frame; a sheen stays inside one face.

Its slow cousin is the **drifting reflection**: on a polished object that holds for more than a second, the bright bands slide a few percent over the whole hold (demo1 CTA logo). Use it instead of a creeping camera to keep a hero hold alive.

## 5. Glow and dimming: one lit subject

In every frame one thing is lit and the rest sit back. The reels do it three ways, usually two at once:

1. **Its practical light turns on.** The named building's windows light in its colour while the others go grey (demo2 10.0 s processor purple, 14.0 s graphics green, 16.0 s RAM yellow).
2. **Everything else dims and blurs.** The coins behind the clock drop to about half brightness and 6–8 px blur as the clock rises (demo1 3.0–3.4 s); the other buildings darken when one is named.
3. **The frame's edges fall off.** The 3D scene fades to black at its edges with a soft vignette, so the subject is also the brightest area.

Rules:
- **No floor outline.** Never draw a coloured ring or outline on the ground round a subject. Light the subject with its own lamp, display or windows, or dim the rest.
- **Glow is identity colour, used as a pointer.** Each concept in this reel's script gets one colour for the whole reel, taken from the product's own palette or the house data palette (never the reference's codes), and that colour appears on its object, its label and **the caption keyword box when its word is spoken**. The viewer learns the code in one shot.
- **One glow at a time.** When the subject changes, the old glow dims over 6–8 f as the new one rises. Two glowing things mean the frame has no subject.
- **Glow is soft and small:** 10–24 px, 25–40% opacity, on dark grounds only. On a light ground the pointer is a shadow and a colour fill, not a glow.
- **Counts as house rhythm, not an accent,** because it is how the reel points. The sheen is the accent.

## 6. Ground plan: frame-level lighting that tells the story

The background's value is a story signal, decided for the whole reel before any shot.

- **Two worlds.** Demo1 runs on two grounds: **near-black** for the attack and the mystery (the hook, the hacked laptop, the signature maths, the theft) and **white studio** for "how it normally works" (your withdrawal, the wallet, the signing system, what the company can freeze). It switches eight times in 137 s, each time on a sentence that changes mode ("So how do you move that much money…", "Binance keeps private keys…", "this one may also have…"). The viewer always knows which kind of sentence they are in.
- **The switch is a join, not a cut.** The subject stays exactly where it is and keeps its look while the ground passes through mid-grey in 3–4 frames (demo1 20.9–21.1 s: the key plate holds, the page goes from black to white, and the camera pulls out to show the plate was set in the server's face). Everything else that belonged to the old world blurs and fades in the same 3–4 frames.
- **Dark ground:** not flat black. A radial lift behind the subject (about `#1a1a1a` at the centre to `#0a0a0a` at the edges) and a grid at 3–4% opacity, so the frame has a floor and a centre.
- **Light ground:** off-white with the same faint grid for diagram scenes; for an object scene, a **studio sweep**: a soft horizon line at about 60% height, the floor a touch darker than the wall, objects reflected in it (demo1 113–124 s).
- **Hook ground:** the most atmospheric frame of the reel: a coloured haze behind the hero in its own colour, a glossy floor with the hero's reflection fading out, particles in the air (demo1 0.0–2.3 s).
- **One ground per scene.** A scene never changes ground without a subject carried across it (`transitions.md` → Join test, rule 4).

Write it as a `Ground plan` line in section 0: the worlds, what each means, and the timestamps of every switch.

## 7. Shadow, reflection and contact

How an object meets its ground depends on the ground.

| Ground | Contact |
|---|---|
| dark, glossy floor (hook, hero shots) | a mirrored reflection under the object at 25–35% opacity fading to 0 within about one object-height, plus a soft pool of the object's own colour on the floor |
| dark, flat page (diagrams) | no shadow; a 1–2 px lighter edge on the top and left, the object's glow if it is the subject |
| white studio | a soft contact shadow directly under (tight, 30–40% black) plus a wider, fainter one offset down-right (away from the key), and a faint floor reflection |
| white page (diagram) | one soft drop shadow down-right, 24–40 px blur, 15–20% black (demo1 key plate 33.5 s, phone 27.5 s) |

- The shadow is **offset away from the key** (down-right), the same amount for every object in the reel.
- It **tightens and darkens as the object comes down** and widens as it lifts (`physics.md` §9). A pile grows its shadow as it grows.
- **Things in a pile shade each other:** a dark crescent where one coin sits on another. Without it a pile is a sticker sheet.
- Extruded type gets the same treatment as an object: demo1's `$6.3B` is gold, bevelled, rises out of the floor and is reflected in it (2.1–2.3 s).

## 8. Real geometry: thickness, bevels, parts, turning

- **Everything has thickness.** A coin shows its edge. A chip is a slab with a lid. A plate has a frame and a recess. A bar is a cylinder with a cap. If an object has no visible side at some point in the reel, it is a picture of the object.
- **Bevel every edge** that catches light (2–4 px at 1080 wide): that is where the rim pair lives.
- **Parts a real one would have:** screws, vents, a seam, a status display, port labels (`IN` / `OUT`), a sticker, a serial. Demo1's signing server has all of these and it is on screen for half the reel; the detail is what lets it hold.
- **Turn it once.** Each hero object gets one move that proves it is 3D, on the word that needs it:
  - a coin **stands on its edge and turns to face** (edge-on sliver → full disc over 10–12 f, thickness visible on the way; demo1 115.0–116.9 s, 120.5–121.5 s);
  - a laptop **closes, tips to a top view and flips onto its back** (lid shut 5.0–5.2 s, top view 5.3 s, flip about the long axis 5.5–5.7 s; demo2), showing a real underside with screws and vents;
  - a crystal **rotates slowly** so each facet's brightness changes as it passes the key (demo1 78.0–79.0 s).
- **As it turns, the light stays put.** Faces brighten as they come round to the upper-left and darken as they leave. This is the difference between rotating an object and rotating a picture.
- **Layers come off one at a time.** Demo2 opens the laptop as a cutaway: the cover fades to an X-ray (6.2–6.6 s), then the heat pipes and fans leave (6.6–6.9 s), leaving the board. Each layer is 6–10 f; the viewer sees there *were* layers.
- **Breaking has stages:** fracture lines first (4–6 f), then pieces separate with dust from the cracks, then the pieces fall or re-form (demo1 logo 1.0–1.8 s; demo2 board 27.3–27.9 s, where the pieces tumble away and the chip stays).

## 9. Real object first, metaphor second

Both reels show the **real thing, then turn it into the metaphor in place**, so the metaphor never needs explaining. The technique is the order and the in-place change. The metaphors below are theirs: ours comes from this script's claim (SKILL.md → Process 1) and starts from the repo's own real thing (its interface, its file, its device, its logo).

- Demo2: the real processor, graphics chip and memory on the real board (7.0 s) **extrude upward into office buildings** as the camera tilts (7.8–8.5 s). Each building keeps the chip's real top as its roof and gets a callout with the real part name, then its role (`PROCESSOR / Core Ultra 7 255HX / the brain`). The data bus becomes a road with courier scooters; the shared memory becomes a round table the two chips sit at (40.0–41.5 s).
- Demo1: "freeze" is an actual block of ice forming round the coins (117.0–118.5 s); "a pile of money" is a pile; the signing system is one machine with an `IN` and an `OUT`.
- **Callouts build with the voice:** line 1 the category in small caps, line 2 the real name, line 3 the metaphor role, each line appearing on its word.
- **Recurring props stay identical.** The key plate, the pile and the server each return four to six times in demo1, always the same drawing. The viewer recognises them in a frame; that is what makes a 137 s reel followable.

## 10. Charts as physical objects

A chart is a prop built from the reel's own objects, lit by the reel's rig.

- **The data becomes the bar.** Build the bar from whatever this reel is counting (its files, its tokens, its devices, its stars), so the chart needs no legend. Their example, demo1 15.5–16.9 s: ten chain coins sit on a hub diagram; the diagram's lines retract, the coins fly into a **gold cylinder** and stack inside it as its segments, largest at the bottom. The bar is not *about* the coins; it is made of them.
- **The unit of comparison is an object too:** stack the thing being compared against, one unit at a time, with a stepping multiplier. Their example: beside the cylinder, navy `BYBIT $1.5B` blocks stack one at a time while a counter steps `×2 → ×3 → ×4`. "Four times the old record" is four blocks tall.
- **Cylinder bar recipe** (the shading is the learning; colour and material come from this reel's cast): a vertical highlight strip at about 30% from the left edge, falling off to a darker tone at both sides (cylindrical shading); an elliptical top cap one step lighter; a darker contact ellipse at the base; faint segment lines where values join; the value label sits on top, outside the bar.
- **Flat bar recipe** (demo2 54.5–57.5 s): a rounded bar with a lighter band along its top third (a glossy pill), its colour the subject's identity colour; the loser's bar red and shorter. Bars grow left to right with their numbers counting on twos, then a boxed `2.6×` lands across the gap with a ring pulling the eye to it.
- **Light and occlusion:** every bar takes the rig (rim on top and left), throws the reel's shadow on its ground, and darkens slightly where it meets the floor.
- **A race beats a chart for the hook.** Demo2 opens on two laptops whose progress counters run at different speeds (`100%` green against `61%` red at 4.5 s). Same information as two bars, but it is two objects doing something.
- **Other chart forms seen:** a ring gauge filling red as a clock counts (demo1 3.0–4.0 s); a timeline with article cards dropping onto their years (4.5–7.5 s); a number line with a sliding window and a "safety margin" bracket (83–104 s); a running total counting up over a photo (7.8–9.0 s).
- **Always:** the real source or model name on the chart (`LocalScore · Qwen2.5 14B · generation tokens/s`), and a note line when something is illustrative.

## 11. The phone and app UI

- **The device is an object:** black bezel with rounded corners, the island, a real status bar (`9:41`, signal, battery), a home bar, the soft down-right shadow on a light ground (demo1 27.0 s). It arrives and leaves as a mass object (`light, glass`).
- **The UI inside is the product's real screen** in its light theme, at reading size, with real field names and values. No grey placeholder blocks.
- **It is operated, not shown:** the amount types in character by character (`0.001` → `0.00124 BTC`, 28.0–28.5 s), the address fills, and only then the button changes from pale (disabled) to solid (enabled) (29.5 s). The tap shows a grey touch circle on the button (57.0 s). Every state change follows `micro-interactions.md`.
- **The result leaves the screen as an object.** Whatever the product's main action produces (a file, a card, a message, a download) comes out of the device as this reel's own object and joins the story world. Use it once. Their example: after the tap, a coin drops out of the bottom of the phone onto the pile (demo1 30.2–30.8 s).
- **Later states are the same phone:** when the story returns to the app, it is the same device with a changed state and a leader-line label naming the change (demo1 125.5 s). One device, several states over the reel.
- **Phone beside the machine:** when the UI talks to something, the phone sits beside that object and a thin line joins them, with the request appearing as a small card on the line (57–60 s).

## 12. The small things that add up

- **Something numeric is always ticking:** percentages, a dollar total, a digit count under the key (`00 → 78 digits`), block numbers. A counter is the cheapest life a hold can have, and it counts on twos.
- **Depth of field is used as a pointer:** when a new subject arrives in front, what is behind blurs 6–8 px and dims; when the camera goes to one of two piles, the other blurs (demo1 113.5–114.5 s).
- **Blur-in for text and fast exits:** a caption word arrives over 2–3 f from an 8 px blur; outgoing scene content blurs and fades in 3 f while the ground changes (demo1 53.2–53.6 s).
- **Honesty lines** in small grey type at the bottom of the object area, saying what is illustrative, sampled or sped up in *this* frame (theirs read `Illustrative`, `Real withdrawals, sped up`). They make the real numbers above them believable. Write ours from our own facts.
- **Evidence is shown as the real page:** a real headline card with the key number underlined in yellow as it is spoken (demo1 4.5–7.5 s, 12.5–14.5 s).
- **Particles belong to an event** and are made of the object's own material (dust from a crack, grains from something crumbling, frost from something freezing). None float about for atmosphere after the hook.
- **Motion blur on the fastest frames only:** the coin vortex (demo1 132.0–133.2 s), a whip, a tumbling coin. Sharp the moment it rests.

## 13. How to write it in the brief

Section 0 gains four lines and one table:

```
- **Render tier:** lit (repo-reel-3d) | line (repo-reel)
- **Light rig:** key upper-left 45°, <warm|neutral|cold>; fill right 25%; rim on top/left bevels; practicals = <which lights belong to objects>
- **Ground plan:** dark = <what it means>, light = <what it means>; switches at <t, t, t>, each carried by <subject>
- **Identity colours:** <concept> <hex> (object, label, caption box) …
- **Material cast**

| object | material | under the key | detail | its light | its turn |
|---|---|---|---|---|---|
| <the product's hero object> | <material chosen for what it means here> | <how it takes the key> | <2–3 real parts> | <its own lamp / screen, or —> | <its one turn, frames> |
| <the device the product runs on> | <shell + screen> | sheen on its word | <ports, seams> | screen | — |
| <the thing being counted> | <material> | <response> | <thickness, edge> | — | <turn> |
```

Fill every row from this reel's script and assets (see *Technique, not content* at the top). In shots, name the light event like any other move: `sheen L→R 8 f on the screen`, `windows light purple, others to 45%`, `desk lamp lights 10 f`, `ground black → white 4 f, plate held`, `rack focus: pile to 7 px blur`. In the hit list the moves are `sheen`, `light`, `dim`, `ground switch`, `rack focus`, `turn`.
### Kit names (repo-reel lit tier: write these tokens exactly)

When the brief goes to repo-reel's lit tier, section 0 uses the kit's own names, so the builder copies them into code without translating. The meaning of each material (what it stands for, glossy or matte, its dark-ground pool colour) is in repo-reel `DESIGN.md` 5.10 "Material meanings"; pick from there and do not restate the look (no gradients or hex for kit materials).

| column / line | write exactly | builder reads it as |
|---|---|---|
| `material` | `gold` · `goldBrushed` · `steel` · `aluminium` · `gunmetal` · `plastic` · `glass` · `white` · `paper` · `pcb` · `enamel(#hex)` | `M.MAT.<name>` / `M.enamel("#hex")` |
| `material` (reel's own) | `mat:<name> = glossy or matte, <base hex>` (e.g. `mat:slate = matte, #3a3f48`) | a `{ mats: { <name> } }` entry in that project |
| `material` (not there yet) | `ghost` | outline layer under a lit copy |
| `under the key` | `sheen <word>` on glossy ones, `matte` on the rest | `M.sheen` on that word; none on matte |
| `detail` | `screws4` · `vents <n>` · `recess` · `engrave "<TEXT>"` · `lcd` · `lamp <#hex>` | the `M.*` part of the same name |
| `its light` | `lamp <#hex>` · `halo` · `lcd` · `—` | `M.lampOn` · `M.halo` · `M.lcd` |
| `Ground plan` | `dark` · `haze` · `page` · `studio` | `M.ground(<name>)` / `ground: "<name>"` on each object |
| `pool` (dark ground) | the hex from the meaning table, or the identity colour | `pool: "#hex"` |
| object form | `slab` · `coin` · `phone` · `cyl` · `bar` · `word3d "<TEXT>"` (a hero number or one word) | `M.slab` / `M.coin` / `M.phone` / `M.cyl` / `M.bar` / `M.word3d` |

The physics cast's `material` column keeps `physics.md` §4's names, because it says how a thing lands, not how it looks: `gold` `goldBrushed` `steel` `aluminium` `gunmetal` `pcb` → **metal**; `glass` → **glass / screen**; `plastic` → **plastic**; `paper` `white` (a card) → **cardboard / paper**; `enamel` → metal for a coin or plate, plastic for a block. Write both columns for the same object with these pairs and never a third word.

A material outside the table (ice, cloth, a plated lid) is not in the kit: write it as `mat:<name>` with its look in words and log it in the brief as built new.
