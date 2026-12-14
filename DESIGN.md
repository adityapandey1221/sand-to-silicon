# From Sand to Silicon

## The question that holds the scroll together

**What word could come next after “A grain of”?** Begin with the viewer pressing Send. At the end, they should be able to explain to a classmate how electricity helped put “sand” on the screen, why another ending was possible and which work happened before they pressed Send. Each stop should answer one question, show what changed and give a reason to look closer. Introduce each new term next to a visible example. Keep equations and extra qualifications available in Sources.

The [interactive overview](https://sand-to-silicon.vercel.app/) is a short path through the whole idea. Its timestamps differ from the proposed long film below. The [24 captions](src/journey.js), [camera locks](src/views.js) and [worked arithmetic](src/example.js) share one reversible timeline.

| Time | What the viewer can follow |
| --- | --- |
| 0:00–0:20 | Send the message. The browser encodes and encrypts it. Packets reach the service. |
| 0:20–0:59 | Isolate three pieces of the phrase. IDs select table rows. Attention weights the rows, then the columns add up to [1, 2]. |
| 0:59–1:22 | Move into one compute unit on an illustrative GPU. Look under the wiring at a silicon switch. |
| 1:22–3:03 | Go back to the factory. The entire first chapter and the inspection dive show how a chip came to exist before Send. |
| 3:03–3:31 | Return to execution. Toggle a voltage. Close two switches to see the condition for a binary carry. |
| 3:31–3:59 | Retrieve [1, 2]. Multiply by the learned weights for one candidate. Convert four scores into chances. |
| 3:59–4:36 | Draw a ticket, decode ID 3 and return the text. Explain how the next round can use the new piece. Pull back to the sand. |

The overview uses one toy head with identity value mapping, invented weights and no positional encoding. Its distinct rows [4, 0], [0, 2], [0, 4] make it possible to follow both columns. One quarter, one half and one quarter of those rows add up to [1, 2]. The final dot product for “ sand” is 1 × (ln 5 − 0.8) + 2 × 0.4 = ln 5. The other three scores are zero. Softmax yields 1, 1, 1 and 5 shares of eight. The draw uses the same probabilities as the film example. Those numbers illustrate a mechanism and make no claim about OpenAI's actual predictions.

Keep the two directions connected as the longer chapters arrive. Name what the GPU needs before explaining the fabrication step. When a bit changes, show how it contributes to a calculation. Once a word appears, return to the same question and show the trip back to the browser. Network routing and model architecture vary. Distinguish the little teaching CPU in chapters 7–9 from the accelerator used for model inference.

## Long film

**Revised storyboard**　·　11 chapters　·　96 beats　·　21:01 proposed running time

A grain of quartz becomes a polished wafer. One line of code takes us inside a transistor. The final word brings us back to the grain.

[Scratch narration](NARRATION.md)　·　[Full trace](#09-the-full-trace)　·　[Worked examples](#worked-examples)　·　[Camera views](#repeatable-camera-views)　·　[60 reference frames](REFS.md)　·　[Progress](PROGRESS.md)

| Start | Chapter | Time | Question |
| --- | --- | ---: | --- |
| 00:00 | [01 Quartz to a mirror](#01-quartz-to-a-mirror) | 01:23 | How do we turn silica into a single crystal of silicon? |
| 01:23 | [02 One switch](#02-one-switch) | 01:35 | What has to move for a switch with no moving parts to turn on? |
| 02:58 | [03 Drawing a chip](#03-drawing-a-chip) | 01:34 | Who decided where that gate belongs? |
| 04:32 | [04 Inside the fab](#04-inside-the-fab) | 03:02 | How can a flat pattern become a three-dimensional circuit? |
| 07:34 | [05 From die to motherboard](#05-from-die-to-motherboard) | 01:35 | How does a signal leave the die? |
| 09:09 | [06 Logic and memory](#06-logic-and-memory) | 02:04 | How do switches add numbers and remember the result? |
| 11:13 | [07 A working core](#07-a-working-core) | 01:14 | What tells the adder when to run? |
| 12:27 | [08 Software takes the controls](#08-software-takes-the-controls) | 01:35 | How does an expression become bytes the core can fetch? |
| 14:02 | [09 The full trace](#09-the-full-trace) | 03:12 | What actually changes when this one line runs? |
| 17:14 | [10 Parallel arithmetic](#10-parallel-arithmetic) | 01:21 | What changes when we need a million answers? |
| 18:35 | [11 The next token](#11-the-next-token) | 02:26 | How can repeated arithmetic put a word on screen? |

## How to read the film

A moving stripe of white light is the first landmark. It passes from a rough grain to a polished mirror. At the wafer the stripe becomes a narrow inspection window. A gate inside that window becomes the symbol we draw, manufacture and eventually switch. When a program adds **5 + 3**, the viewer has already seen every part of the path that turns a low wire high. In the worked example the sampled token is **“ sand”**. Its first glint takes us home.

**The camera never cuts.** Manufacturing, design and execution happen at different times. At those boundaries keep one corner, contact or bit fixed on screen and change the caption from *physical view* to *design view*, *execution* or *worked example*. Turn the length ruler into a named unit such as bit, cycle or token when the view becomes abstract. The CPU, accelerator and model are separate examples. A push through a diagram means “look inside this idea.”

| During playback | At an inspection stop |
| --- | --- |
| Scroll or scrub either way through a continuous timeline. Ease through each landmark. A brief radial streak belongs only in the middle of a scale change. Keep endpoints, labels and calipers sharp. | Stop on the last listed view of each beat. Drag to orbit, point, tap or keyboard-focus a part to isolate it and read its label. **Zoom in a level** advances to the next detail anchor. **Back** retraces it. Resume blends back to the path. |
| Captions occupy a quiet lower band. The upper left names the chapter and scale. The lower right opens **Sources** for this chapter. Keep one active callout and up to two context labels. | Each scene has a small **simplified** tag. Expand it to see that beat’s accuracy note, the chapter citations and source-specific definitions. Give each control a text label. Reduced motion uses the same anchors with gentle dissolves and no streaks. |

The timing below is the proposed narration cut. On extended shots, spread the sentences across the action and keep the last pause short. Allow roughly 140 spoken words per minute, reserving the last 1–3 seconds of each beat for the visual to settle. Long moves start under the preceding line. The interactive version can linger indefinitely. For the 1080p60 master, one second corresponds to 60 frames. The film begins at frame zero.

## Light, material and motion

| Study | Direction |
| --- | --- |
| ![Copper over hex floor](refs/11_04m10s.jpg) | **Stage** · Slate #0D0F12 to #16191E, low-contrast reflective hexagons, navy falloff. Keep an unbroken contact shadow. A broad overhead softbox and gentle fill hold dark detail. A cyan #80D8FF rear strip draws one clean bevel. Pulse inlaid #00E5FF and #46FF89 traces only at transitions. Use ACES and restrained bloom on emitters. |
| ![Single FinFET](refs/12_04m30s.jpg) | **Portrait** · Lift a selected part against its defocused neighbors. Separate the green channel from the red gate with an oxide edge. Keep one lit face, one softer side and the shadow underneath. White or cyan Inter labels sit beyond the silhouette with thin elbow leaders. |
| ![Fab corridor](refs/04_02m05s.jpg) | **Fab** · Let long 5500 K ceiling reflections carry motion along epoxy. Use matte tool shells, dark chamfered feet, amber carriers and black/yellow robot boundaries. Preserve the shell silhouette as it turns frosted. Dim inactive internals before lighting a beam. |
| ![Process wheel](refs/28_18m20s.jpg) | **Process** · First show three hexagonal badges across the upper rail, then curve them into the wheel. Fire an electric-blue #167BFF radial burst **behind** the model and fade it for inspection as in 29. Keep text upright, enlarge the active badge and move a directional chevron. |
| ![Signal routing](refs/cpu_09.jpg) | **Signal** · Keep the floorplan fixed while the selected trace crosses it. Use the older smartphone frames for spatial relationships. Retain the shared slate stage, current palette and restrained typography. |
| ![Thread groups](refs/gpu_11.jpg) | **Parallel work** · Begin with one square and replicate it into a field at the same depth. Break the field only when a mask or data dependency changes what can run. |

**Process key** · green #4EA863 for masks and exposure, blue #4389D7 for addition, red #C94C42 for removal, purple #845EC2 for modification, teal #169E98 for cleaning, magenta #BD559D for inspection. Print a verb and a step marker on every badge. The wheel indexes operations. The highlighted route determines which ones apply to this pass.

**Physical scale** · Calipers lock to two real endpoints. A diameter, gate length, contacted pitch and node label must remain distinct. Draw a translucent rectangle before each dive and preserve it in a small locator. Compute any percentage from a named numerator and denominator. For example, 44,000 of 26 billion transistors is about 0.000169% **by count**. That ratio says nothing about area. Keep frame 06’s dimensions and frame 08’s count attached to their own examples.

**Microscopy** · For the fin and nanosheet stops, pair a published section with a matching slice plane. Preserve the original scale bar, orientation, caption and credit. Review the Intel Tri-Gate deck and IBM research page below for candidate images. Verify reproduction rights and device identity before embedding any micrograph. Where unavailable, keep the source link and label the model as a schematic.

### Palette used in the beat list

| Codes | Surface or signal |
| --- | --- |
| Si · Cu · O | Silicon #1C1E22–#2D3139, mirror polish with subtle grazing iridescence on patterned films. Copper #C87A3E–#E09A5A. Oxide #E3DAC9, translucent at cut edges. |
| G · F · R | Satin gate #B84328. Fin, source and drain #75985C. Resist #4EA863, darkening to #3B7A49 on exposure. |
| T · B | Tool grey #D0D4DA with amber glass #E59B42. Board #103E32, gold lands #D5A849, white silkscreen. |
| U · X · J | Violet exposure #5C7CFA. Orange etch #FF6B4A. Implant #845EC2. Stylized paths, with speeds changed for visibility. |
| E · H · K | Blue electron spheres #439EFF and hollow hole rings #FF7848. Logic high #8DF5FF and low #394653, with numeric flags. Yellow clock edge #FFD84A. |
| I · D · A | Instruction rectangles #BD9CFF. Data squares #00E5FF. Address chevrons #46FF89. Packet motion marks causality. Charge carriers use E only. |
| V | Tensor magnitude controls brightness. Cyan #61D9FF is positive, amber #FFB966 negative. Add signs and values on inspection. Normalize to one fixed legend per comparison. |

### Repeatable camera views

Each beat gives two timestamped locks on the same path, plus a third for the full trace. Times are absolute **mm:ss**. Frame the named subject at that moment. Use its bounding sphere center as the target and its radius as one unit. Local +Y points up, +Z faces the viewer and +X points right. The front of a section faces +Z. Azimuth turns from +Z toward +X. Elevation rises from the horizontal. Use 36° vertical field of view, 16∶9, zero roll for capture. Preserve the vertical fit at the benchmark aspect ratio.

| Lock | Azimuth | Elevation | Distance | Purpose |
| --- | ---: | ---: | ---: | --- |
| W | 35° | 31° | 4.8 | Whole object and context |
| M | −26° | 13° | 3.7 | Raking light across a surface |
| P | 0° | 87° | 4.2 | Plan or pattern |
| F | 0° | 5° | 4.5 | Front diagram or wheel |
| X | 12° | 9° | 3.9 | Section with visible thickness |
| C | −38° | 24° | 3.5 | Selected component |
| H | 24° | 49° | 4.0 | Paths and relationships |

For each lock, center on the current subject in the camera sentence, progressing from the first named feature to the last. Record its transform and object ID in the first capture manifest, then freeze them across rounds. Interpolate position, aim and logarithmic scale through the keys with continuous velocity and long quintic tails. Rebase local coordinates across scale boundaries. Freeze drift, procedural seeds, exposure and animation phase for still comparisons. Preserve motion in the accompanying clips.

### First style test after instrumentation

The isolated 16-second test has four landmarks. At **00:00 W** float the blank 300 mm wafer above the hex floor, with a clean rim and a single sky reflection. At **00:04 M** let a narrow stripe expose a clearly captioned *finished wafer* time jump. At **00:08 P** pass through one die, separating wires as in 10. At **00:13 C** lift the FinFET into the light of 12. Hold through **00:16**. Judge the continuity of the selected region, the readability of the gate and fin, and the absence of clipping on the wafer edge. Show the clip and stills for approval before expanding the look to other chapters.

## 01 Quartz to a mirror

**How do we turn silica into a single crystal of silicon?**

**Visual study**　[30](refs/30_22m32s.jpg) · [31](refs/31_22m35s.jpg) · [06](refs/06_02m40s.jpg)

**Sources panel**　[PVEducation · furnace and Siemens route](https://www.pveducation.org/pvcdrom/manufacturing-si-cells/refining-silicon) · [SUMCO · pulling and wafer finishing](https://www.sumcosi.com/english/products/process/) · [Intel · Sand to Silicon, slides 3–17](https://download.intel.com/newsroom/kits/chipmaking/pdfs/Sand-to-Silicon_32nm-Version.pdf)

### 01.01　A fleck of light

`00:00–00:11`　11 s　·　**Locks** 00:02 M → 00:09 C　·　**Palette** Si O

Skim the hex floor toward a pile of quartz sand. Lock onto a translucent grain as a reflection sweeps over it. Leave the title in the shadow.

> This grain of quartz contains silicon. The trouble is, every silicon atom is bonded to oxygen. How do we free it?

**Accuracy**　Quartz is SiO₂. The grain introduces the chemistry. Industrial feedstock is selected high-purity quartz or quartzite.

### 01.02　Breaking the bond

`00:11–00:21`　10 s　·　**Locks** 00:13 X → 00:19 C　·　**Palette** T O

Match the facet to a lump of quartz between carbon electrodes. Cut the furnace wall away and follow the glowing tap stream. **Time jump** · Reduction → tapping / furnace mouth to ladle. Display the small clock marker “later” throughout the change.

> In an electric furnace, carbon takes oxygen away from silica. Molten silicon collects below, still carrying impurities.

**Accuracy**　Show the net reduction SiO₂ + 2C → Si + 2CO. Intermediate reactions and gas treatment omitted.

### 01.03　Purity

`00:21–00:33`　12 s　·　**Locks** 00:23 F → 00:31 W　·　**Palette** T Si

Follow a bright droplet into a process diagram. Condensation separates a chlorosilane stream. Track the clean outlet into a bell-shaped reactor. **Time jump** · Purification / ladle to distillation column. Display the small clock marker “later” throughout the change.

> We turn the silicon into a compound called trichlorosilane, which we can distill. That lets us separate out much smaller traces of contamination.

**Accuracy**　Siemens route via trichlorosilane. Mark the shift from liquid metal to chemical processing and the time jump.

### 01.04　Nine nines

`00:33–00:46`　13 s　·　**Locks** 00:35 W → 00:44 X　·　**Palette** Si T

Rise beside hot slim rods as a silver coating thickens. Resolve all nine nines beside a fractured rod. **Time jump** · Deposition / thin rod to thick rod. Display the small clock marker “later” throughout the change.

> Inside the reactor, silicon builds up on hot rods. Count the nines in this example. Even this clean, the rod still contains many crystals.

**Accuracy**　9N means 99.9999999% in the Intel example. Purity specifications vary. Show polycrystalline grains separately from contamination.

### 01.05　One orientation

`00:46–00:58`　12 s　·　**Locks** 00:48 X → 00:56 F　·　**Palette** Si O T

Track one fragment into a quartz crucible. A small seed touches the glowing pool, then rises with a narrow neck as the crucible rotates. **Time jump** · Crystal growth / seed to shoulder. Display the small clock marker “later” throughout the change.

> Melt the pieces again and touch the surface with a single crystal. As the seed rises, fresh silicon freezes in the same orientation.

**Accuracy**　Czochralski growth. Pull speed and temperature regulate diameter. Trace dopants can be added deliberately.

### 01.06　A cylinder of crystal

`00:58–01:11`　13 s　·　**Locks** 01:00 F → 01:09 W　·　**Palette** Si T

Ride the bright vertical reflection up the widening shoulder, as in 30. Roll to face the cylindrical body and bring parallel saw wires into focus. **Time jump** · Shaping → slicing / hoist to grinder to wire saw. Display the small clock marker “later” throughout the change.

> The neck widens into a long cylinder called an ingot. After shaping, a web of fine wires cuts it into discs.

**Accuracy**　Time compressed. Include cropping and diameter grinding in the inspection view. Allow a gap for material lost to each cut.

### 01.07　A mirror

`01:11–01:23`　12 s　·　**Locks** 01:13 W → 01:21 M　·　**Palette** Si T

Follow one disc out of the stack in 31. Lap both faces, rinse after etch, sweep a polishing pad aside and reveal the unbroken stripe. Draw a diameter caliper. **Time jump** · Finishing / abrasive lap to polishing pad. Display the small clock marker “later” throughout the change.

> Sawing leaves damage. Lapping evens the faces, etching removes damaged material, and polishing leaves a mirror. This wafer measures three hundred millimeters across.

**Accuracy**　Clean and inspect after polishing. The blank has no die pattern. Pass into the reflection with a “crystal structure” caption.

[Back to chapter list](#from-sand-to-silicon)　·　[Palette](#palette-used-in-the-beat-list)　·　[View key](#repeatable-camera-views)

## 02 One switch

**What has to move for a switch with no moving parts to turn on?**

**Visual study**　[09](refs/09_03m25s.jpg) · [12](refs/12_04m30s.jpg) · [13](refs/13_04m48s.jpg) · [cpu_14](refs/cpu_14.jpg)

**Sources panel**　[MIT 6.012 · junctions, transport and MOS](https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/pages/lecture-notes/) · [Hu et al. · US 6,413,802 B1, double gate](https://patentimages.storage.googleapis.com/pdfs/US6413802.pdf) · [Intel · 22 nm Tri-Gate introduction](https://www.intel.com/content/dam/www/public/us/en/documents/backgrounders/standards-22nm-3d-tri-gate-transistors-presentation.pdf) · [Loubet et al. · stacked nanosheets, VLSI 2017](https://research.ibm.com/publications/stacked-nanosheet-gate-all-around-transistor-to-enable-scaling-beyond-finfet) · [IBM · 2 nm research device](https://research.ibm.com/blog/2-nm-chip)

### 02.01　Beneath the reflection

`01:23–01:35`　12 s　·　**Locks** 01:25 M → 01:33 C　·　**Palette** Si

Dolly through the blank surface. Resolve a diamond cubic lattice. Orbit one silicon site until all four neighboring bonds separate in projection.

> Each silicon atom shares electrons with four neighbors. The repeating arrangement we saw growing from the seed reaches all the way down here.

**Accuracy**　Bond rods mark shared states. Surface termination and vibrations suppressed. Show the bulk below the native oxide.

### 02.02　One different atom

`01:35–01:47`　12 s　·　**Locks** 01:37 C → 01:45 X　·　**Palette** Si E

Slide to substitution sites in two adjacent samples. Replace a silicon atom with phosphorus, then boron. Let a sphere and a hollow ring separate.

> Phosphorus can supply an extra electron. Boron can leave an empty state we call a hole. Neighboring electrons can move that hole along.

**Accuracy**　At ordinary operating temperatures in the example. The dopant stays fixed in the lattice. A hole is a missing electron state.

### 02.03　Across the boundary

`01:47–01:58`　11 s　·　**Locks** 01:49 X → 01:56 F　·　**Palette** Si E

Widen to a continuous doped crystal. Let carriers diffuse and recombine near the boundary. Reveal fixed charges and an electric-field arrow.

> At the junction, electrons and holes spread across the boundary. They leave charged dopants behind. The resulting field opposes more diffusion.

**Accuracy**　Show positive ions on the n side, negative on p, field from n to p. Depletion reduces mobile charge. Net current vanishes at equilibrium.

### 02.04　The field effect

`01:58–02:09`　11 s　·　**Locks** 02:00 F → 02:07 X　·　**Palette** G F O E

Hinge a section through a planar nMOS. Hold the source at ground and raise the gate. Sweep holes back and gather electrons under the insulator.

> A thin insulator separates the gate from silicon. With enough positive gate voltage, electrons collect underneath and form a conducting channel.

**Accuracy**　Enhancement nMOS on p-type body. Voltage relative to source, body tied to source. Show inversion separately from current.

### 02.05　A path for charge

`02:09–02:20`　11 s　·　**Locks** 02:11 X → 02:18 C　·　**Palette** G F E

Track along that sheet as drain bias rises. Overlay opposing electron and conventional-current arrows. Lower the gate and fade the channel.

> Give the drain a higher voltage and electrons drift toward it. Lower the gate voltage and the channel thins away.

**Accuracy**　Small positive drain bias for this view. Leakage remains. Motion is slowed, with random motion superposed on drift.

### 02.06　Wrap the gate

`02:20–02:32`　12 s　·　**Locks** 02:22 M → 02:30 W　·　**Palette** G F O

Follow the gate outline through side-by-side historical sections. Lift one fin out of the array like 09 and turn it to the angle in 12.

> A flat gate controls the channel from above. Raise the silicon into a fin and the gate can reach around three sides.

**Accuracy**　Compare Intel 32 nm planar and 22 nm Tri-Gate generations. Node names are generation labels. The Hu double-gate patent illustrates a separate earlier geometry.

### 02.07　Release the sheets

`02:32–02:46`　14 s　·　**Locks** 02:34 W → 02:44 X　·　**Palette** G F O

Slice perpendicular to current. Separate a second device into stacked channels with gate material below, above and beside each. Rotate to the current axis for a length bracket.

> The gate surrounds each sheet. In IBM’s two nanometer research device, the gate itself was twelve nanometers long.

**Accuracy**　Use the IBM 2 nm research example. Distinguish longitudinal gate length from transverse sheet width. Line up the published microscopy inset only when reuse is cleared.

### 02.08　A change of scale

`02:46–02:58`　12 s　·　**Locks** 02:48 X → 02:56 F　·　**Palette** G F

Rack back across a virus, a cutaway mitochondrion, dust and a strand of hair. Keep the device pinned under a magnifier, then return to its gate outline.

> Even a speck of dust can dwarf the features on a chip. How do engineers choose the positions of so many tiny switches?

**Accuracy**　Use separate labeled magnifications for variable specimens. Avoid implied size ranking of viruses and whole transistors. The gate outline becomes a schematic symbol.

[Back to chapter list](#from-sand-to-silicon)　·　[Palette](#palette-used-in-the-beat-list)　·　[View key](#repeatable-camera-views)

## 03 Drawing a chip

**Who decided where that gate belongs?**

**Visual study**　[02](refs/02_00m14s.jpg) · [06](refs/06_02m40s.jpg) · [cpu_06](refs/cpu_06.jpg) · [gpu_05](refs/gpu_05.jpg)

**Sources panel**　[OpenROAD · RTL to GDS](https://openroad-flow-scripts.readthedocs.io/en/latest/tutorials/FlowTutorial.html) · [KLayout · layout versus schematic](https://www.klayout.de/doc/manual/lvs_overview.html) · [ASML · EUV and NXE optical path](https://www.asml.com/en/products/euv-lithography-systems)

[See the worked example · The four-bit ALU](#the-four-bit-alu)

### 03.01　Specify the result

`02:58–03:11`　13 s　·　**Locks** 03:00 F → 03:09 P　·　**Palette** D H

Pull the symbol onto a four-lane input diagram. Slide 0101 and 0011 onto the ports. Rotate to reveal the operation selector.

> Our small arithmetic unit has four choices. It can add, AND, OR or XOR two four-bit inputs. We keep four bits of the answer.

**Accuracy**　Unsigned modulo 16. This is a teaching block. The later CPU uses a full 32-bit datapath.

### 03.02　Write the behavior

`03:11–03:24`　13 s　·　**Locks** 03:13 P → 03:22 F　·　**Palette** D I

Lift the four Verilog cases beside the diagram. Follow the selector to the addition line and keep the two inputs visible.

> Verilog describes a circuit. Here the selector determines which result reaches the output. Changing an input can change that result without waiting for a clock.

**Accuracy**　Combinational RTL. The Verilog specifies behavior without fixing the physical gates.

### 03.03　Check the waveforms

`03:24–03:35`　11 s　·　**Locks** 03:26 F → 03:33 H　·　**Palette** D H

Track a cursor across four simulation intervals. Hold inputs steady, switch 00 → 01 → 10 → 11, and reveal 8, 1, 7, 6 in sequence.

> Five plus three gives eight. With the same inputs, AND gives one. A testbench checks every combination against the specification.

**Accuracy**　All 1,024 binary cases checked. The cursor marks observation times. Functional simulation omits physical propagation delay.

### 03.04　Synthesize

`03:35–03:45`　10 s　·　**Locks** 03:37 H → 03:43 P　·　**Palette** H Cu

Follow the plus sign into a network of gates. Highlight one wire from an adder to the output selector and dim the rest.

> Synthesis turns behavior into connected logic cells. A netlist records which pins share a connection.

**Accuracy**　Show a possible mapping. Optimizers can share logic or choose a different adder. No claim of an extracted commercial netlist.

### 03.05　Find room

`03:45–03:57`　12 s　·　**Locks** 03:47 P → 03:55 W　·　**Palette** Si Cu

Crane over the die boundary. Reserve memory, I/O and power corridors, then lower small standard cells into legal rows.

> First we reserve room for large blocks and power. Placement packs the smaller cells into rows while trying to keep related gates close.

**Accuracy**　Show the ALU in a larger host design. Fixed macros and movable cells have different constraints.

### 03.06　Route and time

`03:57–04:08`　11 s　·　**Locks** 03:59 W → 04:06 M　·　**Palette** Cu K D

Descend along a clock branch. Grow routes and vias. A late data edge misses a register window. Shorten the route, then replay the check.

> A wire takes time to charge. A result must arrive before the receiving register samples it and remain stable briefly afterward.

**Accuracy**　Setup and hold are distinct checks across corners. Recheck both after a change. The ALU itself remains combinational.

### 03.07　Two checks

`04:08–04:19`　11 s　·　**Locks** 04:10 M → 04:17 P　·　**Palette** Cu H

Track the repaired path to a narrow gap. Flash a spacer gauge, then overlay extracted connections on the intended netlist.

> A spacing check asks whether these lines can be made. A separate comparison asks whether the layout connects the intended devices.

**Accuracy**　DRC covers many geometric rules. LVS compares extracted devices and connectivity. Neither proves the original specification.

### 03.08　Write the masks

`04:19–04:32`　13 s　·　**Locks** 04:21 P → 04:30 X　·　**Palette** Si T U

Zoom into one polygon in the GDSII stream. Carry its corner through pattern correction to a writer tracing an absorber on a reflective reticle. **Time jump** · Mask writing / corrected file to reticle. Display the small clock marker “later” throughout the change.

> The finished layout goes to the mask shop. A writer turns corrected shapes into patterns on a physical mask. Follow this corner into the scanner.

**Accuracy**　Illustrative GDSII handoff. Mask preparation can split layers. Reticle writing and wafer exposure are separate operations. Mark the next shift back to wafer preparation.

[Back to chapter list](#from-sand-to-silicon)　·　[Palette](#palette-used-in-the-beat-list)　·　[View key](#repeatable-camera-views)

## 04 Inside the fab

**How can a flat pattern become a three-dimensional circuit?**

**Visual study**　[04](refs/04_02m05s.jpg) · [05](refs/05_02m25s.jpg) · [14](refs/14_05m55s.jpg) · [15](refs/15_06m00s.jpg) · [16](refs/16_06m15s.jpg) · [17](refs/17_06m25s.jpg) · [18](refs/18_06m35s.jpg) · [19](refs/19_07m10s.jpg) · [20](refs/20_07m30s.jpg) · [21](refs/21_08m25s.jpg) · [22](refs/22_10m40s.jpg) · [23](refs/23_12m00s.jpg) · [24](refs/24_12m45s.jpg) · [25](refs/25_13m55s.jpg) · [26](refs/26_15m40s.jpg) · [27](refs/27_16m10s.jpg) · [28](refs/28_18m20s.jpg) · [29](refs/29_20m05s.jpg) · [10](refs/10_03m55s.jpg) · [11](refs/11_04m10s.jpg)

**Sources panel**　[Intel · Sand to Silicon, slides 3–17](https://download.intel.com/newsroom/kits/chipmaking/pdfs/Sand-to-Silicon_32nm-Version.pdf) · [ASML · layer count and overlay](https://www.asml.com/en/technology/all-about-microchips/how-microchips-are-made) · [ASML · EUV and NXE optical path](https://www.asml.com/en/products/euv-lithography-systems) · [ASML · light and lasers](https://www.asml.com/en/technology/lithography-principles/light-and-lasers)

### 04.01　A wafer in transit

`04:32–04:44`　12 s　·　**Locks** 04:34 W → 04:42 F　·　**Palette** T Si

Withdraw from the reticle into a bright aisle. Follow an amber carrier overhead. Split the frame as in 05, wafer history at left and current tool at right. **Time jump** · Wafer transfer / ceiling carrier to load port. Display the small clock marker “later” throughout the change.

> The mask waits in the scanner. Our wafer has work to do first. A sealed carrier moves it between tools in the cleanroom.

**Accuracy**　FOUP carries wafers. Show a separate reticle handler. Time-compressed route, with no literal connection between the two carriers.

### 04.02　Grow a film

`04:44–04:55`　11 s　·　**Locks** 04:46 F → 04:53 X　·　**Palette** Si O T

Match a round load port to the wafer. Tilt through a window as an off-white layer grows at the silicon interface. Arc the first hex badge above it. **Time jump** · Oxidation / bare surface to oxide. Display the small clock marker “later” throughout the change.

> Heating silicon in oxygen can grow a layer of silicon dioxide. Some of the original silicon becomes part of that layer.

**Accuracy**　Thermal oxidation consumes silicon. Deposited oxide has a separate badge. This is one example process module.

### 04.03　Coat

`04:55–05:05`　10 s　·　**Locks** 04:57 W → 05:03 P　·　**Palette** R Si T

Swing out along the dispense arm in 22. Follow a green drop outward as the wafer spins. A small section beneath shows the film thinning. **Time jump** · Bake / spin chuck to hotplate. Display the small clock marker “later” throughout the change.

> Liquid photoresist spreads over the spinning surface. A bake drives off solvent and leaves a light-sensitive film.

**Accuracy**　Coat the round wafer, then enlarge one window. Keep the rectangular cutaway stationary. Resist is false-colored.

### 04.04　Make EUV

`05:05–05:19`　14 s　·　**Locks** 05:07 W → 05:17 X　·　**Palette** T U

Glide through frosted panels of an ASML NXE-style scanner. Freeze a tin droplet between a prepulse and main pulse, then pick up the collector reflection.

> A laser hits a tiny drop of tin twice. The hot plasma emits extreme ultraviolet light. The scanner collects light at thirteen and a half nanometers.

**Accuracy**　Source pulses are slowed. False-color EUV in high vacuum. Wavelength differs from printed linewidth and node name.

### 04.05　Reflect a pattern

`05:19–05:33`　14 s　·　**Locks** 05:21 X → 05:31 F　·　**Palette** U T R

Lean into the folded beam in 24. Trace the illuminator to the reticle and the reflected beam through projection mirrors to the scanning wafer.

> Air absorbs this light, so the beam travels in a vacuum. Mirrors carry the pattern from the reflective mask to the wafer at a quarter of its width.

**Accuracy**　NXE reduction of four per linear dimension. Mirror count and ray envelope schematic. Frame 23 supplies housing detail only. No transmissive EUV mask or lens.

### 04.06　Develop

`05:33–05:44`　11 s　·　**Locks** 05:35 F → 05:42 M　·　**Palette** R O U

Dive into the illuminated strip. Darken the exposed resist, pass a bake marker, then let developer clear those stripes. Track the original corner. **Time jump** · Development / hotplate to developer nozzle. Display the small clock marker “later” throughout the change.

> Exposure changes the resist chemistry. After baking, developer washes away the exposed parts of this positive resist. Open windows remain.

**Accuracy**　Positive-tone example. The resist pattern on the wafer and the reticle are different objects.

### 04.07　Etch

`05:44–05:56`　12 s　·　**Locks** 05:46 M → 05:54 X　·　**Palette** R O X

Turn to the section in 16. Orange streaks descend through the windows. Stop on the underlying layer, strip the remaining mask and rinse. **Time jump** · Etch → strip / plasma head to rinse. Display the small clock marker “later” throughout the change.

> A plasma removes the uncovered material. The remaining resist protects other regions. Once the pattern is transferred we can strip it away.

**Accuracy**　Illustrative directional etch. Include finite selectivity. Streaks encode trajectories rather than flames.

### 04.08　Change the silicon

`05:56–06:07`　11 s　·　**Locks** 05:58 X → 06:05 W　·　**Palette** J F R

Advance the badge rail to a separate implant step. Align a new mask over silicon, follow purple phosphorus tracks, then clear the mask for annealing. **Time jump** · Anneal / ion beam to heater. Display the small clock marker “later” throughout the change.

> Another mask selects where ions enter silicon. A later heat treatment repairs much of the damage and makes dopants electrically active.

**Accuracy**　Separate implant module with finite depth and lateral spread. Dopant type depends on region. Avoid implanting through finished copper.

### 04.09　Build the switch

`06:07–06:21`　14 s　·　**Locks** 06:09 W → 06:19 C　·　**Palette** G F O T

Replay patterned isolation, fin definition, a temporary gate, spacers and source and drain formation. Section the replacement gate and light the contacts. **Time jump** · Gate replacement / temporary gate to metal gate. Display the small clock marker “later” throughout the change.

> Several patterns cooperate to make one switch. In this example a temporary gate marks the channel while neighboring regions take shape. A final gate replaces it.

**Accuracy**　Illustrative gate-last fin process. Show insulating liner around the fin and contact separation. Integration order varies by foundry.

### 04.10　Cut trenches and vias

`06:21–06:34`　13 s　·　**Locks** 06:23 C → 06:32 M　·　**Palette** O Cu X

Climb from a contact to a patterned dielectric. Clear a short vertical opening and a long trench. Pin the contact at the bottom of both views. **Time jump** · Pattern transfer / solid film to open trench. Display the small clock marker “later” throughout the change.

> A transistor needs connections above it. The trench sets the path across this layer. A via carries the connection down to the one below.

**Accuracy**　Simplified dual damascene. Omit intermediate masks and stop layers. Local contacts can use different metals.

### 04.11　Seed and fill

`06:34–06:48`　14 s　·　**Locks** 06:36 M → 06:46 X　·　**Palette** Cu T O

Open the chamber in 25. A barrier lines the recess, then golden particles form a thin seed. Match to a plating bath as copper fills the recess. **Time jump** · Plating / sputter target to bath. Display the small clock marker “later” throughout the change.

> A thin barrier helps keep copper out of the surrounding material. A conductive seed gives electroplating a place to start. Copper grows until it covers the surface.

**Accuracy**　Sputter particles depict the seed only. Distinguish electrochemical bulk fill. The deposition method depends on aspect ratio.

### 04.12　Level the surface

`06:48–06:59`　11 s　·　**Locks** 06:50 X → 06:57 W　·　**Palette** Cu O T

Pass from excess metal to the rotating carrier and wet pad in 26. Show a synchronized upright cutaway as the high spots vanish. **Time jump** · Polishing / rough to planar copper. Display the small clock marker “later” throughout the change.

> A polishing pad and slurry remove the excess copper. Separate wires remain in the trenches, level with the surrounding surface.

**Accuracy**　CMP uses chemistry and abrasion. Mark the inset as reoriented relative to the face-down wafer. Exaggerate height for inspection.

### 04.13　Check alignment

`06:59–07:10`　11 s　·　**Locks** 07:01 W → 07:08 P　·　**Palette** T Si Cu

Carry the rinsed wafer beneath an inspection head. Lock two registration marks together while cleaning and inspection badges orbit into view. **Time jump** · Inspection / rinse head to optics. Display the small clock marker “later” throughout the change.

> The next pattern has to land in the right place. Measurements on the wafer guide corrections for later exposures.

**Accuracy**　Overlay metrology differs from defect inspection. Cleaning and sampling frequency vary. Show both as branches off the repeated loop.

### 04.14　Seventy and counting

`07:10–07:34`　24 s　·　**Locks** 07:12 P → 07:32 F　·　**Palette** Cu O T

At +0 s show one full loop. At +7 s pause the wheel for two seconds with the first layer isolated. At +9 s resume and accelerate. Show one loop at normal presentation speed before increasing the rate. Wrap the badges around the section in 19. Fire the blue burst in 28, accelerate past 70, then unfold fine local lines into broad upper routes like 10. **Time jump** · Repeated patterning / growing layer counter and shifting tool icons. Display the small clock marker “later” throughout the change.

> Now repeat, with a different pattern each time. A complex chip can have scores of patterned layers. The finest wiring sits closest to the switches.

**Accuracy**　Illustrative 70+ total patterned layers within ASML’s up-to-100 example. No claim of 70 copper levels. Separate M0–M3, upper routing and vias. Mark elapsed fab time as compressed.

[Back to chapter list](#from-sand-to-silicon)　·　[Palette](#palette-used-in-the-beat-list)　·　[View key](#repeatable-camera-views)

## 05 From die to motherboard

**How does a signal leave the die?**

**Visual study**　[01](refs/01_00m05s.jpg) · [32](refs/32_24m10s.jpg) · [cpu_02](refs/cpu_02.jpg) · [cpu_07](refs/cpu_07.jpg) · [cpu_13](refs/cpu_13.jpg) · [gpu_04](refs/gpu_04.jpg) · [gpu_06](refs/gpu_06.jpg)

**Sources panel**　[Intel · Sand to Silicon, slides 3–17](https://download.intel.com/newsroom/kits/chipmaking/pdfs/Sand-to-Silicon_32nm-Version.pdf) · [TI SPRU811A · flip chip, placement and reflow](https://www.ti.com/lit/an/spru811/spru811.pdf) · [KiCad · stackup, vias and routing](https://docs.kicad.org/9.0/en/pcbnew/pcbnew.html) · [TSMC · CoWoS interposers](https://www.tsmc.com/english/dedicatedFoundry/technology/cowos)

### 05.01　Probe the wafer

`07:34–07:44`　10 s　·　**Locks** 07:36 F → 07:42 W　·　**Palette** Si T H

Fold the accordion shut. Pull out through a die boundary until probe tips touch pads. Toggle a wafer test map, then hide it before dicing. **Time jump** · Probe / tips advance to next site. Display the small clock marker “later” throughout the change.

> Tiny probes put electrical test patterns into each die. The wafer map records which dies passed the checks.

**Accuracy**　Map symbols are test results, with position retained after singulation. Pass at probe does not guarantee final yield.

### 05.02　Separate the dies

`07:44–07:54`　10 s　·　**Locks** 07:46 W → 07:52 P　·　**Palette** Si T

Track a blade along a scribe street on dicing tape. Lift one passing die straight from the map. Show the neighboring kerf. **Time jump** · Dicing / saw to pickup tool. Display the small clock marker “later” throughout the change.

> The saw follows empty lanes between dies. A pickup tool lifts a passing die for assembly.

**Accuracy**　Representative blade process. Keep the active region intact. Test sorting and later performance binning are distinct.

### 05.03　Turn it over

`07:54–08:05`　11 s　·　**Locks** 07:56 P → 08:03 M　·　**Palette** Si Cu B

Roll with the bumped die to face the substrate. Align the corner markers. Close the gap in 32 and replace blue guides with real joints. **Time jump** · Bonding / open to joined bumps. Display the small clock marker “later” throughout the change.

> The die turns face down. Tiny bumps join its pads to a substrate that spreads the connections farther apart.

**Accuracy**　Flip-chip example with bumps formed earlier. Draw underfill and separate larger board-side solder balls. Alignment guides carry no current.

### 05.04　Remove heat and test

`08:05–08:19`　14 s　·　**Locks** 08:07 M → 08:17 X　·　**Palette** T Si B

Rise through the back of the die to the interface material and lid. Close the package, attach a test socket and sweep operating points. **Time jump** · Final test / lid to test socket. Display the small clock marker “later” throughout the change.

> A metal lid helps heat spread away from the die. Final tests check which operating conditions this package can meet. Those results help sort parts into bins.

**Accuracy**　Example lidded package. No invented speed grades. Product binning also depends on commercial decisions.

### 05.05　Draw the board

`08:19–08:30`　11 s　·　**Locks** 08:21 X → 08:28 P　·　**Palette** B Cu

Follow one package ball into a schematic net, then lay its two endpoint footprints on a green board. Fade in pad numbers before routing.

> A schematic tells us what connects. The board layout gives each package a position and each connection a physical route.

**Accuracy**　Conceptual transition to the separate board design process. Distinguish die design rules from PCB clearances.

### 05.06　Inside a board

`08:30–08:43`　13 s　·　**Locks** 08:32 P → 08:41 X　·　**Palette** B Cu O

Peel up the solder mask. Slice through a plated via and spread copper planes apart around it. Highlight an antipad and a nearby decoupling capacitor.

> A plated hole can join copper layers. A clearance keeps it away from planes it must avoid. Nearby capacitors supply quick bursts of current.

**Accuracy**　PCB core and prepreg are laminate. Use a weave to distinguish them from oxide. Highlight both power and return paths.

### 05.07　Reach memory

`08:43–08:56`　13 s　·　**Locks** 08:45 X → 08:54 M　·　**Palette** B D A

Fly beside a data trace from the controller to DRAM. Show the reference plane below it and a matched strobe pair alongside.

> The memory controller sends signals across the board. Trace geometry and the return path affect whether the receiver sees a clean signal on time.

**Accuracy**　Example parallel memory bus with single-ended data and differential strobe. Length matching alone does not ensure timing.

### 05.08　Populate the board

`08:56–09:09`　13 s　·　**Locks** 08:58 M → 09:07 W　·　**Palette** T B Cu

Ride up the placement nozzle. Follow stencil paste, pick and place, reflow and cooling. Orbit the finished motherboard and dive into a processor supply contact. **Time jump** · Assembly / nozzle to reflow oven. Display the small clock marker “later” throughout the change.

> Machines place components on solder paste. Heat melts the solder, and cooling fixes the joints. Now we can follow power into a working circuit.

**Accuracy**　Show a soldered BGA example. Install heat-sensitive extras afterward. Power remains off through assembly and inspection.

[Back to chapter list](#from-sand-to-silicon)　·　[Palette](#palette-used-in-the-beat-list)　·　[View key](#repeatable-camera-views)

## 06 Logic and memory

**How do switches add numbers and remember the result?**

**Visual study**　[09](refs/09_03m25s.jpg) · [12](refs/12_04m30s.jpg) · [cpu_05](refs/cpu_05.jpg) · [cpu_06](refs/cpu_06.jpg) · [cpu_09](refs/cpu_09.jpg)

**Sources panel**　[Computation Structures · CMOS](https://computationstructures.org/lectures/cmos/cmos.html) · [Computation Structures · carry paths](https://computationstructures.org/lectures/tradeoffs/tradeoffs.html) · [Computation Structures · state](https://computationstructures.org/lectures/sequential/sequential.html) · [Computation Structures · memory hierarchy](https://computationstructures.org/lectures/caches/caches.html)

[See the worked example · The four-bit ALU](#the-four-bit-alu)

### 06.01　Invert a voltage

`09:09–09:22`　13 s　·　**Locks** 09:11 W → 09:20 C　·　**Palette** G F H E

Descend from power rails to a pMOS above an nMOS. Raise the shared input and watch the charged output fall. Reverse the input to recharge it.

> When the input rises, the lower switch conducts and pulls the output low. Lower the input and the upper switch pulls the output high.

**Accuracy**　Static CMOS inverter with load capacitance. Electrons move from ground toward the discharging output. Indicate pMOS hole motion separately.

### 06.02　Series and parallel

`09:22–09:35`　13 s　·　**Locks** 09:24 C → 09:33 F　·　**Palette** G H

Orbit two nMOS devices into series under parallel pMOS devices. Highlight both-high. Exchange the arrangements to reveal NOR.

> In a NAND gate, both lower switches must conduct to pull the output down. In a NOR gate, either lower switch can do it.

**Accuracy**　Use complementary networks. Hold 00, 01, 10, 11 in order. NAND gives 1110 and NOR gives 1000.

### 06.03　Build with NAND

`09:35–09:48`　13 s　·　**Locks** 09:37 F → 09:46 P　·　**Palette** H Cu

Fold each four-device cluster into a NAND symbol. Tie inputs together, then tile copies into AND, OR, NOR, XOR and XNOR networks.

> Tie a NAND gate’s inputs together and it becomes an inverter. With copies of that trick we can build every Boolean function we need.

**Accuracy**　Show two tied-input inverters feeding NAND for OR. Four NANDs form XOR. These are logical equivalents, with different area and delay.

### 06.04　Half an addition

`09:48–10:00`　12 s　·　**Locks** 09:50 P → 09:58 H　·　**Palette** D H

Move the two low bits of 5 and 3 onto XOR and AND. Lift their carry one column left. Pin the rightmost sum digit.

> One plus one in binary writes a zero here and carries a one. XOR supplies the sum bit. AND supplies the carry.

**Accuracy**　Half adder has no carry input. The screen orders bits most significant on the left.

### 06.05　Make room for carry

`10:00–10:12`　12 s　·　**Locks** 10:02 H → 10:10 F　·　**Palette** D H

Slide a third bit into the next column. Open two half adders and join the carry paths at an OR gate.

> The next column has three inputs because it can receive a carry. Two half adders and an OR gate handle that extra bit.

**Accuracy**　With p = A XOR B, sum = p XOR Cin and Cout = AB OR (p AND Cin). Boolean products mean AND.

### 06.06　The ripple

`10:12–10:25`　13 s　·　**Locks** 10:14 F → 10:23 W　·　**Palette** Cu D H

Pull back to four cells. Start at the right and light the carry between columns until 0101 + 0011 settles to 1000.

> Four plus three gives seven. Change four to five, and the carry travels all the way to the eights column. Every result bit flips.

**Accuracy**　For 5 + 3 the carries out from bit zero upward are 1, 1, 1, 0. Show the previous example 4 + 3 = 7 first. Real CPUs often shorten this path.

### 06.07　Hold a state

`10:25–10:36`　11 s　·　**Locks** 10:27 W → 10:34 P　·　**Palette** H Cu

Bend two NOR outputs back into the opposite inputs. Pulse set and release it. Let the held state outlast the pulse, then reset.

> Feedback can keep a value after the input pulse ends. This latch has separate inputs to set it and clear it.

**Accuracy**　Active-high NOR SR latch. S = R = 0 holds. Mark 11 forbidden for normal operation and avoid a deterministic simultaneous release.

### 06.08　Sample an edge

`10:36–10:49`　13 s　·　**Locks** 10:38 P → 10:47 H　·　**Palette** D H K

Unroll two opposite-phase latches beside a timing strip. Pass one data transition through the pair on a rising edge. Replicate the pair into a word.

> A flip-flop captures a bit at a clock edge. A register collects several bits on the same edge and holds the word between updates.

**Accuracy**　Positive-edge example. Show setup and hold bands plus clock-to-Q delay. No ideal zero-time output change.

### 06.09　Six switches per bit

`10:49–11:01`　12 s　·　**Locks** 10:51 H → 10:59 M　·　**Palette** G H D

Turn the register diagram into a neighboring cache array. Lift a single SRAM cell and line up its schematic with the layout.

> Two inverters hold opposite values by feeding each other. Two more switches connect them to the bit lines when the row is selected.

**Accuracy**　Conventional 6T SRAM cell with four inverter transistors and two access devices. Retains state while powered. The CPU register need not use this cell.

### 06.10　A leaking store

`11:01–11:13`　12 s　·　**Locks** 11:03 M → 11:11 X　·　**Palette** G D K

Ride the bit line into a separate DRAM cutaway. Close the access transistor, plot falling charge, then pulse a sense and restore cycle. **Time jump** · Retention / falling capacitor level to refresh. Display the small clock marker “later” throughout the change.

> A DRAM cell keeps charge on a capacitor behind one switch. Charge leaks away. Refresh reads and restores the stored value in time.

**Accuracy**　1T1C example. Read shares charge with a precharged bit line and requires restoration. Compress the time before returning up the memory bus.

[Back to chapter list](#from-sand-to-silicon)　·　[Palette](#palette-used-in-the-beat-list)　·　[View key](#repeatable-camera-views)

## 07 A working core

**What tells the adder when to run?**

**Visual study**　[cpu_01](refs/cpu_01.jpg) · [cpu_05](refs/cpu_05.jpg) · [cpu_08](refs/cpu_08.jpg) · [cpu_09](refs/cpu_09.jpg) · [cpu_11](refs/cpu_11.jpg)

**Sources panel**　[Computation Structures · datapath](https://computationstructures.org/lectures/beta/beta.html) · [Computation Structures · pipeline](https://computationstructures.org/lectures/pbeta/pbeta.html) · [Computation Structures · memory hierarchy](https://computationstructures.org/lectures/caches/caches.html) · [RISC-V · RV32I](https://docs.riscv.org/reference/isa/v20260120/unpriv/rv32.html)

### 07.01　Find the core

`11:13–11:25`　12 s　·　**Locks** 11:15 X → 11:23 P　·　**Palette** A D I Cu

Follow the bus into a functional floorplan. Raise the register file, ALU, control and program counter. Route one address under the transparent lid.

> The program counter holds an instruction address. The control unit directs traffic between registers and the arithmetic unit. A clock coordinates their updates.

**Accuracy**　Teaching RV32I core. Smartphone references guide layout legibility only. Bus colors identify functions without claiming dedicated physical wires.

### 07.02　Where bytes wait

`11:25–11:39`　14 s　·　**Locks** 11:27 P → 11:37 W　·　**Palette** A I B

Pull out from a nearby cache to L2, shared L3 and external RAM. Return along a hot instruction line. Pin a tag beside its index.

> A small nearby cache can answer quickly. On a miss, a request can travel through larger caches and out to memory. A whole line comes back.

**Accuracy**　Example three-level hierarchy with separate L1 instruction and data caches. No fixed latency or universal inclusion policy.

### 07.03　Fetch

`11:39–11:50`　11 s　·　**Locks** 11:41 W → 11:48 M　·　**Palette** A I K

Follow the program counter to the L1 instruction array. A matching tag opens a line. Lift four bytes while a second address advances by four.

> The cache recognizes this address. Four bytes hold our instruction, and the next sequential address is four bytes farther along.

**Accuracy**　Aligned RV32I hit with no compressed instructions or redirect. The four-byte word is selected inside a larger cache line.

### 07.04　Decode and read

`11:50–12:01`　11 s　·　**Locks** 11:52 M → 11:59 P　·　**Palette** I D H

Separate the ADD word into funct7, rs2, rs1, funct3, rd, opcode. Sweep a single bracket over the three operation fields, then the two sources, then the destination.

> Six fields share this instruction. Three specify addition. Two select the registers to read, and one selects where to write.

**Accuracy**　Select ADD using opcode, funct3 and funct7. Register numbers differ from the values in them.

### 07.05　Execute and write

`12:01–12:14`　13 s　·　**Locks** 12:03 P → 12:12 H　·　**Palette** D K H

Open the low four columns of the adder beneath the read ports. Label the columns 8, 4, 2, 1. Send the settled result to the destination on the clock edge.

> Here are the four lowest bits of the adder. Read from the right. Each column can pass a carry to its neighbor.

**Accuracy**　At writeback select the ALU result. Keep load and store enables low. Clocked state update follows combinational settling.

### 07.06　Overlap the work

`12:14–12:27`　13 s　·　**Locks** 12:16 H → 12:25 F　·　**Palette** I K D

Widen the timing diagram to five stages. Introduce three instructions on successive edges. Pause a dependent consumer and dive into its instruction word.

> Different instructions can occupy different stages at once. A consumer may have to wait for an earlier result. Some paths can forward that result sooner.

**Accuracy**　Illustrative in-order pipeline. Use a load-use dependency for the stall. Throughput and single-instruction latency are separate quantities.

[Back to chapter list](#from-sand-to-silicon)　·　[Palette](#palette-used-in-the-beat-list)　·　[View key](#repeatable-camera-views)

## 08 Software takes the controls

**How does an expression become bytes the core can fetch?**

**Visual study**　[cpu_08](refs/cpu_08.jpg) · [cpu_12](refs/cpu_12.jpg) · [cpu_13](refs/cpu_13.jpg) · [gpu_02](refs/gpu_02.jpg)

**Sources panel**　[Clang · toolchain stages](https://clang.llvm.org/docs/Toolchain.html) · [MIT · xv6, chapters 2–5 and 7](https://pdos.csail.mit.edu/6.1810/2024/xv6/book-riscv-rev4.pdf) · [RISC-V · RV32I](https://docs.riscv.org/reference/isa/v20260120/unpriv/rv32.html)

[See the worked example · From source to a channel](#from-source-to-a-channel)

### 08.01　Read the bits

`12:27–12:39`　12 s　·　**Locks** 12:29 F → 12:37 P　·　**Palette** I D

Assemble the bytes into the six fields from 07.04. Read x11 and x10, outline the destination x10 and dock the four-column table below the C expression.

> The fields select registers eleven and ten. Register ten will also receive the answer. The four columns below show the low bits.

**Accuracy**　Disassembly alone cannot recover source. Use compiler debug locations from the known example.

### 08.02　Preprocess and parse

`12:39–12:50`　11 s　·　**Locks** 12:41 P → 12:48 F　·　**Palette** I H

Back up to the complete function. Move a cursor over the tokens and spread a syntax tree beneath the plus sign.

> The preprocessor handles directives and macros. The parser then recognizes an assignment whose right side adds two unsigned numbers.

**Accuracy**　The sample contains no macros. Show an unchanged preprocessing result. Semantic analysis resolves types.

### 08.03　An intermediate form

`12:50–13:01`　11 s　·　**Locks** 12:52 F → 12:59 H　·　**Palette** I D

Collapse the tree into typed operations. Fade redundant temporary storage while the single i32 addition remains linked to both parameters.

> The compiler translates the expression into a simpler internal language. After optimization the sum can go straight to the return value.

**Accuracy**　Show the checked optimized LLVM IR excerpt. Earlier memory operations illustrate an unoptimized lowering. No signed overflow assumption.

### 08.04　Generate and assemble

`13:01–13:13`　12 s　·　**Locks** 13:03 H → 13:11 P　·　**Palette** I A

Match rs1 to a1 and rs2 to a0. Beneath the assembly, step across the four columns from right to left, naming the carry links C1, C2 and C3. Put RET on its own line.

> The assembler packs the instruction into four bytes. In our adder, the first three carries are called C1, C2 and C3.

**Accuracy**　Inspected Clang output for RV32I. The reversed source operand order is valid because addition commutes. RET is a separate instruction.

### 08.05　Link and load

`13:13–13:25`　12 s　·　**Locks** 13:15 P → 13:23 W　·　**Palette** A I

Pull the object into a strip of code sections. A caller’s reference settles on sum. Open a memory map beside the combined executable.

> The linker resolves the caller’s reference to our function. A loader maps the program into a process so its instructions can run.

**Accuracy**　Conceptual statically linked example. The verified artifact is a relocatable object. Loading may use demand paging.

### 08.06　Translate an address

`13:25–13:38`　13 s　·　**Locks** 13:27 W → 13:36 M　·　**Palette** A D

Enter one virtual page, hold the offset steady and exchange the page number through a page-table entry. Return over a cached translation.

> A process uses virtual addresses. A page table tells the hardware where a page lives and what access is allowed. Recent translations can be cached.

**Accuracy**　Illustrative paged system. Distinguish a TLB miss from a page fault. Base RV32I alone specifies no operating system.

### 08.07　Ask the kernel

`13:38–13:50`　12 s　·　**Locks** 13:40 M → 13:48 F　·　**Palette** I A H

Trace a service request across the privilege boundary. Leave a return address suspended, then return to the user lane.

> A program can ask the kernel to perform a service. A system call transfers control to a handler, which checks the request.

**Accuracy**　Use a separate RISC-V ECALL example. The sum function makes no system call. Distinguish traps from ordinary function calls.

### 08.08　Share time

`13:50–14:02`　12 s　·　**Locks** 13:52 F → 14:00 H　·　**Palette** K I D

Mark a timer interrupt on the running lane. Save one process context, resume another, then restore the first with its cursor on the addition.

> A timer can interrupt a running task. The scheduler may choose another. Saved state lets the first task resume where it left off.

**Accuracy**　A switch is optional. Timer ticks are distinct from processor clock edges. xv6 illustrates OS concepts on RV64, separate from the RV32I object.

[Back to chapter list](#from-sand-to-silicon)　·　[Palette](#palette-used-in-the-beat-list)　·　[View key](#repeatable-camera-views)

## 09 The full trace

**What actually changes when this one line runs?**

**Visual study**　[06](refs/06_02m40s.jpg) · [07](refs/07_03m05s.jpg) · [08](refs/08_03m15s.jpg) · [09](refs/09_03m25s.jpg) · [10](refs/10_03m55s.jpg) · [12](refs/12_04m30s.jpg) · [32](refs/32_24m10s.jpg) · [cpu_06](refs/cpu_06.jpg) · [cpu_07](refs/cpu_07.jpg) · [cpu_09](refs/cpu_09.jpg) · [gpu_05](refs/gpu_05.jpg)

**Sources panel**　[RISC-V · RV32I](https://docs.riscv.org/reference/isa/v20260120/unpriv/rv32.html) · [RISC-V · ADD field encoding](https://raw.githubusercontent.com/riscv/riscv-opcodes/master/extensions/rv_i) · [Computation Structures · CMOS](https://computationstructures.org/lectures/cmos/cmos.html) · [Computation Structures · carry paths](https://computationstructures.org/lectures/tradeoffs/tradeoffs.html) · [MIT 6.012 · junctions, transport and MOS](https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/pages/lecture-notes/)

[See the worked example · From source to a channel](#from-source-to-a-channel)

**Clarity target ≥ 9.** From 09.04 through writeback, keep this locator pinned at the bottom. Reveal carries and sum cells only as they settle. The top bit here is the eights column of the visible nibble. Unsettled cells show a dash. Numbers run right to left. Never add the instruction fields to this view.

| Low four bits | 8 | 4 | 2 | 1 |
| --- | --- | --- | --- | --- |
| A | 0 | 0 | 1 | 1 |
| B | 0 | 1 | 0 | 0 → 1 |
| Incoming carry | C3 | C2 | C1 | 0 |
| Final sum | 1 | 0 | 0 | 0 |

### 09.01　One line

`14:02–14:17`　15 s　·　**Locks** 14:04 F → 14:09 C → 14:15 P　·　**Palette** D I

Leave every other line at quarter contrast. Glide under the plus sign in `x = a + b`. Fix a = 5 and b = 3 in the margin. The cursor becomes a register bracket.

> What physically changes when this line runs? Let a be five and b be three. Keep your eye on the last bit of five.

**Accuracy**　One execution of the unsigned function. Both operands already reside in registers. Display the low four bits with a zero-extension marker.

### 09.02　From plus to bytes

`14:17–14:32`　15 s　·　**Locks** 14:19 P → 14:24 C → 14:30 H　·　**Palette** I A

Push the bracket through the compiled ADD. Hinge the instruction into little-endian memory order. Keep a faint source line at the top.

> The compiler put the result in the same register that held five. Before that can happen, the machine has to fetch these four bytes.

**Accuracy**　Show 33 85 A5 00 at increasing addresses. The word reads 0x00A58533. A destination field names a future write.

### 09.03　Find the word

`14:32–14:45`　13 s　·　**Locks** 14:34 H → 14:38 C → 14:43 M　·　**Palette** A I K

Travel with the program counter along a single address route. Peel back the cache line to a selected word. Let the instruction fill the frame at the fetch boundary.

> The address picks out a cache set. A matching tag identifies the line. The selected instruction enters the pipeline.

**Accuracy**　Warm, valid L1 hit and valid translation. No speculative path, fault, memory refill or invented cache dimensions.

### 09.04　Read before writing

`14:45–15:06`　21 s　·　**Locks** 14:47 M → 14:55 C → 15:04 P　·　**Palette** I D H

Slide from the two read ports to the table. Set A to 0011. Hold the previous B bus value at 0100 until the next beat. Keep the destination outline empty. **Pinned** · four-column locator.

> Three is already at the adder. The second input is about to change. Watch the square at the far right.

**Accuracy**　The six field names stay in chapters 7 and 8. This is the previous ALU bus state before the second input arrives.

### 09.05　Choose the changing bit

`15:06–15:27`　21 s　·　**Locks** 15:08 P → 15:16 C → 15:25 W　·　**Palette** D H Cu

Only the units cell of B changes from 0 to 1. Follow its outline into the brightening wire. **Pinned** · four-column locator.

> Five arrives in place of four. Only one wire has changed. Its voltage rises.

**Accuracy**　Explicit initial condition on the ALU input bus. The register holding five did not change to create this transition. Cin at bit zero is tied low.

### 09.06　Open the carry gate

`15:27–15:48`　21 s　·　**Locks** 15:29 W → 15:37 C → 15:46 M　·　**Palette** G F H

Follow that wire to the units carry gate. Open the NAND and its inverter one at a time. Keep the units cell outlined. **Pinned** · four-column locator.

> Both inputs are high. To start the carry, this first gate has to pull its output low.

**Accuracy**　Chosen static CMOS carry circuit for bit zero. Separate XOR sum network fades to grey. This topology is exact for the illustrated branch.

### 09.07　Which switches move

`15:48–16:09`　21 s　·　**Locks** 15:50 M → 15:58 C → 16:07 X　·　**Palette** G F O H

Keep the lower path lit. First dim the upper supply switch, then follow the newly conducting path to ground. Use one callout at a time. **Pinned** · four-column locator.

> The rising voltage turns off the path to the supply. It also opens a path to ground through two switches.

**Accuracy**　Bottom nMOS A on, pMOS A off. Top nMOS B connects output to the internal node. Parallel pMOS pull-ups end off. Show switching overlap as a short interval.

### 09.08　Inside one channel

`16:09–16:30`　21 s　·　**Locks** 16:11 X → 16:19 M → 16:28 C　·　**Palette** G F O E

Enter the selected fin under the gate. Show one short electron drift arrow. Let the output voltage trace replace the arrow. **Pinned** · four-column locator.

> Electrons gather under the gate. They drift toward the charged output, bringing its voltage down.

**Accuracy**　Discharge of a capacitive node through two series devices. Individual paths are illustrative. No ballistic flight down the entire wire or electron crossing the gate oxide.

### 09.09　Carry reaches eight

`16:30–16:53`　23 s　·　**Locks** 16:32 C → 16:41 M → 16:51 W　·　**Palette** Cu D K H

As the inverter output rises, reveal this sentence one clause at a time on screen. **C1 sets, then C2, then C3, then the top sum bit settles.** At +3, +7, +11 and +15 seconds light the corresponding table cells. Finish at 1000. **Pinned** · four-column locator.

> The inverter starts the carry. C1 sets, then C2, then C3, then the top sum bit settles. That gives us eight.

**Accuracy**　C1, C2 and C3 are high. C4 is low. Show propagation before the write edge. No fixed nanosecond claim.

### 09.10　Return to the line

`16:53–17:14`　21 s　·　**Locks** 16:55 W → 17:03 C → 17:12 F　·　**Palette** D I K

Keep 1000 steady during the pullback. Follow it through the ALU to the outlined register. Fill x10 on the write edge, then replace the table with x = 8. **Pinned** · four-column locator.

> The clock edge arrives. Register ten stores eight. Now the result is available to the next instruction.

**Accuracy**　The source overlay is a debugger view. Retracing the camera does not reverse charge flow or architectural time. Follow the expression into an array of independent tasks.

[Back to chapter list](#from-sand-to-silicon)　·　[Palette](#palette-used-in-the-beat-list)　·　[View key](#repeatable-camera-views)

## 10 Parallel arithmetic

**What changes when we need a million answers?**

**Visual study**　[gpu_03](refs/gpu_03.jpg) · [gpu_04](refs/gpu_04.jpg) · [gpu_05](refs/gpu_05.jpg) · [gpu_06](refs/gpu_06.jpg) · [gpu_08](refs/gpu_08.jpg) · [gpu_11](refs/gpu_11.jpg) · [gpu_12](refs/gpu_12.jpg)

**Sources panel**　[NVIDIA · GH100 architecture](https://developer.nvidia.com/blog/nvidia-hopper-architecture-in-depth/) · [NVIDIA · H100 SXM specifications](https://www.nvidia.com/en-us/data-center/h100/) · [CUDA guide · SIMT and matrix operations](https://docs.nvidia.com/cuda/archive/12.6.0/cuda-c-programming-guide/index.html) · [TSMC · CoWoS interposers](https://www.tsmc.com/english/dedicatedFoundry/technology/cowos) · [Triton · tiled matrix multiply](https://triton-lang.org/main/getting-started/tutorials/03-matrix-multiplication.html)

[See the worked example · From a tile to a token](#from-a-tile-to-a-token)

### 10.01　Independent work

`17:14–17:29`　15 s　·　**Locks** 17:16 F → 17:27 W　·　**Palette** D V

Fan the array into identical rows. Keep a serial dependency chain beside it while the camera enters the parallel rows.

> One calculation may need the answer to the previous one. Many other calculations can start together. A GPU devotes much of its silicon to that second kind of work.

**Accuracy**　Show work with equal operations. CPU vector units and multicore parallelism exist too. No universal speedup.

### 10.02　Find the lanes

`17:29–17:41`　12 s　·　**Locks** 17:31 W → 17:39 P　·　**Palette** Si T B

Raise the cooler as in gpu_06. Match the package silhouette to a labeled accelerator example. Lift one streaming multiprocessor from the die map.

> The H100 has eighty billion transistors. Its arithmetic lanes work in groups called streaming multiprocessors.

**Accuracy**　GH100, 814 mm². SXM5 configuration has 132 SMs and 16,896 FP32 CUDA cores. Do not depict the consumer reference card as an H100 or equate a CUDA core to a CPU.

### 10.03　SIMD and SIMT

`17:41–17:53`　12 s　·　**Locks** 17:43 P → 17:51 F　·　**Palette** D I H

Sweep across a vector operation, then pull back to a warp of 32 numbered thread tiles. Raise an active mask as lanes take different branches.

> A vector instruction works on several values. NVIDIA groups individual threads into warps of thirty-two. Different paths can leave some lanes waiting.

**Accuracy**　Distinguish SIMD vector lanes from SIMT threads. Show a divergent branch with masked execution. Warp width does not guarantee one-cycle completion.

### 10.04　One matrix tile

`17:53–18:08`　15 s　·　**Locks** 17:55 F → 18:06 H　·　**Palette** V D

Turn a row toward a column. Lift their four products, reduce them into a single cell and add the existing entry. Expand to all sixteen outputs together.

> A tensor core accelerates a multiply and accumulate on matrices. Each answer here starts with a row meeting a column. Add the old value and the tile is updated.

**Accuracy**　4 × 4 teaching tile for D = AB + C. MMA shapes depend on type and architecture. One mathematical operation need not retire in one clock.

### 10.05　Where the numbers live

`18:08–18:22`　14 s　·　**Locks** 18:10 H → 18:20 W　·　**Palette** Si Cu B D

Travel backward along a tile load. Section an interposer and lift one HBM stack beside the compute die. Follow vertical connections through the stack.

> Stacked memory sits beside the processor. This version of the H100 can move up to 3.35 terabytes per second.

**Accuracy**　80 GB SXM specification, peak memory bandwidth. HBM dies stack above one another beside the GPU. Do not substitute the NVL bandwidth.

### 10.06　Waiting for data

`18:22–18:35`　13 s　·　**Locks** 18:24 W → 18:33 M　·　**Palette** D V K

Track a weight tile from HBM to on-chip storage. Pause an empty arithmetic lane, then replay with one loaded tile feeding several output rows. Enter a row of text.

> Arithmetic units can run out of work while they wait for bytes. Reusing a tile on chip gives each transfer more useful work to do.

**Accuracy**　Compare the same workload. Small-batch decode can be bandwidth-bound. Large batches and other kernels may be compute-bound. No fabricated utilization meter.

[Back to chapter list](#from-sand-to-silicon)　·　[Palette](#palette-used-in-the-beat-list)　·　[View key](#repeatable-camera-views)

## 11 The next token

**How can repeated arithmetic put a word on screen?**

**Visual study**　[gpu_01](refs/gpu_01.jpg) · [gpu_10](refs/gpu_10.jpg) · [gpu_11](refs/gpu_11.jpg) · [gpu_12](refs/gpu_12.jpg) · [gpu_14](refs/gpu_14.jpg) · [cpu_12](refs/cpu_12.jpg) · [31](refs/31_22m35s.jpg) · [30](refs/30_22m32s.jpg)

**Sources panel**　[Hugging Face · tokenizers](https://huggingface.co/docs/transformers/en/tokenizer_summary) · [Vaswani et al. · attention and feed-forward layers](https://arxiv.org/pdf/1706.03762) · [Dao et al. · FlashAttention and memory traffic](https://arxiv.org/pdf/2205.14135) · [Hugging Face · KV caching](https://huggingface.co/docs/transformers/en/cache_explanation) · [Hugging Face · sampling](https://huggingface.co/docs/transformers/en/generation_strategies)

[See the worked example · From a tile to a token](#from-a-tile-to-a-token)

### 11.01　Turn text into IDs

`18:35–18:46`　11 s　·　**Locks** 18:37 M → 18:44 F　·　**Palette** I V

Resolve the text “A grain of” above three indexed tiles. Show leading spaces with visible boundary marks. Match the final ID to a highlighted table row.

> A tokenizer breaks text into pieces and gives each piece a number. A space can be part of the next piece.

**Accuracy**　Small explicit vocabulary in the worked examples. Token IDs are indices. Exact splits depend on the tokenizer.

### 11.02　Give each piece a vector

`18:46–18:58`　12 s　·　**Locks** 18:48 F → 18:56 P　·　**Palette** V D

Lift embedding rows into a point cloud. Let the position marker move independently of token identity. Return each point to a row of cells.

> Each number selects a learned list of values called an embedding. The model also needs information about the order of the pieces.

**Accuracy**　Projection to three dimensions loses information. Add sinusoidal position vectors as in the original Transformer. Distances in the projection are qualitative.

### 11.03　Three projections

`18:58–19:14`　16 s　·　**Locks** 19:00 P → 19:12 H　·　**Palette** V D

Carry the three rows through weight tiles marked Q, K and V. Separate the final query from the earlier keys, leaving values underneath. **Persistent tag** · `toy example`.

> From each row the model computes a query, a key and a value. The last query compares with the available keys to decide how much information to draw from each position.

**Accuracy**　One causal self-attention head. Show learned projections of hidden states and scaled dot products. No access to future positions.

### 11.04　Mix the values

`19:14–19:26`　12 s　·　**Locks** 19:16 H → 19:24 F　·　**Palette** V H

Draw the causal triangle. Convert the last row of scores into three widths. Move a weighted copy of each value into one new vector. **Persistent tag** · `toy example`.

> Softmax turns the scores into weights that sum to one. Those weights control how much of each value goes into the mixture.

**Accuracy**　Show ¼, ½, ¼ from illustrative scaled scores 0, ln 2, 0. Attention weight alone does not explain a prediction.

### 11.05　A block and its neighbors

`19:26–19:38`　12 s　·　**Locks** 19:28 F → 19:36 W　·　**Palette** V Cu

Follow the mixture through head concatenation and output projection. Add the skip path. Bend a second path through a widening and narrowing MLP. Stack the blocks. **Persistent tag** · `toy example`.

> Attention moves information between positions. A feed-forward network then transforms each position separately. A shortcut adds the update back to the running representation.

**Accuracy**　Pre-normalized decoder example. Show normalization before each sublayer, activation between linear maps and both residual adds. Block count is illustrative.

### 11.06　How weights change

`19:38–19:50`　12 s　·　**Locks** 19:40 W → 19:48 P　·　**Palette** V K

Orbit backward to a training example with the known next token uncovered. Trace prediction error through one weight. Show a noisy loss curve over many updates. **Time jump** · Training / step counter and changing weights. Display the small clock marker “later” throughout the change. **Persistent tag** · `toy example`.

> During training we know which token came next. A loss measures how surprising it was. Gradients guide small changes to the weights.

**Accuracy**　Next-token cross-entropy and an optimizer step. Average loss can fall while individual steps rise. Exit training mode visibly and freeze weights for inference.

### 11.07　A forward pass

`19:50–20:03`　13 s　·　**Locks** 19:52 P → 20:01 M　·　**Palette** V D Si

Slide through the last prompt row into a matrix product. Show HBM weights arriving beside activations. Follow a tile through tensor cores and back to a residual stream. **Persistent tag** · `toy example`.

> During generation the learned weights stay fixed. Matrix operations turn the prompt into new hidden states. The final state helps predict what comes next.

**Accuracy**　Illustrate prefill followed by decode. Tiled operations may fuse. Normalization, softmax and sampling use other work as well. No claim all weights cross HBM per operation.

### 11.08　Reuse the past

`20:03–20:15`　12 s　·　**Locks** 20:05 M → 20:13 X　·　**Palette** V A

Move beside a stack of per-layer key and value rows. Append the current position, then illuminate its query reading the retained rows. **Persistent tag** · `toy example`.

> For each layer we can keep earlier keys and values. When another token enters, its query can use those rows without rebuilding them.

**Accuracy**　Causal inference with an expanding cache. No future keys. Distinguish cached activations from model parameters and CPU cache lines.

### 11.09　A distribution

`20:15–20:27`　12 s　·　**Locks** 20:17 X → 20:25 F　·　**Palette** V D

Rise through final normalization into the vocabulary projection. Squeeze the example logits into a probability strip. Keep the sentence directly above it. **Persistent tag** · `toy example`.

> The model gives each possible next token a score. A second use of softmax turns those scores into probabilities over the vocabulary.

**Accuracy**　Full four-token toy distribution, temperature one. These are worked numbers, separate from the attention weights and from any real model output.

### 11.10　The next token

`20:27–20:40`　13 s　·　**Locks** 20:29 F → 20:38 H　·　**Palette** V H

Place the cursor at 0.625 and raise “ sand” into the phrase. Keep the tag until the pullback begins. **Persistent tag** · `toy example`.

> This distribution is illustrative, not a real model’s prediction. Our draw selects sand. The phrase reads “A grain of sand.”

**Accuracy**　A reproducible categorical draw in the worked example. Append the sampled ID to the input for the next pass. Do not add it to the KV cache before evaluation.

### 11.11　Back to the grain

`20:40–21:01`　21 s　·　**Locks** 20:42 H → 20:59 M　·　**Palette** V D Cu Si

Pull through token, vector, block, GPU, program, instruction, core, logic, fin, metal, die, wafer and ingot. The white highlight lands on the opening grain. Settle on the original pile. **Time jump** · Recap / die to ingot to sand. Display the small clock marker “later” throughout the change.

> The last word names the material where we started. Under that word are numbers, switching voltages and a crystal we learned how to shape.

**Accuracy**　A visual recap across abstraction levels and earlier manufacturing stages. Use the stored path in reverse with time moving forward. Leave the final reflection breathing for three seconds.

[Back to chapter list](#from-sand-to-silicon)　·　[Palette](#palette-used-in-the-beat-list)　·　[View key](#repeatable-camera-views)

## Worked examples

### The four-bit ALU

Use this exact Verilog in chapter 3. The diagram in chapter 6 opens just the add path. The four-bit output discards a fifth carry.

```verilog
module alu4(input [3:0] a, b, input [1:0] op, output reg [3:0] y);
  always @* begin
    case (op)
      2'b00: y = a + b;
      2'b01: y = a & b;
      2'b10: y = a | b;
      2'b11: y = a ^ b;
      default: y = 4'bxxxx;
    endcase
  end
endmodule
```

For inputs 5 and 3 the traces show **8, 1, 7, 6** for operations 00 through 11. These are four separate tests. With both inputs ranging from 0 to 15, the complete binary sweep covers 16 × 16 × 4 = 1,024 cases.

### From source to a channel

The expression below is the entire example in chapters 8 and 9. The 32-bit CPU has a separate implementation from the four-bit demonstration. Its bottom four columns perform the same arithmetic.

```c
unsigned sum(unsigned a, unsigned b) {
    unsigned x;
    x = a + b;
    return x;
}
```

| Level | Pin to the image |
| --- | --- |
| Optimized LLVM IR | `%3 = add i32 %1, %0` and `ret i32 %3` |
| Assembly | `add a0, a1, a0` then `ret`. The ABI names a0 and a1 denote x10 and x11. |
| Object bytes | `33 85 A5 00` followed by `67 80 00 00`. Only the first four bytes encode ADD. |
| ADD fields, most significant first | `0000000 01010 01011 000 01010 0110011` = `0x00A58533`. Read as funct7, rs2, rs1, funct3, rd, opcode. |
| Control at execute | ALU = ADD, operand B from register, branch = 0, memory read = 0, memory write = 0. Writeback selects ALU, destination x10, write enable = 1. |
| Sample | x11 = 3, x10 = 5 at read. After writeback x10 = 8, x11 = 3. |

**The physical close-up.** Choose the bit-zero carry implementation C1 = AND(A₀,B₀) = NOT(NAND(A₀,B₀)). A₀ is already high. B₀ rises. Let Y be the internal NAND output and N the node between the series nMOS devices. Tie the pMOS bodies to supply and nMOS bodies to ground in the circuit diagram.

| Device or node | Before | Settled |
| --- | --- | --- |
| pMOS A from supply to Y | off | off |
| pMOS B from supply to Y | on | off |
| nMOS B between Y and N | off | on |
| nMOS A between N and ground | on | on |
| Y, carrying output capacitance | high | low |
| Inverter pMOS / nMOS | off / on | on / off |
| C1 | low | high |

| Column from right | A | B | Carry in | Sum | Carry out |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 0 | 1 | 1 | 0 | 0 | 1 |
| 1 | 1 | 0 | 1 | 0 | 1 |
| 2 | 0 | 1 | 1 | 0 | 1 |
| 3 | 0 | 0 | 1 | 1 | 0 |

The core, initial bus state and static CMOS circuit are explicit teaching choices. The compiler and ISA establish the instruction and its effect. They do not identify a vendor’s transistor layout. The camera follows causally related changes at successive scales. It never follows a single electron from software to hardware.

### From a tile to a token

- **Matrix arithmetic.** For D = AB + C, take row [1, 2, 0, 1] and column [2, 1, 3, 0]ᵀ with C₀₀ = 4. Show D₀₀ = 2 + 2 + 0 + 0 + 4 = 8. Each of the 16 output cells of the 4 × 4 example has its own four-term dot product.
- **Attention.** For a single head use softmax(QKᵀ / √dₖ + causal mask)V. At the last prompt position the worked scores [0, ln 2, 0] give [¼, ½, ¼]. Values [2, 0], [0, 2], [2, 0] mix to [1, 1]. The actual implementation can tile this computation without materializing the whole score matrix.
- **Next-token sampling.** Use the entire four-entry teaching vocabulary below. The prompt IDs are [0, 1, 2]. The visible ␠ marks a leading space. Exponentiating the chosen logits gives weights [1, 1, 1, 5]. At temperature 1 the draw 0.625 lands inside the final interval. Intervals include the left endpoint and exclude the right.

| ID | Piece | Logit | Probability | Sampling interval |
| ---: | --- | ---: | ---: | --- |
| 0 | `A` | 0 | 0.125 | [0, 0.125) |
| 1 | `␠grain` | 0 | 0.125 | [0.125, 0.25) |
| 2 | `␠of` | 0 | 0.125 | [0.25, 0.375) |
| 3 | `␠sand` | ln 5 | 0.625 | [0.375, 1) |

Keep **worked example** visible. The tile, attention calculation and vocabulary distribution are three small, separately specified illustrations. The logits are chosen for arithmetic clarity. They are not recorded predictions from a trained language model.
