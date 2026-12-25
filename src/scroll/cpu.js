import { diagram, ink } from './diagram.js'
import { add, addressAt, beat, bits, carryStep, clockTicks, control, dark, edge, group, instruction, listeners, locator, panel, path, rippleControls, rippleMarkup, slider, smoothPath, toggleText, wordHex } from './circuit-study.js'

const wireOff = '#6f92b5'
const lv = n => (n ? ink.one : wireOff)

const opNames = ['ADD', 'AND', 'XOR']
const opResults = [8, 1, 6]
const words = [0x00A58533, 0x00008067, 0x00000013]
const pathNames = ['Read', 'Write', 'Both connected']
const wireRead = [344, 326, 424, 326, 424, 396, 548, 396]
const wireWrite = [678, 448, 678, 520, 212, 520, 212, 386]
const wireControl = [548, 266, 482, 266, 482, 304, 424, 304]

export const captions = {
  '10.04': 'In this simplified teaching CPU, a register called the program counter holds the byte address of the next instruction.',
  '10.09': 'On tick 4 of this teaching schedule, the CPU writes eight back into register x10 (a0).',
  '10.10': 'In a pipeline, a second instruction (add a2, a0, a3) starts fetching while add a0, a1, a0 is still decoding—pausing only when it needs a0.'
}

export const formulas = {
  '10.05': {
    tex: '\\text{PC}_{\\text{next}} = \\text{PC} + 4 = \\texttt{0x1000} + 4 = \\texttt{0x1004}',
    note: 'One 32-bit RISC-V instruction takes 4 bytes in memory',
    aria: 'Next program counter equals PC plus 4, from 0x1000 to 0x1004'
  },
  '10.08': {
    tex: '\\texttt{x10} \\leftarrow \\texttt{x11} + \\texttt{x10} = 3 + 5 = 8',
    note: 'Teaching schedule: add a0, a1, a0 (0x00A58533)',
    aria: 'Register x10 receives x11 plus x10, 3 plus 5 equals 8'
  }
}

function header(d, main, sub = '') {
  d.text(main, 450, 56, 42, ink.light, 'center', 700)
  if (sub) d.text(sub, 450, 100, 26, '#c6d7e9', 'center', 500)
}

function footer(d, text, color = '#c6d7e9') {
  d.text(text, 450, 636, 31, color, 'center', 600)
}

function bitBox(d, x, y, n, size = 54) {
  const on = n === 1
  const border = n === null ? '#7d98b5' : on ? ink.one : '#88aacb'
  if (on) d.glow(x, y, size * .76, ink.one)
  d.box(x - size / 2, y - size / 2, size, size, on ? '#1a494d' : '#0b1623', border, 11, 3)
  d.text(n ?? '–', x, y + 1, size * .62, n === 0 ? '#e6f0fa' : border, 'center', 700)
}

function infoCard(d, x, y, w, h, label, value, color = ink.one, sub = '') {
  d.box(x, y, w, h, panel, color, 18, 3)
  d.text(label, x + w / 2, y + 34, 28, ink.light, 'center', 700)
  d.text(value, x + w / 2, y + (sub ? h * .57 : h * .68), sub ? 35 : 39, color, 'center', 700)
  if (sub) d.text(sub, x + w / 2, y + h - 22, 23, '#c6d7e9', 'center', 600)
}

function workbench(d, f, connected) {
  header(d, 'Put the parts on a workbench', 'A CPU follows instructions and moves data between parts.')
  const approach = 1 - beat(f, .04, .6)
  d.beginPath()
  d.moveTo(86, 246)
  d.lineTo(724, 180)
  d.lineTo(842, 478)
  d.lineTo(214, 544)
  d.closePath()
  d.fillStyle = '#112535'
  d.fill()
  d.strokeStyle = '#5c7fa3'
  d.lineWidth = 3.5
  d.stroke()

  d.save()
  d.setLineDash([9, 8])
  d.wire(wireRead, connected === 0 ? wireOff : ink.electron, 5.5)
  d.wire(wireWrite, connected === 2 ? ink.pink : wireOff, 5.5)
  d.wire(wireControl, ink.clock, 5.5)
  d.restore()

  infoCard(d, 102 - 40 * approach, 268, 242, 118, 'Registers', '32 bits', ink.electron)
  infoCard(d, 548 + 40 * approach, 212, 248, 112, 'Instructions', 'Read', ink.blue)
  infoCard(d, 548 + 32 * approach, 344, 248, 104, 'ALU', 'ADD', ink.one)

  if (connected > 0) path(d, wireRead, ink.electron, beat(f, .2, .78), 6)
  if (connected === 2) path(d, wireWrite, ink.pink, beat(f, .3, .9), 6)
  d.text('Read bus', 442, 366, 23, connected > 0 ? ink.electron : '#a9bfd6', 'center', 700)
  d.text('Write-back bus', 450, 546, 23, connected === 2 ? ink.pink : '#a9bfd6', 'center', 700)
  footer(d, connected === 2 ? 'Read operands in, write the result back' : connected === 1 ? 'Read path carries register values to the ALU' : 'Connect the read and write paths')
}

function rhythm(d, f, s) {
  header(d, 'One clock, many pieces', 'Four rising edges drive this simplified teaching CPU.')
  const mode = s.rhythm
  const active = mode === 0 ? s.tick : mode === 2 ? Math.floor(f.clock * 6) % 4 : mode === 1 ? Math.floor(f.clock * 1.25) % 4 : Math.min(3, Math.floor(f.p * 4.5))
  infoCard(d, 86, 178, 224, 122, 'Memory', 'Fetch', ink.blue)
  infoCard(d, 338, 178, 224, 122, 'Control', 'Decode', ink.one)
  infoCard(d, 590, 178, 224, 122, 'Registers', 'Save', ink.pink)
  for (let i = 0; i < 3; i++) d.line(198 + i * 252, 300, 198 + i * 252, 382, ink.clock, 5)
  d.line(198, 382, 702, 382, ink.clock, 7)
  if (mode === 2) d.glow(450, 480, 230, '#342d1b')
  clockTicks(d, 476, active, 1)
  const stageLabels = ['Fetch', 'Decode', 'Execute', 'Write']
  for (let i = 0; i < 4; i++) {
    const x = 180 + i * 180
    d.text(stageLabels[i], x, 560, 24, i === active ? ink.clock : '#a9bfd6', 'center', 600)
  }
  footer(d, mode === 2 ? 'Fast preview · actual speeds vary' : 'Clock ticks mark time · instructions advance on each tick', ink.clock)
  if (mode !== null && mode > 0 && !f.reduced) f.animate()
}

function operation(d, f, op) {
  header(d, 'Choose the ALU operation', 'The control wire selects which answer reaches the bus.')
  infoCard(d, 56, 206, 162, 118, 'Input A', '5', ink.electron)
  infoCard(d, 56, 382, 162, 118, 'Input B', '3', ink.electron)
  const movement = beat(f, .11, .83)
  for (let i = 0; i < 3; i++) {
    const y = 216 + 132 * i
    const fill = i === op ? ink.one : wireOff
    d.wire([218, 265, 250, 265, 250, y - 18, 316, y - 18], i === op ? ink.electron : wireOff, 4.5)
    d.wire([218, 441, 272, 441, 272, y + 18, 316, y + 18], i === op ? ink.electron : wireOff, 4.5)
    d.box(316, y - 42, 166, 84, panel, fill, 15, 3.5)
    d.text(opNames[i], 399, y + 1, 33, i === op ? fill : '#c6d7e9', 'center', 700)
    path(d, [482, y, 524, y, 524, 322 + i * 28, 588, 322 + i * 28], fill, i === op ? movement : null, 5)
  }
  d.box(588, 282, 126, 134, panel, ink.one, 18, 3.5)
  d.text('Select', 651, 349, 31, ink.light, 'center', 700)
  d.arrow(651, 212, 651, 280, ink.clock, 5)
  d.text('Control', 651, 182, 29, ink.clock, 'center', 700)
  for (let i = 0; i < 4; i++) d.line(714, 334 + i * 9, 782, 334 + i * 9, ink.one, 3.5)
  bitText(d, 818, 349, opResults[op])
  d.text('Bus', 748, 398, 27, '#c6d7e9', 'center', 700)
  footer(d, `5 ${opNames[op]} 3 = ${opResults[op]}  ·  ${bits(opResults[op])}`, ink.accent)
}

function bitText(d, x, y, n) {
  d.glow(x, y, 42, ink.accent)
  d.box(x - 34, y - 34, 68, 68, '#0b1623', ink.accent, 12, 3.5)
  d.text(n, x, y + 1, 42, ink.accent, 'center', 700)
}

function pointer(d, f, index) {
  header(d, 'Point to the next instruction', 'The program counter holds a byte address in memory.')
  infoCard(d, 304, 152, 292, 112, 'Program counter', addressAt(index), ink.clock)
  const rowYs = [334, 434, 534]
  const y = rowYs[index]
  path(d, [450, 264, 450, 284, 58, 284, 58, y, 102, y], ink.clock, beat(f, .09, .81), 6)

  const rowBytes = [
    ['33', '85', 'A5', '00'],
    ['67', '80', '00', '00'],
    ['13', '00', '00', '00']
  ]
  for (let i = 0; i < 3; i++) {
    const cy = rowYs[i]
    const selected = i === index
    d.box(102, cy - 39, 746, 78, selected ? '#1d2d3d' : '#0c1724', selected ? ink.clock : '#5a7b9c', 14, 3.5)
    d.text(addressAt(i), 204, cy + 1, 35, selected ? ink.clock : '#c6d7e9', 'center', 700)
    d.line(302, cy - 26, 302, cy + 26, '#405d7a', 2.5)
    for (let b = 0; b < 4; b++) {
      const bx = 334 + b * 124
      d.box(bx, cy - 27, 108, 54, selected ? '#122233' : '#0a1420', selected ? ink.blue : '#4c6d8c', 10, 2.5)
      d.text(rowBytes[i][b], bx + 54, cy + 1, 34, selected ? ink.light : '#b8cde0', 'center', 700)
    }
  }
  footer(d, `Selected 32-bit word · ${wordHex(words[index])}`, ink.accent)
}

function fetch(d, f, s) {
  const step = s.fetchStep ?? (f.p < .29 ? 0 : f.p < .65 ? 1 : 2)
  const stalled = s.miss && step === 1
  const done = step >= 2
  header(d, stalled ? 'Wait for the instruction' : 'Fetch four instruction bytes', stalled ? 'The cache miss stalls the fetch.' : 'Read four bytes in increasing address order.')

  const bytes = ['33', '85', 'A5', '00']
  const startX = 48, gap = 206, cardW = 186
  for (let i = 0; i < 4; i++) {
    const x = startX + i * gap
    const active = step > 0 && !stalled
    d.box(x, 160, cardW, 126, panel, active ? ink.blue : '#5a7b9c', 16, 3.5)
    d.text(addressAt(0, i), x + cardW / 2, 196, 30, '#c6d7e9', 'center', 700)
    d.text(bytes[i], x + cardW / 2, 246, 44, active ? ink.blue : ink.light, 'center', 700)
    const cx = x + cardW / 2
    path(d, [cx, 286, cx, 346, 450, 346, 450, 386], active ? ink.blue : wireOff, stalled ? null : beat(f, .27, .74), 6)
  }

  infoCard(d, 214, 386, 472, 124, 'Instruction register', done ? instruction.word : 'Waiting…', done ? ink.blue : '#6e90b3')
  d.box(322, 532, 256, 48, '#262112', ink.clock, 12, 2.5)
  d.text(done ? 'PC → 0x1004' : 'PC = 0x1000', 450, 557, 32, ink.clock, 'center', 700)
  footer(d, stalled ? 'PC holds while memory responds' : done ? (s.miss ? 'Memory responded · PC advances by 4 bytes' : 'Cache hit · PC advances by 4 bytes') : 'Tick 1 · use PC to read four instruction bytes', ink.clock)
}

const fieldSubs = ['ADD family', 'x10 (a0 = 5)', 'x11 (a1 = 3)', 'ADD family', 'write → x10', 'register op']
function decode(d, f, focus) {
  header(d, 'Decode the instruction', 'Six binary fields name the operation and three registers.')
  for (let i = 0; i < 6; i++) {
    const x = 42 + (i % 3) * 278
    const y = 154 + Math.floor(i / 3) * 168
    const type = i === 4 ? ink.pink : i === 1 || i === 2 ? ink.one : ink.blue
    const active = focus === -1 || focus === i
    d.box(x, y, 260, 148, active ? '#132436' : panel, active ? type : '#557594', 18, active ? 3.5 : 2.5)
    d.text(instruction.fields[i], x + 130, y + 32, 30, ink.light, 'center', 700)
    d.text(instruction.patterns[i], x + 130, y + 78, 36, active ? type : '#c6d7e9', 'center', 700)
    d.text(fieldSubs[i], x + 130, y + 122, 24, active ? '#e4effa' : '#9bb4cd', 'center', 600)
  }
  d.box(122, 502, 656, 62, '#132335', '#5c82a8', 14, 3)
  d.text(focus === -1 ? `${instruction.assembly}  ·  ${instruction.word}` : `${instruction.fields[focus]}: ${instruction.roles[focus]}`, 450, 534, 34, ink.light, 'center', 700)
  footer(d, 'Tick 2 · decode fields and select register ports', ink.clock)
}

function read(d, f, swapped) {
  header(d, 'Read two values first', 'The register numbers come from rs1 and rs2.')
  const x11 = swapped ? 5 : 3, x10 = swapped ? 3 : 5
  const flow = beat(f, .14, .84)
  infoCard(d, 56, 184, 244, 126, 'Register x11', x11, ink.electron, 'a1')
  infoCard(d, 56, 358, 244, 126, 'Register x10', x10, ink.electron, 'a0')
  path(d, [300, 247, 560, 247], ink.electron, flow, 7)
  path(d, [300, 421, 560, 421], ink.electron, flow, 7)
  infoCard(d, 562, 184, 282, 126, 'Operand A · rs1', x11, ink.blue)
  infoCard(d, 562, 358, 282, 126, 'Operand B · rs2', x10, ink.blue)
  d.save()
  d.setLineDash([8, 7])
  d.box(42, 344, 272, 154, null, ink.pink, 22, 3.5)
  d.restore()
  d.box(224, 520, 452, 52, '#281625', ink.pink, 12, 2.5)
  d.text('Future write port · rd = x10 (a0)', 450, 546, 29, ink.pink, 'center', 700)
  footer(d, 'Each operand carries 32 bits · upper 28 bits are zero', '#c6d7e9')
}

function carryBadge(d, x, y, label, active, settled) {
  const on = settled && active
  d.box(x - 29, y - 18, 58, 36, on ? '#3a2614' : '#132234', on ? ink.one : '#6e90b3', 9, 2.5)
  d.text(label, x, y + 1, 25, on ? ink.one : '#dce8f5', 'center', 700)
}

function drawCpuRipple(d, a, b, step) {
  const { carry, sum } = add(a, b)
  const gap = 158
  const origin = 250
  const top = 216
  const bY = 286
  const middle = 406
  const sumY = 524

  d.text('x11', 42, top, 31, ink.electron, 'left', 700)
  d.text('x10', 42, bY, 31, ink.electron, 'left', 700)
  d.text('sum', 42, sumY, 31, ink.light, 'left', 700)

  for (let i = 3; i >= 0; i--) {
    const x = origin + (3 - i) * gap
    const place = 8 >> (3 - i)
    d.box(x - 24, 142, 48, 36, '#1f232c', '#7a5937', 9, 2)
    d.text(place, x, 161, 30, ink.accent, 'center', 700)

    const ai = a >> i & 1
    const bi = b >> i & 1
    d.wire([x - 16, top + 25, x - 44, top + 25, x - 44, middle - 76, x - 18, middle - 76, x - 18, middle - 36], lv(ai), 5)
    d.line(x + 16, bY + 25, x + 16, middle - 36, lv(bi), 5)

    bitBox(d, x, top, ai, 50)
    bitBox(d, x, bY, bi, 50)

    const settled = step >= i + 1
    d.box(x - 47, middle - 36, 94, 72, panel, settled ? ink.one : '#6588ab', 13, 3.5)
    d.text('ADD', x, middle + 1, 30, ink.light, 'center', 700)

    d.line(x, middle + 36, x, sumY - 29, settled ? lv(sum[i]) : wireOff, 5.5)
    bitBox(d, x, sumY, settled ? sum[i] : null, 54)

    const next = i === 3 ? 128 : x - gap + 47
    const cColor = settled ? lv(carry[i + 1]) : wireOff
    smoothPath(d, x - 47, middle, next, middle, cColor, step - i - 1, 7)
    const chevX = next + 12
    d.wire([chevX + 9, middle - 7, chevX, middle, chevX + 9, middle + 7], cColor, 3.5)

    const midX = (x - 47 + next) / 2
    carryBadge(d, midX, middle - 42, `C${i + 1}`, carry[i + 1], settled)
  }

  bitBox(d, 102, middle, step >= 4 ? carry[4] : null, 48)
  d.text('overflow', 102, middle + 48, 25, '#c6d7e9', 'center', 600)

  const rightStart = origin + 3 * gap + 47
  d.line(rightStart, middle, 854, middle, wireOff, 5.5)
  d.text('C0 = 0', 824, middle + 42, 26, '#c6d7e9', 'center', 600)
}

function execute(d, f, s) {
  header(d, 'Execute ADD', 'The ALU adds the low 4 bits here (upper 28 bits are zero).')
  const a = s.swap ? 5 : 3, b = s.swap ? 3 : 5
  const step = s.ripple ?? (s.replayAt === null ? carryStep(f.p * 21, s.delay) : f.reduced ? 4 : carryStep(f.clock - s.replayAt, s.delay))
  drawCpuRipple(d, a, b, step)
  footer(d, step >= 4 ? `Tick 3 · result bus reads ${a + b} (${bits(a + b)})` : 'Tick 3 · carries rippling right to left', ink.clock)
  if (s.replayAt !== null && step < 4 && !f.reduced) f.animate()
}

function writeback(d, f, s) {
  header(d, 'Write the answer back', 'Register x10 captures 8 on the fourth clock edge.')
  const enabled = s.write ?? true
  const after = s.writeEdge ?? f.p > .61
  const oldValue = s.swap ? 3 : 5
  const value = enabled && after ? 8 : oldValue

  infoCard(d, 56, 206, 214, 128, 'ADD result', '8', ink.one)
  const flow = beat(f, .17, .84)
  path(d, [270, 270, 626, 270], enabled && after ? ink.pink : ink.one, flow, 7.5)
  infoCard(d, 630, 206, 214, 128, 'Register x10', value, ink.pink, 'a0')

  d.box(348, 212, 204, 116, panel, ink.one, 16, 3.5)
  d.text('Write selector', 450, 270, 29, ink.light, 'center', 700)
  d.line(450, 328, 450, 386, wireOff, 5)
  d.text('Data memory idle', 450, 412, 28, '#c6d7e9', 'center', 600)
  d.line(737, 334, 737, 386, enabled ? ink.clock : wireOff, 5.5)
  d.text(enabled ? 'Write on' : 'Write off', 737, 412, 29, enabled ? ink.clock : '#c6d7e9', 'center', 700)

  d.box(134, 462, 632, 98, '#132335', '#4f7090', 14, 2.5)
  d.text('Operands: x11 (3), x10 (5)  ·  ALU: ADD', 450, 494, 28, ink.light, 'center', 700)
  d.text('Branch 0  ·  Data read 0  ·  Store 0', 450, 534, 26, '#c6d7e9', 'center', 600)
  footer(d, after ? `After tick 4 · x10 = ${value}` : `Before tick 4 · x10 still holds ${oldValue}`, ink.clock)
}

const phaseNames = ['Fetch', 'Decode', 'Exec', 'Write']
const phaseColors = [ink.blue, ink.electron, ink.one, ink.pink]
function pipeline(d, f, s) {
  header(d, 'Let instructions overlap', 'A second instruction starts while the first is still running.')
  const wait = s.dependency ?? f.p > .57
  const slots = s.dependency !== null ? 6 : Math.min(6, Math.floor(f.p * 4) + 4)
  const startX = 258, spacing = 100

  // Vertical overlap highlight band on Ticks 2-3 when running smoothly
  if (!wait) {
    d.box(startX + spacing - 5, 198, spacing * 2 + 2, 250, '#13323d', '#387d91', 14, 2)
  }

  for (let i = 0; i < 6; i++) {
    d.text(`Tick ${i + 1}`, startX + 46 + i * spacing, 174, 26, '#c6d7e9', 'center', 700)
  }

  const insts = [
    { tag: 'Inst 1', code: 'add a0, a1, a0', note: 'writes a0', color: ink.one, y: 214 },
    { tag: 'Inst 2', code: 'add a2, a0, a3', note: 'reads a0', color: ink.electron, y: 344 }
  ]

  for (let j = 0; j < insts.length; j++) {
    const inst = insts[j]
    const y = inst.y
    d.box(38, y, 206, 86, '#122234', inst.color, 14, 3)
    d.text(inst.tag, 54, y + 26, 24, inst.color, 'left', 700)
    d.text(inst.note, 232, y + 26, 20, '#b8cde0', 'right', 600)
    d.text(inst.code, 141, y + 60, 24, ink.light, 'center', 700)

    for (let i = 0; i < 4; i++) {
      const shift = j === 1 && wait && i > 0 ? 1 : 0
      const tickIdx = j + i + shift
      if (tickIdx >= slots && s.dependency === null) continue
      const x = startX + tickIdx * spacing
      if (j === 1 && wait && i === 1) {
        const wx = startX + (j + i) * spacing
        d.box(wx, y + 4, 92, 78, '#473619', ink.clock, 12, 3)
        d.text('Wait', wx + 46, y + 44, 27, ink.clock, 'center', 700)
      }
      const color = phaseColors[i]
      d.box(x, y + 4, 92, 78, panel, color, 12, 3)
      d.text(phaseNames[i], x + 46, y + 44, 25, color, 'center', 700)
    }
  }

  // Dependency arrow when Inst 2 waits for a0 from Inst 1
  if (wait) {
    const fromX = startX + 3 * spacing + 46 // Tick 4 Write of Inst 1
    const toX = startX + 2 * spacing + 46   // Tick 3 Wait of Inst 2
    const midX = (fromX + toX) / 2
    d.wire([fromX, 296, fromX, 322, toX, 322, toX, 344], ink.clock, 4.5)
    d.dot(fromX, 296, 7, ink.clock)
    d.box(midX - 64, 306, 128, 30, '#162333', ink.clock, 8, 2)
    d.text('a0 needed', midX, 322, 21, ink.clock, 'center', 700)
  }

  // Clear explanatory banner below pipeline rows
  d.box(74, 480, 752, 82, '#132335', wait ? ink.clock : '#4f8da3', 14, 3)
  if (wait) {
    d.text('Dependency: Inst 2 reads a0, which Inst 1 is still computing', 450, 508, 25, ink.clock, 'center', 700)
    d.text('Inst 2 pauses 1 tick (Wait) so it gets the new a0 = 8', 450, 542, 24, ink.light, 'center', 600)
  } else {
    d.text('Overlap: on Tick 2, Inst 1 decodes while Inst 2 fetches', 450, 508, 26, ink.electron, 'center', 700)
    d.text('Different CPU units stay busy in parallel on the same clock tick', 450, 542, 24, ink.light, 'center', 600)
  }

  footer(d, wait ? 'add a2, a0, a3 waits for a0 from add a0, a1, a0' : 'Two instructions share the pipeline across clock ticks', ink.accent)
}

const dieMacros = [
  { x: 112, y: 186, w: 208, h: 152, title: 'I-Cache', sub: 'instructions', fill: '#173752', stroke: '#69a8ff', tile: '#24527a' },
  { x: 336, y: 186, w: 214, h: 152, title: 'Control', sub: 'decode · PC', fill: '#232e52', stroke: '#9aaeff', tile: '#36467a' },
  { x: 566, y: 186, w: 222, h: 152, title: 'Registers', sub: '32 × 32-bit', fill: '#14404a', stroke: '#24e6ff', tile: '#1e606e' },
  { x: 112, y: 368, w: 256, h: 162, title: 'ALU · Adders', sub: '32-bit carry', fill: '#472a19', stroke: '#ff962f', tile: '#6e4126' },
  { x: 384, y: 368, w: 230, h: 162, title: 'L1 Data SRAM', sub: 'fast cache', fill: '#163f36', stroke: '#5fdbb2', tile: '#216053' },
  { x: 630, y: 368, w: 158, h: 162, title: 'Clock', sub: '& I/O bus', fill: '#3c321b', stroke: '#ffdb57', tile: '#5e4e2a' }
]

function layout(d, f, s) {
  header(d, 'Give the wires a footprint', 'Every CPU block becomes real gates and copper tracks on silicon.')
  const amount = s.scope ?? beat(f, .13, .87)

  // Outer silicon die frame with metallic border & perimeter I/O bond pads
  d.box(76, 152, 748, 414, '#0c2026', '#61a4a8', 22, 4)
  for (let i = 0; i < 16; i++) {
    const px = 112 + i * 44
    d.box(px, 158, 22, 12, '#c88446', '#f2b777', 3, 1.5)
    d.box(px, 548, 22, 12, '#c88446', '#f2b777', 3, 1.5)
  }
  for (let i = 0; i < 8; i++) {
    const py = 186 + i * 44
    d.box(82, py, 12, 22, '#c88446', '#f2b777', 3, 1.5)
    d.box(806, py, 12, 22, '#c88446', '#f2b777', 3, 1.5)
  }

  // Central copper routing bus channel between macro rows
  for (let k = 0; k < 4; k++) {
    const by = 345 + k * 5
    d.line(112, by, 788, by, k % 2 ? '#e89b52' : '#b87236', 2.5)
  }
  for (const bx of [216, 443, 677]) {
    d.line(bx - 4, 338, bx - 4, 368, '#e89b52', 3)
    d.line(bx + 4, 338, bx + 4, 368, '#ffdb57', 2.5)
  }

  // High-contrast silicon die macro blocks with fine standard-cell tile texture
  for (const m of dieMacros) {
    d.box(m.x, m.y, m.w, m.h, m.fill, m.stroke, 12, 3)
    // Standard-cell tile texture inside each macro (evoking silicon die floorplan)
    d.save()
    d.beginPath()
    d.roundRect(m.x + 6, m.y + 6, m.w - 12, m.h - 12, 8)
    d.clip()
    for (let gx = m.x + 12; gx < m.x + m.w - 8; gx += 18) {
      d.line(gx, m.y + 6, gx, m.y + m.h - 6, m.tile, 1.2)
    }
    for (let gy = m.y + 12; gy < m.y + m.h - 8; gy += 16) {
      d.line(m.x + 6, gy, m.x + m.w - 6, gy, m.tile, 1.2)
    }
    d.restore()
    // Readable dark label plate inside macro
    d.box(m.x + 14, m.y + m.h / 2 - 34, m.w - 28, 68, '#09131dd9', m.stroke, 9, 1.5)
    d.text(m.title, m.x + m.w / 2, m.y + m.h / 2 - 10, 26, ink.light, 'center', 700)
    d.text(m.sub, m.x + m.w / 2, m.y + m.h / 2 + 18, 21, m.stroke, 'center', 600)
  }

  // Subtle fading logical datapath overlay as magnifier sweeps across
  d.save()
  d.globalAlpha = Math.max(.18, .92 - amount * .72)
  path(d, [216, 262, 443, 262, 443, 353, 240, 353, 240, 448, 498, 448, 498, 353, 677, 353, 677, 262], ink.one, beat(f, .07, .78), 5.5)
  d.restore()

  // High-contrast Magnifier lens revealing zoomed gates, polysilicon & copper vias
  const mx = 248 + amount * 392
  const my = 368
  const r = 104

  d.save()
  d.beginPath()
  d.arc(mx, my, r, 0, Math.PI * 2)
  d.fillStyle = '#0a1c24'
  d.fill()
  d.clip()

  // Zoomed N/P diffusion strips + polysilicon gates + copper M1/M2 tracks + vias
  for (let row = -3; row <= 3; row++) {
    const ry = my + row * 34
    d.box(mx - r, ry - 8, r * 2, 16, row % 2 === 0 ? '#1b5f5c' : '#6b3450', null, 0)
  }
  for (let col = -4; col <= 4; col++) {
    const gx = mx + col * 26
    d.box(gx - 5, my - r, 10, r * 2, '#c85434', '#f28766', 2, 1)
  }
  for (let k = -2; k <= 2; k++) {
    const ty = my + k * 42 + 10
    d.line(mx - r, ty, mx + r, ty, '#eb9b52', 6)
    for (let v = -3; v <= 3; v += 2) {
      d.dot(mx + v * 26, ty, 5.5, ink.clock, '#3d2808', 1.5)
    }
  }
  // Crisp caption pill inside lower rim of lens
  d.box(mx - 82, my + 24, 164, 42, '#07131ce8', ink.electron, 10, 2)
  d.text('Silicon gates', mx, my + 46, 24, ink.light, 'center', 700)
  d.restore()

  // Metallic magnifier bezel + handle
  d.glow(mx, my, r + 18, '#24e6ff30')
  d.dot(mx, my, r, null, ink.electron, 6)
  d.line(mx + r * .71, my + r * .71, mx + r * 1.18, my + r * 1.18, ink.electron, 10)
  d.line(mx + r * .71, my + r * .71, mx + r * 1.18, my + r * 1.18, '#b5f6ff', 3.5)

  footer(d, 'Physical floorplan · clock paused · next: real chip', ink.clock)
}

export function create(ctx) {
  return diagram(ctx, {
    html: [
      control('connect', 'Connect next path'), control('rhythm', 'Clock mode'), control('tick', 'One tick'),
      control('op', 'Change operation'), slider('pc', 'Instruction address', 0, 2, 0),
      control('fetch', 'Step fetch'), control('miss', 'Replay cache miss'),
      control('field', 'Next field'), control('swap', 'Swap values'), rippleMarkup,
      control('write', 'Write enable on'), control('edge', 'Cross clock edge'),
      control('dependency', 'Toggle dependency'), slider('scope', 'Move magnifier', 0, 100, 0)
    ].join(''),
    setup(root, s, redraw) {
      const nodes = root.querySelectorAll('input, button')
      s.nodes = Object.fromEntries(Array.from(nodes, node => [Object.keys(node.dataset)[0], node]))
      listeners(root, redraw, {
        connect: node => { s.connected = ((s.connected ?? 0) + 1) % 3; node.textContent = pathNames[s.connected] },
        rhythm: node => { s.rhythm = ((s.rhythm ?? -1) + 1) % 3; node.textContent = ['Clock · one tick', 'Clock · slow', 'Clock · fast'][s.rhythm] },
        tick: () => { s.rhythm = 0; s.tick = (s.tick + 1) % 4 },
        op: node => { s.op = ((s.op ?? 0) + 1) % 3; node.textContent = opNames[s.op] },
        pc: node => { s.pc = +node.value },
        fetch: () => { s.fetchStep = s.fetchStep === null ? 1 : (s.fetchStep + 1) % 3 },
        miss: () => { s.miss = true; s.fetchStep = 1 },
        field: node => { s.field = s.field >= 5 ? -1 : (s.field ?? -1) + 1; node.textContent = instruction.fields[s.field] ?? 'Next field' },
        swap: node => { s.swap = !s.swap; toggleText(node, 'Swap values', s.swap) },
        ripple: node => { s.ripple = +node.value / 100; s.replayAt = null },
        delay: node => { s.delay = +node.value; s.ripple = null },
        replay: () => { s.replayAt = s.clock; s.ripple = null },
        write: node => {
          s.write = !(s.write ?? true)
          toggleText(node, s.write ? 'Write enable on' : 'Write enable off', s.write)
        },
        edge: () => { s.writeEdge = !(s.writeEdge ?? s.p > .61) },
        dependency: node => {
          s.dependency = !(s.dependency ?? s.p > .57)
          toggleText(node, 'Toggle dependency', s.dependency)
        },
        scope: node => { s.scope = +node.value / 100 }
      })
    },
    reset(s) {
      Object.assign(s, { connected: null, rhythm: null, tick: 0, op: null, pc: null, fetchStep: null, miss: false, field: null, swap: false, ripple: null, delay: 4, replayAt: null, write: null, writeEdge: null, dependency: null, scope: null, previous: -1 })
      s.nodes.connect.textContent = 'Connect next path'
      s.nodes.rhythm.textContent = 'Clock mode'
      s.nodes.op.textContent = 'Change operation'
      s.nodes.field.textContent = 'Next field'
      s.nodes.pc.value = 0
      s.nodes.ripple.value = 400
      s.nodes.delay.value = 4
      s.nodes.scope.value = 0
      toggleText(s.nodes.swap, 'Swap values', false)
      toggleText(s.nodes.write, 'Write enable on', true)
      toggleText(s.nodes.dependency, 'Toggle dependency', false)
    },
    draw(d, s, f) {
      const { i, p, clock } = f
      if (s.previous !== i) { s.previous = i; s.replayAt = null }
      s.p = p
      s.clock = clock
      locator(d)
      f.unit(i === 3 || i === 4 ? '4 bytes · diagram' : i === 7 ? '4 bits · diagram' : i === 1 || i === 8 || i === 9 ? '1 cycle · diagram' : i === 10 ? '1 grid step · diagram' : '32 bits · diagram')
      group(f, i === 0, ['connect'])
      group(f, i === 1, ['rhythm', 'tick'])
      group(f, i === 2, ['op'])
      group(f, i === 3, ['pc-wrap'])
      group(f, i === 4, ['fetch', 'miss'])
      group(f, i === 5, ['field'])
      group(f, i === 6, ['swap'])
      group(f, i === 7, rippleControls)
      group(f, i === 8, ['write', 'edge'])
      group(f, i === 9, ['dependency'])
      group(f, i === 10, ['scope-wrap'])
      if (i === 0) workbench(d, f, s.connected ?? Math.min(2, Math.floor(p * 3)))
      else if (i === 1) rhythm(d, f, s)
      else if (i === 2) operation(d, f, s.op ?? Math.min(2, Math.floor((1 - p) * 3)))
      else if (i === 3) pointer(d, f, s.pc ?? (p < .38 ? 1 : 0))
      else if (i === 4) fetch(d, f, s)
      else if (i === 5) decode(d, f, s.field ?? (p < .25 ? 5 : p < .42 ? 3 : p < .58 ? 0 : -1))
      else if (i === 6) read(d, f, s.swap)
      else if (i === 7) execute(d, f, s)
      else if (i === 8) writeback(d, f, s)
      else if (i === 9) pipeline(d, f, s)
      else layout(d, f, s)
    }
  })
}
