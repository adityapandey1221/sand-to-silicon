import { diagram, ink } from './diagram.js'
import { badge, beatControls, bind, button, edge, fixed, flow, group, label, mono, panel, phase, range, recess, wireGrid } from './mathArt.js'

const blue = '#7bbcff', red = '#ff8d92', gold = ink.accent
const brightInk = '#eaf3fc'
const axisInk = '#c2d6eb'
const gridInk = '#3c5775'
const frameInk = '#557394'
const sigmoid = z => 1 / (1 + Math.exp(-z))
const zeros = [0, 0, 0]
const held = [1.25, .55, 1]
const num = (n, places = 3) => n.toFixed(places).replace('-', '−')

export const formulas = {
  '15.04': {
    tex: '\\sigma(z) = \\frac{1}{1 + e^{-z}}',
    note: 'Squeezes any score z smoothly between 0 and 1',
    aria: 'sigma of z equals 1 divided by 1 plus e to the minus z',
  },
  '15.05': {
    tex: 'L = (\\hat{y} - y)^2',
    note: 'Squared error loss: area of the mistake square',
    aria: 'L equals y hat minus y, squared',
  },
  '15.14': {
    tex: 'w_{\\text{new}} = w - \\eta\\,\\frac{\\partial L}{\\partial w}',
    note: 'Nudge each weight opposite its slope to lower loss',
    aria: 'w new equals w minus eta times partial L over partial w',
  },
}

let seed = 130571
function random() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return seed / 4294967296
}
const linear = Array.from({ length: 40 }, () => {
  const x = (random() - .5) * 5, y = (random() - .5) * 5
  return [x, y, Number(x * .75 + y * .54 > 0)]
})
const ring = []
for (let lbl = 0; lbl < 2; lbl++) for (let i = 0; i < 24; i++) {
  const a = 2 * Math.PI * (i + random() * .4) / 24
  const r = lbl ? 1.73 + random() * .4 : .14 + random() * .5
  ring.push([r * Math.cos(a), r * Math.sin(a), lbl])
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

// Precomputed 3-cut composition fields for 15.09 ("Why bend the line?")
const threeCuts = [Math.PI / 2, Math.PI / 2 + 2 * Math.PI / 3, Math.PI / 2 + 4 * Math.PI / 3].map(a => [Math.cos(a), Math.sin(a), -1.02])
function makeGridField(fn, smooth = true) {
  const extent = 2.7, count = 48, size = extent * 2 / count
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = count * 3
  const c = canvas.getContext('2d')
  for (let i = 0; i < count; i++) for (let j = 0; j < count; j++) {
    const x = -extent + size * (j + .5), y = extent - size * (i + .5)
    const p = fn(x, y)
    if (smooth) {
      const r = Math.round(98 * (1 - p) + 33 * p)
      const g = Math.round(46 * (1 - p) + 84 * p)
      const b = Math.round(62 * (1 - p) + 122 * p)
      c.fillStyle = `rgb(${r},${g},${b})`
    } else {
      c.fillStyle = p >= .5 ? '#235273' : '#623143'
    }
    c.fillRect(j * 3, i * 3, 3, 3)
  }
  return canvas
}
let bendCanvases = null
function getBendCanvases() {
  if (bendCanvases) return bendCanvases
  const cuts = threeCuts.map(([wx, wy, wb]) =>
    makeGridField((x, y) => sigmoid(3.4 * (wx * x + wy * y + wb)), true)
  )
  const combined = makeGridField((x, y) => {
    let sum = 0
    for (const [wx, wy, wb] of threeCuts) sum += sigmoid(3.4 * (wx * x + wy * y + wb))
    return sigmoid(4.5 * (sum - 0.56))
  }, true)
  const linearCollapse = makeGridField((x, y) => {
    const z = 0.72 * x + 0.55 * y - 0.15
    return sigmoid(3.2 * z)
  }, true)
  bendCanvases = { cuts, combined, linearCollapse }
  return bendCanvases
}

const canvasFields = new Map()
function fieldImage(field) {
  if (canvasFields.has(field)) return canvasFields.get(field)
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 144
  const c = canvas.getContext('2d')
  for (let i = 0; i < field.length; i++) {
    c.fillStyle = field[i] ? '#23506e' : '#5e3141'
    c.fillRect(i % 36 * 4, Math.floor(i / 36) * 4, 4, 4)
  }
  if (canvasFields.size > 2) canvasFields.clear()
  canvasFields.set(field, canvas)
  return canvas
}

function pill(d, text, cx, cy, w, h, color, fill = panel, size = 28) {
  d.box(cx - w / 2, cy - h / 2, w, h, fill, color, 12, 2.4)
  mono(d, text, cx, cy, size, color)
}

function point(d, x, y, yClass, r = 10, hollow = false) {
  if (yClass) d.dot(x, y, r, hollow ? '#0e1b2b' : blue, hollow ? blue : '#d9ecff', hollow ? 3 : 1.8)
  else {
    d.beginPath()
    d.moveTo(x, y - r * 1.08); d.lineTo(x - r * 1.05, y + r * 0.92); d.lineTo(x + r * 1.05, y + r * 0.92); d.closePath()
    d.strokeStyle = hollow ? red : '#ffd8db'; d.lineWidth = hollow ? 3 : 1.6; d.fillStyle = hollow ? '#0e1b2b' : red
    d.fill(); d.stroke()
  }
}

function boundary(d, weights, x, y, k, color = gold, width = 4.8, dashed = false) {
  const [a, b, c] = weights
  if (Math.abs(a) + Math.abs(b) < 1e-5) return
  d.save()
  if (dashed) d.setLineDash([8, 6])
  if (Math.abs(b) > Math.abs(a)) d.line(x - 3 * k, y + (c - 3 * a) / b * k, x + 3 * k, y + (c + 3 * a) / b * k, color, width)
  else d.line(x + (3 * b - c) / a * k, y + 3 * k, x + (-3 * b - c) / a * k, y - 3 * k, color, width)
  d.restore()
}

function plot(d, data, weights, x = 78, y = 130, size = 434, field, hideOne = false) {
  d.box(x, y, size, size, '#0d1a29', frameInk, 16, 2.6)
  const k = size / 5.4, cx = x + size / 2, cy = y + size / 2
  d.save()
  d.beginPath(); d.roundRect(x + 2, y + 2, size - 4, size - 4, 14); d.clip()
  if (field) d.drawImage(fieldImage(field), x, y, size, size)
  wireGrid(d, x, y, size / 8, 8, 8, gridInk)
  d.line(cx, y, cx, y + size, axisInk, 2.4)
  d.line(x, cy, x + size, cy, axisInk, 2.4)
  if (weights) boundary(d, weights, cx, cy, k)
  const r = size > 440 ? 11.5 : size > 380 ? 10 : 8.5
  for (let i = 0; i < data.length; i++) {
    if (hideOne && !splitAtTrain(null, i)) continue
    const [px, py, goal] = data[i]
    point(d, cx + px * k, cy - py * k, goal, r, !splitAtTrain(null, i))
  }
  d.restore()
}

function plotPoint(d, index, px, py, x = 78, y = 130, size = 434, revealed = true) {
  const k = size / 5.4, cx = x + size / 2 + px * k, cy = y + size / 2 - py * k
  d.glow(cx, cy, 52, index ? blue : red)
  d.dot(cx, cy, 20, recess, ink.light, 3)
  if (revealed) point(d, cx, cy, index, 12)
  else d.dot(cx, cy, 9, '#b6cbe2')
}

function square(d, x, y, length, tone) {
  d.box(x, y - length, length, length, tone + '42', tone, 4, 3.2)
}

function trace(d, history, x, y, w, h, max = .3) {
  d.box(x, y, w, h, '#0d1a29', frameInk, 16, 2.6)
  const padL = 62, padR = 18, padT = 20, padB = 34
  const gx = x + padL, gy = y + padT, gw = w - padL - padR, gh = h - padT - padB
  for (let i = 0; i <= 3; i++) {
    const ly = gy + i * gh / 3
    d.line(gx, ly, gx + gw, ly, i === 3 ? axisInk : gridInk, i === 3 ? 2.4 : 1.5)
    const val = (max * (1 - i / 3)).toFixed(2)
    mono(d, val, gx - 10, ly, 21, '#b8cde4', 'right')
  }
  d.line(gx, gy - 4, gx, gy + gh, axisInk, 2.4)
  d.text('Training steps', gx + gw, gy + gh + 19, 20, '#b8cde4', 'right', 600)

  if (!history.length) return
  const pts = []
  const denom = Math.max(12, history.length - 1)
  for (let i = 0; i < history.length; i++) {
    const xx = gx + gw * i / denom
    const yy = gy + gh - gh * Math.min(1, history[i] / max)
    pts.push([xx, yy])
  }
  d.save()
  d.beginPath(); d.rect(gx, gy - 4, gw + 4, gh + 6); d.clip()
  // Soft fill under curve
  d.beginPath()
  d.moveTo(pts[0][0], gy + gh)
  for (const [px, py] of pts) d.lineTo(px, py)
  d.lineTo(pts.at(-1)[0], gy + gh)
  d.closePath()
  d.fillStyle = ink.green + '28'
  d.fill()
  // Bright curve stroke
  d.beginPath()
  for (let i = 0; i < pts.length; i++) {
    if (!i) d.moveTo(pts[i][0], pts[i][1])
    else d.lineTo(pts[i][0], pts[i][1])
  }
  d.strokeStyle = ink.green; d.lineWidth = 4.8; d.stroke()
  d.restore()
  const [lx, ly] = pts.at(-1)
  d.glow(lx, ly, 24, ink.green)
  d.dot(lx, ly, 6.5, ink.green, '#0a1420', 2)
}

function guess(d, s, f) {
  plot(d, linear, f.i === 2 ? [1, .7, s.bias] : null, 58, 118, 452, null, true)
  const x = f.i === 2 ? 1 : s.px, y = f.i === 2 ? 0 : s.py
  const goal = Number(x * .75 + y * .54 > 0)
  const reveal = f.i === 2 || (s.revealed ?? phase(f, .18, .49) > .9)
  plotPoint(d, goal, x, y, 58, 118, 452, reveal)
  d.box(548, 148, 294, 134, panel, frameInk, 16, 2.2)
  point(d, 596, 190, 1, 14)
  d.text('Blue · 1', 632, 190, 30, blue, 'left', 700)
  point(d, 596, 244, 0, 14)
  d.text('Red · 0', 632, 244, 30, red, 'left', 700)
  d.box(548, 320, 294, 164, panel, f.i === 2 ? gold + '99' : frameInk, 16, 2.2)
  if (f.i === 2) {
    mono(d, 'Bias ' + fixed(s.bias), 695, 382, 46, gold)
    d.text('Same tilt, shifted line', 695, 440, 25, brightInk, 'center', 600)
  } else {
    d.text('Held-out dot', 695, 368, 28, '#c8daf0', 'center', 600)
    mono(d, reveal ? (goal ? 'Blue' : 'Red') : '?', 695, 434, 62, reveal ? (goal ? blue : red) : ink.light)
  }
}

function weights(d, s, f) {
  const xx = [1, .6], values = [s.wx, s.wy]
  for (let i = 0; i < 2; i++) {
    const y = 200 + i * 204, color = values[i] < 0 ? red : blue
    badge(d, (i ? 'y = ' : 'x = ') + xx[i], 76, y - 42, 166, 82, blue)
    d.arrow(254, y, 404, y, color, 2.5 + Math.abs(values[i]) * 4.5)
    d.dot(450, y, 48, panel, color, 3.4)
    mono(d, fixed(values[i]), 450, y, 34, color)
    d.arrow(504, y, 676, 302, color, 2.5 + Math.abs(values[i]) * 4.5)
    d.text('Weight ' + (i + 1), 450, y + 76, 29, color, 'center', 700)
  }
  d.dot(736, 302, 56, recess, gold, 4)
  mono(d, fixed(s.wx + .6 * s.wy), 736, 302, 38, gold)
  d.text('Weighted sum', 736, 392, 30, gold, 'center', 700)
}

function curve(d, s, f) {
  const x = 186, y = 436, w = 552, h = 266
  d.box(62, 102, 776, 474, '#0d1a29', frameInk, 24, 2.6)
  for (let i = 0; i <= 10; i++) {
    d.line(x + i * w / 10, y - h, x + i * w / 10, y, gridInk, 1.5)
    if (i < 6) d.line(x, y - i * h / 5, x + w, y - i * h / 5, gridInk, 1.5)
  }
  d.arrow(x - 10, y, x + w + 38, y, axisInk, 2.8)
  d.arrow(x, y + 8, x, y - h - 26, axisInk, 2.8)
  mono(d, '1.0', x - 18, y - h, 24, '#c4d8ee', 'right')
  mono(d, '0.5', x - 18, y - h / 2, 24, '#c4d8ee', 'right')
  mono(d, '0', x - 18, y, 24, '#c4d8ee', 'right')
  mono(d, '−4', x + w * 0.1, y + 26, 24, '#b8cde4')
  mono(d, '0', x + w * 0.5, y + 26, 24, '#b8cde4')
  mono(d, '+4', x + w * 0.9, y + 26, 24, '#b8cde4')

  d.beginPath()
  for (let i = 0; i <= 80; i++) {
    const xx = x + w * i / 80, yy = y - h * sigmoid(i / 8 - 5)
    if (!i) d.moveTo(xx, yy)
    else d.lineTo(xx, yy)
  }
  d.strokeStyle = blue; d.lineWidth = 5.5; d.stroke()

  const z = s.z, p = sigmoid(z)
  const px = x + (z + 5) / 10 * w, py = y - p * h
  d.save()
  d.setLineDash([7, 5])
  d.line(x, py, px, py, gold, 3.2)
  d.line(px, py, px, y, gold, 3.2)
  d.restore()
  d.glow(px, py, 58, gold); d.dot(px, py, 11, gold, '#0a1420', 2.5)
  pill(d, fixed(p, 3), Math.min(x + w - 58, Math.max(x + 68, px + 76)), Math.max(y - h + 30, py - 34), 104, 42, gold, '#1a2029', 25)
  d.text('Score z = ' + fixed(z) + '   ·   Guess = ' + fixed(p, 3), 450, 500, 32, gold, 'center', 700)
  d.text('Sigmoid neuron', 450, 544, 28, '#cfe0f4', 'center', 600)
}

function loss(d, s, f) {
  const p = sigmoid(s.one), err = 1 - p, sqLoss = err * err
  const length = 368 * err
  const px = 678 - length
  square(d, px, 424, length, blue)
  d.line(292, 434, 692, 434, axisInk, 3.5)
  d.dot(px, 434, 11, gold, '#0a1420', 2)
  d.dot(678, 434, 11, blue, '#0a1420', 2)
  if (length > 56) {
    mono(d, 'gap ' + num(err, 2), px + length / 2, 424 - length / 2, 30, brightInk)
  }
  d.text('Guess ' + num(p, 3), Math.min(px, 502), 478, 30, gold, 'center', 700)
  d.text('Target 1', 678, 478, 30, blue, 'center', 700)
  d.box(262, 520, 376, 72, '#102432', gold, 14, 2.4)
  mono(d, 'Loss  ' + num(sqLoss, 4), 450, 556, 44, brightInk)
  badge(d, 'Blue point  (1, 0)', 86, 142, 336, 68, blue)
  d.text('Weight ' + num(s.one, 2), 254, 240, 30, '#cfe0f4', 'center', 650)
}

function trials(d, s, f) {
  const rate = s.trial
  for (let i = 0; i < 3; i++) {
    const z = ((i - 1) * rate), p = sigmoid(z), active = i === s.tested, color = active ? gold : blue
    const x = 76 + 258 * i
    d.box(x, 138, 232, 374, panel, active ? gold : frameInk, 16, active ? 3 : 2)
    d.text(i === 0 ? 'Turn Left' : i === 1 ? 'Hold Still' : 'Turn Right', x + 116, 188, 30, color, 'center', 700)
    square(d, x + 32, 404, 244 * (1 - p), color)
    mono(d, num((1 - p) ** 2, 4), x + 116, 462, 38, color)
  }
  d.text('Compare loss on the same blue point', 450, 566, 30, brightInk, 'center', 650)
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
  plot(d, linear, weights, 42, 118, 418)
  d.text('Hollow dots · held out', 251, 572, 30, '#d2e2f4', 'center', 650)
  d.text('Average training loss', 674, 144, 32, brightInk, 'center', 700)
  trace(d, history, 490, 174, 368, 286)
  mono(d, num(history.at(-1)), 674, 514, 50, ink.green)
  d.text((s.manual ? s.steps : auto) + ' steps', 674, 572, 30, '#cde0f4', 'center', 650)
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
  plot(d, ring, s.fit ? ringLine : weights, 46, 102, 488)
  d.box(568, 134, 284, 290, panel, frameInk, 18, 2.4)
  d.text('Center', 710, 184, 32, red, 'center', 700)
  point(d, 710, 238, 0, 22)
  d.text('Ring', 710, 324, 32, blue, 'center', 700)
  point(d, 710, 376, 1, 22)
  pill(d, s.fit ? 'Best straight line' : 'Straight boundary', 710, 506, 284, 62, gold, '#251d12', 27)
}

function miniCutPlot(d, canvasImg, cutWeights, x, y, size, titleText) {
  d.box(x, y, size, size, '#0d1a29', frameInk, 12, 2.2)
  const k = size / 5.4, cx = x + size / 2, cy = y + size / 2
  d.save()
  d.beginPath(); d.roundRect(x + 2, y + 2, size - 4, size - 4, 10); d.clip()
  d.drawImage(canvasImg, x, y, size, size)
  d.line(cx, y, cx, y + size, '#c2d6eb55', 1.4)
  d.line(x, cy, x + size, cy, '#c2d6eb55', 1.4)
  boundary(d, cutWeights, cx, cy, k, gold, 3.4)
  for (let i = 0; i < ring.length; i += 2) {
    const [px, py, goal] = ring[i]
    point(d, cx + px * k, cy - py * k, goal, 4.5, false)
  }
  d.restore()
  d.text(titleText, x + size / 2, y - 18, 25, gold, 'center', 700)
}

function bend(d, s, f) {
  // 15.09: Show 3 individual straight-line neuron cuts visibly combining into a curved ring boundary
  const { cuts, combined, linearCollapse } = getBendCanvases()
  const useCurved = !s.nonlinear
  const miniSize = 126
  const miniX = 62
  const miniYs = [102, 276, 450]
  const mixX = 342, mixY = 340

  for (let i = 0; i < 3; i++) {
    miniCutPlot(d, cuts[i], threeCuts[i], miniX, miniYs[i], miniSize, 'Neuron ' + (i + 1) + ' cut')
    flow(d, f, miniX + miniSize + 10, miniYs[i] + miniSize / 2, mixX - 42, mixY, gold, i / 3)
  }

  // Mix / Sigmoid combiner node
  d.dot(mixX, mixY, 38, '#172536', useCurved ? ink.green : red, 3.5)
  mono(d, useCurved ? 'S(Σ)' : 'Σ', mixX, mixY, 30, useCurved ? ink.green : red)
  d.text(useCurved ? 'Mix smooth' : 'No bend', mixX, mixY + 58, 24, useCurved ? ink.green : red, 'center', 700)
  d.text(useCurved ? 'cuts' : '(linear)', mixX, mixY + 86, 24, useCurved ? ink.green : red, 'center', 700)
  flow(d, f, mixX + 42, mixY, 456, mixY, useCurved ? ink.green : red, 0.5)

  // Large combined decision-boundary plot on the right
  const rx = 468, ry = 136, rSize = 382
  const k = rSize / 5.4, cx = rx + rSize / 2, cy = ry + rSize / 2
  d.text(useCurved ? 'Combined curved boundary' : 'Without sigmoid: collapses to 1 line', rx + rSize / 2, 102, 28, useCurved ? ink.green : red, 'center', 700)
  d.box(rx, ry, rSize, rSize, '#0d1a29', useCurved ? ink.green : red, 16, 2.8)
  d.save()
  d.beginPath(); d.roundRect(rx + 2, ry + 2, rSize - 4, rSize - 4, 14); d.clip()
  d.drawImage(useCurved ? combined : linearCollapse, rx, ry, rSize, rSize)
  wireGrid(d, rx, ry, rSize / 8, 8, 8, '#3c577566')
  d.line(cx, ry, cx, ry + rSize, '#c2d6eb77', 2)
  d.line(rx, cy, rx + rSize, cy, '#c2d6eb77', 2)
  if (useCurved) {
    // Show the 3 dashed straight neuron cuts contributing to the curved loop
    for (const cw of threeCuts) boundary(d, cw, cx, cy, k, '#ffe29a88', 2.4, true)
    // Trace the smooth closed curved loop around the center
    d.beginPath()
    const steps = 72
    for (let i = 0; i <= steps; i++) {
      const a = 2 * Math.PI * i / steps
      // Exact contour radius where sum of 3 outward sigmoids equals 0.56
      let lo = 0.2, hi = 2.4
      for (let it = 0; it < 12; it++) {
        const mid = (lo + hi) / 2
        const px = mid * Math.cos(a), py = mid * Math.sin(a)
        let sum = 0
        for (const [wx, wy, wb] of threeCuts) sum += sigmoid(3.4 * (wx * px + wy * py + wb))
        if (sum < 0.56) lo = mid
        else hi = mid
      }
      const rad = (lo + hi) / 2
      const vx = cx + rad * Math.cos(a) * k, vy = cy - rad * Math.sin(a) * k
      if (!i) d.moveTo(vx, vy)
      else d.lineTo(vx, vy)
    }
    d.closePath()
    d.strokeStyle = gold; d.lineWidth = 5; d.stroke()
  } else {
    boundary(d, [0.72, 0.55, -0.15], cx, cy, k, gold, 4.8)
  }
  for (let i = 0; i < ring.length; i++) {
    const [px, py, goal] = ring[i]
    point(d, cx + px * k, cy - py * k, goal, 9.5, !splitAtTrain(null, i))
  }
  d.restore()

  // Show interactive probe marker when user moves Input slider away from default
  if (Math.abs(s.bend - 0.65) > 0.01) {
    const ppx = cx + s.bend * k, ppy = cy
    d.dot(ppx, ppy, 12, 'transparent', '#ffffff', 3)
  }
  d.text(useCurved ? '3 straight cuts + sigmoid bend = closed loop around center' : 'Straight sums without sigmoid stay a single flat line', 450, 622, 27, brightInk, 'center', 650)
}

function network(d, s, f) {
  if (f.i === 10 && s.table) {
    d.text('Weight x              Weight y                 Bias', 350, 128, 30, brightInk, 'center', 700)
    for (let i = 0; i < 6; i++) {
      const y = 172 + i * 70, row = trainedRing.hidden[i]
      for (let j = 0; j < 3; j++) badge(d, num(row[j], 2), 110 + 156 * j, y, 142, 60, j === 2 ? gold : blue)
      flow(d, f, 578, y + 30, 666, y + 30, blue, i / 6)
      badge(d, 'S( Σ )', 678, y, 142, 60, ink.green)
    }
    return
  }
  if (f.i === 9 || f.i === 14) {
    plot(d, ring, s.useLine ? ringLine : null, 46, 116, 416, s.useLine ? null : fitField, f.i === 14)
    if (f.i === 14) plotPoint(d, held[2], held[0], held[1], 46, 116, 416, false)
    d.text(f.i === 14 ? (s.practice ? 'Practice · editable weights' : 'Inference · frozen weights') : s.useLine ? 'One straight line' : 'Six units · learned boundary', 254, 568, 30, brightInk, 'center', 650)
  }
  const wide = f.i === 10
  const left = wide ? 146 : 526, right = wide ? 752 : 814, center = wide ? 450 : 672
  if (wide) {
    d.text('Inputs', left, 100, 29, blue, 'center', 700)
    d.text('Layer of 6 neurons', center, 100, 29, gold, 'center', 700)
    d.text('Output', right, 100, 29, ink.green, 'center', 700)
  }
  d.dot(left, 286, 34, panel, blue, 3.2); mono(d, 'x', left, 286, 32, blue)
  d.dot(left, 396, 34, panel, blue, 3.2); mono(d, 'y', left, 396, 32, blue)
  for (let i = 0; i < 6; i++) {
    const y = 152 + i * 76
    flow(d, f, left + 38, 286, center - 28, y, blue, i / 6)
    d.line(left + 38, 396, center - 28, y, '#7bbcff70', 2.4)
    flow(d, f, center + 28, y, right - 40, 342, gold, i / 6)
    d.dot(center, y, 25, panel, gold, 2.6)
    mono(d, 'S', center, y, 28, gold)
  }
  d.dot(right, 342, 38, recess, ink.green, 3.5)
  mono(d, f.i === 14 ? num(ringPredict(s.practice ? s.ring : trainedRing, held[0], held[1]), 2) : 'S', right, 342, 29, ink.green)
}

export function backprop(sign = -1, rate = 0) {
  const initial = sigmoid(.5 + .5 * sign)
  const dz = 2 * (initial - 1) * initial * (1 - initial)
  const out = dz * .5, h0 = dz * .25, h1 = dz * sign * .25
  const w0 = 1 - rate * out, w1 = sign - rate * out
  const p = sigmoid(w0 * sigmoid(-2 * rate * h0) + w1 * sigmoid(-2 * rate * h1))
  return { initial, p, dz, out, h0, h1, w0, w1, before: (initial - 1) ** 2, loss: (p - 1) ** 2 }
}

function gradFlow(d, f, x0, y0, x1, y1, color, offset = 0, vivid = false) {
  const width = vivid ? 4.8 : 3.4
  d.arrow(x0, y0, x1, y1, vivid ? color : color + 'cc', width)
  if (f.reduced) return
  const base = ((f.clock ?? f.t ?? 0) * (vivid ? 0.85 : 0.72) + offset) % 1
  const count = vivid ? 2 : 1
  for (let k = 0; k < count; k++) {
    const t = (base + k * 0.5) % 1
    const x = x0 + (x1 - x0) * t
    const y = y0 + (y1 - y0) * t
    if (vivid) d.glow(x, y, 22, color)
    d.dot(x, y, vivid ? 6.5 : 5, vivid ? '#ffffff' : color, color, 2)
  }
}

function back(d, s, f) {
  const rate = f.i === 13 ? (s.update ?? phase(f, .16, .45) > .7) ? s.stepSize : 0 : 0
  const data = backprop(s.sign, rate)
  if (f.i === 13 && s.showRing) {
    plot(d, ring, null, 42, 118, 418, s.field)
    d.text('Ring training loss', 674, 144, 32, brightInk, 'center', 700)
    trace(d, s.ringLoss, 490, 174, 368, 286)
    mono(d, num(s.ringLoss.at(-1)), 674, 514, 50, ink.green)
    return
  }

  const reverse = f.i === 12 || s.backward
  const x1 = 104, x2 = 450, x3 = 792
  const yTop = 200, yBot = 408, yMid = 304
  const flash = f.i === 11 ? s.lastDial : -1
  const forward = f.i === 11 && flash >= 0 ? sigmoid(.5 + .5 * s.sign + .05) : data.p

  // Left-to-middle crossing wires (drawn first so nodes & outer pills sit cleanly above)
  for (let i = 0; i < 2; i++) {
    const y = i ? yBot : yTop
    const outgoing = i ? data.w1 : data.w0
    const tone = outgoing < 0 ? red : blue
    if (reverse) {
      gradFlow(d, f, x2 - 48, y, x1 + 48, yTop, tone, .18 + i * .33, true)
      gradFlow(d, f, x2 - 48, y, x1 + 48, yBot, tone, .48 + i * .33, true)
    } else {
      d.line(x1 + 48, yTop, x2 - 48, y, '#7bbcff88', 3.2)
      d.line(x1 + 48, yBot, x2 - 48, y, '#7bbcff88', 3.2)
    }
  }

  // Middle-to-right wires (forward or vivid right-to-left error gradient)
  for (let i = 0; i < 2; i++) {
    const y = i ? yBot : yTop
    const outgoing = i ? data.w1 : data.w0
    const tone = outgoing < 0 ? red : blue
    const wireTone = flash === i ? gold : tone
    gradFlow(
      d, f,
      reverse ? x3 - 54 : x2 + 48, reverse ? yMid : y,
      reverse ? x2 + 48 : x3 - 54, reverse ? y : yMid,
      wireTone, .24 * i, reverse
    )
  }

  // Input nodes
  d.dot(x1, yTop, 44, panel, blue, 3.4); mono(d, 'x = 1', x1, yTop, 30, blue)
  d.dot(x1, yBot, 44, panel, blue, 3.4); mono(d, 'y = 1', x1, yBot, 30, blue)

  // Hidden nodes + clean OUTSIDE callout pills (completely clear of all crossing wires)
  for (let i = 0; i < 2; i++) {
    const y = i ? yBot : yTop
    const outgoing = i ? data.w1 : data.w0
    const slope = i ? data.h1 : data.h0
    const tone = outgoing < 0 ? red : blue
    const pillFill = outgoing < 0 ? '#2b1620' : '#112236'
    d.dot(x2, y, 44, panel, tone, 3.6)
    mono(d, 'S', x2, y, 38, tone)

    const pillY = i ? 494 : 104
    const rightText = reverse
      ? 'Slope ' + num(data.out, 4)
      : 'Weight ' + num(outgoing + (flash === i ? .1 : 0), 2)
    const leftText = f.i === 12
      ? 'Slopes ' + num(slope, 4)
      : f.i === 13
        ? 'Dials ' + num(-rate * slope, 2)
        : 'S(0) = 0.5'

    // Leader lines from outer pills cleanly anchored to the wire midpoint
    const leftAnchorY = i ? yBot : yTop
    const rightAnchorY = i ? 352 : 256
    d.line(276, i ? pillY - 27 : pillY + 27, 276, leftAnchorY, tone + 'a0', 2.2)
    d.dot(276, leftAnchorY, 4.5, tone)
    d.line(626, i ? pillY - 27 : pillY + 27, 626, rightAnchorY, tone + 'a0', 2.2)
    d.dot(626, rightAnchorY, 4.5, tone)

    pill(d, leftText, 276, pillY, 276, 54, tone, pillFill, 29)
    pill(d, rightText, 626, pillY, 276, 54, tone, pillFill, 29)
  }

  // Output node
  d.dot(x3, yMid, 50, '#121d2b', gold, 3.8)
  mono(d, num(forward), x3, yMid, 33, gold)
  if (reverse) {
    d.text('◀  Error flows right to left', 450, 44, 27, gold, 'center', 700)
  }

  // Clean bottom loss comparison cards
  const lossNow = (1 - forward) ** 2
  const len0 = Math.max(18, 92 * (1 - data.initial)), len1 = Math.max(18, 92 * (1 - forward))
  d.box(74, 552, 344, 84, panel, '#496380', 14, 2.2)
  square(d, 96, 616, len0, blue)
  d.text('Before  ' + num(data.before), 268, 594, 33, brightInk, 'center', 700)

  d.arrow(428, 594, 472, 594, lossNow < data.before - 1e-4 ? ink.green : '#8fa7c2', 3.6)

  d.box(482, 552, 344, 84, '#102624', ink.green, 14, 2.5)
  square(d, 504, 616, len1, ink.green)
  d.text('Loss  ' + num(lossNow), 676, 594, 33, ink.green, 'center', 700)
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
