# Text Flash Cuts: Web Style

> Avant-garde TV anime in the manner of the early-2000s "text frame" school: full-screen heavy Mincho title cards cut in for two to nine frames, architecture reduced to symbolic geometry, a red-black-white palette, characters as silhouettes or extreme close-ups, and the signature over-the-shoulder head tilt. Painted characters come from image generation; everything else (cards, buildings, rain, cuts, inversions) is code.

**Category:** Graphic & Type · **Good for:** Suspense & drama trailers, Title sequences, Manifesto films · **Render path:** `webgl` · **Tech cues:** three.js, canvas2d

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

Three layers, and the collision between them is the look:
- **Type as picture.** A word fills the frame, bleeds off an edge, or stands in a vertical column. Cards are dialogue, chapter titles and punctuation of the cut.
- **Symbolic architecture.** Stairs that never end, window grids, lockers, a one-point street: flat polygons, no props, no sky, no texture.
- **Flat characters in three states only**: black silhouette (far), flat cel colour (mid), fragment (an eye, a hand, a mouth corner) filling the frame.

It is not a lyric video (type is not synced to a song and never animates letter by letter), not a manga panel film (no speech balloons, no screentone), not a horror film (no gore, no blood; dread comes from cutting, silence and stillness), and not a slide deck (never centred text on a plain card followed by a page-turn).

## Translate the grammar

Source text speaks of films. Read **film → site, shot → section or viewport, camera → scroll and pointer, frame → state of the page**.

| Film grammar (STYLE.md) | Becomes on the web |
|---|---|
| §1 Essence, and what it is not | The **one idea** every section obeys. The "not" list is your rejection list. |
| §2 Materials & rendering | The **surface**: how every element is physically made (layers, ink, light, grain). |
| §3 Colour logic | **Tokens**: 4-6 named colours, and the rule for how colours combine. |
| §4 Type & subtitles | **Type system**: faces, roles, and how text is "made" in this medium. |
| §5 Motion quality | **Motion law**: easing, weight, what is allowed to move without a user action. |
| §6 Camera grammar | **Scroll and pointer**: scroll is the camera, the pointer is a hand, light or tool. |
| §7 Sound palette | **Optional audio**: opt-in, off by default, never autoplay. |
| §8 Native moves | **Interaction moves** the medium can do that no other medium can. |
| §9 Pitfalls | **Quality gate**: failures to test for before delivery. |
| §11 Variation space | **Knobs** for custom styles and per-site variation. |

## Palette seeds

Pulled from the film style. Name 4-6 of them as tokens; pick the rest yourself.

`#D4162B` `#0A0A0C` `#F2EFE8` `#8D8A84` `#D8D4CC` `#26262A` `#1B1B1F`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- Cards and titles: **Noto Serif SC 900** (heavy Mincho feel, OFL). Single glyphs 700–1100 px, allowed to bleed off the frame on flash cards; dialogue columns 120–170 px, never bleeding.
- Small vertical notes (episode numbers, speaker tags, counters): Noto Sans SC 900, 40–64 px.
- English: one line of **Cormorant Garamond Italic 600**, about a quarter of the Chinese size, grey on black or white, black on red.
- Vertical punctuation: 。and ，move to the top right of their cell; ？stays upright.
- Never centred on the frame. Type sits in a corner, on a rail at the edge, on an object (a letter), or bleeds.
- Two classes of text: **flash cards** (2–9 frames, deliberately below reading time, only ever repeat or fragment words that are also shown in full) and **held lines** (dialogue, a letter, the end card), each held for its full…

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **Flash card** (`shotCard`): a solid field, one giant glyph (bleed allowed), slam + jitter, 2–9 frames; cards alternate with 3–6-frame picture cuts in a "type–image–type" saw-tooth. *Fits content like:* a countdown; a list of…
- **Speaker rail** (`rail`): a full-height column at the left or right edge in the speaker's colour, vertical type plus one English line and a one-glyph speaker tag; the picture beside it keeps cutting while the line holds. *Fits…
- **Chapter card** (`shotChapter`): one enormous glyph, a vertical episode number, an English line, a colour bar cutting in; four layouts so no two chapters look alike. *Fits content like:* a series trailer; a manifesto in parts; a…
- **The head tilt** (`shotTurn`): the character art split into head and body layers (head polygon + neck pivot + a black collar patch that hides the seam). Back-turned (head −35°) → 60 ms wind-up → 120 ms whip to +0.1 rad with…
- **Symbolic architecture**: geometric stairs (treads scaled by `r^k`, red light climbing the risers), window tunnel (nested rectangles `k = 1/(z·0.32+0.08)`), one-point street with lamps scaled by depth, locker wall, window wall.…
- **Stepping approach**: a figure that is redrawn larger once per beat, never tweened. *Fits content like:* a deadline; a rival; an incoming storm.
- **Fragment insert**: eye, hand, mouth corner or object at frame-filling scale for 6–24 frames, slammed and jittered. A reflection drawn into the iris ties two characters together. *Fits content like:* a clue; a touch; a lie.

## Build notes

- Recommended render path: **webgl**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
