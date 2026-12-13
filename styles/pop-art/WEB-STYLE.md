# Pop Art: Web Style

> Sixties screen-print and pop-art poster language used to tell something: Ben-Day dots fixed to the paper, heavy black key lines, flat red, yellow and blue, plates that never quite register. Every frame is one whole printed poster; the camera pushes into the dots, pulls back to the wall of prints, and moves through the shapes of the print itself.

**Category:** Print & Printmaking · **Good for:** Everyday-object explainers, Brand and product posters, Small data stories · **Render path:** `webgl` · **Tech cues:** webgl2, shader, three.js, canvas2d

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **A printed object, not an illustration.** Four plates (red, yellow, blue, black key) on paper. Every middle tone is a dot screen; there are no gradients, no soft shadows, no transparency.
- **Dots live on the paper.** The screen is fixed in page space at 45°: the closer the camera, the bigger the dots, until one dot is the size of a coin. Distance and emphasis are told by dot size.
- **Repetition is meaning.** The same print pulled again and again, edge to edge, with small differences in register and ink: mass production, copies, sameness. Changing one tile's colourway against the wall is the strongest gesture the style has.
- **Whole-frame posters.** Each shot is a full composition (a poster, a sheet of prints, a wall), not a scene with a poster in it.
- **Telling, not a comic.** No panels or gutters as a reading order, no speech balloons, no onomatopoeia, no acting characters. Information arrives as printed labels and headlines; a voice tells the story.

Not Halftone Dossier (cream archive paper, soft colours, characters), not Risograph Print (pink/blue/yellow soy inks overprinting into new colours), not Silkscreen Travel Poster (scenic places in flat layered colour, no dot screen), not Swiss Motion Graphics (grid type with no printed image), and not a comic book.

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

`#E4232B` `#FFD21F` `#1E62B0` `#141414` `#F8F2E2`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- **Headlines**: a tall condensed grotesque (e.g. Anton, OFL), 100–260 px; colour fill, black outline, an offset shadow in another plate. They are printed in: colour lands from an offset, the key snaps on.
- **Labels**: a paper slip with a black frame and a plate-coloured offset block behind it, tilted ±2°, at a fixed corner of the frame. Headline line (condensed or a heavy grotesque such as Archivo Black, 90–130 px) over one short…
- **Subtitles** are the same paper slip at the bottom centre: Chinese 40 px over English 28 px (Archivo Black), one line each, never wrapped; hold ≥ max(1.8 s, speech + 0.6 s).
- Labels enter with a fast print (0.5 s) where paper and words appear together, and leave by sliding out; nothing fades.
- Page-space type (a word printed on the sheet beside the subject) may be covered by the next copies or carried away by the camera: that is the medium's own exit.
- One headline and one label at a time. No page headers, no centred stacks of text, no bullet lists.
- Reading time: every label line ≥ characters ÷ 15 (Latin) + characters ÷ 4.5 (CJK) + 1.5 s, checked with `readcheck.mjs`.

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **Dot pull.** Start inside the screen (one shade area at zoom ×15–20, the dots as big as coins) and pull logarithmically to the whole print. *Fits content like:* the pixels of a famous photograph; a skin tone that turns out to be…
- **Stamped copies.** One print stamped again and again in rings, faster and faster, until a wall. *Fits content like:* factory output; viral copies of a post; identical houses in a suburb.
- **Plate-by-plate print.** Hide the plates and bring them back one by one (`present({mask})`), sliding into register. *Fits content like:* a product launch; a new version; a portrait assembled from its parts.
- **Dots as data.** A front of growing dots crosses prints; dot size encodes amount. *Fits content like:* a drought across farmland; inflation across a shopping list; a rumour across a city.
- **Colour wave.** One tile flips to a new colourway, then a wave flips the whole wall. *Fits content like:* diversity; a team; a market opening up.
- **Through a letterform.** Cut a counter (the hole of a 0, an O, a P) out of the type sheet and push through it into the next print. *Fits content like:* a year; a score; a price.
- **Mosaic echo.** Pull back until each tile is one pixel of a bigger image whose colours were set by the tiles' grounds; draw the big key line along the tile edges. *Fits content like:* many faces making one face; many cities…

## Quality gate seeds

Test the page against each of these before delivery.

- **It turns into a comic.** Panels, balloons and sound words make it a comic strip; keep labels as printed slips and give the story to the voice.
- **Dots in screen space.** A screen-fixed dot pattern looks like a filter and swims under camera moves; always compute dots in page space.
- **Moiré in wide shots.** Fade dots to flat tint below a few pixels per cell.
- **Dirty paper.** Too much age, roughness or blotchy ink reads as a bad scan; keep it clean and use age only to date a print.
- **Same-colour collisions.** Red on red, yellow on yellow: put a key line or a paper disc between.
- **Blank print moments.** Printing plate by plate from an empty sheet leaves frames of bare paper; start with the first plate already down, and print a label's words together with its paper.
- **A key line that does not match its fill.** When an image is made of tiles, the outline must follow the tile edges; a smooth curve over square cells looks drawn wrong, not misregistered.

## Build notes

- Recommended render path: **webgl**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
