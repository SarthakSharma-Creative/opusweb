# Tablet Sketch Explainer: Web Style

> The whole frame is a cream drawing canvas on a tablet, seen while someone draws and explains: grainy pencil lines go down first, flat colour blocks come after, shifted off the line and not quite filled, and the canvas itself is pinched, panned and turned between ideas.

**Category:** Sketch & Board · **Good for:** Food & drink explainers, Craft and how-to, Lifestyle science · **Render path:** `canvas` · **Tech cues:** canvas2d, css-blend, noise, particles

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **One canvas.** Every frame is a region of one page. The page fills up as the film goes and is seen whole at least once; nothing exists off the page (no device bezel, no app toolbar, no hand).
- **Line first, colour second.** Objects are drawn in graphite (white inside), then coloured as a separate pass. Colour sits *under* the pencil and is visibly shifted off it (offset 5–12 canvas units, down-right), with a ragged edge.
- **Still drawing.** Some evidence that the drawing is in progress always stays: light construction lines left in, a block coloured half way, one object with its line only.
- **The canvas moves, the marks don't.** Finished lines never boil or jitter; the camera is two fingers on the glass (pan, pinch, rotate a few degrees).
- **A stylus, no hand.** The only real object in the frame is a clean stylus that rides the mark being made and lifts between marks.

Not the sketchnote (dotted paper, ink fineliner that boils, grey marker + one yellow, a pen you never see). Not a whiteboard explainer (white board, black marker, hand). Not urban sketch pen-and-wash (watercolour washes that bleed). Not a vector flat explainer (no pencil grain, no off-register).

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

`#F3EADB` `#43362E` `#A8998A` `#DC6A4C` `#F1C04F`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- **Lettering on the page** is handwriting written stroke by stroke along each glyph's skeleton, then put through the pencil threshold. A casual marker-hand Latin (e.g. Caveat Bold for titles, Medium for notes) and a pen-hand…
- Roles: a title (≈100 canvas px) with a mustard block under one word and a coral underline; chapter capsules (circled number + word on an offset block) when a film has chapters; notes 32–50 px with a short pencil leader to what…
- Notes are placed in the empty space next to their object, never centred stacks, never a header bar.
- **Subtitles** live outside the canvas, as a small paper chip: a light cream rounded strip over a darker paper block offset down-right (the colour-block grammar), Chinese on top in a readable text face (e.g. LXGW WenKai, 40 px),…

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **Line, then colour.** A group is drawn white; a new "pencil" colours it as a pass. *Fits content like:* a plant part by part; a dish's ingredients; a city block before it is zoned.
- **Re-register a block.** The line stays, the colour block is replaced; record every state on a swatch strip. *Fits content like:* bread browning in an oven; leaves through autumn; a bruise healing; paint mixing.
- **Holes as layers.** Cut holes in stacked blocks to show a cross-section (shell, white, yolk). *Fits content like:* a geological core; a cake's layers; an onion; a cable's insulation.
- **Colour flood into the next shape.** Push into a block until it fills the frame, sweep a new colour over it, shrink it into the next object. *Fits content like:* a snowfield becoming a sheet of paper; a sunset becoming an…
- **Shatter a block.** The colour of an object breaks into hundreds of small offset chips that fly elsewhere, leaving the empty line. *Fits content like:* a window breaking; seeds scattering; salt dissolving; a budget split into…
- **Match cut to the magnified copy.** Push into a small drawing, cut to a large copy elsewhere on the page with the same screen size and angle, then draw the magnifier circle around it. *Fits content like:* a cell inside a leaf; a…
- **Still drawing.** End a section with something unfinished (half a block, a line-only object, construction lines). *Fits content like:* any explainer that should feel live rather than finished.

## Quality gate seeds

Test the page against each of these before delivery.

- **Boiling lines** turn it into a sketchnote: keep finished marks still.
- **Colour on top of the line** looks like a sticker: composite colour under the pencil, always multiply.
- **Perfect fills** look vector: keep the offset, the ragged edge and an occasional unfinished block.
- **Grain in screen space** crawls during camera moves: generate it in canvas space, at the buffer resolution, and let the camera scale it.
- **Stylus parked over the subject or a note:** park it in empty paper, or take it off frame.
- **Too many objects on one page:** a page for a 50 s film holds about six drawings and a dozen short notes; plan the whole page before drawing the first line, and leave the final title's space empty until the end.
- **A drawing that is too small to read when the page is whole:** size objects for the final pull-back, then push in for detail.

## Build notes

- Recommended render path: **canvas**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
