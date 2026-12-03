# Camera

Even in 2D, direct a virtual camera. Camera motion is what makes motion graphics feel filmed instead of slid around.

## Moves

| Move | What | Ease / speed | Use |
|---|---|---|---|
| **Push-in** (dolly in) | move toward subject | `expo.out` 0.8–1.5 s, 10–20% | focus, importance, "look at this" |
| **Pull-out / zoom-out** | move away to reveal context | `expo.out` 1.5–2.5 s | scale reveals ("it's hundreds"), hook openers |
| **Slow creep** | 1–3% push over a whole hold | `sine.inOut` / linear-ish | keeps holds alive |
| **Truck / pan** | lateral move | `power2.inOut` | follow an object, travel across a UI |
| **Pedestal / tilt** | vertical move | `power2.inOut` | 9:16 loves vertical travel: top → bottom reveals |
| **Orbit / arc** | rotate around subject (3D or fake via parallax) | `sine.inOut` 2–4 s, 10–25° | hero product shots, 3D props |
| **Crash zoom** | very fast zoom with blur, often with a whoosh/impact | 0.15–0.25 s, `expo.in` | punchline, surprise, emphasis |
| **Whip** | fast pan with motion blur | 0.2–0.3 s | transitions |
| **Dutch tilt** | 3–8° roll | — | tension, error, chaos (rare) |
| **Rack focus** | shift depth of field between planes | 0.4–0.6 s | direct attention without cutting |
| **Follow / tracking** | camera follows the cursor/object with 2–4 frame lag | spring | demos, drag-and-drop |
| **Camera shake** | trauma-based noise | impact: 4–8 px, 0.2 s decay; handheld: 1–2 px continuous | impacts, stamps, errors; subtle handheld for "real" feel |
| **Locked off** | no camera move | — | only for UI legibility moments, and then add element-level drift |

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

- **Something always moves** — if nothing else does, the camera creeps.
- **Camera eases are expo/power, never linear** (except continuous orbit).
- **Motivate camera with story:** push in on the moment of understanding, pull out for scale, follow the action in demos.
- **Don't fight the subject:** if a big element is animating, keep the camera calm (and vice versa).
- **The camera goes to the event:** it holds while the cursor/person acts, then moves on the product's response (pushes in on the result, pulls back as a count grows). It never chases every twitch of the cursor, and never zooms out before the result is read.
- **Lock camera speed to the edit rhythm**; a push should land (settle) on a spoken keyword.
- **Shake is seasoning** — on impacts only, decays fast; never constant on readable UI.
