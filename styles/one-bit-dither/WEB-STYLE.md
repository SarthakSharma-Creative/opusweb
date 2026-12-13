# 1-bit Dither: Web Style

> A real 3D world shown with exactly two inks: every grey becomes a pattern of dots that is fixed to the surfaces, outlines come from depth and normal breaks, and printed things (fax prints, newspapers, labels) carry their own physical dots. The camera moves freely through it; the pattern never swims.

**Category:** Screens & Interfaces · **Good for:** History told through a chain of media, Printing, scanning and signals, Night scenes and space · **Render path:** `webgl` · **Tech cues:** shader, three.js, canvas2d, css-blend, halftone

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **Two inks, no grey.** Every pixel is ink or paper. Tone is density of dots; there is no anti-aliasing, no grey text, no soft gradient on screen.
- **The dots belong to the surface.** The dither threshold is attached to each object (object-space, octave chosen from the screen footprint), so when the camera dollies or an object turns, the pattern rides with it like a printed texture.
- **Drawn edges.** Depth and normal breaks become one-pixel lines: ink where the surface is light, paper where it is dark. A black object against a black sky still has a white rim.
- **Each medium has its own dot.** The world is ordered dither (8×8 Bayer); a fax or photo print is error diffusion (organic Atkinson dots) at a fixed physical pitch; a newspaper photo is a 45° halftone screen whose dot size follows tone. When the camera passes from one medium to another, the kind of dot changes with it.
- **Low internal resolution, large shapes.** The frame is rendered at 960×540 and scaled up with nearest neighbour; detail is chosen for that grid.

Not Halftone Dossier (that is printed paper and flat collage, not a navigable 3D world), not Woodcut or Copperplate (carved line, not dot density), not CRT ASCII Terminal (no glyph cells, no phosphor), not a greyscale render with a filter on top.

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

`#16161A` `#E9E6D6`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- All text lives in the world: written, typed, stencilled, printed or stamped on an object, then dithered like everything else. No overlay captions.
- Text is drawn high-resolution on the object's own canvas, bold enough to survive the 960×540 grid: CJK glyphs at least 11 internal px tall where they must be read (22 px at 1080p), Latin cap height at least 9 internal px. Thin…
- Roles: handwriting for logs and notes (a kai-style CJK hand, a casual Latin hand), typewriter for labels, a newspaper serif or condensed grotesk for print, a heavy sans for stamps and stencils. Fonts are OFL or Apache, subset to…
- Bilingual lines: one line per language, native line first and larger.
- Reading time: hold ≥ CJK characters ÷ 4.5 + other characters ÷ 15 + 1.5 s, measured from the frame where the line is fully in frame and legible. The camera may drift slowly while text is read; it may not cut or cross it.

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **Print it line by line.** A picture appears one scan line at a time on paper (fax drum, plotter, receipt). *Fits content like:* a weather chart arriving at a ship; a wanted poster on a police printer; a newborn's first scan.
- **Change of dot.** Pass the camera from world to print to page: ordered dither becomes error diffusion becomes halftone. *Fits content like:* a photograph's journey to a newspaper; a satellite image to an atlas; a painting to a…
- **Fall through the dots.** Push into a printed dot until it fills the frame, resolve the next world from coarse blocks. *Fits content like:* entering a memory; going inside a map; a scan becoming the room it shows.
- **Inversion strike.** Swap ink and paper for one frame at an impact. *Fits content like:* a stamp or verdict; a camera flash; a lightning strike; a gunshot.
- **Rim in the dark.** A dark object against a dark ground gets a paper outline from the edge rule; a backlit object becomes a drawn contour. *Fits content like:* a spacecraft; a statue at night; a lighthouse.
- **Density time-lapse.** A window, sky or wall goes from dense to sparse dots over a held move. *Fits content like:* a night passing; a season; a fire dying.

## Quality gate seeds

Test the page against each of these before delivery.

- **Swimming pattern** when the threshold is screen-locked: anchor it to objects and choose octaves per axis.
- **Octave rings on large grazing planes** (fields, floors, roofs seen far off): the octave switch draws concentric bands. Put those planes on a screen-locked threshold layer; they carry no texture, so nothing swims.
- **Stencil bridges on CJK**: cutting bridges through hanzi changes the character (图 reads as 圖). Stencil Latin only, or not at all.
- **Moiré on thin repeating structure**: thicken, reduce the count, or keep it in silhouette; check adjacent frames, not single stills.
- **Grey text**: thin strokes average to paper when minified and vanish; draw text bold or stroked, bias the threshold towards ink, check at 1080p.
- **Emissive or specular lift on ink**: any emissive term or specular highlight on printed paper turns black letters into grey dots; use diffuse-only paper materials with no emission.
- **Grey from the encoder**: every lossy generation (a JPEG frame grab, then an H.264 encode, then another at the mux) smears dot edges into grey, worst on fast moves. Capture lossless frames (PNG into a lossless master) and encode…

## Build notes

- Recommended render path: **webgl**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
