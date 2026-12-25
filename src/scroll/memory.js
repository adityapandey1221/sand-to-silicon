import { diagram, ink } from './diagram.js'
import { beat, bit, bits, card, clamp, control, dark, edge, foot, group, level, listeners, locator, panel, path, slider, title, toggleText, word } from './circuit-study.js'

const feedback = [
  [634, 253, 680, 253, 680, 298, 333, 386, 333, 438, 466, 438],
  [634, 415, 714, 415, 714, 377, 294, 292, 294, 276, 466, 276]
]
const lineHigh = '#987544'
const firstRows = [0, 4, 8, 3]
const rowY = [259, 337, 415, 493]
const addresses = ['00', '01', '10', '11']
const wave = [74, 459, 169, 459, 169, 379, 265, 379, 265, 459, 361, 459, 361, 379, 457, 379, 457, 459, 553, 459, 553, 379, 649, 379, 649, 459, 745, 459, 745, 379, 826, 379]

function latch(d, f, s, q) {
  const setAction = f.i === 1
  const demo = f.p > .24 && f.p < .53
  const pulse = s.pulse && s.pulseAt !== null && f.clock - s.pulseAt < .6 && !f.reduced
  const r = pulse && s.pulse === 'reset' ? 1 : 0
  const set = pulse && s.pulse === 'set' || setAction && demo && s.q === null ? 1 : 0
  const wiring = f.i === 0 ? beat(f, .13, .86) : beat(f, .16, .81)
  title(d, setAction ? 'Let go and keep the one' : 'Send the answer back', setAction ? 'Set and Reset are brief, separate pulses.' : 'Each NOR output becomes the other gate’s input.')
  d.text('From the eights wire', 186, 170, 26, ink.muted)
  bit(d, 186, 212, 1, 43)
  d.line(142, 212, 161, 212, ink.one, 4)
  d.text('Reset', 127, 284, 29, ink.light)
  d.text('Set', 127, 446, 29, ink.light)
  bit(d, 217, 253, r, 46)
  bit(d, 217, 415, set, 46)
  d.wire([240, 253, 395, 253, 395, 229, 466, 229], level(r), 5)
  d.wire([240, 415, 403, 415, 403, 392, 466, 392], level(set), 5)
  d.save()
  d.globalAlpha = f.i === 0 ? .22 + wiring * .78 : 1
  path(d, feedback[0], s.trace === 0 ? ink.clock : level(q), s.trace === 1 ? null : wiring)
  path(d, feedback[1], s.trace === 1 ? ink.clock : level(1 - q), s.trace === 0 ? null : wiring)
  d.restore()
  d.box(466, 207, 168, 92, panel, level(q), 18, 3)
  d.box(466, 369, 168, 92, panel, level(1 - q), 18, 3)
  d.text('NOR', 550, 253, 32, ink.light)
  d.text('NOR', 550, 415, 32, ink.light)
  d.line(634, 253, 773, 253, level(q), 5)
  d.line(634, 415, 773, 415, level(1 - q), 5)
  d.dot(680, 253, 7, level(q))
  d.dot(714, 415, 7, level(1 - q))
  bit(d, 798, 253, q, 50)
  bit(d, 798, 415, 1 - q, 50)
  d.text('Q', 798, 201, 31, ink.light)
  d.text('Opposite', 798, 363, 28, ink.light)
  foot(d, r ? 'Reset drives Q low' : set ? 'Set drives Q high' : `Set = 0 · Reset = 0 · Q holds ${q}`, ink.accent)
  if (pulse) f.animate()
}

function enabledLatch(d, f, s) {
  title(d, 'Let data in for a while', 'The enable opens a level-sensitive D latch.')
  const time = s.dataTime ?? f.p
  const enable = s.enableLatch ?? (time >= .27 && time < .72)
  const input = s.data ?? (time >= .46 && time < .87 ? 1 : 0)
  const q = s.savedLatch ?? (time >= .46 ? 1 : 0)
  const carry = enable ? input : q
  card(d, 78, 215, 165, 116, 'Data D', input, level(input))
  card(d, 341, 191, 215, 165, 'D latch', enable ? 'Open' : 'Hold', enable ? ink.clock : edge)
  card(d, 661, 215, 165, 116, 'Saved Q', carry, level(carry))
  d.arrow(243, 266, 340, 266, enable ? level(input) : ink.zero, 5)
  d.arrow(556, 266, 660, 266, level(carry), 5)
  d.wire([448, 356, 448, 409, 340, 409], enable ? ink.clock : ink.zero, 5)
  d.text('Enable', 275, 409, 29, ink.light)
  d.box(108, 462, 684, 54, dark, edge, 7)
  d.box(293, 463, 308, 52, '#433a1d', ink.clock, 5)
  d.text('Open interval', 447, 488, 27, ink.clock)
  const cursor = 108 + 684 * time
  d.line(cursor, 448, cursor, 531, ink.light, 4)
  foot(d, enable ? 'Open · Q follows D' : `Closed · Q holds ${carry}`, enable ? ink.clock : ink.accent)
}

function rhythm(d, f, s) {
  title(d, 'Give the work a common beat', 'A rising edge begins when the clock goes high.')
  const t = (s.tempo === null ? f.p * 3.85 : f.clock * s.tempo) % 4
  const swing = Math.cos(t * Math.PI) * .55
  d.box(296, 168, 308, 158, dark, edge, 23)
  d.line(450, 188, 450 + Math.sin(swing) * 91, 188 + Math.cos(swing) * 91, ink.clock, 5)
  d.dot(450, 188, 8, ink.clock)
  d.dot(450 + Math.sin(swing) * 91, 188 + Math.cos(swing) * 91, 14, ink.clock)
  d.wire(wave, ink.clock, 6)
  for (let n = 0; n < 4; n++) {
    const x = 169 + n * 192
    d.line(x, 472, x, 502, ink.clock, 3)
    if (Math.floor(t) === n) d.glow(x, 379, 40, ink.clock)
  }
  d.line(169, 538, 361, 538, ink.muted, 3)
  d.line(169, 529, 169, 548, ink.muted, 3)
  d.line(361, 529, 361, 548, ink.muted, 3)
  d.text('1 cycle', 265, 569, 27, ink.light)
  d.text('Each mark is a rising edge', 610, 554, 29, ink.light)
  if (s.tempo !== null && !f.reduced) f.animate()
}

function flipFlop(d, f, s) {
  title(d, 'Catch the rising edge', 'Two latches open on opposite sides of the edge.')
  const phase = s.change === null ? f.p : 1
  const passed = phase > .51
  const change = s.change ?? 31
  const stable = change < 45 || change > 55
  const held = stable ? (change < 45 ? 1 : 0) : null
  const y = 476
  card(d, 126, 207, 267, 129, 'First latch', passed ? 'Closed' : 'Open', passed ? edge : ink.clock)
  card(d, 507, 207, 267, 129, 'Second latch', passed ? 'Open' : 'Closed', passed ? ink.clock : edge)
  d.arrow(394, 269, 505, 269, passed ? ink.clock : ink.zero, 5)
  d.box(409, 388, 82, 142, '#493d23', null, 5)
  d.wire([99, y, 450, y, 450, y - 65, 800, y - 65], ink.clock, 6)
  d.text('Setup', 355, 526, 27, ink.muted)
  d.text('Hold', 540, 526, 27, ink.muted)
  const marker = 99 + 702 * change / 100
  d.line(marker, 390, marker, 495, ink.blue, 4)
  d.dot(marker, 496, 8, ink.blue)
  d.text('Data changes', marker < 188 ? 188 : marker > 711 ? 711 : marker, 565, 27, ink.blue)
  foot(d, !passed ? 'Waiting for rising edge' : phase < .59 ? 'Q changes after a short delay' : held === null ? 'Change near edge · Q may be uncertain' : `Rising edge captures ${held}`, held === null ? ink.clock : ink.accent)
}

function register(d, f, s) {
  title(d, 'Catch eight bits together', 'Eight flip-flops share a clock and a write enable.')
  const unplugged = f.p > .76
  const actual = s.savedWord ?? (f.p > .56 ? 8 : 0)
  const enable = s.writeEnable ?? true
  const clock = beat(f, .31, .57)
  d.text('Input', 115, 210, 28, ink.muted)
  d.text('Stored', 115, 501, 28, ink.muted)
  word(d, 245, 217, unplugged ? null : 8, 8, 73)
  for (let i = 0; i < 8; i++) {
    const x = 245 + i * 73
    const color = i === 4 && actual === 8 ? ink.one : edge
    d.line(x, 247, x, 315, unplugged ? ink.zero : i === 4 ? ink.one : ink.zero, 4)
    d.line(x, 377, x, 473, color, 4)
    d.line(x - 20, 377, x - 20, 425, enable ? ink.clock : ink.zero, 3)
    d.box(x - 28, 315, 56, 62, panel, color, 11)
    d.text('D', x, 345, 28, ink.light)
    d.dot(x - 20, 425, 5, enable ? ink.clock : ink.zero)
  }
  path(d, [153, 425, 774, 425], enable ? ink.clock : ink.zero, clock, 5)
  d.text('Clock', 106, 425, 28, ink.clock)
  word(d, 245, 501, actual, 8, 73)
  foot(d, unplugged ? `Adder unplugged · register holds ${bits(actual, 8)}` : enable ? 'Write enabled at the next rising edge' : 'Write disabled · register holds its word', ink.accent)
}

function addressed(d, f, s) {
  const jump = f.i === 7
  const row = s.row ?? (jump ? f.p < .33 ? 3 : f.p < .67 ? 0 : 2 : 2)
  const selected = rowY[row]
  title(d, jump ? 'Go straight to the row' : 'Give each row an address', jump ? 'RAM selects a row directly from its address.' : 'Two address bits select one of four teaching rows.')
  const motion = beat(f, .08, .77)
  d.box(70, 197, 232, 99, panel, edge, 16)
  d.text('Address', 185, 225, 28, ink.muted)
  d.text(addresses[row], 185, 267, 36, ink.accent)
  d.text('Decoder', 185, 352, 29, ink.light)
  d.box(126, 316, 119, 74, null, edge, 13)
  d.line(185, 296, 185, 316, ink.accent, 4)
  path(d, [245, 352, 275, 352, 275, selected, 378, selected], ink.accent, motion, 6)
  for (let i = 0; i < 4; i++) {
    const y = rowY[i], active = i === row
    d.box(378, y - 29, 464, 58, active ? '#2c2928' : dark, active ? ink.accent : edge, 10)
    d.text(addresses[i], 420, y, 29, active ? ink.accent : ink.muted)
    word(d, 494, y, s.rows[i], 8, 44)
  }
  foot(d, `Row ${row} · ${bits(s.rows[row], 8)} · value ${s.rows[row]}`, ink.accent)
}

const sramCrossA = [562, 273, 616, 273, 616, 358, 296, 417, 296, 446, 338, 446]
const sramCrossB = [562, 446, 646, 446, 646, 358, 264, 311, 264, 273, 338, 273]
function sram(d, f, s) {
  title(d, 'Inside a static RAM cell', 'Two inverters keep opposite voltages while powered.')
  const selected = s.sram ?? f.p > .51
  const switchColor = selected ? ink.clock : ink.zero
  d.text('Bit line', 128, 182, 27, ink.muted)
  d.text('Opposite bit line', 762, 182, 27, ink.muted)
  d.line(128, 219, 128, 494, selected ? ink.one : ink.zero, 5)
  d.line(763, 219, 763, 494, ink.zero, 5)
  d.wire(sramCrossA, ink.one, 5)
  d.wire(sramCrossB, ink.zero, 5)
  d.box(338, 239, 224, 68, panel, ink.one, 15)
  d.box(338, 412, 224, 68, panel, edge, 15)
  d.text('Inverter', 450, 273, 31, ink.light)
  d.text('Inverter', 450, 446, 31, ink.light)
  d.line(128, 358, 177, 358, level(selected), 5)
  d.wire([217, 358, 235, 358, 235, 211, 616, 211, 616, 273], ink.one, 5)
  d.line(646, 358, 674, 358, ink.zero, 5)
  d.line(714, 358, 763, 358, ink.zero, 5)
  d.line(177, 358, 212, selected ? 358 : 339, switchColor, 5)
  d.line(674, 358, 709, selected ? 358 : 339, switchColor, 5)
  d.dot(177, 358, 6, switchColor)
  d.dot(217, 358, 6, switchColor)
  d.dot(674, 358, 6, switchColor)
  d.dot(714, 358, 6, switchColor)
  d.dot(616, 273, 7, ink.one)
  d.dot(646, 358, 7, ink.zero)
  d.wire([197, 370, 197, 522, 695, 522, 695, 370], switchColor, 4)
  d.text('Word line opens both access switches', 445, 556, 27, selected ? ink.clock : ink.muted)
  foot(d, selected ? 'Sense the difference across the wire pair' : '6 transistors · 4 in the inverters, 2 for access', ink.accent)
}

function dram(d, f, s) {
  title(d, 'Store the bit as charge', 'One access switch and one capacitor make a DRAM cell.')
  const elapsed = s.refreshAt == null ? f.p * 6 : f.reduced && s.paused ? 4 : Math.max(0, f.clock - s.refreshAt)
  const period = s.paused ? elapsed : elapsed % 3
  const charge = clamp(1 - period / 4.2)
  const valid = charge > .34
  const color = valid ? ink.electron : ink.clock
  d.text('Bit line', 160, 195, 30, ink.muted)
  d.text('Word line', 348, 195, 30, ink.clock)
  d.line(160, 231, 160, 515, ink.blue, 6)
  d.line(160, 364, 303, 364, ink.blue, 6)
  d.line(348, 229, 348, 322, ink.clock, 5)
  d.box(303, 322, 90, 83, panel, ink.clock, 15)
  d.text('Switch', 348, 364, 26, ink.light)
  d.wire([393, 364, 542, 364, 542, 405], color, 5)
  d.line(488, 405, 594, 405, color, 7)
  d.line(488, 430, 594, 430, ink.muted, 7)
  d.line(542, 430, 542, 486, ink.muted, 5)
  d.line(517, 486, 567, 486, ink.muted, 4)
  d.text('Capacitor', 542, 528, 28, ink.light)
  d.box(690, 266, 104, 225, dark, edge, 14)
  if (charge > 0) {
    d.box(702, 480 - 199 * charge, 80, 199 * charge, '#184d5c', color, 7)
    d.glow(742, 478 - 196 * charge, 50, color)
  }
  d.text('Charge', 742, 225, 30, ink.light)
  d.text(valid ? '1' : '?', 742, 534, 40, color)
  foot(d, s.paused ? valid ? 'Refresh paused · charge is leaking' : 'Refresh paused · reading is uncertain' : 'Refresh restores the charge · compressed time', color)
  if (s.refreshAt !== null && (!s.paused || charge > 0) && !f.reduced) f.animate()
}

const shelves = [
  ['CPU', 80, 137, ink.clock], ['L1', 239, 111, ink.one], ['L2', 371, 111, ink.one],
  ['Shared L3', 503, 147, ink.blue], ['RAM', 672, 145, ink.muted]
]
function cache(d, f, s) {
  const address = s.request ?? (f.p < .32 ? 2 : f.p < .64 ? 2 : 1)
  const hit = s.hit ?? (f.p >= .32 && f.p < .64)
  const end = hit ? 295 : 745
  const progress = s.requestAt == null ? beat(f, .09, .90) : clamp((f.clock - s.requestAt) / (hit ? .7 : 1.4))
  title(d, 'Keep copies close by', 'A nearby cache can answer a repeated request.')
  d.text(`Read address ${addresses[address]}`, 450, 208, 34, ink.light)
  for (const [name, x, width, color] of shelves) {
    const active = hit ? name === 'L1' : name === 'RAM'
    d.box(x, 270, width, 98, panel, active ? color : edge, 15, 3)
    d.text(name, x + width / 2, 319, 29, active ? color : ink.muted)
    d.line(x + width / 2, 368, x + width / 2, 411, active ? color : edge, 4)
  }
  path(d, [149, 411, end, 411], hit ? ink.one : ink.blue, progress, 7)
  d.text(hit ? 'Cache hit · copy found in L1' : 'Cache miss · fetch from RAM', 450, 505, 35, hit ? ink.accent : ink.blue)
  foot(d, 'Example hierarchy · paths and timings vary')
  if (s.requestAt !== null && progress < 1 && !f.reduced) f.animate()
}

export function create(ctx) {
  return diagram(ctx, {
    html: [
      control('trace', 'Trace next return'), control('set', 'Set'), control('reset-latch', 'Reset latch'),
      slider('data-time', 'Data position', 0, 100, 0), control('data', 'Flip D'), control('enable-latch', 'Toggle enable'),
      slider('tempo', 'Tempo', .35, 3, 1, .05), slider('change', 'Data edge', 0, 100, 31),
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
      s.nodes.change.value = 31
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
