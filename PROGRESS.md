# From Sand to Silicon · Progress

**Current checkpoint — approved storyboard revision.** Start each session with [DESIGN.md](DESIGN.md) and this log. [PROMPT.md](PROMPT.md) is the production brief. [REFS.md](REFS.md) indexes the internal visual references.

## Round 00 · 2026-12-14 · Storyboard and reference baseline

The initial repository had no commits. The latest supplied archive contains 32 fabrication frames, 14 CPU frames and 14 GPU frames. Its prompt supersedes the earlier 32-frame package. All 60 were reviewed before storyboarding. The original frames and the updated prompt match that archive byte for byte. No supplemental reel frames are included.

| Check | Before | After |
| --- | ---: | ---: |
| Chapters with technical source panels | 0 | 11 |
| Distinct technical links backed by retrieved material | 0 | 35 |
| Narrated beats with direction, palette, timing and accuracy note | 0 | 96 |
| Timestamped camera views | 0 | 202 |
| Unique reference images decoded and indexed | 0 | 60 |
| Proposed film timeline | — | 20 min 08 s, 72,480 frames at 60 fps |
| Missing local links or timing gaps | — | 0 |

### Verification

- Parsed the review documents as GitHub-flavored Markdown. Checked local file links, heading targets, image uniqueness and image bytes. Every beat has two to four narration sentences. The camera timestamps increase within each beat. The 10 full-trace beats have three locks each and all others have two.
- Simulated the [four-bit Verilog excerpt](DESIGN.md#the-four-bit-alu) with Icarus Verilog 12.0. Checked all 1,024 binary input combinations against independent expected outputs. Zero mismatches.
- Compiled the [unsigned sum example](DESIGN.md#from-source-to-a-channel) as add.c with Zig 0.13.0’s Clang driver using `zig cc -target riscv32-freestanding -mcpu=generic_rv32 -O2 -c add.c`. Inspected assembly and LLVM IR with `-S` and `-S -emit-llvm`. Verified the object’s eight text bytes with `readelf -x .text add.o`. Reconstructed ADD from its fields and checked each carry against 3 + 5.
- Checked the example matrix element and both softmax distributions. Sampling uses a specified four-token vocabulary and an illustrative draw. No trained model prediction is claimed.
- These checks concern the storyboard. The Verilog and C snippets are examples to display on screen. There is no application implementation or GPU workload in this round.

### Gates and evidence

| Metric | Status |
| --- | --- |
| App build, Playwright, console | Not applicable before Step 1 |
| Draw calls, triangles, texture usage, chapter loading | Unmeasured |
| M5 frame times and resolution | Unmeasured. No GPU change in this documentation round. |
| Visual, accuracy and clarity judges | Unscored. No rendered evidence or previous scores. |
| Screenshots and clips | No renders yet. Source images live in [refs/](refs/) and are excluded from the score baseline. |

### Next step

Show the storyboard and wait for review before building. After approval, Step 1 instruments a seeded scroll path, chapter selection, presets, scale, timing and JSON copy. Freeze camera anchors for comparison and prepare separate visual, accuracy and clarity reviews using only images and clips. Resolve the numeric texture-memory budget before enforcing it. Keep application assets separate from the internal study folder.

At the first GPU-affecting checkpoint, add **BENCH NEEDED** with the actual setup commands and working benchmark URL. Require 2940 × 1666 on an M5 MacBook Air with Low Power Mode off, p95 ≤ 16.7 ms, worst ≤ 33 ms, no frames over 33.3 ms and zero resolution drops. Do not infer these numbers from Cloud. The wafer-to-FinFET style test follows instrumentation and has its own approval stop.

For later rounds record one change, baseline and candidate measurements, locked evidence paths, judge JSON and per-category deltas, acceptance or reversal reason, commit and next action. Preserve every existing score floor. Target at least 8 across all judges and 9 for the full trace.

## Round 01 · Narration and timing

[Scratch script](NARRATION.md) · The 140 wpm pass flagged 10.02 and 10.05 after expanding spoken numbers and initials. Both are shorter now. All 96 reads fit with 1–3 seconds of final rest. Total 20:08 → 21:01. Chapter 9 grew from 2:25 to 3:12. The four-column locator and early instruction-field introduction move the explanation ahead of the switch. The C1 → C2 → C3 sequence now gets 23 seconds. Eight toy-example beats keep their tag. Time jumps pair a stage name and changed object with a clock marker, including a two-second wheel hold in 04.14.

Rechecked 202 camera timestamps, local links and numerical examples. No renderer, frame evidence or judge scores in this editorial change. Next, instrument the style and stress scenes before producing their first evidence.

## Step 1 · Instrumentation before scene content

Defined five style locks and three stress locks with explicit camera coordinates, fixed seeds and a common sampling path. Added independent percentile and selection tests. Both passed. The runner records the single forward GPU pass where supported. Other passes are absent. No rendered round yet. Browser integration and artifact checks follow with the two scene modules.

## Step 2 · Round 1 · First measured scenes

Fixed seeds and camera paths from Step 1. Built just the 16 s wafer study and 8 s metal stress scene. [Eight fixed views, motion strip and measurements](evidence/r1/) · [Judge JSON](evidence/r1/judges.json). Independent judges saw only the fixed images and sampled clip frames. The visual judge also received reference sheets. Stack motion was unscored in this stills baseline.

| Judge | Wafer → FinFET | Stack |
| --- | --- | --- |
| Visual, first scores | 7 overall. Lighting 7, materials 6, composition 7, motion 7, labels 6, atmosphere 6 | 6 overall. Lighting 6, materials 6, composition 6, labels 5, atmosphere 6 |
| Accuracy | 8 | 7 |
| Clarity by lock | 10 / 8 / 6 / 5 / 4, sequence 7 | 7 / 7 / 5 |

The wire caption outlasted the wires. The gate hid its own wrap, the stress scene hid the insulating films and the caliper crowded the rim. These baseline images are retained to compare the next round. Build, two runner tests and the browser interaction test passed. The initial combined timing run drew just a floor in the second scene because the outgoing microscopic far plane was still active. Rejected that measurement, reset projection bounds on load and added a triangle-count sanity check.

Corrected [baseline JSON](evidence/r1/bench.json) on Cloud software WebGL at 588 × 333, 24 samples per path. Style peak 35 calls, 91,372 triangles, p95 491.3 ms. Stress peak 89 calls, 879,134 triangles, p95 3,893 ms. Both had zero resolution drops. This is a reproducible diagnostic baseline below the visual target. Neither it nor subsequent Cloud timings qualify the M5 gate.
