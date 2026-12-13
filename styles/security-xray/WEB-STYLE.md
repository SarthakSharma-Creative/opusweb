# Security X-ray: Web Style

> The film is seen through a baggage-screening console: objects are never shown, only their dual-energy X-ray image, where every material has its colour (organic orange, mixed green, metal blue, impenetrable black) and every outline comes from thickness, not from a drawing. The operator exists only as actions on the screen: a box dragged around an object, a zoom, a measurement, a material filter, a verdict.

**Category:** Instruments & Evidence · **Good for:** Airport and customs screening, Parcel and cargo inspection, Product internals · **Render path:** `webgl` · **Tech cues:** shader, three.js, css-blend

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **Transmission, not rendering.** Every pixel is the path length of the X-ray through matter, split by material class. Overlaps change the colour (a cable over clothes turns green), walls glow at their edges, solid metal goes dark.
- **The colour code is the language.** Orange = organic (Zeff < 10), green = mixed or light inorganic (Zeff 10–18), blue = metal (Zeff > 18), black = nothing got through. The legend sits on screen; the audience learns it within seconds.
- **A machine with a person behind it.** The console chrome (lane, belt speed, clock, bag counter, material legend, function keys, status) is always readable; decisions arrive as operator actions on the screen. If there is a voice, it is that operator in the first person: few words, flat, saying only what the screen cannot (a conclusion, a dry aside), never reading out the rule or the numbers already on screen.
- **Things are understood by their insides**: the coil in a hair dryer, the strings of a guitar, the gears in a toy car, the spine of a book.
- **Real rules.** When the image is judged, the rule on screen is a real, sourced regulation.

Not Sci-fi Hologram HUD (no invented glowing chrome: the console is plain, functional, dark), not Exploded Teardown (objects are never taken apart or lit as solids), not Under the Microscope, not a medical scan film (luggage, belts, trays, a checkpoint), not a keynote (no slides, no centred title pages).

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

`#080F1A`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- **Machine voice**: a monospace (e.g. IBM Plex Mono, OFL), 15–22 px for chrome, 56–64 px for the clock and counter, about 32 px for the status word. **English only**, upper case for states and keys, as a real console would print…
- **Operator voice** (labels, rules, verdicts): a CJK sans (e.g. Noto Sans SC, OFL, subset to the characters used) at **34–44 px** on screen, bold, with the English line under it in the monospace at 17–22 px. One line per language.…
- Labels attach to the object with a leader line or sit in a panel beside the image; verdicts are stamps (tick or cross, word, English line) that land after the hold.
- Every image carries its stamp (bag number, time): it keeps the clock visible in tight shots.
- Nothing the viewer must read under 18 px at 1080p; legends and chrome may go to 15 px. Sizes are on screen: when the outside camera pulls back (scale < 1), anything the viewer must read waits for the push in, or is set larger.
- **Subtitles** (when there is a voice) are the operator's log: a dark plate fixed to the frame's bottom left (not to the console, so it never moves with the camera), a thin white bar on its left edge, Chinese 36 px over English 24…
- Holds: a judged frame shows object, rule, number and leaves 2.5 s before the verdict; verdicts stay ≥ 1.5 s; labels ≥ characters ÷ 4.5 + 1.5 s.

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **The scan curtain.** A bag crosses a line; behind it the grey preview turns into colour column by column. *Fits content like:* revealing the contents of anything sealed; a product's insides at launch; a parcel at a sorting hub.
- **Box, zoom, read.** The operator drags a box, the image zooms, a panel with the reading slides in, a verdict stamps. *Fits content like:* a compliance rule; a defect found on an assembly line; a counterfeit check.
- **Measure against a rule.** Rulers on the image give a size; a same-scale outline of the limit sits beside the object. *Fits content like:* cabin-bag sizes; a part tolerance; a dose or volume.
- **Material filter.** Organic strip or metal strip wipes away one class to show what remains. *Fits content like:* finding the battery in a toy; wiring inside a wall; the metal frame of a shoe.
- **Into CT.** The flat image cannot tell; a tear into a rotating 3D volume shows what it is, and something moves. *Fits content like:* an animal hidden in a box; the mechanism of a watch; a component stack in a phone.
- **Rescan.** The same bag again, without the removed item; a dashed outline marks where it was. *Fits content like:* before/after; a fix verified; a recall.
- **The shift.** Clock, counter and the sky behind the glass carry hours in seconds; a summary table closes it. *Fits content like:* a night at a sorting centre; a year of shipments; a launch day.

## Quality gate seeds

Test the page against each of these before delivery.

- **Wrong colours for the material.** Aluminium is green-blue, steel blue, lithium cells blue-green, glass and bone green, water and food orange. Check every prop's class; a black area must be a genuinely thick, dense object.
- **Clutter.** Too many overlapping objects turn into mud. Keep 4–8 readable objects per bag, iconic shapes (keyboard grid, coil spring, J-hook) and vary the classes.
- **Thin things vanish** (a strap seen flat, a 1 mm plate): raise density or thickness until it reads at the shot's scale.
- **Open meshes and mirrored meshes** produce flecks and negative thickness (see §2).
- **Text over the image.** Panels go beside the object; dim the image outside the operator's box rather than covering it.
- **Flat side view.** Low objects look like a strip in the side view; use it for tall or layered things, not for crops.
- **Facts.** Screening rules differ between domestic and international flights and between airlines; quote the exact rule for the route you show, keep FACTS.md with source URLs and wording.

## Build notes

- Recommended render path: **webgl**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
