#!/usr/bin/env python3
"""Start a site from something that already runs.
  new.py <outdir> "<Name>" "<Style>"          blank 2.5D cutaway starter (craft/starter)
  new.py --from <demo-dir> <outdir> "<Name>"   fork a finished demo's src/ (e.g. styles/isometric-picture-book/demo-tea-stall)
  new.py --list                                 demos you can fork
Then edit <outdir>/src/, build with tools/build.py, check with tools/check_all.py."""
import pathlib, sys
root = pathlib.Path(__file__).resolve().parent.parent
a = sys.argv[1:]
if a[:1] == ["--list"]:
    for d in sorted(root.glob("styles/*/demo*/src")): print(d.parent.relative_to(root))
    sys.exit()
if a[:1] == ["--from"] and len(a) == 4:
    srcdir, out, name = root / a[1] / "src", pathlib.Path(a[2]) / "src", a[3]
    if not srcdir.is_dir(): sys.exit(f"{srcdir} has no src/ (try --list)")
    if out.exists(): sys.exit(f"{out} already exists")
    out.mkdir(parents=True)
    for f in srcdir.iterdir(): (out / f.name).write_text(f.read_text())
    print(f"forked into {out}. Rename the brand '{name}', replace every story beat, fact, colour and prop; do not ship the original's text.")
elif len(a) == 3:
    out = pathlib.Path(a[0]) / "src"
    if out.exists(): sys.exit(f"{out} already exists")
    out.mkdir(parents=True)
    for f in ("page.html", "app.js"):
        (out / f).write_text((root / "craft/starter" / f).read_text().replace("__NAME__", a[1]).replace("__STYLE__", a[2]))
    print(f"started {out}.")
else: sys.exit(__doc__)
print(f"build: python3 {root}/tools/build.py {out}/page.html {out.parent}/index.html   check: python3 {root}/tools/check_all.py {out.parent}/index.html")
