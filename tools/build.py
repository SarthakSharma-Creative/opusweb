#!/usr/bin/env python3
"""Inline craft files into a page. Usage: build.py src/page.html index.html
A line /*@kit*/ inside a <script> is replaced by craft/kit.js."""
import sys
from pathlib import Path
root = Path(__file__).resolve().parent.parent
src = Path(sys.argv[1])
page = src.read_text().replace("/*@kit*/", (root/"craft/kit.js").read_text())
if (src.parent/"app.js").exists():
    page = page.replace('<script src="app.js"></script>', "<script>\n" + (src.parent/"app.js").read_text() + "</script>")
Path(sys.argv[2]).write_text(page)
