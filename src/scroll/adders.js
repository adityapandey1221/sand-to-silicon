import { diagram, ink } from './diagram.js'
import { add, beat, bit, bits, carryStep, control, edge, foot, group, level, listeners, locator, panel, path, ripple, rippleControls, rippleMarkup, slider, title, toggleText, word } from './circuit-study.js'

const operands = ['operand-a-wrap', 'operand-b-wrap']
const columns = [539, 713]
const trayX = [183, 446, 709]

function tray(d, x, name, value, phase, width = 4) {
  d.box(x - 112, 204, 224, 264, panel, edge, 22)
  d.text(name, x, 244, 30, ink.light)
  for (let i = 0; i < value; i++) {
    const reveal = Math.max(0, Math.min(1, phase * 1.45 - i / 35))
    if (!reveal) continue
    const dx = x - 68 + i % 5 * 34
    const dy = 316 + Math.floor(i / 5) * 31 - (1 - reveal) * 63
    d.globalAlpha = reveal
    d.dot(dx, dy, 10, ink.accent)
    d.globalAlpha = 1
  }
  d.text(value, x, 417, 34, ink.accent)
  word(d, x - (width - 1) * 21, 506, value, width, 42)
}

function assignment(d, f, a, b) {
  title(d, 'Three trays, one job', 'Put the answer to a + b in tray x.')
  const fill = beat(f, .05, .38)
  const result = beat(f, .35, .78)
  tray(d, trayX[0], 'a', a, fill)
  tray(d, trayX[1], 'b', b, fill)
  tray(d, trayX[2], 'x', a + b, result, 5)
  d.text('+', 316, 345, 44, ink.muted)
  d.text('→', 578, 345, 43, ink.accent)
  foot(d, `${a} + ${b} = ${a + b}`, ink.accent)
}

function pairs(d, f, s) {
  title(d, 'Trade a pair for one two', 'In binary, each place holds a zero or a one.')
  const trade = s.trade ?? beat(f, .28, .78)
  d.box(137, 222, 283, 236, panel, trade > .5 ? ink.accent : edge, 20)
  d.box(480, 222, 283, 236, panel, trade <= .5 ? ink.accent : edge, 20)
  d.text('Twos', 277, 260, 37, ink.light)
  d.text('Ones', 622, 260, 37, ink.light)
  d.arrow(530, 376, 381, 376, ink.accent, 4)
  const center = 622 - trade * 345
  const separation = 44 - trade * 34
  d.glow(center, 369, 75, ink.accent)
  for (const sign of [-1, 1]) d.dot(center + sign * separation, 369, 25, '#472b1d', ink.accent, 5)
  bit(d, 277, 506, trade > .76 ? 1 : 0)
  bit(d, 622, 506, trade > .76 ? 0 : null)
  foot(d, trade > .76 ? '1 + 1 = 10 in binary · one two' : '1 + 1 groups two ones', ink.accent)
}

function truth(d, f, s, a, b) {
  title(d, 'Two gates, two answers', 'XOR writes the ones bit. AND carries a two.')
  const visible = Math.min(4, Math.floor(f.p * 5) + 1)
  d.box(113, 185, 674, 350, panel, edge, 21)
  d.text('A', 199, 224, 29, ink.muted)
  d.text('B', 334, 224, 29, ink.muted)
  d.text('XOR · Sum', columns[0], 224, 29, ink.light)
  d.text('AND · Carry', columns[1], 224, 29, ink.light)
  for (let i = 0; i < 4; i++) {
    const y = 284 + i * 65
    if (a * 2 + b === i) d.box(131, y - 28, 638, 56, '#232b32', ink.accent, 9)
    bit(d, 199, y, i >> 1, 40)
    bit(d, 334, y, i & 1, 40)
    const show = s.a !== null || s.b !== null || i < visible
    bit(d, columns[0], y, show && s.cover !== 1 ? (i >> 1) ^ (i & 1) : null, 40)
    bit(d, columns[1], y, show && s.cover !== 2 ? (i >> 1) & (i & 1) : null, 40)
  }
  foot(d, s.cover ? 'Predict the covered column.' : 'XOR · 0110       AND · 0001')
}

function gate(d, x, y, label, on, width = 108) {
  d.box(x - width / 2, y - 32, width, 64, panel, level(on), 13, 3)
  d.text(label, x, y, 28, ink.light)
}

const halfWires = [
  [141, 258, 240, 258, 240, 275, 421, 275],
  [141, 464, 294, 464, 294, 310, 421, 310],
  [240, 258, 240, 411, 421, 411],
  [294, 464, 294, 446, 421, 446],
  [529, 292, 741, 292], [529, 429, 741, 429]
]

function half(d, f, a, b) {
  title(d, 'The half adder', 'Both input wires branch to both gates.')
  const xor = a ^ b, carry = a & b
  const motion = beat(f, .07, .77)
  path(d, halfWires[0], level(a), motion)
  path(d, halfWires[1], level(b), motion)
  path(d, halfWires[2], level(a), motion)
  path(d, halfWires[3], level(b), motion)
  path(d, halfWires[4], level(xor), motion * 2 - 1)
  path(d, halfWires[5], level(carry), motion * 2 - 1)
  d.dot(240, 258, 7, level(a))
  d.dot(294, 464, 7, level(b))
  gate(d, 475, 292, 'XOR', xor)
  gate(d, 475, 429, 'AND', carry)
  bit(d, 115, 258, a, 51)
  bit(d, 115, 464, b, 51)
  d.text('A', 115, 211, 28, ink.muted)
  d.text('B', 115, 417, 28, ink.muted)
  bit(d, 768, 292, xor, 51)
  bit(d, 768, 429, carry, 51)
  d.text('Sum', 768, 241, 30, ink.light)
  d.text('Carry', 768, 379, 30, ink.light)
  foot(d, `${a} + ${b} → carry ${carry}, sum ${xor}`, ink.accent)
}

const fullWires = [
  [127, 229, 201, 229, 201, 238, 241, 238],
  [127, 296, 180, 296, 180, 264, 241, 264],
  [391, 239, 481, 239, 481, 269, 516, 269],
  [127, 402, 446, 402, 446, 318, 516, 318],
  [391, 267, 418, 267, 418, 463, 581, 463],
  [592, 339, 592, 405, 630, 405, 630, 447],
  [667, 285, 766, 285], [687, 470, 765, 470]
]

function full(d, f, a, b, c) {
  title(d, 'The full adder', 'A third input carries in from the column to the right.')
  const p = a ^ b, first = a & b, second = p & c
  const sum = p ^ c, carry = first | second
  const move = beat(f, .05, .9)
  path(d, fullWires[0], level(a), move)
  path(d, fullWires[1], level(b), move)
  path(d, fullWires[2], level(p), move)
  path(d, fullWires[3], level(c), move)
  path(d, fullWires[4], level(first), move)
  path(d, fullWires[5], level(second), move)
  path(d, fullWires[6], level(sum), move * 2 - 1)
  path(d, fullWires[7], level(carry), move * 2 - 1)
  bit(d, 102, 229, a, 48)
  bit(d, 102, 296, b, 48)
  bit(d, 102, 402, c, 48)
  d.text('Carry in', 102, 451, 28, ink.light)
  d.box(241, 206, 150, 91, panel, edge)
  d.text('Half adder', 316, 251, 26, ink.light)
  d.box(516, 246, 151, 93, panel, edge)
  d.text('Half adder', 592, 293, 26, ink.light)
  gate(d, 634, 470, 'OR', carry, 106)
  bit(d, 790, 285, sum, 48)
  bit(d, 790, 470, carry, 48)
  d.text('Sum', 790, 234, 29, ink.light)
  d.text('Carry out', 790, 522, 29, ink.light)
  foot(d, `${a} + ${b} + ${c} → carry ${carry}, sum ${sum}`, ink.accent)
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
  const detail = i === 5 ? 'Every carry becomes the next column’s input.' : i === 6 ? 'The previous answer fades while the new one settles.' : i === 7 ? 'A slower view of the four columns settling.' : 'The outline marks the previous reading.'
  title(d, titleText, detail)
  ripple(d, input, b, step, i === 5 ? s.spread ?? beat(f, .24, .87) : 0)
  if (i === 8 && remove) {
    d.save()
    d.setLineDash([7, 7])
    for (let j = 0; j < 4; j++) if ((original + b) >> (3 - j) & 1) d.box(219 + j * 142, 500, 50, 50, null, ink.accent, 10)
    d.restore()
  }
  const { carry: carries } = add(input, b)
  const stable = step >= 4
  const carryName = 'C' + Math.floor(step)
  foot(d, stable ? `${input} + ${b} = ${input + b} · ${bits((input + b) & 15)}` : i === 7 && step >= 1 ? `${carryName} = ${carries[Math.floor(step)]} · next column settling` : 'Waiting for the low places to settle', stable ? ink.accent : ink.muted)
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
