# Pen Plotter: Web Style

> A pen plotter on a desk draws the subject one stroke at a time: real pens, real ink on paper, real machine motion. Maps, charts and lettering appear as polylines a gantry lays down, with pen changes at a rack, pen-up travel and pen-down ink, and the camera lives on the desk with the machine.

**Category:** Line Diagrams · **Good for:** Maps and terrain, Measurements and records, Generative and data drawings · **Render path:** `canvas` · **Tech cues:** canvas2d, svg, css-blend

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **Every mark is a stroke.** Nothing appears that a pen could not have drawn: no fills, no gradients, no type set as a font. Tone is hatching; weight is a wider nib or the same stroke traced twice; letters are single-line strokes or traced outlines.
- **The machine is in the shot.** Gantry, carriage, pen holder and pen rack are physical objects with weight; the pen is where the line ends.
- **Machine time is honest.** Pens move at plotter speed with acceleration and braking, drop and lift, and go to the rack to change. Time is saved by editing and by the camera, never by a pen that flies.
- **Information design made by hand.** The sheet is a real document (a map, a chart, a comparison, a number), drawn in plotting order, so the order of drawing is the order of the argument.
- **Few inks, each with a job**, on cream paper under one warm lamp.

Not Blueprint (no white-on-blue, no CAD chrome), not Data Storytelling (no screen-space charts that grow by tweening), not Whiteboard Explainer or One-line Drawing (no hand, no marker; the line is mechanical, not gestural), not Engineering Briefing Board (the sheet is being made, not presented).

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

`#F1ECDF` `#16161C` `#763C1A` `#686662` `#CC221A`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- **Roles**: single-line sans for figures and Latin labels (2.5–10 mm on the sheet; 40–50 mm for a hero number); hairline CJK labels 3–5 mm; a hatched serif for the sheet title. All OFL, subset to the characters used; letters are…
- **Labels live on the sheet**: next to what they name, one language per line (Chinese line, then English line, then the value), never in screen space.
- **Weight by retracing**: titles and key values drawn two or three times with a 0.2–0.3 mm offset.
- **Legibility**: anything to be read must reach ≥ 30 px cap height at 1080p when the camera holds on it; small legend text may stay unread.
- Hold readable text ≥ CJK characters ÷ 4.5 + other characters ÷ 15 + 1.5 s, measured from when its last stroke is drawn.

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **Contours growing outward.** Plot terrain levels from the top down, each level nearest-neighbour ordered, with a jump per beat; the shape grows from the centre. *Fits content like:* a city's growth rings; a heat map spreading…
- **The sheet stands up.** In a low shot, lift the drawn lines to their true value (height, time, quantity) and let them settle back; the ink stays on the paper. *Fits content like:* a surface chart of rainfall; a sound…
- **Hatching as tone.** A light pen hatches only where a value crosses a threshold (shade, risk, loss), two angles for darker. *Fits content like:* flood-risk zones; areas lost to fire; the shadow side of any terrain.
- **The path in the accent ink.** A long-lens follow of one line across a quiet base map, a mark at each stop. *Fits content like:* a migration route; a delivery round; a river's course.
- **The enlarged scale.** A callout from a point on a chart to a zoomed axis where values that differ by 0.1 % can be told apart. *Fits content like:* successive measurements of a constant; three bids within a cent; record times.
- **The pen change as punctuation.** The answer arrives in a new colour after an on-screen or off-screen trip to the rack. *Fits content like:* the verdict after evidence; the corrected figure after the old one; today's value after…
- **The hero number in single line**, each stroke traced twice. *Fits content like:* a total; a date; a record.

## Quality gate seeds

Test the page against each of these before delivery.

- **Flying pens.** Speeding the plot to fit the film reads as animation. Keep real speed and jump between stretches; a full sheet can take an hour of machine time.
- **The carriage hides the work.** It sits above the line being drawn; frame from the open side, hold until it leaves, or show the result from a different shot.
- **Beam shadows.** One lamp casts the beam's shadow as a hard bar; place the lamp on the camera's side of the beam for reading shots.
- **Thin lines vanish in wide shots** (mipmapping). Use darker inks, retrace key lines, keep wide shots for shapes, close shots for text.
- **Fat lines in 3D.** World-unit line widths grow huge near the lens; use screen-space widths for lifted strokes.
- **Fonts that are fills.** Outline fonts drawn as outlines look like stencils; use single-line fonts, or hairline weights narrower than the pen.
- **Made-up data on a "real" map.** If a sheet looks like a survey, its data must be real (DEM, published figures) and its sources in FACTS/SOURCES; mark approximations on the sheet.

## Build notes

- Recommended render path: **canvas**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
