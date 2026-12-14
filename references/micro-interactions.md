# Micro-interactions

Every interface action in a reel is built from a small set of micro-interactions. The brief **names the one it uses** (`[MI: button]`, `[MI: toggle]`) and gives only what differs from the spec below (the label, the result, the time). The animator never invents frame counts for a click.

All interface micro-interactions follow the calm family in `references/physics.md` §1: no overshoot, no springs. Frame counts are at 30 fps. "Press frame" = the spoken word's frame unless the brief says otherwise.

## Contents
1. Cursor (travel, hover, press)
2. Touch (phone screens)
3. Button
4. Toggle / switch
5. Checkbox and radio
6. Text field and typing
7. Menu, dropdown, popover, tooltip
8. Window / modal open and close
9. Tabs and segmented controls
10. Drag and drop
11. Scroll
12. Progress, loading and spinners
13. Counters and value changes
14. Toasts and notifications
15. Keycaps and hardware buttons
16. What repo-reel's kit already does

---

## 1. Cursor

**Travel.** Duration from distance, never a fixed time: `frames = 6 + distance / 60 px`, capped at 24 f (300 px → 11 f, 800 px → 19 f).
- Path: a shallow arc bowing 6–12% of the distance, never a straight line. x and y on different eases (x `E.out`, y `E.outQ` in repo-reel) make the arc.
- Speed: fast start, long deceleration; the last 15% of the distance takes about 40% of the time (this is how a hand homes in on a target).
- It arrives **2–4 f before the press frame** and rests (the hesitation). It never arrives on the press frame itself.
- Only one cursor, always the same size (about 1/18 of the frame width), never off-screen for an action.

**Hover** (on arrival): the target takes its hover state over 3 f (background tint 6–8%, or the hand cursor on links). Skip it only if the hesitation is under 2 f.

**Press:** the cursor's pointer scales to 0.9 over 2 f and back over 4 f. A ripple ring opens from the tip: 0 → 48 px, opacity 0.5 → 0, 10 f, `expo.out`. The target answers on the same frame (§3).

**Exit:** the cursor leaves on the next action's travel, never by fading in place; after the last action it slides off toward the nearest edge in 8 f or stays resting off the content.

## 2. Touch (phone screens)

No cursor on a phone. A **touch dot** (44–48 px, white at 30%, a 2 px ring): appears 3 f before contact at scale 1.2, presses to 0.85 on the contact frame (2 f), a ring expands 0 → 70 px over 10 f, and the dot fades over 6 f after release. Swipes: the dot travels with the content, content leads by 0 f (it is under the finger), and the momentum tail follows §11.

## 3. Button

| Phase | Frames | What |
|---|---|---|
| hover | 3 f before press | tint 6–8% |
| press | press frame, 2 f | scale 0.96 (large cards 0.98), fill 8% darker, text unchanged |
| hold | 1–2 f | — |
| release | 6 f, `E.out` | back to scale 1 |
| state | release + 2 f | the label swaps with a blur swap (old out 4 f, new in 5 f): `Copy link` → `✓ Copied`; colour change sweeps left → right in 8 f |
| result | release + 4–8 f | the result appears **where the action happened** (`references/reel-structure.md` → Clarity of action) |

A destructive or "big" button (Install, Convert, Send) may add a fill that sweeps across it while the work runs, ending in the state change.

## 4. Toggle / switch

- Thumb travels end to end over 8 f, `E.inOut`.
- Mid-travel (frames 3–5) the thumb is 10–15% wider than at rest (the pill stretches toward travel), back to round on arrival. This is shape, not overshoot: it never passes its end.
- Track colour crossfades over frames 2–6; the on-colour leads the thumb.
- The label or the thing the switch controls changes at frame 6, not before.

## 5. Checkbox and radio

- Checkbox: the box fills over 3 f (scale 0.9 → 1 while it fills); the check draws on (trim) over 6 f starting at frame 2, `E.out`.
- Radio: the inner dot grows 0 → 1 over 5 f; the previous radio's dot shrinks over 4 f starting the same frame.
- A list of checks marches down with the escalation gaps (9, 7, 5, 4, 3 f), each answered by its row dimming or turning its state colour.

## 6. Text field and typing

- **Focus:** the focus ring fades in over 4 f; the caret appears and blinks on the stepped clock (8 f on, 8 f off) while idle.
- **Typing:** characters appear with no fade (stepped). Base 2–3 f per character with an uneven rhythm, e.g. `2, 3, 2, 2, 4, 2, 3`; a 5–8 f pause at word gaps only if the voice leaves room. The caret is solid (not blinking) while typing.
- **When typing must hit a spoken word,** the last character lands on that word's frame; start early enough at the rhythm above. If the voice gives less time, type fewer characters (show the start of the URL, not all of it), never faster than 1 f per character.
- **Paste:** the whole string appears on one frame with a selection highlight that fades over 6 f.
- **Submit:** Enter = the field's button press (§3) or a 2 f flash of the field edge.

## 7. Menu, dropdown, popover, tooltip

- **Open** from its anchor: scaleY 0.92 → 1 and opacity 0 → 1 over 6 f, `E.out`, origin at the anchor edge; items appear 1 f apart.
- **Highlight** of an item under the cursor: 2 f.
- **Choose:** the item's press (§3), then the menu closes over 4 f (`E.in`) and the chosen value flies or swaps into the anchor.
- **Tooltip:** 3 f after hover, rises 4 px with a fade over 4 f; leaves over 3 f.

## 8. Window / modal open and close

- **Open from its cause:** a window grows from the rect of the element that opened it (the clicked button, the icon) to its full rect over 10–12 f, `E.out`; its contents fade in over the last 4 f. Never an unanchored centre pop.
- **Backdrop:** dims 0 → 40% over 8 f with the open.
- **Close:** collapses back into its cause (or the dock icon) over 7–8 f, `E.in`; contents leave first (2 f ahead).

## 9. Tabs and segmented controls

- The selection indicator (underline, pill) slides to the new tab over 9 f, `E.inOut`; its width morphs at the same time.
- The pane pushes in the direction of the tab change over 12 f; the old pane leaves the opposite way 2 f ahead.

## 10. Drag and drop

Physics side in `references/physics.md` §7. The interface side:
- **Pick-up:** press on the item (§3 press frame); on frame 2 the item lifts (scale 1.04, contact mark widens) over 4 f; a placeholder (dashed outline) stays where it was.
- **Carry:** item trails the cursor by its drag lag and tilts toward travel; valid targets highlight when the item is within 60 px (tint 8%, edge in the accent, 3 f).
- **Snap:** inside the last 40 px the item is pulled to the target over 5 f, `circ.out` (a magnet, not a spring).
- **Drop:** release frame = the target's acknowledgement (rim flash 4 f, or the target's count changing); the item lands with its class's short landing (12–20 px).
- **Reject:** an invalid drop slides back to the placeholder over 10 f, `E.inOut`, with one sideways 6 px nudge at the target first (the only "no" gesture; no shaking).

## 11. Scroll

- **Momentum:** fast start, exponential decay: `expo.out`, 18–30 f, distance in proportion to the flick.
- **A reason to stop:** it ends on the one row that matters, which is then picked out (highlight box, 6 f).
- **Reader:** a scroll needs something that says what is passing (a counter, a scrollbar thumb moving, a date header changing).
- Fast frames get motion blur on the content only, not on fixed chrome.

## 12. Progress, loading and spinners

- **Progress bars are never linear:** fast start to about 40%, a short stall (6–10 f) around 70%, a quick finish. The leading edge carries a light band.
- **Completion:** the bar fills, holds 2 f, then becomes the result (collapses into a check, or the button's state) over 6 f.
- **Working states say what they do** ("Converting 12 files"), with a counter if the result is countable.
- **Spinners** run on the stepped clock (45° per frame, or 8 segments lighting in turn on twos); never a smooth infinite rotation.

## 13. Counters and value changes

- **Roll-up:** fast first, long landing: the last 10% of the value takes about 40% of the duration (`E.outQ` / `power2.out`). Tabular figures so the width never jitters; right-aligned so the units beside it never move.
- **Interface counters never pass their value.** A counter as a *slammed object* (a big number landing on a surface) is a mass object instead and lands by its class.
- **Land on the word:** the final value appears on the spoken number's frame; the digits stop on the stepped clock for their last 6 f (the odometer ticks into place).
- **Value swap:** a single value changing (`Ready` → `Connected`, `Q8` → `Q4`) is a blur swap (out 4 f, in 5 f), or a vertical roll in a mask when it's a number (9 f, `E.inOut`).

## 14. Toasts and notifications

- Slide in from the nearest edge over 8 f, `E.out`, 12–20 px of travel past the content edge, never from off-frame far away.
- Hold for reading time (words ÷ 3 + 0.5 s).
- Leave over 5 f, `E.in`, the way they came, or by collapsing into the thing they are about (an icon, a badge count that ticks +1).

## 15. Keycaps and hardware buttons

- Press: the cap travels down 4 px (or its depth face shrinks) over 2 f, top face 8% darker; key light on.
- Release: back over 4 f. A held key (a modifier during a drag) stays down and lit until released.
- Hardware buttons and switches are rigid mass objects for everything else (`references/physics.md`).

## 16. What repo-reel's kit already does

When the brief is built by repo-reel, these specs map onto existing helpers (kit/API.md); the builder uses them and only hand-writes what they don't cover:

| Micro-interaction | Kit helper |
|---|---|
| cursor travel, hover-less click, drag | light.cjs `cursorSvg` + `clicks` (arc via split eases, ripple, drag points) |
| button press feedback | light.cjs `press(sel, at)` |
| toggle | light.cjs `toggle` (two layers flipped with `tl.set`: add the thumb travel and stretch per §4 or log it as a deviation) |
| value / label swap | `swap`, `swapTxt`, `swapPlate` + `swapName` |
| typing | `typed` + `type` / `untype` |
| counters | `count`, `odo` / `roll` |
| window open from its cause | ui.cjs `chrome` + `grow` (the Replica "Grow open" primitive), morph frames |
| tab switch | the Replica "Tab slide" primitive |
| progress | light.cjs `bar` (tween its fill's scaleX with the curve in §12) |
| mass landings | `land` and `kick` (DESIGN.md 7, "Mass objects") |
