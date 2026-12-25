import { diagram, ink } from './diagram.js'
import { attention, questionTokens, showPiece, vocabulary } from './parisMath.js'
import { badge, beatControls, bind, button, edge, fixed, flow, group, label, mono, panel, percent, phase, range, recess, select, tokenColors, wireGrid } from './mathArt.js'

const gold = ink.accent, blue = ink.blue, green = ink.green
const tokens = questionTokens()
const ids = tokens.map(token => String(token.id))
const pieces = tokens.map(showPiece)
const seats = [4, 7]
const result = attention(tokens)
const snippets = [['The grass is', 'green'], ['Please close the', 'door'], ['A baby cat is a', 'kitten'], ['What is the capital of France', '?']]
const practiceTexts = ['France has a coastline.', 'I traveled to France.', 'What is the capital of France?']
const titleX = 450

// Wide, well-padded 7-token strip spanning x=[26..874] (clean margins on desktop & 390px mobile).
const seatW = 116
const seatGap = 6
const seatStep = seatW + seatGap
const seatStart = (900 - (7 * seatW + 6 * seatGap)) / 2
const seatX = i => seatStart + i * seatStep
const centerX = i => seatX(i) + seatW / 2

const capNum = Math.round(result.piles[3])
const fraNum = Math.round(result.piles[5])
const attDen = Math.round(result.total)
const capVal = result.values[3][0]
const fraVal = result.values[5][1]

export const captions = {
  '16a.15': `A word’s value is the clue it sends. Capital adds ${capNum}/${attDen} of [${result.values[3].join(', ')}] and France adds ${fraNum}/${attDen} of [${result.values[5].join(', ')}], combining into [${capNum * capVal}/${attDen}, ${fraNum * fraVal}/${attDen}, 0].`,
}

export const formulas = {
  '16a.14': {
    tex: String.raw`w_i = \frac{e^{q \cdot k_i}}{\sum_j e^{q \cdot k_j}}`,
    note: `Illustrative head at ?: France ${fraNum}/${attDen} (${percent(result.weights[5])}), capital ${capNum}/${attDen} (${percent(result.weights[3])})`,
    aria: 'Attention share w sub i equals e to the q dot k sub i divided by the sum over j of e to the q dot k sub j',
  },
  '16a.15': {
    tex: String.raw`\text{mix} = \sum_i w_i v_i = \left[\tfrac{${capNum * capVal}}{${attDen}},\,\tfrac{${fraNum * fraVal}}{${attDen}},\,0\right]`,
    note: `${capNum}/${attDen} × [${result.values[3].join(', ')}] + ${fraNum}/${attDen} × [${result.values[5].join(', ')}] (toy head at ?)`,
    aria: `Weighted mix equals sum of w sub i times v sub i, equal to ${capNum}/${attDen} times [5, 0, 0] plus ${fraNum}/${attDen} times [0, 5, 0] equals [${capNum * capVal}/${attDen}, ${fraNum * fraVal}/${attDen}, 0]`,
  },
}

function fitMono(d, text, x, y, maxW, size = 32, color = ink.light, align = 'center', weight = 650) {
  const str = String(text)
  d.font = weight + ' ' + size + 'px "Inter Variable",sans-serif'
  const measured = d.measureText(str).width
  const finalSize = measured > maxW ? Math.max(20, Math.floor(size * (maxW / measured))) : size
  d.text(str, x, y, finalSize, color, align, weight)
}

function pillTag(d, text, x, y, color, { size = 26, padX = 14, h = 38, fill = '#0f1b2ad9' } = {}) {
  d.font = '700 ' + size + 'px "Inter Variable",sans-serif'
  const w = d.measureText(String(text)).width + padX * 2
  d.box(x - w / 2, y - h / 2, w, h, fill, color, h / 2, 2)
  d.text(String(text), x, y + 1, size, color, 'center', 700)
}

function strip(d, y, { index = -1, future = -1, order, idsVisible = false, seatsVisible = false, highlight = null, h = 68 } = {}) {
  for (let i = 0; i < 7; i++) {
    const from = order ? order[i] : i
    const x = seatX(i)
    const isFuture = future >= 0 && i >= future
    const isActive = i === index
    const isHi = highlight?.includes(i)
    const baseColor = tokenColors[vocabulary.indexOf(tokens[from])]
    const color = isFuture ? '#6c7e96' : baseColor
    if (isActive) d.glow(x + seatW / 2, y + h / 2, 74, gold)
    else if (isHi) d.glow(x + seatW / 2, y + h / 2, 62, baseColor)
    const fill = isFuture ? recess : isActive ? '#263448' : isHi ? baseColor + '24' : panel
    const stroke = isActive ? gold : isHi ? baseColor : color
    const lineW = isActive ? 3.5 : isHi ? 3 : 1.8
    d.box(x, y, seatW, h, fill, stroke, 10, lineW)
    fitMono(d, pieces[from], x + seatW / 2, y + h / 2, seatW - 14, 31, isActive ? '#ffffff' : color)
    if (idsVisible) {
      d.text(ids[from], x + seatW / 2, y + h + 28, 29, isActive ? gold : color, 'center', 650)
    }
    if (seatsVisible) {
      const sy = y + h + 28
      d.dot(x + seatW / 2, sy, 18, isFuture ? recess : '#1a2739', isActive ? gold : color, isActive ? 2.5 : 1.5)
      d.text(String(i + 1), x + seatW / 2, sy + 1, 24, isFuture ? '#70829a' : color, 'center', 700)
    }
  }
}

function stacked(d, shares, x, y, width, height = 78) {
  let start = x
  d.box(x, y, width, height, recess, edge, 10, 2)
  d.save()
  d.beginPath(); d.roundRect(x, y, width, height, 10); d.clip()
  for (let i = 0; i < shares.length; i++) {
    const w = width * shares[i]
    if (w < 1) continue
    const color = tokenColors[vocabulary.indexOf(tokens[i])]
    d.fillStyle = color
    d.fillRect(start, y, Math.max(0, w - 2), height)
    if (w >= 58) fitMono(d, percent(shares[i], 0), start + w / 2, y + height / 2, w - 8, 30, '#0f1824', 'center', 750)
    start += w
  }
  d.restore()
}

function tokenChart(d, s) {
  const value = s.sent
  const [start, ending] = snippets[value]
  d.text('Illustrative next-piece task', 450, 128, 27, ink.muted, 'center', 600)
  d.box(46, 178, 808, 120, panel, edge, 16, 2)
  fitMono(d, start, 450, 238, 760, 50, ink.light)
  badge(d, s.covered ? '?' : ending, 270, 344, 360, 118, s.covered ? ink.muted : gold)
  d.text(s.covered ? 'Predict the missing piece' : 'The actual next piece', 450, 526, 32, s.covered ? ink.muted : gold, 'center', 650)
}

function correction(d, s, f) {
  badge(d, 'The grass is …', 190, 74, 520, 78, blue)
  const labels = ['blue', 'green', 'other'], widths = [420, 76, 210], pcts = [60, 10, 30]
  for (let i = 0; i < 3; i++) {
    const y = 216 + i * 74, tone = i === 1 ? green : i === 0 ? blue : ink.muted
    d.text(labels[i], 216, y, 32, tone, 'right', 650)
    d.box(238, y - 21, widths[i], 42, tone + '88', tone, 8, 2)
    d.text(pcts[i] + '%', 256 + widths[i], y, 32, tone, 'left', 700)
  }
  const drawBack = s.back ?? phase(f, 0.1, .49) > .55
  if (drawBack) {
    d.box(74, 444, 752, 140, recess, green, 16, 2.5)
    d.text('Actual piece: green  (illustrative guess 10%)', 450, 488, 34, green, 'center', 700)
    d.text('Loss = −ln(0.10) ≈ 2.30  →  nudge weights toward green', 450, 542, 28, ink.light, 'center', 600)
    flow(d, f, 238, 440, 238, 314, green)
  }
}

function calendar(d, s, f) {
  const step = s.still ? s.date : Math.floor(phase(f, .03, .75) * 9)
  const freeze = step >= 8
  d.box(58, 108, 366, 376, recess, '#9a704e', 18, 2.5)
  d.box(58, 108, 366, 98, '#6d442d', '#d28e5c', 16, 2)
  d.text('Earlier · training', 241, 157, 32, '#ffe5be', 'center', 700)
  mono(d, ['Start', 'Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 7', 'Week 2', 'Week 3', 'Later', 'Frozen'][step], 241, 320, 58, gold)
  d.text('Time compressed', 241, 434, 28, ink.muted, 'center', 600)

  d.box(462, 108, 380, 376, panel, freeze ? green : edge, 18, 2.5)
  d.text(freeze ? 'Frozen dials (weights)' : 'Tuning dials (weights)', 652, 158, 30, freeze ? green : blue, 'center', 700)
  for (let i = 0; i < 3; i++) {
    const x = 532 + 120 * i, a = -.95 + .28 * step * (i + 1)
    const tone = freeze ? green : blue
    d.dot(x, 310, 42, recess, tone, 3.5)
    d.line(x, 310, x + 28 * Math.sin(a), 310 - 28 * Math.cos(a), tone, 5)
    d.dot(x, 310, 5, tone)
    d.text(fixed(Math.sin(a), 2), x, 396, 30, tone, 'center', 700)
  }
  d.text(freeze ? 'Your question arrives later — weights stay fixed' : 'Practice snippet: “' + snippets[step % snippets.length][0] + ' …”', 450, 558, 30, freeze ? green : ink.light, 'center', 620)
}

function drawer(d, s, f) {
  const index = s.token, slot = vocabulary.indexOf(tokens[index])
  strip(d, 52, { index, idsVisible: true, h: 68 })
  const p = phase(f, 0, .46)
  flow(d, f, centerX(index), 178, 450, 232, gold)

  // Enlarged embedding table cabinet & open drawer
  d.box(34, 240, 832, 336, '#1c2939', '#566f8c', 20, 2.5)
  const dy = 258 + p * 26
  d.box(52, dy, 796, 260, recess, gold, 16, 3)
  d.text('ID ' + ids[index] + '  →  opens drawer ' + (slot + 1) + ' of 14', 450, dy + 42, 34, gold, 'center', 700)

  // 14 clear one-hot cells with large coordinates and slot numbers
  const cellW = 50, cellGap = 4
  const rowW = 14 * cellW + 13 * cellGap
  const startX = (900 - rowW) / 2
  for (let i = 0; i < 14; i++) {
    const x = startX + i * (cellW + cellGap)
    const active = i === slot
    if (active) d.glow(x + cellW / 2, dy + 132, 56, gold)
    d.box(x, dy + 90, cellW, 82, active ? '#4a3621' : '#132031', active ? gold : '#364d68', 9, active ? 3 : 1.5)
    d.text(active ? '1' : '0', x + cellW / 2, dy + 132, 38, active ? '#fff4d6' : '#7f95b0', 'center', active ? 750 : 600)
    d.text(String(i + 1), x + cellW / 2, dy + 198, 23, active ? gold : '#7b90aa', 'center', active ? 700 : 550)
  }
  d.text('Toy table slots 1–14', 450, dy + 234, 24, ink.muted, 'center', 600)
  d.text('One-hot lookup picks one row from the 14-slot toy table', 450, 622, 29, ink.light, 'center', 600)
}

function practice(d, s, f) {
  d.text('Training examples (illustrative)', 450, 32, 27, ink.muted, 'center', 600)
  const activeIdx = f.i % 3
  for (let i = 0; i < practiceTexts.length; i++) {
    const y = 60 + i * 86
    const lit = i === activeIdx
    d.box(44, y, 812, 72, lit ? '#1e2c3e' : panel, lit ? gold : edge, 12, lit ? 2.5 : 1.8)
    if (lit) d.box(44, y, 10, 72, gold, null, 5)
    fitMono(d, practiceTexts[i], 450, y + 36, 760, 36, lit ? '#fff2cf' : '#d2dfee', 'center', lit ? 700 : 600)
  }
  flow(d, f, 450, 324, 450, 378, green)

  // Large vector coordinate card
  d.box(88, 388, 724, 202, recess, green, 18, 2.5)
  d.text('France · learned practice coordinates (illustrative)', 450, 424, 29, blue, 'center', 700)
  const vals = [fixed(s.dial), '2']
  const names = ['dim 1 (dial)', 'dim 2 (fixed)']
  d.text('[', 194, 504, 62, green, 'center', 500)
  d.text(',', 450, 512, 56, green, 'center', 600)
  d.text(']', 706, 504, 62, green, 'center', 500)
  for (let i = 0; i < 2; i++) {
    const x = i === 0 ? 226 : 478
    const accent = i === 0 ? gold : green
    d.box(x, 454, 196, 106, '#142334', accent, 12, 2.5)
    d.text(vals[i], x + 98, 492, 46, accent, 'center', 750)
    d.text(names[i], x + 98, 538, 22, ink.muted, 'center', 600)
  }
  d.text('Practice adjusts these numbers after wrong predictions', 450, 628, 28, ink.light, 'center', 600)
}

function embedding(d, s, f) {
  const length = phase(f, 0, .54)
  d.box(34, 70, 458, 486, recess, '#455e7c', 16, 2)
  const ox = 104, oy = 472, step = 64
  wireGrid(d, ox - step, oy - 5 * step, step, 6, 6, '#334a66')
  d.arrow(ox - 46, oy, ox + 5 * step + 28, oy, '#b9cbe0', 3)
  d.arrow(ox, oy + 46, ox, oy - 5 * step - 24, '#b9cbe0', 3)
  for (let k = 1; k <= 4; k++) {
    d.text(String(k), ox + k * step, oy + 26, 23, '#9fb5ce', 'center', 600)
    d.text(String(k), ox - 24, oy - k * step, 23, '#9fb5ce', 'center', 600)
  }
  const tx = ox + 2 * step, ty = oy - 3 * step
  d.line(ox, oy, tx, oy, gold, 4)
  d.line(tx, oy, tx, ty, blue, 4)
  d.text('+2', ox + 1.38 * step, oy - 22, 28, gold, 'center', 700)
  d.text('+3', tx + 32, (oy + ty) / 2, 28, blue, 'center', 700)
  d.arrow(ox, oy, ox + (tx - ox) * length, oy + (ty - oy) * length, green, 6)
  d.glow(tx, ty, 58, green)
  d.dot(tx, ty, 9, green)

  badge(d, 'France', 524, 114, 336, 84, blue)
  if (s.embedding) badge(d, 'ID 10128', 524, 220, 336, 76, gold)
  d.box(524, 326, 336, 152, panel, green, 16, 2.5)
  d.text('[ 2,  3 ]', 692, 386, 58, green, 'center', 750)
  d.text('Illustrative 2D row', 692, 444, 27, ink.muted, 'center', 600)
  d.text('Real models store thousands of numbers per token', 450, 610, 28, ink.light, 'center', 600)
}

function context(d, s, f) {
  d.text('Same starting row for “capital”', 450, 96, 33, gold, 'center', 700)
  badge(d, 'capital   [ 1, 2 ]', 230, 144, 440, 88, gold)
  for (let i = 0; i < 2; i++) {
    const x = 64 + i * 412
    d.box(x, 338, 360, 214, recess, i ? green : blue, 16, 2)
    badge(d, 'a capital', x + 22, 360, 316, 74, blue)
    badge(d, s.context === i ? '···' : i ? 'city' : 'letter', x + 22, 454, 316, 74, green)
    flow(d, f, i ? 548 : 352, 242, x + 180, 330, gold, i / 2)
  }
  d.text('Nearby words change what “capital” means', 450, 610, 30, ink.light, 'center', 620)
}

const order = [0, 3, 2, 1, 4, 5, 6]
function ordering(d, s, f) {
  const swapped = s.swapped ?? phase(f, 0, .58) < .7
  if (swapped) {
    const x1 = centerX(1), x3 = centerX(3)
    d.save()
    d.beginPath(); d.moveTo(x1, 200); d.quadraticCurveTo((x1 + x3) / 2, 92, x3, 200)
    d.strokeStyle = gold; d.lineWidth = 4; d.stroke()
    d.restore()
    pillTag(d, 'Swapped seats 2 ↔ 4', (x1 + x3) / 2, 128, gold, { size: 26 })
  }
  strip(d, 214, { order: swapped ? order : null, seatsVisible: true, highlight: swapped ? [1, 3] : null, h: 72 })
  d.text(swapped ? 'Two pieces traded seats — meaning changes!' : 'Original question order (seats 1 to 7)', 450, 440, 34, gold, 'center', 700)
  d.text('Position numbers keep word order intact', 450, 504, 29, ink.muted, 'center', 600)
}

const ten = [1, 1, 1, 2, 1, 3, 1]
const uniform = Array(7).fill(1 / 7)
const motiveShares = ten.map(n => n / 10)
function clues(d, s, f) {
  const shares = s.shares ?? (phase(f, 0, .57) < .7 ? uniform : motiveShares)
  strip(d, 56, { index: 6, h: 68 })

  // Dedicated vertical tier for attention counter bars
  const barTop = 152, barBottom = 296
  for (let i = 0; i < 7; i++) {
    const x = centerX(i), color = tokenColors[vocabulary.indexOf(tokens[i])]
    const barW = Math.max(8, Math.min(54, 10 + 95 * shares[i]))
    d.box(x - barW / 2, barTop, barW, barBottom - barTop, color + '30', color, 8, 2)
    const fillH = Math.max(12, (barBottom - barTop) * Math.min(1, shares[i] * 2.5))
    d.box(x - barW / 2, barBottom - fillH, barW, fillH, color, null, 8)
    // Dedicated percentage badge row cleanly below bars
    d.text(percent(shares[i], 0), x, 340, 33, shares[i] >= 0.2 ? gold : ink.light, 'center', 700)
  }

  // Wide stacked 100% bar
  stacked(d, shares, 26, 392, 848, 84)
  d.text('10 counters · hand-set teaching shares (illustrative)', 450, 532, 31, gold, 'center', 650)
  d.text('Move a counter to shift which words get the focus', 450, 584, 27, ink.muted, 'center', 600)
}

function map(d, s, f) {
  const radians = s.rotation * Math.PI / 180
  const cos = Math.cos(radians), sin = Math.sin(radians)
  const x = (a, c) => 450 + 96 * (a * cos - c * sin)
  const y = (a, b, c) => 366 - 70 * b + 36 * (a * sin + c * cos)
  const p = phase(f, 0, .56)
  for (let t = -3; t <= 3; t++) {
    d.line(x(t, -3), y(t, 0, -3), x(t, 3), y(t, 0, 3), '#3d5472', 1.5)
    d.line(x(-3, t), y(-3, 0, t), x(3, t), y(3, 0, t), '#3d5472', 1.5)
  }
  for (let i = 0; i < 2; i++) {
    const a = i ? 1 : -2, c = i ? 1 : -1, tone = i ? gold : blue
    const x0 = x(a, c), y0 = y(a, 0, c), x1 = x(a + 1.4, c + .45), y1 = y(a + 1.4, 1.9, c + .45)
    d.dot(x0, y0, 10, tone)
    d.glow(x1, y1, 56, tone); d.dot(x1, y1, 11, tone)
    d.arrow(x0, y0, x0 + (x1 - x0) * (i ? p : 1), y0 + (y1 - y0) * (i ? p : 1), tone, 6)
    pillTag(d, i ? 'Germany' : 'France', x0, y0 + 44, tone, { size: 30, h: 42 })
    pillTag(d, i ? 'Berlin' : 'Paris', x1, y1 - 40, tone, { size: 30, h: 42 })
  }
  d.text('Hand-placed teaching map (illustrative only)', titleX, 600, 30, ink.light, 'center', 620)
}

function drawArc(d, from, to, baseY, peakY, color, width, blocked = false) {
  const x = centerX(from), xx = centerX(to)
  d.save()
  if (blocked) d.setLineDash([12, 11])
  d.beginPath()
  d.moveTo(x, baseY)
  d.quadraticCurveTo((x + xx) / 2, peakY, xx, baseY)
  d.strokeStyle = color
  d.lineWidth = width
  d.stroke()
  d.restore()
  d.dot(xx, baseY - 2, 5 + width / 3.5, color)
}

function mask(d, s, f) {
  const seat = seats[s.mask] - 1, future = seat + 1
  const stripY = 278
  // Dedicated arc tier above strip: y=[56..266]
  for (let i = 0; i <= seat; i++) {
    const span = seat - i
    const peakY = 216 - span * 26
    drawArc(d, seat, i, stripY - 8, peakY, i === 5 ? green : blue, i === 5 ? 7 : 3.5)
  }
  if (seat === 3) {
    drawArc(d, seat, 5, stripY - 8, 92, ink.pink, 4, true)
    pillTag(d, 'Blocked · future', (centerX(3) + centerX(5)) / 2, 92, ink.pink, { size: 26, h: 40 })
  }
  strip(d, stripY, { index: seat, future, seatsVisible: true, h: 70 })
  if (seat === 3) {
    d.text('Future seats hidden', (centerX(4) + centerX(6)) / 2, stripY + 136, 26, ink.pink, 'center', 650)
  }
  d.box(64, 466, 772, 114, recess, seat === 3 ? ink.pink : blue, 16, 2.5)
  d.text(
    seat === 3
      ? 'Seat 4 (␠capital) sees seats 1–4 · future blocked'
      : 'Seat 7 (?) can look back across seats 1–7',
    450, 510, 34, ink.light, 'center', 700
  )
  d.text('Causal mask prevents peeking ahead at later words', 450, 554, 26, ink.muted, 'center', 600)
}

function projection(d, s, f) {
  const isQuery = f.i === 11
  const radians = s.turn * Math.PI / 180
  const cos = Math.cos(radians), sin = Math.sin(radians)
  badge(d, isQuery ? '? row' : 'France row', 30, 54, 224, 80, blue)
  flow(d, f, 268, 94, 326, 94, blue)
  badge(d, isQuery ? 'Query table' : 'Key table', 336, 54, 240, 80, gold)
  flow(d, f, 588, 94, 646, 94, gold)
  badge(d, isQuery ? 'Query' : 'Key', 656, 54, 214, 80, green)
  d.text('Learned projection table (illustrative 2D view)', 450, 164, 25, ink.muted, 'center', 600)

  const x = 450, y = 376, r = 136
  d.dot(x, y, r, recess, '#466080', 2.5)
  d.line(x - r + 6, y, x + r - 6, y, '#466080', 2)
  d.line(x, y - r + 6, x, y + r - 6, '#466080', 2)

  const vx = x + (r - 18) * cos, vy = y - (r - 18) * sin
  if (!isQuery) {
    // Reference Query along +x and cosine drop-line
    d.arrow(x, y, x + r - 18, y, blue, 5)
    d.text('Query', x + r + 42, y, 28, blue, 'center', 700)
    d.save()
    d.setLineDash([7, 7])
    d.line(vx, vy, vx, y, gold, 2.5)
    d.restore()
    d.line(x, y, vx, y, gold, 6)
  }
  d.arrow(x, y, vx, vy, green, 6)
  d.dot(vx, vy, 7, green)
  d.text(isQuery ? 'Query' : 'Key', vx + (cos >= 0 ? 38 : -38), vy + (sin >= 0 ? -24 : 24), 28, green, 'center', 700)

  d.box(100, 548, 700, 74, panel, isQuery ? green : gold, 14, 2)
  d.text(
    isQuery
      ? 'Illustrative 2D query:  [ ' + fixed(cos) + ',  ' + fixed(sin) + ' ]'
      : 'Illustrative dot product (alignment):  ' + fixed(cos),
    450, 585, 32, ink.light, 'center', 700
  )
}

function sharesFor(s) {
  if (!s.scores) return result
  return s.scores
}
function computeShares(s) {
  const piles = [...result.piles]
  piles[s.scoreSlot] *= Math.exp(s.scoreDelta)
  const total = piles.reduce((sum, pile) => sum + pile, 0)
  s.scores = { piles, total, weights: piles.map(pile => pile / total) }
}

function shares(d, s, f) {
  const current = sharesFor(s)
  const exact = !s.scores
  const stripY = 224

  // Tier 1: Spacious attention arcs cleanly above token strip (y=[48..214])
  for (let i = 0; i < 7; i++) {
    const color = tokenColors[vocabulary.indexOf(tokens[i])]
    const span = 6 - i
    const peakY = 194 - span * 21
    drawArc(d, 6, i, stripY - 8, peakY, color, 2 + current.weights[i] * 22)
  }
  // Floating callout badges placed cleanly in open space well inside margins
  const capText = exact ? capNum + '/' + attDen : percent(current.weights[3], 0)
  const fraText = exact ? fraNum + '/' + attDen : percent(current.weights[5], 0)
  pillTag(d, 'capital: ' + capText, centerX(3) - 18, 62, tokenColors[vocabulary.indexOf(tokens[3])], { size: 25, h: 38 })
  pillTag(d, 'France: ' + fraText, centerX(5) - 10, 124, tokenColors[vocabulary.indexOf(tokens[5])], { size: 25, h: 38 })

  // Tier 2: Wide 7-token strip (y=[224..294])
  strip(d, stripY, { index: 6, highlight: [3, 5], h: 70 })

  // Tier 3: Separated counters row + share fraction badges (y=[318..424])
  for (let i = 0; i < 7; i++) {
    const x = centerX(i), color = tokenColors[vocabulary.indexOf(tokens[i])]
    const big = i === 3 || i === 5
    d.box(x - 46, 316, 92, 42, big ? color + '26' : recess, big ? color : '#344963', 8, big ? 2.5 : 1.5)
    d.text(fixed(current.piles[i], exact ? 0 : 1), x, 338, 30, big ? '#ffffff' : gold, 'center', 700)
    const shareStr = exact ? Math.round(current.piles[i]) + '/' + attDen : percent(current.weights[i], 0)
    d.text(shareStr, x, 396, big ? 31 : 26, big ? color : ink.muted, 'center', big ? 750 : 600)
  }

  // Tier 4: Wide 100% stacked share bar & summary (y=[444..626])
  stacked(d, current.weights, 26, 444, 848, 82)
  d.text('Counters (top) ÷ ' + fixed(current.total, exact ? 0 : 1) + ' total = shares · illustrative head', 450, 578, 29, ink.light, 'center', 650)
}

function values(d, s, f) {
  const hideCap = s.hide === 3
  const hideFra = s.hide === 5
  const capColor = tokenColors[vocabulary.indexOf(tokens[3])]
  const fraColor = tokenColors[vocabulary.indexOf(tokens[5])]

  // Tier 1: Wide token strip (y=[34..102])
  strip(d, 34, { index: 6, highlight: [3, 5], h: 68 })

  // Tier 2: Share + Value row per token (y=[118..214])
  for (let i = 0; i < 7; i++) {
    const x = centerX(i)
    const color = tokenColors[vocabulary.indexOf(tokens[i])]
    const activeSender = (i === 3 && !hideCap) || (i === 5 && !hideFra)
    const shareText = Math.round(result.piles[i]) + '/' + attDen
    d.text(shareText, x, 130, activeSender ? 28 : 23, activeSender ? color : '#879cb6', 'center', activeSender ? 750 : 600)

    const valText = '[' + result.values[i].join(',') + ']'
    if (i === 3 || i === 5) {
      const hidden = s.hide === i
      d.box(x - 54, 154, 108, 42, hidden ? recess : color + '28', hidden ? '#465a73' : color, 8, hidden ? 1.5 : 2.5)
      fitMono(d, valText, x, 175, 98, 26, hidden ? '#6f8198' : '#ffffff', 'center', 700)
    } else {
      d.text(valText, x, 175, 22, '#7d92ad', 'center', 580)
    }
  }

  // Tier 3: BOTH weighted contributions visually side-by-side with "+" between them (y=[252..414])
  const leftCardX = 28, rightCardX = 496, cardW = 376, cardY = 258, cardH = 154
  if (!hideCap) flow(d, f, centerX(3), 204, leftCardX + cardW / 2, cardY - 6, capColor, 0)
  if (!hideFra) flow(d, f, centerX(5), 204, rightCardX + cardW / 2, cardY - 6, fraColor, 0.35)

  // Left Card: capital's weighted contribution
  d.box(leftCardX, cardY, cardW, cardH, hideCap ? recess : panel, hideCap ? '#465a73' : capColor, 14, hideCap ? 1.5 : 3)
  d.text('␠capital  ·  share × value', leftCardX + cardW / 2, cardY + 30, 25, hideCap ? '#708299' : capColor, 'center', 700)
  d.text(`${capNum}/${attDen} × [${result.values[3].join(', ')}]`, leftCardX + cardW / 2, cardY + 76, 30, hideCap ? '#708299' : ink.light, 'center', 650)
  d.text(
    hideCap ? 'hidden  →  [0, 0, 0]' : `= [ ${capNum * capVal}/${attDen},  0,  0 ]`,
    leftCardX + cardW / 2, cardY + 122, 33, hideCap ? '#708299' : capColor, 'center', 750
  )

  // Center "+" operator badge
  d.glow(450, cardY + cardH / 2, 46, green)
  d.dot(450, cardY + cardH / 2, 29, '#162638', green, 3)
  d.text('+', 450, cardY + cardH / 2 + 1, 44, '#ffffff', 'center', 750)

  // Right Card: France's weighted contribution
  d.box(rightCardX, cardY, cardW, cardH, hideFra ? recess : panel, hideFra ? '#465a73' : fraColor, 14, hideFra ? 1.5 : 3)
  d.text('␠France  ·  share × value', rightCardX + cardW / 2, cardY + 30, 25, hideFra ? '#708299' : fraColor, 'center', 700)
  d.text(`${fraNum}/${attDen} × [${result.values[5].join(', ')}]`, rightCardX + cardW / 2, cardY + 76, 30, hideFra ? '#708299' : ink.light, 'center', 650)
  d.text(
    hideFra ? 'hidden  →  [0, 0, 0]' : `= [ 0,  ${fraNum * fraVal}/${attDen},  0 ]`,
    rightCardX + cardW / 2, cardY + 122, 33, hideFra ? '#708299' : fraColor, 'center', 750
  )

  // Tier 4: Converging arrows into the Combined Mix Card (y=[418..636])
  if (!hideCap) flow(d, f, leftCardX + cardW / 2, cardY + cardH + 6, 340, 472, capColor, 0.15)
  if (!hideFra) flow(d, f, rightCardX + cardW / 2, cardY + cardH + 6, 560, 472, fraColor, 0.5)

  d.glow(450, 536, 110, green)
  d.box(96, 480, 708, 112, '#102230', green, 16, 3)
  d.text('Combined mix at ?  (other 5 tokens send [0, 0, 0])', 450, 510, 25, ink.muted, 'center', 620)
  const capOut = hideCap ? '0' : `${capNum * capVal}/${attDen}`
  const fraOut = hideFra ? '0' : `${fraNum * fraVal}/${attDen}`
  d.text(`[ ${capOut},  ${fraOut},  0 ]`, 450, 558, 42, green, 'center', 750)
  d.text('Coordinates: [ capital, France, Germany ] · illustrative toy values', 450, 626, 26, ink.muted, 'center', 600)
}

function layer(d, s, f) {
  const folded = s.folded ?? phase(f, .36, .76) > .85
  badge(d, 'Starting row   ?', 230, 64, 440, 74, blue)
  flow(d, f, 450, 146, 450, 200, blue)
  d.box(88, 208, 724, 314, panel, gold, 22, 3)
  if (folded) {
    d.text('One decoder layer', 450, 326, 48, gold, 'center', 750)
    d.text('Mix clues  →  update row', 450, 414, 34, green, 'center', 650)
  } else {
    flow(d, f, 152, 254, 152, 464, blue)
    pillTag(d, 'skip +', 152, 360, blue, { size: 22, padX: 10, h: 32, fill: '#101d2d' })
    flow(d, f, 748, 360, 748, 464, green)
    pillTag(d, 'skip +', 748, 412, green, { size: 22, padX: 10, h: 32, fill: '#101d2d' })
    badge(d, 'Attention mix   +', 226, 240, 448, 70, blue)
    badge(d, 'Small network', 226, 336, 448, 70, gold)
    badge(d, 'Add its change   +', 226, 432, 448, 70, green)
  }
  flow(d, f, 450, 528, 450, 578, green)
  d.text('Updated row at ?', 450, 616, 36, green, 'center', 700)
}

const views = [tokenChart, correction, calendar, drawer, practice, embedding, context, ordering, clues, map, mask, projection, projection, shares, values, layer]

export function create(ctx) {
  return diagram(ctx, {
    html: group('0', button('sent', 'Next ending') + button('covered', 'Cover / reveal')) +
      group('1', button('back', 'Trace correction')) + group('2', button('still', 'Pause calendar') + range('date', 'Earlier → later', 0, 9, 5)) +
      group('3', select('token', 'Open drawer', pieces)) + group('4', range('dial', 'Practice dial', -2, 3, 1, .1)) +
      group('5', button('embedding', 'Show ID / row')) + group('6', select('context', 'Cover ending', ['Neither', 'Letter', 'City'])) +
      group('7', button('swapped', 'Swap / restore')) +
      group('8', select('move', 'Move counter to', pieces) + button('counter', 'Move one counter')) +
      group('9', range('rotation', 'Rotate map', -55, 55, 14)) +
      group('10', select('mask', 'Active seat', ['7 · ?', '4 · capital'])) +
      group('11 12', range('turn', 'Turn arrow', -170, 170, 36)) +
      group('13', select('scoreSlot', 'Adjust match', pieces) + range('scoreDelta', 'Score change', -1.5, 1.5, 0, .1)) +
      group('14', select('hide', 'Hide contribution', ['None', 'capital', 'France'])) + group('15', button('folded', 'Open / fold layer')),
    setup(root, s, redraw) {
      bind(root, s, redraw, (state, key, value, el) => {
        switch (key) {
          case 'sent': s.sent = (s.sent + 1) % snippets.length; s.covered = true; break
          case 'still': s.still = !s.still; el.setAttribute('aria-pressed', s.still); break
          case 'date': s.still = true; s.date = +value; break
          case 'context': s.context = +value - 1; break
          case 'mask': s.mask = 1 - +value; break
          case 'hide': s.hide = [-1, 3, 5][value]; break
          case 'scoreSlot': case 'scoreDelta': s[key] = +value; computeShares(s); break
          case 'counter': {
            let source = -1
            for (let i = 0; i < 7; i++) if (i !== s.move && (source === -1 || s.counters[i] > s.counters[source])) source = i
            if (s.counters[source] > 0) {
              s.counters[source]--
              s.counters[s.move]++
              s.shares = s.counters.map(n => n / 10)
            }
            break
          }
          default:
            if (el.tagName === 'BUTTON') {
              s[key] = !(s[key] ?? s.defaults?.[key])
              el.setAttribute('aria-pressed', s[key])
            } else s[key] = +value
        }
      })
      s.tokenSelect = root.querySelector('[data-action="token"]')
    },
    reset(s) {
      Object.assign(s, { sent: 0, covered: true, back: null, still: false, date: 5, token: 5, dial: 1, embedding: true,
        context: -1, swapped: null, move: 0, counters: [...ten], shares: null, rotation: 14, mask: 1, turn: 36,
        scoreSlot: 0, scoreDelta: 0, scores: null, hide: -1, folded: null, defaults: {} })
      s.resetInputs?.()
      s.tokenSelect.selectedIndex = 5
    },
    draw(d, s, f) {
      beatControls(f)
      f.unit('Model diagram')
      s.defaults.back = phase(f, .1, .49) > .55
      s.defaults.swapped = phase(f, 0, .58) < .7
      s.defaults.folded = phase(f, .36, .76) > .85
      views[f.i](d, s, f)
    },
  })
}
