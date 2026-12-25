# Section Handoff Contracts (`CONTRACTS.md`)

Defines entry state, exit state, camera/mode, carried objects, and polish targets for sections 04–18 so parallel workers hand off seamlessly and close every open visual, accuracy, and clarity gap.

## Global Visual & Layout Rules
- **Safe diagram band (`900×680`)**: Title at `y=56`, subtitle at `y=104`, active art inside `x=[36..864], y=[148..585]`, footer at `y=628`. Never draw text below `22px` logical size unless secondary tick; target `28–36px` for key labels.
- **No overlapping chrome**: Desktop `#drawing` sits clear of left copy and right `#ladder`; mobile places `#ladder` and `#ruler` below `#drawing`. Keep 3D models framed inside the right-of-copy region on desktop and upper half on mobile.
- **Writing rules**: Define every term plainly on first use; show why a layer is needed before how it works; label illustrative numbers explicitly; short sentences.
- **Budgets**: ≤400 draw calls, ≤1.5M triangles, 0 shader compiles after load, 0 console errors, 0 horizontal overflow at 390px and 1200px.

---

## 04 · Sand to wafer (`src/scroll/wafer.js`) — Worker A
- **Entry**: Carries the enlarged quartz grain from 03 (`03.09`) onto the dark stage; transitions from single grain into Si–O bond network.
- **Exit**: Mirrored 300 mm blank silicon wafer tilted for inspection (`300 mm` caliper visible), ready to dive into its silicon crystal lattice in 05.
- **Carried objects**: The quartz grain → molten silicon → polysilicon rod → monocrystal ingot → 300 mm mirror wafer.
- **Hero asset**: `public/hero/04/` (Blender Cycles Czochralski ingot glow + mirror wafer close-up).
- **Polish targets**: Enlarge crystal growth (`04.07`) and slicing (`04.08`) framing; refine billion-atom cube (`04.05`) and grain-boundary material contrast (`04.06`); integrate hero close-up polish; keep `04.03` trichlorosilane boiling-point separation crystal clear.

## 05 · Semiconductors (`src/scroll/carriers.js`, `src/scroll/doped-silicon.js`) — Worker A
- **Entry**: Dives from the 300 mm wafer surface (`04.10`) into a clean silicon crystal lattice of shared bonds.
- **Exit**: Balanced PN junction with explicit depletion zone showing immobile charged donor/acceptor ions pulling back diffusing carriers, priming the MOSFET substrate in 06.
- **Carried objects**: Silicon crystal lattice, glowing blue electrons, hollow orange-red holes, P-type / N-type slabs.
- **Polish targets**: Untangle `05.02–05.04` atom networks (shallower depth, wider spacing, larger non-colliding callouts); give mobile `05.07` generous side margins and larger labels; visibly depict the fixed `+` donor and `−` acceptor ions left behind in the depletion zone (`05.07` clarity fix).

## 06 · The transistor (`src/scroll/transistor.js`, `transistor-hardware.js`, `transistor-scale.js`) — Worker A
- **Entry**: Extends the P/N regions from `05.07` into a planar n-channel MOSFET (P-body, two N+ ends, thin ivory oxide, terracotta gate).
- **Exit**: Metric nanometer scale comparison showing transistor gate size against virus, red blood cell, and human hair, ready to abstract the switch into a logic gate in 07.
- **Carried objects**: Gate/source/drain voltage color code, electron channel, FinFET wrapped fin (recalled in `18.11`).
- **Hero asset**: `public/hero/06/` (Blender Cycles FinFET cutaway matching Branch ref `12_04m30s.jpg`).
- **Polish targets**: Fix `06.07` framing so nMOS and pMOS sit fully inside the illustration region without colliding with left copy or clipping right; visually distinguish pMOS hole channel (`06.07` clarity fix); sculpt `06.08` FinFET so the sage-green fin clearly passes *through* the wrapped terracotta gate + ivory oxide on 3 sides (ref 12); enlarge `06.09` scale comparison objects and labels.

## 07 · Logic gates (`src/scroll/logic.js`) — Worker B
- **Entry**: Takes the voltage-controlled transistor switch from `06` and replaces mechanical switches with electronic logic gates.
- **Exit**: Universal NAND construction building NOT, AND, and OR, handing off directly to XOR + AND in 08.
- **Carried objects**: `0`/`1` bit badges, high-voltage glowing wires, `x = a + b` goal thread.
- **Polish targets**: Enlarge circuit labels, truth-table rows, and wire widths (`07.04–07.07`); spread compressed NAND networks (`07.08–07.09`) with bigger output badges; walk a concrete `1, 1 → NAND=0 → NOT=1` trace right on the diagram (`07.06–07.08` clarity fix).

## 08 · Adders (`src/scroll/adders.js`) — Worker B *(Priority: Visual 6.5 → 8+)*
- **Entry**: Takes XOR and AND gates from `07` to solve the first real arithmetic problem: `x = a + b` (`5 + 3 = 8`).
- **Exit**: 4-bit ripple-carry adder where removing `a = 5` makes `8` vanish to `3`, proving why memory is needed in `09`.
- **Carried objects**: `x = a + b` locator badge, `5 + 3 = 8` (`0101 + 0011 = 1000`), carries `C1, C2, C3` (recalled in `10.08`, `12.06`, `18.09`).
- **Polish targets**: Eliminate title/subtitle collision with `8 4 2 1` place labels; enlarge truth-table, half/full adder, and 4-column carry labels (`08.03–08.09`); improve contrast on inactive wires and dashed ghost outline in `08.09`; add KaTeX binary addition formula where helpful.

## 09 · Memory (`src/scroll/memory.js`) — Worker B
- **Entry**: Picks up the vanishing `8` (`1000`) from `08.09` and asks how gates can *keep* a bit after inputs change.
- **Exit**: Addressable register file + RAM grid + fast cache, handing stored numbers and instructions to the CPU in `10`.
- **Carried objects**: Saved bit `1`, clock rising-edge wavefront (yellow), 8-bit register holding `00001000` (recalled in `18.12`).
- **Polish targets**: Enlarge register/address grid cells and wire labels (`09.06–09.08`); brighten inactive wires across `09.01–09.10`; in `09.05` explicitly show `D` changing *before* and *after* the rising clock edge alongside Master/Slave latch states so edge-capture is unmistakably clear (`clarity2.json`).

## 10 · The CPU (`src/scroll/cpu.js`) — Worker B
- **Entry**: Connects the adder (`08`), registers (`09`), and memory (`09`) under a shared clock to fetch and execute `add a0, a1, a0` (`0x00A58533`).
- **Exit**: Pipelined CPU footprint zoomed through a magnifier toward real physical chip layout in `11`.
- **Carried objects**: RISC-V instruction `0x00A58533` at `0x1000`, `a0=5`, `a1=3 → a0=8`, clock ticks 1–4.
- **Polish targets**: Enlarge instruction address and binary field boxes (`10.04–10.06`); make the 4-adder carry view (`10.08`) spacious and legible; enrich `10.11` physical-design transition with high-contrast silicon die blocks + macro floorplan under the magnifier; make `10.10` show two named overlapping instructions across clock ticks.

## 11 · Making the chip (`src/scroll/chip.js`, `src/scroll/borg.js`) — Worker C
- **Entry**: Takes the CPU specification from `10.11` into real TinyQV (`Borg`, IHP26a) Verilog, synthesized NAND netlist, place-and-route, real GDS layout (`854.4 × 313.74 µm`), and 3D `8 × 6 µm` extruded metal/via stack.
- **Exit**: Tested, diced, wire-bonded chip package soldered onto a PCB, ready to run software in `12`.
- **Carried objects**: Real TinyQV adder rule + NAND gate, `borg.webp` mask plan + 3D stack, 6-step process wheel, consistent fab material palette (silicon dark mirror, ivory oxide, mint resist, terracotta gate, polished copper).
- **Hero asset**: `public/hero/11/` (Blender Cycles EUV mirror/litho & cleanroom wafer shot).
- **Polish targets**: Fit `11.07–11.08` real layout zoom cleanly inside mobile bounds; upgrade `11.09–11.16` fabrication cross-sections with clearer material distinction, specular/edge shading, and persistent layer labels (silicon / oxide / resist / copper); add directional arrows & clean ordered ring flow around the `11.18` process wheel; enlarge `11.01–11.03` code and gate labels.

## 12 · Software (`src/scroll/software.js`) — Worker C
- **Entry**: Runs real code on the packaged chip from `11`, tracing `x = a + b` from readable source → assembly → machine code → registers → carry adder → transistor switch, then OS processes & networking.
- **Exit**: User's prompt `"What is the capital of France?"` handed off by the OS as text ready for tokenization in `13`.
- **Carried objects**: `x = a + b` (`5 + 3 = 8`), `0x00A58533`, transistor switch callback, user prompt string.
- **Polish targets**: Enlarge code, byte, and field labels (`12.01–12.05`); thicken and brighten carry/transistor circuit lines and labels (`12.06–12.08`), explicitly connecting `5 + 3` carry path to the transistor gate.

## 13 · Text as numbers (`src/scroll/tokens.js`) — Worker C
- **Entry**: Takes `"What is the capital of France?"` from `12` and splits it into the 7 real `o200k_base` tokens (`What`, `␠is`, `␠the`, `␠capital`, `␠of`, `␠France`, `?` → `[4827, 382, 290, 9029, 328, 10128, 30]`).
- **Exit**: Shows IDs are arbitrary name tags (no meaning/similarity yet), motivating coordinate vectors in `14`.
- **Carried objects**: The 7 prompt tokens & IDs (carried through `14`, `16a`, `16b`, `18`).
- **Polish targets**: Give token and ID pills more horizontal spacing and larger type (`13.04–13.07`), especially around leading-space `␠` markers; ensure zero overlap with mobile rail (`13.05`); show one concrete frequent pair merging in `13.03–13.04`.

## 14 · Vectors, matrices and GPUs (`src/scroll/vectors.js`) — Worker D
- **Entry**: Picks up `France : 10128` from `13` and explains how lists of numbers (vectors) encode comparable coordinates, dot products, matrix multiplication, and why GPUs run thousands of independent cells in parallel.
- **Exit**: HBM memory feeding on-chip tensor-core tiles (`D = AB + C`), ready to explain how neural networks learn weights in `15`.
- **Carried objects**: Vectors, dot product, matrix tile multiply, H100-style SM/HBM architecture (recalled in `17`, `18.07–18.08`).
- **Polish targets**: Fix `14.13` mobile tensor-matrix squeezing so `A`, `B`, `C`, `D` fit cleanly with generous margin; enlarge GPU package, 32-lane warp, and HBM tile labels (`14.10–14.14`); boost graph axis & tick contrast (`14.01–14.03`); in `14.08` explicitly highlight and label the source row of A and source column of B (`clarity2.json`); add KaTeX formulas for dot product and `D = AB + C`.

## 15 · Neural networks (`src/scroll/training.js`) — Worker D
- **Entry**: Uses weighted sums (dot products from `14`) as adjustable "dials" (weights) to draw decision boundaries, measure error (loss), propagate slopes backward (backpropagation), and freeze weights for inference.
- **Exit**: Frozen trained weights ready to run inference on text tokens in `16a`.
- **Carried objects**: Weights ("dials"), loss curve falling, backpropagation arrows flowing right-to-left, frozen weights (recalled in `16a.03`, `17.05`, `18.06`).
- **Polish targets**: Spread backpropagation network nodes (`15.12–15.14`) and place slope/weight pills cleanly outside crossing wires; enlarge and brighten scatter & loss panels (`15.07–15.08`); in `15.09` visually show 2–3 individual straight-line neuron cuts combining into the curved ring boundary (`clarity2.json`); add KaTeX formulas for sigmoid & squared loss.

## 16a · How a model reads (`src/scroll/reading.js`) — Worker E
- **Entry**: Connects frozen trained weights (`15`) with the 7 token IDs (`13`) via embedding lookup, position order, causal masking, and Query/Key/Value self-attention from `parisMath.js`.
- **Exit**: Updated final row after one decoder layer (`[10/11, 20/11, 0]`), ready to stack layers and pick a word in `16b`.
- **Carried objects**: Exact `parisMath.js` 7-token prefix, Q/K/V rows, attention shares (`1/11, 1/11, 1/11, 2/11, 1/11, 4/11, 1/11`), weighted value sum.
- **Polish targets**: Widen and declutter `16a.09–16a.15` attention strips with larger token pills and separated arc/number tiers; enlarge `16a.04–16a.05` embedding coordinates and training snippets; in `16a.15` show BOTH `capital`'s weighted value (`2/11 × [5,0,0]`) AND `France`'s weighted value (`4/11 × [0,5,0]`) adding together into `[10/11, 20/11, 0]` (`clarity2.json`); add KaTeX attention formula.

## 16b · How it picks a word (`src/scroll/picking.js`) — Worker E
- **Entry**: Stacks decoder layers from `16a`, computes logits over the 14-token vocabulary, applies softmax (`exp(score) / sum`), and loops autoregressively until `The capital of France is Paris.` + `Stop` (with live France ↔ Germany recomputation via `parisMath.js`).
- **Exit**: Completed reply `"The capital of France is Paris."`, asking where this giant model actually runs (`17`).
- **Carried objects**: Exact `parisMath.js` logits (`Paris: 3`, `Berlin: 1`, `Rome: 1`, others `0`), softmax chances (`Paris 55.0%`, `Berlin 7.4%`, `Rome 7.4%`), autoregressive loop, Germany toggle (`Berlin 55.0%`).
- **Polish targets**: Enlarge probability table rows, bars, and highlight the winning candidate prominently (`16b.03–16b.07`, `16b.11`); keep token rows comfortably inside mobile margins (`16b.10`); in `16b.04–16b.05` keep the exact same two example scores (`score 2 → e²≈7.39`, `score 1 → e¹≈2.72`) all the way from piles to division by total so percentages never switch numbers mid-explanation (`clarity2.json`); add KaTeX softmax formula.

## 17 · The data center (`src/scroll/network.js`, `src/scroll/route.js`) — Integrator + Worker F
- **Entry**: Takes the memory size gap ("40 GB weights vs 8 GB phone") from `16b` and follows `"What is the capital of France?"` over Wi-Fi → fiber optic glass → data center cold/warm aisles → rack → 8-GPU server → GPU HBM memory holding weights → reply streaming back.
- **Exit**: Phone displaying `"The capital of France is Paris."`, setting up the continuous 6-minute end-to-end replay in `18`.
- **Hero asset**: `public/hero/17/` (Blender Cycles data center aisle → rack → 8-GPU server → H100 package zoom).
- **Polish targets**: Fix `17.04–17.06` visual hierarchy so the building, rack, server tray, and GPU package transition smoothly with photorealistic detail and clear scale labels (no abrupt anonymous block swap); keep `"can"` / illustrative route qualifications accurate (`accuracy3.json`).

## 18 · The finale (`src/scroll/finale.js`, `src/scroll/route.js`) — Integrator + Worker F *(MOST IMPORTANT)*
- **Entry**: Opens on the frozen chat screen with `"What is the capital of France?"` and presses Enter.
- **Descent (`18.01–18.11`)**: Continuous zoom with pause-and-predict stops: phone → radio/fiber → data center → rack → server → GPU HBM memory → chip die → tensor core tile → 4-bit carry adder callback → NAND+NOT logic gate callback → FinFET transistor switch with drifting electrons.
- **Ascent (`18.12–18.18`)**: Pulls back out while tracing the computed math from `parisMath.js`: 8-bit register → 7 token IDs & embedding rows → causal attention mixing clues → autoregressive token loop → city logits + softmax (`Paris 55.0%`, interactive Germany swap + sampling slider) → reply delivered to phone (`"The capital of France is Paris."`) → pulls back to the original hand holding quartz sand.
- **Hero assets**: `public/hero/18/` (Blender Cycles hero descent frames integrated smoothly with live WebGL + non-overlapping callouts).
- **Polish targets**: Fix `visual4.json` completely — give `18.08–18.14` (tensor core, adder, logic gate, wires, FinFET transistor, register) **distinct, iconic visual silhouettes** (not repetitive striped blocks!) with clear active-component highlights and callouts anchored *below/outside* the focal geometry; support smooth reduced-motion crossfades; preserve all `accuracy3.json` qualifications and all `parisMath.js` computed numbers.
