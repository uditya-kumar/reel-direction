# Transitions

A transition should be *motivated*: it carries shape, colour, motion direction or the story metaphor from one shot to the next. A viewer should feel continuity, not notice an effect. Pick from this catalogue by the reason column.

## Catalogue

| Transition | How | Duration / ease | Reason to use |
|---|---|---|---|
| **Hard cut on the word** | cut on the first syllable of a new phrase | 0 frames | the default; fastest; best when the next shot is a new idea |
| **Smash cut** | cut from a quiet/slow frame to a loud/fast one, with an SFX hit | 0 frames | contrast: problem → solution, silence → punch |
| **Match cut (shape)** | an object's shape becomes a similar shape in the next shot (circle → ring, card → window) | 0–6 frames | continuity of the metaphor |
| **Shared element transition** | one element (the hero tag, a file icon, the logo) stays on screen and moves/scales from its spot in shot A to its new role in shot B, while everything around it changes | 0.4–0.7 s, `power3.inOut` / `expo.inOut` | the most seamless way to connect two states. The hero object carries the viewer's eye across the change |
| **Match cut (position)** | next shot's focal point sits exactly where the last one was | 0 frames | keeps the eye anchored; feels seamless |
| **Match zoom** | zoom into an object until it fills frame and becomes the next scene's background (or pull out to reveal it was on a screen) | 0.6–1.2 s, `expo.inOut` | "it's inside the PC / the app" reveals |
| **Zoom-through / push-through** | camera flies through an element (a letter, a screen, a hole) into the next scene | 0.4–0.7 s, `expo.in` → `expo.out` | energy + spatial continuity |
| **Whip pan** | fast horizontal/vertical slide with heavy motion blur, next shot arrives from the blur | 0.2–0.3 s, `expo.inOut` | quick topic change, list of features |
| **Morph** | one object transforms into another (window → point → ring, particles → logo) | 0.4–0.7 s, `power3.inOut` | "this becomes that" — the strongest storytelling transition |
| **Collapse / suck-in** | scene scales down into a point (cursor, icon), the next scene blooms out of it | 0.3 s in (`power4.in`) + 0.4 s out (`back.out`) | "there's no window — it's just here" |
| **Bloom / burst out** | new scene expands radially from a point | 0.4–0.5 s, `back.out` / `expo.out` | reveal from a source (cursor, click, logo) |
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

## Rules

- **Cut on the phrase start, never mid-word.** The cut frame is the frame of the first syllable (or 1–2 frames before it).
- **Carry the motion vector.** If the outgoing shot moves right, the incoming shot continues right. Reversing direction across a cut jars.
- **Match energy to the beat.** Hook and "many at once" moments get whips/push-throughs; explanation beats get match cuts and morphs; CTA gets convergence.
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

Classes: carry the subject · match on shape · the word still being read · movement through the cut · cause and effect (A ends on the click, B is its result forming where it happened) · camera into/out of the object · hard cut on the word.
