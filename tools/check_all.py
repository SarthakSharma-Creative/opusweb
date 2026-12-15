#!/usr/bin/env python3
"""Bug sweep over every demo (or the ones named). Usage: check_all.py [page.html ...]
Static: title, lang, viewport, labelled canvas, style tag, leftover __placeholders__, remote scripts.
Runtime (desktop, phone, reduced motion): page errors, failed non-font requests, sideways overflow,
dead scroll stops, every visible button clicked, fast scrub up and down, resize mid-scroll.
Exit code 1 if anything is found."""
import asyncio, re, sys
from pathlib import Path
from playwright.async_api import async_playwright
ROOT = Path(__file__).resolve().parent.parent
FONT = ("fonts.googleapis", "fonts.gstatic")
STOPS = [0, .06, .14, .22, .3, .38, .46, .54, .62, .7, .78, .86, .94, 1]

def static(src):
    bad = []
    if not re.search(r"<title>[^<]{2,}</title>", src): bad.append("no <title>")
    if "<html lang" not in src: bad.append("no lang")
    if "viewport" not in src: bad.append("no viewport meta")
    if "<canvas" in src and not re.search(r"<canvas[^>]*(aria-label|role)", src): bad.append("unlabelled canvas")
    if not re.search(r"Style:\s*\S", src): bad.append("no 'Style:' tag")
    if re.search(r"__[A-Z][A-Za-z .]+__", src): bad.append("template placeholder left")
    for u in re.findall(r"<script[^>]+src=\"(https?://[^\"]+)", src):
        if not re.match(r"https://(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|unpkg\.com)/", u): bad.append(f"script from {u}")
    return bad

async def runtime(b, page, w, h, mobile, reduced):
    bad = []; ctx = await b.new_context(viewport={"width": w, "height": h}, has_touch=mobile, reduced_motion="reduce" if reduced else "no-preference")
    pg = await ctx.new_page(); tag = ("phone" if mobile else "wide") + ("/reduced" if reduced else "")
    pg.on("pageerror", lambda e: bad.append(f"{tag}: error {str(e)[:120]}"))
    pg.on("requestfailed", lambda r: not any(f in r.url for f in FONT) and bad.append(f"{tag}: request failed {r.url[:80]}"))
    await pg.goto(page.resolve().as_uri()); await pg.wait_for_timeout(900)
    sig, dead = None, []
    for s in STOPS:
        await pg.evaluate("s=>scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*s)", s); await pg.wait_for_timeout(1800 if not reduced else 500)
        v = await pg.evaluate("""()=>{let n=0;const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(let t;t=w.nextNode();){const e=t.parentElement;if(!e||!t.textContent.trim()||['SCRIPT','STYLE','BUTTON'].includes(e.tagName))continue;const r=e.getBoundingClientRect();let o=1,x=e;while(x&&x!==document.body){const c=getComputedStyle(x);o*=+c.opacity;if(c.visibility==='hidden'||c.display==='none')o=0;x=x.parentElement}if(r.width>0&&o>.4&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth)n+=t.textContent.trim().length}return n}""")
        if v == 0: dead.append(s)
    if dead: bad.append(f"{tag}: no text on screen at {dead}")
    if await pg.evaluate("document.documentElement.scrollWidth>innerWidth"): bad.append(f"{tag}: sideways overflow")
    if not reduced:
        for s in STOPS[::2]:   # click every visible button where it lives
            await pg.evaluate("s=>scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*s)", s); await pg.wait_for_timeout(700)
            for el in await pg.query_selector_all("button"):
                try:
                    if await el.is_visible() and await el.evaluate("e=>+getComputedStyle(e.closest('section')||e).opacity>.4"): await el.click(timeout=800); await pg.wait_for_timeout(150)
                except Exception: pass
        for i in range(40): await pg.evaluate("y=>scrollTo(0,y)", (i * 7919) % 8000); await pg.wait_for_timeout(30)
        await pg.set_viewport_size({"width": h, "height": w}); await pg.wait_for_timeout(500); await pg.set_viewport_size({"width": w, "height": h}); await pg.wait_for_timeout(500)
    await ctx.close(); return bad

async def main(pages):
    fails = 0
    async with async_playwright() as p:
        b = await p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        for page in pages:
            bad = static(page.read_text())
            for cfg in ((1440, 900, False, False), (390, 844, True, False), (1280, 720, False, True)):
                bad += await runtime(b, page, *cfg)
            print(("FAIL " if bad else "ok   ") + (str(page.relative_to(ROOT)) if ROOT in page.parents else str(page)))
            for x in bad: print("     -", x)
            fails += bool(bad)
        await b.close()
    sys.exit(1 if fails else 0)

pages = [Path(a).resolve() for a in sys.argv[1:]] or sorted(ROOT.glob("styles/*/demo*/index.html"))
asyncio.run(main(pages))
