import { diagram, ink } from './diagram.js'
import { add, level, beat, bit, bits, card, carryStep, clamp, control, dark, edge, foot, group, instruction, instructionFor, listeners, locator, panel, path, slider, smoothPath, title, toggleText, wordHex, addressAt, byteAt } from './circuit-study.js'

const names = ['add', 'a0', 'a1', 'a0']
const meanings = ['operation · ADD', 'rd · write x10', 'rs1 · read x11', 'rs2 · read x10']
const patterns = ['0000000 · 000 · 0110011', '01010', '01011', '01010']
const appNames = ['Chat', 'Music', 'Maps']
const appColors = [ink.blue, ink.pink, ink.green]
const cpuSlices = [0, 1, 0, 2, 1, 0]
const question = 'What is the capital of France?'
const addWord = 0x00A58533
const retWord = 0x00008067
const compileSteps = ['Preprocess', 'Parse', 'Optimize', 'Generate']
const lowWire = '#6e90b5'

export const captions = {
  '12.06': 'Here is our 5 + 3 again. The instruction reads 3 and 5 from registers, then sends their bits into the 4-bit carry adder.',
  '12.07': 'Inside the ones-column adder, the ones wire from 5 drives this transistor gate, pulling Y low so NOT turns carry C1 high.',
}

function bigCard(d, x, y, w, h, label, value, color = ink.one, valSize = 44) {
  d.box(x, y, w, h, panel, color, 16, 3)
  d.text(label, x + w / 2, y + 34, 28, '#dce7f5', 'center', 600)
  d.text(value, x + w / 2, y + h * .69, valSize, color, 'center', 700)
}

function bigByteStrip(d, x, y, n, index = 0, gap = 192, selected = true) {
  for (let i = 0; i < 4; i++) {
    bigCard(d, x + i * gap, y, gap - 14, 114, addressAt(index, i), byteAt(n, i), selected ? ink.blue : lowWire, 46)
  }
}

function brightRipple(d, a, b, step, highlightOnes = false) {
  const { carry, sum } = add(a, b)
  const origin = 248
  const gap = 148
  const top = 234
  const middle = top + 186
  d.text(`a = ${a}`, 92, top, 30, ink.light, 'center', 700)
  d.text(`b = ${b}`, 92, top + 68, 30, ink.light, 'center', 700)
  d.text('sum', 92, middle + 108, 32, ink.light, 'center', 700)
  for (let i = 3; i >= 0; i--) {
    const x = origin + (3 - i) * gap
    const aBit = a >> i & 1
    const bBit = b >> i & 1
    d.text(8 >> (3 - i), x, top - 50, 36, ink.accent, 'center', 700)
    bit(d, x, top, aBit, 52)
    bit(d, x, top + 68, bBit, 52)
    d.wire(
      [x - 16, top + 28, x - 48, top + 30, x - 48, middle - 56, x - 20, middle - 56, x - 20, middle - 37],
      aBit ? ink.one : lowWire,
      aBit ? 6 : 4.5
    )
    d.line(x + 16, top + 95, x + 16, middle - 37, bBit ? ink.one : lowWire, bBit ? 6 : 4.5)
    d.box(x - 50, middle - 37, 100, 74, panel, step >= i + 1 ? ink.one : lowWire, 13, 3.5)
    d.text('ADD', x, middle, 31, ink.light, 'center', 700)
    d.line(x, middle + 37, x, middle + 80, step >= i + 1 ? (sum[i] ? ink.one : lowWire) : lowWire, step >= i + 1 && sum[i] ? 6.5 : 4.5)
    bit(d, x, middle + 108, step >= i + 1 ? sum[i] : null, 54)
    const next = i === 3 ? 108 : x - gap + 50
    const cActive = carry[i + 1] && step >= i + 1
    smoothPath(d, x - 50, middle, next, middle, cActive ? ink.one : lowWire, step - i - 1, cActive ? 8 : 5)
    const midX = (x - 50 + next) / 2
    d.text(`C${i + 1}`, midX, middle - 46, 33, cActive ? ink.one : '#d4e2f2', 'center', 700)
  }
  d.line(108, middle, 108, middle - 26, step >= 4 && carry[4] ? ink.one : lowWire, 5)
  bit(d, 108, middle - 52, step >= 4 ? carry[4] : null, 48)
  d.text('overflow', 108, middle + 46, 26, '#cbdbed', 'center', 600)
  d.line(origin + 3 * gap + 50, middle, 838, middle, lowWire, 5)
  d.text('C0 = 0', 804, middle + 46, 28, '#cbdbed', 'center', 600)
  if (highlightOnes) {
    const ox = origin + 3 * gap
    d.glow(ox, top + 68, 68, ink.accent)
    d.box(ox - 42, top + 30, 84, 76, null, ink.accent, 14, 4.5)
    d.box(522, 146, 330, 38, '#1b1a18ee', ink.accent, 12, 2)
    d.text('Ones bit: 1 + 1 → Carry C1', 687, 165, 24, ink.accent, 'center', 700)
  }
}

function rawInstruction(d, f, s) {
  const dest = s.dest ?? (f.p > .28 && f.p < .59 ? 11 : 10)
  const mask = bits(dest, 5)
  title(d, 'One bit, a different destination', 'Change the five destination bits and watch the write port.')
  bigByteStrip(d, 69, 174, instructionFor(dest), 0, 192)
  d.box(274, 306, 352, 56, '#0d1927', lowWire, 14, 2)
  d.text(wordHex(instructionFor(dest)), 450, 334, 42, ink.light, 'center', 700)
  bigCard(d, 96, 390, 256, 134, 'rd field (5 bits)', mask, ink.pink, 44)
  bigCard(d, 548, 390, 256, 134, 'Write port', `x${dest}`, ink.pink, 46)
  path(d, [354, 457, 544, 457], ink.pink, beat(f, .2, .75), 8)
  d.arrow(512, 457, 544, 457, ink.pink, 6)
  foot(d, dest === 10 ? 'The checked ADD writes register x10' : `Edited ADD sends the answer to register x${dest}`, ink.accent)
}

function assembly(d, f, s) {
  const focus = s.name ?? Math.min(3, Math.floor(f.p * 4))
  title(d, 'Give the fields names', 'Assembly uses a short name for each operation and register.')
  for (let i = 0; i < 4; i++) {
    const color = i === 0 ? ink.clock : i === 1 ? ink.pink : ink.electron
    const x = 62 + i * 198
    const active = focus === i
    d.box(x, 196, 182, 126, active ? '#223348' : panel, active ? color : lowWire, 16, active ? 4 : 2.5)
    d.text(names[i], x + 91, 259, 52, active ? color : ink.light, 'center', 700)
    if (active) {
      d.line(x + 91, 322, x + 91, 368, color, 6)
      d.line(Math.min(x + 91, 450), 368, Math.max(x + 91, 450), 368, color, 6)
      d.line(450, 368, 450, 394, color, 6)
    }
  }
  const activeColor = focus === 0 ? ink.clock : focus === 1 ? ink.pink : ink.electron
  d.box(106, 394, 688, 138, '#0e1b2b', activeColor, 16, 2.5)
  d.text(meanings[focus], 450, 438, 38, ink.light, 'center', 700)
  d.text(patterns[focus], 450, 494, 38, activeColor, 'center', 700)
  foot(d, `RV32I assembly · ${instruction.assembly}`, ink.accent)
}

function plus(d, f, s) {
  title(d, 'Read the same plus sign', 'Python and unsigned C are two separate source examples.')
  const trace = s.trace ?? f.p > .45
  bigCard(d, 46, 174, 384, 124, 'Python example', 'x = a + b', ink.green, 42)
  bigCard(d, 470, 174, 384, 124, 'C · unsigned integers', 'x = a + b;', ink.blue, 42)
  path(d, [662, 298, 662, 326, 574, 326, 574, 354], trace ? ink.blue : lowWire, trace ? beat(f, .28, .88) : null, 6.5)
  path(d, [574, 446, 574, 476], trace ? ink.blue : lowWire, trace ? beat(f, .45, .9) : null, 6.5)
  d.box(314, 354, 520, 92, panel, trace ? ink.blue : lowWire, 16, 3)
  d.text('add a0, a1, a0', 574, 400, 42, trace ? ink.light : '#b8cbe0', 'center', 700)
  d.box(314, 476, 520, 92, panel, trace ? ink.blue : lowWire, 16, 3)
  d.text(instruction.word, 574, 522, 40, trace ? ink.blue : '#b8cbe0', 'center', 700)
  d.box(46, 354, 240, 108, '#0c1724', edge, 14, 2)
  d.text('Separate integer', 166, 392, 25, '#c4d5e8', 'center', 600)
  d.text('rules · not translated', 166, 426, 23, ink.muted, 'center', 600)
  foot(d, 'The blue path follows unsigned C into RV32I', ink.blue)
}

function compile(d, f, s) {
  const step = s.compile ?? Math.min(3, Math.floor(f.p * 4.15))
  title(d, 'Compile one unsigned sum', 'The compiler turns the C function into a target instruction.')
  for (let i = 0; i < 4; i++) {
    const x = 46 + i * 204
    const active = i === step
    d.box(x, 162, 192, 62, active ? '#1e3247' : panel, active ? ink.one : lowWire, 13, active ? 3.5 : 2)
    d.text(compileSteps[i], x + 96, 193, 27, active ? ink.accent : '#c3d5e8', 'center', active ? 700 : 600)
  }
  if (step === 0) {
    d.box(64, 250, 772, 294, '#0c1826', lowWire, 18, 2.5)
    d.box(88, 384, 724, 54, '#24354788', ink.accent, 10, 2)
    d.text('unsigned sum(unsigned a, unsigned b) {', 106, 298, 33, ink.light, 'left', 600)
    d.text('unsigned x;', 146, 352, 34, '#b8cbe0', 'left', 600)
    d.text('x = a + b;', 146, 411, 38, ink.accent, 'left', 700)
    d.text('return x;  }', 146, 480, 34, ink.light, 'left', 600)
  } else if (step === 1) {
    bigCard(d, 355, 250, 190, 102, 'Operator', '+', ink.accent, 50)
    d.wire([450, 352, 450, 392, 252, 392, 252, 420], ink.blue, 6)
    d.wire([450, 392, 648, 392, 648, 420], ink.blue, 6)
    bigCard(d, 120, 420, 264, 118, 'Unsigned input', 'a', ink.blue, 48)
    bigCard(d, 516, 420, 264, 118, 'Unsigned input', 'b', ink.blue, 48)
  } else if (step === 2) {
    bigCard(d, 86, 258, 728, 118, 'Typed operation · 32 bits', 'sum = unsigned add(a, b)', ink.blue, 40)
    d.arrow(450, 376, 450, 416, ink.accent, 5)
    bigCard(d, 190, 420, 520, 118, 'Return the sum directly', 'return sum', ink.accent, 42)
  } else {
    bigCard(d, 86, 258, 728, 118, 'RV32I instruction', instruction.assembly, ink.blue, 44)
    d.arrow(450, 376, 450, 416, ink.accent, 5)
    bigCard(d, 190, 420, 520, 118, 'Separate return', 'ret', ink.accent, 44)
  }
  foot(d, step === 3 ? 'The result can stay in register a0' : step === 2 ? 'The compiler removes the separate local temporary' : step === 1 ? 'The tree gives plus its two operands' : 'Prepare the source before parsing', ink.accent)
}

function link(d, f, s) {
  const step = s.link ?? Math.min(2, Math.floor(f.p * 3.12))
  title(d, 'Make the program runnable', 'Assembly becomes bytes that a loader maps into memory.')
  bigCard(d, 74, 162, 248, 108, 'Caller', 'call sum', step >= 1 ? ink.one : lowWire, 38)
  bigCard(d, 578, 162, 248, 108, 'Function', 'sum', ink.blue, 40)
  path(d, [322, 216, 574, 216], step >= 1 ? ink.one : lowWire, beat(f, .13, .68), 7)
  d.arrow(542, 216, 574, 216, step >= 1 ? ink.one : lowWire, 5)
  d.text(step === 0 ? 'Object bytes' : step === 1 ? 'Linked call target' : 'Mapped example · first instruction', 450, 312, 30, ink.light, 'center', 700)
  bigByteStrip(d, 69, 344, addWord, 0, 192, step >= 2)
  d.box(88, 492, 724, 68, panel, lowWire, 13, 2.5)
  d.text(`RET · 67  80  00  00 · ${wordHex(retWord)}`, 450, 526, 33, '#cadbed', 'center', 600)
  foot(d, step === 2 ? 'The caller can enter at byte address 0x1000' : 'Link and load shown as teaching steps', ink.accent)
}

function exactReplay(d, f, s) {
  const mode = s.replayView ?? (f.p < .24 ? 0 : f.p < .49 ? 1 : 2)
  const a = s.flip ?? f.p > .71 ? 5 : 4
  if (mode === 0) {
    title(d, 'Return to the exact instruction', 'The cached bytes at 0x1000 encode 5 + 3.')
    bigByteStrip(d, 69, 216, addWord, 0, 192)
    d.arrow(450, 334, 450, 376, ink.blue, 5)
    bigCard(d, 214, 382, 472, 132, 'Instruction register', instruction.word, ink.blue, 46)
    foot(d, `${instruction.assembly}  ·  adds a0 (5) + a1 (3) → a0 (8)`, ink.accent)
  } else if (mode === 1) {
    title(d, 'Read the two registers', 'The operand slots receive 3 and 5 for 5 + 3.')
    bigCard(d, 86, 206, 304, 136, 'rs1 · register x11', '3', ink.electron, 56)
    bigCard(d, 510, 206, 304, 136, 'rs2 · register x10', '5', ink.electron, 56)
    d.arrow(238, 342, 238, 444, ink.electron, 6.5)
    d.arrow(662, 342, 662, 444, ink.electron, 6.5)
    d.text('Operand A = 3 (0011)', 238, 492, 33, ink.light, 'center', 700)
    d.text('Operand B = 5 (0101)', 662, 492, 33, ink.light, 'center', 700)
    foot(d, 'Register x10 holds 5 · register x11 holds 3', ink.accent)
  } else {
    title(d, 'Change the wire worth one', 'Staged bus flips 4 (0100) → 5 (0101) to start 3 + 5.')
    brightRipple(d, 3, a, a === 5 ? 0 : 4, a === 5)
    foot(d, `3 + ${a}: bus = ${bits(a)} · ${a === 5 ? 'ones wire high → enters C1 gate' : 'ones wire low'}`, ink.accent)
  }
}

function mos(d, x, y, on, kind, label, labelSide = 'right') {
  const color = kind === 'N' ? ink.electron : ink.pink
  const offCol = '#7292b5'
  d.dot(x, y - 28, 7, on ? color : offCol)
  d.dot(x, y + 28, 7, on ? color : offCol)
  d.line(x, y + 28, x - (on ? 0 : 20), y - (on ? 28 : 15), on ? color : offCol, 7)
  // Gate lead + bar
  d.line(x - 26, y - 15, x - 26, y + 15, color, 4.5)
  d.line(x - 26, y, x - 50, y, color, 5.5)
  if (kind === 'P') d.dot(x - 34, y, 5.5, dark, color, 2.5)
  if (labelSide === 'left') {
    d.text(label, x - 58, y, 27, color, 'right', 700)
  } else {
    d.text(label, x + 22, y, 27, color, 'left', 700)
  }
}

function transistor(d, f, s) {
  const gate = s.gate ?? beat(f, .19, .73)
  const on = gate > .48
  const charged = on ? 1 - clamp((gate - .48) * 2.8) : 1
  const y = charged > .42 ? 1 : 0
  const c1 = 1 - y
  const zoom = s.zoom ?? beat(f, .24, .47) * (1 - beat(f, .6, .84))
  title(d, 'Enter the first carry gate', 'AND for Carry C1 is built from a NAND plus an inverter.')
  // Explicit 5 + 3 carry-path connection banner
  d.box(46, 138, 808, 42, '#0d1a29', on ? ink.electron : lowWire, 12, 2)
  d.text(
    `5 + 3 (ones column):  A = 1 (from 3)  ·  B = ${on ? '1 (from 5)' : '0 (from 4)'}  →  Carry C1 = ${c1}`,
    450, 159, 23, on ? ink.light : '#c5d7ea', 'center', 700
  )

  // Subtle NAND group outline so the 4 transistors clearly read as one NAND gate
  d.save()
  d.setLineDash([8, 6])
  d.box(68, 194, 344, 348, '#0c182644', '#4e6f94', 16, 2)
  d.restore()
  d.text('NAND', 106, 214, 21, '#9db9d6', 'center', 700)

  // High rail
  d.text('High rail (1)', 260, 212, 24, ink.accent, 'center', 700)
  d.line(124, 232, 392, 232, ink.one, 6.5)
  d.wire([178, 232, 178, 250], ink.one, 5.5)
  d.wire([336, 232, 336, 250], ink.one, 5.5)
  mos(d, 178, 278, false, 'P', 'A=1', 'left')
  mos(d, 336, 278, !on, 'P', on ? 'B=1' : 'B=0', 'right')

  const midCol = y ? ink.one : lowWire
  d.wire([178, 306, 178, 336, 336, 336, 336, 306], midCol, 6.5)
  const nx = 258
  d.line(nx, 336, nx, 358, midCol, 6.5)
  mos(d, nx, 386, on, 'N', on ? 'B=1' : 'B=0', 'right')
  // Explicit callout connecting the 5's ones wire to Gate B
  if (on) d.glow(nx - 50, 386, 30, ink.electron)
  d.text('Ones', 112, 372, 22, on ? ink.electron : '#a9c2dc', 'center', 700)
  d.text('wire B', 112, 398, 22, on ? ink.electron : '#a9c2dc', 'center', 700)
  d.arrow(150, 386, nx - 52, 386, on ? ink.electron : lowWire, 4)

  d.line(nx, 414, nx, 444, on ? ink.electron : lowWire, 6.5)
  mos(d, nx, 472, true, 'N', 'A=1', 'right')
  d.line(nx, 500, nx, 526, ink.electron, 6.5)
  d.line(124, 526, 392, 526, lowWire, 6.5)
  d.text('Low rail (0)', 258, 560, 25, '#bfd1e6', 'center', 700)

  if (on) {
    const progress = beat(f, .31, .79)
    for (let i = 0; i < 4; i++) d.dot(nx, 524 - 186 * ((i * .19 + progress) % 1), 6, '#f1ffff')
  }
  d.dot(nx, 336, 9, midCol)
  path(d, [336, 336, 526, 336], midCol, beat(f, .36, .83), 7.5)
  bit(d, 466, 282, y, 54)
  d.text('Y (NAND)', 466, 236, 26, ink.light, 'center', 700)
  d.box(526, 298, 138, 76, panel, c1 ? ink.one : lowWire, 18, 3.5)
  d.text('NOT', 595, 336, 34, ink.light, 'center', 700)
  path(d, [664, 336, 730, 336], c1 ? ink.one : lowWire, beat(f, .66, .95), 7.5)
  bit(d, 762, 336, c1, 60)
  d.text('C1', 762, 274, 36, c1 ? ink.one : ink.light, 'center', 700)
  d.text('to 2s col', 762, 384, 22, c1 ? ink.accent : '#a9c2dc', 'center', 600)

  if (zoom > .02) {
    d.save()
    d.globalAlpha = zoom
    d.box(436, 398, 392, 166, '#0d2633', ink.electron, 18, 3)
    d.text('Inside Gate B (N switch)', 632, 424, 26, ink.light, 'center', 700)
    d.box(460, 494, 344, 52, '#243e4a', lowWire, 8, 2)
    d.box(472, 482, 78, 36, '#1c6368', ink.n, 6, 2)
    d.text('N+', 511, 500, 22, ink.light, 'center', 700)
    d.box(714, 482, 78, 36, '#1c6368', ink.n, 6, 2)
    d.text('N+', 753, 500, 22, ink.light, 'center', 700)
    d.box(570, 446, 124, 36, '#96402e', ink.gate, 6, 2)
    d.text('Gate B', 632, 464, 22, ink.light, 'center', 700)
    d.line(558, 486, 706, 486, ink.oxide, 5)
    if (on) {
      d.line(550, 500, 714, 500, ink.electron, 5.5)
      for (let i = 0; i < 5; i++) d.dot(552 + 158 * ((i * .2 + gate) % 1), 500, 4.5, '#f1ffff')
      d.arrow(582, 532, 682, 532, ink.electron, 3.5)
    }
    d.restore()
  }
  foot(d, on ? c1 ? 'Gate B pulls Y low · NOT drives carry C1 = 1' : 'Gate B opens channel · NAND wire Y discharges' : 'Ones wire B is 0 · NAND holds Y high so C1 = 0', c1 ? ink.accent : '#bfd1e6')
}

function result(d, f, s) {
  const time = s.writeTime ?? f.p
  const step = carryStep(time * 25, 3.8)
  const edgePassed = time >= .77
  if (!edgePassed) {
    title(d, 'Wait for 5 + 3 to settle', 'C1, C2 and C3 ripple left into the eights place.')
    brightRipple(d, 3, 5, step, false)
    foot(d, step >= 4 ? '3 + 5 = 8 (1000) on bus · register x10 still holds 5' : 'Carry travels left before the clock edge writes x10', ink.accent)
  } else {
    title(d, 'Return to x = 8', 'The rising clock edge saves the settled sum into x10.')
    bigCard(d, 64, 232, 232, 134, 'Settled ALU', '1000', ink.one, 46)
    bigCard(d, 604, 232, 232, 134, 'Register x10', '8', ink.pink, 52)
    d.box(346, 246, 208, 108, panel, ink.one, 15, 3)
    d.text('Result select', 450, 300, 30, ink.light, 'center', 700)
    path(d, [296, 300, 346, 300], ink.one, clamp((time - .77) * 10), 7)
    path(d, [554, 300, 604, 300], ink.pink, clamp((time - .79) * 10), 7)
    d.wire([548, 492, 682, 492, 682, 426, 822, 426], ink.clock, 6.5)
    d.arrow(682, 426, 682, 368, ink.clock, 5.5)
    d.text('Rising clock edge', 686, 536, 31, ink.clock, 'center', 700)
    d.text('x = 8', 320, 476, 64, ink.accent, 'center', 700)
    foot(d, 'Write happens only after C1 → C2 → C3 finish settling', ink.clock)
  }
}

function schedule(d, f, s) {
  const slot = s.slice ?? Math.min(5, Math.floor(f.p * 6))
  const active = cpuSlices[slot]
  title(d, 'Give each app a turn', 'Single-core scheduling (multicore CPUs can also run in parallel).')
  for (let app = 0; app < 3; app++) {
    const y = 204 + app * 94
    const color = appColors[app]
    const on = app === active
    d.box(88, y, 724, 72, on ? '#182a3e' : panel, on ? color : lowWire, 14, on ? 3.5 : 2)
    d.text(appNames[app], 158, y + 36, 32, color, 'center', 700)
    d.text(on ? 'Running' : 'Waiting', 714, y + 36, 30, on ? color : '#b8cbe0', 'center', on ? 700 : 600)
    let count = 0
    for (let i = 0; i <= slot; i++) if (cpuSlices[i] === app) count++
    d.line(266, y + 36, 574, y + 36, lowWire, 5.5)
    d.dot(284 + count * 66, y + 36, 11, color)
  }
  for (let i = 0; i < cpuSlices.length; i++) {
    const x = 88 + i * 122
    const activeSlot = i === slot
    d.box(x, 514, 112, 54, activeSlot ? '#24344a' : dark, appColors[cpuSlices[i]], 10, activeSlot ? 4 : 2)
    d.text(appNames[cpuSlices[i]], x + 56, 541, 28, appColors[cpuSlices[i]], 'center', 700)
  }
  foot(d, `Slice ${slot + 1} · ${appNames[active]} resumes at its bookmark`, appColors[active])
}

function protection(d, f, s) {
  const selected = s.page ?? (f.p < .5 ? 0 : 1)
  const attempt = s.probe ?? false
  title(d, 'Same address, separate maps', 'Each app’s page table maps its address to a different row.')
  const activeColor = appColors[selected]
  for (let i = 0; i < 2; i++) {
    const y = 196 + i * 176
    const color = appColors[i]
    const on = i === selected
    bigCard(d, 58, y, 240, 118, `${appNames[i]} address`, '0x4000', on ? color : lowWire, 40)
    bigCard(d, 634, y, 208, 118, 'Physical row', i === 0 ? '12' : '31', on ? color : lowWire, 44)
    path(d, [298, y + 59, 632, y + 59], on ? color : lowWire, on ? beat(f, .17, .79) : null, 7)
    d.box(360, y + 22, 202, 74, dark, on ? color : lowWire, 13, on ? 3 : 2)
    d.text('Page table', 461, y + 59, 30, ink.light, 'center', 700)
  }
  if (attempt) {
    const y = selected === 0 ? 255 : 431, other = selected === 0 ? 431 : 255
    d.wire([562, y, 598, y, 598, other, 620, other], ink.clock, 6)
    d.line(607, other - 15, 635, other + 15, ink.clock, 6)
    d.line(607, other + 15, 635, other - 15, ink.clock, 6)
  }
  foot(d, attempt ? 'Permission check · cross-app access blocked' : `${appNames[selected]} can reach its own mapped row`, attempt ? ink.clock : activeColor)
}

const packetPath = [152, 376, 748, 376]
const requestSteps = ['App request', 'System call', 'Driver', 'Network I/O']
function send(d, f, s) {
  const progress = s.sendAt === null ? beat(f, .2, .9) : f.reduced ? 1 : clamp((f.clock - s.sendAt) / 2.4)
  title(d, 'Hand the message to the system', 'The app gives the operating system the bytes to send.')
  d.box(104, 178, 692, 122, '#18344c', ink.blue, 24, 3)
  d.text(question, 450, 220, 37, ink.light, 'center', 700)
  for (let i = 0; i < 3; i++) d.dot(422 + 28 * i, 266, 6, i === Math.floor(progress * 13) % 3 ? ink.light : ink.blue)
  path(d, packetPath, ink.blue, progress, 7)
  for (let i = 0; i < 4; i++) {
    const x = 52 + i * 202
    const visited = progress >= i / 3
    d.box(x, 412, 188, 88, visited ? '#172a3e' : panel, visited ? ink.blue : lowWire, 14, visited ? 3 : 2)
    d.text(requestSteps[i], x + 94, 456, 28, visited ? ink.light : '#bfd1e6', 'center', visited ? 700 : 600)
    d.line(x + 94, 376, x + 94, 412, visited ? ink.blue : lowWire, 5)
  }
  d.text(progress >= 1 ? 'Send completion signaled' : 'The driver queues bytes in a network buffer', 450, 552, 30, ink.light, 'center', 600)
  foot(d, 'Simplified send path · next, turn text into token numbers', ink.blue)
  if (s.sendAt !== null && progress < 1 && !f.reduced) f.animate()
}

export function create(ctx) {
  return diagram(ctx, {
    html: [
      slider('dest', 'Destination', 0, 31, 10), slider('name', 'Assembly word', 0, 3, 0),
      control('plus', 'Trace plus'), control('compile', 'Next stage'), control('link', 'Follow call'),
      control('replay-view', 'Instruction / bit'), control('flip', 'Flip ones wire'),
      slider('gate', 'Gate voltage', 0, 100, 0), control('zoom', 'Inside upper switch'),
      slider('write-time', 'Carry and write edge', 0, 100, 0), slider('slice', 'Time slice', 0, 5, 0),
      control('page', 'Switch app map'), control('protect', 'Try protected row'), control('send', 'Run system call')
    ].join(''),
    setup(root, s, redraw) {
      const nodes = root.querySelectorAll('input, button')
      s.nodes = Object.fromEntries(Array.from(nodes, node => [Object.keys(node.dataset)[0], node]))
      listeners(root, redraw, {
        dest: node => { s.dest = +node.value },
        name: node => { s.name = +node.value },
        plus: node => { s.trace = !(s.trace ?? s.p > .45); toggleText(node, 'Trace plus', s.trace) },
        compile: node => { s.compile = ((s.compile ?? Math.min(3, Math.floor(s.p * 4.15))) + 1) % 4; node.textContent = compileSteps[s.compile] },
        link: () => { s.link = ((s.link ?? Math.min(2, Math.floor(s.p * 3.12))) + 1) % 3 },
        'replay-view': () => { s.replayView = (s.replayView ?? (s.p < .24 ? 0 : s.p < .49 ? 1 : 2)) === 2 ? 0 : 2 },
        flip: () => { s.flip = !(s.flip ?? s.p > .71); s.replayView = 2 },
        gate: node => { s.gate = +node.value / 100 },
        zoom: node => { s.zoom = s.zoom === 1 ? 0 : 1; toggleText(node, 'Inside upper switch', s.zoom) },
        'write-time': node => { s.writeTime = +node.value / 100 },
        slice: node => { s.slice = +node.value },
        page: () => { s.page = 1 - (s.page ?? (s.p < .5 ? 0 : 1)); s.probe = false },
        protect: node => { s.probe = !s.probe; toggleText(node, 'Try protected row', s.probe) },
        send: () => { s.sendAt = s.clock }
      })
    },
    reset(s) {
      Object.assign(s, { p: 0, clock: 0, dest: null, name: null, trace: null, compile: null, link: null, replayView: null, flip: null, gate: null, zoom: null, writeTime: null, slice: null, page: null, probe: null, sendAt: null })
      s.nodes.dest.value = 10
      s.nodes.name.value = 0
      s.nodes.gate.value = 0
      s.nodes.writeTime.value = 0
      s.nodes.slice.value = 0
      s.nodes.compile.textContent = 'Next stage'
      toggleText(s.nodes.plus, 'Trace plus', false)
      toggleText(s.nodes.zoom, 'Inside upper switch', false)
      toggleText(s.nodes.protect, 'Try protected row', false)
    },
    draw(d, s, f) {
      const { i, p, clock } = f
      s.p = p
      s.clock = clock
      locator(d, i === 7 && (s.writeTime ?? p) >= .77 ? 'x = 8' : 'x = a + b')
      f.unit(i === 0 || i === 4 || i === 10 ? '1 byte · diagram' : i === 5 || i === 7 ? '4 bits · diagram' : i === 8 ? '1 time slice · diagram' : i === 9 ? '1 page · diagram' : i === 6 ? '1 gate · diagram' : '1 instruction · diagram')
      group(f, i === 0, ['dest-wrap'])
      group(f, i === 1, ['name-wrap'])
      group(f, i === 2, ['plus'])
      group(f, i === 3, ['compile'])
      group(f, i === 4, ['link'])
      group(f, i === 5, ['replay-view', 'flip'])
      group(f, i === 6, ['gate-wrap', 'zoom'])
      group(f, i === 7, ['write-time-wrap'])
      group(f, i === 8, ['slice-wrap'])
      group(f, i === 9, ['page', 'protect'])
      group(f, i === 10, ['send'])
      if (i === 0) rawInstruction(d, f, s)
      else if (i === 1) assembly(d, f, s)
      else if (i === 2) plus(d, f, s)
      else if (i === 3) compile(d, f, s)
      else if (i === 4) link(d, f, s)
      else if (i === 5) exactReplay(d, f, s)
      else if (i === 6) transistor(d, f, s)
      else if (i === 7) result(d, f, s)
      else if (i === 8) schedule(d, f, s)
      else if (i === 9) protection(d, f, s)
      else send(d, f, s)
    }
  })
}
