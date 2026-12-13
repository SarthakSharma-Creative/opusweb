#!/bin/sh
# Get or update the OpusWeb library. Prints its path.
REPO="${OPUSWEB_REPO:-https://github.com/OWNER/opusweb.git}"
DIR="${OPUSWEB_HOME:-$HOME/opusweb}"
if [ -d "$DIR/.git" ]; then git -C "$DIR" pull --ff-only -q || true
else git clone --depth 1 -q "$REPO" "$DIR"; fi
echo "$DIR"
