# Camera

Even in 2D, direct a virtual camera. Camera motion is what makes motion graphics feel filmed instead of slid around.

## Moves

| Move | What | Ease / speed | Use |
|---|---|---|---|
| **Push-in** (dolly in) | move toward subject | `expo.out` 0.8–1.5 s, 10–20% | focus, importance, "look at this" |
| **Pull-out / zoom-out** | move away to reveal context | `expo.out` 1.5–2.5 s | scale reveals ("it's hundreds"), hook openers |
| **Settle-and-hold** | a short push (≈ 1–3%) that lands within ~1.1 s and then holds still | `expo.out` / repo-reel `E.cam` | keeps a scene's start alive without crawling. A whole-scene creep only for raster footage or 3D renders, never over thin line art (it shimmers) |
| **Truck / pan** | lateral move | `power2.inOut` | follow an object, travel across a UI |
| **Pedestal / tilt** | vertical move | `power2.inOut` | 9:16 loves vertical travel: top → bottom reveals |
| **Orbit / arc** | rotate around subject (3D or fake via parallax) | `sine.inOut` 2–4 s, 10–25° | hero product shots, 3D props |
| **Crash zoom** | very fast zoom with blur, often with a whoosh/impact | 0.15–0.25 s, `expo.in` | punchline, surprise, emphasis |
| **Whip** | fast pan with motion blur | 0.2–0.3 s | transitions |
| **Dutch tilt** | 3–8° roll | — | tension, error, chaos (rare) |
| **Rack focus** | shift depth of field between planes | 0.4–0.6 s | direct attention without cutting |
| **Follow / tracking** | camera follows the cursor/object with 2–4 frame lag | spring | demos, drag-and-drop |
| **Camera kick** | one damped dip on a heavy impact: down 2–6 px over 2 f, back past rest by a third over 4 f, rest over 6 f | by mass class (`physics.md` §5) | medium/heavy landings and slams only; never on interface. Trauma shake and handheld noise only where the house allows them (not repo-reel) |
| **Locked off** | no camera move | — | only for UI legibility moments, and then add element-level drift |

## Angle is an argument

Each angle answers one kind of sentence. The "seen in" column is evidence from the reference reels, not shots to rebuild: the angle is the learning, the subject is always this reel's own. Pick the angle from what the line claims, and change it when the claim changes kind. The reference reels (`lighting-materials.md`) use five and never hold one past ~8 s.

| Angle | Shows | Use it when the line is about | Seen in |
|---|---|---|---|
| **Front, straight on** | the object as a product | naming it, its face, its screen, a comparison of two side by side | demo1 key plate, server; demo2 chip package |
| **Top-down (plan)** | layout: what is where, how far apart | "inside", "next to", parts and their distances | demo2 inside the laptop 6.0–7.7 s; the chip plan 28–36 s |
| **Three-quarter, high** | volumes and their relations: a small world | the metaphor (a city, a table with seats), who talks to whom | demo2 city 8.5–21 s, round table 40–49 s |
| **Low / street level** | one path and what travels on it, with things towering beside it | a bottleneck, a route, a queue, "narrow", "slow" | demo2 the highway between buildings 22.0–25.5 s |
| **Macro** | a gap, a join, a texture at many times life size, with a dimension mark | "millimetres", "soldered", "right beside", one digit of many | demo2 37.0–39.5 s (the gap between memory and chip with a measuring bracket) |

- **Scale ladder.** A reel that explains a machine visits at least three scales (the device → inside it → inside the part) and comes back out the same way, so the viewer keeps the map. Demo2 goes laptop → board → city → street → board → chip → die → gap, then back out to the laptop for the proof.
- **The move between angles is the transition** (`transitions.md` → Tilt-extrude, Set-in pull-out, Travel the link): top-down tilts up into three-quarter, three-quarter dives to street level, macro pulls out to front. No angle change by hard cut inside one location.
- **Two things, one frame, before the camera picks one.** Show both subjects of a comparison together, then go to the one being spoken about and let the other blur (rack focus), then come back to both for the verdict.
- **Flat UI stays frontal.** Screens, documents and charts are read, so they face the camera; only objects get an angle.
- Label the angle in each shot's bracket with the shot type: `[close-up · macro]`, `[wide · three-quarter]`.

## Depth & parallax

- Three layers minimum: **foreground** (sharp, 100% scale, fastest), **midground** (70%, slight blur 2–4 px, medium), **background** (40%, blur 8–12 px, 50% opacity, slowest). Parallax ratio ~1 : 0.6 : 0.3.
- Foreground "dirt" (an out-of-focus element crossing close to camera) sells depth in a push.
- Depth of field: in 3D, shallow DoF on hero props (telephoto feel); in 2D, fake it with layer blur.

## Framing for 9:16

- Main subject in the **upper-middle third** (~30–55% height). Captions at ~62–70%. Instagram UI covers the top ~220 px, bottom ~420 px, right ~140 px — keep hits out of those.
- Vertical composition: stack, don't spread. Prefer top→bottom motion and vertical splits.
- Fill the frame: a 1080-wide phone screen is small; subjects should be big. Landscape screenshots must be cropped to 35–50% and scaled up so text is readable.
- **Zoom from context:** a push into a screenshot crop starts on a context frame that shares a landmark with the crop (the window's title bar, the sidebar, the button the cursor just clicked), so the viewer knows where in the app they are. Never cut straight to an unanchored crop.
- Leave **lead room** in the direction of motion.
- Centre-weighted for hooks (eye lands mid-screen on scroll), offset for demos (cursor path needs room).

## Rules

- **Something always lives, the camera doesn't crawl.** On a hold, the subject breathes (a lamp, a glint, an idle cursor); the camera has already settled.
- **Camera eases are expo/power, never linear** (except continuous orbit).
- **Motivate camera with story:** push in on the moment of understanding, pull out for scale, follow the action in demos.
- **Don't fight the subject:** if a big element is animating, keep the camera calm (and vice versa).
- **The camera goes to the event:** it holds while the cursor/person acts, then moves on the product's response (pushes in on the result, pulls back as a count grows). It never chases every twitch of the cursor, and never zooms out before the result is read.
- **Lock camera speed to the edit rhythm**; a push should land (settle) on a spoken keyword.
- **The light doesn't move with the camera.** When the camera orbits, tilts or the object turns, the key stays upper-left of the frame's world: faces brighten as they come round to it and darken as they leave (`lighting-materials.md` §8).
- **Kicks are seasoning** — on medium/heavy impacts only, one per impact, sized by mass; never constant, never on readable UI.

## Repeatable setups

Give each recurring setup an ID, subject, camera height and angle, framing as a fraction of the image, focus plane and free space for captions. In 3D give field of view or lens and sensor. In 2D give crop bounds and layer order. State the point that remains fixed on screen during a move.

For a controlled comparison, return to the same angle, scale and exposure. Keep the input and destination visible. Follow a moving part only when its route matters. If following hides the outcome, let it cross a locked frame instead.