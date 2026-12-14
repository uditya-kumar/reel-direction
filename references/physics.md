# Physics, weight and material

Natural motion comes from one rule: **the timing of a move follows from what the object weighs and what it is made of.** The brief states each hero object's mass class and material once (section 0) and every landing, throw, drag and impact follows from it. Never write "lands with a 3% squash and a 14-frame settle" for every object in the reel: a crate and a chip must not land the same way.

## Contents
1. The overshoot policy (what may rebound, what stays calm)
2. One gravity for the reel
3. Mass classes
4. Materials
5. The impact chain (the frames around a contact)
6. Throws, arcs, spin and tilt
7. Drag, momentum and handoffs
8. Writing settles as numbers
9. Contact marks and shadows

---

## 1. The overshoot policy

Two families of motion, never mixed on one element:

| Family | What belongs | How it moves |
|---|---|---|
| **Mass objects** | anything that falls, is thrown, dropped, slammed, flicked, stacked, knocked or dragged as a physical thing: props, cubes, crates, devices, logo tiles used as objects, file icons being dropped, a big number that slams down | physics: gravity timing, squash on contact, a rebound whose height comes from the material, a damped settle. **Overshoot is allowed here**, because it comes from the collision, not from an ease |
| **Interface and type** | UI windows acting as interface, buttons, toggles, captions, labels, plates, tags that *appear* on a word, kinetic type, the camera | calm: no overshoot, the house ease set (repo-reel's `E.out` / `E.outQ` / `E.inOut` / `E.in`). Feedback is a press-and-release (`references/micro-interactions.md`), never a spring |

The deciding question is **how it arrives, not what it is.** A tag that pops in on its word is interface; the same tag knocked off a shelf is a mass object. A window that opens is interface; a laptop that is set down is a mass object.

What stays banned in repo-reel even for mass objects: GSAP's `elastic` and `bounce` preset eases (their timing ignores gravity and height, so they read as cartoon), continuous shakes, spins, and rotation entrances. Rebounds are written with the physics below (repo-reel's `land()` helper), and the only camera reaction is the single damped **kick** (section 5). Other pipelines (repo-reel-3d, paper-reel, explainer-reel) follow their own house rules; the physics here still applies wherever they allow mass.

## 2. One gravity for the reel

Everything that falls in a reel falls under the same gravity, or the world feels fake. The default is **G = 6000 px/s²** at 1080×1920 (tuned so a short drop reads snappy on a phone). Fall time is `t = √(2h / G)`:

| Drop height | Fall time | Frames @30 |
|---|---|---|
| 40 px | 0.12 s | 3–4 |
| 120 px | 0.20 s | 6 |
| 240 px | 0.28 s | 8–9 |
| 480 px | 0.40 s | 12 |
| 960 px (from above the frame) | 0.57 s | 17 |

- A fall is `power1.in` on y (quadratic: the exact curve of constant gravity). A rise after a rebound is `power1.out`. Never `power2/3.in` for a fall: it accelerates later than gravity does and reads as "pulled", not "dropped".
- Bigger objects are **not** slower to fall. They are slower to start (anticipation) and slower to settle. Same G for a chip and a crate.
- In the brief, give the drop height and let the duration follow: "drops 240 px (8 f)".
- A reel with a slow, dreamy tone may set G lower (3000) for the whole reel; say so in section 0. Never change G per object.

## 3. Mass classes

Give every hero object and every object that lands a class in section 0.

| Class | Typical objects | Anticipation | Squash on contact | Rebound (height ratio e) | Bounces | Settle | Drag lag | Camera kick |
|---|---|---|---|---|---|---|---|---|
| **feather** | paper, a sticker, a leaf, a particle, a confetti chip | 0–1 f | none | — (no rebound) | 0 | drifts the last 30% with a ±6–10 px sway, 2 cycles | 1 f | none |
| **light** | a card, a file icon, a small cube or chip, a phone, a logo tile used as an object | 2–3 f | 6–8% | 0.25–0.32 | 1–2 | 10–12 f | 2 f | none |
| **medium** | a laptop, a router, a book, a small box, a window thrown as an object | 3–4 f | 3–5% | 0.12–0.18 | 1 | 12–16 f | 3 f | 2 px |
| **heavy** | a crate, a server rack, a tower of blocks, a slammed big number, an anvil-like hero | 4–6 f | 2–3% | ≤ 0.08 (a 2–6 px hop, or none) | 0–1 | 16–20 f | 4 f | 4–6 px |

- **Rebound height = drop height × e.** A light card dropped 240 px rebounds 60–75 px; a heavy crate dropped 240 px hops 5–19 px or not at all. A second rebound uses e again on the first rebound's height; stop when it would be under 3 px.
- **Squash keeps volume:** scaleY 1 − s, scaleX 1 + s (about), origin at the contact point. Maximum squash on the frame after contact, released over the rebound.
- **Stretch in flight:** along the direction of travel, about half the class's squash, growing as speed grows (so most of it on the last frames of a fall).
- **Rigid caps everything:** a rigid material (section 4) takes at most 2–3% squash, whatever its class.
- **Weight reads from contrast.** If one heavy object is in the reel, put a light object near it at some point: the difference in their landings is what sells both.

## 4. Materials

Material decides squash, surface behaviour, what the contact looks like and what it would sound like (for the later sound pass).

| Material | Squash | On contact | Moving | Would sound like |
|---|---|---|---|---|
| **metal** (chips, hardware, keys) | ≤ 2% | short sharp settle (8–10 f), a glint runs along an edge | a specular highlight slides across the face as it turns | clink, tick |
| **glass / screen** (phones, monitors, windows as objects) | 0 | no squash; the screen content lags 1 f behind the bezel (inertia of the image) | a reflection band slides across in the direction of travel | tap, soft knock |
| **plastic** (devices, toys, buttons) | 3–5% | one rebound, a small rotation settle (±2°) | — | knock |
| **cardboard / paper** (boxes, cards, documents) | 6–10% | flex: corners lag the centre by 1–2 f; dust or a paper puff | slight bend toward travel | thud, paper slap |
| **rubber / soft** (blobs, pills, cartoon objects) | 10–14% | two rebounds, the second clearly smaller | wobble on stop (one damped cycle) | boing, squish (sparingly) |
| **digital** (pixels, counters, UI state, data) | none | no physics: it **steps** (stepped clock, `steps(n)` or on twos) | flickers, scans, ticks | blip, tick |
| **light / energy** (beams, glows, sparks) | none | blooms then decays (`expo.out`) | streaks | shimmer |

Write the material next to the class: `crate — heavy, cardboard` / `chip — light, metal` / `phone — light, glass`.

## 4b. Drop dust (repo-reel house drop; the user's rule, 2026-12-10)

For repo-reel, **a dropped object lands with a white dust burst and no bounce.** Write it as `land <class> <material> dust` with **rebound e 0** (never a rebound and dust together). The dust: 14 off-white puffs and 6 ink streaks along the contact edge, kicking 70–130 px out and up to 40 px, fading on twos over 10 f (repo-reel `dust` + `dropDust`). Weight still comes from the class: squash (medium 3%, heavy 1.5–2.5%), the settle and the camera kick (medium 2 px, heavy 4–5 px). It applies to props, logo and store tiles, game or product cards, and screenshot/UI frames that drop in. Dust here is the house drop, not a rationed accent: it may land on every drop, on consecutive rows of the hit list.

## 5. The impact chain

The contact frame F is the one moment of an impact; everything is placed relative to it. Use the full chain only on the reel's 1–3 hero landings; everyday landings take contact + squash + settle.

| Frame | What happens |
|---|---|
| F − (anticipation) | heavy objects: a 2–4 f hang at the top of the fall, or a freeze of the whole frame before the hero hit (2–3 f, the only "freeze" in the reel) |
| F − 1 | maximum speed and stretch; motion blur or a smear on this frame only |
| **F** | contact. The object touches the surface and the squash starts. **This is the frame the brief names** (and the frame a sound would land on) |
| F + 1 | maximum squash |
| F … F + 2 | **surface reaction**: the surface it lands on dips 1–3 px (medium, heavy) or its rim flashes (a slot, a tray); objects within ~120 px shift 2–6 px away and return over 8 f (heavy only) |
| F … F + 2 | **camera kick** (medium 2 px, heavy 4–6 px): the frame dips down by that amount over 2 f, comes back past rest by a third of it over 4 f, and rests over 6 f. One kick per impact, never a shake, never on interface |
| F … F + 6 | **secondary action**: dust or particles at the contact edge (cardboard, heavy), a glint (metal), a ripple (liquid, light) |
| rebound | rises `power1.out` to drop × e, falls `power1.in`, smaller squash on the second contact |
| settle | the last 10–20 f (by class) bring scale and position to rest; **written as numbers** (section 8) |
| F + settle + 2 | follow-through: labels riding on the object settle 2 f after it; a cable or tail settles 2–4 f after that |

## 6. Throws, arcs, spin and tilt

- **A throw is a parabola:** x moves at constant speed (`none`), y rises `power1.out` and falls `power1.in` under the reel's G. Peak height decides the flight time; don't pick a duration and an ease separately.
- **Arcs everywhere:** nothing with mass travels in a straight line except under a strong force (a magnet snap, a suck-in). A slide across a surface is the exception, and it decelerates by friction (`power2.out`, distance ∝ speed²).
- **Tilt into travel:** light objects lean 5–10° toward their direction of motion, medium 3–5°, heavy 1–2°, and return to 0 as they slow (lean proportional to acceleration, not speed).
- **Spin:** a rolling or thrown object turns in proportion to the distance it covers (circumference rule for rolling). Spin stops with the settle, never instantly.
- **Air resistance:** feathers and paper reach a terminal speed and sway; nothing else visibly does.

## 7. Drag, momentum and handoffs

- **Pick-up:** the object lifts toward the camera (scale 1.03–1.05, its contact mark widening and fading) over 4 f before it follows the cursor.
- **Following:** the dragged object trails the cursor by the class's drag lag (1–4 f) and tilts toward travel. Heavier = more lag, less tilt.
- **Stop:** when the cursor stops, the object overshoots by a distance proportional to its speed and inversely to its mass (light 10–20 px, heavy 2–6 px) and comes back over 6–10 f. This is the momentum tail.
- **Release:** a dropped object lands with its class's chain from a small height (12–30 px).
- **Speed continuity:** an object carried through a cut leaves A and enters B at the same speed and direction (repo-reel's `handoff` does this with one curve split at the cut). A thrown object that crosses a cut keeps its parabola.
- **Heavy things are slow to start:** a heavy object pushed by a light one moves 2–4 f late, and the light one decelerates on contact (momentum transfer). Use this for cause-and-effect shots.

## 8. Writing settles as numbers

"Settles over 14 frames" leaves the animator to guess the shape. Write the offsets and frames:

- **Position:** `y 0 → −18 → 0 → −4 → 0 over 4, 4, 3, 3 f` (a light rebound of 18 then 4 px).
- **Scale:** `scaleY 1 → 0.93 → 1.03 → 1 over 1, 4, 6 f` (squash, stretch-back, rest).
- **Rotation:** `rot 0 → 4° → −1.5° → 0 over 3, 4, 5 f` (a plastic object rocking to rest).
- A settle's **speed reaches zero gently**: each segment is at most 60% the size of the one before, and the last segment is the longest in frames.
- Interface settles have **one** segment and no overshoot: `y 40 → 0, 12 f, E.out`.

## 9. Contact marks and shadows

The eye judges weight by how an object meets the ground.
- **3D / photoreal reels:** a real contact shadow (ambient occlusion plus a soft shadow) that tightens and darkens as the object descends: at height h it is about (1 + h/400) × wider and (1 − h/600) × as dark as at rest.
- **Line-style reels (repo-reel: no shadows or glows as a look):** a short ink **contact line** under the object, 60% of its footprint, that grows from 40% to 100% width over the last 4 f of the fall and pulses 1.15× wide on contact; or the iso floor outline brightening under the footprint for 4 f. Never a soft shadow.
- **Lit reels:** which contact an object gets depends on its ground (mirror reflection on a glossy dark floor, tight + offset soft shadow on a white studio, one drop shadow on a white page), always offset away from the key light, and things in a pile shade each other. The table is in `lighting-materials.md` §7.
- A lifted object's contact mark shrinks and fades as it rises; a hovering object always has one, or it reads as pasted on.
