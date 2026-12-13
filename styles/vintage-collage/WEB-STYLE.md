# Vintage Engraving Collage: Web Style

> A magazine collage made on a paper table: public-domain engravings, stamps, old photographs and printed ephemera are cut out with a white paper margin and laid over torn sheets of flat colour, and the pieces move like cut-out animation, on twos, with paper thickness and real shadows. Numbers are drawn as our own "data engravings": engraved lines that swell with the value.

**Category:** Print & Printmaking · **Good for:** The history of an object, Magazine-style explainers on ideas and society, Archive and collecting stories · **Render path:** `canvas` · **Tech cues:** canvas2d, halftone, noise

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

- **Real printed matter, cut by hand.** Every figure is a cut-out of a real public-domain print (an engraving, a stamp, a news photo, a line drawing), with a slightly rough white paper margin around it. Nothing is drawn in a vector or 3D way to look printed.
- **Flat torn colour behind it.** Large torn sheets of a few flat colours (teal sky, ochre disc, mustard sun, cream strips, paper clouds) make the space; their edges show a white fibre fringe.
- **It is paper on a table.** Every piece has a thickness (a 1–1.5 px cut edge), a shadow from a top-left light that grows softer and further as the piece lifts, and a paper back that shows when it turns over. The table is old paper, visible at the edges.
- **Cut-out motion.** Pieces slide in, overshoot and settle, drop and bounce, swing on a pin, turn over, get cut and scatter, stepped on twos. Nothing scales or rotates smoothly like software.
- **Our own addition: the data engraving.** Charts are engraved, not plotted: parallel lines whose width follows the value (the copperplate swelling line), cross-hatching at the peaks, a thin ochre wash, double-rule axes, torn breaks for broken scales.

Not Halftone Dossier (that one is a case file of documents; here the printed matter is cut free and performs), not Woodcut Print or Copperplate Engraving (we never re-engrave the whole frame; engravings arrive as found pieces), not Paper Pop-up Book (no 3D folds or depth stages), not a scrapbook slideshow (pieces move as puppets, the camera moves over a table).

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

`#ECDFC2` `#F6EEDB` `#221C17` `#C65F3A` `#2F7F7A` `#E1AB3B` `#C8463F` `#2F5D8C`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- All type is printed on its own slip of paper and placed like any other piece: no type floats on the frame, no outlines or drop shadows on letters, only the slip's shadow.
- Faces with a period feel, all OFL: an old-style serif (e.g. IM FELL English roman, italic and small caps) for titles and labels; a typewriter (e.g. Courier Prime) for slips, receipts and data; a CJK serif (e.g. Noto Serif SC,…
- **Ransom letters** for a hero word or number: one slip per character, rotating fonts, papers and inks, slapped in one per eighth note. Old-style serifs have old-style figures (1 like I, 0 like o): digits come from a lining face.
- **Typewriter slips** type out letter by letter on a blank slip (monospace advance), with a key sound per letter.
- On screen: Chinese ≥ 34 px, English labels ≥ 24 px, data numbers large enough to read at the widest framing they appear in.
- **Subtitles** (when there is a voice): two slips stacked at the bottom left, a black newsprint slip with the Chinese line (about 40 px) over a cream typewriter slip with the English line (about 30 px) typing out. One line per…
- Comparisons and verdicts: every compared item fully in frame and held ≥ 2.5 s.

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **Cut it out**: a found print enters as a cut-out with its white margin; it can be cut again on screen with scissors and scatter.
- **Assemble**: torn colour papers and cut-outs slide in one by one and build the scene or the subject.
- **Turn the sheet**: a whole sheet or piece turns 180° flat on the table, or flips to show its back.
- **Through the hole**: the camera enters a shape cut in the paper into the next scene.
- **Ransom and typewriter**: words arrive letter by letter as slapped clippings or typed slips.
- **Data engraving**: a value grows as engraved lines, the camera rises with it, a torn break marks a broken scale.

## Quality gate seeds

Test the page against each of these before delivery.

- A cut-out without a margin or shadow reads as a digital sticker; one with a fat, even margin reads as a sticker too. Keep the margin thin and slightly torn.
- Shadows from different light directions, or shadows that do not change with height, flatten the table.
- Smooth scaling, fades and easing curves that never overshoot read as software, not paper.
- Too many pieces: one subject per frame, about twenty flying pieces at most, leave the bottom-left free for subtitles.
- Upscaled scans go soft and blotchy: separate and tighten the ink, use the largest public-domain scan, and keep cut-outs at or below their source size where possible.
- Old-style serif figures in numbers, letters with outlines or glows, system fonts.
- Copyrighted or "no known restrictions" images: only public domain and CC0 prints, each one in the credits.

## Build notes

- Recommended render path: **canvas**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
