# From sand to Paris

**Production storyboard** · 18 sections (16a and 16b reviewed separately) · 211 scenes · 449 fixed views · 47:11 at the suggested reading pace

**What is the capital of France?** A thumb presses Enter. Three dots pulse once. We leave the answer hanging while we learn how to make one electrical decision and how to combine billions of them. The same phone, question and unfinished pulse return for the final descent. The answer arrives a piece at a time. Only then does the glass dissolve into the sand we started with.

[Implemented preview](#implemented-preview) · [Scene index](#scene-index) · [How to read a scene](#how-to-read-a-scene) · [One addition](#one-addition) · [TinyQV source and layout](#the-real-chip) · [The Paris calculation](#the-paris-replay) · [Build and review order](#build-and-review-order) · [Reference frames](REFS.md)

This replaces the earlier storyboard and narration plan. It describes the proposed experience. The [previous release](https://github.com/adityapandey1221/sand-to-silicon/tree/82328a68045cd99b003e5bd55323fbd6e603e6b7) remains available for comparison.

## Implemented preview

The first review covers sections 01–03, from 0:00 to 4:47 across 24 scenes and 48 fixed views. Section 02 still starts at 0:58, section 03 at 2:56, and the preview ends at the handoff to section 04 at 4:47. Native vertical scroll advances the pinned stage. The camera follows the same path in reverse, while local animation such as the waiting dots can continue at a fixed timeline position. [Preview routes and capture commands](README.md)

**Opening and freeze.** The hero starts on the submitted question and waiting dots, on a phone above a ridge of sand. As the reader leaves the hero, the preview rewinds the visible question to an empty composer. The next scene types the default question, sends it, and restores the dots. The following scene freezes the chat, magnifies the waiting indicator and introduces the chips doing the computation before the rewind to sand. The hand scene labels the ruler for the hand and identifies the enlarged quartz grain separately. A selectable Quartz → Silicon wafer → Transistor inset shows extraction and purification, wafer slicing, then patterning and wiring. The diagram condenses a longer process. The phone displays a local simulation. The answer remains pending for the planned finale.

**Electricity and Bits.** The atom model highlights an electron and its attraction to the positive center. The copper and glass views distinguish mobile electrons from the fixed atoms. The labeled water and electrical loops pair pressure with voltage and flow rate with current. The live closed-circuit readout spells out volts, ohms and amps and shows current from voltage divided by resistance. The switch opens both loops in the comparison, darkens the bulb and brings the electrical current to zero. The slow-motion control separates the spread of the electrical push from charge drift.

The ladder keeps Sand as the physical scale and shows Electricity or Bits as the active lesson. A new leftmost bit splits the old patterns into two groups, reaching 256 patterns after eight choices. The place-value view shows 101 as 4 + 0 + 1 and steps from 011 to 100. The text demo shows A as 01000001 and can inspect each UTF-8 byte in a typed name. The editable 16-bit grid reads left to right and top to bottom. The eight switches display and edit the bottom two rows. The last scene compares a bank of 64 demonstration switches with a labeled phone outline and reports when the bank fits.

Selected camera handoffs fade in an incoming pose before the scene boundary. The blend follows scroll time in either direction. The runtime uses a cached destination frame during the overlap and respects reduced motion in normal viewing. The published review includes five stills and a 10 fps highlight clip with fades through dark between selected shots. [Public review media](README.md#r51-review-media) · [R5.1 evidence and open review findings](PROGRESS.md#r51--corrected-ruler-captions-and-review-clip)

The captions below reflect the rendered preview. The original text-only review still uses its own [caption transcript](evidence/paris/text/captions.txt).

| Scene | Start | On-screen caption |
| --- | ---: | --- |
| 01.05 Catch the grains | 0:47 | Before you pressed Send, your phone already had tiny switches. They’re built on silicon, an element found in quartz sand. |
| 02.01 A lamp and a gap | 0:58 | Wires connect the battery to the bulb. Close the switch to complete the loop and light the bulb. |
| 02.02 Inside matter | 1:12 | Look inside the wire and you’ll find tiny building blocks called atoms. |
| 02.03 A movable charge | 1:24 | An electron is a tiny particle with negative charge. Charge is what makes it respond to an electric push or pull. |
| 02.04 Two materials | 1:36 | The dots model electrons. In copper, some drift between atoms while the atoms stay put. In glass, the electrons stay close to their atoms. |
| 02.05 Give the flow a reason | 1:47 | A pump creates a pressure difference that drives water. A battery creates voltage, an electric push on charge already in the wires. |
| 02.06 Voltage | 1:59 | The pipe width and circuit resistance stay fixed. Raise the voltage to increase the current. Raising the pressure difference increases water flow. |
| 02.07 Current | 2:10 | Amps count charge per second. The markers show how much charge or water passes each second. |
| 02.08 Resistance | 2:21 | Keep voltage the same and raise resistance. The current falls, just as less water flows through a narrower pipe. |
| 02.09 A fast push | 2:32 | The water loop is a comparison for flow. Charge is already in the wires. The electric push spreads quickly, while the electrons drift slowly. |
| 02.10 Break the loop | 2:44 | Shut the valve and water stops. Open the switch and current stops. Both need an unbroken path all the way around. |
| 03.01 Agree on two states | 2:56 | Close the switch to turn it on. Current flows and the lamp lights. Open the switch to turn it off. |
| 03.02 Name one choice | 3:09 | A bit has two possible values. Here, we read a dark lamp as 0 and a lit lamp as 1. |
| 03.03 Double the patterns | 3:21 | Keep the old bits the same. Add a 0 or a 1 on the left of each old pattern. Every old pattern now gives you two. |
| 03.04 Count by place | 3:33 | Start at 1 on the right and double as you move left. Each 1 adds its place value. Each 0 adds nothing. |
| 03.05 Cross a boundary | 3:45 | 011 lights 2 and 1, so it means 3. One higher is 100: only the switch worth 4 is lit. |
| 03.06 Eight bits make a byte | 3:58 | Start with one empty pattern and double once per switch. Eight switches give 256 patterns, from all off (0) to all on (255). |
| 03.07 Give a pattern meaning | 4:11 | The 1s in 01000001 add up to 64 + 1 = 65. ASCII is an agreed code for text. It assigns the number 65 to A. |
| 03.08 Draw with bits | 4:23 | The picture’s 16 pixels take 16 bits. White is 1 and dark is 0. The eight switches show one byte at a time, here the bottom two rows. |
| 03.09 Run out of room | 4:35 | Tiny switches called transistors set voltages high for 1 or low for 0. Chips use those bits in the calculations that produce ChatGPT’s answer. |

## Scene index

Each question opens its section in the reader’s own words. Show the problem visually before the first explanation. The questions in the last column below are the opening lines, followed by the scene sentences. Do not stack them. The time column is a reference for the camera and voice pass. A reader can stop anywhere.

| Section | Start | Scenes | Opening question |
| --- | ---: | ---: | --- |
| [01 The hook](#01-the-hook) | 00:00 | 5 | What happens when you ask ChatGPT a question? |
| [02 Electricity](#02-electricity) | 00:58 | 10 | What makes a bulb light up? |
| [03 Bits](#03-bits) | 02:56 | 9 | How can a switch spell your name? |
| [04 Sand to wafer](#04-sand-to-wafer) | 04:47 | 10 | How can we turn rough sand into a smooth home for tiny switches? |
| [05 Semiconductors](#05-semiconductors) | 06:58 | 8 | How can we help electricity flow in just the spots we choose? |
| [06 The transistor](#06-the-transistor) | 08:37 | 9 | Can we flip a switch without moving a single lever? |
| [07 Logic gates](#07-logic-gates) | 10:30 | 9 | Can we wire up switches to answer a yes or no question? |
| [08 Adders](#08-adders) | 12:25 | 9 | How can gates add five and three? |
| [09 Memory](#09-memory) | 14:28 | 11 | How can we keep eight when the adder moves on? |
| [10 The CPU](#10-the-cpu) | 16:51 | 11 | What tells the adder which numbers to use and where to put the answer? |
| [11 Making the chip](#11-making-the-chip) | 19:13 | 21 | How do we turn a drawing of a CPU into a chip we can hold? |
| [12 Software](#12-software) | 23:53 | 11 | How can we tell the CPU to add without writing a long string of bits? |
| [13 Text as numbers](#13-text-as-numbers) | 26:39 | 7 | How can the computer break your question into pieces it can use again? |
| [14 Vectors, matrices and GPUs](#14-vectors-matrices-and-gpus) | 28:10 | 14 | If an ID is just a name tag, how can we compare what things are like? |
| [15 Neural networks](#15-neural-networks) | 31:13 | 15 | How can a machine learn from a mistake? |
| [16a How a model reads](#16a-how-a-model-reads) | 34:19 | 16 | How can a model tell which words matter here? |
| [16b How it picks a word](#16b-how-it-picks-a-word) | 37:22 | 12 | How do all those rows turn into the word “Paris”? |
| [17 The data center](#17-the-data-center) | 39:47 | 6 | Where can a model too big for your phone fit? |
| [18 The finale](#18-the-finale) | 41:05 | 18 | What happened in the instant after you pressed Enter? |

## How to read a scene

**Show, name, test.** Lead with an observable change. A lit lamp goes dark when a contact lifts. Let the viewer see that opening first, then name the effect with the one sentence in the quotation. Give the object, the sentence and the control the same point of focus. The scene headings, technical notes and review questions are production directions. Reveal a technical label only after its referent is visible. If a learner must open Sources to follow the main argument, split the scene.

**The two examples.** Carry the five and three trays into the paper addition, a remembered eight, a CPU instruction, a physical design example and finally the software that requested the addition. Keep `x = a + b` in a small margin locator from 08 through 12. At 13 restore the **exact** frozen question. Keep a small chip of that sentence visible through the math and practice scenes, then return the same seven input pieces to the model. Preserve spaces, capitalization and punctuation. From the first model score until the end of inference, keep **Toy example · made-up chances** visible, including during zooms.

### The reading surface

- Use a real document with eighteen numbered sections with two anchors for 16, normal native scroll height and a shared sticky stage. Drive a reversible camera timeline from each section’s measured top, bottom and the current page offset. Each section pins while its scenes play. A range of scroll positions maps to a range of motion within each scene. No intercepted wheel deltas, automatic slide changes, mandatory clicks, scroll snapping or invisible timers that advance the story.
- Size each scene’s track from its review duration, starting around one viewport per ten reference seconds. Reserve a quiet region after a reveal. On resize, font load or phone rotation, recover the same scene ID and fraction. Browser Back restores position. Page Up, Page Down, scrollbar dragging, touch and a trackpad must all reach every frame. The jump menu lists the section questions, including separate entries for 16a and 16b. **Zoom in a level** and **Back** navigate to real in-page anchors.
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

### Pause and predict

During 18, each new zoom starts with a quiet question over the current view. The first quarter of its track holds the camera still. Pause there to guess, then scroll on or tap **Show me** to reach the reveal. First flash the remembered widget for one to two seconds, then move through it. Never trap the wheel or start a countdown. Keep the lens on the same path in reverse. Each word count includes the prediction prompt. Give 16a and 16b separate stops, separate explanations and separate clarity scores.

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

**Open with** “What happens when you ask ChatGPT a question?”

**Ladder** · Sand

**Camera route** · phone → glass → one quartz grain

**References** · [Apple product motion](https://www.apple.com/iphone/) · [Ciechanowski](https://ciechanow.ski/) · CPU 08, 14 for screen to detail

**Explain it back** · Where did we pause, and which things must already exist at that moment?

### 01.01 · The question

`00:00–00:15` · 15 s · 20 words (8 opening + 12 line) · **Locks** `00:01 W` → `00:13 F`

A phone in a pool of light fills the frame until only the empty chat and blinking cursor remain.

> Follow one question from your phone down to a grain of sand.

**Try** · Drag the caret to rewind typing.

**Accuracy** · Use a local staged conversation with no live request.

### 01.02 · Press Enter

`00:15–00:25` · 10 s · 6 words · **Locks** `00:16 F` → `00:23 F`

Type **What is the capital of France?** into the field, depress Enter, move the bubble up and send three dots through one pulse.

> What is the capital of France?

**Try** · Type the last word or press Enter to preview the same state.

**Accuracy** · The question itself is the only line and the default path types it automatically.

### 01.03 · Freeze the dots

`00:25–00:37` · 12 s · 14 words · **Locks** `00:26 F` → `00:35 C`

Enlarge the middle dot until its bright squares become visible and freeze the other two in a corner inset.

> In the next second, billions of tiny switches will flip to help answer you.

**Try** · Drag a magnifier over the dot.

**Accuracy** · Opening scale cue in a representative scenario, with no timing guarantee or measured event count. Dots indicate waiting.

### 01.04 · An empty ladder

`00:37–00:47` · 10 s · 6 words · **Locks** `00:38 C` → `00:45 M`

Keep the frozen dot overhead as thirteen unlit marks appear and its squares loosen into glints on grains.

> Let’s build those switches from sand.

**Try** · Slide the glass reflection aside and restore it.

**Accuracy** · A visual invitation to build the principle of the switch. This is a rewind to before the question.

### 01.05 · Catch the grains

`00:47–00:58` · 11 s · 10 words · **Locks** `00:48 M` → `00:56 W`

The glints fall in shallow arcs, collide and settle in a cupped hand above the hex floor. Light Sand and match a reflection to a lamp.

> How can a grain of sand turn into a switch?

**Try** · Tilt the hand and roll the same pale grain into the light.

**Accuracy** · Use a recorded reversible particle path with fixed seed. Pixels turning to sand is a visual rhyme.

## 02 Electricity

**Open with** “What makes a bulb light up?”

**Ladder** · Sand

**Camera route** · lamp → wire → atoms → whole loop

**References** · [OpenStax · current and resistance](https://openstax.org/books/physics/pages/19-1-ohms-law) · [PhET circuit kit](https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc) · [Falstad](https://www.falstad.com/circuit/) · [visual reference](https://www.youtube.com/watch?v=3KePcASD0NQ) · [water analogy](https://learn.sparkfun.com/tutorials/voltage-current-resistance-and-ohms-law/all)

**Explain it back** · What is already in the wire, what reaches the bulb quickly and why does a gap stop sustained flow?

### 02.01 · A lamp and a gap

`00:58–01:12` · 14 s · 17 words (6 opening + 11 line) · **Locks** `00:59 W` → `01:10 M`

Match the glint to an unlit bulb beside a battery. Touch a loose wire to its terminal, then lift it.

> A tiny gap anywhere in the wire turns the bulb off.

**Try** · Drag the loose end to either side of the gap.

**Accuracy** · Low-voltage direct-current example throughout this section.

### 02.02 · Inside matter

`01:12–01:24` · 12 s · 12 words · **Locks** `01:13 M` → `01:22 C`

Take two successive bites out of the copper surface until repeating centers and soft outer clouds fill the screen.

> Look inside the wire and you’ll find tiny building blocks called atoms.

**Try** · Rotate the cutaway to separate overlapping centers.

**Accuracy** · The clouds depict possible locations and the centers are enlarged.

### 02.03 · A movable charge

`01:24–01:36` · 12 s · 12 words · **Locks** `01:25 C` → `01:34 X`

Keep a positive center still and tag one negative speck in the cloud. Two matching signs repel and opposite signs pull together.

> Each atom has tiny parts called electrons that carry a negative charge.

**Try** · Bring a positive marker closer and see the direction of the pull.

**Accuracy** · Force arrows are qualitative. Avoid planetary orbits.

### 02.04 · Two materials

`01:36–01:47` · 11 s · 11 words · **Locks** `01:37 X` → `01:45 H`

Set a penny-colored strip beside clear glass and apply the same push to both. Cyan specks drift across many copper sites while glass clouds shift locally.

> Electrons move easily through copper but hardly at all through glass.

**Try** · Swap either sample into the lamp gap.

**Accuracy** · Metal electrons occupy shared states. Glass polarizes and normally leaks very little.

### 02.05 · Give the flow a reason

`01:47–01:59` · 12 s · 14 words · **Locks** `01:48 H` → `01:57 F`

Open a cutaway pump and a clear pipe beside the battery and wire. Full pipes and populated wires stay still until the pump starts.

> A pump pushes water around a loop by raising the pressure on one side.

**Try** · Drag the pump control from zero.

**Accuracy** · Pressure difference is like voltage, and water flow rate is like electric current. The loops illustrate what drives flow. Water and charge move by different mechanisms.

### 02.06 · Voltage

`01:59–02:10` · 11 s · 11 words · **Locks** `02:00 F` → `02:08 F`

Align two pressure gauges with the two battery ends. Raise their difference and draw a bracket across the ends.

> Voltage tells us how much push the battery gives each charge.

**Try** · Raise battery voltage and compare both gauge pairs.

**Accuracy** · Voltage is the difference in energy per unit charge between two points. In this model, the resistance stays fixed. A larger voltage produces more current, so more charge passes a point each second.

### 02.07 · Current

`02:10–02:21` · 11 s · 11 words · **Locks** `02:11 F` → `02:19 F`

Keep one line across each loop and count how much water and charge pass that line in one second.

> Current tells us how much charge passes one spot each second.

**Try** · Double the push with the same wire and compare the counter.

**Accuracy** · Count net charge. Positive current and electron drift in metal point opposite ways.

### 02.08 · Resistance

`02:21–02:32` · 11 s · 11 words · **Locks** `02:22 F` → `02:30 X`

Narrow a pipe and increase resistance in the matching branch. Both counters fall while the gauge difference stays fixed.

> A narrow pipe slows water down, much like resistance limits current.

**Try** · Drag the constriction and then restore the earlier flow by raising voltage.

**Accuracy** · For a resistor at fixed temperature, current is voltage divided by resistance. Pipe width affects water flow in a different way.

### 02.09 · A fast push

`02:32–02:44` · 12 s · 12 words · **Locks** `02:33 X` → `02:42 W`

Race a white disturbance along an already full wire while a tracked cyan speck barely moves past one neighbor. The bulb brightens.

> The push reaches the bulb fast, even though each electron drifts slowly.

**Try** · Freeze both traces and compare distance traveled.

**Accuracy** · Separate field propagation from drift. Time magnification is labeled and the lamp response is idealized.

### 02.10 · Break the loop

`02:44–02:56` · 12 s · 14 words · **Locks** `02:45 W` → `02:54 F`

Return to the lamp, break the return wire and stop sustained motion on both halves. Bridge the break with a lever.

> Charge can keep flowing only if it has a path all the way back.

**Try** · Cut either wire or close the lever and watch both loops and meters.

**Accuracy** · After a brief transient the open circuit carries negligible steady current. Energy comes from the battery.

## 03 Bits

**Open with** “How can a switch spell your name?”

**Ladder** · Sand

**Camera route** · bulb → switch bank → character → pixel

**References** · [Sebastian Lague](https://www.youtube.com/watch?v=QZwneRb-zqA) · [ASCII table](https://www.rfc-editor.org/rfc/rfc20) · [UTF-8](https://www.rfc-editor.org/rfc/rfc3629) · CPU 08

**Explain it back** · How many patterns can three switches make, and how would you light five or spell A?

### 03.01 · Agree on two states

`02:56–03:09` · 13 s · 16 words (7 opening + 9 line) · **Locks** `02:57 W` → `03:07 F`

The lever settles into two detents, and two pictures of the bulb appear with an unlit and a lit outline.

> A switch can send two messages, on or off.

**Try** · Click the physical lever and see its matching picture rise.

**Accuracy** · Choose this particular convention explicitly.

### 03.02 · Name one choice

`03:09–03:21` · 12 s · 13 words · **Locks** `03:10 F` → `03:19 F`

Place a grey 0 below the dark bulb and an orange 1 below the bright one. The pair folds into one slot.

> A bit is a choice between zero for off and one for on.

**Try** · Tap the numeral or the bulb to change the same bit.

**Accuracy** · The lamp displays a bit. A bare lamp cannot remember it.

### 03.03 · Double the patterns

`03:21–03:33` · 12 s · 12 words · **Locks** `03:22 F` → `03:31 H`

Clone the switch and make two copies of each existing tile with a different new bit. Repeat to make eight tiles.

> Every bit we add doubles the number of patterns we can make.

**Try** · Drag from one to three switches and watch the selected pattern stay outlined.

**Accuracy** · Enumerate every state, including all off.

### 03.04 · Count by place

`03:33–03:45` · 12 s · 14 words · **Locks** `03:34 H` → `03:43 F`

Three hanging weights marked 4, 2 and 1 descend under the bulbs. Turn on the outer pair and collect five dots.

> In binary, the three bulbs on the right are worth four, two and one.

**Try** · Set a target from zero to seven and build it with bulbs.

**Accuracy** · Unsigned positional notation, largest place on the left.

### 03.05 · Cross a boundary

`03:45–03:58` · 13 s · 15 words · **Locks** `03:46 F` → `03:56 F`

Tick through 000 to 111 and slow down at 011 as two bulbs go dark and the fours lamp lights.

> To go from three to four, turn off one and two and light up four.

**Try** · Scrub the counter through the change in both directions.

**Accuracy** · Only display settled counts here. Section 8 opens the carry.

### 03.06 · Enough for a letter

`03:58–04:11` · 13 s · 15 words · **Locks** `03:59 F` → `04:09 P`

Grow the tile grid through 16, 32, 64 and 128 to a sixteen-by-sixteen field. Hinge eight bulbs underneath.

> Eight bits make a byte, with 256 patterns to choose from.

**Try** · Drag the bit count from one to eight.

**Accuracy** · The values run from 0 through 255 inclusive.

### 03.07 · Give a pattern meaning

`04:11–04:23` · 12 s · 14 words · **Locks** `04:12 P` → `04:21 F`

Slide a strip of letters beside a number line. Stop at A, light 64 and 1 and reveal 1000001 before adding a leading zero.

> In a code called ASCII, the number 65 stands for the letter A.

**Try** · Type a name and light every byte below its character.

**Accuracy** · ASCII uses seven bits. The byte is 01000001. Use real UTF-8 bytes for other text and bracket multi-byte characters.

### 03.08 · Draw with bits

`04:23–04:35` · 12 s · 14 words · **Locks** `04:24 F` → `04:33 P`

Fold sixteen switches into a four-by-four lamp picture. Let one dark corner become a white pixel while the bit rail remains orange and grey.

> For this picture, 1 makes a square white and 0 makes it dark. Read each row from left to right, starting at the top.

**Try** · Paint four pixels and switch interpretations.

**Accuracy** · Monochrome bitmap with a stated scan order. Encoding gives the pattern meaning.

### 03.09 · Run out of room

`04:35–04:47` · 12 s · 13 words · **Locks** `04:36 P` → `04:45 W`

Tile a phone display with mechanical switches until the bank spills past the phone outline. Push toward one glassy grain on the workbench.

> Even 64 of these switches are too wide. Chips use tiny switches called transistors to work with bits, including the bits that represent your question.

**Try** · Scale the bank until one switch fits inside one pixel.

**Accuracy** · Visual size comparison only. No one-switch-per-pixel claim.

## 04 Sand to wafer

**Open with** “How can we turn rough sand into a smooth home for tiny switches?”

**Ladder** · Sand → Silicon

**Camera route** · grain → bonds → furnace → single crystal → 300 mm wafer

**References** · [Refining silicon](https://www.pveducation.org/pvcdrom/manufacturing-si-cells/refining-silicon) · [SUMCO](https://www.sumcosi.com/english/products/process/) · [Intel purity example](https://download.intel.com/newsroom/kits/chipmaking/pdfs/Sand-to-Silicon_32nm-Version.pdf) · [wafer film](https://www.youtube.com/watch?v=sIRfWyyOFPg) · 30, 31, 06

**Explain it back** · Why must the material be both very pure and one crystal, and what is missing from a blank wafer?

### 04.01 · Pick one grain

`04:47–05:04` · 17 s · 24 words (13 opening + 11 line) · **Locks** `04:48 M` → `05:02 C`

Retrieve the opening grain and peel a facet into a repeating silicon and oxygen network. Different sand grains stay dim.

> Inside this grain of quartz, silicon atoms cling to oxygen atoms.

**Try** · Orbit and count the shared oxygen sites.

**Accuracy** · SiO₂ is a network with two oxygens per silicon overall. Feedstock is selected quartz or quartzite.

### 04.02 · Remove oxygen

`05:04–05:16` · 12 s · 14 words · **Locks** `05:05 C` → `05:14 X`

Match the grain to furnace chunks with carbon. Lower electrodes, open the wall and follow oxygen into escaping carbon monoxide as hot liquid collects.

> In a hot furnace, carbon carries off the oxygen as gas, leaving melted silicon.

**Try** · Drag the cutaway over the gas and molten outlet.

**Accuracy** · Net reaction SiO₂ + 2C → Si + 2CO with intermediate reactions omitted. Clock reads Furnace · later.

### 04.03 · Separate impurities

`05:16–05:30` · 14 s · 17 words · **Locks** `05:17 X` → `05:28 W`

Cool the tapped silicon, crush the solid and move it into a chemical vessel feeding a tall column. Follow one easily boiled liquid through vapor, cooling and collection.

> We turn the silicon into a compound we can clean by boiling it and catching the vapor.

**Try** · Follow the clean stream or the residue.

**Accuracy** · Conversion → distillation · later. Trichlorosilane example with multiple real separation cuts.

### 04.04 · Recover silicon

`05:30–05:42` · 12 s · 14 words · **Locks** `05:31 W` → `05:40 X`

The clean liquid evaporates again. Add hydrogen and watch a thin hot rod thicken in the silver chamber.

> When the clean gas hits a hot rod, solid silicon builds up on it.

**Try** · Slide time forward to compare rod diameters.

**Accuracy** · Deposition · hours later, illustrative. Siemens route with by-products omitted.

### 04.05 · One in a billion

`05:42–05:59` · 17 s · 24 words · **Locks** `05:43 X` → `05:57 P`

Open nested grids of 1,000 cubes three times until one foreign site fills the locator. Unroll nine nines beside it.

> At 99.9999999% purity, just one atom in a billion is something other than silicon.

**Try** · Drag through each thousandfold enlargement.

**Accuracy** · One foreign atom per billion illustrates atomic fraction. Commercial purity may use a different basis. Locations are illustrative.

### 04.06 · Too many seams

`05:59–06:12` · 13 s · 16 words · **Locks** `06:00 P` → `06:10 X`

Crack a cooled rod and reveal patches with different orientations. Try to trace the same orderly row across their boundaries.

> Even pure silicon can have seams between crystals that get in the way of moving electrons.

**Try** · Rotate a patch to line up neighboring dots.

**Accuracy** · Cooled rod · later. This is an orientation comparison. Alignment by hand cannot repair the material.

### 04.07 · Grow one crystal

`06:12–06:24` · 12 s · 14 words · **Locks** `06:13 X` → `06:22 W`

Remelt rod pieces in a rotating crucible, touch a seed to the surface and pull a narrow neck into a mirror-sided cylinder.

> As we pull up a tiny seed crystal, the cooling silicon copies its pattern.

**Try** · Drag pull speed at fixed heat and watch the shoulder respond.

**Accuracy** · Crystal growth · hours pass. Label Czochralski after the action. Diameter control is schematic.

### 04.08 · Slice the ingot

`06:24–06:35` · 11 s · 11 words · **Locks** `06:25 W` → `06:33 M`

Follow the rotating cylinder to a grinder and then a taut moving web of wires. Keep a visible kerf between the discs.

> Thin wires saw this long crystal, called an ingot, into slices.

**Try** · Separate the slices with a spacing slider.

**Accuracy** · Shaping → sawing · later. Thickness and gaps enlarged. Show both cut ends.

### 04.09 · Repair the cut

`06:35–06:47` · 12 s · 13 words · **Locks** `06:36 M` → `06:45 X`

Flatten the faces between plates, dip into an etch bath and rinse before a wet rotating pad sweeps away damage.

> We smooth away the saw marks and polish each slice like a mirror.

**Try** · Wipe between rough and polished halves.

**Accuracy** · Lapping → etch → rinse → polish · later on each tool change. Hold each tool long enough to read.

### 04.10 · A blank mirror

`06:47–06:58` · 11 s · 11 words · **Locks** `06:48 X` → `06:56 W`

Verify a straight reflection across the cleaned disc, bracket the diameter and pass into one quiet patch of the surface.

> This shiny disc is a wafer, ready for its first switch.

**Try** · Orbit the reflection and inspect the diameter.

**Accuracy** · Inspection · later. Use a 300 mm example and distinguish it from the later IHP project.

## 05 Semiconductors

**Open with** “How can we help electricity flow in just the spots we choose?”

**Ladder** · Silicon

**Camera route** · wafer → four neighbors → two doped regions

**References** · [MIT 6.012 notes](https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/pages/lecture-notes/) · 27, 12, CPU 14

**Explain it back** · What changes when one silicon atom is replaced, and what actually moves when a hole moves?

### 05.01 · Find the repeating shape

`06:58–07:13` · 15 s · 21 words (12 opening + 9 line) · **Locks** `06:59 W` → `07:11 C`

Drop through the mirror and rotate until the four neighboring sites around a selected atom separate in depth.

> Each silicon atom here shares electrons with four neighbors.

**Try** · Orbit the ball-and-stick lattice and trace each shared pair.

**Accuracy** · Bulk diamond cubic structure. The rods mark bonds, with motion suppressed.

### 05.02 · Few free carriers

`07:13–07:25` · 12 s · 14 words · **Locks** `07:14 C` → `07:23 X`

Keep shared pairs bright and let a rare pair separate as a temperature gauge rises.

> Those bonds hold most electrons in place, so little current flows through pure silicon.

**Try** · Warm the patch and compare free charges with copper.

**Accuracy** · Thermal generation creates an electron and a hole. Counts are exaggerated.

### 05.03 · Make a deliberate change

`07:25–07:37` · 12 s · 14 words · **Locks** `07:26 X` → `07:35 C`

Compare a perfectly matched site with a replacement that brings five outer electrons. Fit four bonds and leave a fifth speck faintly attached.

> Swapping in a few different atoms to change how current flows is called doping.

**Try** · Drag phosphorus onto a marked site or select it with the keyboard.

**Accuracy** · This is substitution in a diagram. The actual process appears in 11.

### 05.04 · An extra electron

`07:37–07:49` · 12 s · 13 words · **Locks** `07:38 C` → `07:47 H`

A weakly held speck escapes and drifts. Leave a fixed plus sign on the donor and tint the region teal.

> Phosphorus brings an extra electron that can roam, giving us N type silicon.

**Try** · Vary donor count and inspect the fixed ions.

**Accuracy** · Assume typical ionization at room temperature. The whole sample stays nearly neutral.

### 05.05 · An empty place

`07:49–08:00` · 11 s · 11 words · **Locks** `07:50 H` → `07:58 C`

Return to the pure twin and replace silicon with boron. Only three outer electrons arrive. Ring the missing place.

> Boron brings one fewer electron, leaving a gap called a hole.

**Try** · Drag boron into the twin or undo it.

**Accuracy** · Boron is an acceptor. A hole represents an unoccupied electronic state.

### 05.06 · A hole travels

`08:00–08:13` · 13 s · 15 words · **Locks** `08:01 C` → `08:11 X`

Advance three adjacent hops to the left while the hollow ring appears one site farther right each time. Shade the region rose.

> In this P type silicon, each electron that fills a hole leaves one behind it.

**Try** · Step one hop at a time and reverse it.

**Accuracy** · Fixed acceptors become negative. The hole carries effective positive charge.

### 05.07 · Meet at a boundary

`08:13–08:25` · 12 s · 14 words · **Locks** `08:14 X` → `08:23 H`

Join the two regions, let nearby carriers spread and recombine, and expose fixed opposite charges in a narrow strip.

> As electrons and holes spread, they leave charged atoms behind that pull them back.

**Try** · Slide between first contact and balance.

**Accuracy** · One PN junction at equilibrium. The field points from N to P and net current vanishes.

### 05.08 · A path we can control

`08:25–08:37` · 12 s · 13 words · **Locks** `08:26 H` → `08:35 X`

Pull out to two teal islands in rose silicon. Drop a test lead onto each, leaving a visible gap in the path.

> Silicon is a semiconductor, a material whose flow of current we can tune.

**Try** · Move a probe from a teal patch across the gap.

**Accuracy** · This is the starting geometry of the next device. No direct metal bridge between the islands.

## 06 The transistor

**Open with** “Can we flip a switch without moving a single lever?”

**Ladder** · Silicon → Transistor

**Camera route** · bench switch → channel cross-section → fin → size comparison

**References** · [Branch switch study](https://www.youtube.com/watch?v=_Pqfjer8-O4) · [MIT devices](https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/pages/lecture-notes/) · [Intel Tri-Gate](https://www.intel.com/content/dam/www/public/us/en/documents/backgrounders/standards-22nm-3d-tri-gate-transistors-presentation.pdf) · [IBM nanosheets](https://research.ibm.com/blog/2-nm-chip) · 09, 12, 13

**Explain it back** · What does the gate change, what makes electrons drift and why does the insulating layer matter?

### 06.01 · Remove the lever

`08:37–08:52` · 15 s · 21 words (10 opening + 11 line) · **Locks** `08:38 W` → `08:50 X`

Put the clunky lamp switch beside the two islands. Race its bouncing contacts against a smooth voltage trace.

> A metal lever takes up space and needs time to move.

**Try** · Slow the lever and inspect the bounce.

**Accuracy** · Illustrative timing. Avoid universal speed ratios.

### 06.02 · Name the two ends

`08:52–09:04` · 12 s · 13 words · **Locks** `08:53 X` → `09:02 C`

Attach two contacts to the islands and follow the left lead to the battery return. The gap stays dark.

> We want electrons to enter at the source and leave at the drain.

**Try** · Touch each lead and trace its connection.

**Accuracy** · Enhancement nMOS with N+ ends in a P body tied to source. Positive drain bias in operation.

### 06.03 · Control across a gap

`09:04–09:17` · 13 s · 16 words · **Locks** `09:05 C` → `09:15 X`

Lay an ivory film across the middle, then lower a terracotta plate. Move a positive marker above the film and watch negative charges respond below.

> A plate called the gate can tug on electrons through a thin sheet that blocks current.

**Try** · Slide the plate into place and inspect the film edge.

**Accuracy** · Electric field across the dielectric. Show no electron crossing the film.

### 06.04 · Form a channel

`09:17–09:29` · 12 s · 14 words · **Locks** `09:18 X` → `09:27 C`

Raise gate voltage with both ends at equal voltage. Push holes back and gather cyan carriers beneath the gate.

> Raise the gate voltage enough and electrons gather into a path called a channel.

**Try** · Sweep the gate slider across the onset of conduction.

**Accuracy** · The induced layer is electron-rich. The underlying body is P type. No net drift at equal end voltages.

### 06.05 · Make current flow

`09:29–09:41` · 12 s · 14 words · **Locks** `09:30 C` → `09:39 X`

Hold the channel in place and raise the drain. A short cyan trail drifts toward it while a white current arrow points back.

> With a higher voltage at the drain, electrons drift toward it through the channel.

**Try** · Adjust the drain and then lower the gate until the trail fades.

**Accuracy** · Small positive drain bias. Show leakage at a magnified scale and label slowed drift.

### 06.06 · Flip by electricity

`09:41–09:53` · 12 s · 13 words · **Locks** `09:42 X` → `09:51 H`

Connect the gate to an input wire and put a lamp in the drain circuit. Replace the bulky lever silhouette with the finished part. Lower the gate voltage and show the lamp go dark.

> Lower the gate voltage and this tiny switch, called a transistor, turns off.

**Try** · Toggle the input and inspect the path from the supply to the return.

**Accuracy** · Name this metal-oxide-semiconductor field-effect transistor, or MOSFET, in inspection. Simplified load.

### 06.07 · The other kind

`09:53–10:06` · 13 s · 15 words · **Locks** `09:54 H` → `10:04 C`

Mirror the cutaway with opposite doping and the source on the high rail. A low input brings the hollow rings together.

> The other kind turns on when the gate voltage drops far enough below the source.

**Try** · Drive both inputs together and predict which conducts.

**Accuracy** · P-channel MOSFET with appropriate body connection. Compare gate-to-source voltages.

### 06.08 · Wrap the gate

`10:06–10:19` · 13 s · 16 words · **Locks** `10:07 C` → `10:17 X`

Stand a narrow ridge up from a flat model, wrap its top and sides and roll to show all three surfaces.

> A FinFET wraps the gate around a thin fin to control the channel on three sides.

**Try** · Morph between the planar section and the FinFET, then rotate.

**Accuracy** · Design comparison across generations, never a working device changing shape. Optional separate nanosheet section with gate all around.

### 06.09 · How small is small?

`10:19–10:30` · 11 s · 11 words · **Locks** `10:20 X` → `10:28 W`

Shrink a millimeter mark through a thousand equal steps twice. Compare hair, red blood cell, virus and a bracketed feature in separate magnifiers.

> Each nanometer on this ruler is one billionth of a meter.

**Try** · Drag the ruler to stack 1,000 eight-nanometer marks across an eight-micrometer cell.

**Accuracy** · Illustrative sizes vary. Count ruler intervals, never whole transistors. A process name alone gives no gate length or pitch.

## 07 Logic gates

**Open with** “Can we wire up switches to answer a yes or no question?”

**Ladder** · Transistor → Gate

**Camera route** · device → circuit → symbol → truth table

**References** · [Computation Structures · CMOS](https://computationstructures.org/lectures/cmos/cmos.html) · [NandGame](https://www.nandgame.com/) · 09, 12, CPU 09

**Explain it back** · Can you make the lamp light only when both switches close and explain why the same pair can pull a wire low?

### 07.01 · From a device to a symbol

`10:30–10:47` · 17 s · 24 words (12 opening + 12 line) · **Locks** `10:31 C` → `10:45 F`

Keep source, gate and drain fixed while the cutaway thins into three drawn connections. A lever icon remains beside it.

> A simple drawing lets us follow the path through lots of switches.

**Try** · Blend the real cross-section into its symbol.

**Accuracy** · The drawn lever models conduction. It never moves inside the transistor.

### 07.02 · Both required

`10:47–10:59` · 12 s · 12 words · **Locks** `10:48 F` → `10:57 F`

Place two controlled switches in one lamp path. Try all four input pairs and stamp the lamp result into the matching row.

> The AND rule means the lamp lights only when both switches close.

**Try** · Toggle A and B to fill the four rows.

**Accuracy** · Series path to a lamp. The table records lamp state. A pull-down node has a different voltage rule.

### 07.03 · Either is enough

`10:59–11:12` · 13 s · 15 words · **Locks** `11:00 F` → `11:10 F`

Fork the lamp path into two branches, keeping the same four input rows beside it.

> With two paths, either switch or both can light the lamp under the OR rule.

**Try** · Leave A open and test B in each arrangement.

**Accuracy** · Ideal conduction model. Label the growing input and output grid a truth table after the fourth result.

### 07.04 · Light becomes voltage

`11:12–11:26` · 14 s · 18 words · **Locks** `11:13 F` → `11:24 X`

Replace the lamp with a voltage probe between a high-side and low-side switch. Link their gates to one input.

> To pass the answer on, we use a high voltage for one and a low voltage for zero.

**Try** · Slide the probe between rails and the output point.

**Accuracy** · Display the high and low ranges with an uncertain band between them. Avoid floating inputs.

### 07.05 · Turn the answer around

`11:26–11:38` · 12 s · 13 words · **Locks** `11:27 X` → `11:36 F`

At input zero light the upper P path. At one light the lower N path. Collapse the pair into a triangle with a small circle.

> A NOT gate flips a zero to one or a one to zero.

**Try** · Toggle the shared input and trace the output back to its rail.

**Accuracy** · Complementary inverter, steady states. A logic gate is a whole circuit, distinct from the gate electrode.

### 07.06 · Both pull down

`11:38–11:50` · 12 s · 13 words · **Locks** `11:39 F` → `11:48 X`

Keep the probe in place, put two N devices in series below it and two P devices in parallel above. Let the probe fall only on 11.

> A NAND gate flips the AND answer, so only two ones give zero.

**Try** · Toggle all four cases and switch between symbol and transistors.

**Accuracy** · Static CMOS. Add an inverter to obtain AND. Order 00, 01, 10, 11 gives 1110.

### 07.07 · Either pulls down

`11:50–12:02` · 12 s · 14 words · **Locks** `11:51 X` → `12:00 F`

Trade the two networks for parallel N and series P. Fold the result into NOR, then add an inverter.

> A NOR gate flips the OR answer, so flipping it again gives us OR.

**Try** · Compare the voltage table with the parallel lamp example.

**Accuracy** · NOR yields 1000 in the same order. OR yields 0111.

### 07.08 · Build a gate from one kind

`12:02–12:13` · 11 s · 11 words · **Locks** `12:03 F` → `12:11 F`

Slide two inputs of one NAND onto the same wire, then attach it to a second NAND. Highlight matching rows in the target table.

> We can build NOT, AND and OR from NAND gates alone.

**Try** · Wire a NOT and then an AND. A ghost wire hints on request and scrolling demonstrates both.

**Accuracy** · Check all input rows. For OR invert both inputs before NAND. No combinational loops.

### 07.09 · Exactly one

`12:13–12:25` · 12 s · 12 words · **Locks** `12:14 F` → `12:23 H`

Arrange four NAND symbols into a diamond and highlight only the two rows where the inputs differ.

> An XOR gate gives one only when the two bits are different.

**Try** · Try 11 beside OR and compare the bulbs.

**Accuracy** · Use the four-NAND construction in the worked examples. Carry both truth tables onto paper.

## 08 Adders

**Open with** “How can gates add five and three?”

**Ladder** · Gate → Adder

**Camera route** · paper → half adder → four columns → one carry wire

**References** · [Ben Eater ALU](https://eater.net/8bit/alu) · [Computation Structures · carry](https://computationstructures.org/lectures/tradeoffs/tradeoffs.html) · CPU 05, 09

**Explain it back** · Can you point to the wire that makes the eights lamp light when five meets three?

### 08.01 · A job for the switches

`12:25–12:40` · 15 s · 20 words (7 opening + 13 line) · **Locks** `12:26 W` → `12:38 F`

Drop five counters into tray a and three into b. Slide them together over empty tray x and write `x = a + b`.

> Here x is the answer we get when we add a and b.

**Try** · Edit either tray from 0 to 15 and see its binary bulbs.

**Accuracy** · Use the default 5 and 3 for inspection. The equals sign assigns the result here.

### 08.02 · Why carry?

`12:40–12:55` · 15 s · 19 words · **Locks** `12:41 F` → `12:53 F`

Group two single counters and move the pair into the twos place, leaving an empty ones box. Write 1 + 1 under it.

> One plus one makes a pair, so write zero in the ones place and carry one to the twos.

**Try** · Drag two counters across the fold.

**Accuracy** · 10 means two in base two. Keep place names visible.

### 08.03 · Find the rules

`12:55–13:07` · 12 s · 14 words · **Locks** `12:56 F` → `13:05 F`

Fill four possible input rows with counters. Slide the ones answers over XOR and the twos answers over AND.

> XOR tells us what to write here and AND tells us what to carry.

**Try** · Cover either answer column and predict it with toggles.

**Accuracy** · Inputs 00, 01, 10, 11 give sum 0110 and carry 0001.

### 08.04 · Half an adder

`13:07–13:18` · 11 s · 10 words · **Locks** `13:08 F` → `13:16 H`

Split the two input wires to both symbols and dock their outputs under the paper columns.

> Together they make a half adder, which adds two bits.

**Try** · Change one bit and follow both routes.

**Accuracy** · Junction dots distinguish a connected branch from a crossing.

### 08.05 · A third input

`13:18–13:30` · 12 s · 14 words · **Locks** `13:19 H` → `13:28 F`

Drop a carry from the previous column into a second half adder. Join both outgoing carry wires at OR.

> A full adder also takes in a third bit, the carry from the right.

**Try** · Use the third toggle and try three ones.

**Accuracy** · Two ones or more produce carry. Three ones also set the sum. Confirm all eight cases.

### 08.06 · Four columns

`13:30–13:43` · 13 s · 16 words · **Locks** `13:31 F` → `13:41 P`

Stamp four full adders under the paper, rightmost first. Connect carry out to the next carry in, leaving the locator above.

> The carries move left along three wires we’ll call C1, C2 and C3.

**Try** · Separate the blocks and point to each short link.

**Accuracy** · Low input carry is zero. Keep the fifth output visible as overflow for unsigned four-bit examples.

### 08.07 · One change starts it

`13:43–13:55` · 12 s · 12 words · **Locks** `13:44 P` → `13:53 F`

Preview 4 + 3 = 7, then close just the units switch to put five on the input. Old outputs fade to dashes.

> To turn four into five, we flip just the bit worth one.

**Try** · Type 5 and 3 or flip that one wire.

**Accuracy** · Before and after are two input states. The equation remains pinned to x.

### 08.08 · Follow the carry

`13:55–14:17` · 22 s · 23 words · **Locks** `13:56 F` → `14:06 H` → `14:15 C`

On the default path light C1 at +3 s, C2 at +7, C3 at +11 and the eights bit at +15. Hold the table through the landing.

> C1 lights up at the twos, C2 at the fours, then C3 at the eights, leaving just the eight lit.

**Try** · Scrub the ripple or replay it slowly with a delay slider.

**Accuracy** · C4 stays zero. Use a data-dependent caption for edited operands. Times show order, far slower than hardware.

### 08.09 · Where did eight go?

`14:17–14:28` · 11 s · 11 words · **Locks** `14:18 C` → `14:26 F`

Show 1000 over the four stable bulbs, then lift one input and let the answer change while an outline of eight stays behind.

> The adder shows eight only until we take away the five.

**Try** · Remove and restore the five.

**Accuracy** · The outline is a comparison in the viewer. The circuit has no stored history.

## 09 Memory

**Open with** “How can we keep eight when the adder moves on?”

**Ladder** · Adder → Memory

**Camera route** · feedback loop → register → addressed array

**References** · [Ben Eater register](https://www.youtube.com/watch?v=CiMaWbz_6E8) · [Branch memory](https://www.youtube.com/watch?v=TfhL5kBiQVI) · [sequential logic](https://computationstructures.org/lectures/sequential/sequential.html) · [cache](https://computationstructures.org/lectures/caches/caches.html)

**Explain it back** · What keeps a bit after release, when does a new value replace it and how does the machine find the right group?

### 09.01 · Hold one lamp

`14:28–14:46` · 18 s · 27 words (10 opening + 17 line) · **Locks** `14:29 F` → `14:44 F`

Keep `x = a + b` and the eights output visible. Bend two NOR outputs back toward the opposite inputs.

> Feed the answer from each gate back into the other and the pair can hold a bit.

**Try** · Trace each return wire independently.

**Accuracy** · Cross-coupled active-high NOR pair. Label Q and its opposite at the outputs.

### 09.02 · Set and release

`14:46–14:58` · 12 s · 13 words · **Locks** `14:47 F` → `14:56 H`

Pulse Set, illuminate the stable opposite outputs, release the button and keep the routes highlighted. Send a short tracer around the loop.

> This loop, called a latch, remembers a one even after we let go.

**Try** · Press Set, wait, then press Reset.

**Accuracy** · Feedback is stable while powered. The tracer follows dependence and never suggests a circulating clock. Block simultaneous Set and Reset.

### 09.03 · Choose when to listen

`14:58–15:10` · 12 s · 14 words · **Locks** `14:59 H` → `15:08 F`

Replace separate buttons with a data wire and its inverse, then open an enable gate. The output follows data only in the lit interval.

> The latch listens for a new bit only while its enable wire is on.

**Try** · Drag data across the shaded open interval.

**Accuracy** · Level-sensitive D latch. Suppress transition hazards in the sketch.

### 09.04 · Keep a beat

`15:10–15:22` · 12 s · 13 words · **Locks** `15:11 F` → `15:20 F`

A metronome swings above a repeating square wave, leaving a tick at each rising edge.

> A steady beat called the clock helps all the parts work in step.

**Try** · Change the tempo and compare one full cycle with its rising edge.

**Accuracy** · No claim that a clock distributes instantly.

### 09.05 · Catch an edge

`15:22–15:35` · 13 s · 16 words · **Locks** `15:23 F` → `15:33 X`

Connect two latches open on opposite phases. The first closes as the second opens and the held bit passes through.

> This pair of latches, called a flip-flop, saves a bit when the clock goes high.

**Try** · Move a data change from well before to well after the edge.

**Accuracy** · Show setup and hold windows, possible uncertainty inside them and a small output delay.

### 09.06 · Store the result

`15:35–15:48` · 13 s · 16 words · **Locks** `15:36 X` → `15:46 P`

Bring eight flip-flops under one clock. Zero-extend the four bulbs, capture 00001000 and unplug the adder.

> A row of flip-flops called a register saves all the bits of eight at once.

**Try** · Pulse Write with and without the enable.

**Accuracy** · Eight bits here. A typical edge-triggered bit can use two latches.

### 09.07 · Which mailbox?

`15:48–16:00` · 12 s · 14 words · **Locks** `15:49 P` → `15:58 H`

Grow several rows below the register. Put a street number by each row and select one using two address bits.

> Each row gets a number called its address, like a house on a street.

**Try** · Write eight to row 2, change rows and read it back.

**Accuracy** · Four teaching addresses 00–11. Highlight only one decoded row.

### 09.08 · Jump to a row

`16:00–16:13` · 13 s · 15 words · **Locks** `16:01 F` → `16:11 F`

Request rows three, zero and two in that order, lighting only the selected row each time. Slide a RAM label onto the grid.

> In random access memory, or RAM, we can jump straight to the row we want.

**Try** · Choose two addresses and compare the paths to them.

**Accuracy** · Random describes access order. Different requests can take different times.

### 09.09 · Use less space

`16:13–16:25` · 12 s · 13 words · **Locks** `16:14 H` → `16:23 X`

Dive from the row into two cross-linked inverters and two access switches. Connect the shared read wires for one row.

> This tiny loop holds a bit as long as the power stays on.

**Try** · Raise the selected row and sense the wire pair.

**Accuracy** · Six-transistor static RAM example. Random access means choosing an address directly. Real arrays include column selection.

### 09.10 · Pack in more

`16:25–16:39` · 14 s · 17 words · **Locks** `16:26 X` → `16:37 F`

Pull a separate cell into view with a tiny charge store and one switch. Let its level fall before restoring it.

> Dynamic memory saves space by storing charge, but we must top it up as it leaks away.

**Try** · Pause refresh and see the read become unreliable.

**Accuracy** · A capacitor holds charge. DRAM read and restore are simplified. Retention · later, with a compressed clock.

### 09.11 · Find a value quickly

`16:39–16:51` · 12 s · 14 words · **Locks** `16:40 F` → `16:49 W`

Pull back past the address grid to a small nearby shelf of recently used rows. Compare a hit with a trip to distant memory.

> A cache keeps copies close by so we can get them faster next time.

**Try** · Ask for the same address twice, then choose a missing one.

**Accuracy** · Example hierarchy with L1, L2, shared L3 and RAM on inspection. No universal timings.

## 10 The CPU

**Open with** “What tells the adder which numbers to use and where to put the answer?”

**Ladder** · Memory → CPU

**Camera route** · clock → working core → ADD → register

**References** · [Ben Eater](https://eater.net/8bit/) · [Lague](https://www.youtube.com/watch?v=QZwneRb-zqA) · [RV32I](https://docs.riscv.org/reference/isa/v20260120/unpriv/rv32.html) · [datapaths](https://computationstructures.org/lectures/beta/beta.html) · CPU 01, 05, 08, 09, 11

**Explain it back** · Can you trace an instruction without confusing a register number, a value and an address?

### 10.01 · Give the machine a job

`16:51–17:10` · 19 s · 29 words (14 opening + 15 line) · **Locks** `16:52 W` → `17:08 H`

Pull the register, adder and memory onto a shared angled workbench. Leave three dashed paths to `x = a + b`.

> The central processing unit, or CPU, follows a list of steps called instructions.

**Try** · Connect the read and write paths.

**Accuracy** · Teaching core with 32-bit registers. Zero-pad the previous example.

### 10.02 · A common rhythm

`17:10–17:22` · 12 s · 13 words · **Locks** `17:11 H` → `17:20 F`

Lift the clock strip from memory and line up four rising edges under the workbench.

> A fast CPU clock can tick billions of times a second.

**Try** · Switch between one tick, slow repeat and a blurred fast preview.

**Accuracy** · Illustrative gigahertz processor. A tick and an instruction are different units.

### 10.03 · Choose a job

`17:22–17:36` · 14 s · 17 words · **Locks** `17:23 F` → `17:34 H`

Slide an adder, AND and XOR behind one result selector. Trace a control wire into the selector and a wider data bundle out.

> The arithmetic and logic unit, or ALU, can add numbers or apply rules like AND.

**Try** · Change the operation on 5 and 3.

**Accuracy** · AND gives 1 and XOR gives 6. A bundle of wires carrying bits together is labeled bus after it moves.

### 10.04 · Point to the next job

`17:36–17:48` · 12 s · 13 words · **Locks** `17:37 H` → `17:46 P`

Keep a small register beside a numbered strip of instruction bytes, then stretch its pointer to the chosen address.

> A register called the program counter holds the address of the next instruction.

**Try** · Drag the address by four bytes and see the selected group change.

**Accuracy** · Aligned RV32I example without compressed instructions. The address is a byte address.

### 10.05 · Fetch

`17:48–18:00` · 12 s · 12 words · **Locks** `17:49 P` → `17:58 H`

At tick one let the address select a cached row. Four bytes slide onto the instruction bus and dock in a holding register.

> The CPU fetches the bits of that instruction from memory.

**Try** · Step the clock or replay a cache miss.

**Accuracy** · Show a hit for the default. PC advances by four in this example. Stall on a miss.

### 10.06 · Decode the job

`18:00–18:13` · 13 s · 15 words · **Locks** `18:01 H` → `18:11 F`

Fan the four bytes into 32 bits. Isolate the three operation fields before revealing two read ports and one write port.

> The control unit decodes those bits to find the job and the registers to use.

**Try** · Focus each field and see only its matching wires light.

**Accuracy** · Tick two, ADD word 0x00A58533. Exact fields below. No new arithmetic during decode.

### 10.07 · Read before writing

`18:13–18:23` · 10 s · 9 words · **Locks** `18:14 F` → `18:21 H`

Draw three from register 11 and five from register 10 into two holding slots. Outline the future destination without filling it.

> Register eleven holds three and register ten holds five.

**Try** · Swap the two values and compare the door numbers.

**Accuracy** · Read during the decode phase. Register 10 is both source and later destination.

### 10.08 · Execute

`18:23–18:38` · 15 s · 16 words · **Locks** `18:24 H` → `18:30 C` → `18:36 F`

On tick three bring back the four-column locator, light the ADD selector and trace the low carry until the result bus reads eight.

> The ALU adds three and five while the old five stays in its register.

**Try** · Slow the ripple with the same control as section 8.

**Accuracy** · Show the upper 28 zero bits collapsed. The carry path is one teaching circuit.

### 10.09 · Write back

`18:38–18:50` · 12 s · 14 words · **Locks** `18:39 F` → `18:48 H`

At the fourth tick route the result past an idle memory branch. Raise the write-enable wire just before the capture edge.

> On the next tick, the CPU writes eight back into register ten.

**Try** · Disable the write and predict what survives.

**Accuracy** · Control trace includes operand selection, ALU operation, write enable, memory and branch enables. No data-memory store.

### 10.10 · Fill the line

`18:50–19:02` · 12 s · 12 words · **Locks** `18:51 H` → `19:00 P`

Layer three later jobs on adjacent timing lanes. Stop a dependent read while an older operation finishes.

> In a pipeline, one instruction can start while another is still finishing.

**Try** · Insert a dependency and inspect the waiting lane.

**Accuracy** · Separate pipeline illustration. The four phases above are one valid schedule for a teaching core. They do not time TinyQV.

### 10.11 · Locate the hardware

`19:02–19:13` · 11 s · 11 words · **Locks** `19:03 P` → `19:11 C`

Flatten the working diagram until the highlighted carry has no obvious place to go on a blank piece of silicon.

> Where will all those switches and wires fit on a chip?

**Try** · Drag the magnifier over the missing footprint.

**Accuracy** · Move from execution back to design with a visible change of clock.

## 11 Making the chip

**Open with** “How do we turn a drawing of a CPU into a chip we can hold?”

**Ladder** · CPU → Chip

**Camera route** · design → real layout → fab → package → board

**References** · [Tiny Tapeout project 13](https://www.tinytapeout.com/chips/ttihp26a/tt_um_tt_tinyQV) · [pinned layout and Verilog](#the-real-chip) · [OpenROAD](https://openroad-flow-scripts.readthedocs.io/en/latest/tutorials/FlowTutorial.html) · [KLayout LVS](https://www.klayout.de/doc/manual/lvs_overview.html) · [ASML](https://www.asml.com/en/technology/all-about-microchips/how-microchips-are-made) · [EUV](https://www.asml.com/en/products/euv-lithography-systems) · [fab film](https://www.youtube.com/watch?v=MiUHjLxm3V0) · [PCB](https://docs.kicad.org/9.0/en/pcbnew/pcbnew.html) · Rohan Nuttall layout move · 01–08, 10–11, 14–32, CPU 02, 07, 13

**Explain it back** · Can you trace one design rule to a fabricated shape and then to a connection on the board?

### 11.01 · Specify a result

`19:13–19:31` · 18 s · 28 words (17 opening + 11 line) · **Locks** `19:14 C` → `19:29 F`

Keep `x = a + b` over a pair of four-bit ports. Point to a carry entering a small unit in the actual Borg source.

> First, we spell out what we want each part to do.

**Try** · Drag a, b and the incoming bit to see the five-bit total.

**Accuracy** · Design view · before fabrication. TinyQV is a RISC-V CPU inside Borg. The four-bit slice is part of a wider calculation.

### 11.02 · Write and check

`19:31–19:43` · 12 s · 14 words · **Locks** `19:32 F` → `19:41 F`

Open the actual addition line in Alu.scala. Sweep inputs under it and compare the predicted low bits and carry with test waveforms.

> This line of code tells the adder to add two numbers and a carry.

**Try** · Freeze the 5 + 3 case and vary only carry in.

**Accuracy** · Chisel source emits hardware descriptions. Label the generated SystemVerilog stage. Distinguish a software statement from a connected circuit.

### 11.03 · Turn rules into gates

`19:43–19:56` · 13 s · 16 words · **Locks** `19:44 F` → `19:54 H`

Keep the source at left, grow equivalent gates in the middle and reveal a small excerpt of the submitted Verilog with its named wires.

> A tool turns those rules into a set of wired gates in a step called synthesis.

**Try** · Point to the highlighted NAND line and light A, B and Y.

**Accuracy** · Use the real CPU control example below, explicitly identified separately from the addition. The displayed sum decomposition is illustrative.

### 11.04 · Find room

`19:56–20:08` · 12 s · 12 words · **Locks** `19:57 H` → `20:06 P`

Fold the Verilog into the left panel and settle the middle symbols into legal rows inside a measured rectangle at right.

> Finding a spot for each gate on the chip is called placement.

**Try** · Move a sample cell and see overlap and wire lengths respond.

**Accuracy** · Free edits in a copy labeled sandbox. Restore the submitted placement before entering its geometry.

### 11.05 · Join the pins

`20:08–20:21` · 13 s · 15 words · **Locks** `20:09 P` → `20:19 X`

Route a wire around an occupied row, step up through a vertical link, and compare arrival time with the next clock edge.

> Routing finds paths for the wires so signals can reach the next gate in time.

**Try** · Select a detour to see relative length change.

**Accuracy** · Illustrative timing check, including setup and hold. Avoid invented delay for a real net.

### 11.06 · Check and hand off

`20:21–20:33` · 12 s · 13 words · **Locks** `20:22 X` → `20:31 P`

Run a spacing gauge between two shapes, compare extracted connections with the intended circuit and roll the shapes into a layered drawing.

> We check the gaps and connections, then save a map called a layout.

**Try** · Reveal one spacing failure and one wrong connection in the sandbox.

**Accuracy** · DRC and LVS test different things. GDSII and OASIS are layout formats. This project ships OASIS.

### 11.07 · A real zoom

`20:33–20:47` · 14 s · 12 words · **Locks** `20:34 P` → `20:40 X` → `20:45 C`

Frame the full Borg rectangle, pin a locator at the verified NAND cell, then descend to its actual active regions, contacts and metal edges.

> Here’s a real NAND gate on the map sent to Tiny Tapeout.

**Try** · Orbit, drag the section plane and toggle individual layers.

**Accuracy** · Use measured in-plane geometry from the pinned file. One verified cell type, with no unsupported instance or net correspondence.

### 11.08 · Lift the layers

`20:47–20:59` · 12 s · 12 words · **Locks** `20:48 C` → `20:57 X`

Separate the mapped metal planes like an accordion, stretching the visible connecting posts. Close the stack on the chosen corner.

> A tiny metal link called a via joins wires on different layers.

**Try** · Drag the spacing control from true plan to exploded view.

**Accuracy** · Height exaggerated. Use the six observed routing layer names below. The 72-layer study stays separate.

### 11.09 · From file to factory

`20:59–21:12` · 13 s · 15 words · **Locks** `21:00 X` → `21:10 W`

Carry a corner into a mask writer, then match the round field to an amber wafer carrier traveling down a bright aisle.

> A chip factory, or fab, uses the map to make many chips on one wafer.

**Try** · Slide the shell from opaque to frosted and follow the carrier.

**Accuracy** · Mask preparation → cleanroom · later. Switch to a generic process, independent of the IHP example.

### 11.10 · Lay down a film

`21:12–21:25` · 13 s · 15 words · **Locks** `21:13 W` → `21:23 M`

Heat a clean wafer to grow an oxide. Follow a green drop over the spinning surface and lift it to a hot plate.

> Spinning the wafer spreads a thin coat of resist, a material that changes in light.

**Try** · Adjust the spin preview and inspect a cross-section.

**Accuracy** · Oxidation → coat → bake · later. Oxidation consumes silicon. Film thickness enlarged.

### 11.11 · Print a pattern

`21:25–21:37` · 12 s · 12 words · **Locks** `21:26 M` → `21:35 X`

Align a patterned mask above the wafer. Project light through a clear opening and mark only the lit stripe.

> Shining light through a stencil to copy its pattern is called photolithography.

**Try** · Drag the stencil to see the stripe follow.

**Accuracy** · Separate transmissive optical example, simplified projection and positive resist. No claim about IHP exposure tools.

### 11.12 · A different way to focus

`21:37–21:50` · 13 s · 15 words · **Locks** `21:38 X` → `21:48 W`

Turn to a second tool, slow two laser pulses on a tin droplet and follow violet light from the collector to a patterned mirror and the wafer.

> Ordinary lenses soak up extreme ultraviolet light, so this machine uses mirrors to focus it.

**Try** · Follow one reflection at a time in the cutaway.

**Accuracy** · Advanced ASML NXE comparison, 13.5 nm wavelength in vacuum, reflective reticle, fourfold linear reduction. No transmissive EUV lens.

### 11.13 · Reveal the openings

`21:50–22:02` · 12 s · 13 words · **Locks** `21:51 W` → `22:00 X`

After baking, develop the exposed stripe. Cut through the resist and stop at the oxide below.

> A liquid called developer washes away the spots where light hit this coating.

**Try** · Wipe between exposed and developed views.

**Accuracy** · Exposure → bake → develop · later. Positive-tone example.

### 11.14 · Remove material

`22:02–22:12` · 10 s · 9 words · **Locks** `22:03 X` → `22:10 X`

Lower a plasma head, send directional streaks through the openings and strip the surviving resist.

> Etching cuts into the layer below through those openings.

**Try** · Scrub depth and check the protected surface.

**Accuracy** · Etch → strip · later. Finite selectivity. The streaks are a process diagram.

### 11.15 · Choose the conducting areas

`22:12–22:26` · 14 s · 17 words · **Locks** `22:13 X` → `22:24 C`

Use a new mask and follow incoming dopant ions into silicon. Replace the beam with a heater and rediscover the two colors from section 5.

> Now we can add atoms in just the spots where we want to change how current flows.

**Try** · Slide the mask and compare the two regions.

**Accuracy** · Implant → anneal · later. Show a spread of depths. This happens before the finished metal stack.

### 11.16 · Make a switch

`22:26–22:38` · 12 s · 12 words · **Locks** `22:27 C` → `22:36 X`

Cycle several patterns through isolation, channel region, insulated gate and contacts. Relight the gate slider from section 6.

> It takes several patterns lined up just right to make one transistor.

**Try** · Nudge a registration mark to see which features miss.

**Accuracy** · Generic process · later. Separate planar and advanced fin examples with different integration sequences.

### 11.17 · Connect many switches

`22:38–22:50` · 12 s · 14 words · **Locks** `22:39 X` → `22:48 H`

Open trenches and vertical holes in insulation. Line them, add a seed film, plate copper, then sweep a wet polishing pad across the excess.

> Copper fills the grooves to link switches while the walls keep the wires apart.

**Try** · Drag a cutaway and inspect the connection after polishing.

**Accuracy** · Trench → barrier → seed → plating → polish · later. Generic copper example. Distinguish seed deposition from bulk fill.

### 11.18 · Read the wheel

`22:50–23:16` · 26 s · 14 words · **Locks** `22:51 H` → `23:14 F`

Bend the labeled hex badges around the chip. Take one slow lap, pause on one layer for two seconds, then accelerate over a blue radial burst.

> With each trip around the wheel, a new pattern helps build up the chip.

**Try** · Scrub the wheel, explode the generic stack and isolate one layer.

**Accuracy** · Repeat · weeks compressed, variable route. An advanced example can have 70+ patterned layers. Neither 70 wires nor 70 metal levels. Keep alignment and inspection visible.

### 11.19 · Test and cut

`23:16–23:28` · 12 s · 13 words · **Locks** `23:17 F` → `23:26 P`

Collapse the layers, pull out to a wafer map and touch probe needles to each site. Dicing saw follows empty streets on tape.

> We test the chips, then saw the wafer into small pieces called dies.

**Try** · Select a passing die and lift it.

**Accuracy** · Probe → dicing · later. Use sample test results and visible material lost to the blade.

### 11.20 · Get a connection out

`23:28–23:40` · 12 s · 13 words · **Locks** `23:29 P` → `23:38 C`

Attach a die to a lead frame and arc fine wire from a pad to a package lead. In a separate inset flip a bumped chip onto its substrate.

> A package protects the die and links its tiny wires to bigger pins.

**Try** · Trace a pin or compare wire bonds with bumps.

**Accuracy** · Assembly · later. Distinct packaging options. No claim this die is the whole Borg shuttle or an H100.

### 11.21 · Reach the board

`23:40–23:53` · 13 s · 16 words · **Locks** `23:41 C` → `23:51 W`

Follow a lead onto solder paste, place the package and heat then cool the joint. Peel a corner of green board into copper planes and plated holes.

> We solder the package to a circuit board that links it to power and other chips.

**Try** · Follow an outgoing trace and its return path.

**Accuracy** · Placement → reflow → test · later. Leave the board unpowered until assembly is complete. Show an inspection inset for power and cooling.

## 12 Software

**Open with** “How can we tell the CPU to add without writing a long string of bits?”

**Ladder** · Chip → Software

**Camera route** · board → source → instruction → charge → app

**References** · [Clang stages](https://clang.llvm.org/docs/Toolchain.html) · [instruction fields](https://github.com/riscv/riscv-opcodes/blob/master/extensions/rv_i) · [MIT xv6](https://pdos.csail.mit.edu/6.1810/2024/xv6/book-riscv-rev4.pdf) · CPU 08, 09, 12, GPU 02

**Explain it back** · Can you follow the plus sign to a changing wire and explain what the operating system contributes?

### 12.01 · Hard to read

`23:53–24:11` · 18 s · 28 words (17 opening + 11 line) · **Locks** `23:54 W` → `24:09 F`

Re-enter the working board through the instruction strip. Replace one mistyped field and see the destination change.

> One wrong bit can send our answer to the wrong register.

**Try** · Edit the destination and restore register ten.

**Accuracy** · Execution view. Use the same verified ADD as section 10.

### 12.02 · Give bits names

`24:11–24:23` · 12 s · 13 words · **Locks** `24:12 F` → `24:21 F`

Fold the six fields into `add a0, a1, a0` and color-match each name to a register port.

> Assembly lets us write short names like ADD in place of bit patterns.

**Try** · Select a name to show its bits and numeric register.

**Accuracy** · RISC-V names a0 and a1 refer to registers 10 and 11. The assembler encodes the instruction.

### 12.03 · Four ways to read plus

`24:23–24:35` · 12 s · 13 words · **Locks** `24:24 F` → `24:33 F`

Stack a Python example, an unsigned C example, assembly and binary. Light only the C-to-machine route as the Python example sits alongside.

> In both Python and C, we can write the same simple plus sign.

**Try** · Hover the plus sign and follow the lines that carry its meaning.

**Accuracy** · Two parallel source examples. Python integers and C unsigned arithmetic differ. No Python-to-C translation claimed.

### 12.04 · Compile one function

`24:35–24:48` · 13 s · 15 words · **Locks** `24:36 F` → `24:46 H`

From `x = a + b` draw a small tree under plus. Fold it into a typed addition, remove the unused temporary and select ADD.

> A compiler turns our line of C into instructions this CPU can run.

**Try** · Reveal the intermediate form one line at a time.

**Accuracy** · Preprocess, parse, optimize and generate for the checked RV32I function. The result may stay in a register.

### 12.05 · Make it runnable

`24:48–25:01` · 13 s · 15 words · **Locks** `24:49 H` → `24:59 P`

Pack assembly into bytes, connect a caller to the function and map the resulting program into memory.

> A linker joins the pieces of our program and a loader puts it in memory.

**Try** · Follow the call to the first four bytes.

**Accuracy** · Show RET separately. Linking and loading are conceptual extensions of the inspected object.

### 12.06 · Replay the exact line

`25:01–25:21` · 20 s · 12 words · **Locks** `25:02 P` → `25:11 H` → `25:19 C`

Keep x visible and fly through the known address, cached bytes and read ports to the 8, 4, 2, 1 locator. Hold three while the other bus changes from four to five.

> Watch the wire worth one light up as four changes to five.

**Try** · Lock to the bit or pull back to the instruction.

**Accuracy** · The prior bus value is staged. Register ten already contained five. No new instruction fields appear.

### 12.07 · Enter the carry transistor

`25:21–25:41` · 20 s · 16 words · **Locks** `25:22 C` → `25:31 X` → `25:39 F`

Unfold the units AND into NAND and NOT. Enter the top N switch, show electrons drifting toward the output, then pull back as the inverter drives C1 high.

> That switch pulls the NAND wire low, so the NOT gate turns on the first carry.

**Try** · Vary gate voltage and see the charged node discharge.

**Accuracy** · Exact chosen teaching topology in the appendix. The CPU instruction specifies a result, with many valid physical implementations.

### 12.08 · Return to x

`25:41–26:03` · 22 s · 11 words · **Locks** `25:42 F` → `25:52 H` → `26:01 W`

Follow C1, C2 and C3 into the eights lamp, then return through the result selector to the clocked write. The line resolves to x = 8.

> Once the carries settle, a clock tick saves eight as x.

**Try** · Stop just before the edge and test whether x has changed.

**Accuracy** · The four-bit locator persists until writeback. The camera reverses direction while simulated time keeps moving forward.

### 12.09 · Share the computer

`26:03–26:15` · 12 s · 13 words · **Locks** `26:04 W` → `26:13 H`

Pull back from one task into chat, music and map lanes. A timeline alternates colored slices and keeps a bookmark on each task.

> The operating system gives each app a turn on the CPU.

**Try** · Drag a time slice and watch the waiting lanes.

**Accuracy** · Single-core scheduling illustration. Multicore execution can also be simultaneous. Timer interrupts differ from clock edges.

### 12.10 · Keep work separate

`26:15–26:27` · 12 s · 13 words · **Locks** `26:16 H` → `26:25 P`

Give two apps the same numbered address on different transparent maps. Line them up with two different rows in physical memory.

> It also keeps each app’s private memory out of reach of the others.

**Try** · Select a page and try reaching a protected row.

**Accuracy** · Page table and permission checks in a separate general-purpose system. No assumption that Borg runs this OS.

### 12.11 · Send the message

`26:27–26:39` · 12 s · 14 words · **Locks** `26:28 P` → `26:37 W`

Restore the frozen chat dot, trace a request through the system to the network interface and follow the bytes into a buffer.

> Your chat app asks the operating system to send your words over the network.

**Try** · Show a system call and the completion signal.

**Accuracy** · Drivers, buffering and permissions simplified. The little sum function itself performs no network operation.

## 13 Text as numbers

**Open with** “How can the computer break your question into pieces it can use again?”

**Ladder** · Software → Tokens

**Camera route** · keyboard → bytes → pieces → IDs

**References** · [OpenAI tokenizer](https://platform.openai.com/tokenizer) · [tiktoken](https://github.com/openai/tiktoken) · [tokenization guide](https://huggingface.co/docs/transformers/en/tokenizer_summary) · [Karpathy](https://www.youtube.com/watch?v=zduSFxRajkE) · [Tiktokenizer](https://tiktokenizer.vercel.app/)

**Explain it back** · Why can two similar-looking strings get different IDs, and what can you tell about meaning from an ID alone?

### 13.01 · Bring back the question

`26:39–26:57` · 18 s · 27 words (13 opening + 14 line) · **Locks** `26:40 W` → `26:55 F`

Unfreeze just the question bubble. Pick up W from **What is the capital of France?** and drop it into the eight bulbs from section 3.

> Each letter in this question fits into eight bits, just like the letter A.

**Try** · Tap W, a space and the question mark.

**Accuracy** · W = 87 = 01010111. Question text only. Analysis jumps to the receiving service, with transport replayed in 17.

### 13.02 · Try two extremes

`26:57–27:09` · 12 s · 14 words · **Locks** `26:58 F` → `27:07 P`

One tray cuts every letter apart and another gives every whole word a separate slot. Feed a new spelling into both.

> Letters make long lists and a list of whole words can miss new spellings.

**Try** · Type a made-up word and compare counts.

**Accuracy** · Whole-word and character methods can work. This is a tradeoff.

### 13.03 · Learn reusable pieces

`27:09–27:21` · 12 s · 13 words · **Locks** `27:10 P` → `27:19 F`

Put a few repeated letter pairs in a tiny practice text, count adjacent pairs, merge a frequent pair and count again.

> A computer can learn useful chunks by joining pairs it sees together often.

**Try** · Choose a pair and see how much shorter the list becomes.

**Accuracy** · Miniature byte-pair encoding lesson. The actual tokenizer uses an existing merge ranking with its own splitting rules.

### 13.04 · Use the real splitter

`27:21–27:32` · 11 s · 10 words · **Locks** `27:22 F` → `27:30 F`

Restore the exact sentence. Let boundaries settle around seven pieces, keeping the leading spaces visible as small dots.

> This tool splits our question into seven chunks called tokens.

**Try** · Edit the question to Germany or restore France and compare the changed piece.

**Accuracy** · Use the verified o200k_base encoding in the worked example. Display the exact original bytes on inspection.

### 13.05 · Numbers on drawers

`27:32–27:45` · 13 s · 15 words · **Locks** `27:33 F` → `27:43 P`

Lower each colored piece onto a numbered slot. Scramble the drawer positions and keep the piece and label paired.

> Each token gets a number called its ID, like a label on a drawer.

**Try** · Select any of the seven IDs to light its exact text.

**Accuracy** · IDs are table keys. A bigger ID says nothing about meaning or importance. Reuse the same shape at every occurrence.

### 13.06 · A space changes the key

`27:45–27:57` · 12 s · 13 words · **Locks** `27:46 P` → `27:55 F`

Pull a space away from France and show 10128 changing to 56501. Add it back and snap the strip into the original order.

> Take away the space before France and we get a different ID.

**Try** · Toggle the space and round-trip the bytes.

**Accuracy** · Test the pieces in isolation. Re-encode the entire sentence when editing because neighboring boundaries can change.

### 13.07 · What is missing?

`27:57–28:10` · 13 s · 16 words · **Locks** `27:58 F` → `28:08 H`

Lay the question’s seven numbered keys in order. Slide two unrelated keys beside each other and try to compare them with a ruler.

> Two IDs can sit side by side even when their words mean very different things.

**Try** · Drag the keys into numerical order and restore the sentence.

**Accuracy** · This is the need for useful coordinates. Keep the actual seven IDs visible for the next handoff.

## 14 Vectors, matrices and GPUs

**Open with** “If an ID is just a name tag, how can we compare what things are like?”

**Ladder** · Tokens → GPU

**Camera route** · number line → arrows → grid → accelerator → tile

**References** · [3Blue1Brown vectors](https://www.3blue1brown.com/lessons/vectors) · [matrix multiplication](https://www.3blue1brown.com/lessons/matrix-multiplication) · [Triton](https://triton-lang.org/main/getting-started/tutorials/03-matrix-multiplication.html) · [Hopper](https://developer.nvidia.com/blog/nvidia-hopper-architecture-in-depth/) · [H100](https://www.nvidia.com/en-us/data-center/h100/) · [CUDA guide](https://docs.nvidia.com/cuda/archive/12.6.0/cuda-c-programming-guide/index.html) · GPU 03–06, 10–12

**Explain it back** · Can you produce one output square yourself, then explain which work can happen together and what still has to wait?

### 14.01 · Two clues

`28:10–28:30` · 20 s · 32 words (17 opening + 15 line) · **Locks** `28:11 H` → `28:28 F`

Replace the failed ID ruler with two independent dials for how red and how bright a sample is. Place a dot at their intersection beside the waiting France key.

**On screen** · We placed these dots by hand. Real word maps rarely have neat labels like “red” or “bright”.

> For a color, we could measure how red it is and how bright it is.

**Try** · Drag either dial and predict which way the dot moves.

**Accuracy** · Handpicked features to teach coordinates. The model learns different features.

### 14.02 · Draw an arrow

`28:30–28:42` · 12 s · 14 words · **Locks** `28:31 F` → `28:40 F`

Walk one grid square right and two up, then draw an arrow from the origin and lay the steps beside it as [1, 2].

**On screen** · We placed these dots by hand. Real word maps rarely have neat labels like “red” or “bright”.

> These two numbers form a list called a vector, drawn here as an arrow.

**Try** · Drag the tip through zero into negative coordinates.

**Accuracy** · Ordered components, same scale on both axes. Higher-dimensional lists need other views.

### 14.03 · Compare directions

`28:42–28:55` · 13 s · 16 words · **Locks** `28:43 F` → `28:53 F`

Overlay arrows with equal lengths. Rotate one toward its neighbor and then turn it away. Restore the lengths independently.

**On screen** · We placed these dots by hand. Real word maps rarely have neat labels like “red” or “bright”.

> Arrows pointing the same way show the same mix of red and brightness in our example.

**Try** · Rotate one arrow or change only its length.

**Accuracy** · This interpretation depends on the features. No universal similarity rule for arbitrary vectors.

### 14.04 · Make a product with the adder

`28:55–29:07` · 12 s · 13 words · **Locks** `28:56 F` → `29:05 F`

Place three copies of two counters on the paper. Feed two plus two, then four plus two through the same sum box. Fold the row to 3 × 2.

> To multiply two by three, our adder can add three copies of two.

**Try** · Drag the copy count and watch the partial sums.

**Accuracy** · Whole numbers first. Real multipliers can add shifted partial products in parallel. Fractions and signed quantities need an appropriate representation.

### 14.05 · Multiply and add

`29:07–29:19` · 12 s · 14 words · **Locks** `29:08 F` → `29:17 H`

Flatten two arrows into matching slots. Move 1 × 3 and 2 × 1 onto the page, then add the products using the earlier sum box.

> Multiply matching numbers and add them to get one score called a dot product.

**Try** · Slide one component through zero to negative and watch the total change.

**Accuracy** · Default dot product 5. Length also matters. Negative numbers reverse direction.

### 14.06 · Which way?

`29:19–29:32` · 13 s · 16 words · **Locks** `29:20 F` → `29:30 F`

Match two arrows of the same length. Turn one, then restore it and compare the two scores.

> For arrows of the same length, a bigger dot product means a closer match in direction.

**Try** · Rotate one arrow and keep the other still.

**Accuracy** · At fixed nonzero lengths the score depends on the cosine of their angle.

### 14.07 · From one row to a table

`29:32–29:44` · 12 s · 12 words · **Locks** `29:33 H` → `29:42 P`

Stack [1, 2] above [3, 0] and turn two comparison lists into columns in a second grid.

> A grid of numbers in rows and columns is called a matrix.

**Try** · Select any row and a compatible column.

**Accuracy** · The shared dimension must match. Keep row and column indices outside the arithmetic.

### 14.08 · Make one answer square

`29:44–29:56` · 12 s · 14 words · **Locks** `29:45 P` → `29:54 F`

Move a transparent copy of row one across column one. Flash the two product squares and drop their sum into the upper-left cell.

> A row and a column meet in each square, where their dot product goes.

**Try** · Drag a row over a column to predict the next answer.

**Accuracy** · Use the exact 2 × 2 example below. Never overwrite either input.

### 14.09 · Multiply the whole table

`29:56–30:08` · 12 s · 12 words · **Locks** `29:57 F` → `30:06 H`

Keep one result outlined while the other three pairs travel at once. Zoom back to the long waiting question strip.

> Each square can get its answer without waiting for the other squares.

**Try** · Edit an input and observe just the affected output row or column.

**Accuracy** · Show a dependency if the next table uses this result. The question still has IDs at this point.

### 14.10 · Race the same work

`30:08–30:21` · 13 s · 15 words · **Locks** `30:09 H` → `30:19 W`

Give one worker a paint grid and then release a stadium of workers with the same stencil. The two finished images align.

> A graphics processing unit, or GPU, can work on many squares at once.

**Try** · Vary the batch size or make one task depend on the previous one.

**Accuracy** · One serial worker is a baseline. CPUs also have multiple cores and vector instructions. Use operation counts, never invented fps.

### 14.11 · Inside the package

`30:21–30:34` · 13 s · 15 words · **Locks** `30:22 W` → `30:32 C`

Lift a cooler, separate the compute die from nearby stacks of memory and magnify one repeated group of arithmetic lanes.

> Inside a GPU, thousands of tiny parts can do math side by side.

**Try** · Select a group and dim all the others.

**Accuracy** · Example High-bandwidth memory (HBM). H100 SXM, 80 billion transistors, 132 active streaming multiprocessors and 16,896 FP32 CUDA cores. A lane differs from a full CPU core.

### 14.12 · Keep a group busy

`30:34–30:47` · 13 s · 16 words · **Locks** `30:35 C` → `30:45 H`

Split a 32-lane group into two decisions. Mask lanes on the first path, then show the complementary mask.

> If workers share one set of orders, some must wait while others take a different path.

**Try** · Change the split and see the active count.

**Accuracy** · NVIDIA warp of 32 threads. Distinguish SIMT threads from SIMD data on inspection. No guaranteed one-tick completion.

### 14.13 · Take a tile

`30:47–31:00` · 13 s · 15 words · **Locks** `30:48 H` → `30:58 P`

Pull four neighboring rows and columns into a small specialist block. Raise all sixteen answers and add an old tile beneath them.

> A tensor core can multiply and add a whole block of numbers as one job.

**Try** · Single-step the highlighted cell then replay the whole block.

**Accuracy** · Four-by-four teaching tile for D = AB + C. Hardware shapes and latency vary. Floating-point units differ from our four-bit adder.

### 14.14 · Feed the workers

`31:00–31:13` · 13 s · 16 words · **Locks** `31:01 P` → `31:11 X`

Follow a tile back to the memory stack, then replay the move with several rows reusing it on the chip. Waiting lanes brighten.

> Keeping numbers close lets the GPU spend less time waiting for them to arrive.

**Try** · Change reuse and compare the number of trips.

**Accuracy** · High-bandwidth memory (HBM). H100 SXM 80 GB, peak memory bandwidth 3.35 TB/s. Distinguish measured from peak. The tile becomes the next pair of inputs.

## 15 Neural networks

**Open with** “How can a machine learn from a mistake?”

**Ladder** · GPU → Model

**Camera route** · one dot → dials → a wrong guess → three steps back → fresh guess

**References** · [3Blue1Brown · networks](https://www.3blue1brown.com/lessons/neural-networks) · [gradient descent](https://www.3blue1brown.com/lessons/gradient-descent) · [backpropagation](https://www.3blue1brown.com/lessons/backpropagation) · [TensorFlow Playground](https://playground.tensorflow.org/) · GPU 10, 12

**Explain it back** · How can one bad guess change six dials, and when do they stop moving?

### 15.01 · Guess the color

`31:13–31:28` · 15 s · 19 words (8 opening + 11 line) · **Locks** `31:14 X` → `31:26 F`

Unfold the tile into a grid of red triangles and blue circles. Cover one with a gray dot. Leave our question in the corner.

> Can you guess the hidden color from where the dot sits?

**Try** · Place a dot and reveal its color.

**Accuracy** · Made-up data. The two inputs are horizontal and vertical position. Shapes also mark the target colors.

### 15.02 · Give a clue more say

`31:28–31:40` · 12 s · 12 words · **Locks** `31:29 F` → `31:38 F`

Send each position through a dial, multiply, then add the results. Widen one path as its dial turns.

> A weight is a dial that sets how much one clue counts.

**Try** · Turn each dial above and below zero.

**Accuracy** · Show the sign as well as the width. Width alone represents magnitude.

### 15.03 · Move the line

`31:40–31:52` · 12 s · 12 words · **Locks** `31:41 F` → `31:50 F`

Add one more dial to the sum. Slide the line where the sum hits zero across the dots without turning it.

> This extra number, the bias, moves the line between red and blue.

**Try** · Slide the line past the same dot.

**Accuracy** · Hold both nonzero weights fixed for the demonstration. If both are zero the prediction is constant.

### 15.04 · Make a guess

`31:52–32:04` · 12 s · 14 words · **Locks** `31:53 F` → `32:02 H`

Send the sum along an S-shaped track. Show zero landing halfway between red at zero and blue at one. Enclose the inputs, dials and curve in a single circle.

> A neuron adds up the weighted clues, then bends that score into a guess.

**Try** · Scrub from a low score to a high one.

**Accuracy** · Sigmoid example. Other neurons can use other curves.

### 15.05 · How far off?

`32:04–32:15` · 11 s · 10 words · **Locks** `32:05 H` → `32:13 F`

Reveal blue under the gray dot. Draw a square with the gap between the guess and one as its side.

> The size of this square measures our mistake, or loss.

**Try** · Move the guess toward blue and watch the square shrink.

**Accuracy** · Use squared error on this task. Blue = 1, red = 0.

### 15.06 · Which way?

`32:15–32:26` · 11 s · 10 words · **Locks** `32:16 F` → `32:24 F`

Copy one dial into three views. Try one click left, no change and one click right, then compare the squares.

> A small turn shows which way might cut the loss.

**Try** · Predict the best turn and test it.

**Accuracy** · Small trial steps illustrate slope. A flat spot can give little guidance.

### 15.07 · Practice

`32:26–32:37` · 11 s · 11 words · **Locks** `32:27 F` → `32:35 P`

Feed in labeled dots. Turn a dial, redraw the boundary and plot the average loss after each step.

> Changing the dials as we learn from mistakes is called training.

**Try** · Step, run, pause or reset the same dots.

**Accuracy** · Graph computed losses, including any rises. Hold back test points from training.

### 15.08 · Find the limit

`32:37–32:48` · 11 s · 11 words · **Locks** `32:38 P` → `32:46 F`

Move the red dots into a tight group, then ring them with blue dots. Swing a ruler around the group.

> No straight line can cut the middle away from the ring.

**Try** · Try moving or turning the line.

**Accuracy** · Choose points with overlapping convex hulls. A single sigmoid threshold gives a straight boundary.

### 15.09 · Why bend the line?

`32:48–33:00` · 12 s · 13 words · **Locks** `32:49 F` → `32:58 F`

Double a number and then triple it. Match the result with one sixfold stretch. Bend the first path into the S curve and try the same match again.

> Bending each score lets us build a curved border from many small guesses.

**Try** · Drag the input and compare the two traces.

**Accuracy** · Stacking affine maps alone gives another affine map.

### 15.10 · Join small guesses

`33:00–33:11` · 11 s · 11 words · **Locks** `33:01 F` → `33:09 H`

Split one dot across six neurons and feed their outputs to a final neuron. Reveal one side of a curved fence at a time.

> A neural network joins small guesses to solve a harder problem.

**Try** · Compare one straight line with the new fence.

**Accuracy** · Show the six-unit ring example with saved weights. Refit it after the close-up below. No promise of perfect separation.

### 15.11 · One row at a time

`33:11–33:22` · 11 s · 11 words · **Locks** `33:12 H` → `33:20 F`

Gather the first six neurons under one bracket. Fold their dials into a table and run one matrix multiply, then add the biases and bend each result.

> A group of neurons working side by side makes one layer.

**Try** · Unfold the table back into dials.

**Accuracy** · Use one row of weights per neuron.

### 15.12 · Trace one wrong guess

`33:22–33:36` · 14 s · 13 words · **Locks** `33:23 F` → `33:29 H` → `33:34 C`

Zoom into a two-neuron practice case. Each sends half to the last neuron, one through a positive wire and the other through a negative wire. The guess lands at half for a blue target of one. Draw the loss square at 0.250. Run a pulse back to the two last dials.

> When we guess too little blue, which dials could help us fix it?

**Try** · Freeze the wrong guess and test either last dial.

**Accuracy** · Fresh two-hidden-unit sigmoid example. Input [1,1], hidden weights all zero, output weights [1,−1], all biases fixed at zero. Both last dials can increase to lower the loss.

### 15.13 · Send the blame back

`33:36–33:52` · 16 s · 17 words · **Locks** `33:37 C` → `33:44 H` → `33:50 F`

Trace the pulse through each wire to its two earlier dials. The plus path points up and the minus path points down. Compare one tiny trial turn on each path. Freeze all six arrows before any dial moves.

> We trace the mistake backward to see which way each dial should turn, a step called backpropagation.

**Try** · Switch the sign of a wire and recompute the arrows.

**Accuracy** · Blame means sensitivity. For the default, the slope of squared loss at the last pre-curve sum is −0.25. Slopes for the two output weights are −0.125 each. Multiplying by the original outgoing weights and the local S-curve slope 0.25 gives −0.0625 for both first-branch weights and +0.0625 for both second-branch weights.

### 15.14 · Make the fix

`33:52–34:07` · 15 s · 16 words · **Locks** `33:53 F` → `33:59 H` → `34:05 F`

Turn all six dials together. Run the same blue dot forward. The guess climbs from 0.500 to 0.537, the square shrinks and the live loss plot falls from 0.250 to 0.214. Pull out to the ring and repeat the process there.

> Turning all six dials a little brings our guess closer to blue and cuts the loss.

**Try** · Undo the step, vary its size and watch the loss change live.

**Accuracy** · Subtract 0.8 times each saved slope. Hidden rows become [0.05,0.05] and [−0.05,−0.05], output weights [1.1,−0.9]. Compute before rounding. The next loss is 0.2139807214 on this point. Keep the ring graph separate.

### 15.15 · Freeze the dials

`34:07–34:19` · 12 s · 12 words · **Locks** `34:08 F` → `34:17 W`

Lock the dials. Move a fresh dot forward as all backward arrows fade. Match the hidden dot to a gap at the end of a sentence.

> Using the trained network to make a fresh guess is called inference.

**Try** · Switch between practice and guessing.

**Accuracy** · Keep all learned weights fixed during inference.

## 16a How a model reads

**Open with** “How can a model tell which words matter here?”

**Ladder** · Model

**Camera route** · hidden word → learned row → word map → links → one layer

**References** · [Transformer paper](https://arxiv.org/abs/1706.03762) · [3Blue1Brown transformers](https://www.youtube.com/watch?v=wjZofJX0v4M) · [attention](https://www.3blue1brown.com/lessons/attention) · [attention film](https://www.youtube.com/watch?v=eMlx5fFNoYc) · [Alammar](https://jalammar.github.io/illustrated-transformer/)

**Explain it back** · How does a number find a row, and why can the question mark use France while the earlier capital cannot?

### 16a.01 · Fill the gap

`34:19–34:34` · 15 s · 20 words (9 opening + 11 line) · **Locks** `34:20 F` → `34:32 F`

Cover the last piece in several sentences. Slide each cover aside after a guess and return to the seven pieces of our question.

> A language model learns to guess the next piece of text.

**Try** · Cover a new ending and try a guess.

**Accuracy** · Keep **Toy example · illustrative probabilities** visible through the model recap. A piece can be part of a word.

### 16a.02 · Practice on text

`34:34–34:45` · 11 s · 10 words · **Locks** `34:35 F` → `34:43 P`

Show a poor guess, then reveal the real next piece. Grow the loss bar and trace the arrows from our color game back through the dials.

> A bad guess can change lots of weights here too.

**Try** · Follow one backward arrow.

**Accuracy** · Training illustration. Sources explain that next-token loss is negative log probability. The color game used a different loss.

### 16a.03 · Long before you ask

`34:45–34:57` · 12 s · 12 words · **Locks** `34:46 P` → `34:55 F`

Flip a calendar marked Earlier as the snippets roll by. Freeze the dials when the phone returns.

> A big model can practice billions of times before you use it.

**Try** · Stop the calendar and inspect a frozen dial.

**Accuracy** · Training · time compressed. A mix of public, licensed and created text is possible. This view skips later tuning.

### 16a.04 · Find a drawer

`34:57–35:07` · 10 s · 9 words · **Locks** `34:58 F` → `35:05 F`

Drop the seven token IDs onto drawer handles. Slide out equally long rows of numbers.

> The ID tells us which drawer to open.

**Try** · Tap France, then the question mark.

**Accuracy** · Use the actual IDs from section 13. The small replay remaps these to fourteen slots.

### 16a.05 · Teach the drawer

`35:07–35:17` · 10 s · 8 words · **Locks** `35:08 F` → `35:15 F`

Show the same token in several practice lines. Send a correction back to its drawer and turn one dial inside.

> Practice also tunes the numbers inside each drawer.

**Try** · Turn one dial in the practice copy.

**Accuracy** · Separate practice example. Freeze it before returning to the hand-set replay.

### 16a.06 · Name the row

`35:17–35:28` · 11 s · 11 words · **Locks** `35:18 F` → `35:26 H`

Slide the row for France onto the grid and turn its numbers into an arrow like the one in section 14.

> The row a model learns for a token is its embedding.

**Try** · Tap the arrow to see the ID and row together.

**Accuracy** · Use a short example row. Real models often use thousands of numbers per token.

### 16a.07 · Same word, new clue

`35:28–35:40` · 12 s · 12 words · **Locks** `35:29 H` → `35:38 F`

Hold the row for capital still. Slide **a capital letter** and **a capital city** under it and light the two endings.

> “Capital” starts with the same numbers in “capital city” and “capital letter.”

**Try** · Cover each ending and guess the meaning.

**Accuracy** · Read each whole phrase at its last position. The earlier state cannot read forward.

### 16a.08 · Keep the order

`35:40–35:50` · 10 s · 7 words · **Locks** `35:41 P` → `35:48 F`

Shuffle the seven tiles, then slide a numbered seat under each. Restore the original question.

> The order of the pieces matters too.

**Try** · Swap two pieces without changing their starting rows.

**Accuracy** · Larger models may encode position in several ways. The miniature uses the visible prefix and active piece.

### 16a.09 · Which words help?

`35:50–36:00` · 10 s · 8 words · **Locks** `35:51 F` → `35:58 P`

Raise the question mark above the line. Give every piece the same share of a strip, then grow the shares for capital and France.

> Some words give us better clues than others.

**Try** · Move ten counters between words.

**Accuracy** · Hand-set shares to motivate attention. Reset before running the actual numbers.

### 16a.10 · A map made by hand

`36:00–36:12` · 12 s · 12 words · **Locks** `36:01 H` → `36:10 C`

Raise France, Paris, Germany and Berlin into a star map. Slide a copy of the France-to-Paris arrow over Germany.

**On screen** · We placed these dots by hand. Real word maps rarely have neat labels like “red” or “bright”.

> Here the same move takes us from each country to its capital.

**Try** · Rotate the map and line up both arrows.

**Accuracy** · Hand-placed teaching example in three dimensions. The map supplies no scores or answer to the replay.

### 16a.11 · Block a peek

`36:12–36:23` · 11 s · 10 words · **Locks** `36:13 P` → `36:21 F`

Slide a shade over all later seats. Try tracing a line from the first capital to France, then move to the question mark.

> Each piece can look back, but it can’t look ahead.

**Try** · Move between seats four and seven.

**Accuracy** · Sources only · causal masking excludes future positions before normalization. A position can see itself.

### 16a.12 · Ask for a clue

`36:23–36:35` · 12 s · 12 words · **Locks** `36:24 F` → `36:33 H`

Multiply the question mark’s row by a table. Send the new arrow out over the seven seats.

> This list of numbers asks for clues and is called a query.

**Try** · Turn the arrow in a practice copy.

**Accuracy** · Use a two-dimensional analogy before the one-number replay. The table is learned in real models.

### 16a.13 · Check the match

`36:35–36:46` · 11 s · 11 words · **Locks** `36:36 H` → `36:44 F`

Pass France through a second table. Compare its arrow to the first with the multiply-and-add from section 14.

> A key is the list the query checks for a match.

**Try** · Turn the key and compare two matches.

**Accuracy** · Scaled dot product. The worked head has width one.

### 16a.14 · Give each clue a share

`36:46–36:58` · 12 s · 13 words · **Locks** `36:47 F` → `36:56 F`

At the question mark, put two counters on capital, four on France and one on each other seat. Turn their shares of eleven into line widths.

> Better matches get a bigger share of the mix, a trick called attention.

**Try** · Change a match and watch every share update.

**Accuracy** · Show the score-to-share rule in 16b. These shares cover earlier positions and the current seat. They are separate from next-token chances.

### 16a.15 · Send the clues

`36:58–37:11` · 13 s · 16 words · **Locks** `36:59 F` → `37:09 P`

Open a third table under each seat. Send a copy of its result along the link, scaled by that seat’s share.

> Each piece sends numbers called its value, and its share tells us how much to use.

**Try** · Hide one contribution and see which total changes.

**Accuracy** · At seat seven, the weighted sum is [10/11,20/11,0]. Hiding one term leaves all other shares fixed.

### 16a.16 · Finish one layer

`37:11–37:22` · 11 s · 11 words · **Locks** `37:12 P` → `37:20 H`

Add the clues to the starting row, send the result through a small network and add its change back. Fold the paths into one block.

> One layer mixes clues, then uses them to update each row.

**Try** · Open the block and follow the question mark’s row.

**Accuracy** · General decoder view. Sources can show multiple attention heads, normalization and residual paths. The miniature uses one head and a simple readout.

## 16b How it picks a word

**Open with** “How do all those rows turn into the word “Paris”?”

**Ladder** · Model

**Camera route** · one layer → stack → scores → chances → one piece → whole reply

**References** · [Bycroft](https://bbycroft.net/llm) · [Transformer paper](https://arxiv.org/abs/1706.03762) · [generation](https://huggingface.co/docs/transformers/en/generation_strategies) · [cache](https://huggingface.co/docs/transformers/en/cache_explanation) · [worked example](#the-paris-replay)

**Explain it back** · Why did Paris win, and why does changing one word make Berlin win instead?

### 16b.01 · Stack the layers

`37:22–37:37` · 15 s · 21 words (10 opening + 11 line) · **Locks** `37:23 H` → `37:35 W`

Stack the open block into a tower, keeping one row bright as each floor passes it up. Reveal the name only when the stack is visible.

> A transformer stacks layers so each can build on earlier clues.

**Try** · Unfold any floor.

**Accuracy** · General architecture view. Return to the one-layer toy before showing exact numbers.

### 16b.02 · List the choices

`37:37–37:49` · 12 s · 12 words · **Locks** `37:38 W` → `37:47 P`

Fan all possible next pieces around the last row. Leave a slot for stop.

> The list of pieces the model can pick from is its vocabulary.

**Try** · Tap a piece and trace it to its ID.

**Accuracy** · Use the thirteen pieces plus stop in the worked replay. Real vocabularies are much larger.

### 16b.03 · Give each choice a score

`37:49–38:01` · 12 s · 14 words · **Locks** `37:50 P` → `37:59 F`

Slide the last row across the output table. Lift a bar for each choice. Keep the input words and the possible next pieces in separate trays.

> The last row helps give each possible next piece a score called a logit.

**Try** · Inspect one bar’s multiply-and-add.

**Accuracy** · Use all fourteen choices. The fixed miniature sends the question mark to The with score four.

### 16b.04 · Make scores into piles

`38:01–38:14` · 13 s · 16 words · **Locks** `38:02 F` → `38:12 F`

Put one counter under a score of zero. Raise the score one step at a time and multiply the pile by about 2.7 each time.

> We give each choice a pile of counters that grows nearly three times bigger per point.

**Try** · Lower a score below zero and see part of a counter remain.

**Accuracy** · Compute exp(score) before rounding. Return to the actual replay scores after the experiment.

### 16b.05 · Turn piles into chances

`38:14–38:27` · 13 s · 16 words · **Locks** `38:15 F` → `38:25 P`

Pool the counters, divide each pile by the total and fill a strip to 100%. Match the motion to the earlier attention strip.

> Softmax turns each pile into a chance by dividing it by the total across all choices.

**Try** · Raise just one score and compare every share.

**Accuracy** · Both strips use the same rule. One splits attention across seats and the other splits chances across choices.

### 16b.06 · Make the first pick

`38:27–38:38` · 11 s · 11 words · **Locks** `38:28 P` → `38:36 F`

Restore the question mark. Raise The from the tallest bar and dock it in seat eight.

> Our toy model always picks the piece with the biggest chance.

**Try** · Compare the winner with the other bars.

**Accuracy** · Keep Toy example visible. Sources only · other decoders may use sampling, drawing from a distribution instead of always taking the top choice.

### 16b.07 · Use the pick again

`38:38–38:49` · 11 s · 11 words · **Locks** `38:39 F` → `38:47 H`

Feed The into the next open slot. Repeat the calculation and lift the next piece, capital.

> Each pick joins the text used to make the next guess.

**Try** · Step back to check what changed.

**Accuracy** · Sources only · a KV cache saves earlier keys and values for reuse. The newly chosen token enters it when processed.

### 16b.08 · Look back now

`38:49–38:59` · 10 s · 8 words · **Locks** `38:50 H` → `38:57 P`

Draw the arc from the reply’s capital at seat nine to France at seat six. Compare the blocked forward arc in the question.

> This time “capital” can look back at “France.”

**Try** · Swap between the two capital seats.

**Accuracy** · The arc is an attention share. This miniature uses a fixed rule for the following piece, of.

### 16b.09 · Bring the country across

`38:59–39:10` · 11 s · 11 words · **Locks** `39:00 P` → `39:08 F`

Append of. Follow the France clue from the question into the country scores. Lift France and then show the next step adding is.

> The country in the question helps fill the gap after “of.”

**Try** · Change the country and replay from the start.

**Accuracy** · At seat ten, the France contribution is 20/15. The linking word is follows a fixed rule.

### 16b.10 · Count the clues

`39:10–39:24` · 14 s · 17 words · **Locks** `39:11 F` → `39:22 H`

After **The capital of France is**, show two capital positions and two France positions. Add the weighted copies into one capital clue and two France clues.

> With “France” in both the question and the reply, the model now has two clues for Paris.

**Try** · Mute one contribution and compare the totals.

**Accuracy** · Seat twelve gives [1,2,0]. Reset before ranking. Preserve all fourteen output scores.

### 16b.11 · Which city wins?

`39:24–39:36` · 12 s · 13 words · **Locks** `39:25 H` → `39:34 F`

Feed one point to all three city bars and two extra points to Paris. Pass all fourteen bars through the chance strip. Raise Paris and keep the toy tag in view.

> In this toy example, Paris wins with about a fifty-five percent chance.

**Try** · Swap only the country in the question and rerun to see Berlin win.

**Accuracy** · Scores 3, 1, 1 and eleven zeros yield 54.9956% for Paris. The weights and chances are illustrative. These are not measured ChatGPT scores.

### 16b.12 · Know when to stop

`39:36–39:47` · 11 s · 10 words · **Locks** `39:37 F` → `39:45 W`

Run the next two steps separately. Draw a period, then let the stop marker turn off the dots.

> A stop signal ends the reply without adding any letters.

**Try** · Scrub through the seven pieces and stop.

**Accuracy** · Show decoded spaces. This example uses a private stop symbol. Real systems also have length limits.

## 17 The data center

**Open with** “Where can a model too big for your phone fit?”

**Ladder** · Model → Data center

**Camera route** · phone → light → building → GPUs → memory → phone

**References** · [Internet basics](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work) · [Branch data centers](https://www.youtube.com/watch?v=cTwvUqLNQrM) · [facility views](https://www.google.com/about/datacenters/gallery/) · [DGX H100](https://docs.nvidia.com/dgx/dgxh100-user-guide/introduction-to-dgxh100.html) · GPU 03, 06, 11

**Explain it back** · What makes the trip, and what stays in the building?

### 17.01 · Too big for the phone

`39:47–40:02` · 15 s · 21 words (10 opening + 11 line) · **Locks** `39:48 H` → `40:00 W`

Pour rows of weights into a phone outline. The gauge fills while rows keep arriving. Shrink back to the question.

> A big model can take more room than your phone has.

**Try** · Change the number of weights and watch the gauge.

**Accuracy** · Some models run locally. The example uses remote inference.

### 17.02 · Leave the phone

`40:02–40:15` · 13 s · 15 words · **Locks** `40:03 W` → `40:13 F`

Replay Enter. The message becomes bits. Radio waves cross the room to a box, then a small light flickers inside a cable.

> Your phone sends the bits of your question to your Wi-Fi box by radio.

**Try** · Drag the message across the room.

**Accuracy** · Sources only · [TLS](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security) protects the message in transit. Keep readable text off the link.

### 17.03 · Ride the light

`40:15–40:29` · 14 s · 12 words · **Locks** `40:16 F` → `40:22 X` → `40:27 W`

Cut into the hair-thin glass, match the flicker to the bits and lift the route onto a globe.

> Light can carry those bits through glass for much of the trip.

**Try** · Scrub from the wire to the globe.

**Accuracy** · Illustrative route. Signals can change form many times. No claim of a specific OpenAI path.

### 17.04 · Find the building

`40:29–40:40` · 11 s · 10 words · **Locks** `40:30 W` → `40:38 H`

Follow the cable to a large building. Slide the roof aside, glide past rows of machines and pull out a tray of GPUs.

> This building full of computers is called a data center.

**Try** · Pull out a tray and find the GPUs.

**Accuracy** · Representative facility. Sources only · DGX H100 example with eight GPUs connected by NVLink and NVSwitch.

### 17.05 · Find the model

`40:40–40:54` · 14 s · 18 words · **Locks** `40:41 H` → `40:52 C`

Lift a GPU cover. Keep the weights lit in memory before the seven question pieces arrive. Trace one row to a calculation.

> The model’s weights stay in GPU memory while the GPU works on your question.

**Try** · Hide and restore the weights to compare the two runs.

**Accuracy** · Warmed service. Sources only · HBM holds the weights in this example. Batching can share work across requests while each keeps its own text separate.

### 17.06 · Send the reply home

`40:54–41:05` · 11 s · 10 words · **Locks** `40:55 C` → `41:03 W`

Light the return path one piece at a time. A faint reply arrives at the phone. Match its first dot to the frozen screen for the full replay.

> The reply travels back to your screen in small chunks.

**Try** · Follow one chunk back to the phone.

**Accuracy** · The service decodes text before transmission. Network chunks may split or group tokens. The finale replays this same request.

## 18 The finale

**Open with** “What happened in the instant after you pressed Enter?”

**Ladder** · All thirteen levels, then Sand

**Camera route** · frozen glass → network → server → charge → city → screen → sand

**References** · 01, 06–12, 30–32, CPU 08–09, GPU 03, 05, 10–12 · [numeric replay](#the-paris-replay) · [hardware](#the-real-chip)

**Explain it back** · Can you tell the story from pressing Enter to seeing Paris, including what changed inside the chip?

### 18.01 · Back at the phone

`41:05–41:25` · 20 s · 20 words (9 opening + 11 line) · **Locks** `41:06 W` → `41:23 F`

Return to the exact bubble and frozen dots from 01. The earlier tools and training calendar close. Resume one pulse.

> Our chips are built and our model has had its practice.

**Try** · Hold the pulse to replay the opening question.

**Accuracy** · Same request. The factory and training are in the past. Keep the toy label on every prediction.

### 18.02 · Leave the screen

`41:25–41:45` · 20 s · 19 words · **Locks** `41:26 F` → `41:35 M` → `41:43 W`

**Predict** · “What leaves your phone?” — Pause at the phone edge. Flash the byte bulbs, then follow their pattern into a radio wave and a beam in a fiber.

> Your phone sends the question in bits, and light carries them most of the way.

**Try** · What leaves your phone? Reveal the bits.

**Accuracy** · Radio to router, fiber on long links. Encrypted example. Software lights up.

### 18.03 · Reach the building

`41:45–42:05` · 20 s · 14 words · **Locks** `41:46 W` → `41:55 H` → `42:03 C`

**Predict** · “Where is the light headed?” — Pause above the last bend in the fiber. Flash the building from 17 and glide through its roof toward the cold aisle.

> The light carries your question to a data center.

**Try** · Where is the light headed? Reveal the building.

**Accuracy** · Example route, compressed distance. Data center rung.

### 18.04 · Choose a rack

`42:05–42:25` · 20 s · 12 words · **Locks** `42:06 W` → `42:15 M` → `42:23 C`

**Predict** · “What’s in a rack?” — Pause over an aisle. Flash a powered rack, then travel along its vertical row of lights.

> Each of these tall racks holds many computers.

**Try** · What’s in a rack? Reveal the rows.

**Accuracy** · Illustrative location. Data center stays lit.

### 18.05 · Find a server

`42:25–42:45` · 20 s · 14 words · **Locks** `42:26 H` → `42:35 C` → `42:43 X`

**Predict** · “What did the computer split up?” — Pause at one drawer. Flash the server tray, open it and follow the working host to a clear strip of seven pieces.

> A computer splits your question into seven pieces.

**Try** · What did the computer split up? Reveal the question.

**Accuracy** · Tokens rung. Chat formatting omitted. Open the message only at the service.

### 18.06 · Open the GPU

`42:45–43:05` · 20 s · 15 words · **Locks** `42:46 C` → `42:55 H` → `43:03 P`

**Predict** · “What’s waiting in memory?” — Pause over the board. Flash the parallel workers, then dive to the glowing memory next to the GPU.

> The model’s weights are waiting in the GPU’s memory.

**Try** · What’s waiting in memory? Reveal the weights.

**Accuracy** · GPU and Memory. Representative server, no live private trace.

### 18.07 · Enter the chip

`43:05–43:25` · 20 s · 20 words · **Locks** `43:06 C` → `43:15 X` → `43:23 P`

**Predict** · “What sits under the lid?” — Pause at the package edge. Flash the wafer and board, lift the lid and move down to the repeating blocks on the die.

> Under the lid is a chip with lots of parts that work side by side.

**Try** · What sits under the lid? Reveal the chip.

**Accuracy** · Chip and Silicon. The earlier project illustrates design, with a separate accelerator here.

### 18.08 · Meet a tile

`43:25–43:51` · 26 s · 16 words · **Locks** `43:26 P` → `43:38 H` → `43:49 X`

**Predict** · “Which two moves do you remember?” — Pause above one block. Flash the four-square multiplier and drop the seven rows into a tile on the tensor core.

> Here the chip multiplies and adds whole blocks of numbers.

**Try** · Which two moves do you remember? Reveal the products and sum.

**Accuracy** · GPU. Highlight a real replay operand. Label recorded or simulated according to evidence.

### 18.09 · Find the carry

`43:51–44:11` · 20 s · 16 words · **Locks** `43:52 X` → `44:01 C` → `44:09 P`

**Predict** · “What travels left?” — Pause over a single plus sign. Flash the four-column table, then enter its carry path.

> The carry moves left, all the way from the ones to the eights.

**Try** · What travels left? Reveal the carry.

**Accuracy** · Adder rung. Teaching circuit recalls a principle used inside more complex floating-point arithmetic.

### 18.10 · Follow a wire

`44:11–44:31` · 20 s · 19 words · **Locks** `44:12 P` → `44:21 C` → `44:29 X`

**Predict** · “What makes the next bit change?” — Pause at the first carry. Flash the two-input puzzle and unfold one decision into its switches.

> A gate uses the bits coming in to decide which bit goes out.

**Try** · What makes the next bit change? Reveal the gate.

**Accuracy** · Gate rung. This example expands AND as NAND plus inversion.

### 18.11 · Reach the switch

`44:31–44:51` · 20 s · 13 words · **Locks** `44:32 X` → `44:41 C` → `44:49 M`

**Predict** · “What opens the path?” — Pause at the gate line. Flash the voltage slider and enter the fin as cyan dots gather in a channel.

> Raising the gate voltage opens a path for electrons.

**Try** · What opens the path? Reveal the gate voltage.

**Accuracy** · Transistor and Silicon. Show a separate drain bias. From this point the camera backs out without cuts.

### 18.12 · Keep the result

`44:51–45:11` · 20 s · 17 words · **Locks** `44:52 M` → `45:01 X` → `45:09 H`

**Predict** · “Where can the result wait?” — Pause, flash the held eight and follow a new bit from a wire to its clocked store. Rise out of the circuit.

> A register holds the result so the chip can use it again.

**Try** · Where can the result wait? Reveal the register.

**Accuracy** · Memory and CPU recall. Light the earlier CPU only as analogy. No claim of a CPU per GPU lane.

### 18.13 · Read the question

`45:11–45:31` · 20 s · 15 words · **Locks** `45:12 H` → `45:21 C` → `45:29 F`

**Predict** · “What does an ID find?” — Pause, flash the seven keys and lift the same seven rows into the traveling inset as we rise to the chip surface.

> Each token’s ID finds a row of numbers.

**Try** · What does an ID find? Reveal a row.

**Accuracy** · Tokens and Model. Display the seven real IDs and the toy lookup.

### 18.14 · Connect the clues

`45:31–45:51` · 20 s · 15 words · **Locks** `45:32 P` → `45:41 F` → `45:49 H`

**Predict** · “Which two clues matter?” — Pause, flash two backward arcs, then re-form the question mark’s weighted mix as the camera clears the chip.

> The last spot can look back at both “capital” and “France.”

**Try** · Which two clues matter? Reveal the thicker links.

**Accuracy** · Model. Eleven shares at seat seven. Earlier capital cannot read ahead. The toy opener is fixed.

### 18.15 · Start the reply

`45:51–46:11` · 20 s · 20 words · **Locks** `45:52 H` → `46:01 F` → `46:09 W`

**Predict** · “Which country will it copy?” — Pause over the tray and flash the score bars. Carry The, capital, of, France and is back in five passes. Grow the bubble in a corner.

> Our toy model copies France and the reply now reads “The capital of France is”.

**Try** · Which country will it copy? Reveal the reply so far.

**Accuracy** · Model and Data center. Restore spaces on decoding. Mark the fixed opening rules and computed country copy separately.

### 18.16 · Let the viewer guess

`46:11–46:31` · 20 s · 12 words · **Locks** `46:12 W` → `46:21 F` → `46:29 H`

**Predict** · “Which city wins?” — Pause over the building. Flash the three totals. Raise the two France terms and capital term to make [1,2,0]. Show all fourteen bars and the city winning.

> In our toy example, Paris gets the top score.

**Try** · Which city wins? Reveal the bars or rerun with Germany.

**Accuracy** · Paris 3, Berlin 1, Rome 1, eleven zeros. Keep illustrative probabilities visible. A new question must recompute the whole run.

### 18.17 · Deliver the answer

`46:31–46:51` · 20 s · 17 words · **Locks** `46:32 W` → `46:41 M` → `46:49 C`

**Predict** · “What does the full reply say?” — Pause at the return link. Flash the fiber. Follow decoded text back to the phone and bring the bubble to full size as Paris and the period arrive.

> Your phone shows the reply, “The capital of France is Paris.”

**Try** · What does the full reply say? Reveal the text.

**Accuracy** · Software. Stop adds no text. The client can buffer pieces. Keep each arrival unique.

### 18.18 · Return to the hand

`46:51–47:11` · 20 s · 18 words · **Locks** `46:52 C` → `47:01 M` → `47:08 W`

**Predict** · “Where did we start?” — Pause on the final period. Flash the pixel, match its glint to the grain from 01 and let the glass dissolve back into the hand.

> A grain of sand gave us silicon, and tiny switches helped give us Paris.

**Try** · Where did we start? Reveal the grain and let the viewer scroll back.

**Accuracy** · Sand. Same seeded paths and lens. The dissolve is a metaphor. Three seconds of quiet after the last line.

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

For the units carry the incoming bit is fixed at zero. Expand AND into a NAND followed by an inverter. A already holds the lower N switch on. B rises and closes the upper N switch while the last parallel P path turns off. The stored charge at Y changes through the lower path, Y falls and the inverter raises C1. Keep **C1 → C2 → C3 → 1000** in sync with the four lights. The result is eight. Hardware has finite delays and can briefly show other patterns. Leave an unsettled cell dashed until its illustrated inputs are stable.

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

**Why does Paris win?** At seat twelve the scores are 3, 1, 1 and eleven zeros. Paris gets `exp(3) / (exp(3) + 2 × exp(1) + 11)`, about **55.0%**. The default demonstration takes the largest score at each of eight decisions, including stop. Show the entire distribution before choosing. Highest-score selection is deterministic even when a winner has less than half the mass. Only in Sources, weighted sampling is a separate seeded experiment with a reset and a length limit. Never force that path to produce Paris.

**Try Germany.** Replace only seat six and clear the affected cache. Rerun from the question. The decoder copies Germany at seat eleven and produces `[1, 0, 2]` at seat twelve. Berlin now gets 3, Paris and Rome get 1. Decode **The capital of Germany is Berlin.** Changing the chart label without recomputing the prefix fails this test.

**Follow one actual product.** In the finale highlight the seat-twelve row of attention weights multiplied by the France column of values. Show the two terms above arriving from seats six and eleven. Keep the operands linked to the very same replay used in section 16. For the accelerator inset run that product on a supported tensor-core GPU, padding the small matrices with zeros to fit a supported tile. Record device, precision, shape, kernel, profiler evidence of matrix instructions and error against the reference. Replay the verified operands and result under **Recorded hardware run** only when that evidence exists. The interactive WebGL2 visualization draws the computation locally. If the accelerator capture is pending, label the view **Simulated hardware** and keep that production item open. Exact transistor placement inside a proprietary unit is schematic.

## Build and review order

1. **Review the text first.** Require a separate text-only clarity check before implementation. Keep the existing overview, wafer study and 72-layer stress test as historical comparisons. The earlier Safari p95 and long-frame misses remain in [the log](PROGRESS.md).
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
