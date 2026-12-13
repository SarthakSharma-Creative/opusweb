# Marker on Paper: Web Style

> A pad of matte white paper and one bullet-tip permanent marker in black, with a red and a blue marker for meaning only: blue is what we know, red is what we want. A problem is drawn, reasoned out and answered one sheet at a time, stroke by stroke, with no hand and no pen in sight. When a sheet is done it is pushed through or peeled away and the next one begins.

**Category:** Sketch & Board · **Good for:** Worked problems, Science explainers, Lessons · **Render path:** `webgl` · **Tech cues:** three.js, canvas2d, noise

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **The frame is the sheet.** A warm matte white paper fills the screen; no desk, no pad edge, no props, no hand, no pen.
- **One bullet-tip marker line.** Thick (6–10 px at full frame), near-constant width, a slightly denser touch-down, a slight lift at the end, corners overshot because each side is a separate stroke.
- **Three inks with fixed meanings.** Black builds everything; blue marks the givens; red marks the unknown and, later, the answer. Red is always the last stroke on a sheet.
- **One question per sheet**, written top-left in hand lettering as it is asked, the page number circled top-right.
- **Ink behaves like ink.** Same-colour crossings, corners and arrowheads over shafts are visibly darker; a stroke never darkens itself; nothing bleeds outside a stroke.

Not Whiteboard Explainer: that is a glossy board with ghost marks, floating markers and magnets, and a camera travelling over one big knowledge map. Not Chalkboard: dark slate, chalk grain, wipe-and-rewrite. Not a sketchnote: no dot grid, no fineliner, no grey or yellow marker fills, no page-wide poster to pull back to. Here: white matte paper, one thick marker, red/blue semantics, one sheet per step, changed by a push through a drawn shape or a peel.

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

`#FAF9F5` `#1B1C20` `#E23B2E` `#2456D6` `#463F33`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- Latin: Kalam (OFL) — Bold for questions, labels, answers; Regular for small notes. Chinese: LXGW Marker Gothic 霞鹜漫黑 (OFL), one short line under an English question.
- Sizes at full frame: question 92–112 px; answer 100–120 px; labels 40–60 px; notes 30–40 px; Chinese on the sheet ≥ 34 px. Each glyph gets a fixed tiny tilt, baseline and size drift (±1.3°, ±1.7 %, ±2 %); no stroke, outline,…
- Letters are written, not faded: questions ≈ 12 characters/s, labels 8–10/s. Written letters never boil.
- Algebra is written in the drawing's colours, piece by piece (`v = d ÷ t`): the colour tells the viewer which line in the picture each term is.
- **Subtitles** sit on a torn slip of the same paper laid over the bottom of the frame (straight top and bottom, torn ends, 96 % opaque, 1-px hairline, no shadow): Chinese 38 px over English 31 px at 78 % ink, one line each, never…

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **The unknown in red.** Draw the situation in black, label the givens in blue, then one red arrow and `d = ?`. *Fits content like:* how long a shadow is at noon; how much a loan costs in total; how fast a falling key hits the…
- **Same colour, same quantity.** Carry each colour from the drawing into the equation, so algebra reads as a re-drawing. *Fits content like:* splitting a bill with tip and tax; Ohm's law on a sketched circuit; area of a garden bed.
- **Scribble it out.** A black back-and-forth scribble over a term or a wrong guess, with a small "tiny" or "no" note. *Fits content like:* a negligible term; a myth corrected; an option ruled out.
- **Push through a shape.** Push into a small drawn mark until it fills the frame; cut to a new sheet where the same mark sits at the same place, size and line weight; pull out. *Fits content like:* a dot on a map becoming a city…
- **Bars to scale, even when one is a dot.** Draw quantities as red strokes at true scale; the tiny one stays tiny. *Fits content like:* a country's water use against agriculture; a lifetime against geological time; one person's…
- **The peel.** The corner lifts, a fold line sweeps from bottom-right to top-left, the sheet is pulled off, a fresh sheet below. *Fits content like:* the next case; the second half of a proof; "now what if…".
- **The last red circle.** The film's final stroke circles a rule or a number on the whole sheet. *Fits content like:* the formula worth remembering; a deadline; the one figure to quote.

## Quality gate seeds

Test the page against each of these before delivery.

- **Flicker in letters.** Never re-randomise letters per frame; lay them out once, fixed seeds, no boil.
- **Dirty paper.** Shadows under text, vignettes and scan grime read as "unclean". Only the peel casts a shadow.
- **Red everywhere.** Two red foci on one sheet kill the semantics; demote one to black.
- **Text cut by the frame edge** when leaning in: pick the zoom from the text boxes (wholly in or wholly out).
- **Corners that pop.** Detect corner ink on the un-wobbled path; otherwise the boil switches pools on and off.
- **Zooming a bitmap.** Strokes must be redrawn through the camera, or a push-in looks blurred.
- **Algebra on a slide.** Centred, typeset, faded-in equations break the hand; write them left to right in the drawing's colours.

## Build notes

- Recommended render path: **webgl**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
