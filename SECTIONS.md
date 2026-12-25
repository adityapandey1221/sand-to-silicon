# Section Kit (`SECTIONS.md`)

All 18 sections share one WebGL2 renderer (`#model`), one retained 2D overlay (`#drawing`, `900×680` logical units at 1.5× scale), one scroll engine (`src/scroll/app.js`), and one ordered registry (`src/scroll/registry.js`).

## Registry & Ownership
- **Registry**: `src/scroll/registry.js` maps section IDs (`01`..`18`, `16a`, `16b`) to chapter index, slug, module path, and optional `heroDir` (`/hero/<id>`).
- **Timeline**: `src/scroll/timeline.json` (generated from `DESIGN.md` via `scripts/storyboard.js`) defines 19 chapters, 211 beats, and 449 fixed camera locks.
- **No shared-file collisions**: Section workers edit only their own files in `src/scroll/` and assets in `public/hero/<id>/`. Shared files (`app.js`, `story.css`, `registry.js`, `circuit-study.js`, `timeline.json`) are owned by the integrator.

## Section Module Interface
Each section module exports `create({ scene, camera, controls, redraw })` returning:
- `update({ i, p, t, clock, mobile, orbit, reduced, snapshot, beat })` → `{ metres?, distance?, unit?, animate? }`
- `reset()` → restores defaults for interactive widgets.
- `diagram?: boolean` (uses `#drawing`), `hybrid?: boolean` (composites `#drawing` over `#model`).
- Optional exports (zero shared-file edits needed):
  - `export const captions = { '<beatId>': 'Refined plain-English caption' }`
  - `export const formulas = { '<beatId>': { tex: '...', note: '...', aria: '...' } }` (lazy-rendered via KaTeX in `#formula`).

## Shared Primitives
- **Colors**: `src/scroll/palette.js` + `ink` in `src/scroll/diagram.js`.
- **2D kit**: `diagram()` in `src/scroll/diagram.js`; `title`, `foot`, `bit`, `word`, `card`, `path`, `ripple`, `dimWire`, `locator` in `src/scroll/circuit-study.js`.
- **3D kit**: `group`, `floor`, `material`, `mesh`, `mix`, `ramp` in `src/stage.js`; `ball`, `beam`, `block`, `tag`, `view`, `unitReader` in `src/scroll/material-study.js`.
- **Prerendered hero zooms**: `createHeroScrub({ baseUrl, count, ext, onReady })` in `src/scroll/hero-scrub.js` lazy-loads Blender Cycles WebP frames from `public/hero/<id>/frame_NNN.webp` and scrubs by `p` (reduced-motion shows keyframes).
- **Scale bar & deep links**: `scaleBar()` in `src/scroll/time.js`; hash links accept `#<slug>`, `#<id>` (`#08`, `#16a`, `#18`), `#<beatId>` (`#18.16`), or `#beat-<id>`.

## Capture & Judge Harness
Run `npm run build && node scripts/capture-section.js <id|all>` (e.g. `08`, `16a`, `18`).
Outputs desktop (`sheet.jpg`, `1200×750`) + mobile (`sheet-mobile.jpg`, `390×844`) contact sheets and `metrics.json` in `evidence/polish/<id>/`, asserting ≤400 draw calls, ≤1.5M triangles, 0 post-load shader compiles, 0 horizontal overflow, and 0 console errors.
