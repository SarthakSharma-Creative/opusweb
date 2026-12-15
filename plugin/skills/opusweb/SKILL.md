---
name: opusweb
description: Build a distinctive, interactive website or web page in one of 100 art styles (Risograph, Paper-cut Lightbox, Blueprint, Ukiyo-e, Ink Wash, One-bit Dither, Neon Tubes and more), or in a custom style the user invents. Use when the user wants a website, landing page, microsite, portfolio, interactive page, scroll experience or web demo that does not look like AI-generated template slop; when they want a page with a real visual concept, immersive or tactile; when they ask which web styles exist; or when they want to fork a style into their own. Not for dashboards or forms that need a conventional UI kit, and not for editing an existing site's content.
---

# OpusWeb

The styles, guides and examples live in the OpusWeb library. This skill fetches it and hands you over to it.

1. **Get the library.** Run `sh "<skill base directory>/scripts/setup.sh"`. It prints the library path (default `~/opusweb`); call it `$LIB`.
2. **Short request with few details?** Follow `$LIB/ONE-PROMPT.md`: pick, say so in a line, build the whole thing.
3. Otherwise **read `$LIB/AGENTS.md` and do what it says**, starting with Start: their own styles first, then finding the style, the one round of questions, the treatment, the build and delivery.
4. **Never skip `$LIB/DIRECTOR-WEB.md`.** It holds the anti-slop rules that make a page different from a template.
5. **Deliver only what clears the bar** in `DIRECTOR-WEB.md` §0, checked with `$LIB/tools/qa.py`. Workers are welcome and should act with their whole body; no faces or personalities unless asked.
