#!/bin/sh
# Get or update the OpusWeb library. Prints its path.
# If the skill sits inside a clone of the library, use that clone.
SELF=$(cd "$(dirname "$0")/../../../.." 2>/dev/null && pwd)
if [ -z "$OPUSWEB_HOME$OPUSWEB_REPO" ] && [ -f "$SELF/DIRECTOR-WEB.md" ]; then echo "$SELF"; exit 0; fi
REPO="${OPUSWEB_REPO:-}"
DIR="${OPUSWEB_HOME:-$HOME/opusweb}"
if [ -d "$DIR/.git" ]; then git -C "$DIR" pull --ff-only -q || true
else
  [ -n "$REPO" ] || { echo "Set OPUSWEB_REPO to your opusweb clone URL" >&2; exit 1; }
  git clone --depth 1 -q "$REPO" "$DIR"; fi
echo "$DIR"
