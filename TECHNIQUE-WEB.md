# Building the site

## Render paths (`web.json` → `render_path`)
- **css-svg**: layered DOM and inline SVG. Best default. Blend modes, filter stacks, masks, pattern fills, SMIL or JS-driven transforms.
- **canvas**: 2D canvas for hand-drawn, particle or generative surfaces. One rAF loop, DPR capped at 2, resize observer, pause on `document.hidden`.
- **webgl**: a fullscreen-quad fragment shader for paper, ink, glow, CRT, halftone or fluid surfaces; DOM text on top. Use `three.js` only when you need real 3D.

## Output
One self-contained `index.html`: CSS and JS inline, images as inline SVG or `data:` URIs. Scripts only from `cdnjs.cloudflare.com` or `cdn.jsdelivr.net/npm/`, **pinned to an exact version at least two weeks old**. Fonts from Google Fonts with a real fallback stack. No other hosts.

## The craft kit (`craft/kit.js`)
Inline it with `tools/build.py src/page.html index.html` (`/*@kit*/` marker; `src/app.js` is inlined too).

| Call | Use |
|---|---|
| `Kit.scroller(rate)` → `.step(dt)` | weighted 0..1 story time |
| `Kit.track([[p,{..}],..])(p)` | camera and state keyframes |
| `Kit.seg(p,a,b)`, `ease`, `smoother`, `back` | staging a beat |
| `Kit.spring(state,target,dt)` | anything with weight |
| `Kit.tamper(el,{pick,onGrab,onDrop,onHome,wait})` | drag to break, consequence, heal; `.pull()` for the button |
| `Kit.audio()` | opt-in ticks and bell |

## Patterns that carry the bar demos
- **Everything is a function of p** (plus a clock for running things), so scrolling back is free.
- **Fake depth beats a 3D library** for flat parts: affine tilt (`y*cos t - z*sin t`), extrude by stacking the same `Path2D`, one soft shadow. See `slab()` in the clockworks demo.
- **State is colour**: grey until it does its job, colour when it does, grey again when the break reaches it.
- **Words live on clean ground**: paint a fade behind the text column when art can pass under it; on phones use a bottom card.
- **Draw, do not fade**: reveal strokes along their path, parts fly to their seat.

## Tokens
```css
:root{--paper:#…;--ink:#…;--accent:#…;color-scheme:light}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--paper:#…;--ink:#…}}
:root[data-theme="dark"]{--paper:#…;--ink:#…}
```
Mobile edges: `<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">` and pad fixed bars with `env(safe-area-inset-*)`.

## Recipes
**Grain, no image file**
```css
body::after{content:"";position:fixed;inset:0;pointer-events:none;opacity:.3;mix-blend-mode:multiply;
background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
```
**Halftone**: `background:radial-gradient(circle,var(--ink) 36%,transparent 40%) 0 0/9px 9px` plus a `mask-image` gradient for density.
**Overprint**: layers with `mix-blend-mode:multiply` on light paper, `screen` on dark stock. Do not put the blending layers inside an element that creates its own stacking context.
**Cut-paper depth**: `filter:drop-shadow(0 -1.5px 0 rim) drop-shadow(0 14px 16px rgba(0,0,0,.45))` per sheet; value ladder light and cool at the back, near-black at the front.
**Scroll camera**
```js
const p=()=>Math.min(1,scrollY/(document.documentElement.scrollHeight-innerHeight));
let cur=0;(function t(){cur+=(p()-cur)*.08;layers.forEach(l=>l.style.transform=`scale(${1+cur*(.1+l.d*1.7)})`);requestAnimationFrame(t)})();
```
Body gets a tall height (300-600 vh); the stage is `position:fixed`. Layer depth `d` drives speed.
**Pointer hand**: lerp a target toward `pointermove` each frame; drive CSS variables, not layout. Add `touch-action:pan-y` where horizontal drag is the interaction.
**Entrance**: one CSS animation with staggered `animation-delay`; JS transforms go on a child so they do not fight it.
**Procedural art**: a seeded RNG (mulberry32) so the artwork is identical on every load and small in bytes.
**Shader quad**: full-viewport canvas, `gl.drawArrays(TRIANGLE_STRIP,0,4)`, uniforms `uTime`, `uRes`, `uPointer`, `uScroll`. Provide a CSS fallback when WebGL2 is missing.
**Audio**: `AudioContext` created on a user gesture, a visible mute button, volume low, no autoplay.

## Performance
`will-change:transform` only on moving layers; animate `transform` and `opacity`; cap canvas DPR at 2; one rAF loop for the whole page; remove listeners and pause when `document.hidden`; keep SVG paths under about 5k nodes per layer.

## Testing
If Playwright or a browser tool is available: screenshot at 1440×900 and 390×844 at scroll 0, mid and end; check the console for errors; tab through the page. If not, say plainly what you could not check.
