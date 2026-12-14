#!/usr/bin/env python3
"""Look at a page the way a visitor will. Usage: qa.py page.html [outdir]
Scrolls through it at 1440x900 and 390x844, writes contact sheets, reports console errors,
sideways overflow and dead stretches (consecutive stops that look the same)."""
import asyncio, sys
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageStat
from playwright.async_api import async_playwright

STOPS = [0, .05, .15, .22, .3, .38, .45, .55, .65, .73, .83, .9, 1]

async def main(page_path, out):
    out.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        for name, (w, h) in {"wide": (1440, 900), "phone": (390, 844)}.items():
            pg = await b.new_page(viewport={"width": w, "height": h}, has_touch=name == "phone")
            errs, shots, dead = [], [], []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.on("console", lambda m: m.type == "error" and errs.append(m.text))
            await pg.goto(page_path.resolve().as_uri())
            await pg.wait_for_timeout(1500)
            prev = None
            for s in STOPS:
                await pg.evaluate("s=>scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*s)", s)
                await pg.wait_for_timeout(2600)
                f = out / f"{name}_{int(s*100):03d}.png"
                await pg.screenshot(path=f)
                im = Image.open(f).convert("RGB")
                if prev is not None and sum(ImageStat.Stat(ImageChops.difference(im, prev)).mean) / 3 < 1.2:
                    dead.append(s)
                prev = im
                shots.append((s, im))
            over = await pg.evaluate("document.documentElement.scrollWidth>innerWidth")
            tw = 480 if name == "wide" else 260
            th, cols = int(tw * h / w), 3 if name == "wide" else 5
            sheet = Image.new("RGB", (tw * cols, th * -(-len(shots) // cols)), "black")
            for i, (s, im) in enumerate(shots):
                t = im.resize((tw, th))
                d = ImageDraw.Draw(t); d.rectangle([0, th - 14, 30, th], fill="black"); d.text((3, th - 12), f"{s}", fill="white")
                sheet.paste(t, ((i % cols) * tw, (i // cols) * th))
            sheet.save(out / f"sheet_{name}.png")
            print(f"{name}: errors={errs[:3]} sideways_overflow={over} dead_stops={dead}")
            await pg.close()
        await b.close()

asyncio.run(main(Path(sys.argv[1]), Path(sys.argv[2] if len(sys.argv) > 2 else "qa-out")))
