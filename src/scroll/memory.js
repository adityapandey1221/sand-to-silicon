import { diagram, ink } from './diagram.js'
import { beat, bits, clamp, control, dark, edge, group, listeners, locator, panel, path, slider, toggleText } from './circuit-study.js'

const wireOff = '#6f92b5'
const lv = n => (n ? ink.one : wireOff)

const feedback = [
  [634, 248, 686, 248, 686, 304, 326, 384, 326, 446, 462, 446],
  [634, 424, 720, 424, 720, 368, 286, 288, 286, 272, 462, 272]
]
const firstRows = [0, 4, 8, 3]
const rowY = [204, 298, 392, 486]
const addresses = ['00', '01', '10', '11']
const wave = [68, 456, 166, 456, 166, 372, 264, 372, 264, 456, 362, 456, 362, 372, 460, 372, 460, 456, 558, 456, 558, 372, 656, 372, 656, 456, 754, 456, 754, 372, 834, 372]

export const captions = {
  '09.05': 'As the clock rises, the Master latch locks in the input while the Slave opens to show it—so later changes to D are ignored until the next rising edge (provided D stays steady during setup and hold).'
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

function bitWord(d, x, y, n, width = 8, step = 56, size = 49) {
  for (let i = 0; i < width; i++) {
    bitBox(d, x + i * step, y, n === null ? null : (n >>> (width - i - 1)) & 1, size)
  }
}

function infoCard(d, x, y, w, h, label, value, color = ink.one, sub = '') {
  d.box(x, y, w, h, panel, color, 18, 3)
  d.text(label, x + w / 2, y + 32, 27, ink.light, 'center', 700)
  d.text(value, x + w / 2, y + (sub ? h * .57 : h * .68), sub ? 34 : 38, color, 'center', 700)
  if (sub) d.text(sub, x + w / 2, y + h - 22, 22, '#c6d7e9', 'center', 600)
}

function latch(d, f, s, q) {
  const setAction = f.i === 1
  const demo = f.p > .24 && f.p < .53
  const pulse = s.pulse && s.pulseAt !== null && f.clock - s.pulseAt < .6 && !f.reduced
  const r = pulse && s.pulse === 'reset' ? 1 : 0
  const set = pulse && s.pulse === 'set' || setAction && demo && s.q === null ? 1 : 0
  const wiring = f.i === 0 ? beat(f, .13, .86) : beat(f, .16, .81)
  header(d, setAction ? 'Let go and keep the one' : 'Send the answer back', setAction ? 'Set and Reset are brief, separate pulses.' : 'Each NOR output feeds back into the other gate.')

  // Clear source badge well below subtitle
  d.box(58, 152, 290, 44, '#132234', '#557594', 10, 2)
  d.text('From the eights wire:', 178, 174, 23, '#c6d7e9', 'center', 600)
  bitBox(d, 318, 174, 1, 34)

  d.text('Reset', 106, 248, 30, ink.light, 'center', 700)
  d.text('Set', 106, 424, 30, ink.light, 'center', 700)
  bitBox(d, 198, 248, r, 52)
  bitBox(d, 198, 424, set, 52)
  d.wire([224, 248, 396, 248, 396, 224, 462, 224], lv(r), 5.5)
  d.wire([224, 424, 404, 424, 404, 400, 462, 400], lv(set), 5.5)

  d.save()
  d.globalAlpha = f.i === 0 ? .35 + wiring * .65 : 1
  path(d, feedback[0], s.trace === 0 ? ink.clock : lv(q), s.trace === 1 ? null : wiring, 6)
  path(d, feedback[1], s.trace === 1 ? ink.clock : lv(1 - q), s.trace === 0 ? null : wiring, 6)
  d.restore()

  d.box(462, 200, 172, 96, panel, lv(q), 18, 3.5)
  d.box(462, 376, 172, 96, panel, lv(1 - q), 18, 3.5)
  d.text('NOR', 548, 248, 34, ink.light, 'center', 700)
  d.text('NOR', 548, 424, 34, ink.light, 'center', 700)
  d.line(634, 248, 768, 248, lv(q), 6)
  d.line(634, 424, 768, 424, lv(1 - q), 6)
  d.dot(686, 248, 8, lv(q))
  d.dot(720, 424, 8, lv(1 - q))
  bitBox(d, 800, 248, q, 56)
  bitBox(d, 800, 424, 1 - q, 56)
  d.text('Q', 800, 194, 32, ink.light, 'center', 700)
  d.text('Opposite', 800, 370, 28, ink.light, 'center', 700)

  // Concrete feedback explanation banner so beginners trace why the loop remembers
  d.box(112, 514, 676, 56, '#132335', '#557594', 12, 2.5)
  d.text(`Loop: Q = ${q} holds lower NOR at ${1 - q}  ·  ${1 - q} lets upper NOR stay ${q}`, 450, 542, 25, ink.light, 'center', 600)

  footer(d, r ? 'Reset drives Q low' : set ? 'Set drives Q high' : `Set = 0 · Reset = 0 · Q holds ${q}`, ink.accent)
  if (pulse) f.animate()
}

function enabledLatch(d, f, s) {
  header(d, 'Let data in for a while', 'The enable opens a level-sensitive D latch.')
  const time = s.dataTime ?? f.p
  const enable = s.enableLatch ?? (time >= .27 && time < .72)
  const input = s.data ?? (time >= .46 && time < .87 ? 1 : 0)
  const q = s.savedLatch ?? (time >= .46 ? 1 : 0)
  const carry = enable ? input : q

  infoCard(d, 64, 186, 176, 126, 'Data D', input, lv(input))
  infoCard(d, 336, 168, 228, 162, 'D latch', enable ? 'OPEN' : 'HOLD', enable ? ink.clock : '#6e90b3', enable ? 'follows D' : `keeps ${carry}`)
  infoCard(d, 660, 186, 176, 126, 'Saved Q', carry, lv(carry))

  d.arrow(240, 248, 334, 248, enable ? lv(input) : wireOff, 6)
  d.arrow(564, 248, 658, 248, lv(carry), 6)
  d.wire([450, 330, 450, 376, 336, 376], enable ? ink.clock : wireOff, 6)
  d.text('Enable', 268, 376, 30, enable ? ink.clock : ink.light, 'center', 700)

  // Clear timeline showing Enable window + D + Q
  const x0 = 158, w = 682
  d.box(x0, 418, w, 152, '#0b1623', '#4f7090', 12, 2.5)
  const openX1 = x0 + w * .27, openX2 = x0 + w * .72
  d.box(openX1, 420, openX2 - openX1, 148, '#3f361c', null, 4)
  d.text('Enable OPEN', (openX1 + openX2) / 2, 442, 24, ink.clock, 'center', 700)

  // D waveform (high .46..87)
  const dOn = x0 + w * .46, dOff = x0 + w * .87
  d.text('D', 126, 488, 28, ink.electron, 'center', 700)
  d.wire([x0 + 8, 502, dOn, 502, dOn, 470, dOff, 470, dOff, 502, x0 + w - 8, 502], ink.electron, 4.5)

  // Q waveform (rises at .46 while open, stays high after .72!)
  d.text('Q', 126, 542, 28, ink.one, 'center', 700)
  d.wire([x0 + 8, 556, dOn, 556, dOn, 524, x0 + w - 8, 524], ink.one, 5)

  const cursor = x0 + w * time
  d.line(cursor, 410, cursor, 578, ink.light, 4)
  footer(d, enable ? 'Enable open · Q follows D' : `Enable closed · Q holds ${carry} even if D changes`, enable ? ink.clock : ink.accent)
}

function rhythm(d, f, s) {
  header(d, 'Give the work a common beat', 'A rising edge begins when the clock jumps from low to high.')
  const t = (s.tempo === null ? f.p * 3.85 : f.clock * s.tempo) % 4
  const swing = Math.cos(t * Math.PI) * .55
  d.box(292, 154, 316, 166, '#0b1623', '#557594', 22, 3)
  d.line(450, 176, 450 + Math.sin(swing) * 96, 176 + Math.cos(swing) * 96, ink.clock, 6)
  d.dot(450, 176, 9, ink.clock)
  d.dot(450 + Math.sin(swing) * 96, 176 + Math.cos(swing) * 96, 16, ink.clock)
  d.wire(wave, ink.clock, 6.5)
  for (let n = 0; n < 4; n++) {
    const x = 166 + n * 196
    d.line(x, 470, x, 506, ink.clock, 4)
    d.text('↑', x, 344, 30, ink.clock, 'center', 700)
    if (Math.floor(t) === n) d.glow(x, 372, 46, ink.clock)
  }
  d.line(166, 542, 362, 542, '#c6d7e9', 4)
  d.line(166, 530, 166, 554, '#c6d7e9', 4)
  d.line(362, 530, 362, 554, '#c6d7e9', 4)
  d.text('1 cycle', 264, 576, 30, ink.light, 'center', 700)
  d.text('Each ↑ arrow marks a rising edge', 626, 558, 29, ink.light, 'center', 600)
  if (s.tempo !== null && !f.reduced) f.animate()
}

function flipFlop(d, f, s) {
  header(d, 'Catch the rising edge', 'Master and Slave open on opposite halves of the clock.')
  const phase = s.change === null ? f.p : 1
  const passed = phase > .51
  const change = s.change ?? 28
  const stable = change < 45 || change > 55
  const captured = stable ? (change < 45 ? 1 : 0) : null

  // Input D changes BEFORE edge (at `change`) and drops back to 0 AFTER edge (at 76%)
  const afterDrop = 76
  const dNow = !passed ? (change < 45 ? 1 : 0) : 0
  const mNow = passed ? captured : dNow
  const qNow = passed ? captured : 0

  // Top section: D -> Master latch -> Slave latch -> Q
  bitBox(d, 74, 224, dNow, 54)
  d.text('D', 74, 174, 30, ink.electron, 'center', 700)
  d.arrow(104, 224, 152, 224, passed ? wireOff : lv(dNow), 5.5)

  const masterOpen = !passed
  const slaveOpen = passed
  infoCard(d, 156, 158, 246, 134, 'Master latch', masterOpen ? 'OPEN' : 'LOCKED', masterOpen ? ink.clock : '#6e90b3', masterOpen ? `tracks D = ${mNow}` : `holds M = ${mNow ?? '?'}`)
  d.arrow(402, 224, 492, 224, slaveOpen ? lv(mNow === 1 ? 1 : 0) : wireOff, 6)
  d.text(`M=${mNow ?? '?'}`, 447, 198, 24, '#dce8f5', 'center', 700)

  infoCard(d, 496, 158, 246, 134, 'Slave latch', slaveOpen ? 'OPEN' : 'LOCKED', slaveOpen ? ink.clock : '#6e90b3', slaveOpen ? `outputs Q = ${qNow ?? '?'}` : `holds old Q = ${qNow}`)
  d.arrow(742, 224, 790, 224, lv(qNow === 1 ? 1 : 0), 5.5)

  bitBox(d, 824, 224, qNow, 54)
  d.text('Q', 824, 174, 30, ink.one, 'center', 700)

  // Bottom section: Aligned 3-track timing diagram showing D changing BEFORE & AFTER rising edge
  const x0 = 152, w = 688, edgeX = x0 + w * .5
  d.box(x0, 314, w, 274, '#0b1623', '#4f7090', 14, 2.5)

  // Setup/Hold zone around rising edge
  d.box(edgeX - 36, 316, 72, 270, '#4a3d20', null, 4)
  d.save()
  d.setLineDash([6, 6])
  d.line(edgeX, 316, edgeX, 586, ink.clock, 3.5)
  d.restore()
  d.text('Setup · Hold', edgeX, 336, 22, ink.clock, 'center', 700)

  // Row 1: Clock
  d.text('Clock', 90, 384, 27, ink.clock, 'center', 700)
  d.wire([x0 + 12, 404, edgeX, 404, edgeX, 362, x0 + w - 12, 362], ink.clock, 5.5)
  d.glow(edgeX, 382, 28, ink.clock)
  d.text('↑ rising edge', edgeX + 94, 384, 24, ink.clock, 'center', 700)

  // Row 2: Input D (changes BEFORE edge at `marker`, AND drops back to 0 AFTER edge at `dropX`)
  const marker = x0 + w * (change / 100)
  const dropX = x0 + w * (afterDrop / 100)
  d.text('Input D', 90, 464, 27, ink.electron, 'center', 700)
  if (change < afterDrop - 6) {
    d.wire([x0 + 12, 486, marker, 486, marker, 444, dropX, 444, dropX, 486, x0 + w - 12, 486], ink.electron, 5.5)
    d.dot(marker, 444, 8, ink.electron)
    d.text(change < 45 ? 'D→1 before' : 'D→1 late', Math.max(x0 + 78, Math.min(edgeX - 66, marker - 10)), 428, 22, ink.electron, 'center', 700)
    d.dot(dropX, 486, 8, '#ff97b4')
    d.text('D→0 after (ignored)', dropX + 12, 428, 22, '#ff97b4', 'center', 700)
  } else {
    d.wire([x0 + 12, 486, marker, 486, marker, 444, x0 + w - 12, 444], ink.electron, 5.5)
    d.dot(marker, 444, 8, ink.electron)
    d.text('D→1 after edge', Math.min(x0 + w - 92, marker), 428, 22, '#ff97b4', 'center', 700)
  }

  // Row 3: Output Q (updates ONLY at rising edge, stays fixed even when D drops after!)
  d.text('Output Q', 90, 546, 27, ink.one, 'center', 700)
  if (captured === 1) {
    d.wire([x0 + 12, 566, edgeX + 12, 566, edgeX + 12, 526, x0 + w - 12, 526], ink.one, 6)
    d.text('Q stays 1!', dropX + 12, 554, 24, ink.one, 'center', 700)
  } else if (captured === 0) {
    d.wire([x0 + 12, 566, x0 + w - 12, 566], wireOff, 5.5)
    d.text('Q stays 0', dropX + 12, 546, 24, '#c6d7e9', 'center', 700)
  } else {
    d.wire([x0 + 12, 566, edgeX, 566], wireOff, 5.5)
    d.box(edgeX + 4, 524, x0 + w - edgeX - 18, 44, '#473619', ink.clock, 6, 2.5)
    d.text('Uncertain (metastable)', (edgeX + x0 + w) / 2, 546, 23, ink.clock, 'center', 700)
  }

  // Live time cursor showing current phase
  const curX = passed ? x0 + w * .88 : x0 + w * .38
  d.line(curX, 316, curX, 586, '#ffffffcc', 3)

  footer(d, !passed
    ? 'Before edge: Master follows D · Slave holds old Q'
    : captured === null
      ? 'D changed near edge · Q may be uncertain'
      : `After edge: Master locks ${captured} · Slave holds Q = ${captured}`,
    captured === null ? ink.clock : ink.accent)
}

function register(d, f, s) {
  header(d, 'Catch eight bits together', 'Eight flip-flops share one clock and write enable.')
  const unplugged = f.p > .76
  const actual = s.savedWord ?? (f.p > .56 ? 8 : 0)
  const enable = s.writeEnable ?? true
  const clock = beat(f, .31, .57)

  d.text('Input', 36, 204, 30, '#c6d7e9', 'left', 700)
  d.text('Clock', 36, 430, 30, ink.clock, 'left', 700)
  d.text('Stored', 36, 520, 30, ink.light, 'left', 700)

  const x0 = 196, step = 88
  bitWord(d, x0, 204, unplugged ? null : 8, 8, step, 64)

  for (let i = 0; i < 8; i++) {
    const x = x0 + i * step
    const bitOn = i === 4 && actual === 8
    const outColor = bitOn ? ink.one : wireOff
    const inColor = unplugged ? wireOff : i === 4 ? ink.one : wireOff
    d.line(x, 236, x, 304, inColor, 5)
    d.line(x, 374, x, 488, outColor, 5)
    d.line(x - 22, 374, x - 22, 430, enable ? ink.clock : wireOff, 4)
    d.box(x - 32, 304, 64, 70, panel, bitOn ? ink.one : '#6588ab', 12, 3)
    d.text('D', x + 4, 338, 32, ink.light, 'center', 700)
    // Rising-edge clock triangle inside flip-flop
    d.wire([x - 30, 356, x - 18, 362, x - 30, 368], enable ? ink.clock : wireOff, 3)
    d.dot(x - 22, 430, 6, enable ? ink.clock : wireOff)
  }

  path(d, [132, 430, x0 + 7 * step + 10, 430], enable ? ink.clock : wireOff, clock, 6)
  bitWord(d, x0, 520, actual, 8, step, 64)

  footer(d, unplugged ? `Adder unplugged · register still holds ${bits(actual, 8)} (8)` : enable ? 'Write enabled · catches all 8 bits on the rising edge' : 'Write disabled · register holds its word', ink.accent)
}

function addressed(d, f, s) {
  const jump = f.i === 7
  const row = s.row ?? (jump ? f.p < .33 ? 3 : f.p < .67 ? 0 : 2 : 2)
  const selected = rowY[row]
  header(d, jump ? 'Go straight to the row' : 'Give each row an address', jump ? 'RAM selects a row directly from its address.' : 'Two address bits pick one of four 8-bit rows.')
  const motion = beat(f, .08, .77)

  d.box(38, 174, 212, 114, panel, ink.accent, 16, 3)
  d.text('Address', 144, 206, 29, '#c6d7e9', 'center', 700)
  d.text(addresses[row], 144, 254, 42, ink.accent, 'center', 700)

  d.box(58, 326, 172, 82, panel, '#6588ab', 14, 3)
  d.text('Decoder', 144, 368, 30, ink.light, 'center', 700)
  d.line(144, 288, 144, 326, ink.accent, 5)

  // Draw all 4 decoder wires (inactive bright slate, active glowing amber)
  for (let i = 0; i < 4; i++) {
    if (i !== row) d.wire([230, 368, 268, 368, 268, rowY[i], 304, rowY[i]], wireOff, 4)
  }
  path(d, [230, 368, 268, 368, 268, selected, 304, selected], ink.accent, motion, 6.5)

  for (let i = 0; i < 4; i++) {
    const y = rowY[i], active = i === row
    d.box(304, y - 37, 558, 74, active ? '#252b34' : '#0c1724', active ? ink.accent : '#5a7b9c', 12, 3)
    d.text(addresses[i], 348, y + 1, 32, active ? ink.accent : '#c6d7e9', 'center', 700)
    bitWord(d, 418, y, s.rows[i], 8, 57, 49)
  }
  footer(d, `Row ${addresses[row]}  ·  ${bits(s.rows[row], 8)}  ·  value ${s.rows[row]}`, ink.accent)
}

const sramCrossA = [568, 264, 622, 264, 622, 356, 294, 420, 294, 448, 332, 448]
const sramCrossB = [568, 448, 652, 448, 652, 356, 264, 298, 264, 264, 332, 264]
function sram(d, f, s) {
  header(d, 'Inside a static RAM cell', 'Two inverters keep opposite voltages while powered.')
  const selected = s.sram ?? f.p > .51
  const switchColor = selected ? ink.clock : wireOff
  d.text('Bit line', 114, 166, 28, '#c6d7e9', 'center', 700)
  d.text('Opposite bit line', 762, 166, 28, '#c6d7e9', 'center', 700)
  d.line(114, 198, 114, 498, selected ? ink.one : wireOff, 6)
  d.line(784, 198, 784, 498, wireOff, 6)

  d.wire(sramCrossA, ink.one, 6)
  d.wire(sramCrossB, wireOff, 5.5)

  d.box(332, 226, 236, 76, panel, ink.one, 16, 3.5)
  d.box(332, 410, 236, 76, panel, '#6588ab', 16, 3.5)
  d.text('Inverter', 450, 264, 33, ink.light, 'center', 700)
  d.text('Inverter', 450, 448, 33, ink.light, 'center', 700)

  d.line(114, 356, 174, 356, lv(selected), 6)
  d.wire([216, 356, 234, 356, 234, 200, 622, 200, 622, 264], ink.one, 6)
  d.line(652, 356, 684, 356, wireOff, 5.5)
  d.line(726, 356, 784, 356, wireOff, 5.5)

  // Access switches
  d.line(174, 356, 212, selected ? 356 : 334, switchColor, 6)
  d.line(684, 356, 722, selected ? 356 : 334, switchColor, 6)
  d.dot(174, 356, 7, switchColor)
  d.dot(216, 356, 7, switchColor)
  d.dot(684, 356, 7, switchColor)
  d.dot(726, 356, 7, switchColor)
  d.dot(622, 264, 8, ink.one)
  d.dot(652, 356, 8, wireOff)

  // Clear stored bit badges
  bitBox(d, 622, 216, 1, 38)
  bitBox(d, 264, 316, 0, 38)

  d.wire([195, 372, 195, 526, 705, 526, 705, 372], switchColor, 5)
  d.text('Word line opens both access switches', 450, 562, 29, selected ? ink.clock : '#c6d7e9', 'center', 700)
  footer(d, selected ? 'Sense the difference across the bit-line pair' : '6 transistors · 4 in the two inverters, 2 for access', ink.accent)
}

function dram(d, f, s) {
  header(d, 'Store the bit as charge', 'One access switch and one capacitor make a DRAM cell.')
  const elapsed = s.refreshAt == null ? f.p * 6 : f.reduced && s.paused ? 4 : Math.max(0, f.clock - s.refreshAt)
  const period = s.paused ? elapsed : elapsed % 3
  const charge = clamp(1 - period / 4.2)
  const valid = charge > .34
  const color = valid ? ink.electron : ink.clock

  d.text('Bit line', 142, 184, 31, ink.blue, 'center', 700)
  d.text('Word line', 344, 184, 31, ink.clock, 'center', 700)
  d.line(142, 216, 142, 526, ink.blue, 6.5)
  d.line(142, 360, 290, 360, ink.blue, 6.5)
  d.line(344, 216, 344, 314, ink.clock, 6)
  d.box(290, 314, 108, 92, panel, ink.clock, 16, 3.5)
  d.text('Switch', 344, 360, 29, ink.light, 'center', 700)
  d.wire([398, 360, 506, 360, 506, 404], color, 6)
  d.line(454, 404, 558, 404, color, 8)
  d.line(454, 434, 558, 434, '#9ab5cf', 8)
  d.line(506, 434, 506, 492, '#9ab5cf', 6)
  d.line(476, 492, 536, 492, '#9ab5cf', 5)
  d.text('Capacitor', 506, 536, 30, ink.light, 'center', 700)

  // Charge gauge with explicit threshold marker
  d.box(694, 250, 118, 240, '#0b1623', '#6588ab', 14, 3)
  if (charge > 0) {
    const h = 212 * charge
    d.box(708, 476 - h, 90, h, '#174e5e', color, 8, 2.5)
    d.glow(753, 474 - h, 52, color)
  }
  const threshY = 476 - 212 * .34
  d.save()
  d.setLineDash([6, 5])
  d.line(684, threshY, 822, threshY, '#ffb761', 3)
  d.restore()
  d.text('1/0 min', 676, threshY + 1, 22, '#ffc982', 'right', 700)

  d.text('Charge', 753, 214, 31, ink.light, 'center', 700)
  d.text(valid ? '1' : '?', 753, 538, 44, color, 'center', 700)
  footer(d, s.paused ? valid ? 'Refresh paused · charge is leaking' : 'Refresh paused · reading is uncertain' : 'Refresh restores the charge · compressed time', color)
  if (s.refreshAt !== null && (!s.paused || charge > 0) && !f.reduced) f.animate()
}

const shelves = [
  ['CPU', 56, 134, ink.clock, 'core'],
  ['L1', 214, 124, ink.one, 'fastest'],
  ['L2', 362, 124, ink.one, 'near'],
  ['Shared L3', 510, 166, ink.blue, 'larger'],
  ['RAM', 700, 144, '#9ab5cf', 'main']
]
function cache(d, f, s) {
  const address = s.request ?? 2
  const hit = s.hit ?? (f.p >= .45)
  const end = hit ? 276 : 772
  const progress = s.requestAt == null ? beat(f, .09, .90) : clamp((f.clock - s.requestAt) / (hit ? .7 : 1.4))
  header(d, 'Keep copies close by', 'A nearby cache answers a repeated request without waiting on RAM.')
  d.text(`Read address ${addresses[address]}`, 450, 198, 36, ink.light, 'center', 700)

  // Base horizontal bus line in bright inactive slate
  d.line(123, 422, 772, 422, wireOff, 6)

  for (const [name, x, width, color, sub] of shelves) {
    const active = name === 'CPU' || (hit ? name === 'L1' : name === 'RAM')
    d.box(x, 256, width, 114, panel, active ? color : '#557594', 16, 3.5)
    d.text(name, x + width / 2, 302, 31, active ? color : '#c6d7e9', 'center', 700)
    d.text(sub, x + width / 2, 342, 22, '#9eb7d0', 'center', 600)
    d.line(x + width / 2, 370, x + width / 2, 422, active ? color : wireOff, 5)
  }
  path(d, [123, 422, end, 422], hit ? ink.one : ink.blue, progress, 7.5)
  d.box(176, 476, 548, 66, '#132335', hit ? ink.accent : ink.blue, 14, 3)
  d.text(hit ? 'Cache hit · copy found in L1' : 'Cache miss · fetch from RAM', 450, 509, 34, hit ? ink.accent : ink.blue, 'center', 700)
  footer(d, 'Example hierarchy · paths and timings vary', '#c6d7e9')
  if (s.requestAt !== null && progress < 1 && !f.reduced) f.animate()
}

export function create(ctx) {
  return diagram(ctx, {
    html: [
      control('trace', 'Trace next return'), control('set', 'Set'), control('reset-latch', 'Reset latch'),
      slider('data-time', 'Data position', 0, 100, 0), control('data', 'Flip D'), control('enable-latch', 'Toggle enable'),
      slider('tempo', 'Tempo', .35, 3, 1, .05), slider('change', 'Data edge', 0, 100, 28),
      control('write-enable', 'Write enable on'), control('write', 'Pulse Write'),
      slider('row', 'Address', 0, 3, 2), control('store', 'Write 8 here'), control('sram', 'Toggle word line'),
      control('refresh', 'Pause refresh'), control('cache-repeat', 'Request this row'), control('cache-miss', 'Choose another row')
    ].join(''),
    setup(root, s, redraw) {
      const nodes = root.querySelectorAll('input, button')
      s.nodes = Object.fromEntries(Array.from(nodes, node => [Object.keys(node.dataset)[0], node]))
      const pulse = (name, q) => {
        s.q = q
        s.pulse = name
        s.pulseAt = s.clock
      }
      const request = address => {
        s.request = address
        s.hit = s.cached === address
        s.cached = address
        s.requestAt = s.clock
      }
      listeners(root, redraw, {
        trace: () => { s.trace = s.trace === 0 ? 1 : 0 },
        set: () => pulse('set', 1),
        'reset-latch': () => pulse('reset', 0),
        'data-time': node => { s.dataTime = +node.value / 100 },
        data: () => {
          s.data = 1 - s.currentData
          if (s.currentEnable) s.savedLatch = s.data
        },
        'enable-latch': node => {
          s.enableLatch = !s.currentEnable
          s.savedLatch = s.currentEnable ? s.currentData : s.enableLatch ? s.currentData : s.savedLatch
          toggleText(node, s.enableLatch ? 'Enable on' : 'Enable off', s.enableLatch)
        },
        tempo: node => { s.tempo = +node.value },
        change: node => { s.change = +node.value },
        'write-enable': node => {
          s.writeEnable = !(s.writeEnable ?? true)
          toggleText(node, s.writeEnable ? 'Write enable on' : 'Write enable off', s.writeEnable)
        },
        write: () => { s.savedWord = (s.writeEnable ?? true) ? 8 : s.savedWord ?? (s.p > .56 ? 8 : 0) },
        row: node => { s.row = +node.value },
        store: () => { s.rows[s.activeRow] = 8 },
        sram: () => { s.sram = !(s.sram ?? s.p > .51) },
        refresh: node => {
          s.paused = !s.paused
          s.refreshAt = s.clock
          toggleText(node, s.paused ? 'Resume refresh' : 'Pause refresh', s.paused)
        },
        'cache-repeat': () => request(s.request ?? 2),
        'cache-miss': () => request(((s.request ?? 2) + 1) % 4)
      })
    },
    reset(s) {
      Object.assign(s, { trace: null, q: null, pulse: null, pulseAt: null, dataTime: null, data: null, enableLatch: null, savedLatch: null, tempo: null, change: null, writeEnable: null, savedWord: null, row: null, rows: [...firstRows], activeRow: 2, sram: null, paused: false, refreshAt: null, request: null, cached: null, hit: null, requestAt: null })
      s.nodes.dataTime.value = 0
      s.nodes.tempo.value = 1
      s.nodes.change.value = 28
      s.nodes.row.value = 2
      toggleText(s.nodes.enableLatch, 'Toggle enable', false)
      toggleText(s.nodes.writeEnable, 'Write enable on', true)
      toggleText(s.nodes.refresh, 'Pause refresh', false)
    },
    draw(d, s, f) {
      const { i, p, clock } = f
      s.clock = clock
      s.p = p
      locator(d)
      f.unit(i === 3 || i === 4 ? '1 cycle · diagram' : i === 5 ? '8 bits · diagram' : i === 6 || i === 7 || i === 10 ? '1 row · diagram' : '1 bit · diagram')
      group(f, i === 0, ['trace'])
      group(f, i === 1, ['set', 'reset-latch'])
      group(f, i === 2, ['data-time-wrap', 'data', 'enable-latch'])
      group(f, i === 3, ['tempo-wrap'])
      group(f, i === 4, ['change-wrap'])
      group(f, i === 5, ['write-enable', 'write'])
      group(f, i === 6 || i === 7, ['row-wrap'])
      group(f, i === 6, ['store'])
      group(f, i === 8, ['sram'])
      group(f, i === 9, ['refresh'])
      group(f, i === 10, ['cache-repeat', 'cache-miss'])
      if (i === 0 || i === 1) latch(d, f, s, s.q ?? (i === 0 || p > .24 ? 1 : 0))
      if (i === 2) {
        const time = s.dataTime ?? p
        s.currentData = s.data ?? (time >= .46 && time < .87 ? 1 : 0)
        s.currentEnable = s.enableLatch ?? (time >= .27 && time < .72)
        enabledLatch(d, f, s)
      }
      if (i === 3) rhythm(d, f, s)
      if (i === 4) flipFlop(d, f, s)
      if (i === 5) register(d, f, s)
      if (i === 6 || i === 7) {
        s.activeRow = s.row ?? (i === 6 ? 2 : p < .33 ? 3 : p < .67 ? 0 : 2)
        addressed(d, f, s)
      }
      if (i === 8) sram(d, f, s)
      if (i === 9) dram(d, f, s)
      if (i === 10) cache(d, f, s)
    }
  })
}
