# OpusWeb: instructions for agents

This library turns art styles into websites. Each `styles/<slug>/` has `STYLE.md` (the source grammar, from Lemo-Opuscar), `WEB-STYLE.md` (the web translation) and `web.json` (tags, render path, palette seeds). These demos set the quality bar: `isometric-picture-book` (Ladder Lane Bakery, the 2.5D default), `ink-wash` (Still Wet), `precise-mechanism` (Hollis Clockworks), `lidar-survey` (Kesar Baoli, raw WebGL2), `hd-2d` (Mehra & Daughters, 2.5D pixel diorama with real sprite shadows), `paper-popup` (Fold & Post, pop-up book), `ukiyoe` (Ume Ramen, woodblock handscroll with a jointed cook) and `stained-glass` (Saint Lume); sources in `demo/src/`. `risograph`, `paper-lantern` and `pen-plotter` are smaller technique examples. Read a bar demo before building.

| The request | Go to |
|---|---|
| **A short request, no details** ("make a site for X") | [`ONE-PROMPT.md`](ONE-PROMPT.md): build without asking |
| Any request: first look at the user's own styles | **Start** below |
| A site for the user's topic (the normal case) | **Style and story**, **Workflow** below |
| "Which styles are there?" / no style chosen | **Finding the style** below |
| Every design decision, and the anti-slop rules | [`DIRECTOR-WEB.md`](DIRECTOR-WEB.md) |
| Building: render paths, snippets, performance, a11y | [`TECHNIQUE-WEB.md`](TECHNIQUE-WEB.md) |
| Change a style into the user's own, or invent one | [`MY-STYLES.md`](MY-STYLES.md) |

Sites the user makes are theirs: no OpusWeb or Lemo-Opuscar credit, no watermark.

## Start

- **Their own styles first.** If `~/opusweb-my-styles/README.md` exists, read it. Those styles count like library styles; look there first when they name one.
- **Their language.** Reply and write the site's copy in the language they write in.
- **No request yet:** offer the ways in with one question: (1) a site in a library style, (2) fork a library style into their own, (3) invent a style from a blank page, (4) a site in one of their saved styles (only if they have some).

## Finding the style

Do not dump 100 names. Read `styles/INDEX.md` or `styles/styles.json`, match the **subject and audience** to `good_for` and `category`, and offer **3 styles with one line each on why**, including one surprising pick. Let them choose or say "you pick". If they pick, go on; do not re-ask.

## Style and story

A style controls **how the site is made**, not what it says. The story, copy and structure come from the user's real material. If they gave none, propose one concrete subject, audience and primary job, and confirm in one line. Never fill a site with generic placeholder copy.

## Workflow

1. **One round of questions** (only what you cannot infer): subject, audience, the one thing a visitor should do, real content available, must-have sections, language. Max 4 questions, in one message.
2. **Read** the style's `WEB-STYLE.md`, then the source `STYLE.md` sections it points to, then `DIRECTOR-WEB.md`.
3. **Treatment** (short, in chat): concept in a sentence, 4-6 colour tokens, type roles, the **one signature interaction**, and a **beat sheet**: scroll range, what is on screen, what changes, the words. Include how it breaks, heals and ends. Check it against `DIRECTOR-WEB.md` §0 and §3.
4. **Build** per `TECHNIQUE-WEB.md`, reusing `craft/kit.js`, in this order: ground and backgrounds, then the objects, then motion, then interaction and words. Look at it after each layer. Output: `./opusweb-sites/<name>/index.html` (one self-contained file unless the project needs more).
5. **Critique**: run `tools/check_all.py` until it says ok, then `tools/qa.py`, open both contact sheets, do the passes in `DIRECTOR-WEB.md` §10, test the break-and-heal by hand, then deliver.
6. **Deliver** with the path, how to open it, what the signature interaction is, and one line on what could go further. No long recap.
