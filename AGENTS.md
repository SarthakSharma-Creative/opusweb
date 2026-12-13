# OpusWeb: instructions for agents

This library turns art styles into websites. Each `styles/<slug>/` has `STYLE.md` (the source grammar, from Lemo-Opuscar), `WEB-STYLE.md` (the web translation) and `web.json` (tags, render path, palette seeds). Two styles also ship a proven demo in `demo/index.html`: `risograph`, `paper-lantern`. Read a demo before building in a similar render path.

| The request | Go to |
|---|---|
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
3. **Treatment** (short, in chat): concept in a sentence, 4-6 named colour tokens, type roles, layout sketch (ASCII), the **one signature interaction**, section list. Then review it against the anti-slop rules and say what you changed.
4. **Build** per `TECHNIQUE-WEB.md`. Output: `./opusweb-sites/<name>/index.html` (one self-contained file unless the project needs more).
5. **Critique**: screenshot at 1440 and 390 wide if a browser tool exists, check the quality gate in `DIRECTOR-WEB.md`, fix, then deliver.
6. **Deliver** with the path, how to open it, what the signature interaction is, and one line on what could go further. No long recap.
