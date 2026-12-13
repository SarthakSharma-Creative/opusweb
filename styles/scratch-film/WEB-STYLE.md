# Scratch Film: Web Style

> Direct animation: every picture looks scratched through black emulsion with a needle and tinted with transparent dye, redrawn by hand fifteen times a second and projected. Black is the ground; everything bright is a cut. Lines boil from drawing to drawing, light glows through every cut, colour lies in the grooves like dye.

**Category:** Film & Tape · **Good for:** Things that happen in the dark, One mark to a whole system, Small adventures told in light and shadow · **Render path:** `canvas` · **Tech cues:** canvas2d

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

These define the style; keep all of them.

- **Black is the ground, light is a cut.** The frame is warm black emulsion. Everything bright is a scratch (one cream colour); everything coloured is transparent dye laid in or beside the cuts. A bright area is dense hatching, never a flat fill.
- **The line boils.** Each drawing is redrawn with a new hand tremble at 15 drawings a second: several near-parallel passes per line, uneven width, skips, chipped edges, an overshoot tail. Even a held frame moves.
- **The whole frame is the drawing.** Sea, sky, a room, a map: the world itself is scratched and dyed, edge to edge. The style is not a strip of film shown inside a scene.
- **The cut is visible.** Marks appear behind a hot point (a white core, a glow, chips flying): the act of making is part of the picture.

Not a chalkboard or whiteboard explainer (no flat board, no clean vector strokes), not Ink Wash (no wet tonal washes, no paper), not ASCII / CRT (no raster, no character cells), not a neon sign (no tubes), not a collage (no photographs). Film props are not the subject: perforations, frame lines, film strips, projectors and countdown leaders appear only if a story is about film itself, never as decoration.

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

`#050403` `#FFF4DC` `#1FB39A` `#2F86FF` `#FF3220` `#FFC81C` `#46D65A`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- Words belong to the drawing: a depth figure beside a scratched ruler, a title cut into the dark. No boxes, no outlines, no drop shadows.
- Faces (all OFL): a heavy geometric sans filled with diagonal cuts for titles (Jost 800), a sturdy mono for numbers (IBM Plex Mono SemiBold), a marker-like Chinese face (LXGW Marker Gothic). These are references; any face with the…
- Subtitles sit low left, Chinese above English, cream on the black ground, revealed left to right in about 0.3 s. Cap height ≥ 30 px for anything the viewer must read.

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **Scratch-in.** A line or a whole character cut live behind the hot point. *Fits content like:* a title; a first diagram line; a character being born; a correction.
- **Hatching is light.** A light source is a field of hatching; an uncut shape inside it is a shadow; hatching that fills the shape makes the shadow vanish. *Fits content like:* a searchlight; being seen; switching something on.
- **One mark to a whole place.** A single drawn subject becomes one of thousands of glowing points in one continuous pull, each level of detail appearing only while it suits the frame. *Fits content like:* a city's population;…
- **Lights on, one by one.** A row of dots each switching on with a bloom and a note. *Fits content like:* a sequence; a count; a signal; a city at dusk.
- **A cut across the horizon.** The scene's key line (a horizon, a road, a timeline) cut from one edge to the other, opening and closing a film.

## Quality gate seeds

Test the page against each of these before delivery.

- Flat bright areas look digital: always hatch; stack sparse layers for gradients.
- Large light drawn as segments or bands reads as film frames: fade it with a mask instead.
- Tremble scaled with zoom shakes macros and blurs wide shots: tremble in screen pixels, width from the picture.
- Boiling text becomes unreadable: tremble ≤ 1 px on text, never re-letter a word per drawing.
- Too many full characters overlapping on screen turn into noise: fewer, smaller, placed by hand around the hero.
- Particles positioned by speed × absolute time jump whenever the speed changes: offset them by the camera's displacement instead.
- A crowd of glowing points generated in boxes shows the box edges: use soft (Gaussian) distributions per level of detail.

## Build notes

- Recommended render path: **canvas**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
