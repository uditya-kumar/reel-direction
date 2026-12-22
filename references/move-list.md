# The move list (shared with repo-reel)

The same named moves, with the same timings, are in repo-reel's `DESIGN.md` 0.2. Keep the block between the two
markers identical in both repos: change it in both or neither. A brief names these moves in its hit list (`move`
column) and writes only what differs from the list in `spec`. The eases are repo-reel's `E` set: **out**
(0.16, 1, 0.3, 1) for arrivals, **in** (0.55, 0, 1, 0.45) for departures, **cam** (0.45, 0, 0.55, 1) for the camera.

The pace these moves serve (repo-reel core rules): one subject per beat, something changes every 0.5–0.8 s, and no
frame stays still longer than about 1.2 s (a **hold** on a key number up to 2 s). `scripts/hits.mjs` warns on any
gap over 1.2 s between hits.

<!-- move-list:start (keep identical to repo-reel DESIGN.md 0.2) -->
| Move | Time | Ease | What it does |
|---|---|---|---|
| **enter** | 0.2–0.3 s (6–9 f) | out | The default arrival: rise, slide or wipe in with a short blur, sharp at rest. List rows stagger 0.06 s (2 f). |
| **exit** | 0.13–0.2 s (4–6 f) | in | Leaves with motion blur, accelerating away. It overlaps the next entrance, so no beat is ever empty. |
| **pop** | 0.2 s (6 f) | out | Tags, chips, checks and badges: scale 0.6 → 1 with opacity, on the word. No overshoot. |
| **swap** | 0.2–0.25 s | out | One value replaces another on the same spot (a number, a status, a label). |
| **whip-off** | 0.13–0.2 s (4–6 f) | in | What leaves whips off sideways with a heavy horizontal blur. Always paired with a push-in on what stays. |
| **push-in** | 0.3–0.6 s, 1.3× at most | cam | The camera pushes toward what stays after a whip-off, or onto the detail the line names, then holds. |
| **scale dive** | 3–5 levels × 0.35–0.45 s (about 1.8 s) | in → none → out | One continuous zoom through nested levels (product → part → detail). Each level fades in at the centre of the last and the dive lands on a clean diagram. No blur, no fade to black, no hard cut. Once per reel. Run backwards it is a pull-out. |
| **land** | by gravity (about 0.3–0.5 s) | physics | A dropped object falls and lands with dust and no bounce. |
| **hold** | up to 2 s | none | The art holds on a key number while the captions keep the frame alive. The only still frame allowed past 1.2 s. |
<!-- move-list:end -->

**Hit-list words:** `enter`, `exit`, `pop`, `swap`, `whip-off`, `push-in`, `scale dive` (or `pull-out` for the
reverse), `land <class> <material>`, `hold`. A row whose move contains `hold` may be followed by a gap of up to 2 s.
