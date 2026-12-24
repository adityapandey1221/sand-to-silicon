# From Sand to Silicon

[**Explore the three-chapter preview**](https://sand-to-silicon.vercel.app/) · 4:47 · 24 scenes

What happens when you ask ChatGPT a question? Start with a phone rising from the sand. Freeze the chat’s waiting dots, close a circuit to light a bulb, and see how switches can represent text and pictures. The preview runs locally in the browser. It sends no prompts or names to a model. [Full production storyboard and preview amendment](DESIGN.md#implemented-preview)

| Chapter | Start | Scenes | Direct entry | Anchor |
| --- | ---: | ---: | --- | --- |
| 01 The question | 0:00 | 5 | [Chapter 1](https://sand-to-silicon.vercel.app/?chapter=1) | [`#hook`](https://sand-to-silicon.vercel.app/#hook) |
| 02 Electricity | 0:58 | 10 | [Chapter 2](https://sand-to-silicon.vercel.app/?chapter=2) | [`#electricity`](https://sand-to-silicon.vercel.app/#electricity) |
| 03 Bits | 2:56 | 9 | [Chapter 3](https://sand-to-silicon.vercel.app/?chapter=3) | [`#bits`](https://sand-to-silicon.vercel.app/#bits) |

Scroll or swipe vertically. Native page scrolling moves through a pinned 3D stage, and scrolling back reverses the camera. Use the Chapters menu for scene links, or play and scrub from the timeline. Individual scene links use anchors such as [`#beat-02.10`](https://sand-to-silicon.vercel.app/#beat-02.10). Drag the model to turn it, use the on-screen controls to try an experiment, and open Sources for simplifications and further reading.

## R5.1 review media

The [35.6-second review clip](https://sand-to-silicon.vercel.app/review/slice.mp4) shows the quartz-to-transistor steps, the circuit controls, and the switch, text and pixel examples. Use the live preview to select a manufacturing step, adjust the closed circuit or edit the bits. The chapter changes follow the same timeline when you scroll forward or back.

[Landing](https://sand-to-silicon.vercel.app/review/landing.jpg) · [Quartz process](https://sand-to-silicon.vercel.app/review/quartz.jpg) · [Electricity](https://sand-to-silicon.vercel.app/review/electric.jpg) · [Bits](https://sand-to-silicon.vercel.app/review/bits.jpg) · [Mobile](https://sand-to-silicon.vercel.app/review/mobile.jpg) · [48 fixed views and review results](PROGRESS.md#r51--corrected-ruler-captions-and-review-clip)

## Run and reproduce the preview

Use Node 22.12+ or Node 24 and a WebGL2 browser. Install Chromium for Playwright if it is unavailable. Build before running the tests or serving the preview.

```sh
npm ci
npx playwright install chromium
npm run build
npm test
npm run preview -- --port 4173 --strictPort
```

With the preview running, use a second terminal to capture all 48 fixed views and the highlight clip. ImageMagick’s `montage` makes the contact sheets and FFmpeg encodes the clip. Each command writes a manifest with the camera times and capture settings.

```sh
export ORIGIN=http://localhost:4173
OUT=test-results/paris node tests/paris-capture.js locks
OUT=test-results/paris node tests/paris-capture.js stills
OUT=test-results/paris node tests/paris-capture.js quartz
OUT=test-results/paris node tests/paris-capture.js clip
```

Use `quick` in place of `locks` for ten representative fixed views. Add `FPS=24` before the clip command to sample at 24 fps. The clip follows the preview in order and demonstrates live controls in an abbreviated edit. The full 4:47 path is available in the site.

For a software-rendering smoke run, open `/?bench=1&chapter=1&samples=4&scale=.3` on the local preview, then repeat with chapter 2 and 3. **Copy results** exports the JSON. The native benchmark uses `/?bench=1&preset=native&scale=1` for the full preview or `chapter=1`, `chapter=2` or `chapter=3` for an individual chapter. [Physical M5 benchmark instructions and results history](PROGRESS.md#bench-needed)

## Archived studies

[**A grain of… journey**](https://sand-to-silicon.vercel.app/?scene=journey) · 4:36 · 24 stops. Scroll from the browser to [tokens](https://sand-to-silicon.vercel.app/?view=ids), [the GPU](https://sand-to-silicon.vercel.app/?view=memory) and a transistor. Rewind to the factory, then follow the answer through [a bit you can flip](https://sand-to-silicon.vercel.app/?view=low), [the arithmetic](https://sand-to-silicon.vercel.app/?view=sum) and [a draw from eight tickets](https://sand-to-silicon.vercel.app/?view=sample). The four-token vocabulary, numbers and GPU layout illustrate a toy calculation that runs locally.

[**Quartz to a mirror**](https://sand-to-silicon.vercel.app/?scene=quartz) traces an 83-second journey through the furnace, distillation, deposition, crystal growth, slicing and polishing. The [wafer study](https://sand-to-silicon.vercel.app/?scene=style) and the [72-layer stack stress test](https://sand-to-silicon.vercel.app/?scene=stack) remain available as separate views.

| Archived entry | Locked views in seconds |
| --- | --- |
| `/?scene=journey&view=ask` | [49 fixed views](evidence/journey/r4/) from ask 0 through answer 276 |
| `/?scene=quartz&view=sand` | sand 0, pile 2, grain 9, furnace 13, tap 19, column 23, outlet 31, reactor 35, rods 44, crucible 48, seed 56, ingot 60, saw 69, slices 73, mirror 81, crystal 83 |
| `/?scene=style&view=fin` | wafer 0, pattern 4, routing 8, fin 13, section 16 |
| `/?scene=stack&view=explode` | compact 0, explode 4, layers 8 |

Replace `view` with another name in the same row, or use `t` for an exact time in seconds. Older deep links such as `/?chapter=1&view=sand` still open their archived views. With the same local preview running, capture and measure an archived study by choosing `journey`, `quartz`, `style` or `stack`.

```sh
export ORIGIN=http://localhost:4173
node tests/capture.js test-results locks journey 1280
ONLY=journey node tests/measure.js test-results/overview.json
```

[Archived study screenshots and clip](evidence/r2/) · [Archived storyboard](https://github.com/adityapandey1221/sand-to-silicon/blob/82328a68045cd99b003e5bd55323fbd6e603e6b7/DESIGN.md) · [Archived narration](NARRATION.md)

[Production brief](PROMPT.md) · [Internal references](REFS.md) · [Worked examples](DESIGN.md#worked-examples) · [Round history](PROGRESS.md)
