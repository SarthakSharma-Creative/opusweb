# Color-Coded Mechanism: Web Style

> A real mechanism built in 3D and coloured like an anatomy plate: a pale ground, one flat colour per subsystem, the part being explained in a single accent. The machine runs truthfully (true ratios, true rates, true physics), and the camera cuts it open, explodes it by system and follows the force through it.

**Category:** Line Diagrams · **Good for:** How machines work, Product and engineering explainers, Science teaching · **Render path:** `webgl` · **Tech cues:** shader, three.js, svg, 3d

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **Colour is the structure.** Every part takes the colour of the system it belongs to (energy source, transmission, control), everything else is one light neutral. A viewer reads the machine's organisation from the colours before reading a word.
- **Soft cel, own-colour outlines.** Two-tone flat shading with no reflections; every part is ringed in a darker shade of its own colour, never in black.
- **The machine is true.** Wheels turn by their tooth ratios, the oscillator swings at its real rate, numbers on screen are computed from the model. Slow motion is stated on screen.
- **Cut, explode, follow.** The camera's job is to open the object: section cuts with hatched faces, exploded layers by system, a tracking path along the force.
- **One thing to read at a time.** A single primary label, everything already explained steps back to mid grey.

Not Exploded Teardown (no product photography, no materials, no real-brand object), not Blueprint (light ground, filled solids, not line-only), not Isometric Infographic (a perspective camera that moves through the object, not a fixed diorama), not Glass Product Render (opaque, matte, no refraction).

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

`#F3F0EA` `#DDD8CF` `#25282D` `#E6B94F` `#79B09F` `#8A97D4` `#E8472A`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- **Roles**: a neutral grotesk for titles and labels (e.g. Inter, 600–650 weight, tight tracking); a monospace in caps with wide tracking for figure lines, readings and units (e.g. IBM Plex Mono); a CJK sans for Chinese (e.g. Noto…
- **Three levels only.** Primary: a headline (60–64 px) or the label of the part being explained (name ~30 px ink + one 18 px line). Secondary: what was already explained, name ≥ 22 px mid grey, its line greys and lingers before it…
- **Labels grow out of the part**: a leader draws from a dot on the part, a colour dot in the system hue pops, the text slides in. Re-project every frame; when a label would cover a part, pin it to empty space and keep the leader;…
- **Comparisons** (ratios, before/after): the number is the primary (≥ 120 px), the two ends that produce it are secondary with leaders, all held in frame ≥ 2.5 s.
- **Subtitles**: bottom left, no plate, Chinese ≥ 34 px over English ~22 px, one line each; compose the subject away from that corner. Chinese on screen only in subtitles and short ≥ 34 px lines; labels are English. Hold ≥ max(1.8…
- **The credit** belongs in the style as a drawing's title block: ink rules, mono field names, values in the grotesk.

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **Dye by system.** A grey machine takes its colours in the order energy flows. *Fits content like:* the power path in a drone; the signal chain in a radio; the blood route in a pump.
- **Section with hatching.** A wedge or plane cuts the housing; the cut faces hatch in world space. *Fits content like:* a valve body; a camera lens barrel; a lock cylinder.
- **Explode by system, remove one layer.** Layers lift apart; pulling one out shows what it was doing (a motor over-revs without its governor). *Fits content like:* a brake without its caliper; a router without its clock; a dam…
- **Follow the force.** A low tracking shot from source to sink while the dye travels with it. *Fits content like:* a bicycle drivetrain; a heat path in a laptop; water through a turbine.
- **True slow motion of one contact.** Speed curve down to deep slow motion into a single interaction, silence, then its sound. *Fits content like:* a shutter curtain; a ratchet pawl; a relay closing.
- **Parameter drag.** A control in the accent changes one input; readouts and a small curve recompute from the model (style frame 3 in `demo/`). *Fits content like:* aperture vs depth of field; gear ratio vs speed; tension vs…
- **Whole object, still cut open.** The housing returns with the cut kept, the coloured systems running inside. *Fits content like:* an engine in its car; a heart in its chest; a server in its rack.

## Quality gate seeds

Test the page against each of these before delivery.

- **Outline flicker on fine teeth** → keep tooth pitch ≥ 12 px, render at 2×, no bevels, do not spin fine teeth fast (≤ 45° per frame for a part with 4-fold symmetry; slow the time instead).
- **Wagon-wheel aliasing** of fast oscillators → show them slowed and say so.
- **Rainbow parts** → colour by system, never by part.
- **Plastic or metal look** → no reflections, no transparency, no specular.
- **Labels everywhere at equal weight** → one primary; the rest secondary or gone.
- **Labels on parts or under subtitles** → pin to clear space with a leader; keep the subtitle corner empty.
- **A housing that moves through the parts** (a case lifting through the movement) → move each piece the way it would come apart (dial up, case down).

## Build notes

- Recommended render path: **webgl**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.

## Proven demo
`demo/index.html` clears the bar in `DIRECTOR-WEB.md` §0. Read it before building in this style.
