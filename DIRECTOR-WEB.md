# Directing a site

You are not filling a template. You are making one object with one set of physical rules, and the visitor moves through it.

## 1. Commit to the style's physics
Decide **what the site is made of** (paper layers, ink plates, glass, light, wire, pixels) and **how light and motion behave in it**. Every component must be makeable from that material. If a button, card or nav cannot be built from the material, redesign it until it can. Never paint the style on top of a generic layout.

## 2. Spend boldness in one place
One **signature interaction** is the memorable thing (a lamp you hold, plates you slip, a sheet you draw on). Everything else is quiet and disciplined. Cut any decoration that does not serve the subject.

## 3. Anti-slop: reject on sight
These are the marks of generated pages. They are allowed only when the style or the user's brief demands them.
- Warm cream + high-contrast serif + terracotta. Near-black + one acid accent. Purple-to-blue gradients, gradient washes, glassmorphism by default.
- A grid of identical rounded cards, one radius and one soft grey shadow on everything.
- Tracked-out ALL-CAPS eyebrow above every heading; `A · B · C` meta strings; `WORD: fragment` labels; `→` on every link; mono font for small labels.
- `01 / 02 / 03` numbering when the content is not a sequence. Emoji or generic icon sets as decoration.
- Fade-and-slide-up on every section; hover-lift on every card; parallax that does nothing.
- One word of a headline in italic or accent colour.
- Copy that sells: "elevate", "unlock", "seamless", "supercharge", "all-in-one". Lorem ipsum.
- A hero that is a headline, a subhead and two buttons. The hero is the most characteristic thing in the subject's world: an object, a live demo, an interaction, a scene.

## 4. Structure is information
Rules, borders, labels and numbers must encode something real. No divider "for rhythm". Layout comes from the material: a lightbox stacks, a blueprint is a sheet with a title block, a risograph is plates on a page.

## 5. Scroll is the camera, the pointer is a hand
Decide the camera: fly-through, pan over a sheet, page turn, zoom into detail, or none (a still, studied composition). Pointer can be light, tool, wind or attention. Phone: pointer events, touch drag and gyro are fallbacks; the site must work with only scroll and tap.

## 6. Motion law
- Automatic motion: **one** orchestrated entrance, plus at most one slow ambient motion. Everything else answers a user action and shows what changed.
- Easing and weight come from the material: paper is quick and light, ink is slow and wet, glass is smooth, pixels step.
- Motion is never required to read the content. Honour `prefers-reduced-motion` with a calm, equivalent state.

## 7. Type and words
- One or two families, clearly distinct. Chosen for the style, not defaults. Scale from a clear ratio, line length under 80 characters, serif body slightly looser.
- Text is part of the material when the style allows (printed, cut, drawn, lit), but it must stay readable at body size: contrast 4.5:1, 3:1 for large display.
- Words are design. Write from the visitor's side, in plain active verbs and sentence case. Buttons say what happens. Errors say what to do. Every element does one job.

## 8. Sound
Optional, opt-in, off by default, never autoplay. If used, build it with WebAudio and a visible mute control.

## 9. Quality gate (test before delivery)
- Works at 390 px and 1440 px wide; nothing scrolls sideways; touch targets 44 px.
- Keyboard: every control reachable, focus clearly visible. Screen reader: real headings, buttons are buttons, decorative layers `aria-hidden`.
- Contrast passes on the actual rendered surface, including over texture.
- Reduced motion: calm and complete. No flashing above 3 per second.
- Light and dark: decide per style whether the artwork follows the system theme or is a fixed lit object; UI chrome always follows tokens.
- 60 fps on a mid phone: cap canvas DPR at 2, pause when the tab is hidden, no layout thrash.
- No console errors, no external image or script outside the allowed hosts, file under 2 MB unless assets demand more.
- The style's own **pitfalls** in `WEB-STYLE.md` all pass.

## 10. Critique pass
Before delivery, look at it like a client who rejected the last proposal for being templated. Name the one weakest part and fix it. Then remove one accessory.
