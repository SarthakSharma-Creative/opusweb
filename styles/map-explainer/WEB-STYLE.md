# 3D Map Explainer: Web Style

> Real elevation and real imagery built into a three-dimensional map with the vertical exaggerated, lit by one warm, low sun; a sea coloured by its real depth; and over it a layer of data that glows, flows and lights up along true geography: routes, lanes, measurements, pillars. One camera falls from space into the place, flies over it, cuts it open, and climbs back out.

**Category:** Data & Maps · **Good for:** News and geopolitics, Energy, trade and shipping, Rivers, borders and terrain · **Render path:** `webgl` · **Tech cues:** shader, three.js, css-blend

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **The ground is real data.** Elevation and bathymetry from public tiles, imagery from licence-clean satellite mosaics, coastlines and place names where they really are. Nothing on the ground is invented or traced; whatever is drawn (a route, a pipeline path) is labelled schematic.
- **Two layers.** The terrain says *what this place is like*; the glowing layer says *what happens here*. The data layer is the only thing that glows.
- **Relief stands up.** Heights are exaggerated (about ×3 for land, stated on screen) and lit by a low sun, so mountains read even from orbit.
- **The data layer advances.** Each time it appears it does one more thing than before: flow, structure, depth, volume, alternatives, the whole world.
- **One camera, one world.** Globe, region and close-up are the same place at different heights; moving between them is a camera move or a dissolve through the atmosphere, never a cut to a different map.

Not Satellite Briefing (grey analyst imagery seen straight down, hairline measurements), not Transit Map (an abstract diagram), not Isometric Infographic or Low-poly Island (no stylised diorama), not Sci-fi Hologram HUD (no invented chrome, no wireframe terrain), not a slide deck over a map (no header bars, centred blocks or page turns).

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

`#0E2230` `#1F5A5C` `#E8D2A6` `#FFA63D` `#FFC36B` `#D9E6EE` `#F4E6CF` `#F6EEE0`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- **A condensed grotesk** for everything Latin (e.g. Barlow Condensed, OFL): country names 600 at ~30 px with wide tracking (≈ 0.3 em); sea names 500 at ~21 px, pale blue; island and port names 15 px; data numbers 600 at 70–96 px…
- **Labels sit on the map** where the thing is, and fade with the camera's height: a far set (countries, seas) hands over to a near set (islands, ports). A label the frame would cut fades out instead.
- **Measurements are drawn, then labelled**: a line grows from its middle to both ends, end ticks snap on, then the label appears beside the line, never on the data.
- **A cross-section is labelled like an engineering drawing**: a small caption and a headline in the upper left, the exaggeration factors under them, a depth scale on the side, dashed soundings from the surface to the floor with…
- **Title**: a pin on the place, a ring pulse, a leader line to the title set in empty space (sea, sky); English with one short Chinese line under it.
- **Subtitles** (when the film is spoken): a map-legend shelf at the bottom left, an amber vertical rule, one Chinese line over one English line, never wrapped, on a soft dark gradient floor; map labels keep out of that area.
- **Sources**: one small line in a corner for the whole film (data, imagery licence, OSM ODbL if used, "routes schematic", the vertical exaggeration).

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **The dive from orbit.** One push from the globe into the place, a dissolve through the atmosphere where the globe and the map share one camera. *Fits content like:* any place that matters to the world; a city in a country; a…
- **Flows converge.** Points light up and their routes grow and pour into one line. *Fits content like:* commuters into a city centre; tributaries into a river; roads into a pass.
- **A line ignites along its true course.** A bright head runs along the real geometry and leaves the line, its boundaries and its traffic behind. *Fits content like:* a rail line; a border; a pipeline; a migration route.
- **Cut the map open.** Sweep away one side of the terrain along a line and show the profile underneath. *Fits content like:* the depth of a lake; a river valley; a tunnel under a mountain; an aquifer.
- **Fly the line.** A low tracking shot along it, a ruler across it. *Fits content like:* a bridge's span; a canal; a runway; a front line.
- **Quantities on the ground.** A pillar grows where the quantity belongs, and its alternatives grow beside it on the same scale. *Fits content like:* a river's yearly discharge; a dam's output; harvests by region.
- **Back to the world.** Pull out to the globe, the data layer still glowing. *Fits content like:* where things go next; who depends on this place.

## Quality gate seeds

Test the page against each of these before delivery.

- **Licences**: Sentinel-2 cloudless by EOX is CC BY 4.0 only for the 2016 release (later releases are CC BY-NC-SA); AWS Terrain Tiles (SRTM, GMTED, ETOPO1, GEBCO) are free with attribution; OSM data is ODbL (credit and share-alike…
- **Facts**: every number on screen and in the narration needs a named source and a stated basis (whose estimate, which year, what is counted); when sources disagree, show both and say whose is whose. Keep them in `FACTS.md`.…
- **Resolution**: z10 terrain is ~150 m per cell; very close flights look soft, small islands are missing (mark them with a dot, do not invent them). Fetch finer data only for the area the camera will really approach.
- **Mercator vs sphere**: the flat map is Web Mercator, the globe is a sphere; matching a dissolve needs the camera converted, not hand-placed, and the dissolve kept short (≈ 0.8 s).
- **Shimmer**: no real-time shadow maps over large flights; no lines under ~2 px; no thin dashes from orbit (fade dashes out with distance).
- **Sun glint**: a camera that looks toward a low sun over water gets a large specular blob that blooms; keep the sea's roughness high enough, or look away from the sun.
- **Glow close to the lens**: a pillar or a lane right in front of the camera blooms into a blob; start growth after the camera has risen, or lower bloom with distance.

## Build notes

- Recommended render path: **webgl**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
