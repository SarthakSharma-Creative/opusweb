# Neon Tubes: Web Style

> Real neon signs on a rainy night street: bent glass tubes filled with gas on painted boards, striking with a flicker, lighting the wet walls and doubling in every puddle. The figures on the signs are alive: an animal or a mascot made of one bent tube per pose moves from sign to sign by switching, frame by frame, like an animated sign, and the street answers on the beat.

**Category:** Light & Lines · **Good for:** Shop openings and mascot stories, Nightlife and city-pop music videos, City and festival night idents · **Render path:** `webgl` · **Tech cues:** shader, canvas2d

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **Glass, not lines.** A lit tube reads as a cylinder: a saturated gas column in the bore, a thin glass wall, a highlight along the top, a halo that spills onto whatever is behind. An unlit tube is still visible as clear glass or milky white (phosphor coated).
- **Real gas colours.** Clear glass + neon = red-orange; clear glass + argon and a drop of mercury = blue. Every other colour is a phosphor coating (milky when off).
- **Built objects.** Tubes stand off painted boards on supports with tie wires; strokes are joined by black-painted double-backs; every tube ends in a blacked-out electrode; a transformer box sits nearby.
- **Light does the work.** Signs are the only strong light. They tint brick, tile and plaster, catch the rain and double in wet asphalt and puddles.
- **Figures are tubes too.** A character is one outline tube per pose plus a few thin tubes (eye, whiskers, tail). It never morphs: it switches.

Not a vector glow line on black (no bore, no board, no wet street); not LED "neon flex" (uniform, no electrodes); not Sci-fi Hologram HUD (screen light); not a cartoon drawn in glowing strokes (no in-betweens, no squash).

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

`#1FF2D9` `#FF3D9E` `#FF2A08` `#3D75FF` `#0A1626` `#2A0B0D` `#1A0A24`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- **Words are tubes.** Every word the viewer reads is bent glass on a sign: hanzi as above (5–14 strokes in 1–7 tubes), Latin capitals monoline at 15–20 % of the hanzi height, Chinese on one line, English beneath.
- **Printed type only where the world has paint or paper**: a stencil on a roller shutter, a tag, a clock face. Use open fonts lit by the scene's light.
- **Readable at 1080p**: hanzi tubes ≥ 60 px tall, Latin ≥ 18 px; hold ≥ CJK ÷ 4.5 + Latin ÷ 15 + 1.5 s from the moment the sign settles after its strike. A flickering or chasing sign does not count as readable.
- No subtitle bar. Names of places come from the signs, time from a clock; a story told in this style is best told without voice.

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **Strike in sequence.** Signs flash on one per beat as the camera passes, or as a character lands on them. *Fits content like:* a route; a list of places; members of a team; steps of a timeline.
- **Frame-switched character.** A figure moves by one tube per pose on the beat grid. *Fits content like:* a mascot's journey; a gesture; a chase; a small fable.
- **Strike = life.** The two-flash strike used on a character or object at the emotional peak. *Fits content like:* a revival; a launch; a yes.
- **Crack and drain.** White flash, a gap in the tube, pale colour, then levels going out one by one. *Fits content like:* a mistake; damage; loss; a running-out countdown.
- **Alternate circuits.** Two outlines swap on the beat (a bird's wing, a microphone, an eye). *Fits content like:* before/after; two states; a heartbeat.
- **Chaser.** Segments of an arrow fill in 16ths, and can carry a character like a conveyor. *Fits content like:* direction; progress; flow from A to B.
- **Puddle-level chase.** The character runs along the base of the wall with its upside-down twin in the water. *Fits content like:* urgency; a return; a race.

## Quality gate seeds

Test the page against each of these before delivery.

- **Flat glowing strokes** look like vector art: always render the cross-section and the board behind.
- **Wrong gas colours** (a green clear tube, a blue neon): only neon and argon-mercury may be clear.
- **Hand-guessed hanzi**: strokes in the wrong place, double-backs crossing the character, one tube per stroke with caps everywhere. Lay them over the font.
- **Tweened or morphing figures** break the medium; so do bright, long afterglows that multiply a character.
- **Macro bloom**: very close to a lit figure the halo floods the frame; pull back a little or keep most of it unlit.
- **Low cameras need off-screen content**: a mirror at puddle level shows signs far above the frame; keep them in the layers or frame higher.
- **A small figure in a wide shot** (≈ 100 px) reads as a streak; use wides for the street's answer, mediums for the character.

## Build notes

- Recommended render path: **webgl**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
