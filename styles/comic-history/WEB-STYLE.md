# Comic History Cartoon: Web Style

> Countries are paper puppets joined with brass split pins, standing on a map printed on paper; whoever takes a piece of land cuts a scrap of paper and slaps it onto the map. The whole film is one comic page on a table, a panel per moment, and the camera travels between the panels.

**Category:** Cartoons · **Good for:** Territorial changes in history, Light explainers on geopolitics, Market share and turf-war stories · **Render path:** `canvas` · **Tech cues:** canvas2d

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **Every change of territory is a paper action.** Land changes hands by being cut, slapped down, torn off, pressed flat, peeled at a corner, or covered with another layer. A country is never simply recoloured.
- **The map is printed matter.** An old engraved map on paper (coast ripples, graticule, ink borders, flat printed fills, small-caps names), not a map standing in a room and not a vector infographic.
- **Countries are people made of paper.** Puppets cut from card, joined with brass split pins, with oversized round heads and swapped expression heads. They personify a country or a side, never a real person.
- **A comic page holds the film.** Panels with ink frames and cream gutters on a table; one panel is one moment or one place, and narrow panels change the tone.
- **Comedy, with one serious register.** Slapstick for the squabbles; a darker panel without jokes when the history is violent.

Not Paper Pop-up Book (no folds that stand up from a spread), not Isometric Infographic or Data Storytelling (no charts, no clean vector map), not Shadow Puppetry (opaque colour, not silhouettes), not Mid-century Cartoon (cut paper with texture and pins, not cel lines).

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

`#F1E8D2` `#2B2219` `#6E93D6` `#5D6672` `#A6CCD3` `#C8463A` `#D9B158` `#F5E9C4`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- **Place names**: an engraved small-caps serif (e.g. IM FELL English SC), tracked out, pure ink. No outline, glow or shadow.
- **Small print** (tag captions, treaty slips, title card): the same family in roman and italic.
- **Every number** (rule): a serif with lining figures (e.g. Old Standard TT). Old-style figures turn 1975 into "I975" and drop the 7 below the baseline. Year tags are bold lining figures with a thin printed rule under them;…
- **Shouts** in speech bubbles: a round heavy display face (e.g. Lilita One), one English line; the Chinese line under it in a rounded hand-drawn face (e.g. ZCOOL KuaiLe) in the accent red.
- **Where text lives** (rule): speech bubbles hold only what characters say, short, in the upper half above the speaker, tail growing from the bubble edge to the mouth. Narration goes into comic caption boxes (pale yellow card, ink…
- On-screen Chinese at least about 34 px at 1080p. Hold each caption ≥ max(1.8 s, speech + 0.6 s).

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **Cut along the dotted line.** A dashed cut line prints along the border, scissors snip along it, the cut land greys and hatches, a new patch drops with a big shadow and slaps down. *Fits content like:* a company buying a rival's…
- **Tear it back.** A patch is torn off with ragged fibres and leftover shreds underneath, and flung at the other puppet. *Fits content like:* a treaty revoked; a franchise reclaimed; a merger undone.
- **It won't lie flat.** A patch pressed on by force keeps a peeled corner; someone tugs it and it will not come off. *Fits content like:* an occupation; a policy nobody accepts; a rebrand that doesn't stick.
- **Layer on layer.** Instead of tearing, a new patch is pasted over the old ones, until the tilt-down shows a stack. *Fits content like:* a city's successive names; layers of regulation; a product's version history.
- **Stamp the papers.** A small civilian holds a document; a stamp drops in front of their face and changes one word. *Fits content like:* a citizenship change; a visa rule; a currency switch.
- **Pin on the map.** A labelled pin drops onto the real location to end a thread. *Fits content like:* where a headquarters moved; where a battle ended; where a person still lives.

## Quality gate seeds

Test the page against each of these before delivery.

- Recolouring a country without a paper action: the style disappears.
- A new patch in exactly the printed colour of its owner: once it moves it reads as a white outline only.
- Outlines, glows or drop shadows on type; old-style figures in years; system fonts.
- Two speech bubbles on screen at once, bubbles over place names, tails pointing at hats instead of mouths.
- Characters' feet, names or the scale bar in the caption band.
- Smooth on-ones puppet motion or ease curves with no overshoot: it reads as software, not paper.
- Comic sound effects or slapstick on war deaths, massacres or persecution; those panels go darker and quieter.

## Build notes

- Recommended render path: **canvas**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
