# Stick-figure Explainer: Web Style

> Plain stick people on warm paper, one accent colour, and a logic you can watch: people stand on a "system line", react to each other, and hold hands. A held hand is not two arms touching but one continuous curve from one shoulder to the next, so a crowd can join into a line, a ring or a shape, and a red pulse can run through all of them.

**Category:** Sketch & Board · **Good for:** Science explainers, Networks & social ideas, Data comparisons · **Render path:** `webgl` · **Tech cues:** three.js, canvas2d

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **The people are the diagram.** Each figure is a round head and single curved lines, all one weight (an "even hose" body). No faces, no hands, no props for heads. The figures act out the idea: who changed, who reacts, who is connected.
- **Bodies are continuous.** The head sits on the neck with no gap; limbs grow from one point on the torso; every limb is one smooth curve, never a polyline with a corner at the elbow or knee.
- **Hands join into one line.** Two held hands become one tangent-continuous curve between two shoulders. A row of people holding hands is a single line; a ring of people is a closed shape.
- **One accent, one meaning.** Ink figures on paper; the accent marks the one thing that matters on this screen (the source of a change, a path that connects, a number that crosses a limit).
- **Logic as motion.** Change travels: a pulse runs along the ground line or through joined arms, and each person reacts as it reaches them.

Not Whiteboard Explainer (no hand drawing the frame, no marker texture), not Pictogram Motion (figures are drawn lines, not filled ISO-style pictograms), not Data Storytelling (the people are the chart), not Mid-century Cartoon (no character design, no faces, no props).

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

`#F3F0EA` `#24242C` `#9C978C` `#E2DDD2` `#EB4A2A` `#E9E4DA`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- **One geometric sans** for everything Latin (e.g. Jost, OFL): titles 600 at 84–92 px with tight tracking (−2), big numbers 600 at 44–150 px, small caps labels 500 at 20–22 px with +3 tracking. A CJK sans (e.g. Noto Sans SC, OFL,…
- **Left-aligned**, flush to a 124 px margin; no header bars, no centred stacks. The one exception is type inside a closed shape (a ring, a globe), which centres in it.
- **Hierarchy**: one big statement or number, one line saying what it means, one small source line. A question can sit left and its answer right on the same baseline.
- **Arrival**: type slides up 12–22 px while fading in over ~0.4 s, staggered by line; it leaves by fading. Big numbers slide further.
- **Subtitles** belong to the page: bottom-left, a 4 px accent bar at the margin, one Chinese line (36 px, ink) over one English line (25 px, mute), no box. Keep every subject above y ≈ 920 so subtitles never cover it. Hold ≥…

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **Join the hands.** Two people reach, clasp, and become one curve. *Fits content like:* a friendship; a trade; a handshake deal; a contract.
- **The chain.** People pop up between two ends and clasp one by one, faster and faster, until the line is closed; then the accent runs end to end. *Fits content like:* supply chains; a relay of messages; a family tree line; steps…
- **The ripple.** One figure changes (dips, jumps, turns accent); a pulse runs along the ground line and each person reacts as it reaches them; finally all turn to the source. *Fits content like:* a rumour; a bank run; a traffic…
- **Let go.** The reverse of a clasp: a hand drops, the arm swings back, what was carried falls and greys. *Fits content like:* a broken link; a lost message; a failed handover.
- **Rings.** People stand on a circle, feet in, heads out, and close it hand in hand; rings nest, each a constant factor larger, under a fractal pull-back. *Fits content like:* compounding; generations; viral spread; orders of…
- **The bar chart of people.** Chains whose lengths are the data; a fractional value is a last link drawn shorter. *Fits content like:* degrees of separation; queue lengths; steps in a process; ranking.
- **The whole shape.** A line bends onto an arc and grows around a globe or a closed form until the last two hands meet. *Fits content like:* "everyone"; a closed loop economy; a cycle; a finale.

## Quality gate seeds

Test the page against each of these before delivery.

- **Polyline limbs.** Straight segments with a rounded corner still read as broken sticks. Use one curve per limb, joint as control point.
- **Detached heads.** A head spring that translates the head lets it float off the neck. Let the lag only rotate the head about the neck.
- **Two arms touching.** Clasped hands drawn as two separate curves meeting at an angle look like a kink. Align the control points through the clasp.
- **Straight bars.** When joined hands pass the shoulder line, the arms go straight for a moment; keep that pass fast and rare.
- **Hands through bodies.** Spring overshoot makes curved arms wrap through the torso in poses that touch the body (hands on hips, folded arms). Avoid those poses or lock the hand.
- **Thin crowds.** Line weight on √ scale vanishes when the camera pulls far back. Switch to proportional weight for zooms.
- **Second accent.** A second highlight colour destroys the one-meaning rule. Use grey or size instead.

## Build notes

- Recommended render path: **webgl**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
