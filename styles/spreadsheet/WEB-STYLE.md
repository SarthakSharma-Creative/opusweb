# Spreadsheet Film: Web Style

> A whole film inside one spreadsheet window. Cells are the pixels, conditional formatting paints the pictures, the formula bar speaks the lines, and the camera is the sheet's own zoom and scroll. Every picture is made of numbers, and the picture turns out to be the answer.

**Category:** Screens & Interfaces · **Good for:** Data literacy, Finance & costs, Analytics explainers · **Render path:** `canvas` · **Tech cues:** canvas2d, noise

Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.

## The one idea

What makes a frame read as this style in one glance:

1. **Cells are the pixels, and they are wide.** A cell at 100 % is about 2.9 : 1 (the demo uses 64 × 22 px). Every diagonal and curve becomes horizontal stair-steps.
2. **The picture is computed.** Every painted cell holds a small, faint value (1/0, a code letter, a colour-scale step) and the value chooses its fill. Close up it is a data table; far away it is an image.
3. **The software shell never leaves the frame**: title bar, toolbar, name box, formula bar, column letters, row numbers, sheet tabs, status bar. The shell never zooms; only the sheet does.
4. **The formula bar is the dialogue.** A beat starts with a formula typed letter by letter; Enter drops the result into a cell and the sheet reacts.
5. **One hero: the selected cell**: thick ink border, marching ants, a fill handle. It hops cell by cell and leads the eye.

Not a data-storytelling chart on paper (there is no paper, no pencil: the sheet is the medium), not a dashboard (one idea per beat, no widgets), not a screencast of real software (the shell is generic and drawn, every action is staged), not pixel art (cells are wide, carry values and sit in a live grid).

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

`#B8F25A` `#E8382D` `#2A2F6C` `#FFB21F` `#17120A` `#DCDBD5` `#F1F0EB` `#DAD9D3`

## Type seeds

Choose real web fonts that fit this; keep the roles.

- **One grotesque for the whole interface** (Inter, OFL) and a matching CJK sans (Noto Sans SC, OFL), self-hosted as subsets.
- Roles: cell values 11 px × zoom (texture), merged-cell labels 14–26 px × zoom, results 26–32 px × zoom (they pop 30 % on Enter), formula bar 26 px fixed (the line of the film), shell 12–13 px fixed. On-screen Chinese ≥ 34 px at…
- **Subtitles are a cell comment**: a pale yellow note with an ink border and a red corner triangle, docked at the lower left, one Chinese line over one English line, never wrapped. Frame the subject above it (the camera's centre…
- Formulas use the real syntax of a spreadsheet (`=AVERAGE(range)`, `=COUNTIF(range, "L")`), names for ranges, and colour the referenced names.
- Hold every subtitle ≥ max(1.8 s, speech + 0.6 s); a result that a sentence depends on stays in frame until the sentence has used it.

## Interaction seeds

Native moves of the medium. Turn at least one into the page's signature interaction.

- **Pull out from a formula cell.** Type in one cell, then zoom out until the sheet is a picture made of values. *Fits content like:* a budget that becomes a portrait of a city; survey answers that become a map; one sale among a…
- **Conditional format sweep.** A rule fires and paints outward from one cell; the status bar counts. *Fits content like:* turning raw numbers into a heat map; flagging outliers; a season of temperatures.
- **Hidden columns.** Letters skip in the header and a double line marks the fold; "Unhide" opens the columns, which show `#`, `##`, then values while they widen. *Fits content like:* a confounder; a missing cost; the fine print of…
- **Cells that move.** Cells lift and hop to new positions (rows first, then columns) to sort, filter or pivot; bars of cells grow as they land. *Fits content like:* a ranking that reshuffles; a cohort split by age; votes regrouped…
- **A count drawn as cells.** A COUNTIF or SUM shown as a row of cells filled in proportion, not just a number. *Fits content like:* market share; a quota; "3 of 10 households".
- **Reference boxes as pointers.** A formula's names colour boxes around ranges anywhere in the sheet. *Fits content like:* a weighted average; a dependency between two tables; where a total comes from.
- **Merged cell as stage.** A range merges and expands into a title or end card; typing fills it. *Fits content like:* chapter titles; a verdict; a credit.

## Quality gate seeds

Test the page against each of these before delivery.

- **Grey mush when zoomed out**: values drawn at 3–5 px turn the picture to noise. Stop drawing values below ~6.5 px.
- **Text unreadable at the zoom it is shown**: size merged-cell text for the zoom of its shot; a number the voice uses must be ≥ 26 px on screen.
- **Wide-and-short compositions**: a sheet that is wider than tall forces a low zoom; add a meaningful row of cells (a count, a total) below, or crop to the part being discussed.
- **Selection box drawn over the value**: a thick border on a small cell hides its content; select merged ranges for results, single cells only when zoomed in.
- **Brand look-alike**: a green ribbon, a familiar grid font, a product name; keep the shell generic and drawn by hand.
- **Moving cells smearing**: interpolated sub-cell positions read as sliding stickers; snap to whole cells.
- **Too many formulas**: one formula per beat; a formula bar that changes every second is noise.

## Build notes

- Recommended render path: **canvas**. See `TECHNIQUE-WEB.md` for the recipe.
- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.
- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.
- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.
