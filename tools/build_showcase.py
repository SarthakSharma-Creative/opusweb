#!/usr/bin/env python3
"""Build the gallery site (index.html) from the demos and styles/styles.json. Stills live in showcase/.
Run after adding a demo: add it to ROOMS, put a 1200x750 still at showcase/<id>.jpg, then run this."""
import json, html, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
e = html.escape
ROOMS = [
 ("Made by hand", "Paper, ink, glass. You can almost feel the grain.", [
  ("still-wet", "Still Wet", "Chinese Ink Wash", "ink-wash/demo", "Three brushes paint an ink maker's site. Smudge it and they repaint.", "The benchmark"),
  ("fold-post", "Fold & Post", "Paper Pop-up", "paper-popup/demo", "A jointed paper fox carries the night mail through a pop-up book. Blow on the page and it folds flat.", ""),
  ("ume", "Ume Ramen", "Ukiyo-e", "ukiyoe/demo", "Four woodblock prints on a handscroll. The cook stirs, snaps the noodles and calls your order.", ""),
  ("saint-lume", "Saint Lume Glassworks", "Stained Glass", "stained-glass/demo", "A rose window leaded and lit by sunrise. Smash panes and they heal.", ""),
 ]),
 ("Little worlds", "Places that keep working while you look.", [
  ("lantern-quay", "Mehra & Daughters", "2.5D Pixel Art", "hd-2d/demo", "A lamplighter relights a canal town. Real sprite shadows; blow the lamps out and she walks back.", ""),
  ("carrow", "Carrow Rock Light", "Isometric Picture Book", "isometric-picture-book/demo-lighthouse", "Four people keep a lighthouse through one gale.", ""),
  ("bakul", "Bakul Lane Cha", "Isometric Picture Book", "isometric-picture-book/demo-tea-stall", "A Kolkata tea stall from the 4 am coal to the morning rush.", ""),
  ("ladder", "Ladder Lane Bakery", "Isometric Picture Book", "isometric-picture-book/demo", "Five floors working from 3 am to opening.", ""),
 ]),
 ("Machines and measures", "True ratios, real rays, working parts.", [
  ("hollis", "Hollis Clockworks", "Colour-Coded Mechanism", "precise-mechanism/demo", "A wall clock opened and rebuilt on real tooth ratios. Pull a wheel and the power drains.", ""),
  ("baoli", "Kesar Baoli Survey", "LiDAR Survey", "lidar-survey/demo", "A stepwell scanned by real ray casting. Move a station and the shadows move.", ""),
 ]),
 ("Sketch room", "Short technique studies.", [
  ("risograph", "Risograph", "Risograph Print", "risograph/demo", "Three ink plates that slip as you move.", ""),
  ("paper-lantern", "Lightbox", "Paper-cut Lightbox", "paper-lantern/demo", "Layers of cut paper lit from behind.", ""),
  ("pen-plotter", "Plotter", "Pen Plotter", "pen-plotter/demo", "The page is drawn by the arm, line by line.", ""),
 ]),
]
styles = json.loads((ROOT / "styles" / "styles.json").read_text())
demos = {d[2]: d[3] for r in ROOMS for d in r[2]}
shelf = [{"n": s.get("name") or s["slug"], "s": s["slug"], "c": s.get("category", ""),
          "g": ", ".join(s.get("good_for", [])) if isinstance(s.get("good_for"), list) else "",
          "d": next((d[3] for r in ROOMS for d in r[2] if d[3].split("/")[0] == s["slug"]), "")} for s in styles]
rooms, nav, total = [], [], 0
for i, (title, line, items) in enumerate(ROOMS, 1):
    nav.append(f'<a href="#room{i}"><b>{i}</b>{e(title)}</a>')
    cards = []
    for k, name, style, path, text, badge in items:
        total += 1
        url = f"styles/{path}/index.html"
        prompt = e(f"Use opusweb. Build a website in the {style} style for: ")
        tag = f'<em>{e(badge)}</em>' if badge else ""
        cards.append(f'''<article class="ex">
<a class="frame" href="{url}" aria-label="Open {e(name)}"><img src="showcase/{k}.jpg" alt="{e(name)}, {e(style)}" loading="lazy" width="1200" height="750">{tag}</a>
<div class="label"><small>{e(style)}</small><h3>{e(name)}</h3><p>{e(text)}</p>
<div class="btns"><a class="go" href="{url}">Walk in</a><button data-peek="{url}" data-name="{e(name)}">Peek live</button><button data-copy="{prompt}">Copy prompt</button></div></div></article>''')
    rooms.append(f'<section class="room" id="room{i}"><header><span>Room {i} of {len(ROOMS)}</span><h2>{e(title)}</h2><p>{e(line)}</p></header>{"".join(cards)}</section>')
ids = [d[0] for r in ROOMS for d in r[2]]
wall = "".join('<div class="col">' + "".join(f'<img src="showcase/{k}.jpg" alt="">' for k in (ids[c::4] * 4)) + "</div>" for c in range(4))
page = (ROOT / "tools" / "showcase.template.html").read_text()
for k, v in {"WALL": wall, "NAV": "".join(nav), "ROOMS": "".join(rooms), "COUNT": str(len(styles)), "DEMOS": str(total),
             "SHELF": json.dumps(shelf, ensure_ascii=False).replace("</", "<\\/")}.items():
    page = page.replace("{{" + k + "}}", v)
(ROOT / "index.html").write_text(page)
(ROOT / ".nojekyll").write_text("")
print("index.html:", total, "demos,", len(styles), "styles")
