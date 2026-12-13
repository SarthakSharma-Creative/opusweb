# Oscilloscope Math: Web Style

> Mathematics drawn by an electron beam on a phosphor screen: thin glowing green lines on near-black, a dotted graticule, monospace readouts and TeX formulas, every number on screen computed from the same values that draw the picture. The screen is a window onto a mathematical world larger than the frame, and the camera moves through it: it follows a point, dives into a corner, pulls back over a whole wave. Zooming is turning the instrument's knobs: the graticule refines and the TIME/DIV and V/DIV readouts change with the zoom.

**Category:** Light & Lines · **Good for:** Maths and physics lessons, Signals and electronics, Science explainers · **Render path:** `webgl` · **Tech cues:** three.js, svg, noise

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **The maths is real.** Circles, curves, readouts, cursors and the formula come from one set of numbers: an epicycle chain is the actual Fourier series, a readout is the value at the drawn point, a measured distance is computed. Freeze any frame and it checks out.
- **Light, not ink.** Everything is emitted light: a sharp core, a soft bloom, a white-hot centre where the beam is fast or new. Nothing is filled with flat colour.
- **The screen is glass in front of a world.** HUD (formula, readouts, subtitles, credits) is fixed to the glass; the world (curves, circles, axis, graticule) moves behind it.
- **Text becomes geometry.** Titles are written by the beam, then their letters morph into the next shot's subject (a circle, an axis).

Not Sci-fi Hologram HUD (no fantasy chrome, no cyan-magenta palette), not Data Storytelling (no bars and pies on white), not Blueprint (no paper, no drafting), not ASCII/CRT Terminal (no raster, no scanlines, no character grid).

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

`#010402` `#0B2412` `#4DFF88` `#8DFFB0` `#E6FFEC` `#FFB547`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- **Instrument voice**: a monospace (e.g. JetBrains Mono, OFL) for readouts, cursors, knob values, labels on objects, 19–30 px. Values are live (computed every frame); align the `=` signs in a column.
- **Formula**: TeX typography (MathJax SVG paths or LaTeX), top left, about 520–560 px wide; glyphs are lit one by one by the beam; the part that changes (an upper limit, a coefficient) flashes when it changes.
- **Titles**: a serif that matches TeX (e.g. STIX Two Text, OFL), 60–84 px, with the key word in italic; a Chinese line under it in a CJK serif (e.g. Noto Serif SC) ≥ 34 px. Written by the beam (outline traced, then filled, then a…
- **Subtitles**: bottom left, fixed to the glass, a thin vertical light bar, Chinese serif 36 px over English STIX italic 29 px, one line each, a soft dark scrim behind them so a trace never runs through the words. Keep subjects…
- Holds: anything the viewer must read stays at least characters ÷ 15 (Latin) + characters ÷ 4.5 (CJK) + 1.5 s; a measured verdict holds ≥ 2.5 s.

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **Epicycle chain**: circles on circles whose tip draws a curve, with afterglow. *Fits content like:* Fourier series; phasors in AC circuits; planetary epicycles.
- **Live readouts**: values computed from the drawn state, updating every frame. *Fits content like:* a pendulum's energy; a filter's gain; a running sum.
- **Text into geometry**: a title written by the beam, its letters morphing into the next subject. *Fits content like:* naming a theorem before it appears; a chapter title becoming an axis.
- **Knob zoom**: a dive with refining graticule and changing scale readouts. *Fits content like:* the fine edge of a fractal; a discontinuity; numerical error near a limit.
- **Cursor measurement** (amber): two lines, an arrow, the difference and its share. *Fits content like:* a period; a rise time; a peak height.
- **STOP and power-off**: freezing the signal for a closer look; collapsing the picture to a dot at the end.

## Quality gate seeds

Test the page against each of these before delivery.

- **Numbers that don't match the picture.** Compute every readout from the drawn values; never type them.
- **Strobing afterglow.** Frame-accumulated decay at 24 fps leaves doubled curves; draw ghosts sub-frame.
- **Thin features vanish when sampled.** Sample curves at screen resolution and add dense samples around edges and spikes, or a 0.1 px spike disappears.
- **Crowded chains.** Small circles pile up at the tip; push in, or draw only the circles larger than about a pixel and limit ghosts to the first few.
- **Out of frame.** Size the chain so its full reach stays inside the graticule (a sum of radii can exceed the radius you expect).
- **Text in the glow.** Keep glow on beams, not on type; no outlines or drop shadows on text.
- **Readouts that flicker.** A value meant to be read is shown at a precision that holds still.

## Build notes

- Recommended render path: **webgl**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
