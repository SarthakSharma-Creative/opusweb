# Flow-field Wind Lines 流场风线: Web Style

> An invisible field — wind, current, traffic, any flow — made visible as thousands of thin ink streamlines engraved on warm paper, with darker strokes running along them at the local speed. The lines are computed from data or a physical model, never drawn by hand; they bend round coasts, mountains and objects, change colour as the magnitude crosses meaningful thresholds, and the camera travels over the printed world beneath them.

**Category:** Light & Lines · **Good for:** Storms, monsoons and other weather, Ocean currents and river floods, Any flow measured against a threshold · **Render path:** `webgl` · **Tech cues:** webgl2, css-blend

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **Every line is a streamline of a real field.** Thousands of long, thin, continuous lines that never cross; their pattern *is* the information (a vortex, a jet, a sink, a wake).
- **Two layers of ink:** a fine engraved base line, and short tapered strokes that run along it, faster where the field is stronger. Motion comes from the strokes and the field changing, not from the lines jittering.
- **Warm paper, blue-black ink, one warm ramp** for magnitude. The paper is the screen; the world under the lines is printed (a chart, a landscape, a sky), not photographed.
- **The field meets things:** coasts, relief, objects and text push the lines aside. Where lines bend is where the story is.
- **Measured, then printed:** readings, legends and verdicts are printed on the world or pinned to it with a leader.

Not a particle effect (no glowing dots, no additive light, no bloom), not Data Storytelling (no axes floating on blank paper as the main picture), not Satellite Briefing (no photographs), not a weather app (no rainbow ramp, no neon on black), not a keynote (no slides, header bars, chapter numbers).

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

`#ECE0C4` `#E9D3A6` `#262C38` `#2C3A4A` `#3E525C` `#705C3A` `#9E6828` `#C46C26`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- **Roles:** a CJK serif for names and headings (e.g. Noto Serif SC, 600–700); a book serif with a true italic for English and water names (e.g. Newsreader); a monospace for readings, dates and units (e.g. IBM Plex Mono Medium).…
- **Text lives in the world:** names of seas and regions are printed on the ground plane (italic, letter-spaced); places are pinned with a small ring and a label; readings sit at the end of a leader from the thing measured;…
- Bilingual: one language per line, Chinese above English. Chinese printed on screen is at least 34 px at 1080p, Latin at least 20 px; printed text is sized in world units for the shot where it is read. A crowded table loses a…
- **Subtitles** (when there is narration) are printed at the foot of the chart on a soft paper wash, an elliptical fade rather than a box, no outline or shadow: Chinese (CJK serif 600, ~38 px) over English (book italic, ~29 px),…
- Hold every readable block ≥ CJK ÷ 4.5 + other ÷ 15 + 1.5 s after it is fully in frame. A rolling reading is not reported for reading until it lands.
- Keep printed text off the strongest part of the field, or give it a paper halo.

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **The field organises.** A centre spins up; lines tighten into a spiral and, as the magnitude crosses a threshold, an empty core opens. *Fits content like:* a whirlpool at a bridge pier; a crowd circling a plaza; a market panic…
- **The coast twists the lines.** A moving feature meets fixed ground; lines kink at the shore, slow and turn over land, part round high ground. *Fits content like:* a river in flood meeting a levee; wind round a skyscraper;…
- **The ramp crosses a threshold.** Lines change colour exactly where the magnitude enters the next category, and the legend uses the same colours. *Fits content like:* air-quality bands; speed limits on a road network; heat stress…
- **Beads on a track.** A dashed path draws on with one bead per record in the category colour and a date every day. *Fits content like:* a migrating bird; a drifting buoy; a ship's voyage.
- **The printed verdict.** A cartouche prints row by row, everything holds, then a pointer climbs and stops on a row that inks in. *Fits content like:* a building code against measured load; a forecast against what happened; a…
- **The grazing pass.** The camera skims the surface and the strongest lines stream past in the foreground. *Fits content like:* a tidal race; a ski slope's wind; a jet stream crossing an ocean.
- **The field relaxes.** As the driver weakens, spirals open, the core fills, the colour drains back to ink. *Fits content like:* a storm's decay; a crowd dispersing; a current slackening at the turn of the tide.

## Quality gate seeds

Test the page against each of these before delivery.

- **Flicker** comes from anything discrete that changes with t: collision-terminated streamlines recomputed per frame, seeds in screen space, a level switched on or off, a step count that changes, a seed culled when it crosses the…
- **Piling at sinks:** convergent fields bunch lines into black knots. Shrink the step with the speed, fade lines in calm cores, keep line length moderate.
- **Shimmer:** 1-px lines under a fast rotating camera alias. Keep rotations slow (under ~20°/s), widths ≥ 1 px, and strokes shorter than they move.
- **Fake fields:** vortices placed by hand read as decoration. Derive the field; document the model, its parameters and what is approximated (terrain, friction) next to the film.
- **Perspective text:** plane-printed text at grazing angles is unreadable; print it for top-down shots and pin labels on low ones.
- **Rainbow ramps and glow** turn the engraving into a weather app. One warm ramp, flat ink.
- **Horizon:** a low camera shows the end of the world; haze it into paper and cap the footprint there.

## Build notes

- Recommended render path: **webgl**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
