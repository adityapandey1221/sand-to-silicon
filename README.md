# From Sand to Silicon

How does a grain of quartz become a computer that can finish the phrase **“A grain of…”**?

[16-second clip and screenshots](evidence/r2/) · [M5 benchmark instructions](PROGRESS.md#bench-needed) · [Storyboard](DESIGN.md) · [Scratch narration](NARRATION.md)

**Step 2** includes a wafer-to-FinFET study and a separate 72-layer stress test. The 11 chapters are storyboarded. Full production awaits look approval and device measurements.

## Run the study

Use Node 22.12+ or Node 24 and a WebGL2 browser. Install with `npm ci`, run `npm run build`, then `npm run preview -- --port 4173 --strictPort`. Open [the wafer](http://localhost:4173/) or [the stack](http://localhost:4173/?scene=stack). Play or scroll to advance. Drag to orbit, hover to identify a part and click a timeline label to restore a camera view. Space toggles playback. The arrow keys step half a second when the canvas has focus.

| Path | Locked views in seconds |
| --- | --- |
| `/?view=fin` | wafer 0, pattern 4, routing 8, fin 13, section 16 |
| `/?scene=stack&view=explode` | compact 0, explode 4, layers 8 |

Replace the value of `view` with another name in the row. Use `t` instead for a specific time in seconds. The cameras and generator seed live in [views.js](src/views.js).

## Reproduce the checks

After building, run `npx playwright install chromium` if Chromium is missing and then `npm test`. With the preview running, use these commands in a second terminal to repeat the small software-rendering checks and capture the study.

```sh
export ORIGIN=http://localhost:4173
node tests/capture.js test-results locks style 1280
node tests/capture.js test-results locks stack 1088
node tests/measure.js test-results/bench.json
node tests/capture.js test-results/frames frames style 1280 16
ffmpeg -framerate 16 -i test-results/frames/style-%04d.jpg -c:v libvpx-vp9 -row-mt 1 -speed 5 -crf 22 -b:v 0 -pix_fmt yuv420p test-results/style.webm
```

The last command requires FFmpeg. The small Playwright run uses 24 samples per scene. Use [the full benchmark](PROGRESS.md#bench-needed) to measure the M5.

[Production brief](PROMPT.md) · [Internal references](REFS.md) · [Worked examples](DESIGN.md#worked-examples) · [Round history](PROGRESS.md)
