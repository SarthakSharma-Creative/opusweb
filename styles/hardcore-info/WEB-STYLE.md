# Line-Art Cutaway: Web Style

> A real-sized object, modelled in 3D and traced live into a black-line technical drawing on warm white paper: it turns, comes apart, is cut open and is flown into, while numbered leaders, dimension lines and section hatching stay attached to its parts. One single accent colour belongs to the one path the film explains (a signal, a current, an airflow).

**Category:** Line Diagrams · **Good for:** Hardware explainers, Product engineering, Science education · **Render path:** `webgl` · **Tech cues:** shader, 3d

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

A frame reads as this style when:

- **everything is line on paper**: warm white paper with a faint grid, black ink outlines, light grey value only to give volume. No lighting drama, no shadows, no reflections, no depth of field;
- **the lines have a hierarchy**: the silhouette is thickest, edges where one part hides another are medium, creases and small parts are thinnest and greyer;
- **one accent, one meaning**: a single saturated colour marks the path the film is about, and nothing else (no accent decoration, no accent buttons, no accent backgrounds);
- **the words are attached to the object**: every label hangs from a dot on a part, dimension lines measure the model in its own perspective, numbers come with units;
- **the object is a real, sized model**: built in millimetres from published dimensions, so any view (section, top-down, close-up) is the same model cut or seen differently.

It is not an exploded teardown (dark studio, physically based light, a photographed product), not a blueprint (white on blue, flat orthographic sheets), not an isometric infographic (flat vector shapes, no 3D camera), not a whiteboard (a hand drawing in real time).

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

`#F6F5F0` `#141414` `#5A5955` `#FBFBF9` `#EDEDEA` `#DCDCD8` `#BCBCB8` `#4A4A49`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- Two families, both licence-free: a technical grotesque for names and titles (IBM Plex Sans SemiBold in our demo, uppercase names with +1.4 px tracking) and its monospaced sibling for specs, units and footnotes (IBM Plex Mono).…
- Roles: titles 54–64 px with one accent word; part names 21 px; spec lines 15 px mono; footnotes 12 px mono with wide tracking; data labels on rulers 20–26 px mono.
- **Label anatomy**: anchor dot on the part → a straight leader → the name → at most one spec line in mono (drop the spec when the label cannot stay long enough to read it). A label appears only when its part is the subject and…
- **Appearance**: text only ever writes on left to right and wipes off left to right, like a plotter. No fades, no bounces, no shadows or outlines on type.
- **Subtitles**: bottom-left, one Chinese line and one English line, on a paper-coloured plate with a thin ink rule on the left; the subject is composed above the subtitle band. Hold each cue ≥ max(1.8 s, speech + 0.6 s).
- Big statements (a question, an answer, the last line) sit in one column on the left while the object stays right, so the start and the end of a film rhyme.

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **Section sweep.** A clipping plane travels along the object, the cut face hatched, while the camera turns it in. *Fits content like:* revealing an engine block; showing the layers of a road; opening a heart valve model.
- **Lift on the beat.** Layers separate one per eighth note with growing dashed guides, labels landing as each settles. *Fits content like:* a laptop's internals; the strata of a glacier core; a building's floors.
- **The one-colour path.** A pulse at the source, the accent travels along the real route and floods its end; later it can drain and relight elsewhere. *Fits content like:* power from a socket to a motor; air through a heat pump; a…
- **Dive through a gap.** The camera pushes into a slit or vent until the hatched material fills the frame, then a circle opens into the next view. *Fits content like:* the grille of a speaker; a crack in a dam; the gap of a disk…
- **Magnifier cross-section.** A circle inset re-renders the same model from a new camera with a cut through it, linked to its spot by a dashed line. *Fits content like:* a weld seam; the layers of a solar cell; the gasket in a tap.
- **Ruler at model scale.** A measurement (a wavelength, a tolerance, a speed per second) is drawn as a ruler projected in the model's own millimetres beside the part, so the comparison is literal. *Fits content like:* a raindrop…
- **Title block.** An engineering drawing's title block, ruled cell by cell, carries the title and credits. *Fits content like:* an end card; a chapter card; a spec summary.

## Quality gate seeds

Test the page against each of these before delivery.

- **Uniform line width** makes the drawing look like a mesh preview. Keep the three tiers, and the lighter fourth tier for hands and tools.
- **Crawling and flickering small parts.** Without sub-pixel accumulation, passives and holes shimmer. Use the jitter accumulation; with a long shutter it turns into ghost lines.
- **Coplanar touching parts draw no line** (a plastic insert flush with metal). Recess one by a fraction of a millimetre or give it its own hatch.
- **A 2D anchor on a hidden part.** A dot drawn on an occluded component floats on top of the part in front. Place the anchor on a visible face, or move the part.
- **Render targets cached at one size.** An inset that grows (a magnifier opening) must use targets keyed by size, or it is upscaled from its first, tiny size and comes out blurred.
- **Accent creep.** A second use of the accent (a title bar, a button) makes the path unreadable. Check every frame for accent outside the path.
- **Label pile-up.** Labels that outlive their part's moment crowd the frame. A label leaves before the camera does.

## Build notes

- Recommended render path: **webgl**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
