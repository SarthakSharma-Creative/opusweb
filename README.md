# OpusWeb

**99 art styles, turned into interactive websites. Anti-slop by design.**

OpusWeb is a skill for AI coding agents. Pick a style, bring your story, and the agent directs a site that is made of one physical idea (cut paper, ink plates, blueprint, glass) instead of a template. Or invent a style of your own.

Built on the [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) film style library by Lemomo (LemoLab). Each film grammar is wrapped into a web translation. Non-commercial project: see [Licence](#licence).

**[Visit the gallery](https://SarthakSharma-Creative.github.io/opusweb/)** (after turning on GitHub Pages: Settings → Pages → main branch, root).

## Use it
```sh
claude plugin marketplace add SarthakSharma-Creative/opusweb
claude plugin install opusweb@opusweb
```
Or clone and run your agent inside the folder (it reads `AGENTS.md`):
```sh
git clone https://github.com/SarthakSharma-Creative/opusweb.git && cd opusweb && claude
```
For other agents, copy `plugin/skills/opusweb/` into their skills folder (it downloads this repo on first run; set `OPUSWEB_REPO` to use a fork).

## What is inside
| Path | What |
|---|---|
| `AGENTS.md` | Routing and workflow for agents |
| `DIRECTOR-WEB.md` | Design rules and the anti-slop list |
| `TECHNIQUE-WEB.md` | Render paths, recipes, performance, testing |
| `MY-STYLES.md` | Fork or invent your own styles |
| `craft/kit.js` | Scroll story, keyframes, break-and-heal, sound |
| `craft/iso.js`, `craft/starter/`, `tools/new.py` | 2.5D pen, jointed workers, a starter that runs |
| `tools/check_all.py`, `tools/new.py` | Bug sweep over any page; start blank or fork a demo (`--list`) |
| `ONE-PROMPT.md` | How a short request becomes a finished site |
| `tools/qa.py`, `tools/build.py` | Visual check across the scroll; inline the kit |
| `styles/<slug>/` | `WEB-STYLE.md`, `web.json`, source `STYLE.md`, and `demo/` where one exists |
| `styles/INDEX.md` | All styles, searchable table |
| `tools/build_web_styles.py` | Regenerates the web layer from the film library |

## Demos

- `styles/isometric-picture-book/demo-lighthouse/index.html`: **Carrow Rock Light**, four people keep a lighthouse through one gale; open the lantern door and the beam shudders. Built by a fresh session from one line.

- `styles/isometric-picture-book/demo-tea-stall/index.html`: **Bakul Lane Cha**, a Kolkata tea stall from 4 am coal to the morning rush; knock the kettle and it gets caught. Built by a fresh session from one line using `ONE-PROMPT.md`.

- `styles/isometric-picture-book/demo/index.html`: **Ladder Lane Bakery**, five floors working from 3 am to opening; open the oven and the loaves slump.
- `styles/stained-glass/demo/index.html`: **Saint Lume Glassworks**, a rose window leaded and lit by sunrise; smash panes and they heal.
- `styles/hd-2d/demo/index.html`: **Mehra & Daughters**, a lamplighter relights a canal town in 2.5D pixel art, WebGL2 with real sprite shadows; blow the lamps out and she walks back to relight them.
- `styles/paper-popup/demo/index.html`: **Fold & Post**, a jointed paper fox carries the night mail through a pop-up book; blow on the page and it folds flat, then springs up.
- `styles/ukiyoe/demo/index.html`: **Ume Ramen**, four woodblock prints on a handscroll; a jointed cook stirs, snaps the noodles and calls your order. Knock the blocks and the colours jump out of register.

The bar:
- `styles/ink-wash/demo/index.html`: **Still Wet**, three brushes paint an ink maker's site; smudge it and they repaint.
- `styles/precise-mechanism/demo/index.html`: **Hollis Clockworks**, a wall clock opened, rebuilt and run on real tooth ratios; pull a wheel and the power drains from there on.
- `styles/lidar-survey/demo/index.html`: **Kesar Baoli Survey**, a stepwell scanned by real ray casting; move a station and the shadows move.

Technique examples: `risograph`, `paper-lantern`, `pen-plotter`.

Status: all 99 styles are wrapped; 11 have demos (13 demo sites).

## Licence

Code and demos: MIT. Guides and style documents (`*.md`): [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/), adapted from [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) by Lemomo (LemoLab), with changes. Selling them or building them into a commercial product needs their permission (lemomo.studio@gmail.com). Details in `LICENSE` and `NOTICE.md`.
