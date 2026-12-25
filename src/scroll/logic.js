import { diagram, ink } from './diagram.js'
import { card, dark, panel, edge, beat, path, group, listeners, control, slider, flipButton } from './circuit-study.js'

const nand = (a, b) => 1 - (a & b)
const rows = [[0, 0], [0, 1], [1, 0], [1, 1]]

const wireOff = '#6f92b5'
const pColor = '#f08db4'
const nColor = '#4ad0c5'
const lv = n => (n ? ink.one : wireOff)

export const captions = {
  '07.04': 'To pass an answer along, chips use a high voltage range for one and a low voltage range for zero (simplified CMOS model).',
  '07.06': 'A NAND gate flips the AND answer: in this simplified CMOS model, both N switches close only on 1, 1 to pull Y to zero.',
  '07.08': 'Feed 1 and 1 into NAND to get 0, then flip that 0 with a second NAND wired as NOT to get 1—building AND from NAND alone.'
}

export const formulas = {
  '07.06': {
    tex: '\\text{NAND}(1,1) = 0,\\quad \\text{all other pairs} = 1',
    note: 'NAND is inverted AND: only two 1s pull the output low',
    aria: 'NAND of 1 and 1 equals 0; all other input pairs equal 1'
  },
  '07.08': {
    tex: '\\text{AND}(a,b) = \\text{NOT}(\\text{NAND}(a,b))',
    note: 'Trace: 1, 1 → NAND = 0 → NOT = 1',
    aria: 'AND of a and b equals NOT of NAND of a and b'
  }
}

function header(d, main, sub = '') {
  d.text(main, 450, 56, 42, ink.light, 'center', 700)
  if (sub) d.text(sub, 450, 100, 26, '#c6d7e9', 'center', 500)
}

function footer(d, text, color = '#c6d7e9') {
  d.text(text, 450, 634, 31, color, 'center', 600)
}

function bitBadge(d, x, y, n, size = 58) {
  const on = n === 1
  const border = n === null ? '#7d98b5' : on ? ink.one : '#88aacb'
  if (on) d.glow(x, y, size * .78, ink.one)
  d.box(x - size / 2, y - size / 2, size, size, on ? '#1a494d' : '#0b1623', border, 12, 3)
  d.text(n ?? '–', x, y + 1, size * .62, n === 0 ? '#e6f0fa' : border, 'center', 700)
}

function switchAt(d, x, y, on, label, color = lv(on), scale = 1) {
  const r = 8 * scale
  const h = 38 * scale
  d.dot(x, y - h, r, color)
  d.dot(x, y + h, r, color)
  d.line(x, y + h, x - (on ? 0 : 28 * scale), y - (on ? h : 24 * scale), color, 6.5 * scale)
  if (label) d.text(label, x + 48 * scale, y, Math.round(31 * Math.max(.88, scale)), ink.light, 'left', 700)
}

function lamp(d, x, y, on) {
  const color = lv(on)
  if (on) d.glow(x, y, 62, color)
  d.dot(x, y, 35, on ? '#1d5557' : '#0c1724', color, 4.5)
  d.line(x - 16, y - 16, x + 16, y + 16, color, 4)
  d.line(x + 16, y - 16, x - 16, y + 16, color, 4)
}

function transistor(d, f, blend) {
  header(d, 'A switch in three lines', 'Source and drain carry current. The gate controls their path.')
  const material = 1 - blend
  d.save()
  d.globalAlpha *= material
  d.box(164, 326, 544, 146, '#233443', '#496e84', 18, 3)
  d.box(196, 304, 126, 74, '#244e42', ink.n, 12, 3)
  d.box(550, 304, 126, 74, '#244e42', ink.n, 12, 3)
  d.box(316, 310, 240, 16, '#6d5b4d', ink.oxide, 4, 2)
  d.box(342, 226, 188, 80, '#6c382d', ink.gate, 12, 3)
  d.line(322, 352, 550, 352, ink.one, 11)
  for (let i = 0; i < 5; i++) d.dot(322 + ((i / 5 + f.clock * .3) % 1) * 228, 352, 6, ink.electron)
  d.restore()
  const y = 351
  path(d, [258, 482, 258, y, 614, y, 614, 482], material > .5 ? ink.one : ink.copper, null, 5 + blend * 4)
  path(d, [436, 202, 436, 294], ink.gate, null, 7)
  if (blend > .01) {
    d.save()
    d.globalAlpha *= blend
    d.line(380, 298, 492, 298, ink.gate, 8)
    d.line(364, 328, 508, 328, ink.one, 8)
    d.restore()
  }
  d.text('Gate', 436, 172, 34, ink.light, 'center', 700)
  d.text('Source', 258, 514, 34, ink.light, 'center', 700)
  d.text('Drain', 614, 514, 34, ink.light, 'center', 700)
  footer(d, 'One gate connection controls one path')
}

function table(d, active, values, seen = 15, label = 'Output', x = 574) {
  const w = 286
  d.box(x, 158, w, 396, panel, '#557594', 18, 3)
  d.text(seen === 15 ? 'Truth table' : 'Test each pair', x + w / 2, 194, 32, ink.light, 'center', 700)
  d.line(x + 20, 222, x + w - 20, 222, '#3a546f', 2)
  d.text('A', x + 56, 252, 30, '#bdd2e7', 'center', 700)
  d.text('B', x + 124, 252, 30, '#bdd2e7', 'center', 700)
  d.text(label, x + 216, 252, 29, '#bdd2e7', 'center', 700)
  for (let i = 0; i < 4; i++) {
    const y = 308 + i * 64
    if (i === active) d.box(x + 16, y - 27, w - 32, 54, '#1b3b4c', ink.accent, 10, 3)
    d.text(rows[i][0], x + 56, y, 35, ink.light, 'center', 700)
    d.text(rows[i][1], x + 124, y, 35, ink.light, 'center', 700)
    const n = values[i]
    const shown = (seen >> i) & 1
    d.text(shown ? n : '–', x + 216, y, 36, !shown ? '#94acc4' : n ? ink.one : '#e2edf8', 'center', 700)
  }
}

function lampCircuit(d, f, a, b, parallel, seen) {
  const output = parallel ? a | b : a & b
  header(d, parallel ? 'Either switch lights the lamp' : 'Both switches light the lamp', parallel ? 'Each branch offers its own path.' : 'Every part of the single path needs to close.')
  const x = 284
  const color = lv(output)
  const move = f.reduced || f.snapshot || !output ? null : f.clock % 2 / 2
  path(d, [x, 224, x, 184, 72, 184, 72, 524, 514, 524, 514, 184, x + 36, 184], color, move, 6)
  lamp(d, x, 184, output)
  if (parallel) {
    path(d, [x, 224, x, 278, 174, 278, 174, 330], lv(a), move, 6)
    path(d, [x, 278, 392, 278, 392, 330], lv(b), move, 6)
    switchAt(d, 174, 368, a, `A = ${a}`, lv(a))
    switchAt(d, 392, 368, b, `B = ${b}`, lv(b))
    path(d, [174, 406, 174, 464, 392, 464, 392, 406], color, move, 6)
    path(d, [x, 464, x, 524], color, move, 6)
  } else {
    d.line(x, 220, x, 256, color, 6)
    switchAt(d, x, 294, a, `A = ${a}`, lv(a))
    d.line(x, 332, x, 386, color, 6)
    switchAt(d, x, 424, b, `B = ${b}`, lv(b))
    d.line(x, 462, x, 524, color, 6)
  }
  table(d, 2 * a + b, parallel ? [0, 1, 1, 1] : [0, 0, 0, 1], seen, 'Lamp', 566)
  footer(d, output ? 'Closed path · lamp on (1)' : 'Open path · lamp off (0)', output ? ink.one : '#c6d7e9')
}

function network(d, f, a, b, type, probe) {
  const inv = type === 'NOT'
  const parallelP = type === 'NAND'
  const parallelN = type === 'NOR'
  const y = inv ? 1 - a : type === 'NAND' ? nand(a, b) : 1 - (a | b)
  const x = 330
  const topY = 186
  const midY = 368
  const botY = 550

  d.text('High rail (1)', x, 158, 29, ink.one, 'center', 700)
  d.line(152, topY, 504, topY, ink.one, 7)
  d.line(152, botY, 504, botY, '#7ca0c4', 7)
  d.text('Low rail (0)', x, 578, 29, '#c6d7e9', 'center', 700)

  const move = f.snapshot || f.reduced ? null : (f.clock % 1.8) / 1.8
  for (let n = 0; n < 2; n++) {
    const color = n ? nColor : pColor
    const onA = n ? a : 1 - a
    const onB = n ? b : 1 - b
    const center = n ? 459 : 277
    const top = n ? midY : topY
    const bottom = n ? botY : midY
    const active = n ? !y : y
    const parallel = n ? parallelN : parallelP

    d.text(n ? 'N pull-down' : 'P pull-up', 120, center - 12, 27, color, 'center', 700)
    d.text(n ? '(closes on 1)' : '(closes on 0)', 120, center + 18, 22, '#a8bfd6', 'center', 500)

    if (parallel) {
      for (let k = 0; k < 2; k++) {
        const bx = 248 + 158 * k
        const on = k ? onB : onA
        const fuel = on ? ink.one : wireOff
        path(d, [x, top, bx, top, bx, center - 36], fuel, on ? move : null, 5.5)
        switchAt(d, bx, center, on, k ? `B=${b}` : `A=${a}`, color, .92)
        path(d, [bx, center + 36, bx, bottom, x, bottom], fuel, on ? move : null, 5.5)
      }
    } else if (inv) {
      path(d, [x, top, x, center - 36], active ? ink.one : wireOff, active ? move : null, 5.5)
      switchAt(d, x, center, onA, `A=${a}`, color, .96)
      path(d, [x, center + 36, x, bottom], active ? ink.one : wireOff, active ? move : null, 5.5)
    } else {
      const fuel = active ? ink.one : wireOff
      path(d, [x, top, x, center - 74], fuel, active ? move : null, 5.5)
      switchAt(d, x, center - 40, onA, `A=${a}`, color, .78)
      d.line(x, center - 11, x, center + 11, fuel, 5.5)
      switchAt(d, x, center + 40, onB, `B=${b}`, color, .78)
      path(d, [x, center + 70, x, bottom], fuel, active ? move : null, 5.5)
    }
  }

  d.dot(x, midY, 9, lv(y))
  d.line(x, midY, 502, midY, lv(y), 6.5)
  bitBadge(d, 530, midY, y, 50)
  d.text('Y', 530, midY - 40, 29, ink.light, 'center', 700)

  if (probe !== null) {
    const py = [topY, midY, botY][probe]
    const px = probe === 1 ? 556 : 504
    d.wire([604, 368, 578, 368, 578, py, px, py], ink.accent, 5.5)
    d.dot(px, py, 9, ink.accent)
    d.box(608, 174, 248, 118, '#143f46', ink.one, 14, 3)
    d.box(608, 304, 248, 118, '#3f3620', ink.clock, 14, 3)
    d.box(608, 434, 248, 118, '#0c1826', '#86a9cb', 14, 3)
    const reading = probe === 0 || (probe === 1 && y)
    d.text('1 · High range', 716, 224, 30, ink.one, 'center', 700)
    d.text('valid logic high', 716, 260, 22, '#f5d2a8', 'center', 500)
    d.text('Uncertain band', 716, 354, 29, ink.clock, 'center', 700)
    d.text('avoid staying here', 716, 390, 22, '#e6d6a3', 'center', 500)
    d.text('0 · Low range', 716, 484, 30, ink.light, 'center', 700)
    d.text('valid logic low', 716, 520, 22, '#bdd2e7', 'center', 500)
    d.glow(838, reading ? 233 : 493, 22, ink.accent)
    d.dot(838, reading ? 233 : 493, 9, ink.accent)
    footer(d, 'Simplified CMOS model · high and low are voltage ranges', '#c6d7e9')
  }
  return y
}

function gate(d, x, y, label, on, w = 126, h = 84) {
  if (on) d.glow(x, y, w * .52, '#ff962f26')
  d.box(x - w / 2, y - h / 2, w, h, panel, lv(on), 22, 4)
  d.text(label, x, y + 1, 31, ink.light, 'center', 700)
}

function inverter(d, x, y, out) {
  d.beginPath()
  d.moveTo(x - 46, y - 48)
  d.lineTo(x - 46, y + 48)
  d.lineTo(x + 48, y)
  d.closePath()
  d.fillStyle = panel
  d.fill()
  d.strokeStyle = lv(out)
  d.lineWidth = 4.5
  d.stroke()
  d.dot(x + 59, y, 11, dark, lv(out), 4.5)
}

function symbol(d, f, a, b, type) {
  const inv = type === 'NOT'
  const output = inv ? 1 - a : type === 'NAND' ? nand(a, b) : 1 - (a | b)
  const progress = f.reduced || f.snapshot ? null : f.clock % 1.5 / 1.5
  const x = inv ? 444 : 332
  bitBadge(d, 104, inv ? 344 : 292, a, 60)
  d.text('A', 104, inv ? 294 : 242, 29, '#bdd2e7', 'center', 700)
  if (!inv) {
    bitBadge(d, 104, 412, b, 60)
    d.text('B', 104, 464, 29, '#bdd2e7', 'center', 700)
  }
  path(d, inv ? [136, 344, x - 48, 344] : [136, 292, 214, 292, 214, 332, x - 64, 332], lv(a), progress, 6.5)
  if (inv) inverter(d, x, 344, output)
  else {
    path(d, [136, 412, 214, 412, 214, 372, x - 64, 372], lv(b), progress, 6.5)
    gate(d, x, 352, type, output, 128, 88)
  }
  path(d, [inv ? x + 70 : x + 64, inv ? 344 : 352, inv ? 746 : 472, inv ? 344 : 352], lv(output), progress, 6.5)
  bitBadge(d, inv ? 780 : 504, inv ? 344 : 352, output, 60)
  d.text('Y', inv ? 780 : 504, inv ? 294 : 302, 29, ink.light, 'center', 700)
  if (!inv) table(d, a * 2 + b, type === 'NAND' ? [1, 1, 1, 0] : [1, 0, 0, 0], 15, 'Y', 574)
  if (type === 'NAND') {
    d.box(64, 514, 474, 52, '#132234', a && b ? ink.accent : '#4c6d8c', 12, 2.5)
    d.text(a && b ? 'Trace: 1, 1 → NAND = 0 (only 1,1 gives 0)' : `Trace: ${a}, ${b} → NAND = ${output}`, 301, 540, 26, a && b ? ink.accent : ink.light, 'center', 600)
  }
  footer(d, inv ? `${a} in → ${output} out` : type === 'NAND' ? 'NAND flips AND · add NOT to get AND back' : 'NOR flips OR', ink.one)
}

function wirePill(d, x, y, text, on) {
  const w = Math.max(54, text.length * 16 + 24)
  d.box(x - w / 2, y - 19, w, 38, on ? '#1a494d' : '#101d2c', on ? ink.one : '#88aacb', 10, 2.5)
  d.text(text, x, y + 1, 25, on ? ink.one : '#e6f0fa', 'center', 700)
}

function builders(d, f, a, b, stage, hint, xor) {
  const p = f.snapshot || f.reduced ? null : f.clock % 1.6 / 1.6
  const first = nand(a, b)
  let answer
  header(d, xor ? 'XOR · exactly one' : 'One kind of gate is enough', xor ? 'Four NAND gates pick out the two different input rows.' : 'Reuse NAND to build NOT, AND, and OR.')
  const ax = 86, ay = 252, by = 418
  bitBadge(d, ax, ay, a, 58)
  d.text('A', ax, ay - 46, 30, '#bdd2e7', 'center', 700)
  if (stage !== 0 || xor) {
    bitBadge(d, ax, by, b, 58)
    d.text('B', ax, by + 48, 30, '#bdd2e7', 'center', 700)
  }

  if (xor) {
    const upper = nand(a, first), lower = nand(b, first)
    answer = nand(upper, lower)
    path(d, [116, ay, 198, ay, 198, 318, 240, 318], lv(a), p, 5.5)
    path(d, [116, by, 198, by, 198, 354, 240, 354], lv(b), p, 5.5)
    path(d, [198, ay, 198, 212, 434, 212], lv(a), p, 5.5)
    path(d, [198, by, 198, 460, 434, 460], lv(b), p, 5.5)
    path(d, [356, 336, 396, 336, 396, 250, 434, 250], lv(first), p, 5.5)
    path(d, [396, 336, 396, 422, 434, 422], lv(first), p, 5.5)
    path(d, [550, 231, 608, 231, 608, 318, 646, 318], lv(upper), p, 5.5)
    path(d, [550, 441, 608, 441, 608, 354, 646, 354], lv(lower), p, 5.5)
    d.dot(396, 336, 8, lv(first))
    d.dot(198, ay, 8, lv(a))
    d.dot(198, by, 8, lv(b))
    gate(d, 298, 336, 'NAND', first, 116, 76)
    gate(d, 492, 231, 'NAND', upper, 116, 76)
    gate(d, 492, 441, 'NAND', lower, 116, 76)
    gate(d, 704, 336, 'NAND', answer, 116, 76)
    d.line(762, 336, 792, 336, lv(answer), 6)
    bitBadge(d, 822, 336, answer, 60)
    d.text('XOR', 822, 286, 31, ink.light, 'center', 700)
    wirePill(d, 396, 336, String(first), first)
    wirePill(d, 608, 231, String(upper), upper)
    wirePill(d, 608, 441, String(lower), lower)

    // Clean mini truth-table bar
    d.box(164, 514, 572, 74, panel, '#4f7090', 14, 2.5)
    const pairs = ['00', '01', '10', '11']
    const outs = [0, 1, 1, 0]
    for (let k = 0; k < 4; k++) {
      const cx = 236 + k * 142
      const active = a * 2 + b === k
      if (active) d.box(cx - 56, 522, 112, 58, '#1b3b4c', ink.accent, 10, 2.5)
      d.text(`${pairs[k]} → ${outs[k]}`, cx, 551, 29, active ? ink.one : '#dce8f5', 'center', 700)
    }
    footer(d, `Inputs ${a}, ${b}  ·  XOR = ${answer}  ·  OR = ${a | b}`, ink.light)
    return
  }

  const or = stage === 2
  const left = stage === 0 ? nand(a, a) : or ? nand(a, a) : first
  const right = nand(b, b)
  answer = stage === 0 ? left : or ? nand(left, right) : nand(left, left)

  const g1x = 324, g2x = 626
  const g1y = stage === 1 ? 336 : ay

  if (stage === 0) {
    // NOT from one NAND
    path(d, [116, ay, 206, ay, 206, ay - 18, g1x - 66, ay - 18], lv(a), p, 6)
    path(d, [206, ay, 206, ay + 18, g1x - 66, ay + 18], hint ? ink.clock : lv(a), p, 6)
    d.dot(206, ay, 8, lv(a))
    gate(d, g1x, ay, 'NAND', left, 132, 86)
    path(d, [g1x + 66, ay, 540, ay, 540, 336, 778, 336], lv(answer), p, 6.5)
    d.text('Joined inputs act as NOT', 450, 488, 30, '#c6d7e9', 'center', 600)
  } else if (stage === 1) {
    // AND from NAND + NOT(NAND) — concrete 1, 1 → NAND=0 → NOT=1 trace
    path(d, [116, ay, 204, ay, 204, g1y - 18, g1x - 66, g1y - 18], lv(a), p, 6)
    path(d, [116, by, 204, by, 204, g1y + 18, g1x - 66, g1y + 18], lv(b), p, 6)
    gate(d, g1x, g1y, 'NAND', left, 132, 86)
    path(d, [g1x + 66, g1y, 514, g1y, 514, g1y - 18, g2x - 66, g1y - 18], lv(left), p, 6)
    path(d, [514, g1y, 514, g1y + 18, g2x - 66, g1y + 18], hint ? ink.clock : lv(left), p, 6)
    d.dot(514, g1y, 8, lv(left))
    gate(d, g2x, g1y, 'NAND', answer, 132, 86)
    d.text('wired as NOT', g2x, g1y + 62, 24, ink.clock, 'center', 600)
    path(d, [g2x + 66, g1y, 778, g1y], lv(answer), p, 6.5)
    wirePill(d, 452, g1y - 44, `NAND=${left}`, left)
  } else {
    // OR from 3 NANDs
    path(d, [116, ay, 200, ay, 200, ay - 16, g1x - 66, ay - 16], lv(a), p, 5.5)
    path(d, [200, ay, 200, ay + 16, g1x - 66, ay + 16], hint ? ink.clock : lv(a), p, 5.5)
    d.dot(200, ay, 8, lv(a))
    gate(d, g1x, ay, 'NAND', left, 130, 82)
    path(d, [116, by, 200, by, 200, by - 16, g1x - 66, by - 16], lv(b), p, 5.5)
    path(d, [200, by, 200, by + 16, g1x - 66, by + 16], hint ? ink.clock : lv(b), p, 5.5)
    d.dot(200, by, 8, lv(b))
    gate(d, g1x, by, 'NAND', right, 130, 82)
    path(d, [g1x + 65, ay, 502, ay, 502, 318, g2x - 66, 318], lv(left), p, 6)
    path(d, [g1x + 65, by, 502, by, 502, 354, g2x - 66, 354], lv(right), p, 6)
    wirePill(d, 452, ay, String(left), left)
    wirePill(d, 452, by, String(right), right)
    gate(d, g2x, 336, 'NAND', answer, 132, 86)
    path(d, [g2x + 66, 336, 778, 336], lv(answer), p, 6.5)
  }

  bitBadge(d, 814, 336, answer, 64)
  d.text(['NOT', 'AND', 'OR'][stage], 814, 282, 32, ink.light, 'center', 700)

  // Concrete trace callout banner
  const traceText = stage === 0
    ? `Trace: ${a} → NAND(${a}, ${a}) = ${answer}   (NOT)`
    : stage === 1
      ? `Trace: ${a}, ${b} → NAND = ${left} → NOT = ${answer}   (AND)`
      : `Trace: ${a}, ${b} → invert (${left}, ${right}) → NAND = ${answer}   (OR)`
  d.box(106, 514, 688, 60, '#132335', ink.accent, 14, 3)
  d.text(traceText, 450, 544, 29, ink.accent, 'center', 700)

  footer(d, stage === 0 ? 'Tie both NAND inputs together to flip a bit' : stage === 1 ? 'Flipping NAND gives AND · 00→0  01→0  10→0  11→1' : 'Invert both inputs, then NAND · 00→0  01→1  10→1  11→1', ink.one)
}

export function create(ctx) {
  return diagram(ctx, {
    html: [
      slider('blend', 'Device to symbol', 0, 100, 0), control('a', 'A 0'), control('b', 'B 0'),
      control('probe', 'Move voltage probe'), control('symbol', 'Circuit / symbol'),
      control('build', 'Build next gate'), control('hint', 'Trace joined inputs')
    ].join(''),
    setup(root, s, redraw) {
      const toggle = (key, label) => () => {
        s[key] = 1 - (s[key] ?? s.current?.[key] ?? 0)
        flipButton(root, key, label, s[key])
        if (s.scene === 1 || s.scene === 2) {
          const a = s.a ?? s.current.a, b = s.b ?? s.current.b
          s.seen[s.scene] |= 1 << (2 * a + b)
        }
      }
      listeners(root, redraw, {
        a: toggle('a', 'A'), b: toggle('b', 'B'),
        blend: input => { s.blend = Number(input.value) / 100 },
        probe: () => { s.probe = ((s.probe ?? 1) + 1) % 3 },
        symbol: () => { s.symbol = !(s.symbol ?? s.isSymbol) },
        build: () => { s.build = ((s.build ?? s.buildStage) + 1) % 3 },
        hint: () => { s.hint = !s.hint }
      })
    },
    reset(s) { Object.assign(s, { seen: [0, 1, 1], blend: null, a: null, b: null, probe: null, symbol: null, build: null, hint: false, scene: -1 }) },
    draw(d, s, f) {
      const { i, p } = f
      if (s.scene !== i) {
        s.scene = i
        s.a = s.b = s.symbol = null
      }
      const demoPair = i === 8 ? (p < .24 ? 2 : p < .52 ? 1 : 3)
        : i === 7 ? (p < .34 ? 0 : 3)
        : i === 1 || i === 2 || i === 5 || i === 6 ? Math.min(3, Math.floor(p * 4.65))
        : p > .5 ? 3 : 0
      const a = s.a ?? demoPair >> 1, b = s.b ?? demoPair & 1
      s.current = { a, b }
      group(f, i === 0, ['blend-wrap'])
      group(f, i !== 0, ['a'])
      group(f, ![0, 3, 4].includes(i), ['b'])
      group(f, i === 3, ['probe'])
      group(f, i >= 4 && i <= 6, ['symbol'])
      group(f, i === 7, ['build', 'hint'])
      if (i === 0) return transistor(d, f, s.blend ?? beat(f, .11, .9))
      if (i === 1 || i === 2) {
        const seen = s.seen[i] | (s.a == null && s.b == null ? (2 << demoPair) - 1 : 0)
        return lampCircuit(d, f, a, b, i === 2, seen)
      }
      if (i === 3) {
        header(d, 'Pass a voltage along', 'A wire carries a high or low voltage range to the next switch.')
        return network(d, f, a, 0, 'NOT', s.probe ?? (p < .24 ? 0 : p < .74 ? 1 : 2))
      }
      if (i <= 6) {
        const type = ['NOT', 'NAND', 'NOR'][i - 4]
        header(d, `${type} gate`, ['One input, opposite output (simplified CMOS).', 'Both N switches close on 1, 1 to pull Y low.', 'Either N switch closes to pull Y low.'][i - 4])
        s.isSymbol = i === 4 ? p > .61 : p < .18 || p > .86
        if (s.symbol ?? s.isSymbol) return symbol(d, f, a, b, type)
        const output = network(d, f, a, b, type, null)
        if (i > 4) {
          table(d, a * 2 + b, i === 5 ? [1, 1, 1, 0] : [1, 0, 0, 0], 15, 'Y', 574)
          footer(d, i === 5 ? `Trace: ${a}, ${b} → NAND = ${output} · flip with NOT to make AND` : `Trace: ${a}, ${b} → NOR = ${output}`, ink.one)
        } else {
          d.box(592, 314, 248, 108, panel, lv(output), 16, 3)
          d.text(`A = ${a}  →  Y = ${output}`, 716, 368, 35, lv(output), 'center', 700)
          footer(d, 'Simplified CMOS inverter · high ↔ low', '#c6d7e9')
        }
        return
      }
      s.buildStage = p < .34 ? 0 : p < .86 ? 1 : 2
      builders(d, f, a, b, s.build ?? s.buildStage, s.hint, i === 8)
    }
  })
}
