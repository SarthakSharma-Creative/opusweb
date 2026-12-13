# Gilded Illumination: Web Style

> The whole frame is one gilded miniature painting, and the story happens inside it: flat mineral pigments inside firm ink outlines, white-lead highlights and dots, and real gold leaf (laid in squares, with seams, burnished) that only shines when a light inside the picture moves across it. No book, no page, no desk: the picture fills the screen edge to edge, and at the end it can be revealed as one whole painting inside its own border.

**Category:** Traditional Crafts · **Good for:** Fables and picture-book stories, Holiday and festival shorts, Brand and origin stories · **Render path:** `css-svg` · **Tech cues:** noise

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **Flat pigment, firm line.** Every shape is one flat colour, a darker band just inside the outline, a **firm ink outline** (never hairline: at least ~2.5 px on screen in a wide shot, thicker in close-ups) and white-lead strokes on the edges that face the light. No gradients that model form, no soft shading.
- **Gold is a material, not a colour.** Gold leaf is laid in squares: you can see the leaf blocks, their seams and overlaps, a little red bole where the leaf broke, punched dots. It lies dark and warm until a light crosses it; then the squares flash one by one (each one tilted a little differently) while the pigment beside it stays matte. That contrast is the style's signature. Anything yellow on screen is either real leaf with that texture or a pale pigment that cannot be mistaken for it; never a flat yellow standing in for gold.
- **White lead in strokes and dots.** Besides the edge strokes, white lead is laid as dots: triads on foliage and rock, a row of pearls along a hem, a band of pearls on a vermilion ring. They are what makes a flat shape read as painted, not as a vector illustration.
- **The picture is the place.** The camera lives inside one painted world. Text, when there is any, lives inside the picture too: a speech scroll, a plaque in the border, an inscription.
- **The world is painted too.** Mountains, trees, buildings, figures, water and sky use the same palette and the same outline-and-highlight rule. Nothing switches to photographic or 3D-shaded rendering.
- **Night is deep ultramarine.** The dark of the picture is the blue ground sinking toward a deep lapis, never black and never grey. When light returns, the sky stays a deep blue: the world gets brighter because its gold lights up, not because the blue turns pale or the whole frame is lifted.
- **Medieval pictorial logic.** Mountains are clusters of stepped, leaning spires; skies are blue grounds with gold stars and scalloped clouds; distance is shown by size, overlap and paler pigment, not by atmosphere.

Not Stained Glass (no lead cames, no transmitted light), not Art Deco (no streamlined geometry, no metallic gradients as decoration), not Ukiyo-e (no woodblock bleed, no bokashi), not Paper-cut Lightbox, not a fantasy game map, not a flat vector illustration with yellow circles.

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

`#22379A` `#C8321F` `#3F8F7A` `#D97A8A` `#2A1A10` `#C99A3E` `#EFE2C4`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- *Reference:* titles and inscriptions in Uncial Antiqua (display capitals) or Grenze Gotisch (lowercase Gothic); explanatory words and subtitles in IM Fell English (roman and italic) for English and Noto Serif SC for Chinese, in…
- **Sizes**: text meant to be read ≥ 40 px at 1080p for titles, ≥ 32 px for English subtitles, ≥ 34 px for Chinese.
- **Reading time**: hold ≥ CJK ÷ 4.5 + other ÷ 15 + 1.5 s, and ≥ 1.8 s, from the first frame the block is complete. Text is revealed by a pen wipe, never typed letter by letter.
- **Subtitles are a speech scroll, fixed in one place**: a vellum banderole at the bottom centre of the frame (Chinese line, English line) that unrolls when a line is spoken. It is part of the style. It never moves sideways and…
- **Compose for the scroll**: the hero is kept out of the lower-centre band while a line is up (higher in frame, to one side, or the camera lowered), rather than moving the scroll.

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **The touch.** A small light (a flame, a spark) touches a large piece of leaf; two thin rings of gold light spread from the point of contact and the leaf squares light one after another as they pass, while rays around it light in…
- **Gold laid, then lit.** Gold appears dark and warm; later a light crosses it and each leaf square flashes in turn while pigment stays matte. *Fits content like:* revealing a finished seal; an inventory of treasures; a medal list.
- **Lit by a lamp.** A light moves through the picture and the gold brightens only near it, then sinks back after it passes. *Fits content like:* a guide, a teacher, a product that changes what it touches.
- **Into the material.** Pull out of a macro of leaf (squares, seams, punches) into the picture. *Fits content like:* where a thing comes from; an opening that starts from texture.
- **Continuous narration.** The same figure appears several times in one painting, each at a later moment of the story; the final pull back shows them all. *Fits content like:* a journey; a process with stations; a life.
- **Through the frame.** A quatrefoil or foliate frame holds a close-up; the camera pushes through it into the big picture. *Fits content like:* introducing a hero; a chapter change.
- **Painted in layers.** A figure or a title appears in the order it is made: bole, gold and its flash, then colour, inner rim, ink and white lead. *Fits content like:* a reveal; a signature; a product being made.

## Quality gate seeds

Test the page against each of these before delivery.

- **Shading creeps in.** Soft gradients make objects look plastic; model with the rim band and white-lead strokes only.
- **Flat-illustration drift.** Thin lines, no white dots, gold as plain yellow discs: the picture turns into a modern vector illustration. Keep the ink firm, add white-lead dots, show the leaf squares.
- **Gold everywhere, lit all the time.** If gold shines all the time, the light has nothing to reveal. Keep gold dark until its moment.
- **The white-out climax.** Pushing the lit leaf's brightness up (or adding a big glow) turns the brightest moment into a yellow-white blur and erases the leaf squares. Light the climax with more gold, not with more white: rings,…
- **Day by brightening.** Raising the whole frame's brightness or saturation, or turning the night sky light blue, to show that the light came back looks like a colour-correction slip and kills the deep ultramarine. The sky stays…
- **Wandering subtitles.** A scroll that jumps between left, centre and right, or changes width with each line, reads as an error. Fix its place and size; move the camera or the hero instead.
- **Picket-fence mountains.** A row of spires of the same height reads as a fence. Group spires in clusters (one tall, smaller ones leaning off it), vary the gaps, and stack two or three ranges, paler and smaller behind.

## Build notes

- Recommended render path: **css-svg**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
