import { diagram, ink } from './diagram.js'
import { addressAt, beat, bits, byteStrip, card, carryStep, clockTicks, control, dark, edge, foot, group, instruction, instructionFields, listeners, locator, panel, path, ripple, rippleControls, rippleMarkup, slider, title, toggleText, wordHex } from './circuit-study.js'

const opNames = ['ADD', 'AND', 'XOR']
const opResults = [8, 1, 6]
const words = [0x00A58533, 0x00008067, 0x00000013]
const pathNames = ['Read', 'Write', 'Both connected']
const wireRead = [342, 329, 421, 329, 421, 387, 557, 387]
const wireWrite = [690, 434, 690, 499, 218, 499, 218, 379]
const wireControl = [555, 272, 491, 272, 491, 311, 442, 311]

function workbench(d, f, connected) {
  title(d, 'Put the parts on a workbench', 'A CPU follows instructions and moves data between parts.')
  const approach = 1 - beat(f, .04, .6)
  d.beginPath()
  d.moveTo(95, 251)
  d.lineTo(712, 189)
  d.lineTo(829, 469)
  d.lineTo(226, 531)
  d.closePath()
  d.fillStyle = '#102331'
  d.fill()
  d.strokeStyle = edge
  d.lineWidth = 3
  d.stroke()
  d.setLineDash([8, 8])
  d.wire(wireRead, connected === 0 ? edge : ink.electron, 5)
  d.wire(wireWrite, connected === 2 ? ink.pink : edge, 5)
  d.wire(wireControl, ink.clock, 5)
  d.setLineDash([])
  card(d, 117 - 44 * approach, 272, 225, 107, 'Registers', '32 bits', ink.electron)
  card(d, 556 + 43 * approach, 225, 225, 104, 'Instructions', 'Read', ink.blue)
  card(d, 557 + 34 * approach, 341, 224, 93, 'ALU', 'ADD', ink.one)
  if (connected > 0) path(d, wireRead, ink.electron, beat(f, .2, .78), 5)
  if (connected === 2) path(d, wireWrite, ink.pink, beat(f, .3, .9), 5)
  foot(d, connected === 2 ? 'Read operands in, write the result back' : connected === 1 ? 'Read path takes values to the ALU' : 'Select the read and write paths')
}

function rhythm(d, f, s) {
  title(d, 'One clock, many pieces', 'Four rising edges for this teaching CPU.')
  const mode = s.rhythm
  const active = mode === 0 ? s.tick : mode === 2 ? Math.floor(f.clock * 6) % 4 : mode === 1 ? Math.floor(f.clock * 1.25) % 4 : Math.min(3, Math.floor(f.p * 4.5))
  card(d, 106, 192, 205, 115, 'Memory', 'Fetch', ink.blue)
  card(d, 347, 192, 205, 115, 'Control', 'Decode', ink.one)
  card(d, 588, 192, 205, 115, 'Registers', 'Save', ink.pink)
  for (let i = 0; i < 3; i++) d.line(208 + i * 241, 308, 208 + i * 241, 382, ink.clock, 4)
  d.line(208, 382, 690, 382, ink.clock, 6)
  if (mode === 2) d.glow(450, 480, 230, '#342d1b')
  clockTicks(d, 479, active, 1)
  foot(d, mode === 2 ? 'Fast preview · actual speeds vary' : 'Clock ticks mark time. Instructions use that time.', ink.clock)
  if (mode !== null && mode > 0 && !f.reduced) f.animate()
}

function operation(d, f, op) {
  title(d, 'Choose the ALU operation', 'The control wire selects which answer reaches the bus.')
  card(d, 66, 214, 148, 109, 'Input A', '5', ink.electron)
  card(d, 66, 382, 148, 109, 'Input B', '3', ink.electron)
  const movement = beat(f, .11, .83)
  for (let i = 0; i < 3; i++) {
    const y = 218 + 130 * i
    const fill = i === op ? ink.one : edge
    d.wire([214, 268, 245, 268, 245, y - 17, 317, y - 17], i === op ? ink.electron : edge, 3)
    d.wire([214, 435, 265, 435, 265, y + 17, 317, y + 17], i === op ? ink.electron : edge, 3)
    d.box(318, y - 39, 154, 78, panel, fill, 13, 3)
    d.text(opNames[i], 395, y, 30, i === op ? fill : ink.muted)
    path(d, [472, y, 514, y, 514, 322 + i * 26, 588, 322 + i * 26], fill, i === op ? movement : null, 4)
  }
  d.box(588, 285, 118, 124, panel, ink.one, 18)
  d.text('Select', 647, 346, 29, ink.light)
  d.arrow(647, 219, 647, 285, ink.clock, 4)
  d.text('Control', 647, 190, 26, ink.clock)
  for (let i = 0; i < 4; i++) d.line(707, 335 + i * 7, 789, 335 + i * 7, ink.one, 3)
  bitText(d, 817, 347, opResults[op])
  d.text('Bus', 753, 392, 26, ink.muted)
  foot(d, `5 ${opNames[op]} 3 = ${opResults[op]} · ${bits(opResults[op])}`, ink.accent)
}

function bitText(d, x, y, n) {
  d.glow(x, y, 32, ink.accent)
  d.box(x - 28, y - 28, 56, 56, dark, ink.accent, 10)
  d.text(n, x, y, 36, ink.accent)
}

function pointer(d, f, index) {
  title(d, 'Point to the next instruction', 'The program counter holds a byte address.')
  card(d, 349, 171, 201, 101, 'Program counter', addressAt(index), ink.clock)
  const y = 342 + index * 82
  path(d, [449, 273, 449, 298, 98, 298, 98, y, 206, y], ink.clock, beat(f, .09, .81), 5)
  for (let i = 0; i < 3; i++) {
    const cy = 342 + i * 82
    const selected = i === index
    d.box(207, cy - 30, 584, 61, selected ? '#222c36' : dark, selected ? ink.clock : edge, 11)
    d.text(addressAt(i), 306, cy, 32, selected ? ink.clock : ink.muted)
    d.text(i === 0 ? '33   85   A5   00' : i === 1 ? '67   80   00   00' : '13   00   00   00', 575, cy, 31, selected ? ink.light : ink.muted)
  }
  foot(d, `Selected word · ${wordHex(words[index])}`, ink.accent)
}

function fetch(d, f, s) {
  const step = s.fetchStep ?? (f.p < .29 ? 0 : f.p < .65 ? 1 : 2)
  const stalled = s.miss && step === 1
  const done = step >= 2
  title(d, stalled ? 'Wait for the instruction' : 'Fetch four instruction bytes', stalled ? 'The cache miss stalls the fetch.' : 'Read the bytes in increasing address order.')
  byteStrip(d, 123, 185, words[0], 0, 169, step > 0 && !stalled)
  for (let i = 0; i < 4; i++) {
    const x = 201 + i * 169
    path(d, [x, 291, x, 347, 448, 347, 448, 380], stalled ? edge : step > 0 ? ink.blue : edge, stalled ? null : beat(f, .27, .74), 5)
  }
  card(d, 270, 380, 360, 116, 'Instruction register', done ? instruction.word : 'Waiting', done ? ink.blue : edge)
  d.text(done ? 'PC 0x1004' : 'PC 0x1000', 450, 542, 33, ink.clock)
  foot(d, stalled ? 'PC holds while memory responds' : done ? (s.miss ? 'Memory responded · next byte address advances by four' : 'Cache hit · next byte address advances by four') : 'Tick 1 · use PC to read instruction memory', ink.clock)
}

function decode(d, f, focus) {
  title(d, 'Decode the instruction', 'The six fields select an operation and three register ports.')
  instructionFields(d, focus)
  foot(d, 'Tick 2 · decode and select the read ports', ink.clock)
}

function read(d, f, swapped) {
  title(d, 'Read two values first', 'The register numbers come from rs1 and rs2.')
  const x11 = swapped ? 5 : 3, x10 = swapped ? 3 : 5
  const flow = beat(f, .14, .84)
  card(d, 79, 199, 200, 116, 'Register x11', x11, ink.electron)
  card(d, 79, 364, 200, 116, 'Register x10', x10, ink.electron)
  path(d, [279, 261, 572, 261], ink.electron, flow, 6)
  path(d, [279, 425, 572, 425], ink.electron, flow, 6)
  card(d, 573, 199, 233, 116, 'Operand A · rs1', x11, ink.blue)
  card(d, 573, 364, 233, 116, 'Operand B · rs2', x10, ink.blue)
  d.setLineDash([7, 7])
  d.box(65, 350, 228, 145, null, ink.pink, 20, 3)
  d.setLineDash([])
  d.text('Future write port · rd = x10', 450, 536, 30, ink.pink)
  foot(d, 'Each operand carries 32 bits · high bits are zero', ink.muted)
}

function execute(d, f, s) {
  title(d, 'Execute ADD', 'The upper 28 bits are all zero.')
  const a = s.swap ? 5 : 3, b = s.swap ? 3 : 5
  const step = s.ripple ?? (s.replayAt === null ? carryStep(f.p * 21, s.delay) : f.reduced ? 4 : carryStep(f.clock - s.replayAt, s.delay))
  ripple(d, a, b, step, 0, true)
  foot(d, step >= 4 ? 'Tick 3 · result bus reads 8' : 'Tick 3 · the new result is settling', ink.clock)
  if (s.replayAt !== null && step < 4 && !f.reduced) f.animate()
}

function writeback(d, f, s) {
  title(d, 'Write the answer back', 'The destination captures the result on the fourth edge.')
  const enabled = s.write ?? true
  const after = s.writeEdge ?? f.p > .61
  const oldValue = s.swap ? 3 : 5
  const value = enabled && after ? 8 : oldValue
  card(d, 79, 226, 200, 117, 'ADD result', '8', ink.one)
  const flow = beat(f, .17, .84)
  path(d, [279, 285, 623, 285], enabled && after ? ink.pink : ink.one, flow, 7)
  card(d, 624, 226, 200, 117, 'Register x10', value, ink.pink)
  d.box(354, 230, 192, 109, panel, ink.one, 16)
  d.text('Write selector', 450, 285, 27, ink.light)
  d.line(450, 339, 450, 391, edge, 4)
  d.text('Data memory idle', 450, 413, 28, ink.muted)
  d.line(721, 342, 721, 388, enabled ? ink.clock : edge, 5)
  d.text(enabled ? 'Write on' : 'Write off', 721, 413, 29, enabled ? ink.clock : ink.muted)
  d.text('Operands x11, x10 · ALU ADD', 450, 479, 28, ink.light)
  d.text('Branch 0 · Data read 0 · Store 0', 450, 525, 28, ink.muted)
  foot(d, after ? `After tick 4 · x10 = ${value}` : `Before tick 4 · x10 still holds ${oldValue}`, ink.clock)
}

const phaseNames = ['Fetch', 'Decode', 'Execute', 'Write']
const phaseColors = [ink.blue, ink.electron, ink.one, ink.pink]
function pipeline(d, f, s) {
  title(d, 'Let jobs overlap', 'Later instructions can start while earlier ones finish.')
  const wait = s.dependency ?? f.p > .57
  const slots = Math.min(7, Math.floor(f.p * 7) + 2)
  const spacing = 99, start = 158
  for (let i = 0; i < 7; i++) d.text(i + 1, start + 45 + i * spacing, 200, 26, ink.muted)
  for (let j = 0; j < 3; j++) {
    const y = 235 + j * 103
    d.text(`Job ${j + 1}`, 94, y + 30, 27, ink.light)
    for (let i = 0; i < 4; i++) {
      const shift = j === 1 && wait && i > 0 ? 1 : 0
      const x = start + (j + i + shift) * spacing
      if (j + i + shift >= slots && s.dependency === null) continue
      if (j === 1 && wait && i === 1) {
        d.box(x - spacing, y, 91, 63, '#40331d', ink.clock, 10)
        d.text('Wait', x - spacing + 45, y + 32, 26, ink.clock)
      }
      const color = phaseColors[i]
      d.box(x, y, 91, 63, panel, color, 10)
      d.text(phaseNames[i], x + 45, y + 32, 25, color)
    }
  }
  foot(d, wait ? 'Job 2 waits for a value from Job 1' : 'New work enters while older work moves ahead', ink.accent)
}

function layout(d, f, s) {
  title(d, 'Give the wires a footprint', 'We move from a running diagram to a physical design.')
  const amount = s.scope ?? beat(f, .13, .87)
  d.box(143, 206, 614, 321, '#102929', '#406767', 22, 4)
  for (let i = 0; i < 14; i++) d.line(184 + i * 40, 225, 184 + i * 40, 508, '#3e7271', 1)
  for (let i = 0; i < 8; i++) d.line(156, 246 + i * 36, 744, 246 + i * 36, '#3e7271', 1)
  d.save()
  d.globalAlpha = 1 - amount * .83
  path(d, [188, 341, 289, 341, 289, 392, 402, 392, 402, 342, 515, 342, 515, 306, 680, 306], ink.one, beat(f, .07, .78), 7)
  for (let i = 0; i < 4; i++) {
    const x = 260 + i * 114
    d.box(x, 374 - i % 2 * 51, 67, 36, panel, ink.one, 6)
  }
  d.restore()
  const mx = 259 + amount * 385
  d.dot(mx, 374, 78, '#113440', ink.electron, 5)
  d.line(mx + 56, 430, mx + 103, 481, ink.electron, 7)
  d.text('Silicon', mx, 374, 28, ink.light)
  foot(d, 'Design view · clock paused', ink.clock)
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
