import { diagram, ink } from './diagram.js'
import { badge, beatControls, bind, button, edge, fixed, flow, group, label, mono, panel, phase, range, recess, wireGrid } from './mathArt.js'

const blue = '#7bbcff', red = '#ff8d92', gold = ink.accent
const sigmoid = z => 1 / (1 + Math.exp(-z))
const clamp = (x, a, b) => Math.min(b, Math.max(a, x))
const zeros = [0, 0, 0]
const held = [1.25, .55, 1]
const num = (n, places = 3) => n.toFixed(places).replace('-', '−')
let seed = 130571
function random() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return seed / 4294967296
}
const linear = Array.from({ length: 40 }, (_, i) => {
  const x = (random() - .5) * 5, y = (random() - .5) * 5
  return [x, y, Number(x * .75 + y * .54 > 0)]
})
const ring = []
for (let label = 0; label < 2; label++) for (let i = 0; i < 24; i++) {
  const a = 2 * Math.PI * (i + random() * .4) / 24
  const r = label ? 1.73 + random() * .4 : .14 + random() * .5
  ring.push([r * Math.cos(a), r * Math.sin(a), label])
}
const splitAtTrain = (_, i) => i % 7 !== 0
const linearTrain = linear.filter(splitAtTrain)
const ringTrain = ring.filter(splitAtTrain)

function linearStep(weights, points, rate = 0) {
  let a = 0, b = 0, c = 0, loss = 0
  for (const [x, y, goal] of points) {
    const p = sigmoid(weights[0] * x + weights[1] * y + weights[2])
    const error = p - goal, slope = 2 * error * p * (1 - p)
    loss += error * error
    a += slope * x
    b += slope * y
    c += slope
  }
  const factor = rate / points.length
  weights[0] -= factor * a
  weights[1] -= factor * b
  weights[2] -= factor * c
  return loss / points.length
}
function initialNet() {
  return {
    hidden: Array.from({ length: 6 }, (_, i) => {
      const angle = Math.PI * i / 3
      return [1.6 * Math.cos(angle), 1.6 * Math.sin(angle), -1.6]
    }),
    output: [1, 1, 1, 1, 1, 1, -2.5],
  }
}
function ringPredict(net, x, y, signals) {
  let z = net.output[6]
  for (let i = 0; i < 6; i++) {
    const w = net.hidden[i], p = sigmoid(w[0] * x + w[1] * y + w[2])
    if (signals) signals[i] = p
    z += p * net.output[i]
  }
  return sigmoid(z)
}
function ringStep(net, rate = 0) {
  const dw = new Float64Array(25), signals = new Float64Array(6)
  let loss = 0
  for (const [x, y, goal] of ringTrain) {
    const p = ringPredict(net, x, y, signals), error = p - goal
    const dz = 2 * error * p * (1 - p)
    loss += error * error
    dw[24] += dz
    for (let i = 0; i < 6; i++) {
      const h = signals[i], dh = dz * net.output[i] * h * (1 - h), at = i * 4
      dw[at] += x * dh
      dw[at + 1] += y * dh
      dw[at + 2] += dh
      dw[at + 3] += dz * h
    }
  }
  const factor = rate / ringTrain.length
  net.output[6] -= dw[24] * factor
  for (let i = 0; i < 6; i++) {
    const row = net.hidden[i], at = i * 4
    row[0] -= dw[at] * factor
    row[1] -= dw[at + 1] * factor
    row[2] -= dw[at + 2] * factor
    net.output[i] -= dw[at + 3] * factor
  }
  return loss / ringTrain.length
}
const trainedRing = initialNet()
for (let i = 0; i < 1600; i++) ringStep(trainedRing, .8)
const ringLine = [0, 0, 0]
for (let i = 0; i < 300; i++) linearStep(ringLine, ringTrain, .8)

function tileField(model) {
  const extent = 2.7, count = 36, size = extent * 2 / count
  const field = []
  for (let i = 0; i < count; i++) for (let j = 0; j < count; j++) {
    const p = ringPredict(model, -extent + size * (j + .5), extent - size * (i + .5))
    field.push(p >= .5 ? 1 : 0)
  }
  return field
}
const fitField = tileField(trainedRing)
const canvasFields = new Map()
function fieldImage(field) {
  if (canvasFields.has(field)) return canvasFields.get(field)
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 144
  const c = canvas.getContext('2d')
  for (let i = 0; i < field.length; i++) {
    c.fillStyle = field[i] ? '#214358' : '#4d303b'
    c.fillRect(i % 36 * 4, Math.floor(i / 36) * 4, 4, 4)
  }
  if (canvasFields.size > 2) canvasFields.clear()
  canvasFields.set(field, canvas)
  return canvas
}
function point(d, x, y, yClass, r = 9, hollow = false) {
  if (yClass) d.dot(x, y, r, hollow ? recess : blue, blue, 2)
  else {
    d.beginPath()
    d.moveTo(x, y - r); d.lineTo(x - r, y + r); d.lineTo(x + r, y + r); d.closePath()
    d.strokeStyle = red; d.lineWidth = 2; d.fillStyle = hollow ? recess : red
    d.fill(); d.stroke()
  }
}
function boundary(d, weights, x, y, k) {
  const [a, b, c] = weights
  if (Math.abs(a) + Math.abs(b) < 1e-5) return
  if (Math.abs(b) > Math.abs(a)) d.line(x - 3 * k, y + (c - 3 * a) / b * k, x + 3 * k, y + (c + 3 * a) / b * k, gold, 4)
  else d.line(x + (3 * b - c) / a * k, y + 3 * k, x + (-3 * b - c) / a * k, y - 3 * k, gold, 4)
}
function plot(d, data, weights, x = 78, y = 130, size = 434, field, hideOne = false) {
  d.box(x, y, size, size, recess, edge)
  const k = size / 5.4, cx = x + size / 2, cy = y + size / 2
  d.save()
  d.beginPath(); d.rect(x + 1, y + 1, size - 2, size - 2); d.clip()
  if (field) d.drawImage(fieldImage(field), x, y, size, size)
  wireGrid(d, x, y, size / 8, 8, 8, '#36506a70')
  d.line(cx, y, cx, y + size, '#71819d80', 2)
  d.line(x, cy, x + size, cy, '#71819d80', 2)
  if (weights) boundary(d, weights, cx, cy, k)
  for (let i = 0; i < data.length; i++) {
    if (hideOne && !splitAtTrain(null, i)) continue
    const [px, py, goal] = data[i]
    point(d, cx + px * k, cy - py * k, goal, size > 390 ? 8 : 7, !splitAtTrain(null, i))
  }
  d.restore()
}
function plotPoint(d, index, px, py, x = 78, y = 130, size = 434, revealed = true) {
  const k = size / 5.4, cx = x + size / 2 + px * k, cy = y + size / 2 - py * k
  d.glow(cx, cy, 46, index ? blue : red)
  d.dot(cx, cy, 18, recess, ink.light)
  if (revealed) point(d, cx, cy, index, 11)
  else d.dot(cx, cy, 9, ink.muted)
}
function square(d, x, y, length, tone) {
  d.box(x, y - length, length, length, tone + '39', tone, 3, 3)
}
function trace(d, history, x, y, w, h, max = .3) {
  d.box(x, y, w, h, recess, edge)
  for (let i = 1; i < 4; i++) d.line(x, y + i * h / 4, x + w, y + i * h / 4, edge, 1)
  d.save()
  d.beginPath(); d.rect(x, y, w, h); d.clip()
  d.beginPath()
  for (let i = 0; i < history.length; i++) {
    const xx = x + 10 + (w - 20) * i / Math.max(12, history.length - 1)
    const yy = y + h - 8 - (h - 16) * history[i] / max
    if (!i) d.moveTo(xx, yy)
    else d.lineTo(xx, yy)
  }
  d.strokeStyle = ink.green; d.lineWidth = 4; d.stroke()
  d.restore()
}
function guess(d, s, f) {
  plot(d, linear, f.i === 2 ? [1, .7, s.bias] : null, 78, 130, 434, null, true)
  const x = f.i === 2 ? 1 : s.px, y = f.i === 2 ? 0 : s.py
  const goal = Number(x * .75 + y * .54 > 0)
  const reveal = f.i === 2 || (s.revealed ?? phase(f, .18, .49) > .9)
  plotPoint(d, goal, x, y, 78, 130, 434, reveal)
  point(d, 592, 197, 1, 13)
  label(d, 'Blue · 1', 627, 196, blue, 'left')
  point(d, 592, 247, 0, 13)
  label(d, 'Red · 0', 627, 247, red, 'left')
  if (f.i === 2) {
    mono(d, 'Bias ' + fixed(s.bias), 684, 379, 47, gold)
    label(d, 'Same tilt', 684, 425)
  } else {
    label(d, 'Held-out dot', 684, 371)
    mono(d, reveal ? (goal ? 'Blue' : 'Red') : '?', 684, 434, 62, reveal ? (goal ? blue : red) : ink.light)
  }
}
function weights(d, s, f) {
  const xx = [1, .6], values = [s.wx, s.wy]
  for (let i = 0; i < 2; i++) {
    const y = 209 + i * 195, color = values[i] < 0 ? red : blue
    badge(d, (i ? 'y ' : 'x ') + xx[i], 105, y - 40, 148, 78, blue)
    d.arrow(266, y, 414, y, color, 2 + Math.abs(values[i]) * 4)
    d.dot(452, y, 44, panel, color, 3)
    mono(d, fixed(values[i]), 452, y, 31, color)
    d.arrow(501, y, 671, 310, color, 2 + Math.abs(values[i]) * 4)
    label(d, 'Weight ' + (i + 1), 452, y + 72, color)
  }
  d.dot(724, 310, 51, recess, gold, 4)
  mono(d, fixed(s.wx + .6 * s.wy), 724, 311, 35, gold)
  label(d, 'Weighted sum', 724, 394, gold)
}
function curve(d, s, f) {
  const x = 200, y = 439, w = 511, h = 267
  d.box(77, 110, 746, 461, recess, edge, 32)
  d.arrow(x, y, x + w + 43, y, ink.muted)
  d.arrow(x, y, x, y - h - 24, ink.muted)
  for (let i = 0; i <= 10; i++) {
    d.line(x + i * w / 10, y - h, x + i * w / 10, y, edge, 1)
    if (i < 6) d.line(x, y - i * h / 5, x + w, y - i * h / 5, edge, 1)
  }
  d.beginPath()
  for (let i = 0; i <= 80; i++) {
    const xx = x + w * i / 80, yy = y - h * sigmoid(i / 8 - 5)
    if (!i) d.moveTo(xx, yy)
    else d.lineTo(xx, yy)
  }
  d.strokeStyle = blue; d.lineWidth = 5; d.stroke()
  const z = s.z, p = sigmoid(z)
  const px = x + (z + 5) / 10 * w, py = y - p * h
  d.line(x, py, px, py, gold, 3)
  d.line(px, py, px, y, gold, 3)
  d.glow(px, py, 56, gold); d.dot(px, py, 10, gold)
  mono(d, fixed(p, 4), 150, py, 32, gold)
  label(d, 'Score ' + fixed(z), 455, 489, gold)
  label(d, 'Sigmoid neuron', 455, 530)
}
function loss(d, s, f) {
  const p = sigmoid(s.one), loss = (1 - p) ** 2
  const length = 368 * (1 - p)
  const px = 673 - length
  square(d, px, 432, length, blue)
  d.line(305, 442, 677, 442, edge, 3)
  d.dot(px, 442, 9, gold); d.dot(673, 442, 9, blue)
  label(d, 'Guess ' + num(p, 4), px, 480, gold)
  label(d, 'Blue target 1', 674, 480, blue)
  mono(d, 'Loss ' + num(loss, 4), 450, 553, 49)
  badge(d, 'Blue point  (1, 0)', 110, 172, 320, 64, blue)
  label(d, 'Weight ' + num(s.one, 2), 270, 266)
}
function trials(d, s, f) {
  const rate = s.trial
  for (let i = 0; i < 3; i++) {
    const z = ((i - 1) * rate), p = sigmoid(z), color = i === s.tested ? gold : blue
    const x = 100 + 244 * i
    d.box(x, 157, 213, 362, panel, i === s.tested ? gold : edge, 13)
    label(d, i === 0 ? 'Left' : i === 1 ? 'Still' : 'Right', x + 106, 205, color)
    square(d, x + 28, 405, 244 * (1 - p), color)
    mono(d, num((1 - p) ** 2, 4), x + 106, 459, 37, color)
  }
  label(d, 'Compare loss on the same blue point', 450, 568)
}
function trainStep(s, count = 1) {
  for (let i = 0; i < count; i++) {
    linearStep(s.trainW, linearTrain, s.rate)
    s.losses.push(linearStep(s.trainW, linearTrain))
  }
  if (s.losses.length > 120) s.losses.splice(0, s.losses.length - 120)
  s.steps += count
}
function clearTraining(s) {
  s.trainW = [...zeros]
  s.losses = [linearStep(s.trainW, linearTrain)]
  s.steps = 0
  s.running = false
}
function training(d, s, f) {
  const auto = Math.floor(24 * phase(f, 0, .8))
  const weights = s.manual ? s.trainW : autoLinear[auto].weights
  const history = s.manual ? s.losses : autoLinear[auto].history
  plot(d, linear, weights, 67, 155, 389)
  label(d, 'Hollow points · held out', 262, 579)
  trace(d, history, 499, 233, 331, 265)
  label(d, 'Average training loss', 665, 179)
  mono(d, num(history.at(-1)), 669, 544, 44, ink.green)
  label(d, (s.manual ? s.steps : auto) + ' steps', 670, 589)
}
const autoLinear = []
{
  const w = [...zeros], history = [linearStep(w, linearTrain)]
  for (let i = 0; i <= 24; i++) {
    autoLinear.push({ weights: [...w], history: [...history] })
    linearStep(w, linearTrain, .8)
    history.push(linearStep(w, linearTrain))
  }
}
function limit(d, s, f) {
  const radians = s.tilt * Math.PI / 180
  const weights = [Math.cos(radians), Math.sin(radians), s.shift]
  plot(d, ring, s.fit ? ringLine : weights, 73, 121, 465)
  label(d, 'Center', 683, 206, red)
  point(d, 683, 254, 0, 21)
  label(d, 'Ring', 683, 356, blue)
  point(d, 683, 404, 1, 21)
  label(d, s.fit ? 'Best line trial' : 'Straight boundary', 683, 511, gold)
}
function bend(d, s, f) {
  const x = s.bend
  const inside = s.nonlinear ? sigmoid(2 * x) : 2 * x
  badge(d, fixed(x), 70, 244, 110, 91, blue)
  flow(d, f, 190, 290, 263, 290, blue)
  badge(d, s.nonlinear ? 'S(2x)' : '× 2', 269, 244, 146, 91, gold)
  flow(d, f, 425, 290, 499, 290, gold)
  badge(d, '× 3', 508, 244, 122, 91, gold)
  flow(d, f, 640, 290, 712, 290, gold)
  badge(d, fixed(3 * inside), 721, 244, 111, 91, ink.green)
  mono(d, 'One stretch:  6 × ' + fixed(x) + ' = ' + fixed(6 * x), 450, 449, 43)
  label(d, s.nonlinear ? 'The sigmoid changes the relationship' : 'Two stretches combine into one', 450, 526)
}
function network(d, s, f) {
  if (f.i === 10 && s.table) {
    label(d, 'Weight x           Weight y              Bias', 344, 134)
    for (let i = 0; i < 6; i++) {
      const y = 180 + i * 66, row = trainedRing.hidden[i]
      for (let j = 0; j < 3; j++) badge(d, num(row[j], 2), 128 + 146 * j, y, 132, 57, j === 2 ? gold : blue)
      flow(d, f, 558, y + 29, 649, y + 29, blue, i / 6)
      badge(d, 'S( Σ )', 663, y, 132, 57, ink.green)
    }
    return
  }
  if (f.i === 9 || f.i === 14) {
    plot(d, ring, s.useLine ? ringLine : null, 70, 130, 389, s.useLine ? null : fitField, f.i === 14)
    if (f.i === 14) plotPoint(d, held[2], held[0], held[1], 70, 130, 389, false)
    label(d, f.i === 14 ? (s.practice ? 'Practice · editable weights' : 'Inference · frozen weights') : s.useLine ? 'One straight line' : 'Six units · learned boundary', 264, 562)
  }
  const wide = f.i === 10
  const left = wide ? 159 : 530, right = wide ? 727 : 788, center = wide ? 447 : 662
  d.dot(left, 298, 31, panel, blue, 3); mono(d, 'x', left, 298, 30, blue)
  d.dot(left, 390, 31, panel, blue, 3); mono(d, 'y', left, 390, 30, blue)
  for (let i = 0; i < 6; i++) {
    const y = 159 + i * 74
    flow(d, f, left + 34, 298, center - 25, y, blue, i / 6)
    d.line(left + 34, 390, center - 25, y, '#69a8ff54', 2)
    flow(d, f, center + 26, y, right - 37, 345, gold, i / 6)
    d.dot(center, y, 23, panel, gold, 2)
    mono(d, 'S', center, y, 27, gold)
  }
  d.dot(right, 345, 34, recess, ink.green, 3)
  mono(d, f.i === 14 ? num(ringPredict(s.practice ? s.ring : trainedRing, held[0], held[1]), 2) : 'S', right, 345, 27, ink.green)
}
export function backprop(sign = -1, rate = 0) {
  const initial = sigmoid(.5 + .5 * sign)
  const dz = 2 * (initial - 1) * initial * (1 - initial)
  const out = dz * .5, h0 = dz * .25, h1 = dz * sign * .25
  const w0 = 1 - rate * out, w1 = sign - rate * out
  const p = sigmoid(w0 * sigmoid(-2 * rate * h0) + w1 * sigmoid(-2 * rate * h1))
  return { initial, p, dz, out, h0, h1, w0, w1, before: (initial - 1) ** 2, loss: (p - 1) ** 2 }
}
function back(d, s, f) {
  const rate = f.i === 13 ? (s.update ?? phase(f, .16, .45) > .7) ? s.stepSize : 0 : 0
  const data = backprop(s.sign, rate)
  if (f.i === 13 && s.showRing) {
    plot(d, ring, null, 70, 130, 389, s.field)
    trace(d, s.ringLoss, 499, 210, 331, 246)
    label(d, 'Ring training loss', 665, 165)
    mono(d, num(s.ringLoss.at(-1)), 665, 510, 40, ink.green)
    return
  }
  const reverse = f.i === 12 || s.backward
  const x1 = 159, x2 = 451, x3 = 738
  const flash = f.i === 11 ? s.lastDial : -1
  const forward = f.i === 11 && flash >= 0 ? sigmoid(.5 + .5 * s.sign + .05) : data.p
  d.dot(x1, 208, 39, panel, blue, 3)
  d.dot(x1, 388, 39, panel, blue, 3)
  mono(d, 'x = 1', x1, 208, 30, blue)
  mono(d, 'y = 1', x1, 388, 30, blue)
  for (let i = 0; i < 2; i++) {
    const y = 209 + i * 179, outgoing = i ? data.w1 : data.w0
    const slope = i ? data.h1 : data.h0, tone = outgoing < 0 ? red : blue
    const b = i ? 388 : 208
    d.line(x1 + 44, 208, x2 - 46, y, '#7bbcff68', 3)
    d.line(x1 + 44, 388, x2 - 46, y, '#7bbcff68', 3)
    d.dot(x2, y, 40, panel, tone, 3)
    mono(d, 'S', x2, y, 36, tone)
    flow(d, f, reverse ? x3 - 50 : x2 + 47, reverse ? 297 : b,
      reverse ? x2 + 47 : x3 - 50, reverse ? b : 297, flash === i ? gold : tone, .23 * i)
    label(d, reverse ? 'Slope ' + num(data.out, 4) : 'Weight ' + num(outgoing + (flash === i ? .1 : 0), 2), 596, y + (i ? 48 : -52), tone)
    if (f.i === 12) {
      flow(d, f, x2 - 46, y, x1 + 44, 208, tone, .37)
      flow(d, f, x2 - 46, y, x1 + 44, 388, tone, .59)
      label(d, 'Two slopes ' + num(slope, 4), 304, y + (i ? 67 : -55), tone)
    } else if (f.i === 13) label(d, 'Two dials ' + num(-rate * slope, 2), 301, y + (i ? 69 : -57), tone)
    else label(d, 'S(0) = 0.5', x2, y + 59, tone)
  }
  d.dot(x3, 297, 46, recess, gold, 3)
  mono(d, num(forward), x3, 297, 31, gold)
  const len0 = 120 * (1 - data.initial), len1 = 120 * (1 - forward)
  square(d, 104, 555, len0, blue)
  square(d, 496, 555, len1, ink.green)
  label(d, 'Before  ' + num(data.before), 233, 572)
  label(d, 'Loss  ' + num((1 - forward) ** 2), 647, 572, ink.green)
}
const views = [guess, weights, guess, curve, loss, trials, training, limit, bend, network, network, back, back, back, network]
export function create(ctx) {
  return diagram(ctx, {
    html: group('0', range('px', 'Dot x', -2, 2, 1, .25) + range('py', 'Dot y', -2, 2, 0, .25) + button('revealed', 'Reveal / cover')) +
      group('1', range('wx', 'Weight x', -2, 2, 1, .1) + range('wy', 'Weight y', -2, 2, .5, .1)) +
      group('2', range('bias', 'Bias', -3, 3, 0, .1)) + group('3', range('z', 'Score', -5, 5, 0, .1)) +
      group('4', range('one', 'Weight', -1, 2, 0, .05) + button('example', 'Raise by 0.2')) +
      group('5', range('trial', 'Trial size', .05, 1, .2, .05) + button('test', 'Next trial')) +
      group('6', button('step', 'Step') + button('running', 'Run / pause') + button('restart', 'Reset')) +
      group('7', range('tilt', 'Angle', 0, 180, 27) + range('shift', 'Move line', -2, 2, 0, .1) + button('fit', 'Try fitted line')) +
      group('8', range('bend', 'Input', -2, 2, .65, .05) + button('nonlinear', 'Toggle sigmoid')) +
      group('9', button('useLine', 'Line / learned fence')) + group('10', button('table', 'Dials / table')) +
      group('11', button('lastDial', 'Raise next output dial')) + group('12', button('sign', 'Switch outgoing sign')) +
      group('13', range('stepSize', 'Step size', 0, 2, .8, .05) + button('update', 'Apply / undo') + button('showRing', 'Ring practice step')) +
      group('14', button('practice', 'Practice / guess')),
    setup(root, s, redraw) {
      bind(root, s, redraw, (state, key, value, el) => {
        switch (key) {
          case 'step': s.manual = true; trainStep(s); break
          case 'restart': s.manual = true; clearTraining(s); break
          case 'running':
            s.manual = true
            s.running = !s.running
            clearInterval(s.timer)
            if (s.running) {
              s.timer = setInterval(() => {
                if (!s.running || root.hidden || s.beat !== 6) {
                  s.running = false
                  clearInterval(s.timer)
                  el.setAttribute('aria-pressed', 'false')
                  return
                }
                trainStep(s)
                redraw()
              }, 200)
            }
            el.setAttribute('aria-pressed', s.running)
            break
          case 'test': s.tested = (s.tested + 1) % 3; break
          case 'lastDial': s.lastDial = (s.lastDial + 2) % 3 - 1; break
          case 'sign': s.sign *= -1; break
          case 'example':
            s.one = .2
            root.querySelector('[data-action="one"]').value = .2
            break
          case 'showRing':
            s.showRing = true
            for (let i = 0; i < 16; i++) ringStep(s.ring, .8)
            s.ringLoss.push(ringStep(s.ring))
            s.field = tileField(s.ring)
            break
          case 'practice':
            s.practice = !s.practice
            if (s.practice) ringStep(s.ring, .8)
            el.setAttribute('aria-pressed', s.practice)
            break
          case 'update':
            s.showRing = false
            s.update = !(s.update ?? s.lastDefaultUpdate)
            el.setAttribute('aria-pressed', s.update)
            break
          default:
            if (el.tagName === 'BUTTON') {
              s[key] = !s[key]
              el.setAttribute('aria-pressed', s[key])
            } else s[key] = Number(value)
        }
      })
    },
    reset(s) {
      clearInterval(s.timer)
      clearTraining(s)
      const ring = initialNet()
      Object.assign(s, { px: 1, py: 0, revealed: null, wx: 1, wy: .5, bias: 0, z: 0,
        one: 0, trial: .2, tested: 1, rate: .8, manual: false, tilt: 27, shift: 0, fit: false,
        bend: .65, nonlinear: false, useLine: false, table: false, lastDial: -1, sign: -1,
        stepSize: .8, update: null, showRing: false, ring, field: tileField(ring),
        ringLoss: [ringStep(ring)], practice: false })
      s.resetInputs?.()
    },
    draw(d, s, f) {
      beatControls(f)
      s.beat = f.i
      s.lastDefaultUpdate = phase(f, .16, .45) > .7
      f.unit('Training diagram')
      views[f.i](d, s, f)
    },
  })
}
