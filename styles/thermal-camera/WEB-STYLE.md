# Thermal Camera: Web Style

> The film is seen through a radiometric thermal camera: a low-resolution, slightly noisy picture in an iron palette where brightness means temperature, with the camera's own instruments on screen (colour scale, spot meters, area boxes, isotherm, hot-spot tracker). A scan line or a split turns the ordinary night picture into heat, and every number on screen is read off the temperature image itself.

**Category:** Instruments & Evidence · **Good for:** Building and energy inspection, Wildlife at night, Machines and electrics · **Render path:** `css-svg` · **Tech cues:** css-blend, noise

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **Temperature is the picture.** Every pixel is an apparent temperature mapped through one palette and one scale; brighter means warmer, always. Nothing is coloured for drama.
- **It looks like a sensor.** A coarse grid (320×240 or 640×480 class, cropped to 16:9) blown up to the frame, optical softness, temporal noise, column stripes, lens shading. Never a clean gradient.
- **Physics decides what glows.** Surfaces get temperatures from heat flow (indoor vs outdoor, thermal bridges, leaks, bodies, engines), then emissivity and reflection decide what the camera reads: glass and bare metal look cold because they mirror the sky.
- **The instruments are diegetic.** Colour scale with its range, spot meters, boxes with max/avg, isotherm, hot-spot tracker, time stamp: the camera's screen, not a slide.
- **Two eyes, one place.** The visible picture is the baseline; the thermal picture is the revelation. The switch between them is a native move.

Not Sci-fi Hologram HUD (no glowing wireframes, no invented sci-fi chrome), not Data Storytelling (no charts on paper), not a neon colour grade (no false colour without a scale), not Under the Microscope (no lab optics).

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

`#000008` `#120554` `#4D0894` `#991294` `#DB3352` `#FA7812` `#FFBF21` `#FFFADB`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- **Roles**: a monospace for readings, scale ends, time stamp and measurement names (IBM Plex Mono, 22–40 px); a sans for labels (Noto Sans SC for Chinese 24–40 px, Inter for English 20–32 px). OFL, self-hosted, CJK subset to the…
- **Labels belong to the camera or to the world**: a spot meter's value sits beside its crosshair; a label hangs on a leader line to the thing; the scale and the time stamp sit at the frame edges. No title bars, no centred captions.
- Bilingual labels are two lines, one language each. Numbers keep one decimal and flicker in the last digit at the meter's refresh rate; the value registered for reading time is the measured median.
- Nothing below 20 px at 1080p. Each label holds ≥ max(1.5 s, characters ÷ reading speed + 1.5 s) (CJK 4.5 chars/s, Latin 15 chars/s), measured from the moment it is fully on screen.

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **The scan line.** A line crosses the frame and everything behind it turns to heat (or back). *Fits content like:* a server room at night; a kitchen before service; a forest edge at dusk.
- **The split that travels.** A fixed vertical split while the camera moves: the world slides from heat into plain sight. *Fits content like:* pipes in a floor; wiring behind a panel; blood flow under skin after exercise.
- **Level and span.** Narrowing the scale until faint structure appears (veins, joists, wet patches). *Fits content like:* underfloor heating; moisture in a ceiling; a cooling solder joint.
- **Isotherm alarm.** Everything above a threshold turns one colour. *Fits content like:* overheating breakers; fever screening of a crowd of animals; leaking seals on a cold-store door.
- **The hot-spot tracker jumps.** A max marker goes to the hottest point and leaps when something new warms up; between leaps it holds still on that point. *Fits content like:* a phone charger on a desk; an eye opening; a bearing…
- **Same scale, two times.** Before and after side by side, locked, read, judged. *Fits content like:* a repaired roof; a fever going down; a machine after maintenance.
- **Ghosts.** Heat left behind where something was: a car that drove off, a hand on a table, a body on a bed. *Fits content like:* a crime-free mystery; who sat where; how long ago.

## Quality gate seeds

Test the page against each of these before delivery.

- **Glass is not transparent.** Infrared does not see through windows; lit rooms look no warmer. Never show interiors through glass in the thermal pass.
- **Reflections lie.** Shiny metal and glass show the sky's cold or a lamp's heat, not their own temperature. Measure on matte, high-emissivity surfaces, or say what is reflected.
- **Too clean reads as CG.** Without noise, optics blur and a coarse grid, the image looks like a gradient render. Simulate the sensor, then upsample.
- **Moiré from fine geometry** (railings, grilles, branches): supersample the thermal pass and blur before decimating to the sensor grid.
- **Numbers must match colours.** Read every value from the same temperature buffer that is coloured; register the measured median for reading time; keep the scale range visible whenever a value is shown.
- **Comparisons on different scales are meaningless.** Lock level and span before judging.
- **Trackers must not chatter.** The per-frame hottest pixel is noisy: two equally warm spots (two eyes, two bulbs) swap places from frame to frame and the marker jitters by whole sensor pixels. Find the hot point once from the…

## Build notes

- Recommended render path: **css-svg**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
