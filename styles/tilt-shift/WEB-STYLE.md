# Tilt-Shift Miniature: Web Style

> A real-looking place photographed from high above with a tilted lens and a time-lapse camera, so the whole world reads as a tabletop model.

**Category:** 3D & Miniature · **Good for:** City promos, Real estate, Transport · **Render path:** `webgl` · **Tech cues:** shader

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

A place seen from high up through a **tilt-shift lens**: only a thin horizontal strip of the frame is sharp, everything above and below melts into blur. The eye reads that as a macro shot of something small, so the world becomes a model. Two more things make the trick work: **saturated, sunny colour** (model-railway paint) and **time-lapse** (vehicles and people move in fast, jittery steps like wind-up toys).

Not a toy or clay render (the world is photoreal, only the lens and the clock make it small), not a game's top-down view (no UI, no clean flat shading), not drone footage (the band, the saturation and the stutter are mandatory).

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

## Type seeds

Choose real web fonts that fit this; keep the roles.

- Subtitles belong to the world's own signage: a panel in the graphic language of the place's signs (road sign, platform board, harbour notice…), an open sign-revival font (Overpass, OFL, is a Highway-Gothic revival), sitting…
- A **time-lapse clock** with a speed readout (e.g. `×24 TIME-LAPSE` / `×1 REAL TIME`, monospace) is the audience's speedometer for the native trick; use it whenever speed changes carry meaning.
- Titles live in the world: letters on a roof, a sign or a field, placed where nothing blocks them, lit or revealed on the beat.

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **The speed drop (×40 → ×1).** Time crashes to real speed on one detail. *Fits content like:* one worker finishing a shift; a child dropping an ice cream; a proposal on a crowded pier.
- **The band as pointer.** Slide or narrow the sharp strip to steer the eye. *Fits content like:* a courier through a market; a single wrong-way skier; one boat leaving port.
- **God's-eye system.** The place as a sequencer or machine. *Fits content like:* a port unloading ships; an airport's turnaround; a farm harvest.
- **Long-exposure light.** At dusk, lights leave trails that draw on the world. *Fits content like:* ferries crossing a bay; runners with headlamps; lanterns along a river.
- **The scale reveal.** Rise until the place becomes a pattern. *Fits content like:* a festival from setup to crowd; a school at recess; a city grid at night.
- **Cloud shadows sweeping.** Weather crossing the model. *Fits content like:* a season turning; a mood change; a news cycle.

## Quality gate seeds

Test the page against each of these before delivery.

- Tall buildings plus shallow pitch hide the ground → low to mid-rise buildings, pitch 45°+.
- The subject hides in a canyon or behind a facade → route it on the camera side and let the band follow it.
- Instance caps silently drop actors → cull by distance from the camera (≈ 4× camera height) and raise the cap.
- Simulated vehicles stop short of lines (the jam gap) → subtract it where the story needs contact.
- Focus lags a frame → update actors before the camera.
- A top-down → oblique dive twists → rotate the top-down so its screen-up matches the target shot.
- A close-up from high up is too far → go low and close, small near plane for foreground objects.

## Build notes

- Recommended render path: **webgl**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
