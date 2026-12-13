# Instruction Manual Art: Web Style

> The film is a printed assembly manual: one sheet of off-white paper, black line art in true isometric (45°), flat white parts, faceless people at real proportions, and the manual's own signs (step numbers, parts call-outs, dotted guide lines, flat arrows, magnifier circles, a do/don't box) telling the story. The view never turns; the camera only travels over the page.

**Category:** Line Diagrams · **Good for:** Assembly and set-up guides, Safety instructions, Product onboarding · **Render path:** `css-svg`

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

Rules (they define the style):

- **One angle: true isometric, orthographic.** Azimuth 45° (every object is seen across one vertical edge), elevation 35.264° (arctan 1/√2): the three axes meet at 120° on screen, horizontal edges run at 30°, vertical edges stay vertical, nothing gets smaller with distance. The whole film keeps this one angle.
- **The frame is the paper.** The page is seen square-on; there is no desk, no folded card in 3D, no perspective on the sheet. Every shot is a part of one printed page.
- **Line art with flat fills.** One ink line weight, flat colour, at most three values per object (top lightest), no gradients, no cast shadows.
- **Yellow means "new in this step".** The part added in a step is safety yellow and turns white once it is fitted. Nothing else is yellow (the subtitle marker excepted). The audience learns this in the first steps, so a late yellow can carry the ending.
- **The manual's signs do the explaining**: step numbers, parts boxes with counts, dotted guide lines, arrows lying in the isometric planes, rotation arrows, magnifier circles, a do/don't box, a "click" mark. On-screen words are only numbers and counts.
- **Faceless people at real proportions** whose hands always do something.

Not Isometric Infographic (no coloured diorama, no data panels), not Isometric People Scene (no painted scene, no faces), not Blueprint (dark ground, technical dimensions), not Exploded Teardown (no rendered product, no photoreal materials), not a slide deck (no header bars, centred titles or page turns).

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

`#F4F1EA` `#1E1D1B` `#FFFFFF` `#ECE8DF` `#DCD7CC` `#F7D35A` `#F2C230` `#DEAA1F`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- On the page only step numbers (a geometric sans, e.g. Inter 700, about 150 px at 1:1, top left of each step's area, printed on the paper and moving with it) and counts in parts boxes ("4×", Inter 600). Everything else is said by…
- **Subtitles** bottom left, left-aligned: Chinese (e.g. Noto Sans SC 500, 38 px) over English (Inter 500, 32 px, ink at about 78 %), one line each, an 8 px yellow bar on the left marking the line being spoken. No box, outline or…
- A title, if any, is printed on the page like a manual's cover or footer, never a title card over the picture.

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **Parts explosion.** The box opens and its parts fly along their own dotted lines to a counted parts list. *Fits content like:* unboxing; a kit's contents; what a product is made of.
- **Line art grows.** Floor line → object → people → arrows → magnifier, then the flat colours. *Fits content like:* a step being built up; a scene appearing.
- **Arrow-driven assembly.** A flat arrow in the isometric plane, then the part follows it and lands. *Fits content like:* any fitting, inserting, sliding step.
- **New part yellow.** The new part is yellow, then turns white. *Fits content like:* what changed in this step; the one new thing at the end.
- **Magnifier circle.** A small ring on the spot, a leader line, a big circle redrawn at 3–4× with a hand and a rotation arrow. *Fits content like:* tightening, pressing, a latch, a connector.
- **Do / don't box.** One white rounded box split in two: red ✗ beside blue ✓, drawn as strokes. *Fits content like:* safety rules; common mistakes; two ways to hold something.
- **Push through a shape.** The camera dives into the ✓ cell or a magnifier circle and comes out in the next picture. *Fits content like:* zooming into the right way; changing scene inside one page.

## Quality gate seeds

Test the page against each of these before delivery.

- **The assembly must be one model with a state table.** Every picture of the object (every step, the parts list, the final page) is drawn from the same function with a state; write the table first (step → what is added → what the…
- **Footprints and guide lines come from the same geometry.** A dotted footprint must be the finished object's real corners; a guide line runs from where the part lies to where it lands. Parts in a box lie flat, stacked at real…
- **Knees bend with the body, not the world.** Set the knee hint from the body's heading, or a pose that is right facing one way breaks when the figure turns.
- **Kneeling hip height comes from leg length**: knee on the floor + one thigh length. A half-kneel: the kneeling knee under the hip, thigh vertical, shin and instep flat behind; the other foot flat, knee about 90°, shin vertical.
- **The far leg is one shade darker** than the near leg, so crossed or overlapping legs never merge into one shape.
- **Sitting on the floor**: cross-legged with the knees open and low and the shins crossed in front reads as sitting; a pelvis on the floor with legs straight forward reads as falling over.
- **Standing**: weight on one leg, the other relaxed and turned out, hips and shoulders tilted against each other. Feet together and arms hanging make figurines.

## Build notes

- Recommended render path: **css-svg**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
