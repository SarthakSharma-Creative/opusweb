#!/bin/sh
# Once, before the first push: sh tools/set-owner.sh <github-username>
set -e
case "$1" in ""|*[!A-Za-z0-9-]*) echo "usage: sh tools/set-owner.sh <github-username>" >&2; exit 1;; esac
cd "$(dirname "$0")/.."
for f in README.md plugin/skills/opusweb/scripts/setup.sh tools/showcase.template.html index.html; do
  sed "s#OWNER\([/ ]\|/opusweb\)#$1\1#g; s#github.com/OWNER/#github.com/$1/#g; s#OWNER.github.io#$1.github.io#g" "$f" > "$f.tmp"
  cat "$f.tmp" > "$f"; rm "$f.tmp"
done
echo "Set to $1. Now: git commit -am 'Set repo owner' && git push"
