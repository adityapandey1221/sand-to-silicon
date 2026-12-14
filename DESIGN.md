# From sand to Paris

**Storyboard for review** · 18 sections · 206 scenes · 429 fixed views · 44:04 at the suggested reading pace

**What is the capital of France?** A thumb presses Enter. Three dots pulse once. We leave the answer hanging while we learn how to make one electrical decision and how to combine billions of them. The same phone, question and unfinished pulse return for the final descent. The answer arrives a piece at a time. Only then does the glass dissolve into the sand we started with.

[Scene index](#scene-index) · [How to read a scene](#how-to-read-a-scene) · [One addition](#one-addition) · [TinyQV source and layout](#the-real-chip) · [The Paris calculation](#the-paris-replay) · [Build and review order](#build-and-review-order) · [Reference frames](REFS.md)

This replaces the earlier storyboard and narration plan. It describes the proposed experience. The [previous release](https://github.com/adityapandey1221/sand-to-silicon/tree/82328a68045cd99b003e5bd55323fbd6e603e6b7) remains available for comparison.

## Scene index

Each question opens its section in the reader’s own words. Show the problem visually before the first explanation. The questions in the last column below are the opening lines, followed by the scene sentences. Do not stack them. The time column is a reference for the camera and voice pass. A reader can stop anywhere.

| Section | Start | Scenes | Opening question |
| --- | ---: | ---: | --- |
| [01 The hook](#01-the-hook) | 00:00 | 5 | What happens in the gap between pressing Enter and seeing a reply? |
| [02 Electricity](#02-electricity) | 01:02 | 10 | What has to happen for a lamp to light? |
| [03 Bits](#03-bits) | 03:00 | 9 | How can the same lamp stand for a number, a letter or a picture? |
| [04 Sand to wafer](#04-sand-to-wafer) | 04:51 | 10 | How can a rough rock give us a surface for tiny, repeatable switches? |
| [05 Semiconductors](#05-semiconductors) | 06:58 | 8 | How can we choose where charge will move inside one crystal? |
| [06 The transistor](#06-the-transistor) | 08:37 | 9 | How can one electrical signal control another without moving a lever? |
| [07 Logic gates](#07-logic-gates) | 10:28 | 9 | How can switches test a condition and produce a reliable answer? |
| [08 Adders](#08-adders) | 12:20 | 9 | How do switches add numbers too large for a single bulb? |
| [09 Memory](#09-memory) | 14:21 | 11 | How can we keep eight after the inputs have gone away? |
| [10 The CPU](#10-the-cpu) | 16:35 | 11 | Who chooses the inputs and decides when the answer is safe to save? |
| [11 Making the chip](#11-making-the-chip) | 18:54 | 21 | How do we turn a working diagram into physical switches and wires? |
| [12 Software](#12-software) | 23:17 | 11 | How does a line someone writes cause a particular wire to change? |
| [13 Text as numbers](#13-text-as-numbers) | 25:58 | 7 | How should a computer break our question into pieces it can reuse? |
| [14 Vectors, matrices and GPUs](#14-vectors-matrices-and-gpus) | 27:24 | 13 | How can we compare many clues at once? |
| [15 Neural networks](#15-neural-networks) | 30:02 | 12 | Who chooses the numbers a useful calculation needs? |
| [16 Language models](#16-language-models) | 32:31 | 30 | How can a network use earlier text to predict the next piece? |
| [17 The data center](#17-the-data-center) | 39:06 | 9 | Where can all those numbers fit and how does the question reach them? |
| [18 The finale](#18-the-finale) | 41:00 | 12 | Can you explain what happened when you pressed Enter? |

## How to read a scene

**Show, name, test.** Lead with an observable change. A lit lamp goes dark when a contact lifts. Let the viewer see that opening first, then name the effect with the one sentence in the quotation. Give the object, the sentence and the control the same point of focus. The scene headings, technical notes and review questions are production directions. Reveal a technical label only after its referent is visible. If a learner must open Sources to follow the main argument, split the scene.

**The two examples.** Carry the five and three trays into the paper addition, a remembered eight, a CPU instruction, a physical design example and finally the software that requested the addition. Keep `x = a + b` in a small margin locator from 08 through 12. At 13 restore the **exact** frozen question. Keep a small chip of that sentence visible through the math and practice scenes, then return the same seven input pieces to the model. Preserve spaces, capitalization and punctuation. From the first model score until the end of inference, keep **Toy example · illustrative probabilities** visible, including during zooms.

### The reading surface

- Use a real document with eighteen addressable sections, normal native scroll height and a shared sticky stage. Drive a reversible camera timeline from each section’s measured top, bottom and the current page offset. Each section pins while its scenes play. A range of scroll positions maps to a range of motion within each scene. No intercepted wheel deltas, automatic slide changes, mandatory clicks, scroll snapping or invisible timers that advance the story.
- Size each scene’s track from its review duration, starting around one viewport per ten reference seconds. Reserve a quiet region after a reveal. On resize, font load or phone rotation, recover the same scene ID and fraction. Browser Back restores position. Page Up, Page Down, scrollbar dragging, touch and a trackpad must all reach every frame. The jump menu lists all eighteen section questions. **Zoom in a level** and **Back** navigate to real in-page anchors.
- The ladder order is **Sand → Silicon → Transistor → Gate → Adder → Memory → CPU → Chip → Software → Tokens → GPU → Model → Data center**. Start with unlit marks at the freeze. Mark Sand at the hand. Electricity and Bits use small named substeps on this first rung. Map the other sections to the headings below. Keep the current rung bright with a pointer, the visited path visible and future marks subdued. Reveal names as their pictures appear. On phones retain all thirteen marks plus the current name. The finale revisits rungs in camera order. Highlight the earlier picture for one to two seconds at each change.
- Keep a ruler visible beside the ladder. In physical scenes it measures length at the selected point in the active view. Project two points separated in the camera’s horizontal direction at that depth, select a readable 1, 2 or 5 × 10ⁿ interval and update continuously through m, cm, mm, µm and nm. Tie calipers to named endpoints. On an oblique plane use the local tangent and say what is measured. In split views give each magnification a ruler. Mark approximate dimensions, schematic distances and stretched heights. A purely abstract view retains the ruler slot with a real unit such as **4 bits**, **1 cycle**, **7 tokens** or **1 grid step** and the label **diagram**. Never imply that attention has a physical length.
- The default scroll path demonstrates every result even without input. Pause at any point to change a variable. A slider updates the neighboring diagram immediately. Orbit, hover, tap and keyboard focus expose parts. Reserve vertical touch for scrolling, with horizontal controls and explicit accessible alternatives to dragging. Let text fields retain typing and selection. Give every widget a reset and a visible readout. Preserve edited values on reverse scroll. Bind linked scenes to the same state and label deliberate switches to the canonical replay. Clear the alternate example only on reset.
- An optional **Sources and simplifications** panel exposes the current note, definitions and cited examples. A small **Simplified**, **Analogy**, **Time compressed**, **Measured layout** or **Toy example** marker stays on the relevant view. Do not place essential explanations only in hover text. Reduced motion uses matched landmarks and short fades, identical controls, captions and reading order. Keep a text transcript and deterministic keyboard equivalents. No question or name leaves the browser in this demonstration.

### The visual system

Keep the [production brief](PROMPT.md) for material, camera and lighting details. The section order, interaction and review stops here take precedence. Use the approved wafer study for the lighting rig. Reference footage guides framing and timing only.

| What the viewer sees | Fixed meaning and treatment |
| --- | --- |
| Material and light | Slate hex floor #0D0F12, soft contact shadows, broad key, cool rim #80D8FF, beveled edges and a dark falloff. Realistic roughness before bloom. For cleanrooms use high-key 5500 K strips, matte shells and amber carriers. Keep reference images internal. |
| Charge | Electrons are cyan #24E6FF dots with minus signs on inspection. Holes are hollow pink #F690B9 rings. White fronts show an electrical disturbance, separate from charge drift. |
| Logic | **1** is orange #FF962F on a solid lit line. **0** is dim grey #57616D on a thin line with a readable numeral. Unsettled is a dashed outline and a dash. Clock edges use yellow #FFDB57 ticks. Gates retain their labels at every scale. |
| Doping and fabrication | N type #227E79 with dotted texture, P type #A34F75 with hatching. Body material near-black silicon, copper #C87A3E, oxide #E3DAC9, terracotta gate #B84328, green resist #4EA863. Show nature and type separately at cut surfaces. |
| Paths | Address chevrons green, instruction ribbons violet, data squares white. The bits inside obey the orange and grey rule. Use named, directional arrows. Circuit junctions have dots. |
| Math | Black plane with fine ticks. Color follows a value between positions. Use blue and gold for row and column brackets, signs and lengths for numbers. Preserve the source row while a copy moves. Red triangles and blue circles identify training examples independently of bit values. |
| Model | One outline for the current position, thicker arcs for larger shares, thin ghost of the previous total. Separate attention over **positions** from probabilities over **next pieces**. Avoid a mark suggesting a single neuron contains Paris. |

**Motion and continuity.** Frame the contact, facet or cell carried into the next scene at the same projected position while the surroundings change. Preserve a small overview window through a deep zoom. Match exposure and velocity across anchors. Use a short radial streak only in the middle of a scale transition. Hold one main label and at most two context labels. On physical shots use camera parallax and real geometry. Sand, fab, layout and data-center travel may use original Blender renders at explicitly indexed positions if necessary. Controls, probes, circuit paths, learning and model calculations remain live. Do not flatten an orbit into a warped image.

**Three clocks.** The chat waits at Enter. Manufacturing and training are earlier work. Execution resumes in the finale. At every compressed transition change the tool or object in frame, show a stage verb and advance a small clock marked **later**, **hours pass**, **weeks compressed** or an explicit step count. Use an illustrative value only with that label. Hold the first complete process loop at reading speed and pause two seconds before accelerating. A slow-motion carrier view says **motion slowed**. Reader time has no bearing on device latency.

### Camera and timing key

Each scene below specifies an absolute start, duration and two or three fixed timestamps. The first lock targets the first named object, the last targets the result and any middle lock targets the operation between them. Each time value identifies a unique camera and state when paired with its scene ID. A repeated front view means the camera holds its frame as the contents move.

| Code | View | Azimuth | Elevation | Distance in target radii |
| --- | --- | ---: | ---: | ---: |
| W | Wide context | 35° | 31° | 4.8 |
| M | Surface skim | −26° | 13° | 3.7 |
| C | Close component | −38° | 24° | 3.5 |
| X | Cutaway | 12° | 9° | 3.9 |
| H | High oblique | 24° | 49° | 4.0 |
| P | Plan | 0° | 87° | 4.2 |
| F | Front diagram | 0° | 0° | Orthographic, 12% margin |

Local Y is up and +Z is front. Use a 36° vertical field of view, zero roll and the selected object’s bounding sphere. For F, fill the diagram’s allotted safe area. The last target becomes the next entry anchor. Fit smooth position, orientation and logarithmic scale through the locks. Use local origins for very small distances. The finale’s traveling insets use the indicated framing inside a single unbroken outer camera move. No cut to a full-screen diagram on the way back.

The opening question for each section gets its own lead-in included in the first scene’s duration. The quoted lines double as scratch narration. The shot list gives conservative spoken-word counts including the opening question on first scenes. Expand numbers and initials for the read. At 140 words a minute, leave at least two seconds to settle after the line, three at the final hand. Extra time goes to the action before the line or between successive demonstrations. The carry sentence follows the four staged changes clause by clause. Keep the opening promise and invitation on separate beats. For timing, read 256 as “two hundred and fifty six”, 2.7 as “two point seven”, RAM and ASCII as single words and CPU, GPU, ALU and ID as initials. Keep extra demos silent. If a recorded line overruns, simplify it or extend the track and re-lock the views.

### Reference key

The bare numbers in each section refer to [the 32 supplied Branch fabrication frames](REFS.md#microchips). CPU and GPU numbers refer to the [smartphone](REFS.md#smartphone-cpus) and [graphics card](REFS.md#graphics-cards) sets. Use these for light, grouping and framing. Use the linked technical material for claims. Use the named interactive and film references to judge timing, visibility and manipulation. Each scene inherits the references and visual codes for its section. The new layout, circuit paths, math drawings and chat are original.

## 01 The hook

**Open with** “What happens in the gap between pressing Enter and seeing a reply?”

**Ladder** · Sand

**Camera route** · phone → glass → one quartz grain

**References** · [Apple product motion](https://www.apple.com/iphone/) · [Ciechanowski](https://ciechanow.ski/) · CPU 08, 14 for screen to detail

**Explain it back** · Where did we pause, and which things must already exist at that moment?

### 01.01 · The question

`00:00–00:18` · 18 s · 26 words (12 opening + 14 line) · **Locks** `00:01 W` → `00:16 F`

A phone in a pool of light fills the frame until only the empty chat and blinking cursor remain.

> For a moment, the screen gives us no hint of the work behind it.

**Try** · Drag the caret to rewind typing.

**Accuracy** · Use a local staged conversation with no live request.

### 01.02 · Press Enter

`00:18–00:28` · 10 s · 6 words · **Locks** `00:19 F` → `00:26 F`

Type **What is the capital of France?** into the field, depress Enter, move the bubble up and send three dots through one pulse.

> What is the capital of France?

**Try** · Type the last word or press Enter to preview the same state.

**Accuracy** · The question itself is the only line and the default path types it automatically.

### 01.03 · Freeze the dots

`00:28–00:40` · 12 s · 13 words · **Locks** `00:29 F` → `00:38 C`

Enlarge the middle dot until its bright squares become visible and freeze the other two in a corner inset.

> In the next second, billions of tiny switches will flip to answer this.

**Try** · Drag a magnifier over the dot.

**Accuracy** · Opening scale cue in a representative scenario, with no timing guarantee or measured event count. Dots indicate waiting.

### 01.04 · An empty ladder

`00:40–00:50` · 10 s · 8 words · **Locks** `00:41 C` → `00:48 M`

Keep the frozen dot overhead as thirteen unlit marks appear and its squares loosen into glints on grains.

> Let’s build every one of them from sand.

**Try** · Slide the glass reflection aside and restore it.

**Accuracy** · A visual invitation to build the principle of the switch. This is a rewind to before the question.

### 01.05 · Catch the grains

`00:50–01:02` · 12 s · 13 words · **Locks** `00:51 M` → `01:00 W`

The glints fall in shallow arcs, collide and settle in a cupped hand above the hex floor. Light Sand and match a reflection to a lamp.

> How can something in your hand become a switch with no moving parts?

**Try** · Tilt the hand and roll the same pale grain into the light.

**Accuracy** · Use a recorded reversible particle path with fixed seed. Pixels turning to sand is a visual rhyme.

## 02 Electricity

**Open with** “What has to happen for a lamp to light?”

**Ladder** · Sand

**Camera route** · lamp → wire → atoms → whole loop

**References** · [OpenStax · current and resistance](https://openstax.org/books/physics/pages/19-1-ohms-law) · [PhET circuit kit](https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc) · [Falstad](https://www.falstad.com/circuit/) · [visual reference](https://www.youtube.com/watch?v=3KePcASD0NQ) · [water analogy](https://learn.sparkfun.com/tutorials/voltage-current-resistance-and-ohms-law/all)

**Explain it back** · What is already in the wire, what reaches the bulb quickly and why does a gap stop sustained flow?

### 02.01 · A lamp and a gap

`01:02–01:18` · 16 s · 23 words (9 opening + 14 line) · **Locks** `01:03 W` → `01:16 M`

Match the glint to an unlit bulb beside a battery. Touch a loose wire to its terminal, then lift it.

> Even a tiny gap in this wire is enough to turn off the lamp.

**Try** · Drag the loose end to either side of the gap.

**Accuracy** · Low-voltage direct-current example throughout this section.

### 02.02 · Inside matter

`01:18–01:30` · 12 s · 13 words · **Locks** `01:19 M` → `01:28 C`

Take two successive bites out of the copper surface until repeating centers and soft outer clouds fill the screen.

> Zoom in far enough and you find the tiny building blocks called atoms.

**Try** · Rotate the cutaway to separate overlapping centers.

**Accuracy** · The clouds depict possible locations and the centers are enlarged.

### 02.03 · A movable charge

`01:30–01:41` · 11 s · 10 words · **Locks** `01:31 C` → `01:39 X`

Keep a positive center still and tag one negative speck in the cloud. Two matching signs repel and opposite signs pull together.

> An electron carries a tiny amount of negative electric charge.

**Try** · Bring a positive marker closer and see the direction of the pull.

**Accuracy** · Force arrows are qualitative. Avoid planetary orbits.

### 02.04 · Two materials

`01:41–01:53` · 12 s · 12 words · **Locks** `01:42 X` → `01:51 H`

Set a penny-colored strip beside clear glass and apply the same push to both. Cyan specks drift across many copper sites while glass clouds shift locally.

> Copper lets charge move through it much more easily than glass does.

**Try** · Swap either sample into the lamp gap.

**Accuracy** · Metal electrons occupy shared states. Glass polarizes and normally leaks very little.

### 02.05 · Give the flow a reason

`01:53–02:05` · 12 s · 13 words · **Locks** `01:54 H` → `02:03 F`

Open a cutaway pump and a clear pipe beside the battery and wire. Full pipes and populated wires stay still until the pump starts.

> A pump makes a pressure difference that can push water around a loop.

**Try** · Drag the pump control from zero.

**Accuracy** · The pipe is an analogy with its own units and an unbroken return.

### 02.06 · Voltage

`02:05–02:15` · 10 s · 9 words · **Locks** `02:06 F` → `02:13 F`

Align two pressure gauges with the two battery ends. Raise their difference and draw a bracket across the ends.

> The electrical push between two points is called voltage.

**Try** · Raise battery voltage and compare both gauge pairs.

**Accuracy** · Voltage measures energy per unit charge. Only differences matter here.

### 02.07 · Current

`02:15–02:27` · 12 s · 12 words · **Locks** `02:16 F` → `02:25 F`

Keep one line across each loop and count how much water and charge pass that line in one second.

> The amount of charge passing a point each second is called current.

**Try** · Double the push with the same wire and compare the counter.

**Accuracy** · Count net charge. Positive current and electron drift in metal point opposite ways.

### 02.08 · Resistance

`02:27–02:38` · 11 s · 11 words · **Locks** `02:28 F` → `02:36 X`

Narrow a pipe and increase resistance in the matching branch. Both counters fall while the gauge difference stays fixed.

> Resistance tells us how hard it is for current to flow.

**Try** · Drag the constriction and then restore the earlier flow by raising voltage.

**Accuracy** · Use the linear comparison I = V/R at fixed temperature. Pipe width and wire resistance have different laws.

### 02.09 · A fast push

`02:38–02:49` · 11 s · 10 words · **Locks** `02:39 X` → `02:47 W`

Race a white disturbance along an already full wire while a tracked cyan speck barely moves past one neighbor. The bulb brightens.

> The push spreads quickly even though each electron drifts slowly.

**Try** · Freeze both traces and compare distance traveled.

**Accuracy** · Separate field propagation from drift. Time magnification is labeled and the lamp response is idealized.

### 02.10 · Break the loop

`02:49–03:00` · 11 s · 11 words · **Locks** `02:50 W` → `02:58 F`

Return to the lamp, break the return wire and stop sustained motion on both halves. Bridge the break with a lever.

> A circuit needs a complete path for current to keep flowing.

**Try** · Cut either wire or close the lever and watch both loops and meters.

**Accuracy** · After a brief transient the open circuit carries negligible steady current. Energy comes from the battery.

## 03 Bits

**Open with** “How can the same lamp stand for a number, a letter or a picture?”

**Ladder** · Sand

**Camera route** · bulb → switch bank → character → pixel

**References** · [Sebastian Lague](https://www.youtube.com/watch?v=QZwneRb-zqA) · [ASCII table](https://www.rfc-editor.org/rfc/rfc20) · [UTF-8](https://www.rfc-editor.org/rfc/rfc3629) · CPU 08

**Explain it back** · How many patterns can three switches make, and how would you light five or spell A?

### 03.01 · Agree on two states

`03:00–03:18` · 18 s · 27 words (14 opening + 13 line) · **Locks** `03:01 W` → `03:16 F`

The lever settles into two detents, and two pictures of the bulb appear with an unlit and a lit outline.

> We can use the two states of a switch to send a message.

**Try** · Click the physical lever and see its matching picture rise.

**Accuracy** · Choose this particular convention explicitly.

### 03.02 · Name one choice

`03:18–03:28` · 10 s · 9 words · **Locks** `03:19 F` → `03:26 F`

Place a grey 0 below the dark bulb and an orange 1 below the bright one. The pair folds into one slot.

> One choice between zero and one is a bit.

**Try** · Tap the numeral or the bulb to change the same bit.

**Accuracy** · The lamp displays a bit. A bare lamp cannot remember it.

### 03.03 · Double the patterns

`03:28–03:39` · 11 s · 11 words · **Locks** `03:29 F` → `03:37 H`

Clone the switch and make two copies of each existing tile with a different new bit. Repeat to make eight tiles.

> Each extra bit doubles the number of patterns we can make.

**Try** · Drag from one to three switches and watch the selected pattern stay outlined.

**Accuracy** · Enumerate every state, including all off.

### 03.04 · Count by place

`03:39–03:51` · 12 s · 12 words · **Locks** `03:40 H` → `03:49 F`

Three hanging weights marked 4, 2 and 1 descend under the bulbs. Turn on the outer pair and collect five dots.

> In binary each place is worth twice the one to its right.

**Try** · Set a target from zero to seven and build it with bulbs.

**Accuracy** · Unsigned positional notation, largest place on the left.

### 03.05 · Cross a boundary

`03:51–04:02` · 11 s · 10 words · **Locks** `03:52 F` → `04:00 F`

Tick through 000 to 111 and slow down at 011 as two bulbs go dark and the fours lamp lights.

> Going from three to four resets the two smaller places.

**Try** · Scrub the counter through the change in both directions.

**Accuracy** · Only display settled counts here. Section 8 opens the carry.

### 03.06 · Enough for a letter

`04:02–04:14` · 12 s · 13 words · **Locks** `04:03 F` → `04:12 P`

Grow the tile grid through 16, 32, 64 and 128 to a sixteen-by-sixteen field. Hinge eight bulbs underneath.

> Eight bits make a byte with 256 possible patterns.

**Try** · Drag the bit count from one to eight.

**Accuracy** · The values run from 0 through 255 inclusive.

### 03.07 · Give a pattern meaning

`04:14–04:25` · 11 s · 11 words · **Locks** `04:15 P` → `04:23 F`

Slide a strip of letters beside a number line. Stop at A, light 64 and 1 and reveal 1000001 before adding a leading zero.

> The ASCII code gives the letter A the number 65.

**Try** · Type a name and light every byte below its character.

**Accuracy** · ASCII uses seven bits. The byte is 01000001. Use real UTF-8 bytes for other text and bracket multi-byte characters.

### 03.08 · Draw with bits

`04:25–04:39` · 14 s · 18 words · **Locks** `04:26 F` → `04:37 P`

Fold sixteen switches into a four-by-four lamp picture. Let one dark corner become a white pixel while the bit rail remains orange and grey.

> The same pattern can mean a number, text or a picture if we agree how to read it.

**Try** · Paint four pixels and switch interpretations.

**Accuracy** · Monochrome bitmap with a stated scan order. Encoding gives the pattern meaning.

### 03.09 · Run out of room

`04:39–04:51` · 12 s · 13 words · **Locks** `04:40 P` → `04:49 W`

Tile a phone display with mechanical switches until the bank spills past the phone outline. Push toward one glassy grain on the workbench.

> To fit so many choices inside a phone, we need much smaller switches.

**Try** · Scale the bank until one switch fits inside one pixel.

**Accuracy** · Visual size comparison only. No one-switch-per-pixel claim.

## 04 Sand to wafer

**Open with** “How can a rough rock give us a surface for tiny, repeatable switches?”

**Ladder** · Sand → Silicon

**Camera route** · grain → bonds → furnace → single crystal → 300 mm wafer

**References** · [Refining silicon](https://www.pveducation.org/pvcdrom/manufacturing-si-cells/refining-silicon) · [SUMCO](https://www.sumcosi.com/english/products/process/) · [Intel purity example](https://download.intel.com/newsroom/kits/chipmaking/pdfs/Sand-to-Silicon_32nm-Version.pdf) · [wafer film](https://www.youtube.com/watch?v=sIRfWyyOFPg) · 30, 31, 06

**Explain it back** · Why must the material be both very pure and one crystal, and what is missing from a blank wafer?

### 04.01 · Pick one grain

`04:51–05:07` · 16 s · 23 words (13 opening + 10 line) · **Locks** `04:52 M` → `05:05 C`

Retrieve the opening grain and peel a facet into a repeating silicon and oxygen network. Different sand grains stay dim.

> This grain is quartz, where silicon is joined to oxygen.

**Try** · Orbit and count the shared oxygen sites.

**Accuracy** · SiO₂ is a network with two oxygens per silicon overall. Feedstock is selected quartz or quartzite.

### 04.02 · Remove oxygen

`05:07–05:18` · 11 s · 10 words · **Locks** `05:08 C` → `05:16 X`

Match the grain to furnace chunks with carbon. Lower electrodes, open the wall and follow oxygen into escaping carbon monoxide as hot liquid collects.

> Carbon helps remove the oxygen so we can collect silicon.

**Try** · Drag the cutaway over the gas and molten outlet.

**Accuracy** · Net reaction SiO₂ + 2C → Si + 2CO with intermediate reactions omitted. Clock reads Furnace · later.

### 04.03 · Separate impurities

`05:18–05:31` · 13 s · 16 words · **Locks** `05:19 X` → `05:29 W`

Cool the tapped silicon, crush the solid and move it into a chemical vessel feeding a tall column. Follow one easily boiled liquid through vapor, cooling and collection.

> We turn the silicon into a compound we can purify by boiling and collecting it again.

**Try** · Follow the clean stream or the residue.

**Accuracy** · Conversion → distillation · later. Trichlorosilane example with multiple real separation cuts.

### 04.04 · Recover silicon

`05:31–05:43` · 12 s · 12 words · **Locks** `05:32 W` → `05:41 X`

The clean liquid evaporates again. Add hydrogen and watch a thin hot rod thicken in the silver chamber.

> The purified gas reacts on hot rods and leaves solid silicon behind.

**Try** · Slide time forward to compare rod diameters.

**Accuracy** · Deposition · hours later, illustrative. Siemens route with by-products omitted.

### 04.05 · One in a billion

`05:43–05:59` · 16 s · 22 words · **Locks** `05:44 X` → `05:57 P`

Open nested grids of 1,000 cubes three times until one foreign site fills the locator. Unroll nine nines beside it.

> At 99.9999999% purity, just one part in a billion is something else.

**Try** · Drag through each thousandfold enlargement.

**Accuracy** · One foreign atom per billion illustrates atomic fraction. Commercial purity may use a different basis. Locations are illustrative.

### 04.06 · Too many seams

`05:59–06:11` · 12 s · 12 words · **Locks** `06:00 P` → `06:09 X`

Crack a cooled rod and reveal patches with different orientations. Try to trace the same orderly row across their boundaries.

> Even pure silicon can contain many crystals whose boundaries disturb moving charge.

**Try** · Rotate a patch to line up neighboring dots.

**Accuracy** · Cooled rod · later. This is an orientation comparison. Alignment by hand cannot repair the material.

### 04.07 · Grow one crystal

`06:11–06:22` · 11 s · 11 words · **Locks** `06:12 X` → `06:20 W`

Remelt rod pieces in a rotating crucible, touch a seed to the surface and pull a narrow neck into a mirror-sided cylinder.

> As the seed rises, fresh silicon freezes into the same pattern.

**Try** · Drag pull speed at fixed heat and watch the shoulder respond.

**Accuracy** · Crystal growth · hours pass. Label Czochralski after the action. Diameter control is schematic.

### 04.08 · Slice the ingot

`06:22–06:34` · 12 s · 13 words · **Locks** `06:23 W` → `06:32 M`

Follow the rotating cylinder to a grinder and then a taut moving web of wires. Keep a visible kerf between the discs.

> A wire saw slices the long crystal, called an ingot, into thin discs.

**Try** · Separate the slices with a spacing slider.

**Accuracy** · Shaping → sawing · later. Thickness and gaps enlarged. Show both cut ends.

### 04.09 · Repair the cut

`06:34–06:46` · 12 s · 14 words · **Locks** `06:35 M` → `06:44 X`

Flatten the faces between plates, dip into an etch bath and rinse before a wet rotating pad sweeps away damage.

> We remove the damaged surface and polish the disc until it reflects light evenly.

**Try** · Wipe between rough and polished halves.

**Accuracy** · Lapping → etch → rinse → polish · later on each tool change. Hold each tool long enough to read.

### 04.10 · A blank mirror

`06:46–06:58` · 12 s · 14 words · **Locks** `06:47 X` → `06:56 W`

Verify a straight reflection across the cleaned disc, bracket the diameter and pass into one quiet patch of the surface.

> This polished silicon disc is called a wafer, and it still has no switches.

**Try** · Orbit the reflection and inspect the diameter.

**Accuracy** · Inspection · later. Use a 300 mm example and distinguish it from the later IHP project.

## 05 Semiconductors

**Open with** “How can we choose where charge will move inside one crystal?”

**Ladder** · Silicon

**Camera route** · wafer → four neighbors → two doped regions

**References** · [MIT 6.012 notes](https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/pages/lecture-notes/) · 27, 12, CPU 14

**Explain it back** · What changes when one silicon atom is replaced, and what actually moves when a hole moves?

### 05.01 · Find the repeating shape

`06:58–07:14` · 16 s · 22 words (11 opening + 11 line) · **Locks** `06:59 W` → `07:12 C`

Drop through the mirror and rotate until the four neighboring sites around a selected atom separate in depth.

> A silicon atom shares electrons with four neighbors in this crystal.

**Try** · Orbit the ball-and-stick lattice and trace each shared pair.

**Accuracy** · Bulk diamond cubic structure. The rods mark bonds, with motion suppressed.

### 05.02 · Few free carriers

`07:14–07:27` · 13 s · 16 words · **Locks** `07:15 C` → `07:25 X`

Keep shared pairs bright and let a rare pair separate as a temperature gauge rises.

> Most electrons here are tied up in bonds, so pure silicon conducts poorly at room temperature.

**Try** · Warm the patch and compare free charges with copper.

**Accuracy** · Thermal generation creates an electron and a hole. Counts are exaggerated.

### 05.03 · Make a deliberate change

`07:27–07:39` · 12 s · 12 words · **Locks** `07:28 X` → `07:37 C`

Compare a perfectly matched site with a replacement that brings five outer electrons. Fit four bonds and leave a fifth speck faintly attached.

> Adding a few carefully chosen atoms to change conduction is called doping.

**Try** · Drag phosphorus onto a marked site or select it with the keyboard.

**Accuracy** · This is substitution in a diagram. The actual process appears in 11.

### 05.04 · An extra electron

`07:39–07:49` · 10 s · 9 words · **Locks** `07:40 C` → `07:47 H`

A weakly held speck escapes and drifts. Leave a fixed plus sign on the donor and tint the region teal.

> Phosphorus supplies mobile electrons, making this region N type.

**Try** · Vary donor count and inspect the fixed ions.

**Accuracy** · Assume typical ionization at room temperature. The whole sample stays nearly neutral.

### 05.05 · An empty place

`07:49–08:01` · 12 s · 13 words · **Locks** `07:50 H` → `07:59 C`

Return to the pure twin and replace silicon with boron. Only three outer electrons arrive. Ring the missing place.

> A missing electron in a bond leaves a place we call a hole.

**Try** · Drag boron into the twin or undo it.

**Accuracy** · Boron is an acceptor. A hole represents an unoccupied electronic state.

### 05.06 · A hole travels

`08:01–08:14` · 13 s · 15 words · **Locks** `08:02 C` → `08:12 X`

Advance three adjacent hops to the left while the hollow ring appears one site farther right each time. Shade the region rose.

> In P type silicon, electrons filling gaps make holes appear to move the other way.

**Try** · Step one hop at a time and reverse it.

**Accuracy** · Fixed acceptors become negative. The hole carries effective positive charge.

### 05.07 · Meet at a boundary

`08:14–08:25` · 11 s · 11 words · **Locks** `08:15 X` → `08:23 H`

Join the two regions, let nearby carriers spread and recombine, and expose fixed opposite charges in a narrow strip.

> The charges left near the boundary push back against further spreading.

**Try** · Slide between first contact and balance.

**Accuracy** · One PN junction at equilibrium. The field points from N to P and net current vanishes.

### 05.08 · A path we can control

`08:25–08:37` · 12 s · 13 words · **Locks** `08:26 H` → `08:35 X`

Pull out to two teal islands in rose silicon. Drop a test lead onto each, leaving a visible gap in the path.

> Silicon is a semiconductor because we can change how easily it carries charge.

**Try** · Move a probe from a teal patch across the gap.

**Accuracy** · This is the starting geometry of the next device. No direct metal bridge between the islands.

## 06 The transistor

**Open with** “How can one electrical signal control another without moving a lever?”

**Ladder** · Silicon → Transistor

**Camera route** · bench switch → channel cross-section → fin → size comparison

**References** · [Branch switch study](https://www.youtube.com/watch?v=_Pqfjer8-O4) · [MIT devices](https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/pages/lecture-notes/) · [Intel Tri-Gate](https://www.intel.com/content/dam/www/public/us/en/documents/backgrounders/standards-22nm-3d-tri-gate-transistors-presentation.pdf) · [IBM nanosheets](https://research.ibm.com/blog/2-nm-chip) · 09, 12, 13

**Explain it back** · What does the gate change, what makes electrons drift and why does the insulating layer matter?

### 06.01 · Remove the lever

`08:37–08:55` · 18 s · 26 words (11 opening + 15 line) · **Locks** `08:38 W` → `08:53 X`

Put the clunky lamp switch beside the two islands. Race its bouncing contacts against a smooth voltage trace.

> Moving metal takes space and time, so we want electricity itself to control the path.

**Try** · Slow the lever and inspect the bounce.

**Accuracy** · Illustrative timing. Avoid universal speed ratios.

### 06.02 · Name the two ends

`08:55–09:07` · 12 s · 14 words · **Locks** `08:56 X` → `09:05 C`

Attach two contacts to the islands and follow the left lead to the battery return. The gap stays dark.

> In our switch electrons can enter through the source and leave through the drain.

**Try** · Touch each lead and trace its connection.

**Accuracy** · Enhancement nMOS with N+ ends in a P body tied to source. Positive drain bias in operation.

### 06.03 · Control across a gap

`09:07–09:19` · 12 s · 13 words · **Locks** `09:08 C` → `09:17 X`

Lay an ivory film across the middle, then lower a terracotta plate. Move a positive marker above the film and watch negative charges respond below.

> An insulated plate called the gate can pull on electrons without touching them.

**Try** · Slide the plate into place and inspect the film edge.

**Accuracy** · Electric field across the dielectric. Show no electron crossing the film.

### 06.04 · Form a channel

`09:19–09:30` · 11 s · 11 words · **Locks** `09:20 X` → `09:28 C`

Raise gate voltage with both ends at equal voltage. Push holes back and gather cyan carriers beneath the gate.

> Enough positive gate voltage creates a conducting path called a channel.

**Try** · Sweep the gate slider across the onset of conduction.

**Accuracy** · The induced layer is electron-rich. The underlying body is P type. No net drift at equal end voltages.

### 06.05 · Make current flow

`09:30–09:42` · 12 s · 13 words · **Locks** `09:31 C` → `09:40 X`

Hold the channel in place and raise the drain. A short cyan trail drifts toward it while a white current arrow points back.

> A voltage difference between the two ends makes electrons drift along the channel.

**Try** · Adjust the drain and then lower the gate until the trail fades.

**Accuracy** · Small positive drain bias. Show leakage at a magnified scale and label slowed drift.

### 06.06 · Flip by electricity

`09:42–09:54` · 12 s · 13 words · **Locks** `09:43 X` → `09:52 H`

Connect the gate to an input wire and put a lamp in the drain circuit. Replace the bulky lever silhouette with the finished part.

> We can use this device, called a transistor, as an electrically controlled switch.

**Try** · Toggle the input and inspect the path from the supply to the return.

**Accuracy** · Name this metal-oxide-semiconductor field-effect transistor, or MOSFET, in inspection. Simplified load.

### 06.07 · The other kind

`09:54–10:06` · 12 s · 14 words · **Locks** `09:55 H` → `10:04 C`

Mirror the cutaway with opposite doping and the source on the high rail. A low input brings the hollow rings together.

> A complementary switch turns on when its gate is low compared with its source.

**Try** · Drive both inputs together and predict which conducts.

**Accuracy** · P-channel MOSFET with appropriate body connection. Compare gate-to-source voltages.

### 06.08 · Wrap the gate

`10:06–10:18` · 12 s · 14 words · **Locks** `10:07 C` → `10:16 X`

Stand a narrow ridge up from a flat model, wrap its top and sides and roll to show all three surfaces.

> Wrapping the gate around a fin gives it more control over a small channel.

**Try** · Morph between the planar section and the FinFET, then rotate.

**Accuracy** · Design comparison across generations, never a working device changing shape. Optional separate nanosheet section with gate all around.

### 06.09 · How small is small?

`10:18–10:28` · 10 s · 8 words · **Locks** `10:19 X` → `10:26 W`

Shrink a millimeter mark through a thousand equal steps twice. Compare hair, red blood cell, virus and a bracketed feature in separate magnifiers.

> A nanometer is a billionth of a meter.

**Try** · Drag the ruler to stack 1,000 eight-nanometer marks across an eight-micrometer cell.

**Accuracy** · Illustrative sizes vary. Count ruler intervals, never whole transistors. A process name alone gives no gate length or pitch.

## 07 Logic gates

**Open with** “How can switches test a condition and produce a reliable answer?”

**Ladder** · Transistor → Gate

**Camera route** · device → circuit → symbol → truth table

**References** · [Computation Structures · CMOS](https://computationstructures.org/lectures/cmos/cmos.html) · [NandGame](https://www.nandgame.com/) · 09, 12, CPU 09

**Explain it back** · Can you make the lamp light only when both switches close and explain why the same pair can pull a wire low?

### 07.01 · From a device to a symbol

`10:28–10:45` · 17 s · 25 words (11 opening + 14 line) · **Locks** `10:29 C` → `10:43 F`

Keep source, gate and drain fixed while the cutaway thins into three drawn connections. A lever icon remains beside it.

> We need a quick way to draw many switches and predict which paths conduct.

**Try** · Blend the real cross-section into its symbol.

**Accuracy** · The drawn lever models conduction. It never moves inside the transistor.

### 07.02 · Both required

`10:45–10:56` · 11 s · 11 words · **Locks** `10:46 F` → `10:54 F`

Place two controlled switches in one lamp path. Try all four input pairs and stamp the lamp result into the matching row.

> An AND rule lights the lamp only when both switches close.

**Try** · Toggle A and B to fill the four rows.

**Accuracy** · Series path to a lamp. The table records lamp state. A pull-down node has a different voltage rule.

### 07.03 · Either is enough

`10:56–11:08` · 12 s · 14 words · **Locks** `10:57 F` → `11:06 F`

Fork the lamp path into two branches, keeping the same four input rows beside it.

> An OR rule lights the lamp when either switch closes, including when both close.

**Try** · Leave A open and test B in each arrangement.

**Accuracy** · Ideal conduction model. Label the growing input and output grid a truth table after the fourth result.

### 07.04 · Light becomes voltage

`11:08–11:21` · 13 s · 15 words · **Locks** `11:09 F` → `11:19 X`

Replace the lamp with a voltage probe between a high-side and low-side switch. Link their gates to one input.

> Circuits pass decisions along by driving a wire high for one or low for zero.

**Try** · Slide the probe between rails and the output point.

**Accuracy** · Display the high and low ranges with an uncertain band between them. Avoid floating inputs.

### 07.05 · Turn the answer around

`11:21–11:33` · 12 s · 12 words · **Locks** `11:22 X` → `11:31 F`

At input zero light the upper P path. At one light the lower N path. Collapse the pair into a triangle with a small circle.

> A NOT gate gives the opposite bit from the one it receives.

**Try** · Toggle the shared input and trace the output back to its rail.

**Accuracy** · Complementary inverter, steady states. A logic gate is a whole circuit, distinct from the gate electrode.

### 07.06 · Both pull down

`11:33–11:44` · 11 s · 11 words · **Locks** `11:34 F` → `11:42 X`

Keep the probe in place, put two N devices in series below it and two P devices in parallel above. Let the probe fall only on 11.

> This NAND gate gives zero only when both inputs are one.

**Try** · Toggle all four cases and switch between symbol and transistors.

**Accuracy** · Static CMOS. Add an inverter to obtain AND. Order 00, 01, 10, 11 gives 1110.

### 07.07 · Either pulls down

`11:44–11:55` · 11 s · 11 words · **Locks** `11:45 X` → `11:53 F`

Trade the two networks for parallel N and series P. Fold the result into NOR, then add an inverter.

> Flipping the result of NOR gives us OR on a wire.

**Try** · Compare the voltage table with the parallel lamp example.

**Accuracy** · NOR yields 1000 in the same order. OR yields 0111.

### 07.08 · Build a gate from one kind

`11:55–12:08` · 13 s · 16 words · **Locks** `11:56 F` → `12:06 F`

Slide two inputs of one NAND onto the same wire, then attach it to a second NAND. Highlight matching rows in the target table.

> With NAND alone we can build NOT, AND and OR, enough for any rule on bits.

**Try** · Wire a NOT and then an AND. A ghost wire hints on request and scrolling demonstrates both.

**Accuracy** · Check all input rows. For OR invert both inputs before NAND. No combinational loops.

### 07.09 · Exactly one

`12:08–12:20` · 12 s · 14 words · **Locks** `12:09 F` → `12:18 H`

Arrange four NAND symbols into a diamond and highlight only the two rows where the inputs differ.

> The rule called XOR gives one when exactly one of two inputs is one.

**Try** · Try 11 beside OR and compare the bulbs.

**Accuracy** · Use the four-NAND construction in the worked examples. Carry both truth tables onto paper.

## 08 Adders

**Open with** “How do switches add numbers too large for a single bulb?”

**Ladder** · Gate → Adder

**Camera route** · paper → half adder → four columns → one carry wire

**References** · [Ben Eater ALU](https://eater.net/8bit/alu) · [Computation Structures · carry](https://computationstructures.org/lectures/tradeoffs/tradeoffs.html) · CPU 05, 09

**Explain it back** · Can you point to the wire that makes the eights lamp light when five meets three?

### 08.01 · A job for the switches

`12:20–12:37` · 17 s · 25 words (11 opening + 14 line) · **Locks** `12:21 W` → `12:35 F`

Drop five counters into tray a and three into b. Slide them together over empty tray x and write `x = a + b`.

> We want the machine to put the sum of a and b into x.

**Try** · Edit either tray from 0 to 15 and see its binary bulbs.

**Accuracy** · Use the default 5 and 3 for inspection. The equals sign assigns the result here.

### 08.02 · Why carry?

`12:37–12:49` · 12 s · 12 words · **Locks** `12:38 F` → `12:47 F`

Group two single counters and move the pair into the twos place, leaving an empty ones box. Write 1 + 1 under it.

> In binary one plus one leaves zero ones and carries one pair.

**Try** · Drag two counters across the fold.

**Accuracy** · 10 means two in base two. Keep place names visible.

### 08.03 · Find the rules

`12:49–13:00` · 11 s · 11 words · **Locks** `12:50 F` → `12:58 F`

Fill four possible input rows with counters. Slide the ones answers over XOR and the twos answers over AND.

> XOR makes the sum bit and AND makes the carry bit.

**Try** · Cover either answer column and predict it with toggles.

**Accuracy** · Inputs 00, 01, 10, 11 give sum 0110 and carry 0001.

### 08.04 · Half an adder

`13:00–13:14` · 14 s · 18 words · **Locks** `13:01 F` → `13:12 H`

Split the two input wires to both symbols and dock their outputs under the paper columns.

> This pair of gates is called a half adder because it has no place for an incoming carry.

**Try** · Change one bit and follow both routes.

**Accuracy** · Junction dots distinguish a connected branch from a crossing.

### 08.05 · A third input

`13:14–13:25` · 11 s · 10 words · **Locks** `13:15 H` → `13:23 F`

Drop a carry from the previous column into a second half adder. Join both outgoing carry wires at OR.

> A full adder also adds the carry from its neighbor.

**Try** · Use the third toggle and try three ones.

**Accuracy** · Two ones or more produce carry. Three ones also set the sum. Confirm all eight cases.

### 08.06 · Four columns

`13:25–13:36` · 11 s · 11 words · **Locks** `13:26 F` → `13:34 P`

Stamp four full adders under the paper, rightmost first. Connect carry out to the next carry in, leaving the locator above.

> Each column sends its extra pair one place to the left.

**Try** · Separate the blocks and point to each short link.

**Accuracy** · Low input carry is zero. Keep the fifth output visible as overflow for unsigned four-bit examples.

### 08.07 · One change starts it

`13:36–13:47` · 11 s · 11 words · **Locks** `13:37 P` → `13:45 F`

Preview 4 + 3 = 7, then close just the units switch to put five on the input. Old outputs fade to dashes.

> Changing four to five changes only the input wire worth one.

**Try** · Type 5 and 3 or flip that one wire.

**Accuracy** · Before and after are two input states. The equation remains pinned to x.

### 08.08 · Follow the carry

`13:47–14:09` · 22 s · 15 words · **Locks** `13:48 F` → `13:58 H` → `14:07 C`

On the default path light C1 at +3 s, C2 at +7, C3 at +11 and the eights bit at +15. Hold the table through the landing.

> C1 sets, then C2, then C3, then the top sum bit settles.

**Try** · Scrub the ripple or replay it slowly with a delay slider.

**Accuracy** · C4 stays zero. Use a data-dependent caption for edited operands. Times show order, far slower than hardware.

### 08.09 · Where did eight go?

`14:09–14:21` · 12 s · 12 words · **Locks** `14:10 C` → `14:19 F`

Show 1000 over the four stable bulbs, then lift one input and let the answer change while an outline of eight stays behind.

> The adder keeps showing the answer only while its inputs stay put.

**Try** · Remove and restore the five.

**Accuracy** · The outline is a comparison in the viewer. The circuit has no stored history.

## 09 Memory

**Open with** “How can we keep eight after the inputs have gone away?”

**Ladder** · Adder → Memory

**Camera route** · feedback loop → register → addressed array

**References** · [Ben Eater register](https://www.youtube.com/watch?v=CiMaWbz_6E8) · [Branch memory](https://www.youtube.com/watch?v=TfhL5kBiQVI) · [sequential logic](https://computationstructures.org/lectures/sequential/sequential.html) · [cache](https://computationstructures.org/lectures/caches/caches.html)

**Explain it back** · What keeps a bit after release, when does a new value replace it and how does the machine find the right group?

### 09.01 · Hold one lamp

`14:21–14:38` · 17 s · 25 words (11 opening + 14 line) · **Locks** `14:22 F` → `14:36 F`

Keep `x = a + b` and the eights output visible. Bend two NOR outputs back toward the opposite inputs.

> To keep a result, we can feed a circuit’s own answer back into it.

**Try** · Trace each return wire independently.

**Accuracy** · Cross-coupled active-high NOR pair. Label Q and its opposite at the outputs.

### 09.02 · Set and release

`14:38–14:49` · 11 s · 10 words · **Locks** `14:39 F` → `14:47 H`

Pulse Set, illuminate the stable opposite outputs, release the button and keep the routes highlighted. Send a short tracer around the loop.

> This latch remembers one bit after we release the button.

**Try** · Press Set, wait, then press Reset.

**Accuracy** · Feedback is stable while powered. The tracer follows dependence and never suggests a circulating clock. Block simultaneous Set and Reset.

### 09.03 · Choose when to listen

`14:49–15:00` · 11 s · 10 words · **Locks** `14:50 H` → `14:58 F`

Replace separate buttons with a data wire and its inverse, then open an enable gate. The output follows data only in the lit interval.

> An enable signal tells a latch when it may change.

**Try** · Drag data across the shaded open interval.

**Accuracy** · Level-sensitive D latch. Suppress transition hazards in the sketch.

### 09.04 · Keep a beat

`15:00–15:12` · 12 s · 13 words · **Locks** `15:01 F` → `15:10 F`

A metronome swings above a repeating square wave, leaving a tick at each rising edge.

> A repeating signal called a clock gives the circuit regular moments to act.

**Try** · Change the tempo and compare one full cycle with its rising edge.

**Accuracy** · No claim that a clock distributes instantly.

### 09.05 · Catch an edge

`15:12–15:24` · 12 s · 13 words · **Locks** `15:13 F` → `15:22 X`

Connect two latches open on opposite phases. The first closes as the second opens and the held bit passes through.

> This flip-flop captures a bit on the rising edge of the clock.

**Try** · Move a data change from well before to well after the edge.

**Accuracy** · Show setup and hold windows, possible uncertainty inside them and a small output delay.

### 09.06 · Store the result

`15:24–15:36` · 12 s · 14 words · **Locks** `15:25 X` → `15:34 P`

Bring eight flip-flops under one clock. Zero-extend the four bulbs, capture 00001000 and unplug the adder.

> A register is a row of bits that can capture a whole number together.

**Try** · Pulse Write with and without the enable.

**Accuracy** · Eight bits here. A typical edge-triggered bit can use two latches.

### 09.07 · Which mailbox?

`15:36–15:47` · 11 s · 10 words · **Locks** `15:37 P` → `15:45 H`

Grow several rows below the register. Put a street number by each row and select one using two address bits.

> An address tells memory which row to read or change.

**Try** · Write eight to row 2, change rows and read it back.

**Accuracy** · Four teaching addresses 00–11. Highlight only one decoded row.

### 09.08 · Jump to a row

`15:47–16:00` · 13 s · 16 words · **Locks** `15:48 F` → `15:58 F`

Request rows three, zero and two in that order, lighting only the selected row each time. Slide a RAM label onto the grid.

> Random access memory, or RAM, lets us pick a location without reading through all the others.

**Try** · Choose two addresses and compare the paths to them.

**Accuracy** · Random describes access order. Different requests can take different times.

### 09.09 · Use less space

`16:00–16:12` · 12 s · 12 words · **Locks** `16:01 H` → `16:10 X`

Dive from the row into two cross-linked inverters and two access switches. Connect the shared read wires for one row.

> A compact memory cell can keep a bit while power stays on.

**Try** · Raise the selected row and sense the wire pair.

**Accuracy** · Six-transistor static RAM example. Random access means choosing an address directly. Real arrays include column selection.

### 09.10 · Pack in more

`16:12–16:23` · 11 s · 10 words · **Locks** `16:13 X` → `16:21 F`

Pull a separate cell into view with a tiny charge store and one switch. Let its level fall before restoring it.

> Dynamic memory saves space by storing charge that needs refreshing.

**Try** · Pause refresh and see the read become unreliable.

**Accuracy** · A capacitor holds charge. DRAM read and restore are simplified. Retention · later, with a compressed clock.

### 09.11 · Find a value quickly

`16:23–16:35` · 12 s · 12 words · **Locks** `16:24 F` → `16:33 W`

Pull back past the address grid to a small nearby shelf of recently used rows. Compare a hit with a trip to distant memory.

> A cache keeps nearby copies so the next request can finish sooner.

**Try** · Ask for the same address twice, then choose a missing one.

**Accuracy** · Example hierarchy with L1, L2, shared L3 and RAM on inspection. No universal timings.

## 10 The CPU

**Open with** “Who chooses the inputs and decides when the answer is safe to save?”

**Ladder** · Memory → CPU

**Camera route** · clock → working core → ADD → register

**References** · [Ben Eater](https://eater.net/8bit/) · [Lague](https://www.youtube.com/watch?v=QZwneRb-zqA) · [RV32I](https://docs.riscv.org/reference/isa/v20260120/unpriv/rv32.html) · [datapaths](https://computationstructures.org/lectures/beta/beta.html) · CPU 01, 05, 08, 09, 11

**Explain it back** · Can you trace an instruction without confusing a register number, a value and an address?

### 10.01 · Give the machine a job

`16:35–16:54` · 19 s · 30 words (13 opening + 17 line) · **Locks** `16:36 W` → `16:52 H`

Pull the register, adder and memory onto a shared angled workbench. Leave three dashed paths to `x = a + b`.

> A central processing unit, or CPU, follows instructions that tell these parts what to do.

**Try** · Connect the read and write paths.

**Accuracy** · Teaching core with 32-bit registers. Zero-pad the previous example.

### 10.02 · A common rhythm

`16:54–17:06` · 12 s · 12 words · **Locks** `16:55 H` → `17:04 F`

Lift the clock strip from memory and line up four rising edges under the workbench.

> A CPU can take billions of clock steps each second.

**Try** · Switch between one tick, slow repeat and a blurred fast preview.

**Accuracy** · Illustrative gigahertz processor. A tick and an instruction are different units.

### 10.03 · Choose a job

`17:06–17:18` · 12 s · 14 words · **Locks** `17:07 F` → `17:16 H`

Slide an adder, AND and XOR behind one result selector. Trace a control wire into the selector and a wider data bundle out.

> The arithmetic and logic unit, or ALU, chooses which calculation to return.

**Try** · Change the operation on 5 and 3.

**Accuracy** · AND gives 1 and XOR gives 6. A bundle of wires carrying bits together is labeled bus after it moves.

### 10.04 · Point to the next job

`17:18–17:29` · 11 s · 10 words · **Locks** `17:19 H` → `17:27 P`

Keep a small register beside a numbered strip of instruction bytes, then stretch its pointer to the chosen address.

> The program counter remembers where to find the next instruction.

**Try** · Drag the address by four bytes and see the selected group change.

**Accuracy** · Aligned RV32I example without compressed instructions. The address is a byte address.

### 10.05 · Fetch

`17:29–17:40` · 11 s · 10 words · **Locks** `17:30 P` → `17:38 H`

At tick one let the address select a cached row. Four bytes slide onto the instruction bus and dock in a holding register.

> Fetching brings the instruction bits into the CPU.

**Try** · Step the clock or replay a cache miss.

**Accuracy** · Show a hit for the default. PC advances by four in this example. Stall on a miss.

### 10.06 · Decode the job

`17:40–17:53` · 13 s · 15 words · **Locks** `17:41 H` → `17:51 F`

Fan the four bytes into 32 bits. Isolate the three operation fields before revealing two read ports and one write port.

> The control unit decodes the pattern to choose an operation and the registers it needs.

**Try** · Focus each field and see only its matching wires light.

**Accuracy** · Tick two, ADD word 0x00A58533. Exact fields below. No new arithmetic during decode.

### 10.07 · Read before writing

`17:53–18:05` · 12 s · 14 words · **Locks** `17:54 F` → `18:03 H`

Draw three from register 11 and five from register 10 into two holding slots. Outline the future destination without filling it.

> The numbers on the doors tell us where to look for the values inside.

**Try** · Swap the two values and compare the door numbers.

**Accuracy** · Read during the decode phase. Register 10 is both source and later destination.

### 10.08 · Execute

`18:05–18:19` · 14 s · 13 words · **Locks** `18:06 H` → `18:12 C` → `18:17 F`

On tick three bring back the four-column locator, light the ADD selector and trace the low carry until the result bus reads eight.

> The ALU adds the two values while the destination register waits.

**Try** · Slow the ripple with the same control as section 8.

**Accuracy** · Show the upper 28 zero bits collapsed. The carry path is one teaching circuit.

### 10.09 · Write back

`18:19–18:30` · 11 s · 10 words · **Locks** `18:20 F` → `18:28 H`

At the fourth tick route the result past an idle memory branch. Raise the write-enable wire just before the capture edge.

> Writeback puts eight in register ten, replacing the old five.

**Try** · Disable the write and predict what survives.

**Accuracy** · Control trace includes operand selection, ALU operation, write enable, memory and branch enables. No data-memory store.

### 10.10 · Fill the line

`18:30–18:43` · 13 s · 15 words · **Locks** `18:31 H` → `18:41 P`

Layer three later jobs on adjacent timing lanes. Stop a dependent read while an older operation finishes.

> A pipeline lets different instructions use different parts of the CPU at once.

**Try** · Insert a dependency and inspect the waiting lane.

**Accuracy** · Separate pipeline illustration. The four phases above are one valid schedule for a teaching core. They do not time TinyQV.

### 10.11 · Locate the hardware

`18:43–18:54` · 11 s · 10 words · **Locks** `18:44 P` → `18:52 C`

Flatten the working diagram until the highlighted carry has no obvious place to go on a blank piece of silicon.

> Who decides where all those switches and wires will fit?

**Try** · Drag the magnifier over the missing footprint.

**Accuracy** · Move from execution back to design with a visible change of clock.

## 11 Making the chip

**Open with** “How do we turn a working diagram into physical switches and wires?”

**Ladder** · CPU → Chip

**Camera route** · design → real layout → fab → package → board

**References** · [Tiny Tapeout project 13](https://www.tinytapeout.com/chips/ttihp26a/tt_um_tt_tinyQV) · [pinned layout and Verilog](#the-real-chip) · [OpenROAD](https://openroad-flow-scripts.readthedocs.io/en/latest/tutorials/FlowTutorial.html) · [KLayout LVS](https://www.klayout.de/doc/manual/lvs_overview.html) · [ASML](https://www.asml.com/en/technology/all-about-microchips/how-microchips-are-made) · [EUV](https://www.asml.com/en/products/euv-lithography-systems) · [fab film](https://www.youtube.com/watch?v=MiUHjLxm3V0) · [PCB](https://docs.kicad.org/9.0/en/pcbnew/pcbnew.html) · Rohan Nuttall layout move · 01–08, 10–11, 14–32, CPU 02, 07, 13

**Explain it back** · Can you trace one design rule to a fabricated shape and then to a connection on the board?

### 11.01 · Specify a result

`18:54–19:11` · 17 s · 24 words (12 opening + 12 line) · **Locks** `18:55 C` → `19:09 F`

Keep `x = a + b` over a pair of four-bit ports. Point to a carry entering a small unit in the actual Borg source.

> To build a circuit, engineers first describe the result it must produce.

**Try** · Drag a, b and the incoming bit to see the five-bit total.

**Accuracy** · Design view · before fabrication. TinyQV is a RISC-V CPU inside Borg. The four-bit slice is part of a wider calculation.

### 11.02 · Write and check

`19:11–19:23` · 12 s · 14 words · **Locks** `19:12 F` → `19:21 F`

Open the actual addition line in Alu.scala. Sweep inputs under it and compare the predicted low bits and carry with test waveforms.

> A hardware description tells us how the outputs should respond when the inputs change.

**Try** · Freeze the 5 + 3 case and vary only carry in.

**Accuracy** · Chisel source emits hardware descriptions. Label the generated SystemVerilog stage. Distinguish a software statement from a connected circuit.

### 11.03 · Turn rules into gates

`19:23–19:35` · 12 s · 12 words · **Locks** `19:24 F` → `19:33 H`

Keep the source at left, grow equivalent gates in the middle and reveal a small excerpt of the submitted Verilog with its named wires.

> Synthesis turns a description of behavior into a network of connected gates.

**Try** · Point to the highlighted NAND line and light A, B and Y.

**Accuracy** · Use the real CPU control example below, explicitly identified separately from the addition. The displayed sum decomposition is illustrative.

### 11.04 · Find room

`19:35–19:45` · 10 s · 9 words · **Locks** `19:36 H` → `19:43 P`

Fold the Verilog into the left panel and settle the middle symbols into legal rows inside a measured rectangle at right.

> Placement chooses a physical home for each small circuit.

**Try** · Move a sample cell and see overlap and wire lengths respond.

**Accuracy** · Free edits in a copy labeled sandbox. Restore the submitted placement before entering its geometry.

### 11.05 · Join the pins

`19:45–19:57` · 12 s · 13 words · **Locks** `19:46 P` → `19:55 X`

Route a wire around an occupied row, step up through a vertical link, and compare arrival time with the next clock edge.

> Routing connects the pins while leaving enough time for the answer to arrive.

**Try** · Select a detour to see relative length change.

**Accuracy** · Illustrative timing check, including setup and hold. Avoid invented delay for a real net.

### 11.06 · Check and hand off

`19:57–20:08` · 11 s · 10 words · **Locks** `19:58 X` → `20:06 P`

Run a spacing gauge between two shapes, compare extracted connections with the intended circuit and roll the shapes into a layered drawing.

> A layout file records the shapes that will guide manufacturing.

**Try** · Reveal one spacing failure and one wrong connection in the sandbox.

**Accuracy** · DRC and LVS test different things. GDSII and OASIS are layout formats. This project ships OASIS.

### 11.07 · A real zoom

`20:08–20:22` · 14 s · 14 words · **Locks** `20:09 P` → `20:15 X` → `20:20 C`

Frame the full Borg rectangle, pin a locator at the verified NAND cell, then descend to its actual active regions, contacts and metal edges.

> Here is a real NAND cell inside the chip layout submitted to Tiny Tapeout.

**Try** · Orbit, drag the section plane and toggle individual layers.

**Accuracy** · Use measured in-plane geometry from the pinned file. One verified cell type, with no unsupported instance or net correspondence.

### 11.08 · Lift the layers

`20:22–20:34` · 12 s · 13 words · **Locks** `20:23 C` → `20:32 X`

Separate the mapped metal planes like an accordion, stretching the visible connecting posts. Close the stack on the chosen corner.

> A vertical connection called a via lets one wire cross to another level.

**Try** · Drag the spacing control from true plan to exploded view.

**Accuracy** · Height exaggerated. Use the six observed routing layer names below. The 72-layer study stays separate.

### 11.09 · From file to factory

`20:34–20:48` · 14 s · 17 words · **Locks** `20:35 X` → `20:46 W`

Carry a corner into a mask writer, then match the round field to an amber wafer carrier traveling down a bright aisle.

> A factory called a fab uses patterns from the layout to shape many chips on a wafer.

**Try** · Slide the shell from opaque to frosted and follow the carrier.

**Accuracy** · Mask preparation → cleanroom · later. Switch to a generic process, independent of the IHP example.

### 11.10 · Lay down a film

`20:48–21:00` · 12 s · 14 words · **Locks** `20:49 W` → `20:58 M`

Heat a clean wafer to grow an oxide. Follow a green drop over the spinning surface and lift it to a hot plate.

> A light-sensitive coating called resist lets us copy a pattern onto the wafer.

**Try** · Adjust the spin preview and inspect a cross-section.

**Accuracy** · Oxidation → coat → bake · later. Oxidation consumes silicon. Film thickness enlarged.

### 11.11 · Print a pattern

`21:00–21:10` · 10 s · 9 words · **Locks** `21:01 M` → `21:08 X`

Align a patterned mask above the wafer. Project light through a clear opening and mark only the lit stripe.

> Using light to copy a pattern is called photolithography.

**Try** · Drag the stencil to see the stripe follow.

**Accuracy** · Separate transmissive optical example, simplified projection and positive resist. No claim about IHP exposure tools.

### 11.12 · A different way to focus

`21:10–21:21` · 11 s · 10 words · **Locks** `21:11 X` → `21:19 W`

Turn to a second tool, slow two laser pulses on a tin droplet and follow violet light from the collector to a patterned mirror and the wafer.

> Extreme ultraviolet light needs mirrors because ordinary lenses absorb it.

**Try** · Follow one reflection at a time in the cutaway.

**Accuracy** · Advanced ASML NXE comparison, 13.5 nm wavelength in vacuum, reflective reticle, fourfold linear reduction. No transmissive EUV lens.

### 11.13 · Reveal the openings

`21:21–21:31` · 10 s · 9 words · **Locks** `21:22 W` → `21:29 X`

After baking, develop the exposed stripe. Cut through the resist and stop at the oxide below.

> Developer washes away the exposed parts of this coating.

**Try** · Wipe between exposed and developed views.

**Accuracy** · Exposure → bake → develop · later. Positive-tone example.

### 11.14 · Remove material

`21:31–21:41` · 10 s · 9 words · **Locks** `21:32 X` → `21:39 X`

Lower a plasma head, send directional streaks through the openings and strip the surviving resist.

> Etching removes material where the pattern leaves it uncovered.

**Try** · Scrub depth and check the protected surface.

**Accuracy** · Etch → strip · later. Finite selectivity. The streaks are a process diagram.

### 11.15 · Choose the conducting areas

`21:41–21:53` · 12 s · 13 words · **Locks** `21:42 X` → `21:51 C`

Use a new mask and follow incoming dopant ions into silicon. Replace the beam with a heater and rediscover the two colors from section 5.

> By adding selected atoms in the openings we choose where charge moves easily.

**Try** · Slide the mask and compare the two regions.

**Accuracy** · Implant → anneal · later. Show a spread of depths. This happens before the finished metal stack.

### 11.16 · Make a switch

`21:53–22:03` · 10 s · 9 words · **Locks** `21:54 C` → `22:01 X`

Cycle several patterns through isolation, channel region, insulated gate and contacts. Relight the gate slider from section 6.

> Several patterns must line up to make one transistor.

**Try** · Nudge a registration mark to see which features miss.

**Accuracy** · Generic process · later. Separate planar and advanced fin examples with different integration sequences.

### 11.17 · Connect many switches

`22:03–22:15` · 12 s · 14 words · **Locks** `22:04 X` → `22:13 H`

Open trenches and vertical holes in insulation. Line them, add a seed film, plate copper, then sweep a wet polishing pad across the excess.

> Metal left inside the grooves joins the switches while the insulation keeps paths apart.

**Try** · Drag a cutaway and inspect the connection after polishing.

**Accuracy** · Trench → barrier → seed → plating → polish · later. Generic copper example. Distinguish seed deposition from bulk fill.

### 11.18 · Read the wheel

`22:15–22:41` · 26 s · 12 words · **Locks** `22:16 H` → `22:39 F`

Bend the labeled hex badges around the chip. Take one slow lap, pause on one layer for two seconds, then accelerate over a blue radial burst.

> The fab repeats these operations with new patterns to build many layers.

**Try** · Scrub the wheel, explode the generic stack and isolate one layer.

**Accuracy** · Repeat · weeks compressed, variable route. An advanced example can have 70+ patterned layers. Neither 70 wires nor 70 metal levels. Keep alignment and inspection visible.

### 11.19 · Test and cut

`22:41–22:53` · 12 s · 13 words · **Locks** `22:42 F` → `22:51 P`

Collapse the layers, pull out to a wafer map and touch probe needles to each site. Dicing saw follows empty streets on tape.

> Testing helps us choose which individual chips, called dies, to keep after cutting.

**Try** · Select a passing die and lift it.

**Accuracy** · Probe → dicing · later. Use sample test results and visible material lost to the blade.

### 11.20 · Get a connection out

`22:53–23:05` · 12 s · 13 words · **Locks** `22:54 P` → `23:03 C`

Attach a die to a lead frame and arc fine wire from a pad to a package lead. In a separate inset flip a bumped chip onto its substrate.

> The package protects a fragile die and gives its tiny contacts larger connections.

**Try** · Trace a pin or compare wire bonds with bumps.

**Accuracy** · Assembly · later. Distinct packaging options. No claim this die is the whole Borg shuttle or an H100.

### 11.21 · Reach the board

`23:05–23:17` · 12 s · 13 words · **Locks** `23:06 C` → `23:15 W`

Follow a lead onto solder paste, place the package and heat then cool the joint. Peel a corner of green board into copper planes and plated holes.

> A printed circuit board connects the chip to power, memory and other parts.

**Try** · Follow an outgoing trace and its return path.

**Accuracy** · Placement → reflow → test · later. Leave the board unpowered until assembly is complete. Show an inspection inset for power and cooling.

## 12 Software

**Open with** “How does a line someone writes cause a particular wire to change?”

**Ladder** · Chip → Software

**Camera route** · board → source → instruction → charge → app

**References** · [Clang stages](https://clang.llvm.org/docs/Toolchain.html) · [instruction fields](https://github.com/riscv/riscv-opcodes/blob/master/extensions/rv_i) · [MIT xv6](https://pdos.csail.mit.edu/6.1810/2024/xv6/book-riscv-rev4.pdf) · CPU 08, 09, 12, GPU 02

**Explain it back** · Can you follow the plus sign to a changing wire and explain what the operating system contributes?

### 12.01 · Hard to read

`23:17–23:33` · 16 s · 22 words (12 opening + 10 line) · **Locks** `23:18 W` → `23:31 F`

Re-enter the working board through the instruction strip. Replace one mistyped field and see the destination change.

> Writing long patterns of bits by hand makes mistakes easy.

**Try** · Edit the destination and restore register ten.

**Accuracy** · Execution view. Use the same verified ADD as section 10.

### 12.02 · Give bits names

`23:33–23:44` · 11 s · 10 words · **Locks** `23:34 F` → `23:42 F`

Fold the six fields into `add a0, a1, a0` and color-match each name to a register port.

> Assembly gives short names to instructions that a processor understands.

**Try** · Select a name to show its bits and numeric register.

**Accuracy** · RISC-V names a0 and a1 refer to registers 10 and 11. The assembler encodes the instruction.

### 12.03 · Four ways to read plus

`23:44–23:54` · 10 s · 8 words · **Locks** `23:45 F` → `23:52 F`

Stack a Python example, an unsigned C example, assembly and binary. Light only the C-to-machine route as the Python example sits alongside.

> Different programming languages can express the same addition.

**Try** · Hover the plus sign and follow the lines that carry its meaning.

**Accuracy** · Two parallel source examples. Python integers and C unsigned arithmetic differ. No Python-to-C translation claimed.

### 12.04 · Compile one function

`23:54–24:06` · 12 s · 13 words · **Locks** `23:55 F` → `24:04 H`

From `x = a + b` draw a small tree under plus. Fold it into a typed addition, remove the unused temporary and select ADD.

> A compiler turns the instructions we write into operations for a particular machine.

**Try** · Reveal the intermediate form one line at a time.

**Accuracy** · Preprocess, parse, optimize and generate for the checked RV32I function. The result may stay in a register.

### 12.05 · Make it runnable

`24:06–24:19` · 13 s · 15 words · **Locks** `24:07 H` → `24:17 P`

Pack assembly into bytes, connect a caller to the function and map the resulting program into memory.

> A linker joins pieces of a program and a loader makes them available to run.

**Try** · Follow the call to the first four bytes.

**Accuracy** · Show RET separately. Linking and loading are conceptual extensions of the inspected object.

### 12.06 · Replay the exact line

`24:19–24:39` · 20 s · 14 words · **Locks** `24:20 P` → `24:29 H` → `24:37 C`

Keep x visible and fly through the known address, cached bytes and read ports to the 8, 4, 2, 1 locator. Hold three while the other bus changes from four to five.

> Only the wire worth one changes when five replaces four on the second input.

**Try** · Lock to the bit or pull back to the instruction.

**Accuracy** · The prior bus value is staged. Register ten already contained five. No new instruction fields appear.

### 12.07 · Enter the carry transistor

`24:39–24:59` · 20 s · 14 words · **Locks** `24:40 C` → `24:49 X` → `24:57 F`

Unfold the units AND into NAND and NOT. Enter the top N switch, show electrons drifting toward the output, then pull back as the inverter drives C1 high.

> As the lower path conducts, one wire falls low and the next rises high.

**Try** · Vary gate voltage and see the charged node discharge.

**Accuracy** · Exact chosen teaching topology in the appendix. The CPU instruction specifies a result, with many valid physical implementations.

### 12.08 · Return to x

`24:59–25:21` · 22 s · 12 words · **Locks** `25:00 F` → `25:10 H` → `25:19 W`

Follow C1, C2 and C3 into the eights lamp, then return through the result selector to the clocked write. The line resolves to x = 8.

> The circuit settles first and the clock lets the register keep eight.

**Try** · Stop just before the edge and test whether x has changed.

**Accuracy** · The four-bit locator persists until writeback. The camera reverses direction while simulated time keeps moving forward.

### 12.09 · Share the computer

`25:21–25:33` · 12 s · 12 words · **Locks** `25:22 W` → `25:31 H`

Pull back from one task into chat, music and map lanes. A timeline alternates colored slices and keeps a bookmark on each task.

> An operating system shares processor time so several apps can make progress.

**Try** · Drag a time slice and watch the waiting lanes.

**Accuracy** · Single-core scheduling illustration. Multicore execution can also be simultaneous. Timer interrupts differ from clock edges.

### 12.10 · Keep work separate

`25:33–25:44` · 11 s · 11 words · **Locks** `25:34 H` → `25:42 P`

Give two apps the same numbered address on different transparent maps. Line them up with two different rows in physical memory.

> The operating system gives each app a private view of memory.

**Try** · Select a page and try reaching a protected row.

**Accuracy** · Page table and permission checks in a separate general-purpose system. No assumption that Borg runs this OS.

### 12.11 · Send the message

`25:44–25:58` · 14 s · 17 words · **Locks** `25:45 P` → `25:56 W`

Restore the frozen chat dot, trace a request through the system to the network interface and follow the bytes into a buffer.

> Even a chat app runs many instructions to move your words from the keyboard toward the network.

**Try** · Show a system call and the completion signal.

**Accuracy** · Drivers, buffering and permissions simplified. The little sum function itself performs no network operation.

## 13 Text as numbers

**Open with** “How should a computer break our question into pieces it can reuse?”

**Ladder** · Software → Tokens

**Camera route** · keyboard → bytes → pieces → IDs

**References** · [OpenAI tokenizer](https://platform.openai.com/tokenizer) · [tiktoken](https://github.com/openai/tiktoken) · [tokenization guide](https://huggingface.co/docs/transformers/en/tokenizer_summary) · [Karpathy](https://www.youtube.com/watch?v=zduSFxRajkE) · [Tiktokenizer](https://tiktokenizer.vercel.app/)

**Explain it back** · Why can two similar-looking strings get different IDs, and what can you tell about meaning from an ID alone?

### 13.01 · Bring back the question

`25:58–26:15` · 17 s · 25 words (12 opening + 13 line) · **Locks** `25:59 W` → `26:13 F`

Unfreeze just the question bubble. Pick up W from **What is the capital of France?** and drop it into the eight bulbs from section 3.

> The question travels as bytes, just like the name we lit up earlier.

**Try** · Tap W, a space and the question mark.

**Accuracy** · W = 87 = 01010111. Question text only. Analysis jumps to the receiving service, with transport replayed in 17.

### 13.02 · Try two extremes

`26:15–26:27` · 12 s · 14 words · **Locks** `26:16 F` → `26:25 P`

One tray cuts every letter apart and another gives every whole word a separate slot. Feed a new spelling into both.

> Letters make long lists, but a fixed word list can miss a new spelling.

**Try** · Type a made-up word and compare counts.

**Accuracy** · Whole-word and character methods can work. This is a tradeoff.

### 13.03 · Learn reusable pieces

`26:27–26:40` · 13 s · 15 words · **Locks** `26:28 P` → `26:38 F`

Put a few repeated letter pairs in a tiny practice text, count adjacent pairs, merge a frequent pair and count again.

> A computer can learn common chunks of text by joining pieces that often appear together.

**Try** · Choose a pair and see how much shorter the list becomes.

**Accuracy** · Miniature byte-pair encoding lesson. The actual tokenizer uses an existing merge ranking with its own splitting rules.

### 13.04 · Use the real splitter

`26:40–26:50` · 10 s · 9 words · **Locks** `26:41 F` → `26:48 F`

Restore the exact sentence. Let boundaries settle around seven pieces, keeping the leading spaces visible as small dots.

> Each piece from this splitter is called a token.

**Try** · Edit the question to Germany or restore France and compare the changed piece.

**Accuracy** · Use the verified o200k_base encoding in the worked example. Display the exact original bytes on inspection.

### 13.05 · Numbers on drawers

`26:50–27:01` · 11 s · 11 words · **Locks** `26:51 F` → `26:59 P`

Lower each colored piece onto a numbered slot. Scramble the drawer positions and keep the piece and label paired.

> A token ID tells us which piece to look up.

**Try** · Select any of the seven IDs to light its exact text.

**Accuracy** · IDs are table keys. A bigger ID says nothing about meaning or importance. Reuse the same shape at every occurrence.

### 13.06 · A space changes the key

`27:01–27:12` · 11 s · 10 words · **Locks** `27:02 P` → `27:10 F`

Pull a space away from France and show 10128 changing to 56501. Add it back and snap the strip into the original order.

> Even a space can change which piece the tokenizer finds.

**Try** · Toggle the space and round-trip the bytes.

**Accuracy** · Test the pieces in isolation. Re-encode the entire sentence when editing because neighboring boundaries can change.

### 13.07 · What is missing?

`27:12–27:24` · 12 s · 14 words · **Locks** `27:13 F` → `27:22 H`

Lay the question’s seven numbered keys in order. Slide two unrelated keys beside each other and try to compare them with a ruler.

> A number can name a piece without telling us how two pieces are related.

**Try** · Drag the keys into numerical order and restore the sentence.

**Accuracy** · This is the need for useful coordinates. Keep the actual seven IDs visible for the next handoff.

## 14 Vectors, matrices and GPUs

**Open with** “How can we compare many clues at once?”

**Ladder** · Tokens → GPU

**Camera route** · number line → arrows → grid → accelerator → tile

**References** · [3Blue1Brown vectors](https://www.3blue1brown.com/lessons/vectors) · [matrix multiplication](https://www.3blue1brown.com/lessons/matrix-multiplication) · [Triton](https://triton-lang.org/main/getting-started/tutorials/03-matrix-multiplication.html) · [Hopper](https://developer.nvidia.com/blog/nvidia-hopper-architecture-in-depth/) · [H100](https://www.nvidia.com/en-us/data-center/h100/) · [CUDA guide](https://docs.nvidia.com/cuda/archive/12.6.0/cuda-c-programming-guide/index.html) · GPU 03–06, 10–12

**Explain it back** · Can you produce one output square yourself, then explain which work can happen together and what still has to wait?

### 14.01 · Two clues

`27:24–27:38` · 14 s · 18 words (8 opening + 10 line) · **Locks** `27:25 H` → `27:36 F`

Replace the failed ID ruler with two independent dials for how red and how bright a sample is. Place a dot at their intersection beside the waiting France key.

> Two measurements can describe things that a single label cannot.

**Try** · Drag either dial and predict which way the dot moves.

**Accuracy** · Handpicked features to teach coordinates. The model learns different features.

### 14.02 · Draw an arrow

`27:38–27:51` · 13 s · 16 words · **Locks** `27:39 F` → `27:49 F`

Walk one grid square right and two up, then draw an arrow from the origin and lay the steps beside it as [1, 2].

> A vector is a list of numbers we can draw as an arrow in two dimensions.

**Try** · Drag the tip through zero into negative coordinates.

**Accuracy** · Ordered components, same scale on both axes. Higher-dimensional lists need other views.

### 14.03 · Compare directions

`27:51–28:03` · 12 s · 12 words · **Locks** `27:52 F` → `28:01 F`

Overlay arrows with equal lengths. Rotate one toward its neighbor and then turn it away. Restore the lengths independently.

> When the coordinates describe useful features, similar directions can reveal similar patterns.

**Try** · Rotate one arrow or change only its length.

**Accuracy** · This interpretation depends on the features. No universal similarity rule for arbitrary vectors.

### 14.04 · Make a product with the adder

`28:03–28:14` · 11 s · 11 words · **Locks** `28:04 F` → `28:12 F`

Place three copies of two counters on the paper. Feed two plus two, then four plus two through the same sum box. Fold the row to 3 × 2.

> Multiplying by three gives the same total as adding three copies.

**Try** · Drag the copy count and watch the partial sums.

**Accuracy** · Whole numbers first. Real multipliers can add shifted partial products in parallel. Fractions and signed quantities need an appropriate representation.

### 14.05 · Multiply and add

`28:14–28:26` · 12 s · 14 words · **Locks** `28:15 F` → `28:24 H`

Flatten two arrows into matching slots. Move 1 × 3 and 2 × 1 onto the page, then add the products using the earlier sum box.

> Multiplying matching entries and adding the results gives a comparison called a dot product.

**Try** · Slide one component through zero to negative and watch the total change.

**Accuracy** · Default dot product 5. Length also matters. Negative numbers reverse direction.

### 14.06 · From one row to a table

`28:26–28:36` · 10 s · 8 words · **Locks** `28:27 H` → `28:34 P`

Stack [1, 2] above [3, 0] and turn two comparison lists into columns in a second grid.

> A matrix is a rectangular table of numbers.

**Try** · Select any row and a compatible column.

**Accuracy** · The shared dimension must match. Keep row and column indices outside the arithmetic.

### 14.07 · Make one answer square

`28:36–28:48` · 12 s · 13 words · **Locks** `28:37 P` → `28:46 F`

Move a transparent copy of row one across column one. Flash the two product squares and drop their sum into the upper-left cell.

> Each square of a matrix product comes from one row meeting one column.

**Try** · Drag a row over a column to predict the next answer.

**Accuracy** · Use the exact 2 × 2 example below. Never overwrite either input.

### 14.08 · Multiply the whole table

`28:48–29:00` · 12 s · 13 words · **Locks** `28:49 F` → `28:58 H`

Keep one result outlined while the other three pairs travel at once. Zoom back to the long waiting question strip.

> Many rows can go through the same calculation without waiting for one another.

**Try** · Edit an input and observe just the affected output row or column.

**Accuracy** · Show a dependency if the next table uses this result. The question still has IDs at this point.

### 14.09 · Race the same work

`29:00–29:15` · 15 s · 19 words · **Locks** `29:01 H` → `29:13 W`

Give one worker a paint grid and then release a stadium of workers with the same stencil. The two finished images align.

> A graphics processing unit, or GPU, can spread a large batch of similar calculations across many workers.

**Try** · Vary the batch size or make one task depend on the previous one.

**Accuracy** · One serial worker is a baseline. CPUs also have multiple cores and vector instructions. Use operation counts, never invented fps.

### 14.10 · Inside the package

`29:15–29:27` · 12 s · 12 words · **Locks** `29:16 W` → `29:25 C`

Lift a cooler, separate the compute die from nearby stacks of memory and magnify one repeated group of arithmetic lanes.

> Thousands of arithmetic lanes can work together on a GPU.

**Try** · Select a group and dim all the others.

**Accuracy** · Example H100 SXM, 80 billion transistors, 132 active streaming multiprocessors and 16,896 FP32 CUDA cores. A lane differs from a full CPU core.

### 14.11 · Keep a group busy

`29:27–29:39` · 12 s · 13 words · **Locks** `29:28 C` → `29:37 H`

Split a 32-lane group into two decisions. Mask lanes on the first path, then show the complementary mask.

> When workers in a group take different paths, some may have to wait.

**Try** · Change the split and see the active count.

**Accuracy** · NVIDIA warp of 32 threads. Distinguish SIMT threads from SIMD data on inspection. No guaranteed one-tick completion.

### 14.12 · Take a tile

`29:39–29:51` · 12 s · 14 words · **Locks** `29:40 H` → `29:49 P`

Pull four neighboring rows and columns into a small specialist block. Raise all sixteen answers and add an old tile beneath them.

> A tensor core handles a block of multiplications and additions as one coordinated operation.

**Try** · Single-step the highlighted cell then replay the whole block.

**Accuracy** · Four-by-four teaching tile for D = AB + C. Hardware shapes and latency vary. Floating-point units differ from our four-bit adder.

### 14.13 · Feed the workers

`29:51–30:02` · 11 s · 11 words · **Locks** `29:52 P` → `30:00 X`

Follow a tile back to the memory stack, label it high-bandwidth memory (HBM), then replay the move with several rows reusing it on the chip. Waiting lanes brighten.

> Even fast arithmetic can stall while the numbers travel from memory.

**Try** · Change reuse and compare the number of trips.

**Accuracy** · H100 SXM 80 GB, peak memory bandwidth 3.35 TB/s. Distinguish measured from peak. The tile becomes the next pair of inputs.

## 15 Neural networks

**Open with** “Who chooses the numbers a useful calculation needs?”

**Ladder** · GPU → Model

**Camera route** · one point → adjustable calculation → training → layers

**References** · [3Blue1Brown · networks](https://www.3blue1brown.com/lessons/neural-networks) · [gradient descent](https://www.3blue1brown.com/lessons/gradient-descent) · [TensorFlow Playground](https://playground.tensorflow.org/) · GPU 10, 12

**Explain it back** · Can you explain one useful weight change and why the same machine can make a guess without changing its weights?

### 15.01 · Guess a color

`30:02–30:19` · 17 s · 24 words (8 opening + 16 line) · **Locks** `30:03 X` → `30:17 F`

Open the tile into a plane of red triangles and blue circles. Cover the label of one dot and keep the question in a quiet corner.

> We need a rule that can guess the color of a point it has never seen.

**Try** · Place a new point and predict its class.

**Accuracy** · Invented two-feature training task. Shape and color encode class together.

### 15.02 · Give a clue more say

`30:19–30:31` · 12 s · 12 words · **Locks** `30:20 F` → `30:29 F`

Feed the point’s two coordinates into the previous multiply-and-add animation. Turn one dial and thicken only its line.

> A weight is a number that changes how much an input contributes.

**Try** · Drag each weight through negative, zero and positive.

**Accuracy** · Sign and magnitude are independent. Keep a signed product beside each line.

### 15.03 · Move the cutoff

`30:31–30:43` · 12 s · 13 words · **Locks** `30:32 F` → `30:41 F`

Add one constant after the two products. Sweep a straight boundary across the point cloud without turning it.

> A bias shifts where the answer changes from one side to the other.

**Try** · Slide the bias and watch the same test point cross the line.

**Accuracy** · Draw the zero-score line and handle zero weights without dividing by zero.

### 15.04 · Make a soft decision

`30:43–30:57` · 14 s · 18 words · **Locks** `30:44 F` → `30:55 H`

Bend a long score axis into a smooth S and carry a marker from a negative score through zero into the upper bend.

> A neuron combines its inputs and applies a rule that can squeeze the result between zero and one.

**Try** · Scrub the score and read the output.

**Accuracy** · Sigmoid example, zero maps to one half. Other neurons use other rules.

### 15.05 · Measure a mistake

`30:57–31:09` · 12 s · 12 words · **Locks** `30:58 H` → `31:07 F`

Reveal a known blue target beside the guess. Draw the gap and build a square with that gap as its side.

> A loss is a number that grows when the guess gets worse.

**Try** · Move the prediction closer and watch the square shrink.

**Accuracy** · Use squared error on this task with blue = 1 and red = 0. Model output stays a continuous score.

### 15.06 · Which way should the dial move?

`31:09–31:21` · 12 s · 12 words · **Locks** `31:10 F` → `31:19 F`

Clone the current weight setting twice, try one small step on either side and place all three loss markers on a curve.

> A tiny trial change tells us which direction can reduce the loss.

**Try** · Predict the direction, then nudge the dial.

**Accuracy** · Finite differences illustrate slope. The actual trainer uses derivatives. A flat slope offers little guidance.

### 15.07 · Practice repeatedly

`31:21–31:32` · 11 s · 11 words · **Locks** `31:22 F` → `31:30 H`

Update one dial across several labeled dots. Pull the camera to a graph of average loss with a distinct test set.

> Training means adjusting weights using mistakes on examples with known answers.

**Try** · Step, run, pause, change the learning rate or reset the same seeded data.

**Accuracy** · Plot computed loss. It may rise. Test points never update weights.

### 15.08 · Why bend the line?

`31:32–31:42` · 10 s · 9 words · **Locks** `31:33 F` → `31:40 F`

Send a number through two straight scaling rules, first double it and then triple it. Replace the pair with one sixfold stretch and align the results.

> Stacking straight rules still gives us a straight rule.

**Try** · Change both slopes, then bend the middle step and try matching it again.

**Accuracy** · Affine layers without nonlinear activation collapse into one affine map. A bend allows more varied boundaries.

### 15.09 · Find the limit

`31:42–31:54` · 12 s · 12 words · **Locks** `31:43 H` → `31:52 F`

Move the classes into a center and outer ring. Rotate the single straight boundary until one side always includes mistakes.

> One straight boundary cannot separate this center from the ring around it.

**Try** · Try any two weights and bias.

**Accuracy** · The class threshold of one sigmoid neuron is linear.

### 15.10 · Combine partial answers

`31:54–32:06` · 12 s · 12 words · **Locks** `31:55 F` → `32:04 H`

Fan the same point to several neurons. Show each soft boundary separately, then let their outputs feed another neuron. Train until the combined contour bends.

> A neural network combines many small decisions into a more flexible one.

**Try** · Choose one or several hidden units and compare the learned contours.

**Accuracy** · One hidden layer of eight sigmoid units as a starting configuration. No promise of perfect separation.

### 15.11 · Turn the network into tables

`32:06–32:19` · 13 s · 15 words · **Locks** `32:07 H` → `32:17 P`

Align each neuron’s weights in a row and make a whole layer run as a matrix product followed by bias and a bend.

> A layer applies the same kind of calculation to many sets of weights at once.

**Try** · Peel the matrix apart into the original dials.

**Accuracy** · Without the nonlinear step, stacked affine maps collapse to one affine map.

### 15.12 · Freeze the dials

`32:19–32:31` · 12 s · 14 words · **Locks** `32:20 P` → `32:29 F`

Lock the weights and drop in an unseen dot. Its signal moves forward while the loss and adjustment arrows disappear.

> Using what a network has learned to make a new prediction is called inference.

**Try** · Toggle practice and prediction, then try a held-out point.

**Accuracy** · Show a frozen parameter checksum. This color classifier is a bridge to the language task.

## 16 Language models

**Open with** “How can a network use earlier text to predict the next piece?”

**Ladder** · Model

**Camera route** · training examples → lookup table → context → blocks → vocabulary

**References** · [Transformer paper](https://arxiv.org/abs/1706.03762) · [3Blue1Brown transformers](https://www.youtube.com/watch?v=wjZofJX0v4M) · [attention](https://www.3blue1brown.com/lessons/attention) · [attention film](https://www.youtube.com/watch?v=eMlx5fFNoYc) · [Bycroft](https://bbycroft.net/llm) · [Alammar](https://jalammar.github.io/illustrated-transformer/) · [cache](https://huggingface.co/docs/transformers/en/cache_explanation) · [generation](https://huggingface.co/docs/transformers/en/generation_strategies)

**Explain it back** · Can you distinguish a token ID from its learned row, explain who can look back at whom and predict what changes if we replace France?

### 16.01 · Replace colored dots with text

`32:31–32:47` · 16 s · 23 words (12 opening + 11 line) · **Locks** `32:32 F` → `32:45 F`

Slide labeled practice sentences across the screen. Cover the next piece and leave the earlier pieces visible.

> A language model practices guessing which piece of text comes next.

**Try** · Cover a different ending and choose between three possible pieces.

**Accuracy** · Persistent **Toy example · illustrative probabilities** from this scene through the model recap. Practice data can include licensed, public and created text.

### 16.02 · Many possible answers

`32:47–32:58` · 11 s · 11 words · **Locks** `32:48 F` → `32:56 P`

Fan candidate pieces into a numbered shelf. Give each a bar and move a marker to the piece that actually followed in the example.

> The model needs one score for each piece it could choose.

**Try** · Add a candidate and see the output table grow.

**Accuracy** · Introduce the vocabulary as the list of choices. Use a reduced vocabulary with explicit stop symbol below.

### 16.03 · Turn scores into shares

`32:58–33:12` · 14 s · 17 words · **Locks** `32:59 P` → `33:10 F`

Start all scores at zero and place one counter below each. Raise one score through 1 and 2 and show repeated multiplication by about 2.718.

> Every extra point on this scale gives a choice about 2.7 times as many counters.

**Try** · Move a score below zero and see a fraction of a share remain.

**Accuracy** · Use e to full precision. Pause at zero for one share and at one for about 2.72. A negative score gives a reciprocal.

### 16.04 · A fair comparison

`33:12–33:23` · 11 s · 10 words · **Locks** `33:13 F` → `33:21 F`

Pool all shares, divide each pile by the total and fit the results into one strip marked 100%.

> This way of turning scores into chances is called softmax.

**Try** · Raise all scores together or just one and compare the sizes.

**Accuracy** · Equal offsets leave the distribution unchanged. All probabilities use the same denominator.

### 16.05 · Practice a prediction

`33:23–33:36` · 13 s · 15 words · **Locks** `33:24 F` → `33:34 F`

Reveal the hidden training token and stretch a loss bar when its probability shrinks. Send adjustment arrows backward, then replay with new numbers.

> Training rewards the model for giving more chance to the piece that really came next.

**Try** · Adjust the target probability and compare the correction.

**Accuracy** · Next-token loss is negative log probability. Updates combine many examples. Do not present squared classifier loss as the language objective.

### 16.06 · Train long before Send

`33:36–33:48` · 12 s · 13 words · **Locks** `33:37 F` → `33:46 H`

Loop many snippets through the trainer. Flip a calendar marked Earlier, show the step count grow and freeze the learned settings beside our question.

> A large model can practice billions of predictions before you ever use it.

**Try** · Freeze a training step and separate temporary guesses from lasting settings.

**Accuracy** · Time compressed · training, then inference. Data and counts vary. Fine-tuning and alignment are summarized in notes.

### 16.07 · Why a lookup table?

`33:48–34:01` · 13 s · 15 words · **Locks** `33:49 H` → `33:59 P`

Restore the real seven IDs. Let a huge key and a small key select equally sized empty drawers, then line up familiar adjustable dials inside.

> An ID can find a drawer, but the model needs useful numbers inside it.

**Try** · Tap two keys and exchange their physical drawer positions while preserving the lookup.

**Accuracy** · IDs are discrete indexes. The teaching table uses a compact mapping from the actual IDs.

### 16.08 · How a row learns

`34:01–34:15` · 14 s · 18 words · **Locks** `34:02 P` → `34:13 F`

Use a practice example where the same piece occurs in several sentences. Trace a loss correction back to a selected row and move one dial there.

> The numbers in a token’s row can improve through practice just like the weights in our color game.

**Try** · Nudge the selected coordinate and see the practice score change.

**Accuracy** · Separate training sandbox. Real updates can affect many rows, especially with shared output weights. The frozen replay is untouched.

### 16.09 · Name the row

`34:15–34:27` · 12 s · 13 words · **Locks** `34:16 F` → `34:25 H`

Slide the France drawer into the grid, stand its numbers into the arrow from section 14 and repeat for Germany.

> The learned vector we look up for a token is called its embedding.

**Try** · Select a dot to recover its ID and row, then swivel the view.

**Accuracy** · Use a labeled illustration of learned structure. Our tiny table is hand-set so every calculation is checkable.

### 16.10 · Where countries land

`34:27–34:39` · 12 s · 12 words · **Locks** `34:28 H` → `34:37 C`

Lift the grid into a star field. Move from France to Paris and slide a copy of that arrow from Germany toward Berlin.

> Some relationships can appear as similar directions in a map of embeddings.

**Try** · Drag the two arrows onto one another and rotate the projection.

**Accuracy** · Hand-placed analogy in three display dimensions. Distances distort high-dimensional space and the arrow does not retrieve the answer.

### 16.11 · Remember order

`34:39–34:51` · 12 s · 13 words · **Locks** `34:40 C` → `34:49 P`

Swap France and capital while keeping their drawers fixed. Number the seats under all seven pieces and attach a separate position signal.

> The model also needs to know where each piece sits in the sentence.

**Try** · Drag a piece to another seat and compare content and position.

**Accuracy** · Show added position features as one design. Other models rotate queries and keys. Keep the causal mask separate.

### 16.12 · When a word changes meaning

`34:51–35:06` · 15 s · 19 words · **Locks** `34:52 P` → `35:04 F`

Place **capital city** beside **capital letter**. Keep the same starting row for capital, then draw the different nearby clues into a second row.

> A token starts with the same lookup each time, but its surroundings can change how the model uses it.

**Try** · Reveal only the words seen so far.

**Accuracy** · Use a readout after each phrase. The earlier capital state cannot use later words in a causal decoder.

### 16.13 · Keep the right clues

`35:06–35:18` · 12 s · 14 words · **Locks** `35:07 F` → `35:16 F`

Bring the question mark forward over earlier pieces. Try handing it every earlier row in equal portions, then give the place and the kind of fact more room.

> We need a way to combine clues without giving every piece the same say.

**Try** · Hand out ten counters and compare two mixtures.

**Accuracy** · Hand-adjusted example to motivate learned weights. Reset before the calculated run.

### 16.14 · Choose a row with multiplication

`35:18–35:31` · 13 s · 16 words · **Locks** `35:19 F` → `35:29 P`

Light a single slot on a strip of fourteen numbers. Multiply by the first table and watch all but one row fade as its multiplier becomes zero.

> A row of zeros with one lit slot can pick out a whole row of numbers.

**Try** · Move the one from France to Germany and compare the two outputs.

**Accuracy** · The replay uses indicator vectors for inspection. A direct lookup can skip the zero products.

### 16.15 · Three jobs

`35:31–35:44` · 13 s · 15 words · **Locks** `35:32 F` → `35:42 F`

Take one token row and make three copies. Give each a different table. Keep the same source visible over three empty outlines for a question, a match and a contribution.

> The same piece needs a way to ask for clues, be found and offer information.

**Try** · Route one row through the three tables in turn.

**Accuracy** · Three learned projections in a transformer. The small example uses fixed tables. Name each output after showing what it does.

### 16.16 · Ask for a clue

`35:44–35:57` · 13 s · 15 words · **Locks** `35:45 F` → `35:55 H`

Turn a row through a small weight table. A short arrow leaves the current position and tries to line up with earlier arrows.

> A query is a list of numbers describing what the current position is looking for.

**Try** · Drag the query tip and watch its comparisons change.

**Accuracy** · One head shown. The search metaphor describes multiplication with learned weights.

### 16.17 · Make a match

`35:57–36:08` · 11 s · 11 words · **Locks** `35:58 H` → `36:06 P`

Turn an earlier row through a second weight table. Repeat the dot product from section 14 on a pair of arrows.

> A key is the list of numbers the query compares against.

**Try** · Rotate a key and watch its matching score rise or fall.

**Accuracy** · Use a scaled dot product. The worked head has one component so its scale factor is one.

### 16.18 · Close the future

`36:08–36:20` · 12 s · 13 words · **Locks** `36:09 P` → `36:18 F`

Grow a triangle of available positions. Try to draw a line from the question’s capital to France and stop at the shaded boundary.

> A position can use itself and earlier pieces, but it cannot peek ahead.

**Try** · Move the active cursor between positions four and seven.

**Accuracy** · Apply the causal mask before softmax. The last question position can see both pieces.

### 16.19 · Divide attention

`36:20–36:31` · 11 s · 10 words · **Locks** `36:21 F` → `36:29 H`

At the final question mark, line up seven scores, reuse the positive shares animation and turn the resulting fractions into line widths.

> Attention gives stronger matches a larger share of the mixture.

**Try** · Change one match and watch all seven shares rebalance.

**Accuracy** · Use positions 1–7 with a visible denominator. Attention weights are separate from next-token chances.

### 16.20 · Bring back the useful part

`36:31–36:43` · 12 s · 12 words · **Locks** `36:32 H` → `36:41 F`

Open a third table under each source and send a fractional copy along its line. Add the copies one coordinate at a time.

> A value is the information each source contributes according to its share.

**Try** · Hide one contribution and inspect what the sum loses.

**Accuracy** · The three weight tables produce query, key and value from the same input rows. Distinguish masking and renormalizing from subtracting a term.

### 16.21 · Let the answer look back

`36:43–36:55` · 12 s · 14 words · **Locks** `36:44 F` → `36:53 H`

Replay the first two generated pieces slowly. From the answer’s capital at seat nine, draw a strong backward arc to the France at seat six.

> When the answer reaches “capital,” it can look back at “France” in the question.

**Try** · Compare the two capital seats and challenge the forbidden forward link.

**Accuracy** · Use a clearly marked preview computed by the same decoder below. A thick line alone does not prove causation.

### 16.22 · Several views at once

`36:55–37:06` · 11 s · 11 words · **Locks** `36:56 H` → `37:04 P`

Separate parallel groups of differently colored links and join their mixtures into a wider row. Keep the original row moving beside them.

> Different attention heads can collect different clues at the same time.

**Try** · Solo one head or combine the results.

**Accuracy** · General architecture view. The numeric miniature keeps one head. Do not label a head as a universal geography detector.

### 16.23 · Change one row

`37:06–37:18` · 12 s · 12 words · **Locks** `37:07 P` → `37:16 H`

Hold the mixed row beside the old row, add an update, then push through a widening and narrowing bank of the familiar neurons.

> A small network at each position transforms the clues that attention collected.

**Try** · Toggle the shortcut to compare the starting row and its update.

**Accuracy** · Show normalization as rescaling a row, residual addition, nonlinearity and a second residual. Broader decoder example with a pre-normalization convention.

### 16.24 · Stack the blocks

`37:18–37:30` · 12 s · 12 words · **Locks** `37:19 H` → `37:28 W`

Pull into a Bycroft-style perspective view with one highlighted row passing through repeated blocks of attention and neurons.

> A transformer repeats these blocks so later calculations can use earlier results.

**Try** · Expand a block back into the three tables and the neuron bank.

**Accuracy** · Block count is illustrative. Restore the tiny one-block calculation for all numbers.

### 16.25 · Read one answer at a time

`37:30–37:41` · 11 s · 10 words · **Locks** `37:31 W` → `37:39 P`

Pass the last row through a matrix with one row per candidate, revealing the score bars and the same softmax strip.

> The final scores for the next token are called logits.

**Try** · Inspect one row and drag from scores to chances.

**Accuracy** · Use every candidate in the toy vocabulary. Labels distinguish matching scores inside attention from output scores.

### 16.26 · Use the choice again

`37:41–37:54` · 13 s · 15 words · **Locks** `37:42 P` → `37:52 F`

Raise **The** from the tallest bar, append its ID and move the cursor one seat. Predict **capital** next.

> Once a piece is chosen it becomes part of the input for the next prediction.

**Try** · Switch between the highest score and a seeded weighted draw, then reset.

**Accuracy** · Canonical path always chooses the largest score. Only a sampled path uses a random draw. Show a stop limit for experiments.

### 16.27 · Save earlier work

`37:54–38:06` · 12 s · 12 words · **Locks** `37:55 F` → `38:04 X`

Freeze a rack of key and value rows. Add the newest row and compare how many old rows need rebuilding with and without reuse.

> Keeping earlier keys and values saves work when the next piece arrives.

**Try** · Toggle reuse and compare the identical scores.

**Accuracy** · KV cache stores per-layer state. A newly selected piece enters the cache when it is processed. Learned weights remain fixed.

### 16.28 · Follow the copied country

`38:06–38:27` · 21 s · 15 words · **Locks** `38:07 F` → `38:25 P`

From the reply so far, **The capital of**, show the highlighted France value traveling from seat six through the mixture to a waiting row of scores. Append France, then is.

> The country in the question helps the model fill in the country in the reply.

**Try** · Replace France with Germany at seat six and predict the next lifted bar.

**Accuracy** · The demonstration passes the country mixture into the country scores only after the piece `␠of`. The next linking word follows a fixed rule.

### 16.29 · How the last row votes

`38:27–38:46` · 19 s · 14 words · **Locks** `38:28 F` → `38:44 F`

Lay the three clue totals in front of a table. Pass the capital clue to three city rows and the France clue to the Paris row. Show a side wire from the current piece opening these paths.

> The last piece and the clues it collected work together to set the scores.

**Try** · Hide either clue, then restore it to compare all three bars.

**Accuracy** · Hand-wired readout for the piece `␠is`. Expose the exact weights in Check this step. Keep all fourteen candidates in the denominator.

### 16.30 · Where Paris wins

`38:46–39:06` · 20 s · 15 words · **Locks** `38:47 X` → `39:04 H`

At **The capital of France is**, isolate two capital positions and two France positions. Add their scaled copies to [1, 2, 0], then lift Paris above Berlin and Rome.

> In our toy example, the clues about France and capitals give “Paris” the highest score.

**Try** · Replace France in the question and rerun from the beginning and watch Berlin win.

**Accuracy** · All values come from the worked miniature. Display Toy example throughout. Show the period and stop as later decisions.

## 17 The data center

**Open with** “Where can all those numbers fit and how does the question reach them?”

**Ladder** · Model → Data center

**Camera route** · phone → radio → fiber → building → rack → server → GPU memory

**References** · [Internet basics](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work) · [TLS](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security) · [Branch data centers](https://www.youtube.com/watch?v=cTwvUqLNQrM) · [facility views](https://www.google.com/about/datacenters/gallery/) · [DGX H100](https://docs.nvidia.com/dgx/dgxh100-user-guide/introduction-to-dgxh100.html) · GPU 03, 06, 11

**Explain it back** · What crosses the network, what already lives at the server and why does sharing a machine save work?

### 17.01 · Run out of room

`39:06–39:24` · 18 s · 28 words (13 opening + 15 line) · **Locks** `39:07 H` → `39:22 W`

Pull back from one weight table, stack many more and try to fit them beside the frozen chat on the phone.

> A large model may need more memory and computing power than a phone can provide.

**Try** · Vary the count and bytes per weight to fill a capacity gauge.

**Accuracy** · Some models run locally. Example 70 billion parameters × 2 bytes = 140 GB for weights alone, before temporary storage.

### 17.02 · Leave the device

`39:24–39:36` · 12 s · 13 words · **Locks** `39:25 W` → `39:34 F`

Restart the Send event in replay. The question becomes bytes, an encrypted stream and small addressed packets, with the clear bubble retained only as a locator.

> Your app scrambles the message for privacy and sends the data in packets.

**Try** · Open a packet diagram and distinguish routing information from protected content.

**Accuracy** · HTTPS example. Packaging, transport and encryption boundaries simplified. Do not show a readable question on the link.

### 17.03 · Across the room

`39:36–39:47` · 11 s · 11 words · **Locks** `39:37 F` → `39:45 C`

Follow the network interface to an antenna. Modulated wavefronts reach a nearby access point and its receiver recovers bits.

> Wi-Fi carries the bits across the room using radio waves.

**Try** · Vary signal strength and show a retry on a failed transmission.

**Accuracy** · Simplified radio symbols and error recovery. One visible crest does not equal one bit.

### 17.04 · Across the network

`39:47–40:00` · 13 s · 15 words · **Locks** `39:48 C` → `39:58 W`

Trace the recovered data through a router, a light transmitter and a cutaway fiber. Lift the route onto a globe and show several handoffs.

> Routers guide packets onward and optical fiber can carry their data as changes in light.

**Try** · Choose another route and compare the path length.

**Accuracy** · Illustrative geography and light pulses. No claimed OpenAI route, distance or latency. Signals are regenerated along the way.

### 17.05 · Find the building

`40:00–40:10` · 10 s · 9 words · **Locks** `40:01 W` → `40:08 W`

Follow the fiber into a warehouse, drop through the roof and glide between rows of dark rack fronts under white strips.

> A data center houses many connected computers called servers.

**Try** · Slide the roof away and count racks in one marked aisle.

**Accuracy** · Representative facility. Exterior, floor plan and rack dimensions are staged.

### 17.06 · Keep it running

`40:10–40:22` · 12 s · 14 words · **Locks** `40:11 W` → `40:20 H`

Light a power path into a rack, follow cool intake air to a hot exhaust aisle and move heat to an exchanger.

> Doing all this arithmetic uses electricity and creates heat that must leave the building.

**Try** · Increase the workload and watch the qualitative heat and cooling arrows respond.

**Accuracy** · Separate power and thermal routes. Air-cooled example. Do not label a training room as a known inference site.

### 17.07 · Inside one server

`40:22–40:35` · 13 s · 15 words · **Locks** `40:23 H` → `40:33 C`

Pull a tray out and lift its cover. Pair the host CPU with eight accelerators and trace links through the central switches.

> Fast links let eight GPUs in this example share work and exchange results.

**Try** · Explode the tray and isolate an exchange between two GPUs.

**Accuracy** · DGX H100 example with eight 80 GB GPUs, NVLink and NVSwitch. Their 640 GB aggregate is distributed. No claim every request uses all eight.

### 17.08 · Bring work to the weights

`40:35–40:48` · 13 s · 16 words · **Locks** `40:36 C` → `40:46 X`

Keep resident weights lit in GPU memory. Let the service decrypt the message, prepare the token rows and assign work to a waiting machine.

> The server can reuse the same model for many questions without loading it again each time.

**Try** · Hide the weights and compare a cold start with a ready server.

**Accuracy** · Example warmed service. TLS endpoint, tokenizer and inference workers may be separate. Memory copies and scheduling are schematic.

### 17.09 · Share a batch

`40:48–41:00` · 12 s · 13 words · **Locks** `40:49 X` → `40:58 H`

Assemble rows from separate requests into one tiled product. Split their outputs back into separate queues and leave one France row outlined.

> Many people can share the same computing work while their conversations stay separate.

**Try** · Vary the batch and watch the work queue and waiting time change.

**Accuracy** · Illustrative batching with separate context and masking. Thousands of users across a service is plausible. A fixed per-server count requires measurements.

## 18 The finale

**Open with** “Can you explain what happened when you pressed Enter?”

**Ladder** · All thirteen levels, then Sand

**Camera route** · frozen glass → network → chip → charge → Paris → glass

**References** · Revisit 01, 06–12, 30–32, CPU 08–09, GPU 03, 05, 10–12 · [full numeric replay](#the-paris-replay) · [hardware route](#the-real-chip)

**Explain it back** · Starting at Enter, explain why Paris appears, what had to be learned earlier and what physically changed while this answer was produced.

### 18.01 · Resume the frozen question

`41:00–41:14` · 14 s · 18 words (9 opening + 9 line) · **Locks** `41:01 W` → `41:12 F`

Return along the outlined row to the exact frozen dot, framing **What is the capital of France?** with the opening camera and hand position.

> Let’s follow this one question all the way through.

**Try** · Hold the dot to see a translucent map of the route.

**Accuracy** · Replay of the same request. The chapters did not occur during the wait. Keep Toy example visible over the calculation.

### 18.02 · Out through the glass

`41:14–41:26` · 12 s · 8 words · **Locks** `41:15 F` → `41:20 M` → `41:24 H`

Push into the dot. Flash the byte bulbs for one second, then ride the encrypted packet from the phone through radio and light to the network entrance.

> The question leaves your phone as protected data.

**Try** · Scrub the wave into the fiber and back.

**Accuracy** · The ladder lights Bits through its Sand foundation and Software by the phone. The scale label follows the active physical object.

### 18.03 · Find the waiting machine

`41:26–41:39` · 13 s · 11 words · **Locks** `41:27 W` → `41:32 H` → `41:37 C`

Dive from the building down the cold aisle past the rack locator into the server. Restore clear text only at the receiving service and light its seven ID slots.

> The service turns your question into seven pieces in this example.

**Try** · Hold to compare the bytes and the token split.

**Accuracy** · Seven tokens for message text in the specified encoding. Other instructions and chat formatting omitted.

### 18.04 · From the server to a tile

`41:39–41:53` · 14 s · 13 words · **Locks** `41:40 C` → `41:46 H` → `41:51 P`

Follow real token rows from the lookup table into a tiny matrix window over GPU memory. Pass through the die to a tensor operation on a tile.

> The GPU combines those rows with numbers the model learned earlier.

**Try** · Trace one input value from memory to its product.

**Accuracy** · Render the computed toy operands. Hardware cutaway is representative. State the execution backend separately.

### 18.05 · Recall the switch

`41:53–42:06` · 13 s · 11 words · **Locks** `41:54 P` → `41:59 C` → `42:04 X`

Enter one multiply-and-add. A ghost of the four-column adder lasts two seconds. Peel back a logic gate, then expose the fin and the cyan channel.

> Remember the adder that carried a one into the next column?

**Try** · Slow the move and reopen the switch slider as a temporary inset.

**Accuracy** · Same arithmetic principle. The teaching adder and TinyQV are not a recovered tensor-core netlist. Freeze the canonical replay while experimenting.

### 18.06 · Return with a result

`42:06–42:19` · 13 s · 11 words · **Locks** `42:07 X` → `42:12 C` → `42:17 H`

Rise through the output wire, register, arithmetic lanes and completed matrix. A one-second memory inset holds a row as the other rows arrive.

> The changing voltages leave a new pattern of bits in memory.

**Try** · Compare the stored row before and after the multiply.

**Accuracy** · Data dependence, with no suggestion that one electron travels through the machine. The outward camera move continues through the following scenes.

### 18.07 · Read the question together

`42:19–42:32` · 13 s · 11 words · **Locks** `42:20 H` → `42:25 P` → `42:30 F`

Keep the seven question IDs visible. Rebuild the first attention mix at the question mark, highlight both clues and show the first output scores.

> Our toy model starts every answer with the same piece, “The.”

**Try** · Drag between the attention and output tables.

**Accuracy** · One whole prompt pass before decoding. The question mark has access to both earlier words. Use the exact trace below.

### 18.08 · One new piece at a time

`42:32–42:58` · 26 s · 13 words · **Locks** `42:33 F` → `42:45 H` → `42:56 W`

As the view recedes, append **The**, `␠capital`, `␠of`, `␠France`, `␠is` in five distinct passes. Keep the next query beside the growing cache.

> Each new piece changes what the model can use for its next guess.

**Try** · Drag a prefix slider and inspect the active seat and cached rows.

**Accuracy** · Server and client lanes run in parallel. Each chosen piece travels back through the return link in order. Rendering may buffer chunks.

### 18.09 · Why this city?

`42:58–43:18` · 20 s · 16 words · **Locks** `42:59 H` → `43:08 C` → `43:16 F`

Enlarge the two France contributions in the traveling inset while the physical camera keeps retreating. Sum them, light the result tile and rank all fourteen scores.

> After “The capital of France is”, the highest score belongs to “Paris” in our toy model.

**Try** · Replay from the question with Germany, then restore France.

**Accuracy** · Seat twelve gives Paris 3 and Berlin and Rome 1 each. Keep the illustrative distribution tag. Recompute the whole alternate prefix.

### 18.10 · Bring Paris home

`43:18–43:32` · 14 s · 13 words · **Locks** `43:19 F` → `43:25 H` → `43:30 W`

Send the selected ID through the reverse lookup. Carry the decoded text through the protected return path while the view widens over the racks and globe.

> The service sends back text that your phone can draw on the screen.

**Try** · Pause over the leading space in `␠Paris`.

**Accuracy** · The service decodes text. Network packets can carry partial or multiple pieces. No raw token ID directly lights pixels.

### 18.11 · Finish the sentence

`43:32–43:48` · 16 s · 6 words · **Locks** `43:33 W` → `43:40 M` → `43:46 C`

Follow the last decoded piece into the chat, draw the period after Paris and let the stop decision extinguish the dots. The camera clears the phone.

> The capital of France is Paris.

**Try** · Slide across the full answer to replay all seven visible arrivals.

**Accuracy** · The stop signal produces no visible characters. The scroll displays each prefix exactly once during a continuous pullback.

### 18.12 · Glass to sand

`43:48–44:04` · 16 s · 15 words · **Locks** `43:49 C` → `43:56 M` → `44:01 W`

Match the final period to its dark pixel, then to the opening glint. Glass dissolves into the same seeded grains as the camera reveals the hand. Let the last grain settle.

> You started with a question and ended with an answer built from tiny electrical changes.

**Try** · Hold the glint to trace the whole route backward without resetting scroll.

**Accuracy** · Visual dissolve to the original sand. Glass and the silicon chip have different manufacturing paths. End with a three-second rest.

## Worked examples

These are the values behind the drawings. Reveal one calculation at a time as the viewer follows a wire, a row or a bar. Put the full arithmetic behind **Check this step**. Use the same functions for the explanation, interaction, tests and replay.

### One addition

**Can a circuit answer the right question?** For each pair, light the corresponding row. To test the puzzle, let `N(a,b)` mean NAND. Connect both pins to a for NOT. Invert `N(a,b)` for AND. Feed the two inverted inputs to NAND for OR. For XOR, share `d = N(a,b)` between two branches and join them as `N(N(a,d), N(b,d))`. The reward is four correct lamp states.

| a | b | NOT a | AND | OR | NAND | XOR |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | 1 | 0 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 1 | 1 | 1 |
| 1 | 1 | 0 | 1 | 1 | 0 | 0 |

**Keep the paper above the circuit.** At each place, let `p = A XOR B`. The sum is `p XOR incoming`. The carry is `(A AND B) OR (p AND incoming)`. Solve from the right. Each outgoing bit becomes the next incoming bit. The low four places stay pinned on the same side through every later replay.

| Locator | Eights | Fours | Twos | Ones |
| --- | ---: | ---: | ---: | ---: |
| Read port A, b = 3 | 0 | 0 | 1 | 1 |
| Read port B, a = 4 → 5 | 0 | 1 | 0 | 0 → 1 |
| Old answer | 0 | 1 | 1 | 1 |
| Incoming, after the change | C3 = 1 | C2 = 1 | C1 = 1 | 0 |
| Settled sum | 1 | 0 | 0 | 0 |
| Outgoing | C4 = 0 | C3 = 1 | C2 = 1 | C1 = 1 |

For the units carry the incoming bit is fixed at zero. Expand AND into a NAND followed by an inverter. A already holds the lower N switch on. B rises and closes the upper N switch while the last parallel P path turns off. The stored charge at Y changes through the lower path, Y falls and the inverter raises C1. Show **C1 sets, then C2, then C3, then the top sum bit settles** in sync with the four lights. The result is eight. Hardware has finite delays and can briefly show other patterns. Leave an unsettled cell dashed until its illustrated inputs are stable.

**Follow the same plus sign.** Keep Python `x = a + b` beside this C function.

```c
unsigned sum(unsigned a, unsigned b) {
    unsigned x;
    x = a + b;
    return x;
}
```

Use the [checked RV32I compilation](PROGRESS.md) with Zig 0.13.0’s Clang driver and `-target riscv32-freestanding -mcpu=generic_rv32 -O2`. Start with a = 5 in x10 and b = 3 in x11. The compiler may exchange the two inputs because addition commutes. In `add a0, a1, a0` the destination comes first. The later `ret` is a separate instruction.

| Bits | 31–25 | 24–20 | 19–15 | 14–12 | 11–7 | 6–0 |
| --- | --- | --- | --- | --- | --- | --- |
| Field | funct7 | rs2 | rs1 | funct3 | rd | opcode |
| Pattern | 0000000 | 01010 | 01011 | 000 | 01010 | 0110011 |
| Trace | ADD family | read x10 | read x11 | ADD family | write x10 | register operation |

At an illustrative address `0x1000`, read `33 85 A5 00` in increasing address order. Reassemble these little-endian bytes as `0x00A58533`. Fetch advances the example pointer to `0x1004`. Decode selects both register ports. Execute selects ADD. Writeback enables x10 only after its new value settles. Branch, data read and data store stay off. The earlier four is the previous value of a demonstration wire. This instruction reads five. The design uses a four-phase teaching CPU to expose work a real implementation may overlap or split further.

### The real chip

The [linked Tiny Tapeout entry](https://www.tinytapeout.com/chips/ttihp26a/tt_um_tt_tinyQV) is **project 13, Borg Tiny GPU**, containing a TinyQV RV32EC CPU. Label the zoom **Inside Borg · TinyQV CPU example** when inspecting CPU source, then **Borg project area** over the layout. The later inference server uses a separate accelerator example.

1. Start at the [shuttle submission](https://github.com/TinyTapeout/tinytapeout-ihp-26a/tree/e487f6be831aa2b1c80ae5f4b192f09f833de0e2/projects/tt_um_tt_tinyQV). Use its `commit_id.json` to follow the [four-bit arithmetic source](https://github.com/gonsolo/Borg/blob/2ad3ff34ae6eefb7cd9e9c06109d44c710315559/tinyqv/src/cpu/Alu.scala#L22-L25). The line `val sum = a_for_add + b_for_add + cy_in.asUInt` uses widened operands to preserve carry. Label Chisel → generated SystemVerilog → synthesized gates. Credit Michael Bell 2024 and the Chisel conversion by Andreas Wendleder 2026, Apache 2.0.
2. Open the [submitted gate-level Verilog](https://github.com/TinyTapeout/tinytapeout-ihp-26a/blob/e487f6be831aa2b1c80ae5f4b192f09f833de0e2/projects/tt_um_tt_tinyQV/tt_um_tt_tinyQV.v#L14536-L14538). This actual NAND uses an ALU control signal. Move a new marker to **Control example** before displaying it.

```verilog
 sg13g2_nand2_1 _09803_ (.Y(_02410_),
    .A(\i_tinyqv.cpu.alu_op[3] ),
    .B(net2583));
```

3. Open [the paired physical layout](https://github.com/TinyTapeout/tinytapeout-ihp-26a/blob/e487f6be831aa2b1c80ae5f4b192f09f833de0e2/projects/tt_um_tt_tinyQV/tt_um_tt_tinyQV.oas). The submission provides **OASIS**, which carries the polygon layout required for the GDS zoom. Read it directly. If a tool requires GDSII, export a derivative and compare its geometry with the original. The top cell `tt_um_tt_tinyQV` spans **854.4 × 313.74 µm**. The file has 50 cell definitions, one micrometer per user unit and one nanometer database precision.
4. Use the unrotated, unreflected `sg13g2_nand2_1` reference at **(88.8, 253.26) µm**, measured at its origin. Caption **Same gate type**. Matching the type alone cannot locate `_09803_`. Require a placement record or independently matched connectivity before naming a specific instance. Carry a corner locator from the full project through the cell and back.
5. During implementation read the hierarchy offline, preserving arrays, transforms, holes, datatype and original coordinates. Use the [pinned IHP process layer map](https://github.com/IHP-GmbH/IHP-Open-PDK/blob/cb7daaa8901016cf7c5d272dfa322c41f024931f/ihp-sg13g2/libs.tech/klayout/tech/sg13g2.lyp). Start with drawing pairs Activ 1/0, GatPoly 5/0 and Cont 6/0. In order, the six visible routing levels are Metal1 to Metal5 and TopMetal1 at 8/0, 10/0, 30/0, 50/0, 67/0 and 126/0. Connect them at Via1 through Via4 and TopVia1 at 19/0, 29/0, 49/0, 66/0 and 125/0. Keep labels, fill and auxiliary masks distinct.
6. Triangulate footprints, extrude mapped materials, reuse repeated cells and tile the overview by zoom level. Preserve the plan scale throughout. Label heights schematic unless verified from the process cross-section. Check a plan overlay against KLayout at the project, cell and contact scales. Compare bounds, layer occupancy, vias and holes. Keep this planar process, the illustrative FinFET and the separate 72-layer performance scene visibly distinct.

Pin the two SHA-256 digests before conversion.

| Input | Digest |
| --- | --- |
| `tt_um_tt_tinyQV.oas` | `eb32d2405ecee7bc0059d9c2086608b2a828ed8b0ba6fa89870dedf8d7265268` |
| `tt_um_tt_tinyQV.v` | `13cbe6c3e5e9931a88c7ccc3a19bfd44df28ee5e137296e131060e6761f1d2b8` |

### From one square to a trained rule

- **One square.** Row `[1, 2]` meets column `[3, 1]`. The products land on 3 and 2. The sum is 5. Fill `[[1,2],[3,0]] × [[3,1],[1,2]] = [[5,5],[9,3]]`. Let the serial worker and the stadium compute that same table before scaling the race up. Mark this as a scheduling analogy. CPUs also exploit parallelism.
- **A tile.** In the separate four-by-four example pick one row `[1,2,0,1]` and column `[2,1,3,0]`. Their products sum to 4. Add the old cell 4 and show 8 at that position in `D = AB + C`. Keep the other fifteen calculations visible at lower contrast.
- **One dial.** A point `(1,0)` is blue. Start at weights and bias zero. The weighted sum z is zero. The S curve `p = 1/(1 + exp(−z))` gives one half. Squared loss `(p − target)²` is 0.25. Hold the other dials still and raise the first weight to 0.2. The guess rises to 0.5498 and loss falls to 0.2026. Show both squares to scale.
- **Many dials.** First animate the slope of average training loss with two trial steps. Then use derivatives to update each weight a small distance down that slope. Seed and separate training and test points. Plot the measured losses independently, including setbacks. Use a second task with a center and a ring, six hidden units and a nonlinear output. Give the single boundary a fair trial first. Freeze parameters while a held-out point or question travels forward.

### The Paris replay

**What is real here?** The text boundaries and identifiers use the public `o200k_base` encoding. The tiny decoder, maps, scores and probabilities are hand-designed to make every contribution inspectable. It can complete two prepared examples. It has no general knowledge of geography. The trained color classifier demonstrates learning separately. Show the probability label beside the first generated bars. Leave **Toy example · illustrative probabilities** on the calculation from the first bar to the final stop. The model, machine and network route are educational examples. We have no trace of a private ChatGPT request.

**Read the drawers.** A `␠` shows a literal leading space. In the implementation compare the exact strings byte for byte with the decoded IDs. The prefix keeps the question and reply as separate turns joined in the demonstration without extra template tokens.

| Text | Pieces in order | IDs in order |
| --- | --- | --- |
| What is the capital of France? | `What` · `␠is` · `␠the` · `␠capital` · `␠of` · `␠France` · `?` | 4827, 382, 290, 9029, 328, 10128, 30 |
| The capital of France is Paris. | `The` · `␠capital` · `␠of` · `␠France` · `␠is` · `␠Paris` · `.` | 976, 9029, 328, 10128, 382, 12650, 13 |
| Alternatives | `␠Germany` · `␠Berlin` · `␠Rome` | 17237, 21230, 27388 |
| Space experiment only | `France` · `Paris` | 56501, 72782 |

**Make a row the viewer can inspect.** In the replay use one slot for each of the thirteen distinct pieces in the first three rows plus a local stop symbol. A lookup lights one slot. That gives a fourteen-number starting vector, with one 1 and thirteen zeros. Multiplying by a table selects its corresponding row. Show the product before hiding the zeros. The row gives a query, a key and three value numbers. The 3D country map is a separate visual analogy. Real embeddings typically have many learned, nonzero coordinates.

| Token row | Query | Key | Value [capital, France, Germany] |
| --- | ---: | ---: | --- |
| `␠capital` | 1 | ln 2 | [5, 0, 0] |
| `␠France` | 0 | ln 4 | [0, 5, 0] |
| `␠Germany` | 0 | ln 4 | [0, 0, 5] |
| `?`, `␠is` or `␠of` | 1 | 0 | [0, 0, 0] |
| Other rows | 0 | 0 | [0, 0, 0] |

**Watch the current position read.** Cover later positions. Multiply its query by each visible key, then apply softmax to that row. The key has one coordinate so the usual square-root scale is one. With query 1, the three kinds of visible positions receive 2, 4 or 1 counters because raising e to ln 2 gives 2 and raising e to ln 4 gives 4. With query 0, every visible position gets one counter. Divide each pile by the total, multiply each value row by its fraction and add. Call the three resulting coordinates C, F and G. The simple replay uses order only through the prefix boundary and active piece. The larger architecture demonstration also shows position information, multiple heads, normalization and repeated blocks.

- At seat four the question’s `␠capital` cannot see seat six. At seat seven the question mark can see both, giving **11 counters** and a mixture `[10/11, 20/11, 0]`.
- At seat nine the reply’s `␠capital` can see the earlier country. Thicken its backward link. Let the reader compare the two positions. The fixed opening words in this small example depend on the active piece alone.
- At seat ten, after `␠of`, one France row contributes 20/15. That positive score copies the country. Swapping the country at the input changes this choice.
- At seat twelve, after `␠is`, eight ordinary positions, two capital positions and two France positions give `8 + 2×2 + 2×4 = 20` counters. The attention product for the France coordinate is `(4/20)×5 + (4/20)×5 = 2`. The capital coordinate is `(2/20)×5 + (2/20)×5 = 1`. The full result is **[1, 2, 0]**.

**Read out a score for every possible next piece.** Keep the active piece’s identity beside the mixture in a separate set of slots. Show the following as a small fixed layer and output table. Every unassigned score is zero, which still gets one counter at softmax. A connection conditional on a particular input can use `max(0, value + 8 × (indicator − 1))`, with indicator 1 for a match and 0 otherwise. The mixture coordinates are nonnegative and sum to at most 5. This gate suppresses a clue when the input does not match.

| Active piece | Score assignments, including alternatives |
| --- | --- |
| `?` | `The` gets 4 |
| `The` | `␠capital` gets 4 |
| `␠capital` | `␠of` gets 4 |
| `␠of` | `␠France` gets F and `␠Germany` gets G |
| `␠France` or `␠Germany` | `␠is` gets 4 |
| `␠is` | `␠Paris` gets C + F, `␠Berlin` gets C + G and `␠Rome` gets C |
| `␠Paris`, `␠Berlin` or `␠Rome` | `.` gets 4 |
| `.` | Stop gets 4 |

**Why does Paris win?** At seat twelve the scores are 3, 1, 1 and eleven zeros. Paris gets `exp(3) / (exp(3) + 2 × exp(1) + 11)`, about **55.0%**. The default demonstration takes the largest score at each of eight decisions, including stop. Show the entire distribution before choosing. Highest-score selection is deterministic even when a winner has less than half the mass. Weighted sampling is a separate seeded experiment with a reset and a length limit. Never force that path to produce Paris.

**Try Germany.** Replace only seat six and clear the affected cache. Rerun from the question. The decoder copies Germany at seat eleven and produces `[1, 0, 2]` at seat twelve. Berlin now gets 3, Paris and Rome get 1. Decode **The capital of Germany is Berlin.** Changing the chart label without recomputing the prefix fails this test.

**Follow one actual product.** In the finale highlight the seat-twelve row of attention weights multiplied by the France column of values. Show the two terms above arriving from seats six and eleven. Keep the operands linked to the very same replay used in section 16. For the accelerator inset run that product on a supported tensor-core GPU, padding the small matrices with zeros to fit a supported tile. Record device, precision, shape, kernel, profiler evidence of matrix instructions and error against the reference. Replay the verified operands and result under **Recorded hardware run** only when that evidence exists. The interactive WebGL2 visualization draws the computation locally. If the accelerator capture is pending, label the view **Simulated hardware** and keep that production item open. Exact transistor placement inside a proprietary unit is schematic.

## Build and review order

1. **Review this entire storyboard first.** No implementation changes in this round. Keep the existing overview, wafer study and 72-layer stress test as historical comparisons. The earlier Safari p95 and long-frame misses remain in [the log](PROGRESS.md).
2. **After approval, build the shared foundation.** Use Three.js with WebGL2, native pinned scroll, reversible camera interpolation, the ladder, shared color and material definitions, ruler, anchors, jump menu, inputs and accessible alternatives. Wire in the seeded benchmark, fixed cameras, screenshot capture and judge procedure before adding content. Confirm matching states on forward and reverse travel.
3. **Build only sections 01–03 for the first review.** Traverse the exact frozen chat, hand, circuit and binary sequence with no clicks. Then cut the wire, vary the voltage, light five and type a name. Check the transition back to the sand grain at the boundary. Capture all fixed views and deliver representative screenshots and a continuous clip including interaction. **Stop here for review and the M5 result before building section 04.**
4. **After the slice passes and is approved**, continue in order, one section and one measured change at a time. Maintain the `x = a + b` trace through 08–12, the question through 13–18 and the three different clocks. Recheck every affected earlier section. Repeat the heavy stack separately after shared rendering changes. Render the full 1080p60 voiceover film only after the site passes.

### Evidence for every render round

- Fix seed `130571`, viewport, device scale, preset, visual time, camera, widget state and scroll direction. Save a manifest with each capture. Use `evidence/<round>/<section>/<scene>-<lock>.png` and neighboring motion clips, before/after JSON and per-judge JSON. Include transitions and edited controls. Capture defaults again after reset. Keep rendered evidence independent of frame rate.
- Give three independent judges only the fixed-view screenshots and rendered clips, with reference comparisons for the visual judge. Keep code, script, intended answers and previous scores hidden. Require JSON with per-section scores, frame IDs, concrete issues and suggested fixes. Store raw returns and summarize every score and path in [PROGRESS.md](PROGRESS.md).
- **Visual ≥ 8/10.** Score lighting, materials, composition, motion, labels and atmosphere individually from 1–10. Compare physical views side by side with [Branch frames](REFS.md), math against the cited 3Blue1Brown examples and control feedback against Ciechanowski. Examine stills and motion at readable scale.
- **Accuracy ≥ 8/10 with no unresolved factual errors.** Review as a process engineer, CS professor and ML researcher. Trace currents, arithmetic, time, geometry, labels and probabilities. Flag any unlabeled shortcut. Give the complete addition trace across 08–12 an extra pass to 9+.
- **Clarity ≥ 9/10 for each section.** A curious sixteen-year-old with zero CS or EE background must explain the mechanism in their own words and predict a change. Collect the unaided explanation first. Then ask the section’s question without showing notes. A failed explanation fails the section regardless of score. For 18 separately require ≥ 9/10 on **“I understand what happened when I pressed Enter.”** The learner must connect switches to arithmetic, the earlier training to fixed weights, the incoming text to the city score and the reply to the screen.
- Build and run Playwright. Check every implemented entry, scroll, resize, reverse, keyboard and touch access, labels, jump, zoom, widget, reset and completion. Require zero console errors. Carry the open texture-memory limit from round 00 into foundation review and agree a numeric cap before enforcing it. Keep each section within 400 draw calls, 1.5 million visible triangles and that texture budget. Record texture bytes and lazy-load each chapter. Fix factual issues first, then confusion, then the weakest visual dimension. Keep no lower section score. Revert and log a failed experiment. Commit every passing change with its measured results.

### BENCH NEEDED procedure

At every GPU-cost checkpoint stop and write **BENCH NEEDED** in [PROGRESS.md](PROGRESS.md) with deployed commit, exact runnable URLs, chapter list, preset and result required. Keep these separate from the old release’s benchmarks. Cloud runs check instrumentation and regressions. Only the physical machine can clear the gate.

1. On the M5 MacBook Air turn Low Power Mode off, use a 60 Hz display, Chrome at 100% zoom and a **2940 × 1666 render buffer**. Keep the tab visible. Verify the reported size, native scale and no hidden interval.
2. Run `?bench=1` for the complete implemented path, then `?bench=1&chapter=N` for the changed sections. At the slice use N = 1, 2, 3. Use `&preset=native&scale=1` for the native comparison and record overrides `&preset=X&scale=Y` separately. Run the independent `?bench=1&scene=stack` control when shared graphics change. Confirm actual routes before publishing the checkpoint.
3. Use **Copy results**. Return the complete per-section JSON with seed, browser, device ratio, preset, scale, load and shader compile times, frame count, average fps, p50/p95/p99/worst ms, counts over 16.7 and 33.3 ms, resolution history, drops, draw calls, triangles, texture bytes, visibility and completion. Include disjoint status and GPU timings for shadows, main, AO, bloom, volumetrics and post via `EXT_disjoint_timer_query_webgl2` when available. Report unavailable values as null.
4. Hold **60 fps**, **p95 ≤ 16.7 ms**, **worst ≤ 33 ms**, **zero frames over 33.3 ms** and **zero resolution drops**. Retain misses, including stalls. Compare before and after at the same settings. A partial, hidden or scaled run cannot qualify.
5. Use measurements to try one change at a time, such as shader precompilation, instancing, compressed geometry or textures, level of detail, baked lighting, depth-aware upsampling or avoiding frame allocations. Recheck images, clips and timings. Spend recovered capacity on resolution first, then light and atmosphere. Record the decision, reasons and next step.
