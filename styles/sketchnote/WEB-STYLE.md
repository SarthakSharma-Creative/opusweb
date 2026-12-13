# Sketchnote: Web Style

> One page of visual notes on dot-grid paper, drawn while you watch: a black fineliner writes and draws, a grey marker gives volume and shadow, one yellow marker carries the single thing that matters. Banners, rounded boxes, fat arrows, icons and hand lettering grow stroke by stroke; the camera rides the pen across the page and ends by pulling back until the whole page reads as a poster.

**Category:** Sketch & Board · **Good for:** Lecture notes, Science explainers, One-page summaries · **Render path:** `webgl` · **Tech cues:** three.js, canvas2d

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **The frame is the page.** Warm white dot-grid paper fills the screen; there is no desk, no notebook edge, no hand and no pen prop.
- **Everything is drawn in front of you**, at the speed of a pen: outlines first, then the marker, then the words. Nothing fades in, nothing slides in.
- **Three tools only**: one black fineliner, one grey marker (three strengths), one yellow marker.
- **Hand lettering is the typography**: titles on banners, keywords in a bold hand, notes in a thin hand, all written stroke by stroke.
- **The page is planned as a poster.** Every note has its place in the final page; the film is the page being made.

Not Whiteboard Explainer (no hand, no wipe, a page that is kept, not erased; tone and volume from marker, not a bare marker line), not Urban Sketch · Pen & Wash (no watercolour, no perspective scene), not Chalkboard, not Data Storytelling (charts are hand-drawn notes on the page, not a chart engine), not a keynote (no slides, header bars or page turns).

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

`#FBFAF6` `#1E1E22` `#5B5852` `#F5AA00`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- **Hand lettering only**, licence-free and self-hosted: a bold casual hand for titles, banners and keywords (e.g. Kalam Bold, 34–84 px), a thin upright hand for notes (e.g. Patrick Hand, 26–32 px), a hand-written Chinese face for…
- **Hierarchy is part of the page**: title on a banner with a yellow swash; keywords bold; notes thin and grey; numbers that matter get a yellow swash or a loop. At most four sizes on a page.
- **Each letter has a little tilt and bob** (fixed seed), never perfectly aligned.
- **Micro notes** (≈ 3 px on the page) may live inside an icon, readable only when the camera dives in; on the full page they read as texture.
- **Subtitles** belong to the notebook: a paper slip at the bottom of the frame, a strip of grey washi tape on its corner, one line of Chinese (hand-written face, ≥ 40 px) over one line of English (the note hand, ≈ 31 px), never…
- Text written on the page is timed to the words of the voice-over.

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **The page writes itself.** Outline, marker, words, in that order, timed to the voice. *Fits content like:* a recipe's steps; a meeting's decisions; how a law gets passed.
- **One colour as the thread.** The single accent follows one thing through every block, so the page can be read by colour alone. *Fits content like:* one euro through a supply chain; one signal through a nervous system; one idea…
- **Shape match cut.** Push into a round shape until it fills a set screen size, cut to another shape of the same size elsewhere on the page, pull back and draw the new context around it. *Fits content like:* a seed becomes a tree;…
- **Dive into an icon.** A micro note written inside a drawing, readable only at 10× and more. *Fits content like:* a chip's transistors; the ingredients inside a pill; a clause inside a contract.
- **Ride the pen.** The camera follows the pen tip around an outline while a second pen fills nearby. *Fits content like:* drawing a route on a map; tracing a timeline; outlining a building plan.
- **The pull-back poster.** The last strokes are made in parallel while the camera pulls back; the final frame is a page you could print. *Fits content like:* a lecture summary; a product one-pager; a year in review.

## Quality gate seeds

Test the page against each of these before delivery.

- **Flicker**: random numbers drawn per frame make every line jump. Seed every element; let only the wobble phase boil, and only a little.
- **Text that appears at once**: a wipe or a fade reads as a slide. Write along glyph skeletons.
- **Yellow everywhere**: when the accent decorates, it stops meaning. Keep it on one thread plus banners and arrows.
- **Overcrowded page**: if the poster looks like a page of handwriting, the film will too. Leave dot-grid air between blocks.
- **Heavy black and dirty shadows**: big black fills and inconsistent shadow directions break the paper feel. Grey marker for mass, one shadow direction.
- **Small text in the final frame**: plan the poster first; no note below ≈ 26 px at the final zoom.
- **Empty frames during camera moves**: a pan that lands on paper before the pen arrives. Start the words before the move, or keep finished work in frame.

## Build notes

- Recommended render path: **webgl**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
