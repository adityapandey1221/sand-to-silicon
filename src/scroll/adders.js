import { diagram, ink } from './diagram.js'
import { add, beat, bits, carryStep, control, edge, group, listeners, locator, panel, path, rippleControls, rippleMarkup, slider, smoothPath, toggleText } from './circuit-study.js'

const operands = ['operand-a-wrap', 'operand-b-wrap']
const columns = [512, 718]
const trayX = [174, 450, 726]

const wireOff = '#6f92b5'
const lv = n => (n ? ink.one : wireOff)

export const captions = {
  '08.09': 'Change or remove an input and the sum changes immediately: take away five and eight vanishes to three. To keep eight, we need somewhere to save it.'
}

export const formulas = {
  '08.02': {
    tex: '1_2 + 1_2 = 10_2 = 2',
    note: 'Two ones trade for one two: write 0, carry 1',
    aria: '1 plus 1 in binary equals 10, which is 2'
  },
  '08.04': {
    tex: '\\text{Sum} = A \\oplus B,\\quad \\text{Carry} = A \\land B',
    note: 'Half adder: XOR writes the digit, AND carries',
    aria: 'Sum equals A XOR B and Carry equals A AND B'
  },
  '08.06': {
    tex: '5 + 3 = 0101_2 + 0011_2 = 1000_2 = 8',
    note: 'Binary place values: 8 · 4 · 2 · 1',
    aria: '5 plus 3 equals 0101 plus 0011 equals 1000 in binary, which is 8'
  },
  '08.08': {
    tex: '0101_2 + 0011_2 \\xrightarrow{C_1,C_2,C_3} 1000_2 = 8',
    note: 'Carries C1, C2, C3 ripple right to left across the four adders',
    aria: '0101 plus 0011 with carries C1, C2, C3 equals 1000 in binary, or 8'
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

function bitWord(d, x, y, n, width = 4, step = 48, size = 42) {
  for (let i = 0; i < width; i++) {
    bitBox(d, x + i * step, y, n === null ? null : (n >>> (width - i - 1)) & 1, size)
  }
}

function tray(d, x, name, value, phase, width = 4) {
  d.box(x - 114, 178, 228, 258, panel, '#557594', 22, 3)
  d.text(name, x, 216, 34, ink.light, 'center', 700)
  for (let i = 0; i < value; i++) {
    const reveal = Math.max(0, Math.min(1, phase * 1.45 - i / 35))
    if (!reveal) continue
    const dx = x - 72 + i % 5 * 36
    const dy = 286 + Math.floor(i / 5) * 34 - (1 - reveal) * 58
    d.globalAlpha = reveal
    d.dot(dx, dy, 12, ink.accent)
    d.globalAlpha = 1
  }
  d.text(value, x, 396, 40, ink.accent, 'center', 700)
  const step = width === 5 ? 44 : 48
  const size = width === 5 ? 39 : 42
  bitWord(d, x - (width - 1) * step / 2, 496, value, width, step, size)
}

function assignment(d, f, a, b) {
  header(d, 'Three trays, one job', 'Put the answer to a + b in tray x.')
  const fill = beat(f, .05, .38)
  const result = beat(f, .35, .78)
  tray(d, trayX[0], 'a', a, fill)
  tray(d, trayX[1], 'b', b, fill)
  tray(d, trayX[2], 'x', a + b, result, 5)
  d.text('+', 312, 314, 48, '#c6d7e9', 'center', 700)
  d.text('→', 588, 314, 46, ink.accent, 'center', 700)
  footer(d, `${a} + ${b} = ${a + b}  (${bits(a)} + ${bits(b)} = ${bits(a + b, a + b > 15 ? 5 : 4)})`, ink.accent)
}

function pairs(d, f, s) {
  header(d, 'Trade a pair for one two', 'In binary, each place holds a zero or a one.')
  const trade = s.trade ?? beat(f, .28, .78)
  d.box(112, 186, 300, 250, panel, trade > .5 ? ink.accent : '#557594', 20, 3)
  d.box(488, 186, 300, 250, panel, trade <= .5 ? ink.accent : '#557594', 20, 3)
  d.text('Twos (2)', 262, 228, 36, ink.light, 'center', 700)
  d.text('Ones (1)', 638, 228, 36, ink.light, 'center', 700)
  d.arrow(536, 352, 368, 352, ink.accent, 5)
  const center = 638 - trade * 376
  const separation = 46 - trade * 36
  d.glow(center, 344, 82, ink.accent)
  for (const sign of [-1, 1]) d.dot(center + sign * separation, 344, 27, '#4c2d1d', ink.accent, 5)
  bitBox(d, 262, 502, trade > .76 ? 1 : 0, 62)
  bitBox(d, 638, 502, trade > .76 ? 0 : null, 62)
  d.text('carry', 262, 558, 26, '#c6d7e9', 'center', 600)
  d.text('write here', 638, 558, 26, '#c6d7e9', 'center', 600)
  footer(d, trade > .76 ? '1 + 1 = 10 in binary · one two, zero ones' : '1 + 1 groups two ones into a pair', ink.accent)
}

function truth(d, f, s, a, b) {
  header(d, 'Two gates, two answers', 'XOR writes the ones bit. AND carries a two.')
  const visible = Math.min(4, Math.floor(f.p * 5) + 1)
  d.box(64, 152, 772, 422, panel, '#557594', 22, 3)
  d.text('A', 166, 198, 33, '#c6d7e9', 'center', 700)
  d.text('B', 300, 198, 33, '#c6d7e9', 'center', 700)
  d.text('XOR · Sum', columns[0], 198, 33, ink.light, 'center', 700)
  d.text('AND · Carry', columns[1], 198, 33, ink.light, 'center', 700)
  d.line(88, 226, 812, 226, '#3a546f', 2)
  for (let i = 0; i < 4; i++) {
    const y = 272 + i * 78
    if (a * 2 + b === i) d.box(84, y - 33, 732, 66, '#1c3445', ink.accent, 12, 3)
    bitBox(d, 166, y, i >> 1, 52)
    bitBox(d, 300, y, i & 1, 52)
    const show = s.a !== null || s.b !== null || i < visible
    bitBox(d, columns[0], y, show && s.cover !== 1 ? (i >> 1) ^ (i & 1) : null, 52)
    bitBox(d, columns[1], y, show && s.cover !== 2 ? (i >> 1) & (i & 1) : null, 52)
  }
  footer(d, s.cover ? 'Predict the covered column.' : 'XOR · 0 1 1 0       AND · 0 0 0 1', '#dbe8f6')
}

function gate(d, x, y, label, on, width = 142, height = 78) {
  if (on) d.glow(x, y, width * .5, '#ff962f26')
  d.box(x - width / 2, y - height / 2, width, height, panel, lv(on), 16, 3.5)
  d.text(label, x, y + 1, 33, ink.light, 'center', 700)
}

const halfWires = [
  [136, 250, 240, 250, 240, 272, 392, 272],
  [136, 464, 298, 464, 298, 314, 392, 314],
  [240, 250, 240, 412, 392, 412],
  [298, 464, 298, 454, 392, 454],
  [534, 293, 736, 293],
  [534, 433, 736, 433]
]

function half(d, f, a, b) {
  header(d, 'The half adder', 'Both input wires branch to XOR (Sum) and AND (Carry).')
  const xor = a ^ b, carry = a & b
  const motion = beat(f, .07, .77)
  path(d, halfWires[0], lv(a), motion, 6)
  path(d, halfWires[1], lv(b), motion, 6)
  path(d, halfWires[2], lv(a), motion, 6)
  path(d, halfWires[3], lv(b), motion, 6)
  path(d, halfWires[4], lv(xor), motion * 2 - 1, 6.5)
  path(d, halfWires[5], lv(carry), motion * 2 - 1, 6.5)
  d.dot(240, 250, 8, lv(a))
  d.dot(298, 464, 8, lv(b))
  gate(d, 463, 293, 'XOR', xor, 142, 82)
  gate(d, 463, 433, 'AND', carry, 142, 82)
  bitBox(d, 106, 250, a, 60)
  bitBox(d, 106, 464, b, 60)
  d.text('A', 106, 198, 34, '#c6d7e9', 'center', 700)
  d.text('B', 106, 412, 34, '#c6d7e9', 'center', 700)
  bitBox(d, 768, 293, xor, 60)
  bitBox(d, 768, 433, carry, 60)
  d.text('Sum', 768, 238, 34, ink.light, 'center', 700)
  d.text('Carry', 768, 378, 34, ink.light, 'center', 700)
  footer(d, `${a} + ${b} → carry ${carry}, sum ${xor}`, ink.accent)
}

const fullWires = [
  [124, 212, 222, 212],
  [124, 298, 178, 298, 178, 272, 222, 272],
  [398, 220, 460, 220, 460, 276, 500, 276],
  [124, 432, 444, 432, 444, 330, 500, 330],
  [398, 268, 418, 268, 418, 514, 548, 514],
  [588, 360, 588, 422, 518, 422, 518, 476, 548, 476],
  [676, 294, 760, 294],
  [676, 494, 760, 494]
]

function full(d, f, a, b, c) {
  header(d, 'The full adder', 'A third input carries in from the column to the right.')
  const p = a ^ b, first = a & b, second = p & c
  const sum = p ^ c, carry = first | second
  const move = beat(f, .05, .9)
  path(d, fullWires[0], lv(a), move, 5.5)
  path(d, fullWires[1], lv(b), move, 5.5)
  path(d, fullWires[2], lv(p), move, 5.5)
  path(d, fullWires[3], lv(c), move, 5.5)
  path(d, fullWires[4], lv(first), move, 5.5)
  path(d, fullWires[5], lv(second), move, 5.5)
  path(d, fullWires[6], lv(sum), move * 2 - 1, 6.5)
  path(d, fullWires[7], lv(carry), move * 2 - 1, 6.5)

  bitBox(d, 96, 212, a, 54)
  bitBox(d, 96, 298, b, 54)
  bitBox(d, 96, 432, c, 54)
  d.text('A', 46, 212, 31, '#c6d7e9', 'center', 700)
  d.text('B', 46, 298, 31, '#c6d7e9', 'center', 700)
  d.text('Carry in', 96, 488, 29, ink.light, 'center', 700)

  d.box(222, 186, 176, 110, panel, '#6083a6', 16, 3)
  d.text('Half adder 1', 310, 230, 28, ink.light, 'center', 700)
  d.text(`S=${p}  C=${first}`, 310, 268, 24, ink.accent, 'center', 600)

  d.box(500, 248, 176, 112, panel, '#6083a6', 16, 3)
  d.text('Half adder 2', 588, 292, 28, ink.light, 'center', 700)
  d.text(`S=${sum}  C=${second}`, 588, 330, 24, ink.accent, 'center', 600)

  gate(d, 612, 494, 'OR', carry, 128, 76)

  bitBox(d, 792, 294, sum, 58)
  bitBox(d, 792, 494, carry, 58)
  d.text('Sum', 792, 238, 32, ink.light, 'center', 700)
  d.text('Carry out', 792, 550, 31, ink.light, 'center', 700)
  footer(d, `${a} + ${b} + ${c} → carry ${carry}, sum ${sum}`, ink.accent)
}

function carryBadge(d, x, y, label, active, settled) {
  const on = settled && active
  d.box(x - 29, y - 18, 58, 36, on ? '#3a2614' : '#132234', on ? ink.one : '#6e90b3', 9, 2.5)
  d.text(label, x, y + 1, 25, on ? ink.one : '#dce8f5', 'center', 700)
}

function drawRipple(d, a, b, step, spread = 0, ghostSum = null) {
  const { carry, sum } = add(a, b)
  const gap = 158 + spread * 12
  const origin = 250 - spread * 14
  const top = 216
  const bY = 286
  const middle = 406
  const sumY = 524

  d.text('a', 52, top, 34, ink.light, 'left', 700)
  d.text('b', 52, bY, 34, ink.light, 'left', 700)
  d.text('sum', 42, sumY, 32, ink.light, 'left', 700)

  for (let i = 3; i >= 0; i--) {
    const x = origin + (3 - i) * gap
    const place = 8 >> (3 - i)
    // Place value pill cleanly below subtitle band
    d.box(x - 24, 142, 48, 36, '#1f232c', '#7a5937', 9, 2)
    d.text(place, x, 161, 30, ink.accent, 'center', 700)

    const ai = a >> i & 1
    const bi = b >> i & 1
    // Input drop wires routed cleanly above the C1-C4 carry pill band
    d.wire([x - 16, top + 25, x - 44, top + 25, x - 44, middle - 76, x - 18, middle - 76, x - 18, middle - 36], lv(ai), 5)
    d.line(x + 16, bY + 25, x + 16, middle - 36, lv(bi), 5)

    bitBox(d, x, top, ai, 50)
    bitBox(d, x, bY, bi, 50)

    const settled = step >= i + 1
    d.box(x - 47, middle - 36, 94, 72, panel, settled ? ink.one : '#6588ab', 13, 3.5)
    d.text('ADD', x, middle + 1, 30, ink.light, 'center', 700)

    // Sum wire & bit
    d.line(x, middle + 36, x, sumY - 29, settled ? lv(sum[i]) : wireOff, 5.5)
    bitBox(d, x, sumY, settled ? sum[i] : null, 54)

    // Carry wire pointing right-to-left
    const next = i === 3 ? 128 : x - gap + 47
    const cColor = settled ? lv(carry[i + 1]) : wireOff
    smoothPath(d, x - 47, middle, next, middle, cColor, step - i - 1, 7)
    // Crisp left-pointing chevron on carry wire
    const chevX = next + 12
    d.wire([chevX + 9, middle - 7, chevX, middle, chevX + 9, middle + 7], cColor, 3.5)

    const midX = (x - 47 + next) / 2
    carryBadge(d, midX, middle - 42, `C${i + 1}`, carry[i + 1], settled)
  }

  // Overflow bit on left
  bitBox(d, 102, middle, step >= 4 ? carry[4] : null, 48)
  d.text('overflow', 102, middle + 48, 25, '#c6d7e9', 'center', 600)

  // Right C0 = 0 entry
  const rightStart = origin + 3 * gap + 47
  d.line(rightStart, middle, 854, middle, wireOff, 5.5)
  d.text('C0 = 0', 824, middle + 42, 26, '#c6d7e9', 'center', 600)

  // High-contrast dashed ghost outline for vanishing 8 in 08.09
  if (ghostSum !== null) {
    for (let j = 0; j < 4; j++) {
      if ((ghostSum >> (3 - j)) & 1) {
        const gx = origin + j * gap
        d.save()
        d.glow(gx, sumY, 54, '#ff962f44')
        d.setLineDash([8, 6])
        d.box(gx - 35, sumY - 35, 70, 70, null, '#ffc273', 13, 4)
        d.restore()
        d.box(gx - 106, sumY + 42, 212, 38, '#2b1e11', '#ffb761', 10, 2.5)
        d.text('was 1 (8) · vanished', gx, sumY + 62, 23, '#ffc982', 'center', 700)
      }
    }
  }
}

function paper(d, f, s, a, b) {
  const i = f.i
  const original = s.trayA ?? 5
  const remove = i === 8 && (s.remove ?? f.p > .53)
  const changed = i === 6 && (s.flipped ?? f.p > .37)
  let input = i === 6 && s.trayA == null ? (changed ? 5 : 4) : a
  if (remove) input = 0
  const carry = s.ripple ?? (s.replayAt == null ? carryStep(f.p * 22, s.delay) : f.reduced ? 4 : carryStep(f.clock - s.replayAt, s.delay))
  const step = i === 5 ? 4 * beat(f, .13, .76) : i === 6 ? changed ? 0 : 4 : i === 7 ? carry : 4
  const titleText = i === 5 ? 'Four places, four adders' : i === 6 ? 'Flip the ones bit' : i === 7 ? 'Follow the carry' : 'The sum follows its inputs'
  const detail = i === 5 ? 'Every carry moves left into the next column.' : i === 6 ? 'Flipping 4 to 5 starts a carry chain across all four columns.' : i === 7 ? 'Watch C1, C2, and C3 settle from right to left.' : remove ? 'Input a = 5 is lifted: the adder immediately falls back to 3.' : 'Dashed outline will show where 8 used to be.'
  header(d, titleText, detail)
  drawRipple(d, input, b, step, i === 5 ? s.spread ?? beat(f, .24, .87) : 0, remove ? original + b : null)
  if (remove) {
    d.box(40, 142, 152, 36, '#2b1e11', '#ffb761', 9, 2.5)
    d.text('a = 5 lifted', 116, 161, 22, '#ffc982', 'center', 700)
  }
  const { carry: carries } = add(input, b)
  const stable = step >= 4
  const carryName = 'C' + Math.floor(step)
  footer(d,
    remove ? `0 + ${b} = ${b} · ${bits(b & 15)}  (8 vanished without memory)`
      : stable ? `${input} + ${b} = ${input + b}  ·  ${bits((input + b) & 15)}`
        : i === 7 && step >= 1 ? `${carryName} = ${carries[Math.floor(step)]} · next column settling`
          : 'Waiting for the low places to settle',
    stable ? ink.accent : '#c6d7e9')
  if (s.replayAt != null && i === 7 && carry < 4) f.animate?.()
}

export function create(ctx) {
  return diagram(ctx, {
    html: [
      slider('operand-a', 'a', 0, 15, 5), slider('operand-b', 'b', 0, 15, 3),
      slider('trade', 'Trade the pair', 0, 100, 0), control('a', 'A 0'), control('b', 'B 0'),
      control('c', 'Carry in 0'), control('cover', 'Cover answers'), slider('spread', 'Spread columns', 0, 100, 0),
      control('flip', 'Flip ones bit'), rippleMarkup, control('remove', 'Lift or restore a')
    ].join(''),
    setup(root, s, redraw) {
      const nodes = root.querySelectorAll('input, button')
      s.nodes = Object.fromEntries(Array.from(nodes, node => [Object.keys(node.dataset)[0], node]))
      listeners(root, redraw, {
        'operand-a': node => { s.trayA = +node.value; s.flipped = null },
        'operand-b': node => { s.trayB = +node.value },
        trade: node => { s.trade = +node.value / 100 },
        a: () => { s.a = 1 - s.currentA },
        b: () => { s.b = 1 - s.currentB },
        c: () => { s.c = 1 - s.currentC },
        cover: () => { s.cover = (s.cover + 1) % 3 },
        spread: node => { s.spread = +node.value / 100 },
        flip: () => {
          if (s.trayA !== null) s.trayA ^= 1
          else s.flipped = !(s.flipped ?? s.p > .37)
        },
        ripple: node => { s.ripple = +node.value / 100; s.replayAt = null },
        delay: node => { s.delay = +node.value; s.ripple = null },
        replay: () => { s.ripple = null; s.replayAt = s.clock },
        remove: () => { s.remove = !(s.remove ?? s.p > .53) }
      })
    },
    reset(s) {
      Object.assign(s, { trayA: null, trayB: null, trade: null, a: null, b: null, c: null, cover: 0, spread: null, flipped: null, ripple: null, delay: 4, replayAt: null, remove: null, previous: -1 })
      s.nodes.operandA.value = 5
      s.nodes.operandB.value = 3
      s.nodes.trade.value = 0
      s.nodes.spread.value = 0
      s.nodes.ripple.value = 400
      s.nodes.delay.value = 4
    },
    draw(d, s, f) {
      const { i, p, clock } = f
      if (s.previous !== i) {
        s.previous = i
        s.a = s.b = s.c = s.replayAt = null
      }
      s.clock = clock
      s.p = p
      locator(d)
      f.unit(i === 1 ? '2 counters · diagram' : i >= 5 ? '4 bits · diagram' : '1 bit · diagram')
      const demo = i === 4 ? Math.min(7, Math.floor(p * 8.9)) : Math.min(3, Math.floor(p * 4.7))
      const a = s.currentA = s.a ?? (i === 4 ? demo >> 2 : demo >> 1)
      const b = s.currentB = s.b ?? (i === 4 ? demo >> 1 & 1 : demo & 1)
      const c = s.currentC = s.c ?? (demo & 1)
      group(f, i === 0 || i === 6, operands)
      group(f, i === 1, ['trade-wrap'])
      group(f, i >= 2 && i <= 4, ['a', 'b'])
      group(f, i === 4, ['c'])
      group(f, i === 2, ['cover'])
      group(f, i === 5, ['spread-wrap'])
      group(f, i === 6, ['flip'])
      group(f, i === 7, rippleControls)
      group(f, i === 8, ['remove'])
      if (i >= 2 && i <= 4) {
        if (s.nodes.a.textContent !== `A ${a}`) toggleText(s.nodes.a, `A ${a}`, a)
        if (s.nodes.b.textContent !== `B ${b}`) toggleText(s.nodes.b, `B ${b}`, b)
        if (s.nodes.c.textContent !== `Carry in ${c}`) toggleText(s.nodes.c, `Carry in ${c}`, c)
      }
      if (i === 0) assignment(d, f, s.trayA ?? 5, s.trayB ?? 3)
      else if (i === 1) pairs(d, f, s)
      else if (i === 2) truth(d, f, s, a, b)
      else if (i === 3) half(d, f, a, b)
      else if (i === 4) full(d, f, a, b, c)
      else paper(d, f, s, s.trayA ?? 5, s.trayB ?? 3)
    }
  })
}
