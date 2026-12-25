import { diagram, ink } from './diagram.js'
import { questionTokens } from './parisMath.js'
import { badge, beatControls, bind, button, edge, fixed, flow, group, label, mono, panel, phase, range, recess, select, wireGrid } from './mathArt.js'

const gold = ink.accent
const blue = ink.blue
const brightInk = '#e8f1fb'
const axisInk = '#d5e4f5'
const gridInk = '#3f5a7a'
const frameInk = '#526f90'
const question = questionTokens()
const b = [[3, 1], [1, 2]]
const tileA = [[1, 2, 0, 1], [0, 1, 2, 1], [2, 0, 1, 2], [1, 1, 1, 0]]
const tileB = [[2, 0, 1, 2], [1, 1, 0, 1], [3, 0, 2, 0], [0, 2, 1, 1]]
const tileC = [[4, 1, 0, 2], [1, 4, 2, 0], [0, 1, 4, 1], [2, 0, 1, 4]]
const dot = (a, b, row, col) => {
  let sum = 0
  for (let k = 0; k < a[row].length; k++) sum += a[row][k] * b[k][col]
  return sum
}
const tileD = tileC.map((row, r) => row.map((old, c) => dot(tileA, tileB, r, c) + old))
const results = [[0, 0], [0, 0]]

export const formulas = {
  '14.05': {
    tex: 'a \\cdot b = a_1 b_1 + a_2 b_2',
    note: 'Multiply matching entries, then add them',
    aria: 'a dot b equals a 1 b 1 plus a 2 b 2',
  },
  '14.13': {
    tex: 'D = A B + C',
    note: 'Multiply two tiles and add the old tile in one step',
    aria: 'D equals A times B plus C',
  },
}

function pill(d, text, cx, cy, w, h, color, fill = panel, size = 28) {
  d.box(cx - w / 2, cy - h / 2, w, h, fill, color, 11, 2.2)
  mono(d, text, cx, cy, size, color)
}

function plane(d) {
  d.box(50, 96, 496, 488, '#0c1826', frameInk, 18, 2.5)
  wireGrid(d, 82, 124, 54, 8, 8, gridInk)
  const ox = 298, oy = 340
  d.arrow(78, oy, 526, oy, axisInk, 3.2)
  d.arrow(ox, 562, ox, 114, axisInk, 3.2)
  for (let i = -3; i <= 3; i++) {
    if (!i) continue
    d.line(ox + i * 54, oy - 6, ox + i * 54, oy + 6, axisInk, 2.2)
    d.line(ox - 6, oy - i * 54, ox + 6, oy - i * 54, axisInk, 2.2)
  }
  mono(d, '0', ox - 18, oy + 22, 26, '#c8daf0')
  for (let i = 1; i <= 3; i++) {
    mono(d, i, ox + i * 54, oy + 28, 28, brightInk)
    mono(d, i, ox - 26, oy - i * 54, 28, brightInk)
  }
  d.box(444, 522, 86, 40, '#102033e6', gold + 'aa', 9, 1.8)
  d.text('Red', 487, 542, 27, gold, 'center', 700)
  d.box(92, 128, 174, 40, '#102033e6', blue + 'aa', 9, 1.8)
  d.text('Brightness', 179, 148, 27, blue, 'center', 700)
  return { ox, oy }
}

function vector(d, ox, oy, x, y, color, amount = 1) {
  const xx = ox + 54 * x * amount, yy = oy - 54 * y * amount
  if (x || y) d.arrow(ox, oy, xx, yy, color, 5.5)
  d.glow(xx, yy, 58, color)
  d.dot(xx, yy, 8, color, '#0a1420', 2)
}

function geometry(d, s, f) {
  const { ox, oy } = plane(d)
  if (f.i < 2) {
    const first = f.i === 0
    const x = first ? s.red : s.x, y = first ? s.bright : s.y
    const px = ox + 54 * x, py = oy - 54 * y
    d.save()
    d.setLineDash([7, 6])
    d.line(ox, oy, px, oy, gold, 4)
    d.line(px, oy, px, py, blue, 4)
    d.restore()
    if (!first) vector(d, ox, oy, x, y, ink.green, phase(f, 0, 0.43))
    else {
      d.glow(px, py, 74, blue)
      d.dot(px, py, 16, '#f46768', ink.light, 3.5)
    }
    if (first) badge(d, 'France · 10128', 572, 146, 280, 68, gold)
    const cardY = first ? 258 : 206
    d.box(572, cardY, 280, 178, panel, frameInk, 16, 2.2)
    mono(d, '[' + fixed(x) + ', ' + fixed(y) + ']', 712, cardY + 66, 52, brightInk)
    d.text('Red', 642, cardY + 132, 26, gold, 'center', 700)
    d.text('Brightness', 772, cardY + 132, 26, blue, 'center', 700)
    return
  }
  const angle = s.angle * Math.PI / 180
  const length = f.i === 5 ? 2.8 : s.length
  const rArc = 58
  if (Math.abs(s.angle) > 1) {
    d.save()
    d.beginPath()
    d.moveTo(ox, oy)
    d.arc(ox, oy, rArc, 0, -angle, angle > 0)
    d.closePath()
    d.fillStyle = gold + '2c'
    d.fill()
    d.beginPath()
    d.arc(ox, oy, rArc, 0, -angle, angle > 0)
    d.strokeStyle = gold
    d.lineWidth = 3
    d.stroke()
    d.restore()
  }
  vector(d, ox, oy, 2.8, 0, blue)
  vector(d, ox, oy, length * Math.cos(angle), length * Math.sin(angle), gold)
  d.box(572, 154, 282, 152, panel, gold + '88', 16, 2.2)
  mono(d, s.angle + '°', 713, 214, 62, gold)
  d.text('Angle between arrows', 713, 274, 26, brightInk, 'center', 600)
  d.box(572, 336, 282, 158, panel, blue + '88', 16, 2.2)
  mono(d, f.i === 5 ? fixed(2.8 * length * Math.cos(angle)) : fixed(s.length), 713, 398, 60, blue)
  d.text(f.i === 5 ? 'Dot product' : 'Gold arrow length', 713, 460, 26, brightInk, 'center', 600)
}

function repeated(d, s, f) {
  const done = Math.min(s.copies, 1 + Math.floor(phase(f, 0, 0.57) * s.copies))
  const step = 144, startX = 450 - (s.copies * step - 14) / 2
  for (let i = 0; i < s.copies; i++) {
    const x = startX + i * step
    d.box(x, 182, 130, 114, i < done ? panel : recess, i < done ? gold + 'aa' : frameInk, 14, 2.2)
    d.dot(x + 44, 224, 14, i < done ? gold : '#4b637f')
    d.dot(x + 86, 224, 14, i < done ? gold : '#4b637f')
    mono(d, 2, x + 65, 270, 32, i < done ? brightInk : ink.muted)
    if (i < done) flow(d, f, x + 65, 304, x + 65, 368, gold, i / 5)
    badge(d, i < done ? 2 * (i + 1) : '–', x, 380, 130, 66, i < done ? blue : ink.muted)
  }
  d.text('Copies of 2', 450, 130, 32, brightInk, 'center', 650)
  d.text('Running sum', 450, 484, 30, '#cddcf0', 'center', 600)
  mono(d, s.copies + ' × 2 = ' + (done === s.copies ? s.copies * 2 : '…'), 450, 560, 58, gold)
}

function product(d, s, f) {
  d.text('a', 132, 138, 36, blue, 'center', 700)
  d.text('b', 132, 232, 36, gold, 'center', 700)
  d.box(184, 102, 532, 72, panel, blue, 14, 2.4)
  d.box(184, 196, 532, 72, panel, gold, 14, 2.4)
  mono(d, '[', 216, 138, 42, blue); mono(d, ']', 684, 138, 42, blue)
  mono(d, '[', 216, 232, 42, gold); mono(d, ']', 684, 232, 42, gold)
  mono(d, fixed(s.x, 0), 307, 138, 44, blue)
  mono(d, '2', 593, 138, 44, blue)
  mono(d, '3', 307, 232, 44, gold)
  mono(d, '1', 593, 232, 44, gold)
  d.text('1st pair', 307, 74, 26, '#c9dbf0', 'center', 600)
  d.text('2nd pair', 593, 74, 26, '#c9dbf0', 'center', 600)
  flow(d, f, 307, 276, 307, 336, blue, 0)
  flow(d, f, 593, 276, 593, 336, gold, .3)
  d.box(184, 344, 246, 82, panel, blue + 'cc', 14, 2.2)
  mono(d, fixed(s.x, 0) + ' × 3 = ' + (3 * s.x), 307, 385, 35, brightInk)
  d.box(470, 344, 246, 82, panel, gold + 'cc', 14, 2.2)
  mono(d, '2 × 1 = 2', 593, 385, 35, brightInk)
  flow(d, f, 307, 434, 404, 496, blue, .15)
  flow(d, f, 593, 434, 496, 496, gold, .45)
  d.box(282, 502, 336, 86, '#102925', ink.green, 16, 3)
  mono(d, 'Dot product  ' + (3 * s.x + 2), 450, 545, 38, ink.green)
}

function matrix(d, data, x, y, cell, color, row = -1, col = -1, final = false, all = true) {
  const count = data.length
  const total = count * cell
  d.wire([x - 3, y - 4, x - 13, y - 4, x - 13, y + total + 1, x - 3, y + total + 1], color, 3.2)
  d.wire([x + total + 1, y - 4, x + total + 11, y - 4, x + total + 11, y + total + 1, x + total + 1, y + total + 1], color, 3.2)
  for (let r = 0; r < count; r++) for (let c = 0; c < count; c++) {
    const active = final ? r === row && c === col : r === row || c === col
    d.box(x + c * cell, y + r * cell, cell - 5, cell - 5, active ? color + '3a' : panel, active ? color : '#47617d', 8, active ? 2.6 : 1.6)
    mono(d, all || active ? data[r][c] : '·', x + c * cell + (cell - 5) / 2, y + r * cell + (cell - 5) / 2, cell > 54 ? 42 : 30, active ? brightInk : '#d7e5f5')
  }
}

function tables(d, s, f) {
  for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) results[r][c] = dot(s.a, b, r, c)
  const my = f.i === 7 ? 136 : 164
  const cell = 72
  matrix(d, s.a, 92, my, cell, blue, s.row)
  mono(d, '×', 298, my + cell, 48, brightInk)
  matrix(d, b, 366, my, cell, gold, -1, s.col)
  mono(d, '=', 574, my + cell, 48, brightInk)
  matrix(d, results, 646, my, cell, ink.green, f.i === 6 ? -1 : s.row, s.col, true, f.i === 8)
  d.text('Matrix A', 164, my - 36, 30, blue, 'center', 700)
  d.text('Matrix B', 438, my - 36, 30, gold, 'center', 700)
  d.text('Output', 718, my - 36, 30, ink.green, 'center', 700)

  const row = s.a[s.row]
  const c0 = b[0][s.col], c1 = b[1][s.col]
  const outVal = results[s.row][s.col]

  if (f.i === 6) {
    d.box(86, my + s.row * cell - 4, cell * 2 + 6, cell + 3, null, blue, 10, 3)
    d.box(366 + s.col * cell - 4, my - 4, cell + 3, cell * 2 + 6, null, gold, 10, 3)
    pill(d, 'Row ' + (s.row + 1) + ' of A', 164, my + 190, 178, 46, blue, '#102236', 26)
    pill(d, 'Col ' + (s.col + 1) + ' of B', 438, my + 190, 178, 46, gold, '#271e12', 26)
    mono(d, 'Row ' + (s.row + 1) + ' meets Column ' + (s.col + 1), 450, 488, 44, brightInk)
    return
  }

  if (f.i === 7) {
    const t = phase(f, 0, 0.52)
    // Highlight source row of A, source col of B, and target cell of Output with glowing frames
    const rowY = my + s.row * cell
    const colX = 366 + s.col * cell
    const outX = 646 + s.col * cell + (cell - 5) / 2
    const outY = my + s.row * cell + (cell - 5) / 2
    d.box(88, rowY - 4, cell * 2 + 4, cell + 3, null, blue, 10, 3.5)
    d.box(colX - 4, my - 4, cell + 3, cell * 2 + 4, null, gold, 10, 3.5)

    // Explicit color-coded connecting lines from source row/col down to labeled pills
    const rowPillX = 246, colPillX = 610, pillY = 364
    d.wire([164, my + cell * 2 + 8, 164, 316, rowPillX, 316, rowPillX, pillY - 32], blue, 3.2)
    d.dot(164, my + cell * 2 + 8, 5, blue)
    d.wire([colX + (cell - 5) / 2, my + cell * 2 + 8, colX + (cell - 5) / 2, 316, colPillX, 316, colPillX, pillY - 32], gold, 3.2)
    d.dot(colX + (cell - 5) / 2, my + cell * 2 + 8, 5, gold)

    d.save()
    d.globalAlpha = Math.min(1, 0.78 + t)
    pill(d, 'Row ' + (s.row + 1) + ': [' + row[0] + ', ' + row[1] + ']', rowPillX, pillY, 274, 58, blue, '#102236', 30)
    pill(d, 'Col ' + (s.col + 1) + ': [' + c0 + ', ' + c1 + ']', colPillX, pillY, 274, 58, gold, '#271e12', 30)
    d.restore()

    // Color-coded breakdown equation so beginner sees every number's exact source
    const eqY = 486
    d.box(92, eqY - 46, 716, 92, '#0d1927', frameInk, 16, 2.2)
    d.wire([rowPillX, pillY + 29, rowPillX, eqY - 46], blue + 'bb', 2.4)
    d.wire([colPillX, pillY + 29, colPillX, eqY - 46], gold + 'bb', 2.4)

    const parts = [
      [String(row[0]), blue],
      [' × ', brightInk],
      [String(c0), gold],
      ['  +  ', '#b8cde4'],
      [String(row[1]), blue],
      [' × ', brightInk],
      [String(c1), gold],
      ['  =  ', brightInk],
      [String(outVal), ink.green],
    ]
    d.font = '700 46px "Inter Variable",sans-serif'
    const widths = parts.map(([txt]) => d.measureText(txt).width)
    const totalW = widths.reduce((a, b) => a + b, 0)
    let cx = 450 - totalW / 2
    for (let k = 0; k < parts.length; k++) {
      d.text(parts[k][0], cx + widths[k] / 2, eqY, 46, parts[k][1], 'center', 700)
      cx += widths[k]
    }

    // Connecting green arrow from equation box cleanly to the right bracket of Output (never crossing cells)
    const targetY = my + s.row * cell + (cell - 5) / 2
    d.wire([808, eqY, 844, eqY, 844, targetY], ink.green, 3)
    d.arrow(844, targetY, 804, targetY, ink.green, 3)

    d.text('Row ' + (s.row + 1) + ' (blue) × Col ' + (s.col + 1) + ' (gold)  =  Output (' + (s.row + 1) + ', ' + (s.col + 1) + ')', 450, 578, 28, '#cfe0f4', 'center', 600)
    return
  }

  // 14.09: Multiply the whole table (all 4 cells in parallel)
  for (let c = 0; c < 2; c++) {
    flow(d, f, 232, my + 160 + c * 18, 668 + c * 68, my + 242, c ? blue : gold, c / 2)
    flow(d, f, 444, my + 160 + c * 18, 668 + c * 68, my + 272, c ? gold : blue, .25 + c / 2)
  }
  mono(d, row[0] + ' × ' + c0 + ' + ' + row[1] + ' × ' + c1 + ' = ' + outVal, 450, 480, 48, ink.green)
  d.text('All 4 output squares compute independently', 450, 534, 28, '#cfe0f4', 'center', 600)
  for (let c = 0; c < 7; c++) {
    const tx = 102 + c * 116
    d.box(tx - 48, 568, 96, 42, panel, '#47617d', 9, 1.6)
    mono(d, question[c].id, tx, 589, 25, '#c7daee')
  }
}

function workers(d, s, f) {
  const phases = phase(f, 0, 0.76)
  const work = s.batch * 4
  const left = Math.ceil(work * phases), right = s.chain ? left : phases > .08 ? work : 0
  for (let i = 0; i < 2; i++) {
    const x = 78 + i * 426, done = i ? right : left
    d.text(i ? 'Many workers (GPU)' : 'One worker (CPU)', x + 158, 122, 32, i ? gold : blue, 'center', 700)
    for (let j = 0; j < work; j++) {
      const value = j % 4 === 2 ? 9 : j % 4 === 3 ? 3 : 5
      const col = j % 4, row = Math.floor(j / 4)
      d.box(x + 80 * col, 158 + row * 76, 72, 68, j < done ? (i ? '#71502a' : '#253e5f') : recess, j < done ? (i ? gold : blue) : '#4a6482', 9, 2.2)
      mono(d, j < done ? value : '·', x + 80 * col + 36, 192 + row * 76, 36, j < done ? brightInk : '#8aa3be')
    }
    mono(d, done + ' / ' + work, x + 158, 502, 48, i ? gold : blue)
  }
  d.text(s.chain ? 'Each task waits for the previous result' : 'Same work · independent cells finish together', 450, 574, 30, brightInk, 'center', 600)
}

function accelerator(d, s, f) {
  // Package substrate
  d.box(52, 108, 796, 412, '#142431', '#547894', 24, 3)
  // Lifting cooling lid
  const coverY = 128 - 38 * phase(f, 0, .45)
  d.box(86, coverY, 728, 34, '#243748', '#7995b0', 11, 2)
  for (let i = 0; i < 14; i++) d.line(118 + 50 * i, coverY + 7, 118 + 50 * i, coverY + 27, '#99b0c5', 2.2)

  // HBM stacks on left & right with high-speed interposer traces
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
    const x = 86 + j * 598, y = 212 + i * 142
    const traceX0 = j ? x - 26 : x + 130
    const traceX1 = j ? x : x + 156
    for (let t = 0; t < 3; t++) d.line(traceX0, y + 20 + t * 24, traceX1, y + 20 + t * 24, '#8d86c9', 3)
    for (let k = 0; k < 4; k++) d.box(x + k * 3, y - k * 6, 126, 86, '#2f2d4c', '#a399dd', 9, 2.2)
    mono(d, 'HBM', x + 69, y + 26, 34, '#eee9ff')
  }

  // Center GPU die with 12 schematic SMs
  d.box(242, 174, 416, 326, '#0b1623', blue, 14, 3.2)
  d.text('GPU Die · Compute Groups (SMs)', 450, 204, 26, '#9ecbff', 'center', 700)
  for (let i = 0; i < 12; i++) {
    const col = i % 4, row = Math.floor(i / 4)
    const x = 260 + col * 98, y = 230 + row * 86
    const active = i === s.sm
    d.box(x, y, 86, 74, active ? '#634723' : '#182536', active ? gold : '#4b6682', 9, active ? 3.2 : 1.8)
    for (let k = 0; k < 8; k++) {
      d.line(x + 12 + k % 4 * 18, y + 18 + Math.floor(k / 4) * 18, x + 22 + k % 4 * 18, y + 18 + Math.floor(k / 4) * 18, active ? gold : '#6c88a6', 3.5)
    }
    mono(d, 'SM ' + (i + 1), x + 43, y + 57, 21, active ? '#ffe2b0' : '#a7bdd4')
  }

  d.text('H100 SXM · schematic grouping', 450, 560, 32, brightInk, 'center', 700)
  d.text('132 active SMs · 16,896 FP32 CUDA cores', 450, 606, 32, blue, 'center', 700)
}

function warp(d, s, f) {
  const second = s.second ?? phase(f, .24, .67) > .5
  const activeCount = second ? 32 - s.split : s.split
  const waitingCount = 32 - activeCount
  mono(d, '32-lane warp · running Path ' + (second ? 'B' : 'A'), 450, 120, 44, second ? gold : blue)
  for (let i = 0; i < 32; i++) {
    const x = 62 + i % 8 * 98, y = 186 + Math.floor(i / 8) * 78
    const pathA = i < s.split, active = pathA !== second
    const color = pathA ? blue : gold
    d.box(x, y, 86, 64, active ? color + '3e' : '#0f1b29', active ? color : '#465f7c', 10, active ? 3.2 : 1.8)
    mono(d, i + 1, x + 43, y + 32, 34, active ? brightInk : '#8aa2bc')
  }
  pill(d, activeCount + ' active', 300, 554, 240, 60, ink.green, '#102925', 34)
  pill(d, waitingCount + ' waiting', 600, 554, 240, 60, second ? blue : gold, panel, 34)
}

function tile(d, s, f) {
  // Spacious 2x2 tile layout so A, B, Old tile C, New tile D never squeeze or clip on mobile
  const cell = 42
  const leftX = 166, rightX = 566
  const topY = 102, botY = 362

  d.text('Tile A', leftX + 84, topY - 30, 32, blue, 'center', 700)
  d.text('Tile B', rightX + 84, topY - 30, 32, gold, 'center', 700)
  matrix(d, tileA, leftX, topY, cell, blue, 0)
  mono(d, '×', 450, topY + 84, 52, brightInk)
  matrix(d, tileB, rightX, topY, cell, gold, -1, 0)

  // Step connector from A × B down to + C = D
  d.arrow(450, topY + 178, 450, botY - 34, '#89a5c4', 3.4)

  d.text('Old tile C', leftX + 84, botY - 30, 32, ink.pink, 'center', 700)
  d.text('New tile D', rightX + 84, botY - 30, 32, ink.green, 'center', 700)
  mono(d, '+', 112, botY + 84, 52, brightInk)
  matrix(d, tileC, leftX, botY, cell, ink.pink, 0, 0, true)
  mono(d, '=', 450, botY + 84, 52, brightInk)
  matrix(d, tileD, rightX, botY, cell, ink.green, 0, 0, true, !s.cell)

  d.box(144, 560, 612, 66, '#102624', ink.green, 14, 2.5)
  mono(d, 'Cell (1,1):  2 + 2 + 0 + 0 + 4 = 8', 450, 593, 36, ink.green)
}

function memory(d, s, f) {
  // HBM stack on left
  for (let i = 0; i < 5; i++) d.box(62 + 4 * i, 250 - i * 14, 224, 142, '#2a2644', '#a49ce0', 13, 2.4)
  mono(d, 'HBM', 190, 260, 54, '#f0ecff')
  d.text('Memory stack', 190, 316, 29, '#d6cefb', 'center', 650)

  // High-bandwidth transfer bus
  d.line(316, 286, 528, 286, gold + '55', 10)
  flow(d, f, 316, 286, 528, 286, gold, 0)
  const p = phase(f, 0, .57)
  badge(d, 'Tile', 324 + 86 * p, 206, 114, 58, gold, '#241c12')
  d.text('3.35 TB/s peak', 422, 336, 26, gold, 'center', 700)

  // On-chip SRAM/cache reuse grid on right
  d.box(540, 128, 306, 290, '#0c1826', blue, 16, 2.8)
  d.text('On-chip cache', 693, 166, 32, blue, 'center', 700)
  for (let i = 0; i < 8; i++) {
    const x = 562 + i % 4 * 67, y = 204 + Math.floor(i / 4) * 90
    const reused = i < s.reuse
    d.box(x, y, 56, 76, reused ? '#664b2e' : '#152232', reused ? gold : '#496380', 8, reused ? 2.6 : 1.8)
    mono(d, i + 1, x + 28, y + 38, 32, reused ? '#ffe0ad' : '#96adc7')
  }
  d.text(s.reuse + ' uses per load', 693, 396, 25, '#c7daee', 'center', 600)

  mono(d, Math.ceil(8 / s.reuse) + ' trips for 8 uses', 450, 488, 52, ink.green)
  d.text('H100 SXM · 80 GB HBM · peak 3.35 TB/s', 450, 558, 32, brightInk, 'center', 650)
}

const axisControls = range('x', 'Horizontal', -3, 3, 1) + range('y', 'Vertical', -3, 3, 2)
const matrixControls = select('row', 'Row', ['1', '2']) + select('col', 'Column', ['1', '2'])
const views = [geometry, geometry, geometry, repeated, product, geometry, tables, tables, tables, workers, accelerator, warp, tile, memory]

export function create(ctx) {
  return diagram(ctx, {
    html: group('0', range('red', 'Red', 0, 4, 2) + range('bright', 'Brightness', 0, 4, 3)) +
      group('1', axisControls) + group('2 5', range('angle', 'Angle', -180, 180, 45)) +
      group('2', range('length', 'Length', 0.2, 4, 2.8, 0.1)) + group('3', range('copies', 'Copies', 1, 5, 3)) +
      group('4', range('x', 'First number', -3, 3, 1)) + group('6 7 8', matrixControls) +
      group('8', range('edit', 'A · first cell', -2, 4, 1)) +
      group('9', range('batch', 'Batch', 1, 4, 2) + button('chain', 'Toggle dependency')) +
      group('10', range('sm', 'Compute group', 1, 12, 1)) +
      group('11', range('split', 'Lanes on path A', 0, 32, 20) + button('second', 'Switch path')) +
      group('12', button('cell', 'One cell / whole tile')) + group('13', range('reuse', 'Uses per load', 1, 8, 4)),
    setup(root, state, redraw) {
      bind(root, state, redraw, (s, key, value, el) => {
        if (key === 'edit') s.a[0][0] = +value
        else if (key === 'sm') s.sm = value - 1
        else if (el.tagName === 'BUTTON') {
          s[key] = !s[key]
          el.setAttribute('aria-pressed', s[key])
        } else {
          s[key] = +value
          for (const control of root.querySelectorAll('[data-action="' + key + '"]')) control.value = value
        }
      })
    },
    reset(s) {
      Object.assign(s, { red: 2, bright: 3, x: 1, y: 2, angle: 45, length: 2.8, copies: 3, row: 0, col: 0,
        a: [[1, 2], [3, 0]], batch: 2, chain: false, sm: 0, split: 20, second: null, cell: false, reuse: 4 })
      s.resetInputs?.()
    },
    draw(d, s, f) {
      beatControls(f)
      f.unit('Math diagram')
      views[f.i](d, s, f)
    },
  })
}
