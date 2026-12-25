import { diagram, ink } from './diagram.js'
import { bit, card, title, foot, dark, panel, edge, level, beat, path, group, listeners, control, slider, flipButton } from './circuit-study.js'

const nand = (a, b) => 1 - (a & b)
const rows = [[0, 0], [0, 1], [1, 0], [1, 1]]

function switchAt(d, x, y, on, label, color = level(on)) {
  d.dot(x, y - 36, 7, color)
  d.dot(x, y + 36, 7, color)
  d.line(x, y + 36, x - (on ? 0 : 25), y - (on ? 36 : 24), color, 6)
  d.text(label, x + 51, y, 29, ink.light)
}

function lamp(d, x, y, on, label) {
  const color = level(on)
  if (on) d.glow(x, y, 55, color)
  d.dot(x, y, 32, on ? '#1a4e50' : dark, color, 4)
  d.line(x - 14, y - 14, x + 14, y + 14, color, 3)
  d.line(x + 14, y - 14, x - 14, y + 14, color, 3)
  if (label) d.text(label, x, y + 57, 28, ink.light)
}

function transistor(d, f, blend) {
  title(d, 'A switch in three lines', 'Source and drain carry current. The gate controls their path.')
  const material = 1 - blend
  d.save()
  d.globalAlpha *= material
  d.box(169, 325, 533, 141, '#23323e', '#395968', 18)
  d.box(200, 304, 122, 71, '#264b3b', ink.n, 12)
  d.box(551, 304, 121, 71, '#264b3b', ink.n, 12)
  d.box(316, 311, 241, 14, '#604f43', ink.oxide, 4)
  d.box(345, 230, 184, 78, '#65362d', ink.gate, 12)
  d.line(323, 350, 550, 350, ink.one, 10)
  for (let i = 0; i < 5; i++) d.dot(323 + ((i / 5 + f.clock * .3) % 1) * 227, 350, 5, ink.electron)
  d.restore()
  const y = 349
  path(d, [260, 474, 260, y, 615, y, 615, 474], material > .5 ? ink.one : ink.copper, null, 4 + blend * 4)
  path(d, [437, 207, 437, 293], ink.gate, null, 6)
  if (blend > .01) {
    d.save()
    d.globalAlpha *= blend
    d.line(385, 298, 489, 298, ink.gate, 7)
    d.line(369, 327, 505, 327, ink.one, 7)
    d.restore()
  }
  d.text('Gate', 437, 180, 30, ink.light)
  d.text('Source', 260, 501, 31, ink.light)
  d.text('Drain', 615, 501, 31, ink.light)
  foot(d, 'One gate connection controls one path')
}

function table(d, active, values, seen = 15, label = 'Output') {
  d.box(584, 166, 254, 365, panel, edge)
  d.text(seen === 15 ? 'Truth table' : 'Test each pair', 711, 198, 31, ink.light)
  d.text('A    B', 649, 249, 29, ink.muted)
  d.text(label, 774, 249, 27, ink.muted)
  for (let i = 0; i < 4; i++) {
    const y = 294 + i * 58
    if (i === active) d.box(603, y - 24, 215, 47, '#1a3542', ink.accent, 8)
    d.text(`${rows[i][0]}    ${rows[i][1]}`, 649, y, 32, ink.light)
    const n = values[i]
    d.text(seen >> i & 1 ? n : '–', 774, y, 32, n ? ink.one : ink.light)
  }
}

function lampCircuit(d, f, a, b, parallel, seen) {
  const output = parallel ? a | b : a & b
  title(d, parallel ? 'Either switch lights the lamp' : 'Both switches light the lamp', parallel ? 'Each branch offers its own path.' : 'Every part of the single path needs to close.')
  const x = 289
  const color = level(output)
  const move = f.reduced || f.snapshot || !output ? null : f.clock % 2 / 2
  path(d, [x, 218, x, 180, 82, 180, 82, 501, 503, 501, 503, 180, x + 32, 180], color, move)
  lamp(d, x, 180, output)
  if (parallel) {
    path(d, [x, 218, x, 274, 179, 274, 179, 323], level(a), move)
    path(d, [x, 274, 383, 274, 383, 323], level(b), move)
    switchAt(d, 179, 359, a, 'A')
    switchAt(d, 383, 359, b, 'B')
    path(d, [179, 395, 179, 443, 383, 443, 383, 395], color, move)
    path(d, [x, 443, x, 501], color, move)
  } else {
    d.line(x, 212, x, 248, color, 5)
    switchAt(d, x, 284, a, 'A', level(a))
    d.line(x, 320, x, 370, color, 5)
    switchAt(d, x, 406, b, 'B', level(b))
    d.line(x, 442, x, 501, color, 5)
  }
  table(d, 2 * a + b, parallel ? [0, 1, 1, 1] : [0, 0, 0, 1], seen, 'Lamp')
  foot(d, output ? 'Closed path · lamp on' : 'Open path · lamp off', output ? ink.one : ink.muted)
}

function network(d, f, a, b, type, probe) {
  const inv = type === 'NOT'
  const parallelP = type === 'NAND'
  const parallelN = type === 'NOR'
  const y = inv ? 1 - a : type === 'NAND' ? nand(a, b) : 1 - (a | b)
  const x = 340
  d.text('High rail', x, 159, 28, ink.one)
  d.line(151, 186, 527, 186, ink.one, 6)
  d.line(151, 546, 527, 546, ink.zero, 6)
  d.text('Low rail', x, 573, 28, ink.light)
  const move = f.snapshot || f.reduced ? null : (f.clock % 1.8) / 1.8
  for (let n = 0; n < 2; n++) {
    const color = n ? ink.n : ink.p
    const onA = n ? a : 1 - a
    const onB = n ? b : 1 - b
    const center = n ? 451 : 273
    const top = n ? 366 : 186
    const bottom = n ? 546 : 366
    const active = n ? !y : y
    const parallel = n ? parallelN : parallelP
    d.text(n ? 'N pull-down' : 'P pull-up', 106, center, 26, color)
    if (parallel) {
      for (let k = 0; k < 2; k++) {
        const bx = 253 + 159 * k
        const on = k ? onB : onA
        const fuel = on ? ink.one : ink.zero
        path(d, [x, top, bx, top, bx, center - 36], fuel, on ? move : null, 5)
        switchAt(d, bx, center, on, k ? 'B' : 'A', color)
        path(d, [bx, center + 36, bx, bottom, x, bottom], fuel, on ? move : null, 5)
      }
    } else if (inv) {
      path(d, [x, top, x, center - 36], active ? ink.one : ink.zero, active ? move : null, 5)
      switchAt(d, x, center, onA, 'A', color)
      path(d, [x, center + 36, x, bottom], active ? ink.one : ink.zero, active ? move : null, 5)
    } else {
      const fuel = active ? ink.one : ink.zero
      path(d, [x, top, x, center - 73], fuel, active ? move : null, 5)
      d.save()
      d.translate(x, center - 38); d.scale(.65, .65); switchAt(d, 0, 0, onA, 'A', color); d.restore()
      d.save()
      d.translate(x, center + 38); d.scale(.65, .65); switchAt(d, 0, 0, onB, 'B', color); d.restore()
      d.line(x, center - 14, x, center + 14, fuel, 5)
      path(d, [x, center + 62, x, bottom], fuel, active ? move : null, 5)
    }
  }
  d.dot(x, 366, 8, level(y))
  d.line(x, 366, 525, 366, level(y), 6)
  d.text('Y', 545, 365, 31, ink.light)
  if (probe !== null) {
    const py = [186, 366, 546][probe]
    d.wire([600, 361, 571, 361, 571, py, 525, py], ink.accent, 5)
    d.dot(525, py, 9, ink.accent)
    d.box(612, 178, 217, 105, '#133c43', ink.one)
    d.box(612, 283, 217, 105, '#3b3321', ink.clock)
    d.box(612, 388, 217, 105, dark, ink.zero)
    const reading = probe === 0 || (probe === 1 && y)
    d.text('1 · high range', 720, 229, 29, ink.one)
    d.text('Uncertain band', 720, 335, 27, ink.clock)
    d.text('0 · low range', 720, 439, 29, ink.light)
    d.dot(806, reading ? 259 : 469, 9, ink.accent)
  }
  return y
}

function gate(d, x, y, label, on, w = 108) {
  d.box(x - w / 2, y - 40, w, 80, panel, level(on), 22, 4)
  d.text(label, x, y, 29, ink.light)
}

function inverter(d, x, y, out) {
  d.beginPath()
  d.moveTo(x - 37, y - 39)
  d.lineTo(x - 37, y + 39)
  d.lineTo(x + 39, y)
  d.closePath()
  d.fillStyle = panel
  d.fill()
  d.strokeStyle = level(out)
  d.lineWidth = 4
  d.stroke()
  d.dot(x + 48, y, 9, dark, level(out), 4)
}

function symbol(d, f, a, b, type) {
  const inv = type === 'NOT'
  const output = inv ? 1 - a : type === 'NAND' ? nand(a, b) : 1 - (a | b)
  const progress = f.reduced || f.snapshot ? null : f.clock % 1.5 / 1.5
  const x = inv ? 432 : 352
  bit(d, 118, inv ? 347 : 306, a)
  if (!inv) bit(d, 118, 392, b)
  path(d, inv ? [145, 347, x - 40, 347] : [145, 306, 231, 306, 231, 333, x - 55, 333], level(a), progress)
  if (inv) inverter(d, x, 347, output)
  else {
    path(d, [145, 392, 232, 392, 232, 361, x - 55, 361], level(b), progress)
    gate(d, x, 347, type, output)
  }
  path(d, [x + 57, 347, inv ? 735 : 527, 347], level(output), progress)
  bit(d, inv ? 770 : 547, 347, output)
  if (!inv) table(d, a * 2 + b, type === 'NAND' ? [1, 1, 1, 0] : [1, 0, 0, 0], 15, 'Y')
  foot(d, inv ? `${a} in → ${output} out` : type === 'NAND' ? 'NAND flips AND' : 'NOR flips OR', ink.one)
}

function builders(d, f, a, b, stage, hint, xor) {
  const p = f.snapshot || f.reduced ? null : f.clock % 1.6 / 1.6
  const first = nand(a, b)
  let answer
  title(d, xor ? 'XOR · exactly one' : 'One kind of gate is enough', xor ? 'Four NAND gates pick out the two different input rows.' : 'Reuse NAND and test the finished circuit.')
  const ax = 114, ay = 264, by = 423
  bit(d, ax, ay, a, 50)
  if (stage !== 0 || xor) bit(d, ax, by, b, 50)
  if (xor) {
    const upper = nand(a, first), lower = nand(b, first)
    answer = nand(upper, lower)
    path(d, [139, ay, 238, ay, 238, 326, 276, 326], level(a), p)
    path(d, [139, by, 238, by, 238, 356, 276, 356], level(b), p)
    path(d, [238, ay, 238, 242, 446, 242], level(a), p)
    path(d, [238, by, 238, 440, 446, 440], level(b), p)
    path(d, [383, 340, 416, 340, 416, 270, 446, 270], level(first), p)
    path(d, [416, 340, 416, 411, 446, 411], level(first), p)
    path(d, [552, 252, 610, 252, 610, 327, 657, 327], level(upper), p)
    path(d, [552, 427, 610, 427, 610, 356, 657, 356], level(lower), p)
    d.dot(416, 340, 7, level(first))
    d.dot(238, ay, 7, level(a))
    d.dot(238, by, 7, level(b))
    gate(d, 330, 341, 'NAND', first)
    gate(d, 499, 252, 'NAND', upper)
    gate(d, 499, 427, 'NAND', lower)
    gate(d, 711, 342, 'NAND', answer)
    bit(d, 813, 342, answer, 50)
    d.line(766, 342, 788, 342, level(answer), 5)
    d.text('Inputs', ax, 190, 28, ink.light)
    d.text('XOR', 813, 280, 28, ink.light)
    d.text('00   01   10   11', 450, 510, 28, ink.muted)
    d.text('0     1     1     0', 450, 552, 31, ink.one)
    foot(d, `${a}${b}  ·  XOR ${answer}  ·  OR ${a | b}`, ink.light)
    return
  }
  const or = stage === 2
  const left = stage === 0 ? nand(a, a) : or ? nand(a, a) : first
  const right = nand(b, b)
  answer = stage === 0 ? left : or ? nand(left, right) : nand(left, left)
  gate(d, 367, 264, 'NAND', left)
  path(d, [139, ay, 219, ay, 219, 251, 312, 251], level(a), p)
  if (stage !== 0 && !or) path(d, [139, by, 220, by, 220, 278, 313, 278], level(b), p)
  else path(d, [219, 251, 219, 278, 313, 278], hint ? ink.clock : level(a), p)
  if (or) {
    gate(d, 367, by, 'NAND', right)
    path(d, [139, by, 219, by, 219, 411, 313, 411], level(b), p)
    path(d, [219, by, 219, 436, 313, 436], hint ? ink.clock : level(b), p)
  }
  if (stage > 0) {
    gate(d, 658, 340, 'NAND', answer)
    path(d, [422, ay, 516, ay, 516, 327, 603, 327], level(left), p)
    if (or) path(d, [422, by, 516, by, 516, 353, 603, 353], level(right), p)
    else path(d, [516, 327, 516, 353, 603, 353], hint ? ink.clock : level(left), p)
    d.line(712, 340, 786, 340, level(answer), 5)
  } else path(d, [422, ay, 555, ay, 555, 340, 786, 340], level(answer), p)
  bit(d, 811, 340, answer, 50)
  d.text(['NOT', 'AND', 'OR'][stage], 811, 278, 28, ink.light)
  d.text(stage === 0 ? 'Tie both inputs to A.' : or ? 'Invert both inputs, then NAND.' : 'Feed the first result into both inputs.', 450, 513, 31, ink.light)
  foot(d, stage === 0 ? 'A: 01  ·  Result: 10' : or ? '00   01   10   11  →  0   1   1   1' : '00   01   10   11  →  0   0   0   1', ink.one)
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
      const demoPair = i === 8 ? (p < .24 ? 2 : p < .52 ? 1 : 3) : i === 1 || i === 2 || i === 5 || i === 6 ? Math.min(3, Math.floor(p * 4.65)) : p > .5 ? 3 : 0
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
        title(d, 'Pass a voltage along', 'A wire can carry the answer to another switch.')
        return network(d, f, a, 0, 'NOT', s.probe ?? (p < .24 ? 0 : p < .74 ? 1 : 2))
      }
      if (i <= 6) {
        const type = ['NOT', 'NAND', 'NOR'][i - 4]
        title(d, `${type} gate`, ['One input, opposite output.', 'Both N switches must close to pull Y low.', 'Either N switch can pull Y low.'][i - 4])
        s.isSymbol = i === 4 ? p > .61 : p < .18 || p > .86
        if (s.symbol ?? s.isSymbol) return symbol(d, f, a, b, type)
        const output = network(d, f, a, b, type, null)
        if (i > 4) table(d, a * 2 + b, i === 5 ? [1, 1, 1, 0] : [1, 0, 0, 0], 15, 'Y')
        else d.text(`A = ${a} → Y = ${output}`, 701, 365, 36, level(output))
        return
      }
      s.buildStage = Math.min(2, Math.floor(p * 3))
      builders(d, f, a, b, s.build ?? s.buildStage, s.hint, i === 8)
    }
  })
}
