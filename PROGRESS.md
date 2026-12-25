# From Sand to Paris · Progress

## R7 · Integration and finale (newest)

All 18 sections (19 chapters, 211 beats, 2,831 s; finale ≥300 s) build as one scroll with deep links (`#08`, `#16a`, `#18.16`). Section kit in [SECTIONS.md](SECTIONS.md), hand-offs in [CONTRACTS.md](CONTRACTS.md). Tests 22/22 green serially. Every pose passes `scripts/capture-section.js all`: 0 compiles after load, 0 px overflow at 1200 px and 390 px. Evidence: [evidence/paris/r7](evidence/paris/r7). Scores V/A/C are worker self-judged.

| Section | V/A/C | Peak calls / tris |
|---|---|---|
| 01–03 Hook, Electricity, Bits | 7/8.5/8 (R6) | 139 / 317,844 |
| 04 Sand to wafer | 9.1/9.5/9.5 | 78 / 281,066 |
| 05 Semiconductors | 9.2/9.5/9.5 | 57 / 10,470 |
| 06 Transistor | 9.2/9.5/9.5 | 151 / 32,820 |
| 07–10 Gates, Adders, Memory, CPU | 9.0–9.3/9.5–10/9.5 | 0 (Canvas 2D) |
| 11–13 Chip, Software, Text as numbers | 9.2–9.4/9.5/9.5 | 74 / 73,896 |
| 14–15 Vectors/GPUs, Neural networks | 9/9.5/9.5 | 0 (Canvas 2D) |
| 16a–16b Reads, Picks a word | 9.2–9.3/9.5/9.5 | 0 (Canvas 2D) |
| 17 Data center | 8/9/9 | 35 / 28,800 |
| 18 Finale | 8/9/9 | 36 / 182,756 |

Initial JS ≈37 KB gz; KaTeX (78 KB gz), hero scrubber and bench (145 KB gz) are lazy. Blender Cycles hero keyframes (3 per shot, 860 KB) in `public/hero/{04,06,18}`; scripts `scripts/render_hero_*.py`.

## Rollout · R6 and pre-swarm scores (superseded by R7)

### 18 · The finale

Six minutes and six seconds of prediction stops, hardware descent, computed reply and return to the original grains.
Visual / accuracy / beginner clarity **7/9/9**. [Fixed views](evidence/paris/full/18/sheet.jpg) · [Counters](evidence/paris/full/18/metrics.json) · 71 desktop and phone captures. WebGL peaks 36 calls and 182,756 triangles.

### 17 · The data center

Travel along a fiber into racks and an eight-accelerator server. The equipment and path are examples.
Visual / accuracy / beginner clarity **7.5/9/9**. [Fixed views](evidence/paris/full/17/sheet.jpg) · [Counters](evidence/paris/full/17/metrics.json) · 19 desktop and phone captures. WebGL peaks 36 calls and 28,800 triangles.

### 16b · How it picks a word

Replay the score calculation with France or Germany. Values are illustrative.
Visual / accuracy / beginner clarity **7/9/8**. [Fixed views](evidence/paris/full/16b/sheet.jpg) · [Counters](evidence/paris/full/16b/metrics.json) · 36 desktop and phone captures. WebGL peaks 0 calls and 0 triangles. The diagram uses Canvas 2D.

### 16a · How a model reads

Look up the row and trace query, key and value through one causal attention layer.
Visual / accuracy / beginner clarity **7/9/8**. [Fixed views](evidence/paris/full/16a/sheet.jpg) · [Counters](evidence/paris/full/16a/metrics.json) · 48 desktop and phone captures. WebGL peaks 0 calls and 0 triangles. The diagram uses Canvas 2D.

### 15 · Neural networks

Move a boundary, measure loss and follow one error back to six dials.
Visual / accuracy / beginner clarity **7.5/9/8**. [Fixed views](evidence/paris/full/15/sheet.jpg) · [Counters](evidence/paris/full/15/metrics.json) · 48 desktop and phone captures. WebGL peaks 0 calls and 0 triangles. The diagram uses Canvas 2D.

### 14 · Vectors, matrices and GPUs

Compare directions, work one row by one column and send a tile to parallel workers.
Visual / accuracy / beginner clarity **7/9/8**. [Fixed views](evidence/paris/full/14/sheet.jpg) · [Counters](evidence/paris/full/14/metrics.json) · 42 desktop and phone captures. WebGL peaks 0 calls and 0 triangles. The diagram uses Canvas 2D.

### 13 · Text as numbers

Inspect the seven o200k_base IDs and why a leading space matters.
Visual / accuracy / beginner clarity **8/9/9**. [Fixed views](evidence/paris/full/13/sheet.jpg) · [Counters](evidence/paris/full/13/metrics.json) · 21 desktop and phone captures. WebGL peaks 0 calls and 0 triangles. The diagram uses Canvas 2D.

### 12 · Software

Trace the plus sign through code, addresses, instructions, and a trip through the operating system.
Visual / accuracy / beginner clarity **7.5/9/8**. [Fixed views](evidence/paris/full/12/sheet.jpg) · [Counters](evidence/paris/full/12/metrics.json) · 36 desktop and phone captures. WebGL peaks 0 calls and 0 triangles. The diagram uses Canvas 2D.

### 11 · Making the chip

Verified both Tiny Tapeout digests. The overview uses the actual layout, with a local 8 × 6 µm extrusion. Heights and the factory process are schematic.
Visual / accuracy / beginner clarity **7.5/8/8**. [Fixed views](evidence/paris/full/11/sheet.jpg) · [Counters](evidence/paris/full/11/metrics.json) · 64 desktop and phone captures. WebGL peaks 74 calls and 73,896 triangles.

### 10 · The CPU

Follow the four instruction bytes into the adder and back to the register. Timing is illustrative.
Visual / accuracy / beginner clarity **7/9/9**. [Fixed views](evidence/paris/full/10/sheet.jpg) · [Counters](evidence/paris/full/10/metrics.json) · 34 desktop and phone captures. WebGL peaks 0 calls and 0 triangles. The diagram uses Canvas 2D.

### 09 · Memory

Follow one bit through feedback, a clock edge, a register, rows of cells and a cache.
Visual / accuracy / beginner clarity **7.5/9/8**. [Fixed views](evidence/paris/full/09/sheet.jpg) · [Counters](evidence/paris/full/09/metrics.json) · 33 desktop and phone captures. WebGL peaks 0 calls and 0 triangles. The diagram uses Canvas 2D.

### 08 · Adders

Edit operands and step through the ripple carry. Separated the place labels from the subtitle.
Visual / accuracy / beginner clarity **6.5/10/9**. [Fixed views](evidence/paris/full/08/sheet.jpg) · [Counters](evidence/paris/full/08/metrics.json) · 28 desktop and phone captures. WebGL peaks 0 calls and 0 triangles. The diagram uses Canvas 2D.

### 07 · Logic gates

Try switch paths, voltage, live truth tables and a NAND construction.
Visual / accuracy / beginner clarity **7.5/9/8**. [Fixed views](evidence/paris/full/07/sheet.jpg) · [Counters](evidence/paris/full/07/metrics.json) · 27 desktop and phone captures. WebGL peaks 0 calls and 0 triangles. The diagram uses Canvas 2D.

### 06 · The transistor

Interactive gate and drain bias, two switch types and a FinFET. Pulled the comparison camera back to keep both devices in frame.
Visual / accuracy / beginner clarity **7/9/8**. [Fixed views](evidence/paris/full/06/sheet.jpg) · [Counters](evidence/paris/full/06/metrics.json) · 27 desktop and phone captures. WebGL peaks 148 calls and 29,476 triangles.

### 05 · Semiconductors

Shared bonds, a movable hole, donor atoms and the balanced junction. Clarified that carriers can still cross.
Visual / accuracy / beginner clarity **7.5/9/8**. [Fixed views](evidence/paris/full/05/sheet.jpg) · [Counters](evidence/paris/full/05/metrics.json) · 24 desktop and phone captures. WebGL peaks 51 calls and 11,970 triangles.

### 04 · Sand to wafer

From selected quartz through gas purification, crystal growth, slicing and polishing. Clarified what boils and how it separates.
Visual / accuracy / beginner clarity **8/8/9**. [Fixed views](evidence/paris/full/04/sheet.jpg) · [Counters](evidence/paris/full/04/metrics.json) · 30 desktop and phone captures. WebGL peaks 77 calls and 281,066 triangles.

The shared timeline includes 211 scenes and 449 camera locks from DESIGN.md. The publication cursor advances in section order. The same stage hosts 3D models and a transparent drawing surface. No second scroll controller is involved.

## Archive · R6 and earlier

The previous benchmark stop below has been superseded by the queue above.


The pre-optimization M5 receipt records a full native-size Safari run at 2940 × 1666 (device pixel ratio 2), with Low Power Mode off. Safari reported Version 27.2 and macOS 10.15.7 in its user agent. The report is [M5 Safari](evidence/paris/r5b/m5-safari.json); its file timestamp is 2026-12-24 19:45:55 -0500. All 17,220 chapter frames completed with the tab visible, no resolution drops and the target buffer maintained. Every chapter averaged about 30 fps and had p95 33–34 ms, and all three chapters missed the 60 fps gate. The near-30 cadence may come from requestAnimationFrame itself; it does not establish a clock or power cause. The benchmark source now measures 60 non-drawing `requestAnimationFrame` callbacks and CPU submission time (`rafBaseline` and `submitMs`, commit `a61c974`).

| Chapter | Frames | Load / compile (ms) | FPS avg | p50 / p95 / p99 / worst (ms) | >16.7 / >33.3 ms | Drops / hidden | Peak calls / triangles / texture bytes |
| --- | ---: | ---: | ---: | ---: | ---: | --- | ---: |
| Hook | 3,480 | 136 / 663 | 30.012 | 33 / 34 / 42 / 48 | 3,479 / 1,299 | 0 / no | 87 / 478,336 / 27,096,032 |
| Electricity | 7,080 | 78 / 49 | 30.002 | 33 / 34 / 34 / 39 | 7,080 / 2,425 | 0 / no | 223 / 94,784 / 23,162,233 |
| Bits | 6,660 | 195 / 95 | 30.000 | 33 / 34 / 34 / 59 | 6,656 / 2,300 | 0 / no | 88 / 199,536 / 28,568,886 |

Five sampled Bits outliers were at 4.001 s (41 ms, 1 ms submit), 35.705 s (55 ms, 38 ms submit), 60.559 s (52 ms, 35 ms submit), and 73.611 s (55 ms, 38 ms submit); the 85.463 s frame was slowest at 59 ms (39 ms submit). Some Bits poses had expensive synchronous submission. The near-30 fps cadence may reflect browser pacing, and the limiting clock remains uncertain. GPU timers were unavailable in all chapters. The baseline check below should come first; there is no need to repeat another full 30 fps run before it.

First run one short [Chapter 3 diagnostic](https://sand-to-silicon.vercel.app/?bench=1&chapter=3&samples=60&preset=native&scale=1) in each browser, including Safari and Chrome, with a consistent power source and Low Power Mode off. Use Chrome with hardware acceleration on, 100% zoom and a 60 Hz display. Keep the benchmark visible with DevTools closed. Compare the 60-callback `rafBaseline` with the chapter sample timing. If callback cadence is steady at 60 fps, run the [full native benchmark](https://sand-to-silicon.vercel.app/?bench=1&preset=native&scale=1) in that browser. Record each browser version and power source/setting with the result.

R6 also removes the waiting-dot full-texture invalidations (8 → 0 verified) and reduces indexing from 60 to 12 vertices per 20-facet grain across 12,500 grains. The 18 native-size fade samples show one GPU copy on entry to a fade and reuse of one 19,592,160-byte texture, with zero raster copies, pixel reads or `finish()` calls. A settled 19-draw sample at 211.69 s rose to 38 while caching the destination at 211.705 s and returned to 20 on the cached fade at 212.35 s. Directional fade comparisons were identical at settled endpoints; moving frames differed by mean absolute RGB 0.316 (max 2) at 213 and 0.474 (max 3) at 263, with all but about 5.5 pixels per million within two RGB levels. [Fade direction comparison](evidence/paris/r6/fades/desktop-direction-comparison.json) · [Native-size counters](evidence/paris/r6/fades/native-size-after.json)

The production build passed. The initial serial suite passed 16 of 18 checks. After restoring benchmark disposal, the final build passed all six targeted reruns, including the initial Journey timeout and Paris benchmark failure. The single-chapter benchmark and a four-sample all-chapter benchmark both completed. Production verified READY at `02421f9` (GPU fades) following `14cffcd` (Hook). The deployed index matched the local production build.

### R6 · Cloud benchmark and capture comparison

Both cloud fixtures used software-rendered Headless Chrome 156 at 735 × 417, seed 130571, native preset and eight samples per chapter. The runs had unequal load and the sparse samples make p95 equal to the worst frame. All sampled frames exceeded 33.3 ms. Both fixtures kept their resolution and had no available GPU timing. These figures cannot establish native M5 performance or isolate a speedup. [R5.1 cloud JSON](evidence/paris/r5b/cloud.json) · [R6 cloud JSON](evidence/paris/r6/cloud.json)

| Section | p50 (ms) R5.1 → R6 | p95 (ms) R5.1 → R6 | Calls | Triangles | Estimated texture bytes |
| --- | ---: | ---: | ---: | ---: | ---: |
| Hook | 1243.5 → 1105.6 | 2252.5 → 1230.9 | 87 → 88 | 474,096 → 474,096 | 8,729,852 → 8,729,852 |
| Electricity | 265.6 → 228.5 | 533.4 → 576.3 | 137 → 137 | 77,652 → 77,653 | 4,796,053 → 4,796,053 |
| Bits | 267.9 → 371.9 | 672.8 → 1176.3 | 44 → 44 | 99,768 → 99,768 | 8,976,726 → 8,976,726 |

Of 48 paired 1200 × 750 views, 42 were pixel-identical. Mean absolute RGB difference across all views was 0.000423 on a 0–255 scale. The largest view mean was 0.006868 at 142 s, concentrated at the resistance slider thumb. The five other differing views changed near the phone cursor or animated reply dots. Near-black pixel coverage matched across all 48 pairs. [Fixed views](evidence/paris/r6/locks/) · [48-view comparison](evidence/paris/r6/locks-comparison.json) · [Evidence index](evidence/paris/r6/README.md)

[R6 landing](https://sand-to-silicon.vercel.app/review/landing.jpg) · [Quartz](https://sand-to-silicon.vercel.app/review/quartz.jpg) · [Electricity](https://sand-to-silicon.vercel.app/review/electric.jpg) · [Bits](https://sand-to-silicon.vercel.app/review/bits.jpg) · [Mobile](https://sand-to-silicon.vercel.app/review/mobile.jpg) · [Clip](https://sand-to-silicon.vercel.app/review/slice.mp4)

### R6 · Independent capture reviews

Ratings varied across reviewers despite unchanged captions and nearly identical fixed poses. The stills and edited 10 fps montage provide limited evidence about live interaction and motion.

| Review | Scores out of 10 | Gate |
| --- | --- | --- |
| Visual and motion | Overall 7, lighting 7, materials 6, composition 7, motion 6, labels 7, atmosphere 7 | Open. Overall target 8 |
| Accuracy | Hook 8, Electricity 9, Bits 9 | No confirmed factual errors. No overall score reported |
| Beginner clarity | Hook 8, Electricity 8, Bits 8 | Open in every chapter. Target 9 each |

- The visual review flagged simple materials, crowded switch annotations, a dense eight-bit grid and brief ghosted montage frames. [Visual review](evidence/paris/r6/review-visual.json)
- The accuracy review flagged a possible phone-versus-server implication in the opening and identified simplifications in the quartz, circuit and bit examples. [Accuracy review](evidence/paris/r6/review-accuracy.json)
- The clarity review flagged the screen-dot-to-chip jump, the pressure analogy and the dense grid and lower-byte mapping. [Clarity review](evidence/paris/r6/review-clarity.json)

### R5.1 · Corrected ruler, captions and review clip

The stage ruler now stays at hand scale throughout 01.05 and labels the hand separately from the enlarged quartz. The Paris browser regression checks `Hand · 2 cm` at both locks. The captions distinguish the phone’s waiting indicator from computing chips, spell out circuit units, identify the bitmap’s displayed byte as the bottom two rows and connect transistor voltage states to calculation. The new review clip fades through dark between selected shots, avoiding the earlier montage’s overlapping headlines. The source commit `3fd3d2ec13adbeb24194c4c8c307b602f7e5154f` was verified READY. The production build and all three targeted tests passed, including the ruler, cross-chapter controls and per-chapter benchmark. The ten-test serial suite passed in R5. [Live preview](https://sand-to-silicon.vercel.app/)

The archive holds 48 fixed views at 1200 × 750, six contact sheets, five public JPEGs and the 864 × 540 clip (356 frames at 10 fps over 35.6 seconds). The six public review assets matched the local production build byte for byte. [Fixed views](evidence/paris/r5b/locks/) · [Lock manifest](evidence/paris/r5b/locks.json) · Contact sheets [1](evidence/paris/r5b/locks-sheet-1.jpg), [2](evidence/paris/r5b/locks-sheet-2.jpg), [3](evidence/paris/r5b/locks-sheet-3.jpg), [4](evidence/paris/r5b/locks-sheet-4.jpg), [5](evidence/paris/r5b/locks-sheet-5.jpg), [6](evidence/paris/r5b/locks-sheet-6.jpg) · [Clip manifest](evidence/paris/r5b/clip.json)

[Landing](https://sand-to-silicon.vercel.app/review/landing.jpg) · [Quartz process](https://sand-to-silicon.vercel.app/review/quartz.jpg) · [Electricity](https://sand-to-silicon.vercel.app/review/electric.jpg) · [Bits](https://sand-to-silicon.vercel.app/review/bits.jpg) · [Mobile](https://sand-to-silicon.vercel.app/review/mobile.jpg) · [Clip](https://sand-to-silicon.vercel.app/review/slice.mp4)

| Simulated review | R5.1 ratings out of 10 | Gate |
| --- | --- | --- |
| Visual and motion | Overall 7.5, lighting 8, materials 7, composition 8, motion 7, labels 7, atmosphere 8 | Open. Overall target 8 |
| Accuracy | Overall 8.7, Hook 8.5, Electricity 8.5, Bits 9 | Passed in the capture review. No factual errors identified |
| Beginner clarity | Hook 8.5, Electricity 8.5, Bits 9 | Bits passed. Hook and Electricity remain below the 9-per-chapter target |

- **Visual.** Materials, repeated environments, small or overlapping labels and the water loop briefly crossing the bulb remain open. Montage jumps skip parts of the underlying scene timeline. The 10 fps edit limits claims about live motion. [Visual review](evidence/paris/r5b/review-visual.json)
- **Accuracy.** The earlier hand-scale error was corrected and covered by the browser test. The reviewer confirmed the fixed-resistance circuit examples, binary arithmetic, ASCII and the lower-byte switch mapping. Suggested qualifications include the schematic glass model, voltage as potential difference, and unsigned interpretation of 0–255. [Accuracy review](evidence/paris/r5b/review-accuracy.json)
- **Clarity.** The phone-to-server handoff and jump from magnified screen dots to chip switches can still confuse. The first equation arrives before resistance is explained. The 256-pattern grid remains small and the connection from voltage states to calculation is brief. The simulated beginner review used selected captures. No real learners, live interaction, audio or later mobile behavior were tested in that review. [Clarity review](evidence/paris/r5b/review-clarity.json)

#### R5 → R5.1 cloud benchmark

Both isolated fixtures used Headless Chrome 156, software rendering, native preset, seed 130571, eight samples per chapter and a fixed 735 × 417 buffer. At eight samples p95 equals the worst sample. R5.1 p95 rose in every chapter. Peak calls, triangles and estimated texture bytes stayed the same. All eight sampled frames per chapter exceeded 33.3 ms in both runs. There were zero resolution drops and GPU timer queries were unavailable. Peak estimates include any transition snapshot buffers hit by the sparse samples, and a new overlap can draw the destination once before caching it. These runs do not isolate the cause of timing variance or establish native performance. [R5 isolated fixture](evidence/paris/r5/cloud.json) · [R5.1 fixture](evidence/paris/r5b/cloud.json)

| Section | p95 R5 → R5.1 (ms) | Peak calls | Peak triangles | Estimated texture bytes |
| --- | ---: | ---: | ---: | ---: |
| Hook | 1131.7 → 2252.5 | 87 | 474,096 | 8,729,852 |
| Electricity | 290.0 → 533.4 | 137 | 77,652 | 4,796,053 |
| Bits | 401.1 → 672.8 | 44 | 99,768 | 8,976,726 |

Section 04 remains at the storyboard stage. The visual gate, Hook and Electricity clarity gates, and physical M5 performance gate remain open at the Sections 01–03 checkpoint. [Current BENCH NEEDED](#bench-needed)


### Archived R5 BENCH NEEDED request

The physical checkpoint for the R5.1 source at `3fd3d2ec13adbeb24194c4c8c307b602f7e5154f` is open. On an M5 MacBook Air, use Chrome at 100% zoom with hardware acceleration on, Low Power Mode off, and a 60 Hz display. Keep one benchmark tab in the foreground with DevTools closed. Run the native preset at scale 1, without the `samples` parameter, to measure the full path at 2940 × 1666.

1. Run the [full Paris slice](https://sand-to-silicon.vercel.app/?bench=1&preset=native&scale=1).
2. Run [Hook](https://sand-to-silicon.vercel.app/?bench=1&chapter=1&preset=native&scale=1), [Electricity](https://sand-to-silicon.vercel.app/?bench=1&chapter=2&preset=native&scale=1) and [Bits](https://sand-to-silicon.vercel.app/?bench=1&chapter=3&preset=native&scale=1) individually.
3. Run the [standalone metal-stack control](https://sand-to-silicon.vercel.app/?bench=1&scene=stack&preset=native&scale=1).
4. Use **Copy results** after each run. Keep the five JSON reports with the deployment commit, Chrome version and power setting.

Verify `fullTest` is true, `hidden` is false and the resolution remains 2940 × 1666. The gate requires 60 fps, p95 ≤ 16.7 ms, worst ≤ 33 ms, no frames over 33.3 ms and zero resolution drops. Include geometry counts and GPU timing and disjoint status if available.

### R5 · Interactive review slice

The preview still spans 24 scenes over 4:47. The opening now leads to a selectable quartz → silicon wafer → transistor inset. Electricity pairs the water and electrical loops, identifies fixed resistance in the voltage example, compares fast electrical response with slow electron drift, and displays live current as the switch opens and closes. Bits makes place values, the eight-bit pattern count, ASCII and row-by-row pixel encoding explicit. Selected scene handoffs blend in both scroll directions. The source deployment was verified READY at `c8409a0ef92dc1e11578123af4300a2e448cab0a`. The production build and all ten serial tests passed, including cross-chapter navigation, reverse seeks, switch controls and the four-sample Chapter 2 benchmark. Section 04 awaits review of this slice. [Live preview](https://sand-to-silicon.vercel.app/)

The archive holds 48 fixed views at 1200 × 750 and six contact sheets. The highlight clip is 864 × 540 with 356 frames over 35.6 seconds at 10 fps. It uses selected live states, edited cuts and short montage blends. It cannot establish native playback performance. [Fixed views](evidence/paris/r5/locks/) · [Lock manifest](evidence/paris/r5/locks.json) · Contact sheets [1](evidence/paris/r5/locks-sheet-1.jpg), [2](evidence/paris/r5/locks-sheet-2.jpg), [3](evidence/paris/r5/locks-sheet-3.jpg), [4](evidence/paris/r5/locks-sheet-4.jpg), [5](evidence/paris/r5/locks-sheet-5.jpg), [6](evidence/paris/r5/locks-sheet-6.jpg) · [Clip manifest](evidence/paris/r5/clip.json)

All six R5 media files matched the R5 production build byte for byte. [Landing](evidence/paris/r5/landing.jpg) · [Quartz process](evidence/paris/r5/quartz.jpg) · [Electricity](evidence/paris/r5/electric.jpg) · [Bits](evidence/paris/r5/bits.jpg) · [Mobile](evidence/paris/r5/mobile.jpg) · [Clip](evidence/paris/r5/slice.mp4)

| Simulated review | R5 ratings out of 10 | Gate |
| --- | --- | --- |
| Visual and motion | Overall 7.9, lighting 8.2, materials 7.5, composition 8.3, motion 7.5, labels 7.5, atmosphere 8.2 | Open |
| Accuracy | Overall 8.0, Hook 7.5, Electricity 8.5, Bits 8.5 | Open |
| Beginner clarity | Hook 8.0, Electricity 8.5, Bits 8.5 | Open |

- **Visual.** The blind review used references, selected full-size captures, contact sheets, the mobile landing and the 10 fps montage. It flagged repeated simple materials and backdrops, labels over the pump, battery and final phone outline, small secondary text and ghosted headings in the edited montage around seconds 2 and 5. Continue to verify the live handoffs independently of montage cuts. [Visual review](evidence/paris/r5/review-visual.json)
- **Accuracy.** The still-only review found a factual scale error in 01.05. The stage ruler changes from centimetres to millimetres while the full-size hand remains in view. The main ruler needs to track the hand and the enlarged quartz needs its own visual qualifier. The review also found the target value and the actual switch value easy to confuse in 03.04. The accuracy gate requires at least 8 in each section and overall, with no factual errors. [Accuracy review](evidence/paris/r5/review-accuracy.json)
- **Clarity.** The simulated beginner could explain the process, circuit and binary examples. Open issues include the bridge from waiting dots to sand, naming volts, ohms and amps before using the formula, explaining how energy reaches the bulb, and identifying which eight bits the switch bank shows beside the 16-pixel grid. The connection from transistors to the opening question remains incomplete in this slice. The clarity gate requires 9 per section. The review was capture-only, with no student study, live interaction, keyboard or later mobile evidence. [Clarity review](evidence/paris/r5/review-clarity.json)

#### R4 → R5 cloud benchmark

The fixtures used Headless Chrome 156 with software rendering, native preset, seed 130571, eight samples per chapter and scale 0.25 (735 × 417). The first R5 run overlapped capture work. The second ran in isolation and still reported slower p95 in all three chapters than the archived R4 fixture. At eight samples p95 equals the worst sample. GPU timer queries were unavailable, all eight samples per chapter exceeded 33.3 ms, and the resolution stayed fixed. These figures measure a scaled cloud diagnostic. [R4 fixture](evidence/paris/r4/cloud.json) · [R5 isolated fixture](evidence/paris/r5/cloud.json) · [R5 concurrent fixture](evidence/paris/r5/cloud-concurrent.json)

| Section | p95 R4 → R5 isolated / concurrent (ms) | Peak calls R4 → R5 | Peak triangles R4 → R5 | Estimated texture bytes R4 → R5 |
| --- | ---: | ---: | ---: | ---: |
| Hook | 516.8 → 1131.7 / 5142.7 | 35 → 87 | 474,096 → 474,096 | 7,503,872 → 8,729,852 |
| Electricity | 167.3 → 290.0 / 351.1 | 140 → 137 | 73,038 → 77,652 | 4,603,931 → 4,796,053 |
| Bits | 245.8 → 401.1 / 401.9 | 44 → 44 | 99,768 → 99,768 | 8,976,726 → 8,976,726 |

R5 counts the extra WebGL draw when a transition destination is first rendered into the cached overlap canvas. Later blend frames reuse that canvas. The reported texture estimate includes the peak snapshot buffer encountered during the run. Sparse samples can miss transitions. The fixture does not isolate how much of the slowdown comes from the snapshot.

### R4 · Corrected review slice

R4 evidence: [lock frames](evidence/paris/r4/locks/), [six lock sheets](evidence/paris/r4/locks-sheet-1.jpg) through [sheet 6](evidence/paris/r4/locks-sheet-6.jpg), [landing](evidence/paris/r4/landing.jpg), [electricity](evidence/paris/r4/electric.jpg), [bits](evidence/paris/r4/bits.jpg), [mobile](evidence/paris/r4/mobile.jpg), [29.5-second 10 fps clip](evidence/paris/r4/slice.mp4), and [cloud fixture](evidence/paris/r4/cloud.json). The corrected 03.08 still pair and rebuilt clip show the pixel grid and matching row-major bits. The deployed cloud fixture used eight samples per chapter at 735 × 417: calls/triangles were 35/474,096, 140/73,038 and 44/99,768; p95 was 516.8/167.3/245.8 ms. All eight sampled frames per chapter exceeded 33.3 ms. Compared with R3 (p95 2207.6/584.7/1112.4 ms at the same size), R4 sampled p95 decreased in all three chapters, but remains far above the 16.7 ms gate; this sampled result is not a physical M5 test.

The [visual/motion review](evidence/paris/r4/review-visual.json) scored lighting 7.5, materials 7, composition 8, labels 7.5, atmosphere 8, motion 6.5, overall 7.5. It praises the coherent layout and focal contrast, while noting simplified atom/quartz materials, repeated layouts, small annotations, and abrupt scene swaps. Motion was judged from accelerated cuts before the bitmap frame replacements; the clip is 10 fps and cannot establish natural playback smoothness. The corrected 03.08 motion transition still needs verification.

The [clarity review](evidence/paris/r4/review-clarity.json) scored 7.75, below the earlier R3 short clarity score of 9. It confirms improved pixel-to-bit row mapping and strong binary examples, but says the sand-to-chip transformation and water analogy boundaries remain unclear. Follow-up: explain the quartz refinement/patterned transistor steps; clarify pressure/voltage and flow/current as a limited comparison; tighten the switch-state wording; and summarize resistance/current beside the demo.

The [accuracy review](evidence/paris/r4/review-accuracy.json) scored 8. It confirms the corrected 03.08 pixel mapping and accurate binary arithmetic. Its main qualification is 02.05/02.06/02.08: specify fixed resistance when stating higher voltage produces more current, distinguish current (charge per second) from voltage, and state the limits of the water analogy. Other limitations include the simplified mobile-electron model, conventional-current direction, and the illustrative rather than literal phone/64-switch scale. These are simulated review scores, not student-study results.

Production deployments were verified READY at `74b92690ffd2aa9693fa8855f038e558d885d717` and `487c325`; Chromium chapter 1/2/3 checks confirmed chapter selection and pixel geometry. R4 completed ten tests across the serial run and retry, including the Paris camera fix, new labels, and review stop for sections 1–3. Section 4 was not built.

## Paris implementation checkpoint · Sections 01–03

The preview covers 24 interactive scenes and 48 fixed review views across 4:47. It follows the staged phone question through sand, electricity and bits. Sections 04 onward remain at the storyboard stage. Stop at this slice for review and the physical M5 result before building Section 04. The R2 visual and clarity scores below remain open against the [review criteria](DESIGN.md#evidence-for-every-render-round).

### R3 · Published review slice

The R3 capture is archived in [evidence/paris/r3](evidence/paris/r3/): the landing, electricity, bits and mobile captures, six lock sheets, benchmark fixture, metadata, and [29.5-second review clip](evidence/paris/r3/slice.mp4). The archived clip matches `dist/review/slice.mp4` byte for byte (SHA-256 `4211e21db6f328a0d15798e7ccbc8d44fee7c29e2ec169c9a84423051b0ba387`). Deployment `74b92690ffd2aa9693fa8855f038e558d885d717` was verified READY, with the public homepage available.

The simulated rendered-content reviews are archived as [accuracy](evidence/paris/r3/review-accuracy.json) and [clarity](evidence/paris/r3/review-clarity.json). Accuracy scored 9 overall and passed (sections 1–3: 9, 8, 9); the section 2 note says the water-flow analogy could suggest literal water-like electron motion, with no material numerical or causal error. Clarity scored 8, 9 and 7 for sections 1–3. Further polish is recommended for section 1's quartz-to-silicon transformation bridge and section 3's worked switch-to-binary example and explanation of the chip grid/boundary. The existing captions already address the first two teaching gaps; the chip-grid transition still merits a clearer line. These are simulated review scores, not student-study results.

The archived cloud fixture used Headless Chrome 156, native preset, seed 130571, scale 0.25, eight samples per section at 735 × 417. Peak calls / triangles / estimated texture bytes were: Hook 35 / 474,096 / 7,503,872; Electricity 140 / 73,038 / 4,603,931; Bits 44 / 99,768 / 8,126,464. All sampled frames exceeded 16.7 ms and 33.3 ms; GPU timer queries were unavailable. Geometry stayed within the recorded 400-call and 1.5-million-triangle budgets, but this scaled diagnostic does not pass the physical M5 performance gate.

The independent visual/motion review is archived as [visual and motion](evidence/paris/r3/review-visual-motion.json). Scores: lighting 7, materials 6.5, composition 7.5, labels 6.5, atmosphere 7.5, motion 6, overall visual 7. The judge praised the landing composition, granular sand and clear switch states, while recommending larger, more grounded chapter objects, differentiated materials, clearer labels and more legible scale transitions. Motion remains provisional because the clip is 29.5 seconds at 10 fps and was sampled at 1 fps. The judge noted that `electric.jpg` and `bits.jpg` show the landing at 0:02 and 0:03 rather than the named chapter scenes. Those two direct captures are not valid examples of the electricity or bits chapters and will be recaptured in R4; chapter assessment relies on the lock sheets.

The broader first-time viewer review is archived as [full clarity](evidence/paris/r3/review-full-clarity.json), with an overall score of 7.5. It confirms the broad path from question to circuit to bits and successful worked number examples, while flagging the dense pixel-to-byte mapping and the brief transition from ASCII to pixel encoding. Sections 1 and 3 merit further polish: keep the quartz-to-silicon bridge explicit, and show the pixel rows mapping to bits one row at a time, with a plain explanation that a code chart assigns meanings to patterns. The chapter 2 review also recommends distinguishing fast circuit response from slow electron drift more strongly.


### R1 → R2 · Rendered reviews

Separate simulated judges assessed visual quality, factual accuracy and clarity. The visual reviews compared contact sheets and sampled motion with Branch reference frames. The accuracy reviews used rendered screenshots. The clarity reviews used rendered scenes and a simulated 16-year-old with no background. These scores are review estimates. Student comprehension has yet to be measured.

| Rating | R1 | R2 |
| --- | ---: | ---: |
| Visual overall | 7 | 7.6 |
| Lighting | 8 | 8 |
| Materials | 7 | 8 |
| Composition | 7 | 8 |
| Motion | 7 | 7 |
| Labels | 7 | 6 |
| Atmosphere | 8 | 8 |
| Accuracy overall | 8 | 9 |
| Accuracy by section 01 / 02 / 03 | 8 / 8 / 8 | 9 / 8 / 10 |
| Clarity by section 01 / 02 / 03 | 8 / 7 / 8 | 8 / 9 / 8 |

The visual reports give category scores for the slice as a whole. The clarity reports score each section individually. Accuracy passed both rounds. Visual remained below 8 in both, with labels falling by one point in R2. Section 02 reached the 9-point clarity target in R2. Sections 01 and 03 remain at 8. [R1 visual](evidence/paris/r1/review-r1-visual.json) · [R1 accuracy](evidence/paris/r1/review-r1-accuracy.json) · [R1 clarity](evidence/paris/r1/review-r1-clarity.json) · [R2 visual](evidence/paris/r2/review-r2-visual.json) · [R2 accuracy](evidence/paris/r2/review-r2-accuracy.json) · [R2 clarity](evidence/paris/r2/review-r2-clarity.json)

- **R1 findings.** The typed question lacked contrast. Atom and glass strips crowded the heading or controls, the open circuit needed a clearer gap and dark bulb, and the repeated switch plates needed more depth. The learner needed bridges from the waiting dots to silicon, from charge to current and from counting switches to place values and ASCII.
- **R2 findings.** The circuit-to-atom transition still crosses the copy. Electricity labels and the eight-switch pattern grid need more space and contrast. Mark the atom beads as simplified and explain that mobile electrons drift through a conductor. The learner still needs the sand-to-silicon bridge, current as charge per second, worked place values and a definition of ASCII. The judge flagged the persistent Sand marker. It identifies the physical ladder rung shared by these introductory scenes.

| Round | Screenshots | 48 locked views | Motion |
| --- | --- | --- | --- |
| R1 | [Landing](evidence/paris/r1/landing.jpg) · [Mobile](evidence/paris/r1/mobile.jpg) | [1](evidence/paris/r1/locks-sheet-1.jpg) · [2](evidence/paris/r1/locks-sheet-2.jpg) · [3](evidence/paris/r1/locks-sheet-3.jpg) · [4](evidence/paris/r1/locks-sheet-4.jpg) · [5](evidence/paris/r1/locks-sheet-5.jpg) · [6](evidence/paris/r1/locks-sheet-6.jpg) · [Lock index](evidence/paris/r1/locks.json) | [Clip](evidence/paris/r1/slice.mp4) · [Frame index](evidence/paris/r1/clip.json) |
| R2 | [Landing](evidence/paris/r2/landing.jpg) · [Electricity](evidence/paris/r2/electric.jpg) · [Bits](evidence/paris/r2/bits.jpg) · [Mobile](evidence/paris/r2/mobile.jpg) | [1](evidence/paris/r2/locks-sheet-1.jpg) · [2](evidence/paris/r2/locks-sheet-2.jpg) · [3](evidence/paris/r2/locks-sheet-3.jpg) · [4](evidence/paris/r2/locks-sheet-4.jpg) · [5](evidence/paris/r2/locks-sheet-5.jpg) · [6](evidence/paris/r2/locks-sheet-6.jpg) · [Lock index](evidence/paris/r2/locks.json) | [Clip](evidence/paris/r2/slice.mp4) · [Frame index](evidence/paris/r2/clip.json) |

Both clips are 29.5-second low-resolution review captures at 864 × 540. R1 sampled 236 frames at 8 fps and R2 sampled 295 at 10 fps. The fixed-time samples show poses and selected live controls. A full-resolution video export and native playback timing are separate deliverables.

### R2 · Build, tests and cloud fixture

The production build succeeded and each of the five Paris review assets was verified byte for byte in `dist/review`. All ten tests passed across the serial run and a standalone retry. The sole initial failure was a port 4195 collision. The retry passed the legacy journey test. The new preview test exercises magnify, reverse scroll, circuit cut and reclose, and a per-chapter benchmark. The archived quartz test confirms the hover tooltip and the correct route stylesheet.

The fixture ran all three sections in Headless Chrome 156 with software rendering and no page errors. Native preset, seed 130571, scale 0.25, eight samples per section, 735 × 417 throughout. GPU timer queries were unavailable. The run overlapped other QA work, so the frame intervals are diagnostic only. [Fixture JSON](evidence/paris/r2/cloud.json)

| Section | Peak calls | Peak triangles | Estimated texture bytes | Load / shader compile (ms) | p50 / p95 / p99 / worst (ms) | Average fps | Resolution drops |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 01 Hook | 35 | 474,096 | 7,503,872 | 480.4 / 626.1 | 1,749.6 / 4,301.8 / 4,301.8 / 4,301.8 | 0.427 | 0 |
| 02 Electricity | 140 | 73,038 | 4,603,931 | 243.0 / 527.9 | 262.8 / 365.9 / 365.9 / 365.9 | 3.529 | 0 |
| 03 Bits | 44 | 99,768 | 8,126,464 | 118.5 / 404.5 | 544.1 / 1,123.2 / 1,123.2 / 1,123.2 | 1.763 | 0 |

All eight samples in each section exceeded 16.7 ms and 33.3 ms. The measured geometry stayed within the 400-call and 1.5-million-triangle budgets. The texture estimates are recorded pending an agreed cap. The scaled fixture does not clear the physical M5 gate.

## Earlier Paris benchmark instructions

The production preview exercised the new full-slice route and individual Chapter 2 route through the JSON result screen. The Paris benchmark is awaiting a physical M5 result. Use Chrome on the M5 MacBook Air at 100% zoom, with Low Power Mode off, a 60 Hz display and graphics acceleration on. Keep the tab in the foreground and DevTools closed. Use the native preset and scale 1 for a 2940 × 1666 render buffer. Run one link at a time once the Paris preview is deployed.

1. Run the [complete Paris slice](https://sand-to-silicon.vercel.app/?bench=1). The results should list Hook, Electricity and Bits.
2. Run [01 Hook](https://sand-to-silicon.vercel.app/?bench=1&chapter=1), [02 Electricity](https://sand-to-silicon.vercel.app/?bench=1&chapter=2) and [03 Bits](https://sand-to-silicon.vercel.app/?bench=1&chapter=3) individually.
3. Run the [standalone metal-stack control](https://sand-to-silicon.vercel.app/?bench=1&scene=stack) separately. The Paris chapter numbers now select the new preview sections.
4. Choose **Copy results** after each run. Send all five complete JSON reports with the deployed commit, Chrome version and power setting. Keep any scaled or sampled diagnostics separate.

Check `fullTest`, `hidden` and the reported resolution. The gate requires 60 fps, p95 ≤ 16.7 ms, worst ≤ 33 ms, zero frames over 33.3 ms and zero resolution drops at 2940 × 1666. Include all counts and timings, including GPU timing and disjoint status when available. Keep any stalls in the submitted results. Earlier Safari results remain in the release history below.

## Paris revision · Text review

The approved base is [archived at c9f17df](https://github.com/adityapandey1221/sand-to-silicon/blob/c9f17df/DESIGN.md). The [revised storyboard](DESIGN.md) has 211 scenes, 449 fixed views and a 47:11 reference clock. Section 16 has two separate stops. Three scenes follow a mistake back through six weights. The finale runs 6:06 with a chance to guess before each zoom. The first implementation checkpoint covers 24 scenes and 4:47.

The simulated 16-year-old judge read [only the words](evidence/paris/text/captions.txt) before implementation. Each report includes the learner’s explanation and predictions. The first pass caught gaps in the carry, the use of dot products, how weights change, how the last row becomes a choice, what travels and the answers to the finale’s guesses. The second pass still needed a plainer carry line. The last pass clears 9 for every section. No student study or rendered scores claimed.

| Section | [First](evidence/paris/text/initial.json) | [Second](evidence/paris/text/intermediate.json) | [Final](evidence/paris/text/final.json) |
| --- | ---: | ---: | ---: |
| 01 | 10 | 10 | 10 |
| 02 | 9 | 9 | 9 |
| 03 | 9 | 9 | 9 |
| 04 | 9 | 9 | 9 |
| 05 | 8 | 9 | 9 |
| 06 | 9 | 9 | 9 |
| 07 | 9 | 9 | 9 |
| 08 | 7 | 8 | 9 |
| 09 | 9 | 9 | 9 |
| 10 | 10 | 10 | 10 |
| 11 | 9 | 9 | 9 |
| 12 | 9 | 9 | 9 |
| 13 | 9 | 9 | 9 |
| 14 | 8 | 9 | 10 |
| 15 | 8 | 9 | 9 |
| 16a | 8 | 9 | 9 |
| 16b | 8 | 9 | 9 |
| 17 | 8 | 10 | 10 |
| 18 | 8 | 9 | 10 |
| Enter to answer | 8 | 9 | 10 |

## Paris storyboard review

**Original review · approved with revisions** · [Complete DESIGN.md](DESIGN.md) · [Scene index](DESIGN.md#scene-index) · [Next build and review stops](DESIGN.md#build-and-review-order)

The new 18-section brief replaces the previous story. Keep [PROMPT.md](PROMPT.md) for production standards and [REFS.md](REFS.md) for the visual references. The deployed chapter numbers and measurements below belong to the previous release. No new benchmark is requested for a document change.

| Review item | Before | Proposed |
| --- | --- | --- |
| Story | “A grain of” overview and 11-chapter plan | One question from Enter to Paris, 18 sections |
| Detailed sequence | 96 narration beats | 206 scenes, 429 specified camera views |
| Learning check | Judge score | 18 explanations in the reader’s own words, plus an Enter-to-answer test |
| First implementation review | Earlier study retained | Sections 01–03 only, 24 scenes and 4:51 on the reference clock |

**Document checks** · The 2,793-word scratch read includes the opening questions. Every scene has motion, one spoken line, an interaction, an accuracy note, section sources and two or three timed views. The 44:04 reference clock reserves at least two seconds after speech at 140 words per minute. No line exceeded its allocation. Markdown structure, internal links, camera count and timing were checked.

**Worked examples** · Checked all 256 four-bit operand pairs and reconstructed the ADD bytes. Seven tokenizer fixtures round-tripped in js-tiktoken 1.0.21 with o200k_base. The [hand-set decoder](DESIGN.md#the-paris-replay) ran through both complete replies and stop. Paris and Berlin each won their respective run with 0.549956 probability at position twelve. These are illustrative values. Read the pinned [Tiny Tapeout OASIS and Verilog](DESIGN.md#the-real-chip), checked their digests and confirmed the project bounds and a NAND reference at (88.8, 253.26) µm. The physical instance of the particular Verilog line remains unidentified.

**Evidence status** · Documentation only. No new renders, screenshots, clips, judge scores, application builds or GPU measurements. Preserve the earlier hardware misses. The first rendered round must include blind visual, accuracy and clarity reviews. The next step after approval is the shared scroll engine, ladder, ruler, colors, cameras and benchmark, then the 01–03 slice. Stop there with screenshots, a clip and BENCH NEEDED for the M5.

## Previous release history

**Step 3 · [Question-to-answer overview](https://sand-to-silicon.vercel.app/) · [Chapter 1](https://sand-to-silicon.vercel.app/?chapter=1) · [Previous benchmark instructions](#previous-overview-benchmark-instructions)** · The user approved continuing after the Safari report. Its p95 misses remain recorded. This history follows the [earlier storyboard](https://github.com/adityapandey1221/sand-to-silicon/blob/82328a68045cd99b003e5bd55323fbd6e603e6b7/DESIGN.md). [PROMPT.md](PROMPT.md) is the production brief. [REFS.md](REFS.md) indexes the internal visual references.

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
- Simulated the [four-bit Verilog excerpt](https://github.com/adityapandey1221/sand-to-silicon/blob/82328a68045cd99b003e5bd55323fbd6e603e6b7/DESIGN.md#the-four-bit-alu) with Icarus Verilog 12.0. Checked all 1,024 binary input combinations against independent expected outputs. Zero mismatches.
- Compiled the [unsigned sum example](https://github.com/adityapandey1221/sand-to-silicon/blob/82328a68045cd99b003e5bd55323fbd6e603e6b7/DESIGN.md#from-source-to-a-channel) as add.c with Zig 0.13.0’s Clang driver using `zig cc -target riscv32-freestanding -mcpu=generic_rv32 -O2 -c add.c`. Inspected assembly and LLVM IR with `-S` and `-S -emit-llvm`. Verified the object’s eight text bytes with `readelf -x .text add.o`. Reconstructed ADD from its fields and checked each carry against 3 + 5.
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

## Step 2 · Round 2 · Cutaway and inspection

[Round 1 at f795a3d](evidence/r1/) → [Round 2 stills and clip](evidence/r2/) · [Judge JSON](evidence/r2/judges.json) · [Benchmark before](evidence/r1/bench.json) → [after](evidence/r2/bench.json)

The question for this round was whether an exposed section with anchored labels would let a viewer identify each part. The wafer caliper clears the rim. The die selection leads to angled wiring that slides aside. The switch separates from its neighbors and turns into section, revealing the continuous gate and thin insulator. The stress view preserves 56 films at the left edge of 16 interconnect levels. These are illustrative counts. The conductors are synthetic, with stretched vias and most insulation removed for inspection. Later chapters may be more expensive than this geometry and shading stress case.

The same seed, lock timestamps and viewport sizes were used. Framing and model orientation changed for visibility. This round includes changes to the copper shader, route density, staging and labels together. It cannot isolate a performance gain for any one of those changes. The next performance experiment should hold the artwork fixed.

| Judge | Wafer round 1 → 2 | Stress round 1 → 2 |
| --- | --- | --- |
| Visual overall | **7 → 8** | **6 → 7** |
| Lighting | 7 → 8 | 6 → 7 |
| Materials | 6 → 7 | 6 → 7 |
| Composition | 7 → 9 | 6 → 8 |
| Motion | 7 → 8 | unscored → 7 |
| Labels | 6 → 9 | 5 → 8 |
| Atmosphere | 6 → 8 | 6 → 7 |
| Accuracy | 8 → 9 | 7 → 9 |
| Clarity, sequence | 7 → 9 | unscored → 9 |

| Locked view | First | Revised | Clarity |
| --- | --- | --- | --- |
| Wafer 0 s | [1](evidence/r1/style-wafer.jpg) | [2](evidence/r2/style-wafer.jpg) | 10 → 10 |
| Pattern 4 s | [1](evidence/r1/style-pattern.jpg) | [2](evidence/r2/style-pattern.jpg) | 8 → 10 |
| Routing 8 s | [1](evidence/r1/style-routing.jpg) | [2](evidence/r2/style-routing.jpg) | 6 → 9 |
| FinFET 13 s | [1](evidence/r1/style-fin.jpg) | [2](evidence/r2/style-fin.jpg) | 5 → 9 |
| Section 16 s | [1](evidence/r1/style-section.jpg) | [2](evidence/r2/style-section.jpg) | 4 → 10 |
| Compact 0 s | [1](evidence/r1/stack-compact.jpg) | [2](evidence/r2/stack-compact.jpg) | 7 → 9 |
| Explode 4 s | [1](evidence/r1/stack-explode.jpg) | [2](evidence/r2/stack-explode.jpg) | 7 → 8 |
| Layers 8 s | [1](evidence/r1/stack-layers.jpg) | [2](evidence/r2/stack-layers.jpg) | 5 → 10 |

Three independent reviews used these stills and the [wafer sequence](evidence/r2/motion.jpg) and [stack sequence](evidence/r2/stack-motion.jpg). The visual review compared them to the supplied Branch frames. Motion scores cover staging and pacing. The [silent review clip](evidence/r2/style.webm) contains 256 sampled frames at 1280 × 720 and 16 fps. The renderer holds the final section for inspection.

**Decision.** Keep this version for M5 testing. No judge score fell. The style study meets the requested overall visual threshold. Materials still score 7. The copper is pale, the wiring reveal around 9.5 s is fast and the final labels arrive late. The separate stress fixture remains visually dense. Individual vias are hard to follow, the insulator strip is explained late and the floor has a visible boundary. No chapter production has begun. The chapter 9 clarity target remains unmeasured until there is a rendered trace.

### Cloud diagnostics

Production build, Headless Chrome 156, SwiftShader, native preset at scale 0.2, 588 × 333 fixed, 24 frames per path. Each column shows round 1 → round 2. Timings are milliseconds unless otherwise indicated.

| Metric | Wafer | Stack |
| --- | ---: | ---: |
| Average fps | 3.670 → 8.582 | 0.281 → 0.748 |
| p50 | 251.5 → 83.9 | 3583.2 → 1354.3 |
| p95 | 491.3 → 277.5 | 3893.0 → 1515.7 |
| p99 and worst | 918.4 → 300.2 | 3905.5 → 1557.2 |
| Frames over 16.7 | 24 → 24 | 24 → 24 |
| Frames over 33.3 | 24 → 22 | 24 → 24 |
| Resolution drops | 0 → 0 | 0 → 0 |
| Peak calls | 35 → 33 | 89 → 89 |
| Peak triangles | 91,372 → 79,212 | 879,134 → 879,734 |
| Load including initial compilation | 143.5 → 138.7 | 94.9 → 92.7 |
| Initial compile | 72.9 → 52.9 | 14.4 → 14.3 |

The stress path pays 600 extra triangles for the changed routing distribution and stays under budget. The environment texture estimate was corrected from 655,360 to 950,272 bytes per scene, including the packed roughness levels of the shared environment. The texture itself is unchanged. This excludes framebuffers and transient allocations. The brief specifies no numerical texture cap. Both scenes load on demand. GPU timer queries were unavailable. Both Cloud runs miss the frame-time thresholds and use a reduced buffer. Neither establishes laptop performance.

The build, both unit checks and the Playwright interaction test passed. Verified all eight stills, VP9 playback through the final frame and clipboard JSON in Chrome with no console errors.

## Step 2 · Native Safari report

[Submitted JSON](evidence/r2/bench-safari.json) · Safari 27.2 ran the full foreground paths with seed 130571, native scale and a fixed 2940 × 1666 buffer. The report does not identify the hardware model, power mode or commit. Both paths miss only the p95 requirement among the measured limits. No scene or benchmark changes were made.

| Metric | Wafer → FinFET | Stack |
| --- | ---: | ---: |
| Frames | 960 | 480 |
| Average fps | 60.004 | 60.000 |
| p50 / p95 / p99 (ms) | 17 / **17** / 18 | 17 / **18** / 18 |
| Worst (ms) | 28 | 21 |
| Intervals over 16.7 ms | 615 | 307 |
| Intervals over 33.3 ms | 0 | 0 |
| Resolution drops | 0 | 0 |
| Peak draw calls | 33 | 89 |
| Peak triangles | 79,212 | 879,734 |

The runner measures elapsed time between animation callbacks. At 60 Hz an ideal interval is about 16.67 ms. Even perfectly regular callbacks can yield 16 and 17 ms intervals with a whole-millisecond clock. The reported percentiles are consistent with coarse timing, but the JSON cannot isolate its contribution or locate individual spikes. GPU timers were unavailable. Keep the 16.7 ms limit and compare on the same machine before changing rendering quality. The 470 ms initial shader compilation for the wafer occurs before frame sampling.

## Step 3 · Chapter 1 · Quartz to a mirror

Style checkpoint accepted after the Safari trial. The 60 fps averages stand alongside the missed p95 thresholds. No Chrome comparison has been received. The approved 16 s study and the 8 s stack fixture remain separately accessible. Their chapter selectors 2 and 4 still refer to study fixtures.

### Round 1 · Complete process path

Built all seven beats of the [83-second chapter](https://github.com/adityapandey1221/sand-to-silicon/blob/82328a68045cd99b003e5bd55323fbd6e603e6b7/DESIGN.md#01-quartz-to-a-mirror) as a lazy-loaded scene. The 14 storyboard views and two endpoints share a reversible clock. Seed 130571 fixes the mound of 7,600 instanced grains, the furnace charge and each inspection stop. The Sources panel follows the current beat. Visible time markers, cutaways and the changing tools indicate time compression. The chemical route, cut gaps and wafer spacing are schematic. This interactive chapter uses written captions. Film narration remains in [the scratch script](NARRATION.md).

[Fixed screenshots](evidence/ch01/r1/) · [Sampled motion](evidence/ch01/r1/motion.jpg) · [Cloud measurements](evidence/ch01/r1/bench.json) · [Judge scores](evidence/ch01/r1/judges.json)

First chapter baseline. The 24-sample SwiftShader path at 588 × 333 peaked at 115 calls and 296,356 triangles. The shared environment estimate is 950,272 bytes. Load 358.5 ms including initial compilation 74.5 ms, average 3.759 fps, p50 188.3 ms, p95 770.3 ms, p99 and worst 890.9 ms. All intervals exceeded 33.3 ms. No resolution drops. GPU timing was unavailable. Build and four tests passed. This is the first workload for chapter 1. The Step 2 studies have different cameras and content and cannot serve as a performance baseline.

Independent still and sequence reviews scored visual **7** (lighting 7, materials 6, composition 8, motion 7, labels 8, atmosphere 7), accuracy **9**, clarity **8.4** (10 / 9 / 7 / 8 / 9 / 9 / 7). The crystal-structure caption came before any lattice. The purity sequence lost the route of the liquid and the etching step was easy to miss. The grain looked metallic and the wafer edges looked thick. Retain as comparison evidence. Below the visual target, so continue the chapter review.

### Round 2 · Following the material through the machines

[Baseline 67debe3](evidence/ch01/r1/) → [Revised screenshots and inspection links](evidence/ch01/r2/) · [Sampled motion](evidence/ch01/r2/motion.jpg) · [Judge JSON](evidence/ch01/r2/judges.json) · [Cloud run](evidence/ch01/r2/bench.json) · [Repeat](evidence/ch01/r2/bench-repeat.json)

Follow the grain, the purified stream and the piece of cooled rod through changes of equipment. The cutaway now identifies escaping CO and the outlet for less volatile impurities. The next beat explains vaporizing the liquid and adding hydrogen. The quartz refracts light through irregular facets, the melt has a glow gradient, and three thin slices rise off the stack. A labeled etch bath separates lapping from rinsing. The closing label describes the blank wafer. The lattice belongs to chapter 2.

| Independent review | Round 1 → 2 |
| --- | --- |
| Visual overall | 7 → **8** |
| Lighting, materials, composition | 7 / 6 / 8 → 8 / 7 / 8 |
| Motion, labels, atmosphere | 7 / 8 / 7 → 8 / 9 / 7 |
| Accuracy | 9 → **9.5** |
| Clarity | 8.4 → **9.3** |
| Clarity by beat | 10 / 9 / 7 / 8 / 9 / 9 / 7 → 10 / 10 / 8 / 10 / 9 / 9 / 9 |

The judges saw the locked stills and sampled sequence. The visual judge also saw the supplied references. No scores fell. Materials and atmosphere remain at 7. The ingot and rods have similar reflections, the sliced wafers are bright and the last three finishing steps move quickly. Slurry and some separation stages are omitted. Sources explain the chemical conversion, grain boundaries and the schematic dimensions. Keep this revision for the M5 checkpoint.

| 24 samples at 588 × 333, SwiftShader | Round 1 | Round 2 | Repeat after rewind fix |
| --- | ---: | ---: | ---: |
| Average fps | 3.759 | 4.238 | 4.180 |
| p50 / p95 in ms | 188.3 / 770.3 | 174.9 / 757.2 | 164.2 / 579.8 |
| p99 and worst in ms | 890.9 | 759.2 | 831.1 |
| Over 16.7 / 33.3 ms | 24 / 24 | 24 / 23 | 24 / 23 |
| Resolution drops | 0 | 0 | 0 |
| Calls / triangles | 115 / 296,356 | 115 / 296,456 | 115 / 296,456 |
| Load / initial compile in ms | 358.5 / 74.5 | 313 / 87.6 | 316.4 / 66.8 |

The added geometry costs 100 triangles at the sampled peak. The shared environment remains 950,272 estimated bytes. Compilation time varied between runs. This visual revision bundles related corrections and cannot isolate their timing effects. Every software run misses the hardware time limits. GPU timers were unavailable.

**Verification.** The production build and five tests passed. The [pose test](tests/quartz.test.js) checks all 4,980 poses before frustum culling. The conservative upper bounds are **131 draw calls** and **308,958 triangles**. It also compares visible transforms when scrubbing forward and back through 23 timestamps. Rewinding to the saw initially left the selected wafer enlarged. Resetting all three scale axes fixed it. The repeat capture matched the reviewed chapter imagery at all 16 locks. Minor pixel changes were confined to the playback controls. No changes to the p95 gate.

## Chapter 1 benchmark instructions at release

On the M5 MacBook Air, turn Low Power Mode off, use Chrome at 100% zoom with graphics acceleration and a 60 Hz display, and close DevTools.

1. Open [chapter 1 at native resolution](https://sand-to-silicon.vercel.app/?bench=1&chapter=1) and leave the tab visible for 4,980 frames, about 83 seconds at 60 fps.
2. Click **Copy results** and paste the complete JSON with your browser and power setting. Check that `fullTest` is true and resolution stays 2940 × 1666.
3. [All paths](https://sand-to-silicon.vercel.app/?bench=1) also includes the two earlier studies for comparison. The [wafer](https://sand-to-silicon.vercel.app/?bench=1&chapter=2) and [stack](https://sand-to-silicon.vercel.app/?bench=1&chapter=4) paths can still be run individually. For local reproduction use the build commands in [README](README.md) and the same query string.

Each native result needs p95 ≤ 16.7 ms, worst ≤ 33 ms, zero frames over 33.3 ms and zero resolution drops. Check the 400-call and 1.5M-triangle budgets separately. The test measures the WebGL path with a progress indicator. Normal playback controls, SVG annotations and pointer picking are outside the timed path. Only the main forward pass runs. Other GPU fields are null. Chrome may withhold timer queries, in which case use frame times. The clip is a fixed-time capture and cannot establish playback speed.

### Chapter 1 · Native Safari checkpoint and diagnostics

[User’s Safari 27.2 report](evidence/ch01/r2/bench-safari.json) at 2940 × 1666, DPR 2, tab visible throughout. All 4,980 frames ran, averaging 59.694 fps. Median / p95 / p99 were 17 / 17 / 18 ms. Worst was 444 ms. 3,259 intervals exceeded 16.7 ms and two exceeded 33.3 ms. Zero resolution drops, 131 calls, 308,958 triangles, 950,272 estimated texture bytes. Load 549 ms including 419 ms initial compile. GPU timing unavailable. **Timing gate missed.** Neither the location nor the cause of the 444 ms stall can be inferred from this report. Power mode was unspecified.

The [diagnostic run](evidence/ch01/r2/bench-instrumented.json) records the eight longest intervals above 33.3 ms with zero-based frame, scene time, submission elapsed time, program counts and geometry. Submission includes bookkeeping, with GPU and presentation potentially lagging. All intervals still count. Against the previous 24-sample SwiftShader repeat, fps 4.180 → 4.396, p95 579.8 → 670.7 ms, worst 831.1 → 752.5 ms. Same 115 calls and 296,456 triangles. Retain the diagnostic despite timing variation because the existing JSON cannot localize slow frames. No visual changes. Build and five tests passed.

At 46.913 s the program count went from 30 to 32 with 74.7 ms of submission time. The initial compile uses the sand lighting. Three.js gathers only visible lights, and the furnace and melt introduce a point light. Next test compiling the second lighting configuration before playback.

### Chapter 1 · Precompile the hot tools

[Before](evidence/ch01/r2/bench-instrumented.json) → [After](evidence/ch01/r2/bench-precompile.json). Compile the point-light variant behind the loader as well as the unlit-by-fire opening pose. At 46.913 s the sampled program count now stays at 36 and submission time fell from 74.7 to 12.6 ms. Initial compilation 73.2 → 150.1 ms and load 304.9 → 412.4 ms. Keep the startup cost to avoid lazy compilation during motion. No rendered content changed. Same software workload, 4.396 → 4.390 fps, p95 670.7 → 662.8 ms, worst 752.5 → 735.2 ms, 115 calls, 296,456 triangles, no drops. Build and five tests passed. These measurements do not explain the original Safari stall. Native recheck remains open.

## Step 3 · A question through the whole scroll

The chapter 1 graphics are accepted. The new priority is a high-school reader who can follow a question all the way down and explain how the answer comes back. This is an interactive overview around the finished chapter and wafer study. The detailed chapters 2–11 remain in the storyboard.

### Overview round 1 · Trace the question

[48 timed views in seconds](evidence/journey/r1/) · [Judges](evidence/journey/r1/judges.json) · [WebGL sample](evidence/journey/r1/bench.json)

The 4:36 overview follows “A grain of” from the browser through tokens, context, computation and silicon. A flashback contains the full 83 s chapter. Then the viewer changes a voltage, follows a carry and sees a piece of text return. The original standalone links still work. The filmed storyboard clock stays independent.

New path baseline, 24 samples at 588 × 333 on SwiftShader. 6.106 fps, p50 / p95 / worst 26.5 / 796.7 / 803.5 ms, 68 calls, 273,928 triangles, zero drops. This first run measures only WebGL. The diagram portions clear the canvas while the DOM is excluded. Include the actual diagrams in the next overview run. The standalone paths keep their own timing protocol.

Visual **7** (lighting 7, materials 7, motion 6, composition 8, labels 8, atmosphere 7), accuracy **9**, clarity **8**. The reviewers could follow the historical jump and the eight-ticket draw. The 62.5% bar filled the track. The numbers after attention changed without explanation. Show how two switches lead to a carry and give the GPU a physical location. The new overview is below the visual gate. Keep as comparison evidence and continue before deploying.

The production build, five existing checks and a new Playwright check passed. The new check exercises touch, all 24 stops and the interactive inverter. Review baseline only.

### Overview round 2 · Follow the numbers

[49 timed views](evidence/journey/r2/) · [Reviews](evidence/journey/r2/judges.json) · [Overlay-inclusive sample](evidence/journey/r2/bench.json)

The same pair now goes from attention through an output calculation to the probability chart and ticket draw. The calculation runs in [example.js](src/example.js). New GPU package with nearby memory, highlighted compute unit and a move into the copper wiring. The carry example now shows a pair of switches. Bar lengths use the full probability scale.

Visual 7 → **8** (lighting 8, materials 7, motion 8, composition 8, labels 8, atmosphere 8), accuracy 9 → **9**, clarity 8 → **9**. All three reviewers noticed that at 199 s a nearly closed switch still read 0. The draw caption also spoiled the result while its highlight was still moving. Explain why 1.61 gives five shares. Correct these before release.

The overview benchmark now draws diagrams, captions and the player. At 24 samples on SwiftShader, fps 6.106 → 3.582, p50 / p95 / worst 75.9 / 880.4 / 1,856.4 ms. Load 806.6 ms, compile 286.6 ms. Same 68 sampled calls, 273,928 triangles and no drops. The slowest sample was the sand at 84 s. This run overlapped viewport tests. The scope change and contention prevent attributing the difference to geometry. Keep the fuller measurement because the earlier one omitted much of the experience. Repeat in isolation. Eight tests passed including all 16,560 overview poses within 131 calls and 308,958 triangles before culling.

### Overview round 3 · Make the state readable in either direction

[49 views](evidence/journey/r3/) · [Reviews](evidence/journey/r3/judges.json) · [Benchmark](evidence/journey/r3/bench.json)

The equation, switch contacts, carry and sum now share the same two bits. The draw reveals the token after selection. The score table shows the intermediate shares. Move the flip control clear of the low-voltage label on small screens. Nine tests passed including 361 frames of switch and ticket checks. The 320, 390, 820, 844 landscape and 1280 pixel wide checks passed. The GPU clears the timeline.

Visual 8 → **8** (lighting 8, materials 7, motion 8, composition 8, labels 9, atmosphere 8), accuracy 9 → **9.5**, clarity 9 → **9.5**. Still to fix before release — the fraction 5/8 is a probability. Explain the attention split in Sources and preserve text contrast over the close GPU view.

Isolated 24-sample run on SwiftShader, fps 3.582 → 6.228, p50 / p95 / worst 43.3 / 609.3 / 638.4 ms, 68 calls, 273,928 triangles, load 405.1 ms, compile 104 ms, zero drops. Software timings depend on host load. No inference about real-time playback.

### Overview round 4 · Probability and legibility

[49 timed screenshots and inspection links](evidence/journey/r4/) · [Independent reviews](evidence/journey/r4/judges.json) · [Cloud report](evidence/journey/r4/bench.json)

The caption now says “Chance of sand” and the close GPU view has a darker backing behind the explanation. [Sources at the attention stop](https://sand-to-silicon.vercel.app/?view=mix) explains how the illustrative match scores yield four shares, two for “grain.” This detail stays in the panel so a reader can linger without stacking another equation on the moving diagram. The independent reviewer still wanted this explanation in the fixed views. Playwright verified that the panel contains it.

| Independent review | Round 3 | Round 4 |
| --- | ---: | ---: |
| Visual | 8 | **8** |
| Lighting, materials, composition | 8 / 7 / 8 | 8 / 7 / 9 |
| Motion, labels, atmosphere | 8 / 9 / 8 | 8 / 9 / 8 |
| Accuracy | 9.5 | **10** |
| Clarity | 9.5 | **9.5** |

The visuals retain the approved quartz and polished wafer materials. Facets and wafer reflections remain limitations. These scores reflect model judges reviewing images. A classroom comprehension test is still open.

Production build and nine tests passed. Pre-cull bounds hold at 131 calls and 308,958 triangles across all 16,560 poses. SwiftShader at 588 × 333 and 24 samples, 6.228 → 6.146 fps, median 43.3 → 68.2 ms, p95 609.3 → 648 ms, p99 and worst 638.4 → 656.4 ms. Load 405.1 → 475.3 ms, compile 104 → 163.9 ms. Same 68 sampled calls, 273,928 triangles, 950,272 estimated texture bytes and zero drops. Keep the contrast and terminology corrections for readability and accuracy. The small software sample misses timing limits and cannot isolate the cost of the gradient from run variation. No native pass claimed.

## Previous overview benchmark instructions

Use the M5 MacBook Air with Low Power Mode off and a 60 Hz display. Keep the tab visible, browser zoom at 100%, graphics acceleration on and DevTools closed. Run one link at a time.

1. Run the [overview benchmark](https://sand-to-silicon.vercel.app/?bench=1&scene=journey) in Chrome. This includes diagrams, labels and playback controls. Allow 4:36 at 60 fps for 16,560 frames. Check that `includesOverlay` and `fullTest` are true and the drawing buffer stays at 2940 × 1666.
2. Recheck [chapter 1 in Safari](https://sand-to-silicon.vercel.app/?bench=1&chapter=1) for 83 seconds to compare with the previous 444 ms stall. This path still measures WebGL separately. The new `slowestOver33` list identifies up to eight intervals and the poses submitted during them.
3. For each run select **Copy results** and paste the full JSON with your power setting. Keep the two reports separate. The [three standalone studies](https://sand-to-silicon.vercel.app/?bench=1) retain their older benchmark protocol.

The hardware gate remains p95 ≤ 16.7 ms, worst ≤ 33 ms, no intervals over 33.3 ms and zero resolution drops. The full journey must also remain under 400 calls and 1.5 million triangles. Stop here for measurement before expanding the next detailed chapter.

## Final summary

From Sand to Paris is complete end to end: sand → wafer → transistor → gates → adder → memory → CPU → chip → software → tokens → vectors → learning → attention → softmax → data center → the finale, where "What is the capital of France?" descends phone → fiber → hall → rack → server → GPU → die → tensor tile → carry adder → gate → FinFET → register, then climbs back through tokens, embeddings, attention, layers, logits, softmax and sampling until "Paris" appears on the phone. All numbers come from `src/scroll/parisMath.js` / `src/example.js` and are tested for consistency. Budgets pass at every captured pose (max 151 calls, 317,844 triangles).

## Polish backlog (worst first)

1. 01–03 R6 items: visual 7, clarity 8 (hook pacing, electricity scene density, bit labels).
2. Independent re-judging of 04–18 (R7 scores are self-judged by the authoring workers).
3. Hero renders: only 3 keyframes per shot, still noisy. Render 24 frames, average-denoise along the path, wire 04 and 06 scenes to `createHeroScrub`.
4. 17/18 visual: hardware silhouettes are procedural; compare against /refs Branch Education style.
5. TinyQV GDS zoom below the metal layers (~500 nm) with live scale bar in the finale descent.

## BENCH QUEUE

SwiftShader timings from cloud runs are noise; no real fps is claimed.

- [60-frame Safari and Chrome check](https://sand-to-silicon.vercel.app/?bench=1&chapter=3&samples=60&preset=native&scale=1) · Compare idle rafBaseline to loaded frameMs and submitMs at fixed refresh with power saving off. Repeat with adaptive refresh if supported. M5 Safari ~30 fps: one attempt made (DPR cap 1.5 desktop / 1.25 mobile, render loop pauses when idle); confirm whether Low Power Mode or ProMotion pacing pins 30 Hz.
- [Full story after R7](https://sand-to-silicon.vercel.app/?bench=1&preset=native&scale=1) · Check foreground status, 2940 × 1666, no drops, p95 ≤16.7 ms, worst ≤33 ms and long submissions at chapter boundaries, especially 06 (151 calls) and 18.
- [Finale on a phone](https://sand-to-silicon.vercel.app/#18) · iPhone 390 px: scroll the full finale, check smoothness of the descent, hero insets loading, and the Paris reply.
