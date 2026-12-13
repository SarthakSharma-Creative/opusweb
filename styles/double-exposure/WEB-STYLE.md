# Double Exposure: Web Style

> A silhouette is a window. A dark animal shape from the first exposure holds a second photograph, the place that animal carries with it, while the world outside the shape is where it is now. Monochrome photographs, warm lamps as the only colour, and a camera that moves the outline and the world inside it at different speeds, so the window and the place slide past each other.

**Category:** Film & Tape · **Good for:** Brand and city films, Documentary and series openings, Music video intros · **Render path:** `webgl` · **Tech cues:** webgl2, shader, three.js, css-blend

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **Animal silhouette × landscape.** The subject is a clean, recognisable animal profile (a horse, a fox, an owl in flight, a hare, a turtle); its fill is a real landscape or townscape photograph that belongs to it (its meadow, its marsh, the farm it grew up on, the island it returns to). The pairing is the meaning; the outline is never filled with a flat colour or a texture.
- **Two speeds.** Whenever the camera or the animal moves, the photograph inside the silhouette moves more slowly than the outline (or follows the body, never the frame). That parallax is what makes the medium move on screen.
- **The animal is alive.** It breathes, shifts its weight, lifts its head, beats its wings, swims. Its body deforms the way the real animal's body does, and the photograph inside bends with it. A rigid card sliding across the frame is the opposite of this style.
- **Monochrome photographs, warm lamps.** Licence-clean photographs (the user's own, or CC0 / public-domain files from Wikimedia Commons; check the licence on each file page) printed in black and white with a faint cool shadow / warm highlight split; the only saturated colour is the warm light of lamps, windows and city lights inside the windows.
- **Two images become one.** The medium's strongest moment is register: the place inside and the place outside slide into alignment and become a single photograph.

Not Vintage Collage (no paper cut-outs, no mixed print processes), not Ukiyo-e or Paper-cut (no flat graphic fills: the fill is always a photograph), not Shadow Puppetry (the silhouette is a window, not a lit cut-out), not a keynote (no header bars, no centred title cards, no slide transitions).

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

- Very little type. Subtitles are quiet: a serif (e.g. Noto Serif SC 600 for Chinese, Newsreader italic for English; both OFL), Chinese about 36 px over English about 28 px, one line each, on a barely visible soft shadow; no box,…
- Subtitles sit in the empty part of the outside world (sky, water, snow), never across the silhouette's fill; move them per cue (bottom left, bottom right) when the animal occupies a corner.
- Titles and credits are developed like a print: they appear blurred and sharpen, baked into the image so they take the grade, vignette and grain. A vertical Chinese title works well beside a wide horizon.
- Reading time: every cue holds ≥ max(1.8 s, speech + 0.6 s); title and credit pass `readcheck.mjs`.

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **The window.** A silhouette filled with the place it belongs to, sliding at a different speed from its outline. *Fits content like:* an emigrant's profile holding a hometown street; a train carrying its destination; a migratory…
- **Develop the second exposure.** The shape stands dark first, then on a shutter click the photograph prints into it, rising from the bottom. *Fits content like:* a memory arriving; a product showing what it is for; a building…
- **Through the window.** The camera pushes into the shape until the fill is the whole frame, which becomes the next scene. *Fits content like:* entering a person's memory; going from a map to a city; a chapter hand-over.
- **Lamps inside.** Points of warm light come on one by one inside the fill, following the body. *Fits content like:* a town waking up; members of a network joining; a list counted without numbers.
- **Superimpose, don't morph.** One whole silhouette fades in over another at the same place, their fills screen-blended, the motion rhythm handing over continuously. *Fits content like:* a child becoming an adult; a seed becoming…
- **Cross the surface.** One continuous move through a waterline or a cloud layer, the animal on one trajectory above and below. *Fits content like:* a launch; a diver surfacing; a plane breaking through cloud.
- **Register.** The place inside and the place outside slide into alignment and become one photograph; the outline loosens to a faint veil and a thin warm line. *Fits content like:* arriving home; a plan becoming a building; a…

## Quality gate seeds

Test the page against each of these before delivery.

- **Mush.** Two busy photographs overlaid read as grey noise. Fix: one side simple (sky, water, mist), the other detailed; outside lighter than inside; rim darkening and halo.
- **Sticker silhouettes.** A hard-edged shape sliding at constant speed reads as a cut-out on a background. Fix: rim and halo, a slower fill, and a body that deforms with its locomotion.
- **Shear instead of swimming.** Offsetting the mask's sampling with a sine makes the whole body shear left and right while the photograph stays fixed. Fix: a displacement field along the body axis, sections perpendicular to the…
- **The averaged loaf.** Interpolating two outlines gives an in-between shape that is neither animal. Fix: superimpose the two whole silhouettes (§2).
- **Features in the wrong place.** A bright window in the photograph landing on an eye, a gill or a fin reads as a light bulb or as something poking through the outline. Fix: move the photograph so the lit band crosses the middle…
- **Unreadable fills.** The photograph's sky becomes a flat grey band inside the body. Fix: place the strongest band across the body; lift the sky.
- **Misaligned "same place".** Two different photographs never register. Fix: one photograph used twice, inside and outside, with two grades or keyed differently (lit buildings for the shore, a broken reflection for the water).

## Build notes

- Recommended render path: **webgl**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
