# Firefly Pointillism: Web Style

> Thousands of soft, breathing points of light on black make up the people, animals, grass, moon, rain and words. The points are never created or destroyed: they scatter, fly off and gather somewhere else as something new, and that is how this style tells a story. A moving pointillist painting, or a summer night of fireflies.

**Category:** Light & Lines · **Good for:** Picture-book stories, Many becoming one, Night and nature lyric · **Render path:** `css-svg` · **Tech cues:** css-blend, particles

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **Black is more than half the frame.** All light comes from the points themselves: no ambient light, no gradient sky, no solid surfaces.
- **Everything is the same kind of point.** Characters, grass, moon, stars, rain and titles come out of one renderer and differ only in colour, density and focus.
- **Depth is size and blur.** In-focus points are small and sharp, out-of-focus points become large, faint discs. Particles pulling from blur to sharp *is* focusing, and focusing is how a form appears.
- **Forms are outlines.** A character is a dotted silhouette (dense outline points, sparse fill), read through pose and action, never through a face.
- **Conservation.** One pool of particles for the whole film; every point is always something (a river → a road → a crowd; falling snow → a city's windows → the title). This is what lets every transition flow instead of cut.

Not a digital-rain, hologram or dark-keynote look (no cold blue, no wireframes, no tech); not a particle-logo reel (there are characters and a story); not a fluid gradient; not iron filings or hard pixels. The points are always round, soft and warm.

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

`#050708` `#060907` `#B2A076` `#F5ECC6` `#A3B286` `#EEF5D6` `#A6B279` `#F0F5C8`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- **Titles and credits are made of points**: the text is rendered to a mask and sampled on a jittered grid (not randomly), one particle per sample. A 140–170 px CJK title needs about 3,400 points, a 30–40 px Latin line about 800;…
- **Subtitles** are plain type burned in (legibility first), a soft brush-like CJK face such as LXGW WenKai (OFL): Chinese ≈ 40 px in warm cream, English ≈ 28 px a little dimmer, centred at the bottom, no outline, no plate, only a…

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **The pour-in**: a stream of light enters from off-frame and lands, point by point, as the world and its characters.
- **The guiding light**: the single brightest point in the film (strong halo) leads the eye and can become a character's eye.
- **Synchronous flash**: a ripple delayed by distance (`1 + 2.6·exp(−((t − t0 − d/v)/0.08)²)`), or the whole field at once. *For*: an answer, a connection, "the world heard".
- **Swirl gathering**: points rotate around the new form's centre while they fly and focus. *For*: a summoning, a birth, many becoming one; the same move scales from a life-size animal to one taller than the frame.
- **Gust change of scene**: delay by screen x (one side leaves first), a wind vector, scatter; streaks come from motion blur. Wind direction is story direction (following wind = travel, head wind = storm).
- **Going out**: blown apart and not re-formed, brightness down to 1–2 %, embers left on the ground. *For*: loss.
- **Identity swap**: the same points change role without a break in the picture (a sun → a clock face, sparks → a flock of birds → the title).

## Quality gate seeds

Test the page against each of these before delivery.

- **Green fog**: background bokeh, out-of-focus grass and fireflies add up to a haze and the black is lost. Keep fireflies mostly dark, background bokeh at 0.1–0.38, near blurred grass around 0.2.
- **Walls of light**: distant points on one horizontal line read as a lit wall; give them height above ground and random depth, and soften ripple fronts.
- **Hard distribution edges**: a uniform random band draws a visible line; use power-law vertical distributions.
- **Unreadable characters**: fill points alone are a cloud; outlines need about 0.7 points per pixel and occlusion culling. A standing animal seen from the side hides its far legs behind the near ones: stagger the feet so all four…
- **Shapes dissolving at the peak**: a per-particle scatter on a big character turns it into a column of dots; for a hero action, move the rig and keep the shape.
- **Unreadable text**: random sampling or moving after landing; sample on a jittered grid and freeze.
- **Low-resolution levels**: energy splatted at ⅛ resolution must be divided by res², or the frame turns white.

## Build notes

- Recommended render path: **css-svg**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
