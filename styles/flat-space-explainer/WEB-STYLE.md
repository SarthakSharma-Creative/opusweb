# Scale Zoom Explainer: Web Style

> Solid flat shapes on a deep night-blue ground, each with one shade step and hard-edged ring "glows", drawn to true scale inside each frame, guided by a small character who is the camera's own lens. A continuous change of scale carries the viewer through orders of magnitude while a scale ribbon in the corner reads the field of view.

**Category:** Graphic & Type · **Good for:** Science explainers, Scale and size, Classroom · **Render path:** `webgl` · **Tech cues:** three.js, svg

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **Flat and opaque**: every object is a solid colour plus at most one shade step. No gradients, blur, transparency, outlines or drop shadows.
- **Glow is two hard rings**: anything bright sits on two concentric solid discs one and two steps lighter than the night ground, like a screen print.
- **True scale inside each frame, a readout for the camera**: things in one frame are drawn to one scale; a corner ribbon (a log track with a few stop icons) and a field-of-view number come from the same camera.
- **A guide with a lens for an eye**: a round, friendly character whose single eye is a zoom lens. Where it looks, the camera goes; its signature is a dotted sight line fired from the lens to a "next stop" ring.
- **Next-stop ring**: a sun-yellow circle, a dashed outer ring, a leader and a two-line label mark the point the camera dives into.

Not Isometric Infographic (no isometric projection, no dioramas), not Data Storytelling (no charts on paper), not a 3D soft-body render (no rim light, bloom or depth of field), not Sci-fi Hologram HUD (no glowing wireframes), not a keynote (no header bars, centred stacks or page turns).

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

`#1D2052` `#252A63` `#30367C` `#4D7CFE` `#3A5FD9` `#3FD8AE` `#22B38C` `#FF6B5E`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- **Roles**: a geometric sans (e.g. Jost, OFL): titles 96–132 px weight 700 with tight tracking; labels 26–34 px weight 600; small caps tags 16–18 px weight 600 with letter-spacing 3 in mist or sun. One short Chinese line where…
- **Two ways in**: big words rise from below their own baseline through a clip (spring, small overshoot); labels wipe left to right. Exits run the same moves backwards. No fades.
- **Labels**: a small-caps tag above, one cream line below, attached by a 2.5 px leader. One label or one big number per screen; comparisons go in the voice, the screen gives a name and a number.
- **Subtitles** sit bottom left: one Chinese line (36 px, cream) over one English line (26 px, mist), a 5 px sun bar at the left, rising in over 0.16 s. On a light ground they sit on an opaque night plate. Never wrapped; a long…
- The corner instrument (field-of-view label, number, ribbon) and the subtitle band are kept clear of subjects.

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **The sight line.** The guide's lens fires a dotted line at the next stop; the line can become what the level needs: light walking at constant speed, a tape measure, a trail, a stream into the scale ribbon. *Fits content like:*…
- **Through the ring.** The next-stop ring grows to fill the frame while the outside level blows past; the next level grows inside the ring from a point. *Fits content like:* a country to a city; a city to a building; an organ to a…
- **True size, at last.** The guide, always drawn at "guide size", is shown once at true scale next to an everyday object, then the narration says it now shrinks with us. *Fits content like:* a microchip; an ant; a snowflake.
- **The scale ribbon summary.** The corner ribbon moves to centre stage, the dots run along it lighting each stop, and the progress fills. *Fits content like:* the ages of the Earth; the sizes of particles; a history of computing…
- **Inside the lens.** The camera dives into the guide's own lens and the next world is inside the glass. *Fits content like:* a look into a cell; a peek inside an atom; switching from a map to street level.

## Quality gate seeds

Test the page against each of these before delivery.

- **Readable scale**: things too small to see at true scale become markers (a dot with a ring); say so with a label. Never enlarge a true-scale thing to fit the composition: change the level instead.
- **The guide's size**: viewers read it as information. State once that it is drawn larger than life, show its true size once, and say when it shrinks along.
- **A flat face**: covering the lower half of a lens eye with a colour block reads as sleepy or hurt; bend the iris instead.
- **Light grounds**: cream text and cream skin collide; put subtitles and the corner instrument on an opaque night plate there.
- **Overshoot of a pull-back** reveals the edge of the star field: lay stars beyond the frame.
- **Shimmer**: small dots moving sub-pixel are fine; random per-frame twinkle is not.
- **Hands and props** drawn as plain capsules read as extra fingers: draw curled fingers, a thumb and a knuckle line.

## Build notes

- Recommended render path: **webgl**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
