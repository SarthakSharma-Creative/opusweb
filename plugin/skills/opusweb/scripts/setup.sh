#!/bin/sh
# Get or update the OpusWeb library. Prints its path.
# If the skill sits inside a clone of the library, use that clone.
SELF=$(cd "$(dirname "$0")/../../../.." 2>/dev/null && pwd)
if [ -z "$OPUSWEB_HOME$OPUSWEB_REPO" ] && [ -f "$SELF/DIRECTOR-WEB.md" ]; then echo "$SELF"; exit 0; fi
DEFAULT="https://github.com/SarthakSharma-Creative/opusweb.git"
REPO="${OPUSWEB_REPO:-$DEFAULT}"
DIR="${OPUSWEB_HOME:-$HOME/opusweb}"
if [ -d "$DIR/.git" ]; then git -C "$DIR" pull --ff-only -q || true
else
  case "$REPO" in */OWN''ER/*) echo "Run tools/set-owner.sh in the repo, or set OPUSWEB_REPO to its clone URL" >&2; exit 1;; esac
  git clone --depth 1 -q "$REPO" "$DIR" || exit 1; fi
echo "$DIR"
