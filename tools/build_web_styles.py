#!/usr/bin/env python3
"""Wrap every Lemo-Opuscar film style as an OpusWeb style.
Usage: build_web_styles.py <lemo-opuscar-dir> <opusweb-dir>
Copies STYLE.md (source grammar) and writes WEB-STYLE.md + web.json per style, plus styles/INDEX.md and styles.json."""
import json, re, shutil, sys
from pathlib import Path

src, out = Path(sys.argv[1]), Path(sys.argv[2])

def sections(md):
    parts, cur, buf = {}, None, []
    for line in md.splitlines():
        m = re.match(r"## (\d+)\.", line)
        if m:
            if cur: parts[cur] = "\n".join(buf).strip()
            cur, buf = int(m.group(1)), []
        elif cur is not None:
            buf.append(line)
    if cur: parts[cur] = "\n".join(buf).strip()
    return parts

def bullets(txt, n, width=230):
    items = [l[2:].strip() for l in txt.splitlines() if l.startswith("- ")]
    return [i if len(i) <= width else i[:width].rsplit(" ", 1)[0] + "…" for i in items[:n]]

def hexes(*texts):
    seen = []
    for t in texts:
        for h in re.findall(r"#[0-9A-Fa-f]{6}\b", t):
            h = h.upper()
            if h not in seen: seen.append(h)
    return seen[:8]

def tech(txt):
    t = txt.lower()
    tags = [k for k, w in [("webgl2", "webgl"), ("shader", "shader"), ("three.js", "three"), ("canvas2d", "canvas"),
                           ("svg", "svg"), ("css-blend", "blend"), ("halftone", "halftone"), ("noise", "noise"),
                           ("particles", "particle"), ("3d", "3d")] if w in t]
    path = "webgl" if any(x in tags for x in ("webgl2", "shader", "three.js")) else "canvas" if "canvas2d" in tags else "css-svg"
    return tags, path

TRANSLATE = """| Film grammar (STYLE.md) | Becomes on the web |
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
| §11 Variation space | **Knobs** for custom styles and per-site variation. |"""

index, jsonl = [], []
for d in sorted((src / "styles").iterdir()):
    sj, sm = d / "style.json", d / "STYLE.md"
    if d.name == "my-style" or not (sj.exists() and sm.exists()): continue   # my-style is a template, not a style
    meta, md = json.loads(sj.read_text()), sm.read_text()
    s, slug = sections(md), meta["slug"]
    title = md.splitlines()[0].lstrip("# ").replace(" — Style Prompt", "").strip()
    quote = [l[2:] for l in md.splitlines() if l.startswith("> ")]
    tags, path = tech((s.get(2, "") + s.get(10, "")))
    pal = hexes(s.get(3, ""), s.get(2, ""))
    o = out / "styles" / slug
    o.mkdir(parents=True, exist_ok=True)
    shutil.copy(sm, o / "STYLE.md")
    shutil.copy(sj, o / "film.json")
    web = {"slug": slug, "name": meta["en"], "name_cn": meta.get("cn", ""), "category": meta.get("category_en", ""),
           "good_for": meta.get("uses", []), "render_path": path, "tech": tags, "palette_seeds": pal,
           "status": "demo" if (out / "styles" / d.name / "demo").exists() else "wrapped"}
    (o / "web.json").write_text(json.dumps(web, ensure_ascii=False, indent=1))
    L = [f"# {title}: Web Style", "", f"> {quote[0] if quote else meta.get('line','')}", "",
         f"**Category:** {meta.get('category_en','')} · **Good for:** {', '.join(meta.get('uses', []))} · **Render path:** `{path}`"
         + (f" · **Tech cues:** {', '.join(tags)}" if tags else ""), "",
         "Source of truth for the look is [`STYLE.md`](STYLE.md) in this folder. This file is the web translation layer: read it, then read the source sections it points to. Follow `DIRECTOR-WEB.md` for every decision this file does not make.", "",
         "## The one idea", "", s.get(1, "(see STYLE.md §1)"), "", "## Translate the grammar", "", "Source text speaks of films. Read **film → site, shot → section or viewport, camera → scroll and pointer, frame → state of the page**.", "", TRANSLATE, ""]
    if pal: L += ["## Palette seeds", "", "Pulled from the film style. Name 4-6 of them as tokens; pick the rest yourself.", "", " ".join(f"`{h}`" for h in pal), ""]
    for n, head, hint in [(4, "Type seeds", "Choose real web fonts that fit this; keep the roles."), (8, "Interaction seeds", "Native moves of the medium. Turn at least one into the page's signature interaction."), (9, "Quality gate seeds", "Test the page against each of these before delivery.")]:
        b = bullets(s.get(n, ""), 7)
        if b: L += [f"## {head}", "", hint, ""] + [f"- {x}" for x in b] + [""]
    L += ["## Build notes", "", f"- Recommended render path: **{path}**. See `TECHNIQUE-WEB.md` for the recipe.",
          "- One self-contained `.html` file unless the project needs more. Scroll = camera, pointer = hand/light/tool, unless this style says otherwise.",
          "- Respect `prefers-reduced-motion`, keep keyboard focus visible, keep text readable on the surface.",
          "- Film-only items (frame counts, TTS, mux, mp4) do not apply. Ignore §10 Engine.", ""]
    if (o / "demo").exists():
        L += ["## Proven demo", "`demo/index.html` is a working example. Read it before building in this style.", ""]
    (o / "WEB-STYLE.md").write_text("\n".join(L))
    index.append(f"| {meta.get('num','')} | [{meta['en']}](styles/{slug}/WEB-STYLE.md) | {meta.get('category_en','')} | {path} | {', '.join(meta.get('uses', []))} |")
    jsonl.append(web)

(out / "styles" / "INDEX.md").write_text("# OpusWeb styles\n\n| # | Style | Category | Render path | Good for |\n|---|---|---|---|---|\n" + "\n".join(index) + "\n")
(out / "styles" / "styles.json").write_text(json.dumps(jsonl, ensure_ascii=False, indent=1))
print(len(jsonl), "styles wrapped")
