FROM SAND TO SILICON
An interactive 3D explainer that takes the viewer from a pile of sand to an LLM producing a token, with Branch Education level visuals, and shows exactly what physically happens at every layer.

=== 0. REFERENCES (ground truth for the look) ===
/refs contains 60 frames from three Branch Education videos and REFS.md describes each one: numbered 01 to 32 from "How are Microchips Made?" (fab, transistors, chapters 1 to 5), gpu_01 to gpu_14 from "How do Graphics Cards Work?" (chapter 10 and the LLM inference hardware), cpu_01 to cpu_14 from "How do Smartphone CPUs Work?" (chapters 6, 7 and 9). These frames are the visual bar. Study all of them before designing anything, and the visual judge compares every screenshot against them.
Notes from the frames that override anything below: the default stage floor is a dark hexagonal grid (not square), process step labels are hexagonal badges, and the process wheel (refs 19, 28, 29) has a strong electric blue radial burst behind the chip.
Key frames by topic: macro dive and die reveal 01, 02, 06 to 08 | single transistor and FinFET 09, 12 | scale comparison 03, 13 | metal stack explode 05, 10, 11 | litho/etch/deposition/CMP steps 14 to 18 | process wheel and montage 19, 20, 28, 29 | cleanroom 04, 21 | tools in cutaway 22 to 27 | ingot and wafers 30, 31 | chip to substrate signals 32.
Branch's process: research from papers, patents and technical docs, then storyboard (scale plans, camera transitions), then 3D models built from real teardowns and references, then hand-keyed animation, then a visual accuracy review of every color code, visual speed and label. Copy this process.

=== 1. OUTPUT ===
- Primary: Three.js (WebGL2) single-page site, one continuous camera journey driven by scroll, with pause points where the viewer can orbit, hover any part for a label, scrub the animation, and press "zoom in a level".
- Secondary: a 1080p60 rendered video of the full journey with voiceover, for X/YouTube. Heavy hero shots (fab tools, EUV, exploded die) can be rendered in Blender Cycles via bpy and composited in as video/image sequences where real-time can't hit the bar.
- The whole thing is ONE unbroken zoom: each chapter ends by diving into the object we just built (sand, ingot, wafer, die, transistor, gate, CPU core, instruction, program, GPU, neural net, token).

=== 2. VISUAL LANGUAGE (match Branch Education exactly) ===
Overall: clean stylized photorealism. Real PBR materials, real proportions, but simplified geometry, no clutter, no grime, everything readable. Think high-end product render meets textbook diagram.

Stage / environment
- Default stage is a dark slate "infinite grid" floor (around #0D0F12 to #16191E) with subtle reflective square tiles, fading to a black/deep navy vignette at the horizon.
- Faint glowing cyan/green circuit traces (around #00E5FF / #46FF89) inlaid in the floor that pulse beneath objects during transitions.
- Fab scenes switch to a high-key cleanroom: matte white tool housings, dark grey chamfered bases, amber tinted acrylic (FOUPs, load ports), shiny epoxy floor, long 5500K linear ceiling LEDs giving specular streaks, yellow/black hazard stripes on robot paths.

Lighting
- Hero objects: big soft top key, gentle fill so nothing goes pitch black, and a strong cool cyan rim light (#80D8FF) from behind so black chips and wafers pop off the dark background.
- Soft contact shadows and AO under everything. No harsh shadows. AgX or ACES tone mapping, mild bloom only on emissive things (signals, beams, LEDs).

Material palette (approximate, keep consistent across the whole project)
- Silicon / wafer: near-black mirror (#1C1E22 to #2D3139), very low roughness, rainbow thin-film sheen at grazing angles
- Copper interconnect: warm polished copper (#C87A3E to #E09A5A)
- Silicon dioxide / dielectric: off-white bone, slightly translucent (#E3DAC9)
- Photoresist: mint green (#4EA863), darker when exposed (#3B7A49)
- Transistor gate: terracotta orange satin (#B84328)
- Fins / source / drain: sage green (#75985C)
- Tool metal: light mechanical grey (#D0D4DA)
- PCB: deep green or matte black soldermask, gold ENIG pads, white silkscreen
Each material keeps its color in every chapter so the viewer learns the code.

Signals and flows (color coded, consistent everywhere)
- Electrons: small glowing blue spheres. Holes: hollow red/orange rings.
- Logic 1 / high voltage: bright glowing wire. Logic 0: dim wire. Clock: pulsing yellow wavefront.
- Data moving on buses: packets of light traveling along wires, color by type (instructions vs data vs addresses).
- In the AI chapters: tensors as glowing grids of cells whose brightness = value, flowing between blocks.

Process effects
- EUV / UV light: crisp volumetric blue-violet beam (#5C7CFA) bouncing off mirrors onto the mask, then down onto the wafer.
- Plasma etch: fast vertical incandescent orange-red streaks (#FF6B4A) carving material away.
- Ion implant: purple needle streaks (#845EC2) with tiny sparks where ions hit the lattice.
- Deposition / sputtering: gentle "golden rain" of copper spheres settling into a smooth film.
- Spin coat: liquid ring rippling outward across the spinning wafer.
- CMP: rotating pad with white slurry buffing a bumpy layer perfectly flat.

Camera
- Never static. Slow drifts, dollies and orbits with long ease-in-out tails (cubic or quintic easing). Nothing ever stops abruptly.
- Scale zooms: dive from macro object into a micro window with a brief radial motion blur streak, then snap crisp at the new scale. Show a scale readout (e.g. "24.2 mm" then "0.00017% of the die").
- Scale comparisons on the grid: a transistor next to a virus, a mitochondrion, a dust particle and a human hair.
- Split screen when two things happen at once (e.g. left: layer being built, right: the wafer carrier moving through the fab).
- Picture-in-picture insets with real SEM/TEM micrographs next to the 3D version for credibility.

Cutaways and exploded views
- "Accordion" explode: a solid die stack separates vertically along its height so you see every metal layer, thin dense wires (M0 to M3) near the bottom, thick power/global routing at the top, vias as copper columns between.
- Glass cutaway: machine shells fade to frosted glass revealing internal robots, mirrors, chucks, lit by colored process light.
- Section planes that slice objects to show the inside of a transistor or a PCB stackup.

Labels and UI
- Clean sans serif (Inter or similar), white or cyan, soft drop shadow, thin leader lines to the part.
- Dimension calipers with tick marks (e.g. 300 mm wafer, 10.7 x 24.2 mm die).
- Process wheel HUD: a ring of pills around the wafer, color coded by step type (green masking/litho, blue adding material, red removing material, purple modifying material, teal cleaning, magenta inspection). Active step glows while the center model performs it.
- Acceleration montage: show the first loop of a repetitive process at real speed, then accelerate until dozens of layers stack in seconds, to communicate insane scale.

Pacing
- One idea per beat. Narration 2 to 4 short sentences per beat. Let visuals breathe 1 to 3 seconds after a line before moving on.

=== 3. CHAPTERS ===
1. Sand to silicon: quartz sand, arc furnace carbothermic reduction, Siemens process to 9N polysilicon, Czochralski ingot pull (seed crystal, rotating crucible, glowing melt), wafer slicing with wire saw, lapping and polishing to a mirror.
2. The transistor: silicon crystal lattice, doping (phosphorus/boron atoms swapping in), PN junction and depletion zone, MOSFET, gate voltage pulling electrons into a channel so current flows. Then planar to FinFET to gate-all-around, with sizes.
3. Design: spec, RTL in Verilog (show a real 4-bit ALU snippet), simulation waveforms, synthesis into a gate netlist, floorplan, place and route (cells snapping into rows, wires routing), timing closure, DRC/LVS, GDSII tapeout, mask making.
4. Fab: full process wheel. Oxidation, spin coat, EUV lithography (show the ASML scanner in glass cutaway, tin droplet plasma, mirror bounces, reticle), develop, etch, implant, deposition, CMP, repeat. Build transistors, then the copper interconnect stack layer by layer, then the accelerating montage to 70+ layers.
5. Packaging, test, PCB: wafer probe test, dicing, binning, packaging (flip chip, bumps, substrate, heat spreader). Then PCB design: schematic, layout, layer stackup, vias, power delivery, high-speed traces to memory, assembly with pick and place and reflow. End on a finished motherboard.
6. Logic from transistors: CMOS inverter with electrons flowing, NAND and NOR, every gate built from NAND, half adder, full adder, ripple carry adder, SR latch, D flip-flop, register, SRAM 6T cell, DRAM 1T1C cell leaking charge.
7. Computer architecture: ALU, register file, control unit, program counter, clock, buses, L1/L2/L3 cache and RAM. Fetch, decode, execute one instruction with every signal lighting up in the color code. Pipelining as an assembly line.
8. Software: machine code bits, assembly, a C function compiled step by step (preprocess, parse, IR, optimize, codegen), linker, loader putting it in memory, OS: processes, virtual memory and page tables, syscalls, interrupts, scheduler switching tasks.
9. THE FULL TRACE (centerpiece, make this the best scene): one line, x = a + b, followed all the way down. Source, assembly, machine code fetched from cache, decoded, operands from registers, the adder's gates, the exact transistors switching, electrons moving in one channel. Then zoom all the way back out in one continuous shot.
10. GPUs: why parallel, SIMD, thousands of cores, warps, tensor cores doing a 4x4 matrix multiply-accumulate in one go, HBM stacks next to the die, memory bandwidth as the real bottleneck.
11. The LLM: text to tokens, embeddings as points in space, attention (queries/keys/values as glowing vectors, attention lines between tokens), MLP, layers stacking, a quick look at training (loss going down, weights nudging). Then inference: one forward pass traced as matmuls, mapped onto tensor cores, weights streaming from HBM, KV cache growing, softmax, sampling, and the next token appears on screen. Final shot pulls back through every layer we built, ending on the pile of sand.

=== 4. ACCURACY ===
- Research real numbers (wafer 300 mm, node sizes, layer counts, EUV 13.5 nm, transistor counts, HBM bandwidth) and cite sources in a references panel per chapter.
- Every scene gets an accuracy note in DESIGN.md. Flag anything simplified on screen with a small "simplified" tag.
- No made up processes or parts.

=== 5. METHOD: HILL-CLIMB ON VERIFIABLE METRICS ===
GOAL: maximize visual fidelity, accuracy and clarity while holding a locked 60 fps on the target machine (M5 MacBook Air, Retina 2940x1666, Low Power Mode off). Hill-climb on measurable metrics. Never accept a change that regresses a metric without a logged reason.

Keep two living files at the repo root and read them at the start of every session:
- DESIGN.md: storyboard, every beat with camera move, visuals, narration, color codes, accuracy notes, duration.
- PROGRESS.md: every round logged with the change, before/after metrics, judge scores, screenshot paths, and next step.

== HARD GATES (every change must pass) ==
- Build passes, Playwright tests pass (every chapter loads, scroll path completes, hover labels and zoom controls work), zero console errors.
- Per chapter budget: draw calls <= 400, visible triangles <= 1.5M, texture memory within budget, chapter assets lazy loaded.
- M5 bench: p95 <= 16.7 ms, worst <= 33 ms, 0 frames over 33.3 ms, 0 resolution drops. You can't measure this in the cloud, so for any change that could affect GPU cost, stop at a clear checkpoint and write "BENCH NEEDED" in PROGRESS.md with exactly what to run. I'll paste the JSON back.
- Judge floor: no chapter's scores may drop below its previous round.

== STEP 0: STORYBOARD + REFS ==
- Pull the reference frames into /refs, write REFS.md, write DESIGN.md. Show me DESIGN.md before building anything.

== STEP 1: BENCH + JUDGES BEFORE CONTENT ==
- ?bench=1 auto-scrolls a fixed, seeded path through the full journey (or ?bench=1&chapter=N for one chapter). Outputs JSON per chapter: avg fps, p50/p95/p99/worst frame ms, frames > 16.7 and > 33.3 ms, render resolution over time, draw calls, triangles, GPU time per pass if EXT_disjoint_timer_query_webgl2 is available (shadows, main, AO, bloom, volumetrics, post), shader compile time and load time.
- "Copy results" button at the end so I can paste from my laptop. Overrides like ?bench=1&preset=X&scale=Y so I can test variants in one session.
- Fixed camera views: for every beat, define 2 to 3 locked camera positions plus timestamps. Capture these every round so screenshots are comparable across rounds.
- Judge subagents that only ever see the fixed-view screenshots and rendered clips, never the code:
  a. Visual judge: side by side with Branch reference frames, scores lighting, materials, composition, motion, labels, atmosphere 1 to 10 each.
  b. Accuracy judge: semiconductor process engineer + CS professor + ML researcher, lists every factual error, score 1 to 10.
  c. Clarity judge: curious high schooler, lists anything confusing, score 1 to 10.
  Judges output JSON. Log every score in PROGRESS.md.

== STEP 2: STYLE TEST ==
One scene only: the wafer on the dark grid stage with cyan rim light, then a dive into a FinFET. Climb it until visual 8+, then stop and show me screenshots + a clip before anything else. This locks the look, palette and lighting rig for the whole project.

== STEP 3: BUILD CHAPTER BY CHAPTER ==
For each chapter: build, pass gates, then hill climb until all three judges score 8+. Order of work in each climb round:
1. Fix accuracy errors first (never ship something wrong).
2. Fix clarity problems.
3. Raise visuals, starting with the lowest scoring category.
Don't move the goalposts. Chapter 9 (the full trace) gets an extra climb to 9+.

== STEP 4: FREE HEADROOM, THEN SPEND IT ==
Use the per-pass timings to find the expensive passes and cut cost without visible loss: precompile all shaders behind the loader (renderer.compileAsync), instancing for repeated parts (transistors, wires, cores, cells), KTX2 textures, meshopt/Draco geometry, LODs, baked lighting and AO, half-res volumetrics with depth-aware upsample, smaller sorted particles, no per-frame allocations. Then spend the freed headroom on resolution first, then lighting and atmosphere. Each step: one change, measure, keep or revert, log before/after.

== STEP 5: VIDEO EXPORT ==
Once the site passes, render the full journey to 1080p60 with voiceover. Hero shots that can't hit the bar in real time can be rendered in Blender Cycles via bpy using the same materials and palette, judged the same way.

== RULES ==
- Commit after every change that passes the gates, with metrics in the commit message.
- One variable per experiment so wins and losses are attributable.
- If a change helps visuals but breaks a gate, revert it and log why.
- Stop and ask me if anything is ambiguous instead of guessing.