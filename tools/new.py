#!/usr/bin/env python3
"""Start a 2.5D cutaway site from the working starter: new.py <outdir> "<Name>" "<Style>" """
import pathlib, sys
if len(sys.argv) != 4: sys.exit(__doc__)
root = pathlib.Path(__file__).resolve().parent.parent
out = pathlib.Path(sys.argv[1]) / "src"
if out.exists(): sys.exit(f"{out} already exists")
out.mkdir(parents=True)
for f in ("page.html", "app.js"):
    text = (root / "craft/starter" / f).read_text().replace("__NAME__", sys.argv[2]).replace("__STYLE__", sys.argv[3])
    (out / f).write_text(text)
print(f"edit {out}/, then: python3 {root}/tools/build.py {out}/page.html {out.parent}/index.html")
