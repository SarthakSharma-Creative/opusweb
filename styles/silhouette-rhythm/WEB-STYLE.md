# Silhouette Rhythm: Web Style

> Pure black silhouettes against a saturated sunset, changing pose on every beat; on the key beat everything freezes and only the sky keeps moving. The water is the second canvas: reflections, ripples and back-lit droplets.

**Category:** Graphic & Type · **Good for:** Music videos, Sports and team films, Nature and festival openers · **Render path:** `webgl` · **Tech cues:** shader, three.js, canvas2d, css-blend, noise

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **The figure is one black shape.** No detail inside it, no gradient, no outline, no shadow. Everything the viewer reads is in the contour.
- **There is always light behind it**: the sun disc, the bright band of the horizon, the glitter on the water. A silhouette sits on light, never on dark.
- **Poses land on the beat** and hold between beats. A group moves in unison; anything off the beat is a deliberate choice of the story.
- **The freeze**: on the key beat the figures, droplets, ripples and clouds stop; the sky's colour and the sun keep going.
- **The sky is the clock**: the colour sinks from gold to magenta to violet as the story moves, and the sun goes down with it.

Not Shadow Puppetry (no visible rods, no paper texture, no lamp behind a screen), not Paper-cut Lightbox (no layered paper, no inner light), not Red Paper-cut (no ornament inside the shape), not a sunset stock photo (the figures act, on a grid).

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

`#090307` `#FFF6DC` `#FFB347` `#FC4D2B` `#E0245C` `#380A52` `#1A083D`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- **Roles**: a heavy condensed sans for the title (120–150 px, e.g. Anton), a condensed sans for small lines (30–40 px, e.g. Barlow Condensed), a bold CJK sans for Chinese (≥ 34 px, e.g. Noto Sans SC). OFL, self-hosted, subset to…
- Cream on the dark lower water, left-aligned in the lower third, never inside the sun, never centred, no shadow or stroke.
- **Type lands on the beat**: one word per beat, each landing with a small ripple on the water under it. One word may land late or early on purpose.
- Subtitles, when the film speaks: one line per language on the water at the bottom left, the same cream, clear of the figures; hold ≥ max(1.8 s, speech + 0.6 s).

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **The beat in unison.** A row or a flock changes pose on the same beat; one member doesn't. *Fits content like:* a team where one player finds their timing; a choir; a production line with one machine out of step.
- **The cascade.** The same action passes along a line, one figure per beat or half beat (take-off, a jump, a bow). *Fits content like:* a relay; a domino of decisions; a crowd standing up for an anthem.
- **The beat written on the water.** Footfalls leave ripples evenly spaced in time and space; they light up one per beat. *Fits content like:* a trail to follow; a training plan; a song's rhythm shown as a path.
- **The freeze with the sky still moving.** Everything stops on the hit, droplets in the air, while the colour keeps sinking; the camera may orbit. *Fits content like:* a record jump; a goal; a wedding kiss; the last note of a show.
- **The comic freeze.** The same device on a fall or a mistake, with a record stop. *Fits content like:* a blooper; a failed first attempt; a punchline.
- **The line across the sun.** A row of figures crosses the disc, doubled by its reflection. *Fits content like:* a caravan; a migration; a team walking out.
- **The black wipe.** A near figure crosses the lens and becomes the cut. *Fits content like:* a change of place; a jump in time; a reveal.

## Quality gate seeds

Test the page against each of these before delivery.

- **Black on dark.** A silhouette over dark water or a violet zenith disappears. Put it in the glitter column, against the horizon band or in front of the sun.
- **Merged shapes.** Overlapping figures become one blob; at key moments leave air between contours and keep limbs in profile.
- **Unreadable spread shapes.** Open wings or limbs seen face-on lose the species or the person. Prefer profile; for birds, show flight from the side (neck forward, legs back), not a V above the body.
- **Puppet humans.** A naive forward-kinematics human reads as a marionette. Hand-key a small set of anatomically correct poses and blend them, or use animals.
- **Tiny subject in the wide.** If the subject must be small, make that the point (solitude) and keep it on light; otherwise cut closer.
- **Blocky blur.** Never fake motion blur by downscaling and upscaling the frame; sample along the motion at full resolution.
- **Cutting on every beat.** The beat lives in the poses; cuts follow sections.

## Build notes

- Recommended render path: **webgl**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
