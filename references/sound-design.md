# Sound design

Half of what reads as "smooth motion" is sound. A frame-perfect studio sounds every move.

## SFX palette — one sound per action, reused all reel

| Action | Sound | Notes |
|---|---|---|
| Small element pops in | bubble pop / soft pluck tick | pitch up slightly per item in a stagger (or layer per ring, not per item, for big fields) |
| Element exits | soft reverse pop / tick down | quieter than entrances |
| Camera push / pull | air whoosh (low, long) | length matches the move |
| Whip / fast transition | swish / swoosh, short | pan it left→right with the motion |
| Collapse / suck-in | reverse whoosh / vacuum | ends in a tiny click |
| Bloom / reveal | bright chime / shimmer / sparkle | the "magic moment" sound |
| Number lands | low thud / sub hit / boom | add short reverb tail |
| Stamp / impact | punchy hit + dust | with camera shake |
| Success / fits / done | positive ding / two-note rise | reserve it — only for success |
| Error / denied / doesn't fit | buzz / clunk / low "bonk" | reserve it — only for failure |
| Cursor click | crisp mouse click | every on-screen click |
| Key press / typing | mechanical key clicks, slight random pitch | per character |
| Drag | soft cloth/paper slide | subtle |
| Drop into target | soft thump + small chime | |
| Progress / loading | rising tone or ticking | rises with the bar |
| Counter rolling | fast ticking (odometer) | stops dead on the land + thud |
| Glitch | digital crackle / bit-crush blip | 0.1–0.2 s |
| Notification / comment | UI notification pop | CTA |
| Riser | 0.5–1.5 s rising swell | into a big reveal; cut it dead on the reveal frame |
| Whoosh-in to logo | whoosh + low boom | brand moment |

Reserving sounds matters: if the success ding only ever means success, the viewer feels the meaning before they read it.

## Mix

- Voice is king: voice at about −16 LUFS integrated; **music ducked to about −18 to −22 dB under voice** (sidechain/duck, 100–200 ms release).
- SFX sit just under the voice (−6 to −12 dB relative); impacts can peak briefly between words.
- Never place a loud SFX on top of a spoken keyword — offset it 2–4 frames before or after, or duck it.
- Layer: a big hit = sub thud + mid punch + high sparkle.
- Pan SFX with on-screen motion for width.

## Music

- Tech/explainer: 100–125 BPM, light plucks, marimba, soft synth, minimal drums; positive, curious.
- Hit the edit to the music grid where possible: big cuts on downbeats. If the voice drives timing, nudge the music start so a downbeat lands on the hook's key hit.
- **Music drop-out / silence**: kill or filter the music for 0.3–0.6 s before a big reveal, then bring it back with the reveal. Silence is the strongest SFX.
- Swell or a filter opening into the CTA; end on a clean musical button, not a fade under the voice.

## Sync rules

- SFX lands on the **frame of visual contact** (the impact frame, the click frame), not on the start of the motion.
- Whooshes start 2–4 frames before the visual move and peak at its fastest point.
- J-cut sound into new scenes (4–10 frames early) so cuts feel motivated.
- Count your SFX: if two sounds land on the same frame, keep the more meaningful one.
