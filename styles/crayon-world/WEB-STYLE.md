# Crayon World 3D: Web Style

> A whole world built in 3D and redrawn in wax crayon, by a child's hand, twelve times a second, while a camera moves through it: real depth and parallax, a flight or a walk in first person, and every frame still a crayon drawing on the same sheet of paper.

**Category:** 3D & Miniature · **Good for:** Short stories, Tributes, Journeys · **Render path:** `webgl` · **Tech cues:** webgl2, three.js, canvas2d, 3d

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **A real 3D place, drawn.** The world is modelled in simple primitives and seen through a perspective camera; the 3D render never reaches the screen. Each frame its shapes are traced and drawn again in crayon: outlines, scribbled hatching, colour that spills past the line.
- **The paper never moves.** The sheet is the screen: tooth, emboss and vignette stay put while the world turns behind them. Depth comes from overlap, size and parallax, never from shading gradients or fog.
- **12 drawings a second.** The camera moves smoothly, but the drawing is replaced 12 times a second, so motion has the faint stepping of hand animation.
- **Hatching sticks to things.** A roof keeps its scribble as the camera passes it.
- **A camera that is someone.** First person is native: the viewer looks through someone's eyes, and where they look is the shot.

Not **Crayon Picture Book**: that style is a flat page drawn while you watch, the camera moving over the paper, a watercolour wash, narration printed as the book's words. Here the camera moves *inside* a world, the page is only the surface it is drawn on, and there is no wash. Not a toon shader or cel look (no flat fills, no smooth lines, no lighting ramps), not a low-poly render with a paper overlay.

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

- Words are **printed on the page**: a handwriting face in the outline colour, written in a character at a time, sitting on blank paper. Never a speech bubble, a box or a plate.
- Blank paper is made: leave part of the picture uncoloured (only a strip of sky) and put the words there, clear of what the eye follows. Thin the colour out just before the words arrive; blank paper held empty reads as a mistake.
- Bilingual: the Chinese line, then the English line a size smaller underneath, written in after it. Example faces (OFL): Long Cang for Chinese at 110–140 px, Patrick Hand for Latin at 50–64 px.
- A wordless film is native; a narrated one prints its lines the same way, at the bottom of the frame, on a paper patch the scene leaves free.
- Reading time: every block stays fully in frame ≥ max(1.8 s, CJK ÷ 4.5 + other ÷ 15 + 1.5 s) (readcheck).

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **The camera is someone, never shown.** The viewer learns who from what the world does around them. *Fits content like:* a pet coming home; a returning soldier's walk through a town; a seed carried by the wind.
- **Cut to the other's eyes.** The last shot swaps point of view and shows, small, what the first person was. *Fits content like:* a parent seeing their child leave; a lighthouse keeper seeing the boat; a teacher seeing a former…
- **Passing, not pointing.** Clues are flown past at the speed of the shot, never stopped at. *Fits content like:* a house's history in its objects; a company's first office; an old route to school.
- **Blank paper for words.** Colour only part of the world and print the line where the crayon stops. *Fits content like:* a dedication; a line of a letter; the name of a place.
- **Wind.** Sway, drift and flapping keep held frames alive without a cut. *Fits content like:* a field at dawn; a waiting room by an open window; a harbour.

## Quality gate seeds

Test the page against each of these before delivery.

- The camera passes inside a solid (a hill, a roof) → clamp its height above the terrain and check flight paths against every big shape.
- A pop where two camera phases meet (waking, take-off, landing) → derive each phase's position from the same rest pose; ease clearances in instead of clamping them on.
- Smoothing a look-at point near the camera whips the view → smooth the direction.
- State carried between frames breaks parallel rendering → recompute smoothed values from the shot's start each frame.
- Hatching recomputed per drawing reads as heavy boil → anchor rows to the object.
- Two-pose flapping or stepping can poke through a nearby object on the extreme pose → limit the pose while the object is close.
- Things that shrink below a few analysis pixels flicker or vanish → draw them as 2D doodles below a size threshold.

## Build notes

- Recommended render path: **webgl**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
