# From Sand to Silicon

**For review** · [From sand to Paris](DESIGN.md) is the proposed 18-section scroll. It includes the new narration and camera plan. The deployed study below follows the [earlier storyboard](https://github.com/adityapandey1221/sand-to-silicon/blob/82328a68045cd99b003e5bd55323fbd6e603e6b7/DESIGN.md).

## Current release

[**Follow a question through ChatGPT**](https://sand-to-silicon.vercel.app/) · 4:36 · 24 stops

What word could follow “A grain of”? Scroll down from the browser to [tokens](https://sand-to-silicon.vercel.app/?view=ids), [the GPU](https://sand-to-silicon.vercel.app/?view=memory) and a transistor. Rewind to the factory, then follow the answer back through [a bit you can flip](https://sand-to-silicon.vercel.app/?view=low), [the arithmetic](https://sand-to-silicon.vercel.app/?view=sum) and [a draw from eight tickets](https://sand-to-silicon.vercel.app/?view=sample).

This is a simplified text-only example. The four-token vocabulary, numbers and GPU layout are illustrative. The page computes the toy example locally without sending a prompt. The full film is a separate, longer storyboard.

[16-second clip and screenshots](evidence/r2/) · [M5 benchmark instructions](PROGRESS.md#bench-needed) · [Previous storyboard](https://github.com/adityapandey1221/sand-to-silicon/blob/82328a68045cd99b003e5bd55323fbd6e603e6b7/DESIGN.md) · [Previous scratch narration](NARRATION.md)

[**Chapter 1 · Quartz to a mirror**](https://sand-to-silicon.vercel.app/?chapter=1) follows one grain through the furnace, distillation, deposition, crystal growth, slicing and polishing. The chapter lasts 83 seconds and uses on-screen text. [Wafer study](https://sand-to-silicon.vercel.app/?scene=style) and [stack stress test](https://sand-to-silicon.vercel.app/?scene=stack) remain separate. The chapter numbers here refer to that release.

## Run the study

Use Node 22.12+ or Node 24 and a WebGL2 browser. Install with `npm ci`, run `npm run build`, then `npm run preview -- --port 4173 --strictPort`. Open [the overview](http://localhost:4173/), [chapter 1](http://localhost:4173/?chapter=1), [the wafer](http://localhost:4173/?scene=style) or [the stack](http://localhost:4173/?scene=stack). Play, scroll or swipe vertically to advance. Swipe sideways to orbit a model. Drag to orbit, hover to identify a part and click a timeline label to restore a camera view. Space toggles playback. On the canvas, use left and right for half-second steps or up and down for inspection stops.

| Path | Locked views in seconds |
| --- | --- |
| `/?scene=journey&view=ask` | [49 fixed views](evidence/journey/r4/) from ask 0 through answer 276 |
| `/?chapter=1&view=sand` | sand 0, pile 2, grain 9, furnace 13, tap 19, column 23, outlet 31, reactor 35, rods 44, crucible 48, seed 56, ingot 60, saw 69, slices 73, mirror 81, crystal 83 |
| `/?scene=style&view=fin` | wafer 0, pattern 4, routing 8, fin 13, section 16 |
| `/?scene=stack&view=explode` | compact 0, explode 4, layers 8 |

Replace the value of `view` with another name in the row. Use `t` instead for a specific time in seconds. The cameras and generator seed live in [views.js](src/views.js).

## Reproduce the checks

After building, run `npx playwright install chromium` if Chromium is missing and then `npm test`. With the preview running, use these commands in a second terminal to repeat the small software-rendering checks and capture the study.

```sh
export ORIGIN=http://localhost:4173
node tests/capture.js test-results locks journey 1280
ONLY=journey node tests/measure.js test-results/overview.json
node tests/capture.js test-results locks quartz 1280
node tests/capture.js test-results locks style 1280
node tests/capture.js test-results locks stack 1088
node tests/measure.js test-results/bench.json
node tests/capture.js test-results/frames frames style 1280 16
ffmpeg -framerate 16 -i test-results/frames/style-%04d.jpg -c:v libvpx-vp9 -row-mt 1 -speed 5 -crf 22 -b:v 0 -pix_fmt yuv420p test-results/style.webm
```

The last command requires FFmpeg. The small Playwright run uses 24 samples per scene. Use [the overview benchmark](https://sand-to-silicon.vercel.app/?bench=1&scene=journey) to include instructional overlays. Use [the standalone benchmarks](PROGRESS.md#bench-needed) to measure the M5.

[Production brief](PROMPT.md) · [Internal references](REFS.md) · [Worked examples](DESIGN.md#worked-examples) · [Round history](PROGRESS.md)
