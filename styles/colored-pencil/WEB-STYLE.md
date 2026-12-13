# Colored-Pencil Science Illustration: Web Style

> A real 3D cutaway world (ground, soil horizons, stones, buried structures, living things) redrawn every frame as a colored-pencil plate on toothed paper: four layers of pencil, a wobbling graphite contour, labels pencilled on cream paper tags. The camera can sink below the ground, and the drawing can be *drawn in* while you watch: horizons coloured in stroke by stroke, growing things drawn out from their base, fine lines spreading white over dark soil.

**Category:** Painting & Illustration · **Good for:** Natural-science cutaways, Picture-book explainers, Hidden structures and processes · **Render path:** `webgl` · **Tech cues:** shader, three.js, canvas2d

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **The whole frame is one pencil drawing.** Sky, ground, soil, what lives in it and type are all pencil on the same paper; there is no "3D scene with a drawing in it". The sky is a loose blue wash with the clouds left as paper.
- **The cutaway is the signature composition.** Above the ground line, landscape; below it, the cut face of the soil, where the hidden things live (stones, burrows, seeds, pipes).
- **It is a real 3D world.** The camera can crane, push and truck through it, and things at different depths move at different speeds (multiplane parallax: the cut face slides over the far landscape).
- **Drawing is an event.** Every surface has a moment it is drawn; after that its four pencil layers arrive one after another, stroke by stroke.
- **Restraint.** One idea per shot, one visual focus, few labels. A science plate earns its clarity by leaving things out.

Not Watercolor (no washes, blooms or wet edges: every tone is built from strokes), not Urban Sketch (no ink line plus wash; the line is graphite and coloured pencil), not Crayon Picture Book (fine, controlled hatching, not waxy scribbles), not Isometric People Scene (perspective camera, a real cut face, depth).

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

`#F8F4EA` `#8DAA45` `#5E8A3A` `#B3D4E6` `#4D3018` `#66402A` `#BD763B` `#B38C5C`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- One OFL handwriting face with a pencil feel (the demo uses LXGW WenKai, whose Latin comes from Klee One). English leads; one short Chinese line may follow.
- Labels in capitals on paper tags, at most one per shot; the Chinese at about 1.05× the English size, slightly lighter. A short pencil leader with a pale paper halo under it so it never reads as another line of the drawing.
- Titles are written in pencil on the sky, stroke by stroke, with a hand-drawn underline.
- Subtitles (when spoken): a cream paper slip, bottom left; Chinese over English, each one line; wiped on quickly (they are read, not drawn). Keep the subject out of that corner.

## Quality gate seeds

Test the page against each of these before delivery.

- Hatching fixed to the screen while things slide under it ("through glass"), or re-randomised every frame (the whole screen flickers).
- Rotating the camera inside a shot group: the anchored strokes stretch. Turn by changing scale or cutting.
- Square noise cells as soil grit; grains must be round.
- Blank paper left "waiting" for more than about a second, with no drawing front moving: it reads as a bug.
- Growing tips that start as white sticks on dark soil: grow them already coloured.
- Too many labels, rulers and arrows: the plate turns into a worksheet. One label per shot.
- 3D-render tells: translucency, glow, bloom, depth-of-field blur, drop shadows on type.

## Build notes

- Recommended render path: **webgl**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
