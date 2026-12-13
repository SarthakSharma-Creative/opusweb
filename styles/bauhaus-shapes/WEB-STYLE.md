# Bauhaus Shapes: Web Style

> An explainer told only with circles, squares, triangles, arcs and straight lines, set in opaque colour on a light, matte paper. Every shape is a quantity drawn to scale (area is the amount), the shapes are the characters, and type only names them. A thin construction grid lays out each scene before anything lands, and folds away when it is done.

**Category:** Graphic & Type · **Good for:** Finance and economics explainers, Mechanisms and principles, Titles and chapter cards · **Render path:** `canvas` · **Tech cues:** canvas2d, halftone

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **Shapes are amounts.** A disc that doubles doubles its *area* (radius × √2); a weight three times heavier is a square of three times the area; a share of a whole is a ring of that share of the area. If the numbers would make a shape unreadably small, change the framing, never the proportions.
- **Shapes have roles.** Circle = what grows or moves; square = what stays or weighs; triangle = slope, time, pivot. One shape keeps one meaning through a film.
- **Point → line → plane.** The protagonist starts as a dot, draws a line by moving (its path stays on screen), and becomes a plane (a field, a disc that runs out of frame). Use this progression as the spine of an explanation.
- **The grid is visible.** Construction lines draw first, shapes and letters land on them, then the lines retract. The grid does more each time it returns: a layout, a ruler, a tangent, a scale on a slope, the baseline of a formula.
- **Few words, large.** One key number, one short English line, at most one short Chinese line per scene.

Not Swiss Motion Graphics (there type is the material; here type is a label and the shapes carry the meaning), not Mid-century Cartoon (no characters, no faces), not Data Storytelling (no axes, ticks and legends as chrome: a ruler appears only when it measures something), not a slide deck (no headers, no centred stacks, no page turns).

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

`#F8F7F3` `#0E9F7A` `#2138C8` `#F4E04D` `#D5DCEE` `#161C3A` `#F5E8E1` `#E9476B`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- **Latin and numbers**: a geometric sans (e.g. Jost, OFL, variable). Key word or number 800 with tight tracking (−2 to −6); the light companion line 300 with wide tracking (+12 to +18); reading lines 500; small labels 600–700 caps…
- **Chinese**: a sans (e.g. Noto Sans SC, OFL, subset to the characters used), 700, tracking +2 to +4, **≥ 34 px on screen** (after camera scale). One Chinese line per scene at most.
- **Type joins the shapes**: a letter can be a shape (the O of a word is the protagonist dot); a number sits on the line it measures or in the field it names.
- **How type arrives**: letters rise out of a slot on their baseline, one block at a time; labels slide out from under an edge (clipped by it); reading lines reveal left to right. Never fades, never typewriter.
- **Hierarchy**: the number is largest; its caption is small caps under it; the Chinese line sits under both.
- **Subtitles**: a paper-coloured block fixed to the screen's bottom-right corner, a protagonist-colour bar on its left edge, Chinese (sans 700, 36 px) over English (sans 500, 30 px), one line each. The block never moves with the…
- **Holds**: a comparison is whole in frame and still for ≥ 2.5 s before it is read out; labels ≥ characters ÷ 4.5 + 1.5 s.

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- A dark ground or large dark areas: the style turns heavy; ink is for line and type only.
- More than one field per frame, more than six colours, any gradient or drop shadow.
- Proportions bent for looks: the areas must match the numbers, or the film says something false.
- Text crossing construction lines or tangents: move the label, or end the line where the label begins.
- Labels and the subtitle block in the same corner; anything sliding with the camera that should be fixed to the screen.
- Concrete objects (parts, screens, faces): the style explains relations; detail turns to mush.
- Two paths drawn over each other: when an old path stays as reference, set it in the secondary colour.

## Build notes

- Recommended render path: **canvas**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
