# Camera

Even in 2D, direct a virtual camera. Camera motion is what makes motion graphics feel filmed instead of slid around. The camera moves of the shared move list (`move-list.md`: push-in, whip-off, scale dive) keep its timings in every brief.

## Moves

| Move | What | Ease / speed | Use |
|---|---|---|---|
| **Push-in** (dolly in) | move toward subject, then hold | `cam` 0.3–0.6 s, up to 1.3× | focus, importance, "look at this"; paired with a whip-off on what leaves (move list) |
| **Pull-out / zoom-out** | move away to reveal context | `cam` 0.4–0.8 s (a reversed scale dive across levels) | scale reveals ("it's hundreds"), hook openers |
| **Scale dive** | one continuous zoom through 3–5 nested levels, each fading in at the centre of the last | 0.35–0.45 s a level, about 1.8 s; in → none → out | "inside it", "down to the one…": the way down a scale ladder, once per reel, landing on a clean diagram; no blur, no fade to black, no hard cut |
| **Truck / pan** | lateral move | `power2.inOut` | follow an object, travel across a UI |
| **Pedestal / tilt** | vertical move | `power2.inOut` | 9:16 loves vertical travel: top → bottom reveals |
| **Orbit / arc** | rotate around subject (3D or fake via parallax) | `sine.inOut` 2–4 s, 10–25° | hero product shots, 3D props |
| **Crash zoom** | very fast zoom with blur, often with a whoosh/impact | 0.15–0.25 s, `expo.in` | punchline, surprise, emphasis |
| **Whip-off** | what leaves whips sideways with heavy motion blur while a push-in starts on what stays | 0.13–0.2 s, `in` | the quickest change of subject without a cut (move list) |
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

- **Scale ladder.** A reel that explains a machine visits at least three scales (the device → inside it → inside the part) and comes back out the same way, so the viewer keeps the map. The way down is one continuous **scale dive** (move list), not three hard cuts; the way back is a pull-out. Demo2 goes laptop → board → city → street → board → chip → die → gap, then back out to the laptop for the proof.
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

- **Something always lives, the camera doesn't crawl.** Moves are quick (a push-in lands in 0.3–0.6 s) and then the camera holds while the next change comes, every 0.5–0.8 s. On a hold, the subject breathes (a lamp, a glint, an idle cursor). In repo-reel's line world the camera never drifts across a whole scene (thin outlines shimmer); in the lit world (rendered 3D) a gentle drift across a hold is fine.
- **Camera eases are cam/expo/power, never linear** (except continuous orbit and the middle levels of a scale dive).
- **Motivate camera with story:** push in on the moment of understanding, pull out for scale, follow the action in demos.
- **Don't fight the subject:** if a big element is animating, keep the camera calm (and vice versa).
- **The camera goes to the event:** it holds while the cursor/person acts, then moves on the product's response (pushes in on the result, pulls back as a count grows). It never chases every twitch of the cursor, and never zooms out before the result is read.
- **Lock camera speed to the edit rhythm**; a push should land (settle) on a spoken keyword.
- **The light doesn't move with the camera.** When the camera orbits, tilts or the object turns, the key stays upper-left of the frame's world: faces brighten as they come round to it and darken as they leave (`lighting-materials.md` §8).
- **Kicks are seasoning** — on medium/heavy impacts only, one per impact, sized by mass; never constant, never on readable UI.
