# One prompt in, a finished world out

Use this when the request is short ("make a site for a tea stall") and nobody said how. Do not ask questions: pick, say what you picked in one line, build.

## Pick
- **Subject** as given. No facts given: a clearly fictional business, with true facts about the craft itself.
- **Vary the form.** Do not default to the same build twice. Check what the last sites used and pick a different one: cutaway, one object, pixel diorama (`hd-2d`), pop-up book (`paper-popup`), painting itself.
- **Form:** a journey or a sequence of places → a **pop-up book** (`paper-popup`: one spread per place, page turns, one recurring jointed character). A craft, a kitchen or a recipe → the **woodblock handscroll** (`ukiyoe`: one print per step, a cook or maker with outlined two-bone arms). A town or world whose light tells the story → the **pixel diorama** (`hd-2d`). A place with work going on → the **2.5D cutaway** below (default, the richest). A thing → one object built up and broken (see `precise-mechanism`). A space being measured → `lidar-survey`. A picture being made → `ink-wash`, `stained-glass`.
- Name the style on the page.

## The 2.5D cutaway
`python3 tools/new.py <out> "<Name>" "<Style>"` gives a page that already runs. Or fork a finished demo that is close to the subject: `python3 tools/new.py --list`, then `--from <demo-dir> <out> "<Name>"` (rewrite everything: names, facts, colours, props). Read `styles/isometric-picture-book/demo/src/app.js` once: it is the finished version of the same bones. Then:

1. **Beat sheet** (5-8 beats, one real clock or sequence): who does what in which room.
2. **Rooms.** 2-5 floors or bays. Dress each with 40+ objects that belong to the trade. Empty wall or floor is a bug.
3. **Actors.** `person()` with `Iso.route()` for walking and hand targets `h1`/`h2` for work. Every beat has someone doing its action with their hands: knead, haul, pour, stack, sweep, wave. An arm that only swings is not an action. No faces.
4. **Life.** At least six things move without scrolling: an animal, steam, fire, dust in lamp light, cloth, birds, a clock.
5. **Time.** Light changes across the scroll (night to morning, dry to rain).
6. **Break.** One thing the visitor can spoil; the room and a person react; it heals. A real button for it.
7. **Finale.** Pull out to the whole building, everything alive.

## Check, then look, three times
Run `python3 tools/check_all.py <out>/index.html` before delivering: it fails on console errors, dead scroll, sideways overflow, leftover `__placeholders__`, a missing style tag or canvas label, broken buttons, fast scrubbing and resize. Fix and re-run until it prints `ok`.

## Look, three times
Build, run `tools/qa.py`, open the sheets, then screenshot each beat twice a second apart to see the motion. Fix, in this order: subject hidden or cropped (lift floors, move camera); actor standing inside furniture or floating; action unreadable (bigger gesture, zoom in); bare areas; dim lighting. Repeat until a pass finds nothing. One pass is never enough.

Painter's order: smaller x+y is further back, draw it first. To put a worker behind a table, draw `part:"body"`, then the table, then `part:"arms"`.
