# Transit Map: Web Style

> A metro schematic printed on a physical sheet: lines held to eight directions, white stops, black-outlined interchange capsules, water as a flat blue band. The network is drawn on by glowing pen tips while a real perspective camera moves over the paper: it rides a tip, drops low where a line dives under water, pulls back through levels of detail and sweeps across the densest knot at a low angle with a shallow focus.

**Category:** Data & Maps · **Good for:** Transport, Growth over time, Networks · **Render path:** `webgl` · **Tech cues:** webgl2, three.js, canvas2d

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **Eight directions only.** Every line segment, river edge and coastline is horizontal, vertical or at 45°; every corner is one fillet radius. A line never wiggles.
- **Growth is drawing.** A line exists as far as its pen tip has travelled; stops light when the tip passes; an interchange appears only when the second line actually arrives, and it lands with weight.
- **Ink on a sheet.** The map is printed on paper with tooth and fibres, lit by one raking light, and the sheet lies on a dark table. The camera sees it as an object: in perspective, with depth of field, and with its edge in wide or low shots.
- **Words are printed.** Station names, callouts and cartouches are ink on the sheet; running numbers live on one small mechanical counter. Every text line holds one language.
- **One map, many scales.** The same sheet serves a single station and the whole network; detail appears and disappears with scale.

Not Data Storytelling (even a time chart is drawn as two lines with stops), not Blueprint (no white-on-blue linework), not Isometric Infographic (the map is flat; depth comes from the camera), not a 3D city map (no extruded buildings, no terrain), not a keynote (no slides, header bars, centred titles or page turns).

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

`#F2EEE5` `#1B1C1E` `#4A4740` `#BCD6EA` `#8FB5D6` `#5F88AD` `#E3002B` `#24346E`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- **Faces**: a neutral grotesk for Latin and figures (Inter in the demo) and a CJK sans of matching weight (Noto Sans SC, subset to the characters used). OFL, self-hosted. Native language above, second language below, one line…
- **Sizes on the sheet**, in G (native / second language): hub label 0.30 / 0.17 bold; interchange 0.23 / 0.14 semibold; named stop 0.20 / 0.14 semibold; the second line in warm grey, 0.03 G below. Callout: date figures 0.58 heavy,…
- **Labels**: a paper-coloured halo (0.05 G stroke at 92 %) under every label. Placement is automatic: eight candidates around the station's edge (in order of preference: east, west, north-east and south-east, north and south,…
- **Levels of detail by zoom**: minor stops fade in between 55 and 85 px per G, interchange names between 62 and 90, named-stop names between 100 and 130; hubs keep their names at every scale and grow when pulled out (× (85 /…
- **Legibility is measured where the text lands**: font size on the sheet × the zoom at that point, foreshortened by the tilt. Text the viewer must read keeps the native line ≥ 20 px at 1080p and the second line ≥ 12 px (≥ 16 px on…
- **Callouts** are printed on the paper: a bar 0.10 G wide in the accent (or the line being drawn), then the date in heavy figures, one native line, one second-language line; they wipe on from the bar in about 0.5 s. When a callout…
- **Cartouche**: in one corner of the sheet, an ink bar, the map's name in both languages and a one-line note in grey. It is furniture: the camera finds it, it is not a title card.

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **The pen tip.** A glowing tip draws a line at the camera's pace; stops light behind it. *Fits content like:* a product roadmap; a migration route; a career, job by job.
- **The interchange that falls.** When two lines meet for the first time (a second line arriving, or leaving from a station already drawn) the capsule drops onto the paper with its shadow, then shock rings in both colours. *Fits…
- **The tunnel under the water.** Inside the water band a line turns dashed with a casing; the camera drops low to watch it cross. *Fits content like:* a cable under the sea; a deadline crossed; going public.
- **Time lines.** Two networks drawn as two lines over one year axis, stops at sourced milestones, brackets for the spans. *Fits content like:* two companies' growth; two countries' rollouts; a project against its plan.
- **Levels of detail.** Pulling back, minor stops and their names fade first, interchange names next, hubs stay. *Fits content like:* zooming from a street to a city; from a team to a company; from a gene to a genome map.
- **You are here.** The network fades under a paper veil, one segment stays lit, a red dot pulses. *Fits content like:* an origin story; a recap; a call to visit.
- **The odometer.** Rolling drums that land only on true values: a year, a running total, a time of day, a count. Each landed value must hold for its reading time (about 1.8 s for five characters), so plan about one landing per 2 s…

## Quality gate seeds

Test the page against each of these before delivery.

- **Off-grid geometry**: any segment not at 0/45/90° breaks the style. Route between points with an automatic bend (straight then diagonal, or the reverse) and validate every segment.
- **Labels over lines, or labels that jump**: give labels a paper halo and place them once against the finished network, before the first frame. Placing against what is drawn so far makes labels hop as lines arrive.
- **Parallel lines sharing a corridor** collide: offset each line by ±0.10 G and let one capsule enclose all points of the station.
- **Too much text in wide shots**: hide minor names by zoom, not by time.
- **A flat map**: a top view all the way through reads as a slideshow. Tilt, focus and the sheet edge are what make it an object; a still of the style should show at least one tilted view with depth of field.
- **Paper too loud**: tooth and fibres stronger than a few percent turn the sheet into plaster or canvas.
- **Mode by colour**: a ferry or bus line in a "ferry blue" breaks colour as identity. Use the line forms in §3.

## Build notes

- Recommended render path: **webgl**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
