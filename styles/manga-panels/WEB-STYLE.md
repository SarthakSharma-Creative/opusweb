# Manga Panels: Web Style

> A black-and-white Japanese manga page that moves: G-pen ink, screentone dots, one spot colour, panels that open on the beat, sound effects slammed in letter by letter, and a camera that travels across the paper and through the gutters. The panel is the cut.

**Category:** Cartoons · **Good for:** Music videos, Product launches, Anime openings · **Render path:** `css-svg` · **Tech cues:** noise

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

Three things make it read as a printed manga page and not as an illustration:
- **Only ink and paper.** Every grey is a pattern of black dots or lines (screentone), never a continuous grey or a gradient.
- **The panel is the unit of time.** A new panel inking in *is* the cut; panels open in reading order (right → left, top → bottom) on the beat.
- **Lettering is drawn, not typed.** Sound effects are big, rotated, outlined and boiling; narration lives in boxes, speech in balloons.

One spot colour (by default a vermilion; a user's brand colour can take its place) is allowed for one subject only; everything else is black and white. The subject comes from the film's topic: a product, a character's one item, a symbol of the story. Not an American comic (no CMYK process dots, no colour plates, no left-to-right page), not a pencil sketch (lines are inked, crisp, tapered), not a greyscale photo filter (no smooth greys anywhere).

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

`#F3F0E8` `#121212` `#F03C1E`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- **Sound effects** (katakana, Dela Gothic One): per letter — 1.6–1.9× → 1× slam with overshoot, 0.03–0.09 s stagger, ±10° random rotation, small offsets, three layers (wide ink stroke ×0.34, paper stroke ×0.27, ink fill), boiling…
- **Narration boxes** (Noto Serif SC 900, vertical, right column first, a space starts a new column): paper box, 5 px ink border, offset solid ink shadow, characters ink in one after another. Inner voice, scene-setting, verse…
- **Hand-lettered shouts** (Noto Sans SC 900, 110–190 px): the same slam engine as the sound effects, horizontal or vertical. Choruses, slogans, anything shouted.
- **Speech balloons** (Noto Serif SC 900, vertical): ellipse with a tail toward the speaker's mouth; full-width comma becomes the vertical form.
- **Small Latin lines** (Barlow Condensed 800, slanted; 600 for the smallest): one English line under a Chinese title, brand line or colophon.
- **A film in a language written in rows** (English, for example): narration boxes and speech balloons are set in horizontal lines, in a heavy serif of that script; shouts in a heavy sans. Boxes, borders, shadows, strokes, the slam…
- All Chinese and Japanese fonts are subset to the glyphs used (`tools/fonts.sh`); load every weight before the first frame.

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **Panel = cut, one per beat** (`panel()`): *fits* a list, a montage, a countdown, a beat drop.
- **Panel split = burst** (one panel splits on consecutive beats, for example 1→2→4→8→16, each cell one frame of a motion, cells numbered in reading order, a flash per new cell): *fits* a fast motion taken apart, a crowd of…
- **Panels merge into a double-page spread** (gutter lines shrink to zero, then one big panel): *fits* the moment everything comes together.
- **Break the frame** (出格: a haloed figure or object drawn above the border): *fits* a hero entrance, a product reveal, an escape.
- **Same composition, consecutive panels** (the same framing three times, something changes each time): *fits* time passing, a crowd thinning, waiting.
- **Anticipation triptych** (ready → action → close-up, each a new panel and a closer framing): *fits* the second before a decision.
- **The empty panel** (dashed border, then filled on the beat): *fits* "next", a blank page, a promise.

## Quality gate seeds

Test the page against each of these before delivery.

- **Style suffix** (appended to every prompt):
- **Prompt templates**: *character reference* — "{who, age, hair, clothes, prop}. Pose: {pose}. The {prop}'s {one material} is FLAT PURE RED (#FF0000). Everything else is black ink on white paper. Background: flat solid pure green…

## Build notes

- Recommended render path: **css-svg**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
