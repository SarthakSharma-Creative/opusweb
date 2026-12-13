# Assembly-Line Diagram: Web Style

> A process explained as a factory cut open in elevation: a silhouette (a body, a machine, a building, a city) is sliced like a doll's house into rooms on floors, each room a work station with a machine, a numbered plaque and tiny workers; coloured pipes carry the goods between them, and the colour of a pipe is the legend. The camera rides one piece of cargo through the whole line, and every station starts working the moment it arrives.

**Category:** Line Diagrams · **Good for:** How a process works, Biology and medicine, Supply chains and pipelines · **Render path:** `css-svg` · **Tech cues:** svg

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **One line, one direction.** The subject is a process that turns one thing into another in steps. The film is a single continuous production line the cargo travels; every shot is a station on it, in order.
- **Metaphor per station, said straight.** Each step is one machine everyone can read (a press, a sieve, a weighing scale, a crane, a loading dock, a paint booth). The plaque gives both names: the machine's in English, the real thing's in Chinese (`SIEVE | 沉砂池`). The humour comes from the metaphor being literal, never from cartoon faces.
- **Colour is the legend.** Each kind of output gets one spot colour; its pipe, its parts and its legend tag carry that colour for the rest of the film, so the viewer follows a colour instead of reading a label twice.
- **The cut-away is the frame.** Rooms sit inside a silhouette on a dark ground; the gap of dark between the rooms and the outer wall is what makes the silhouette read (a person, a machine) at every scale.
- **Workers are scale and action.** Tiny, faceless figures, each doing one legible thing (turning a valve, holding a sign, pushing a cart, dozing). They give the factory its size and the beats their comedy.

Not Isometric Infographic (no isometric or perspective view: everything is a flat front elevation), not Whiteboard Explainer (no hand, no drawing-on), not Exploded Teardown (no 3D parts flying apart), not Blueprint (full colour on paper, not white lines on blue), not a keynote (no slides, no centred title pages, no page headers).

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

`#F2ECE0` `#1D2030` `#24345A` `#FBF7EE` `#EE9F87` `#E04A2F` `#F3B23A` `#2E8D87`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- **Three faces, three jobs** (all OFL): a condensed industrial display face for plaques, legend tags and the title (Big Shoulders Display 800–900, like letters painted on a factory wall); a grotesque for small labels, subtitles…
- **Plaques**: cream board, 2.6 px ink frame, 3 px corners, flat shadow; `[number circle] [ENGLISH METAPHOR | 中文名]`, stuck on the room's top edge or on the machine, never on a leader line.
- **Legend tags** hang above their line: a colour chip, then the English and Chinese name (`GLASS 玻璃`).
- **Leaders** (Holmes): dot → vertical → right angle → bold words, only for a moving hero, at most one per frame.
- **At most about seven pieces of text in a frame**, two to four words each.
- **The title is an object in the picture** (a gantry sign over the infeed, a machine's nameplate) hung on the thing it names, never in a page margin, never centred, never a header. The end card is the same object: a nameplate…
- **Subtitles are work tickets**: a cream ticket with an ink frame, a stub on its left showing the current station number (a clock when there is none), Chinese 34 px over English 28–30 px, one line each, bottom left; move them…

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **Station starts.** Cargo lands, the machine starts, the worker acts, the number fills. *Fits content like:* each step of a manufacturing process; each stage of a data pipeline; each department a request passes through.
- **Taking it apart into colours.** One lump enters a sorting floor and leaves as three streams of differently coloured parts, each into its own pipe, with legend tags dropping over them. *Fits content like:* a mail sack into…
- **Gatekeeper.** A worker with a STOP sign lets one portion through at a time. *Fits content like:* a valve, a rate limit, a queue, a customs desk, a dam.
- **Warehouse and clock.** Goods are shelved; the clock spins; the lights dim; workers doze until an alarm. *Fits content like:* energy storage, inventory, a battery, savings.
- **Porthole alarm.** A circular POV on the outside world shows the event that sets the line running. *Fits content like:* demand arriving, an order, a sensor trigger.
- **Follow the colour.** The camera picks one pipe by colour and rides it to its destination while the others turn away. *Fits content like:* where one product goes; one signal's route; one customer's journey.
- **Light the whole line.** The great pull-back to the full silhouette; a glow runs from intake to output and the numbers pop in order. *Fits content like:* the summary of any process; a product's whole life; an ending.

## Quality gate seeds

Test the page against each of these before delivery.

- **Process diagram, not a story.** A station-by-station walk is a flowchart. Give it a hook (a reversal, a deadline, a question) and a payoff picture; let each station say one thing.
- **Text creep.** Plaques, tags, leaders and subtitles add up fast; keep to about seven pieces per frame and let colours carry meaning.
- **Hairlines and blobs at distance.** Without camera-dependent line weight and level of detail, the pull-back turns into a grey mesh of strokes and unreadable labels.
- **The silhouette disappears** when rooms fill the cut edge to edge: keep at least 30 px of dark ground between rooms and the outer wall.
- **Spot colours that vanish on the ground.** Test each against the dark ground and against the walls before committing.
- **Bodies that look like barrels.** When a figure has to hold a lot of rooms, its torso grows and its head shrinks; cross-fade to a schematic figure with human proportions for the full-body shot rather than inflating the cut-away.
- **Feet.** Procedural legs that swing on sine curves float, sink and slide; solve them against the ground line, and hold the final frame on a readable phase (one leg reaching, not crossed).

## Build notes

- Recommended render path: **css-svg**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
