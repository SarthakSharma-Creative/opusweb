# Blob Simulation: Web Style

> A crowd of small flocked characters, the Pips, runs a real simulation on a warm paper lab board: evolution, games, epidemics, queues, markets. The rules are written in code, the outcome is computed, and the result is shown with the Pips themselves: they are the data points, and at the end they line up into the chart.

**Category:** Data & Maps · **Good for:** Evolution and natural selection, Game theory and agent-based models, Epidemics, queues and markets · **Render path:** `webgl` · **Tech cues:** shader, three.js, canvas2d, css-blend, noise

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **The simulation is real.** Positions, headings, what each Pip eats, its energy, whether it survives and whether it has children all come from a deterministic run with a fixed seed; the picture interpolates the record. Nothing is placed by hand to make a point. Changing a rule changes the film.
- **One Pip = one individual.** Counts are Pips, distributions are Pips standing in printed bars, a population is a board full of Pips.
- **A character you can follow.** The camera can always drop to one Pip, see its face and its state, and rise again to the whole board. The story of a rule is told through one or two individuals, then proven by the crowd.
- **A lab bench, not a screen.** Everything lives on one physical board: the grid, the printed bars, labels and marks are printed on its paper. Type that is not printed sits in clean margins of the frame.

Not Isometric Infographic (no icon people, no isometric diagram, real perspective and depth of field), not Data Storytelling (charts are never floating panels), not Brick Toy or Low-poly Island (soft flocked bodies, not plastic or facets), not a game HUD.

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

`#4A6FE3` `#8B67D6` `#E0607E` `#F2604A` `#F6BE45` `#4FBF8F` `#262A3B` `#ECE6DA`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- **Fredoka 600** for titles and the one big number per frame (120–168 px); its rounded shapes share the Pips' character.
- **Inter 500/600** for explanations (24–30 px), labels and ticks; eyebrows in capitals, 15 px, letter-spacing 2 px.
- **Noto Sans SC 500** for Chinese, at least 34 px.
- **Hierarchy**: each frame has exactly one largest piece of type and it is the result (a head count, a generation, a mean). Never an outline, never a drop shadow, never a header bar.
- **Where type goes**: only on clean ground. In close-ups over the far crowd that has melted into the fog; in overhead shots on the floor beside the board edge (frame the board so a third of the picture is clean floor); in…
- **Tags that travel with a Pip**: placed beside its head (offset by its projected height), its value in Fredoka, a small one-word label for its state and, when relevant, an energy bar in mint that turns spent grey when empty. Use…
- **Subtitles** (when there is a voice): lower left on a board-coloured rounded plate at 86%, Chinese 36 px above, English 24 px below at 90% ink; one line per language, never wrapped.

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **Bean rain**: food pops up out of the board in rings around the subject.
- **The race**: a low tracking shot of one Pip running a rule, its energy bar draining.
- **Running dry**: slow motion as one Pip's colour drains to spent grey and it slumps.
- **The verdict sweep**: a line of judgement crosses the board; the ones that go shrink away and leave a grey ring, newborns pop up with a mint ring; the head count rolls.
- **The morning wave**: between generations a mint band sweeps the board diagonally; behind it the new generation pops up, ahead of it the old one sinks.
- **Pips into the chart**: every Pip walks into its slot in bars printed on the board, one Pip = one individual, with an earlier generation as a dashed outline.
- **The cast on a number line**: a few Pips standing on a ramp printed on the board, each at its own value.

## Quality gate seeds

Test the page against each of these before delivery.

- Translucent, jelly, glass or clear-coated Pips look cheap and refract each other; keep them opaque flock.
- Fibre normals shimmer in motion without mipmaps and anisotropy; supersample.
- Shadow cameras that follow the camera make shadows swim; fix the sun.
- Screen-space AO on hundreds of small bodies flickers and halos; use contact blobs.
- Charts as floating cards with shadows break the bench: print them, or let the Pips be the chart.
- More than one main chart plus one small chart in a frame turns into a slide.
- Type over the crowd is unreadable; find or make clean ground first.

## Build notes

- Recommended render path: **webgl**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
