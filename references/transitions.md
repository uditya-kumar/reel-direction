# Transitions

A transition should be *motivated*: it carries shape, colour, motion direction or the story metaphor from one shot to the next. A viewer should feel continuity, not notice an effect. Pick from this catalogue by the reason column.

The moves of the shared move list (`move-list.md`: whip-off, push-in, scale dive, enter, exit) keep its timings here. The pace rule holds across every join: something changes every 0.5–0.8 s and no frame is still past about 1.2 s, so a transition is never a pause.

## Catalogue

| Transition | How | Duration / ease | Reason to use |
|---|---|---|---|
| **Hard cut on the word** | cut on the first syllable of a new phrase | 0 frames | the default; fastest; best when the next shot is a new idea |
| **Smash cut** | cut from a quiet/slow frame to a loud/fast one, with an SFX hit | 0 frames | contrast: problem → solution, silence → punch |
| **Match cut (shape)** | an object's shape becomes a similar shape in the next shot (circle → ring, card → window) | 0–6 frames | continuity of the metaphor |
| **Shared element transition** | one element (the hero tag, a file icon, the logo) stays on screen and moves/scales from its spot in shot A to its new role in shot B, while everything around it changes | 0.3–0.5 s, `power3.inOut` / `expo.inOut` | the most seamless way to connect two states. The hero object carries the viewer's eye across the change |
| **Match cut (position)** | next shot's focal point sits exactly where the last one was | 0 frames | keeps the eye anchored; feels seamless |
| **Match zoom** | zoom into an object until it fills frame and becomes the next scene's background (or pull out to reveal it was on a screen) | 0.4–0.6 s, `expo.inOut` | "it's inside the PC / the app" reveals, one level |
| **Scale dive** (move list) | one continuous zoom through 3–5 nested levels; each level fades in at the centre of the last, landing on a clean diagram; reversed, a pull-out | 0.35–0.45 s a level (about 1.8 s), in → none → out; no blur, no fade to black, no hard cut | "inside it, down to the one…": the whole way down a scale ladder in one move. Once per reel |
| **Zoom-through / push-through** | camera flies through an element (a letter, a screen, a hole) into the next scene | 0.4–0.7 s, `expo.in` → `expo.out` | energy + spatial continuity |
| **Whip-off + push-in** (move list) | what leaves whips off sideways with heavy motion blur while the camera pushes in on what stays (up to 1.3×) | whip 0.13–0.2 s `in`, push 0.3–0.6 s `cam` | the quickest change of subject inside one world; topic changes, lists of features |
| **Morph** | one object transforms into another (window → point → ring, particles → logo) | 0.4–0.7 s, `power3.inOut` | "this becomes that" — the strongest storytelling transition |
| **Collapse / suck-in** | scene scales down into a point (cursor, icon), the next scene blooms out of it | 0.3 s in (`power4.in`) + 0.3 s out (`expo.out`) | "there's no window — it's just here" |
| **Bloom / burst out** | new scene expands radially from a point | 0.3–0.4 s, `expo.out` | reveal from a source (cursor, click, logo) |
| **Frame swap (tilt slide)** | the current screenshot/UI frame slides out left tilting −7°, the next frame comes in from the right tilted +7°, straightens and drops 40 px onto its spot with drop dust | 0.36 s out (`E.in`) + 0.3 s in + 0.12 s drop | **the default way to change screenshots in repo-reel**: move the frames, never slide the picture inside one frame |
| **Frame drop** | a screenshot container falls ~300 px into place and lands flat with drop dust and a 4 px kick | 0.32 s fall, `power1.in` | a real app window or popup arriving on its own (opened by a click) |
| **Mask wipe (shape)** | a shape (circle, pill, the hero object's silhouette) wipes the next shot in | 0.4–0.6 s, `expo.inOut` | branded continuity — use the reel's own shape |
| **Iris / circle reveal** | circle grows from a focal point | 0.4–0.6 s, `expo.out` | spotlight on one element |
| **Split / panel slide** | frame splits (vertical in 9:16) and halves slide apart to reveal, or two scenes run side-by-side | 0.4–0.6 s, `power3.inOut` | comparisons, A vs B, platforms |
| **Object wipe / foreground wipe** | a foreground object (card, hand, cursor, file icon) crosses the frame and the scene changes behind it | 0.3–0.5 s | hides the cut; feels shot, not edited |
| **Light flash / flash frame** | 1–2 white frames at 30–60% opacity on a merge or impact | 1–2 frames | marks a transformation moment |
| **Light leak / lens flare sweep** | warm leak sweeps across the cut | 0.3–0.5 s | soft, premium, emotional beats (use sparingly) |
| **Glitch / RGB split** | 3–6 frames of channel offset, slice displacement, noise | 0.1–0.2 s, `steps` | errors, "broken", hacker/tech tone |
| **Pixel / dither dissolve** | stepped mosaic resolve | 0.3 s, `steps(6)` | digital, compression, "smaller version" |
| **Ink / liquid wipe** | organic blob wipe | 0.5–0.7 s | playful or brand-led reels |
| **Page/card flip** | rotateY 180° on the whole shot | 0.4–0.5 s, `power3.inOut` | "the other side", before/after |
| **Rack focus** | blur current plane, sharpen the next | 0.4–0.6 s, `sine.inOut` | shifting attention within one scene, no cut |
| **J-cut / L-cut (audio)** | next shot's sound starts before its picture (J) or last shot's sound carries over (L) | 4–10 frames lead | makes cuts feel smooth and intentional |
| **Cross-dissolve** | opacity blend | 0.3 s | only for time passing or a soft montage — otherwise avoid |

### Object-led joins (from the reference reels)

The two reference reels (`lighting-materials.md`) almost never cut. In 200 s they change subject about sixty times and nearly every change is one of these: the next subject is **made from, found inside, or pushed in by** the current one. Prefer them over a hard cut whenever A and B are physical objects. The **mechanism** is the learning; the objects in the "reason" column are the reference's own and are there as evidence only. Use the move with this reel's objects, never theirs.

| Transition | How | Duration / ease | Reason to use |
|---|---|---|---|
| **Re-form** | A breaks into its material (cracks, then grains or pieces) and the same material gathers into B | cracks 4–6 f, break-up 10–14 f, gather 8–10 f; pieces fall `power1.in`, gather `power3.out` | "this is really that": a gold logo crumbles and its grains become a pile of coins (demo1 1.0–1.8 s) |
| **Emerge** | B rises out of or from behind A while A dims to ~50% and blurs 6–8 px behind it | 8–10 f, `power3.out` | the next idea belongs to the same thing: a clock rises out of the coin pile on "in about twenty minutes" (demo1 3.0–3.3 s) |
| **Conveyor** | A leaves along one axis while B arrives along the same axis at the same speed, as if the page scrolled | 12–16 f, one `power2.inOut` curve shared by both | a chain of steps: the phone goes up as the pile comes up under it (demo1 30.0–30.5 s); the pile drops as the key plate rises (32.6–33.1 s). Keep **one axis for the whole reel** (vertical suits 9:16) |
| **Set-in pull-out** | hold on a close object, then pull back to show it is one part of a larger object that was there all along | 16–20 f, `expo.out`, constant-ratio zoom | "where this lives": the key plate turns out to be the window in the signing server's face (demo1 20.9–21.6 s, again 129.7–130.5 s) |
| **Regroup** | the parts of a diagram let go of their layout (lines retract first) and fly into a new arrangement that is the next picture | lines 4 f, flight 10–14 f on arcs, stagger 1–2 f, land light | the same data, counted another way: hub-and-spoke coins stack into a bar (demo1 15.9–16.5 s) |
| **Shatter-away** | everything round the hero cracks along a grid and tumbles out of frame; the hero does not move | 2 f of crack lines, 14–18 f of fall with rotation, `power1.in` | "they threw all of that out": the board breaks away and the one chip stays (demo2 27.3–27.9 s) |
| **Tilt-extrude** | the camera tilts from top-down to three-quarter while flat parts grow upward into volumes | 20–24 f, `power3.inOut`; heights grow over the same frames | real layout → metaphor: chips on a board become buildings (demo2 7.8–8.5 s) |
| **Travel the link** | the camera trucks along a cable, road or line from A to B, both in frame at the midpoint | 16–24 f, `power2.inOut` | cause and effect across distance: from the hacked laptop along its line to the server (demo1 64.8–65.6 s) |
| **Layer peel** | the top layer fades or lifts off to show what is under it, one layer at a time | 6–10 f per layer | "look inside": lid → X-ray → cooling removed → board (demo2 6.2–6.9 s) |
| **Ground switch** | the subject holds its place and look while the background passes through mid-grey to the other world and the old world's props blur out | 3–4 f for the ground, props 3 f blur + fade | a change of story mode, dark ↔ light (demo1 20.9–21.1 s; `lighting-materials.md` §6) |
| **Blur-through** | A's content blurs to ~12 px and fades in 3 f; B is sharp from its first frame and already moving | 3 f out, 0 in | the plain seam when nothing can be carried and a hard cut would jar (demo1 53.2–53.6 s, 77.8–78.0 s) |
| **Vortex** | many small objects spiral into a point with motion blur and are gone | 30–36 f, accelerating; blur on the last third | an ending or a loss: the pile is sucked away before the CTA (demo1 132.0–133.2 s). Signature-tier, once |

## Rules

- **Screenshots change by their frames (repo-reel).** Never push or slide one screenshot inside a fixed frame to show the next; swap the frames (Frame swap) or drop the new frame in (Frame drop). A frame that just leaves slides out left with a −7° tilt.

- **Objects change by becoming, not by cutting.** When both sides of a seam are objects, look first for an object-led join: can B be made from A's material, found inside A, risen out of A, or reached by travelling from A? A hard cut is for a new idea with nothing physical to carry.
- **The light survives the join.** Across any seam the key light stays upper-left, a carried object keeps its material and shadow offset, and only a Ground switch may change the background value (`lighting-materials.md` §2, §6).

- **Cut on the phrase start, never mid-word.** The cut frame is the frame of the first syllable (or 1–2 frames before it).
- **Carry the motion vector.** If the outgoing shot moves right, the incoming shot continues right. Reversing direction across a cut jars.
- **Match energy to the beat.** Hook and "many at once" moments get whip-offs with push-ins and push-throughs; explanation beats get match cuts and morphs; CTA gets convergence.
- **Budget.** In a 30 s reel use 2–3 signature transitions (morph, match-zoom, collapse/bloom) and hard cuts everywhere else. A different fancy transition at every seam reads as a template.
- **Repeat the signature.** If the ring blooms out of the cursor in the twist, the same bloom returns in the demo — recognition is the payoff.
- **Every transition gets an SFX** (whoosh, swish, pop, suck, impact). Silent transitions feel unfinished.
- **Hide cuts behind motion** where possible (object wipe, whip blur, flash frame).
- **Never transition over a spoken keyword.** The keyword should land on a settled frame so it reads.
- **One move, not two.** A's exit is B's entrance: there is no frame where A has stopped and B hasn't started. Cut while things move (on the fastest frame of an accelerating exit), never after a settle, and B enters already moving the same way.

## Join test (fill the brief's join table with it)

List every section seam as `time | last subject of A | first subject of B | what is carried | class | covered at switch?`, then check:

1. **Carry the subject, not a token.** The carried thing is what the eye is on in A's last frame and is at least ~1/6 of the frame tall (≈ 320 px on 1920), at the same screen spot and within ~10% of its size on both sides. A dot, a small chip, a full stop or a caption word is a token: the eye sees everything else jump, not the continuation. Carry the bigger object, or make it a hard cut.
2. **Nothing carried = a hard cut on a phrase start** (or a music downbeat), with both sides moving. Never two hard cuts in a row without a carried join between them.
3. **The whole frame is covered at the switch** (by the object, the dive, motion blur, the iris reaching every corner). No partial circle, no gap, no corner of the old scene left round a window that opened full-frame.
4. **The ground never changes before the object,** and a change of background or accent has a story reason written next to it (problem → answer, a new place).
5. **Vary the class:** two joins of the same class in a row are fine; three is a pattern, change the third.
6. **A join that can't be made clean becomes a simpler one.** A hard cut on the word beats a broken transition.

Classes: carry the subject · scale dive / whip-off + push-in · re-form / emerge (B made from or out of A) · conveyor · match on shape · the word still being read · movement through the cut · cause and effect (A ends on the click, B is its result forming where it happened) · camera into/out of the object · hard cut on the word.
