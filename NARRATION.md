# Scratch narration · 140 words per minute

**Archived script** · The new [18-section storyboard](DESIGN.md) carries its own timed scratch narration.

[Earlier storyboard](https://github.com/adityapandey1221/sand-to-silicon/blob/82328a68045cd99b003e5bd55323fbd6e603e6b7/DESIGN.md) · Read the last column aloud. Counts expand initials such as GPU, decimal numbers, carry names and hyphenated words. Read NAND and XOR as single words. Voice time equals words × 60 / 140. Action time covers silent demonstrations between phrases. Leave the final settle uninterrupted. Times are estimates in seconds, rounded independently.

**Fit check.** The original slots with less than one second left after speech were 10.02, 10.05. The revised cut gives the carry its own visual steps, simplifies the device and bandwidth explanations and leaves room for the wheel pause. All revised beats fit with at least one second to settle.

## 01 Quartz to a mirror

| Beat | Start | Words | Voice | Action | Settle | Slot | Scratch read |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| 01.01 | 00:00 | 21 | 9.00 | 0.00 | 2.00 | 11 | This grain of quartz contains silicon. The trouble is, every silicon atom is bonded to oxygen. How do we free it? |
| 01.02 | 00:11 | 17 | 7.29 | 0.00 | 2.71 | 10 | In an electric furnace, carbon takes oxygen away from silica. Molten silicon collects below, still carrying impurities. |
| 01.03 | 00:21 | 23 | 9.86 | 0.00 | 2.14 | 12 | We turn the silicon into a compound called trichlorosilane, which we can distill. That lets us separate out much smaller traces of contamination. |
| 01.04 | 00:33 | 24 | 10.29 | 0.00 | 2.71 | 13 | Inside the reactor, silicon builds up on hot rods. Count the nines in this example. Even this clean, the rod still contains many crystals. |
| 01.05 | 00:46 | 23 | 9.86 | 0.00 | 2.14 | 12 | Melt the pieces again and touch the surface with a single crystal. As the seed rises, fresh silicon freezes in the same orientation. |
| 01.06 | 00:58 | 21 | 9.00 | 1.00 | 3.00 | 13 | The neck widens into a long cylinder called an ingot. After shaping, a web of fine wires cuts it into discs. |
| 01.07 | 01:11 | 23 | 9.86 | 0.00 | 2.14 | 12 | Sawing leaves damage. Lapping evens the faces, etching removes damaged material, and polishing leaves a mirror. This wafer measures three hundred millimeters across. |

## 02 One switch

| Beat | Start | Words | Voice | Action | Settle | Slot | Scratch read |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| 02.01 | 01:23 | 23 | 9.86 | 0.00 | 2.14 | 12 | Each silicon atom shares electrons with four neighbors. The repeating arrangement we saw growing from the seed reaches all the way down here. |
| 02.02 | 01:35 | 23 | 9.86 | 0.00 | 2.14 | 12 | Phosphorus can supply an extra electron. Boron can leave an empty state we call a hole. Neighboring electrons can move that hole along. |
| 02.03 | 01:47 | 21 | 9.00 | 0.00 | 2.00 | 11 | At the junction, electrons and holes spread across the boundary. They leave charged dopants behind. The resulting field opposes more diffusion. |
| 02.04 | 01:58 | 21 | 9.00 | 0.00 | 2.00 | 11 | A thin insulator separates the gate from silicon. With enough positive gate voltage, electrons collect underneath and form a conducting channel. |
| 02.05 | 02:09 | 20 | 8.57 | 0.00 | 2.43 | 11 | Give the drain a higher voltage and electrons drift toward it. Lower the gate voltage and the channel thins away. |
| 02.06 | 02:20 | 22 | 9.43 | 0.00 | 2.57 | 12 | A flat gate controls the channel from above. Raise the silicon into a fin and the gate can reach around three sides. |
| 02.07 | 02:32 | 20 | 8.57 | 2.43 | 3.00 | 14 | The gate surrounds each sheet. In IBM’s two nanometer research device, the gate itself was twelve nanometers long. |
| 02.08 | 02:46 | 23 | 9.86 | 0.00 | 2.14 | 12 | Even a speck of dust can dwarf the features on a chip. How do engineers choose the positions of so many tiny switches? |

## 03 Drawing a chip

| Beat | Start | Words | Voice | Action | Settle | Slot | Scratch read |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| 03.01 | 02:58 | 25 | 10.71 | 0.00 | 2.29 | 13 | Our small arithmetic unit has four choices. It can add, AND, OR or XOR two four-bit inputs. We keep four bits of the answer. |
| 03.02 | 03:11 | 25 | 10.71 | 0.00 | 2.29 | 13 | Verilog describes a circuit. Here the selector determines which result reaches the output. Changing an input can change that result without waiting for a clock. |
| 03.03 | 03:24 | 20 | 8.57 | 0.00 | 2.43 | 11 | Five plus three gives eight. With the same inputs, AND gives one. A testbench checks every combination against the specification. |
| 03.04 | 03:35 | 15 | 6.43 | 0.57 | 3.00 | 10 | Synthesis turns behavior into connected logic cells. A netlist records which pins share a connection. |
| 03.05 | 03:45 | 23 | 9.86 | 0.00 | 2.14 | 12 | First we reserve room for large blocks and power. Placement packs the smaller cells into rows while trying to keep related gates close. |
| 03.06 | 03:57 | 21 | 9.00 | 0.00 | 2.00 | 11 | A wire takes time to charge. A result must arrive before the receiving register samples it and remain stable briefly afterward. |
| 03.07 | 04:08 | 21 | 9.00 | 0.00 | 2.00 | 11 | A spacing check asks whether these lines can be made. A separate comparison asks whether the layout connects the intended devices. |
| 03.08 | 04:19 | 25 | 10.71 | 0.00 | 2.29 | 13 | The finished layout goes to the mask shop. A writer turns corrected shapes into patterns on a physical mask. Follow this corner into the scanner. |

## 04 Inside the fab

| Beat | Start | Words | Voice | Action | Settle | Slot | Scratch read |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| 04.01 | 04:32 | 23 | 9.86 | 0.00 | 2.14 | 12 | The mask waits in the scanner. Our wafer has work to do first. A sealed carrier moves it between tools in the cleanroom. |
| 04.02 | 04:44 | 21 | 9.00 | 0.00 | 2.00 | 11 | Heating silicon in oxygen can grow a layer of silicon dioxide. Some of the original silicon becomes part of that layer. |
| 04.03 | 04:55 | 18 | 7.71 | 0.00 | 2.29 | 10 | Liquid photoresist spreads over the spinning surface. A bake drives off solvent and leaves a light-sensitive film. |
| 04.04 | 05:05 | 26 | 11.14 | 0.00 | 2.86 | 14 | A laser hits a tiny drop of tin twice. The hot plasma emits extreme ultraviolet light. The scanner collects light at thirteen and a half nanometers. |
| 04.05 | 05:19 | 28 | 12.00 | 0.00 | 2.00 | 14 | Air absorbs this light, so the beam travels in a vacuum. Mirrors carry the pattern from the reflective mask to the wafer at a quarter of its width. |
| 04.06 | 05:33 | 20 | 8.57 | 0.00 | 2.43 | 11 | Exposure changes the resist chemistry. After baking, developer washes away the exposed parts of this positive resist. Open windows remain. |
| 04.07 | 05:44 | 22 | 9.43 | 0.00 | 2.57 | 12 | A plasma removes the uncovered material. The remaining resist protects other regions. Once the pattern is transferred we can strip it away. |
| 04.08 | 05:56 | 21 | 9.00 | 0.00 | 2.00 | 11 | Another mask selects where ions enter silicon. A later heat treatment repairs much of the damage and makes dopants electrically active. |
| 04.09 | 06:07 | 26 | 11.14 | 0.00 | 2.86 | 14 | Several patterns cooperate to make one switch. In this example a temporary gate marks the channel while neighboring regions take shape. A final gate replaces it. |
| 04.10 | 06:21 | 24 | 10.29 | 0.00 | 2.71 | 13 | A transistor needs connections above it. The trench sets the path across this layer. A via carries the connection down to the one below. |
| 04.11 | 06:34 | 27 | 11.57 | 0.00 | 2.43 | 14 | A thin barrier helps keep copper out of the surrounding material. A conductive seed gives electroplating a place to start. Copper grows until it covers the surface. |
| 04.12 | 06:48 | 20 | 8.57 | 0.00 | 2.43 | 11 | A polishing pad and slurry remove the excess copper. Separate wires remain in the trenches, level with the surrounding surface. |
| 04.13 | 06:59 | 19 | 8.14 | 0.00 | 2.86 | 11 | The next pattern has to land in the right place. Measurements on the wafer guide corrections for later exposures. |
| 04.14 | 07:10 | 25 | 10.71 | 10.29 | 3.00 | 24 | Now repeat, with a different pattern each time. A complex chip can have scores of patterned layers. The finest wiring sits closest to the switches. |

## 05 From die to motherboard

| Beat | Start | Words | Voice | Action | Settle | Slot | Scratch read |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| 05.01 | 07:34 | 18 | 7.71 | 0.00 | 2.29 | 10 | Tiny probes put electrical test patterns into each die. The wafer map records which dies passed the checks. |
| 05.02 | 07:44 | 16 | 6.86 | 0.14 | 3.00 | 10 | The saw follows empty lanes between dies. A pickup tool lifts a passing die for assembly. |
| 05.03 | 07:54 | 19 | 8.14 | 0.00 | 2.86 | 11 | The die turns face down. Tiny bumps join its pads to a substrate that spreads the connections farther apart. |
| 05.04 | 08:05 | 27 | 11.57 | 0.00 | 2.43 | 14 | A metal lid helps heat spread away from the die. Final tests check which operating conditions this package can meet. Those results help sort parts into bins. |
| 05.05 | 08:19 | 20 | 8.57 | 0.00 | 2.43 | 11 | A schematic tells us what connects. The board layout gives each package a position and each connection a physical route. |
| 05.06 | 08:30 | 24 | 10.29 | 0.00 | 2.71 | 13 | A plated hole can join copper layers. A clearance keeps it away from planes it must avoid. Nearby capacitors supply quick bursts of current. |
| 05.07 | 08:43 | 24 | 10.29 | 0.00 | 2.71 | 13 | The memory controller sends signals across the board. Trace geometry and the return path affect whether the receiver sees a clean signal on time. |
| 05.08 | 08:56 | 24 | 10.29 | 0.00 | 2.71 | 13 | Machines place components on solder paste. Heat melts the solder, and cooling fixes the joints. Now we can follow power into a working circuit. |

## 06 Logic and memory

| Beat | Start | Words | Voice | Action | Settle | Slot | Scratch read |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| 06.01 | 09:09 | 24 | 10.29 | 0.00 | 2.71 | 13 | When the input rises, the lower switch conducts and pulls the output low. Lower the input and the upper switch pulls the output high. |
| 06.02 | 09:22 | 24 | 10.29 | 0.00 | 2.71 | 13 | In a NAND gate, both lower switches must conduct to pull the output down. In a NOR gate, either lower switch can do it. |
| 06.03 | 09:35 | 24 | 10.29 | 0.00 | 2.71 | 13 | Tie a NAND gate’s inputs together and it becomes an inverter. With copies of that trick we can build every Boolean function we need. |
| 06.04 | 09:48 | 22 | 9.43 | 0.00 | 2.57 | 12 | One plus one in binary writes a zero here and carries a one. XOR supplies the sum bit. AND supplies the carry. |
| 06.05 | 10:00 | 23 | 9.86 | 0.00 | 2.14 | 12 | The next column has three inputs because it can receive a carry. Two half adders and an OR gate handle that extra bit. |
| 06.06 | 10:12 | 24 | 10.29 | 0.00 | 2.71 | 13 | Four plus three gives seven. Change four to five, and the carry travels all the way to the eights column. Every result bit flips. |
| 06.07 | 10:25 | 21 | 9.00 | 0.00 | 2.00 | 11 | Feedback can keep a value after the input pulse ends. This latch has separate inputs to set it and clear it. |
| 06.08 | 10:36 | 25 | 10.71 | 0.00 | 2.29 | 13 | A flip-flop captures a bit at a clock edge. A register collects several bits on the same edge and holds the word between updates. |
| 06.09 | 10:49 | 23 | 9.86 | 0.00 | 2.14 | 12 | Two inverters hold opposite values by feeding each other. Two more switches connect them to the bit lines when the row is selected. |
| 06.10 | 11:01 | 24 | 10.29 | 0.00 | 1.71 | 12 | A DRAM cell keeps charge on a capacitor behind one switch. Charge leaks away. Refresh reads and restores the stored value in time. |

## 07 A working core

| Beat | Start | Words | Voice | Action | Settle | Slot | Scratch read |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| 07.01 | 11:13 | 23 | 9.86 | 0.00 | 2.14 | 12 | The program counter holds an instruction address. The control unit directs traffic between registers and the arithmetic unit. A clock coordinates their updates. |
| 07.02 | 11:25 | 26 | 11.14 | 0.00 | 2.86 | 14 | A small nearby cache can answer quickly. On a miss, a request can travel through larger caches and out to memory. A whole line comes back. |
| 07.03 | 11:39 | 20 | 8.57 | 0.00 | 2.43 | 11 | The cache recognizes this address. Four bytes hold our instruction, and the next sequential address is four bytes farther along. |
| 07.04 | 11:50 | 20 | 8.57 | 0.00 | 2.43 | 11 | Six fields share this instruction. Three specify addition. Two select the registers to read, and one selects where to write. |
| 07.05 | 12:01 | 22 | 9.43 | 0.57 | 3.00 | 13 | Here are the four lowest bits of the adder. Read from the right. Each column can pass a carry to its neighbor. |
| 07.06 | 12:14 | 25 | 10.71 | 0.00 | 2.29 | 13 | Different instructions can occupy different stages at once. A consumer may have to wait for an earlier result. Some paths can forward that result sooner. |

## 08 Software takes the controls

| Beat | Start | Words | Voice | Action | Settle | Slot | Scratch read |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| 08.01 | 12:27 | 22 | 9.43 | 0.00 | 2.57 | 12 | The fields select registers eleven and ten. Register ten will also receive the answer. The four columns below show the low bits. |
| 08.02 | 12:39 | 19 | 8.14 | 0.00 | 2.86 | 11 | The preprocessor handles directives and macros. The parser then recognizes an assignment whose right side adds two unsigned numbers. |
| 08.03 | 12:50 | 21 | 9.00 | 0.00 | 2.00 | 11 | The compiler translates the expression into a simpler internal language. After optimization the sum can go straight to the return value. |
| 08.04 | 13:01 | 24 | 10.29 | 0.00 | 1.71 | 12 | The assembler packs the instruction into four bytes. In our adder, the first three carries are called C1, C2 and C3. |
| 08.05 | 13:13 | 22 | 9.43 | 0.00 | 2.57 | 12 | The linker resolves the caller’s reference to our function. A loader maps the program into a process so its instructions can run. |
| 08.06 | 13:25 | 25 | 10.71 | 0.00 | 2.29 | 13 | A process uses virtual addresses. A page table tells the hardware where a page lives and what access is allowed. Recent translations can be cached. |
| 08.07 | 13:38 | 22 | 9.43 | 0.00 | 2.57 | 12 | A program can ask the kernel to perform a service. A system call transfers control to a handler, which checks the request. |
| 08.08 | 13:50 | 23 | 9.86 | 0.00 | 2.14 | 12 | A timer can interrupt a running task. The scheduler may choose another. Saved state lets the first task resume where it left off. |

## 09 The full trace

| Beat | Start | Words | Voice | Action | Settle | Slot | Scratch read |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| 09.01 | 14:02 | 24 | 10.29 | 1.71 | 3.00 | 15 | What physically changes when this line runs? Let a be five and b be three. Keep your eye on the last bit of five. |
| 09.02 | 14:17 | 24 | 10.29 | 1.71 | 3.00 | 15 | The compiler put the result in the same register that held five. Before that can happen, the machine has to fetch these four bytes. |
| 09.03 | 14:32 | 19 | 8.14 | 1.86 | 3.00 | 13 | The address picks out a cache set. A matching tag identifies the line. The selected instruction enters the pipeline. |
| 09.04 | 14:45 | 20 | 8.57 | 9.43 | 3.00 | 21 | Three is already at the adder. The second input is about to change. Watch the square at the far right. |
| 09.05 | 15:06 | 14 | 6.00 | 12.00 | 3.00 | 21 | Five arrives in place of four. Only one wire has changed. Its voltage rises. |
| 09.06 | 15:27 | 17 | 7.29 | 10.71 | 3.00 | 21 | Both inputs are high. To start the carry, this first gate has to pull its output low. |
| 09.07 | 15:48 | 20 | 8.57 | 9.43 | 3.00 | 21 | The rising voltage turns off the path to the supply. It also opens a path to ground through two switches. |
| 09.08 | 16:09 | 15 | 6.43 | 11.57 | 3.00 | 21 | Electrons gather under the gate. They drift toward the charged output, bringing its voltage down. |
| 09.09 | 16:30 | 24 | 10.29 | 9.71 | 3.00 | 23 | The inverter starts the carry. C1 sets, then C2, then C3, then the top sum bit settles. That gives us eight. |
| 09.10 | 16:53 | 17 | 7.29 | 10.71 | 3.00 | 21 | The clock edge arrives. Register ten stores eight. Now the result is available to the next instruction. |

## 10 Parallel arithmetic

| Beat | Start | Words | Voice | Action | Settle | Slot | Scratch read |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| 10.01 | 17:14 | 31 | 13.29 | 0.00 | 1.71 | 15 | One calculation may need the answer to the previous one. Many other calculations can start together. A GPU devotes much of its silicon to that second kind of work. |
| 10.02 | 17:29 | 17 | 7.29 | 1.71 | 3.00 | 12 | The H100 has eighty billion transistors. Its arithmetic lanes work in groups called streaming multiprocessors. |
| 10.03 | 17:41 | 23 | 9.86 | 0.00 | 2.14 | 12 | A vector instruction works on several values. NVIDIA groups individual threads into warps of thirty-two. Different paths can leave some lanes waiting. |
| 10.04 | 17:53 | 29 | 12.43 | 0.00 | 2.57 | 15 | A tensor core accelerates a multiply and accumulate on matrices. Each answer here starts with a row meeting a column. Add the old value and the tile is updated. |
| 10.05 | 18:08 | 24 | 10.29 | 0.71 | 3.00 | 14 | Stacked memory sits beside the processor. This version of the H100 can move up to 3.35 terabytes per second. |
| 10.06 | 18:22 | 25 | 10.71 | 0.00 | 2.29 | 13 | Arithmetic units can run out of work while they wait for bytes. Reusing a tile on chip gives each transfer more useful work to do. |

## 11 The next token

| Beat | Start | Words | Voice | Action | Settle | Slot | Scratch read |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| 11.01 | 18:35 | 21 | 9.00 | 0.00 | 2.00 | 11 | A tokenizer breaks text into pieces and gives each piece a number. A space can be part of the next piece. |
| 11.02 | 18:46 | 22 | 9.43 | 0.00 | 2.57 | 12 | Each number selects a learned list of values called an embedding. The model also needs information about the order of the pieces. |
| 11.03 | 18:58 | 31 | 13.29 | 0.00 | 2.71 | 16 | From each row the model computes a query, a key and a value. The last query compares with the available keys to decide how much information to draw from each position. |
| 11.04 | 19:14 | 22 | 9.43 | 0.00 | 2.57 | 12 | Softmax turns the scores into weights that sum to one. Those weights control how much of each value goes into the mixture. |
| 11.05 | 19:26 | 24 | 10.29 | 0.00 | 1.71 | 12 | Attention moves information between positions. A feed-forward network then transforms each position separately. A shortcut adds the update back to the running representation. |
| 11.06 | 19:38 | 22 | 9.43 | 0.00 | 2.57 | 12 | During training we know which token came next. A loss measures how surprising it was. Gradients guide small changes to the weights. |
| 11.07 | 19:50 | 24 | 10.29 | 0.00 | 2.71 | 13 | During generation the learned weights stay fixed. Matrix operations turn the prompt into new hidden states. The final state helps predict what comes next. |
| 11.08 | 20:03 | 23 | 9.86 | 0.00 | 2.14 | 12 | For each layer we can keep earlier keys and values. When another token enters, its query can use those rows without rebuilding them. |
| 11.09 | 20:15 | 22 | 9.43 | 0.00 | 2.57 | 12 | The model gives each possible next token a score. A second use of softmax turns those scores into probabilities over the vocabulary. |
| 11.10 | 20:27 | 20 | 8.57 | 1.43 | 3.00 | 13 | This distribution is illustrative, not a real model’s prediction. Our draw selects sand. The phrase reads “A grain of sand.” |
| 11.11 | 20:40 | 24 | 10.29 | 7.71 | 3.00 | 21 | The last word names the material where we started. Under that word are numbers, switching voltages and a crystal we learned how to shape. |
