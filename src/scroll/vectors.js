import { diagram, ink } from './diagram.js'
import { questionTokens } from './parisMath.js'
import { badge, beatControls, bind, button, edge, fixed, flow, group, label, mono, panel, phase, range, recess, select, wireGrid } from './mathArt.js'

const gold = ink.accent
const blue = ink.blue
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

function plane(d) {
  d.box(68, 109, 488, 468, recess, edge)
  wireGrid(d, 102, 133, 54, 8, 8)
  d.arrow(102, 349, 535, 349, ink.muted, 2)
  d.arrow(318, 565, 318, 132, ink.muted, 2)
  mono(d, 0, 298, 370, 26, ink.muted)
  for (let i = 1; i <= 3; i++) {
    mono(d, i, 318 + i * 54, 377, 26, ink.muted)
    mono(d, i, 292, 349 - i * 54, 26, ink.muted)
  }
  label(d, 'Red', 520, 543, gold, 'right')
  label(d, 'Brightness', 121, 151, blue, 'left')
}
function vector(d, x, y, color, amount = 1) {
  const xx = 318 + 54 * x * amount, yy = 349 - 54 * y * amount
  if (x || y) d.arrow(318, 349, xx, yy, color, 5)
  d.glow(xx, yy, 57, color)
  d.dot(xx, yy, 7, color)
}
function geometry(d, s, f) {
  plane(d)
  if (f.i < 2) {
    const first = f.i === 0
    const x = first ? s.red : s.x, y = first ? s.bright : s.y
    const px = 318 + 54 * x, py = 349 - 54 * y
    d.line(318, 349, px, 349, gold, 4)
    d.line(px, 349, px, py, blue, 4)
    if (!first) vector(d, x, y, ink.green, phase(f, 0, 0.43))
    else {
      d.glow(px, py, 74, blue)
      d.dot(px, py, 15, '#f46768', ink.light, 3)
    }
    if (first) badge(d, 'France · 10128', 570, 181, 262, 65, gold)
    mono(d, '[' + fixed(x) + ', ' + fixed(y) + ']', 700, first ? 327 : 270, 52)
    label(d, 'Red     Brightness', 700, first ? 391 : 335)
    return
  }
  const angle = s.angle * Math.PI / 180
  vector(d, 2.8, 0, blue)
  const length = f.i === 5 ? 2.8 : s.length
  vector(d, length * Math.cos(angle), length * Math.sin(angle), gold)
  mono(d, s.angle + '°', 699, 239, 64, gold)
  label(d, 'Angle between arrows', 699, 295)
  mono(d, f.i === 5 ? fixed(2.8 * length * Math.cos(angle)) : fixed(s.length), 699, 404, 59, blue)
  label(d, f.i === 5 ? 'Dot product' : 'Gold arrow length', 699, 459)
}
function repeated(d, s, f) {
  const done = Math.min(s.copies, 1 + Math.floor(phase(f, 0, 0.57) * s.copies))
  for (let i = 0; i < s.copies; i++) {
    const x = 105 + i * 140
    d.box(x, 188, 126, 112, i < done ? panel : recess, edge)
    d.dot(x + 42, 228, 13, i < done ? gold : edge)
    d.dot(x + 85, 228, 13, i < done ? gold : edge)
    mono(d, 2, x + 63, 273, 31, i < done ? ink.light : ink.muted)
    if (i < done) flow(d, f, x + 63, 307, x + 63, 371, gold, i / 5)
    badge(d, i < done ? 2 * (i + 1) : '–', x, 383, 126, 64, i < done ? blue : ink.muted)
  }
  label(d, 'Copies of 2', 450, 138)
  label(d, 'Running sum', 450, 483)
  mono(d, s.copies + ' × 2 = ' + (done === s.copies ? s.copies * 2 : '…'), 450, 560, 58, gold)
}
function product(d, s, f) {
  badge(d, '[ ' + s.x + '     2 ]', 147, 129, 274, 80, blue)
  badge(d, '[ 3     1 ]', 479, 129, 274, 80, gold)
  flow(d, f, 282, 219, 282, 274, blue)
  flow(d, f, 615, 219, 615, 274, gold)
  badge(d, s.x + ' × 3 = ' + 3 * s.x, 147, 286, 274, 84, ink.light)
  badge(d, '2 × 1 = 2', 479, 286, 274, 84, ink.light)
  flow(d, f, 284, 383, 402, 464, blue)
  flow(d, f, 616, 383, 498, 464, gold)
  badge(d, 'Sum   ' + (3 * s.x + 2), 303, 471, 294, 96, ink.green)
}
function matrix(d, data, x, y, cell, color, row = -1, col = -1, final = false, all = true) {
  const count = data.length
  d.wire([x - 3, y - 4, x - 12, y - 4, x - 12, y + count * cell + 2, x - 3, y + count * cell + 2], color)
  d.wire([x + count * cell + 1, y - 4, x + count * cell + 10, y - 4, x + count * cell + 10, y + count * cell + 2, x + count * cell + 1, y + count * cell + 2], color)
  for (let r = 0; r < count; r++) for (let c = 0; c < count; c++) {
    const active = final ? r === row && c === col : r === row || c === col
    d.box(x + c * cell, y + r * cell, cell - 4, cell - 4, active ? color + '35' : panel, active ? color : edge, 7)
    mono(d, all || active ? data[r][c] : '·', x + c * cell + (cell - 4) / 2, y + r * cell + (cell - 4) / 2, cell > 54 ? 40 : 30, active ? color : ink.light)
  }
}
function tables(d, s, f) {
  for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) results[r][c] = dot(s.a, b, r, c)
  matrix(d, s.a, 95, 178, 72, blue, s.row)
  mono(d, '×', 300, 249, 45)
  matrix(d, b, 369, 178, 72, gold, -1, s.col)
  mono(d, '=', 575, 249, 45)
  matrix(d, results, 650, 178, 72, ink.green, f.i === 6 ? -1 : s.row, s.col, true, f.i === 8)
  label(d, 'Input A', 167, 134, blue)
  label(d, 'Input B', 441, 134, gold)
  label(d, 'Output', 722, 134, ink.green)
  if (f.i === 6) {
    mono(d, 'Row ' + (s.row + 1) + ' meets column ' + (s.col + 1), 450, 457, 43)
    return
  }
  const row = s.a[s.row]
  const t = phase(f, 0, 0.63)
  if (f.i === 7) {
    d.save()
    d.globalAlpha = Math.min(1, 0.3 + t)
    badge(d, '[' + row[0] + ', ' + row[1] + ']', 96 + t * 198, 350 + t * 44, 138, 59, blue)
    d.restore()
    badge(d, '[' + b[0][s.col] + ', ' + b[1][s.col] + ']', 467, 394, 138, 59, gold)
  } else {
    for (let c = 0; c < 2; c++) {
      flow(d, f, 221, 334 + c * 13, 676 + c * 67, 413, c ? blue : gold, c / 2)
      flow(d, f, 442, 337 + c * 13, 676 + c * 67, 452, c ? gold : blue, .25 + c / 2)
    }
    for (let c = 0; c < 7; c++) mono(d, question[c].id, 119 + c * 108, 584, 27, ink.muted)
  }
  mono(d, row[0] + ' × ' + b[0][s.col] + ' + ' + row[1] + ' × ' + b[1][s.col] + ' = ' + results[s.row][s.col], 450, 499, 48, ink.green)
}
function workers(d, s, f) {
  const phases = phase(f, 0, 0.76)
  const work = s.batch * 4
  const left = Math.ceil(work * phases), right = s.chain ? left : phases > .08 ? work : 0
  for (let i = 0; i < 2; i++) {
    const x = 99 + i * 405, done = i ? right : left
    label(d, i ? 'Many workers' : 'One worker', x + 151, 133, i ? gold : blue)
    for (let j = 0; j < work; j++) {
      const value = j % 4 === 2 ? 9 : j % 4 === 3 ? 3 : 5
      const col = j % 4, row = Math.floor(j / 4)
      d.box(x + 75 * col, 169 + row * 72, 69, 65, j < done ? (i ? '#71502a' : '#253e5f') : recess, edge, 7)
      mono(d, j < done ? value : '·', x + 75 * col + 34, 202 + row * 72, 34)
    }
    mono(d, done + ' / ' + work, x + 151, 503, 46)
  }
  label(d, s.chain ? 'Each task waits for the previous result' : 'Same work · independent cells', 450, 572)
}
function accelerator(d, s, f) {
  d.box(92, 138, 711, 395, '#182a36', '#456378', 25, 3)
  const coverY = 172 - 50 * phase(f, 0, .45)
  d.box(120, coverY, 654, 35, '#26384a', '#68829d', 12)
  for (let i = 0; i < 12; i++) d.line(152 + 53 * i, coverY + 7, 152 + 53 * i, coverY + 28, '#8195a7', 2)
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
    const x = 139 + j * 492, y = 256 + i * 106
    for (let k = 0; k < 4; k++) d.box(x + k * 2, y - k * 6, 110, 74, '#32334b', '#817aa6', 8)
    label(d, 'HBM', x + 57, y + 28, '#ded4ff')
  }
  d.box(273, 213, 353, 267, recess, blue, 11, 3)
  for (let i = 0; i < 12; i++) {
    const x = 291 + i % 4 * 83, y = 232 + Math.floor(i / 4) * 77
    const active = i === s.sm
    d.box(x, y, 70, 65, active ? '#5d4425' : panel, active ? gold : edge, 8, active ? 3 : 1)
    for (let k = 0; k < 8; k++) d.line(x + 13 + k % 4 * 15, y + 23 + Math.floor(k / 4) * 19, x + 20 + k % 4 * 15, y + 23 + Math.floor(k / 4) * 19, active ? gold : '#4d6279', 3)
  }
  label(d, 'H100 SXM · schematic grouping', 450, 567)
  label(d, '132 active SMs · 16,896 FP32 CUDA cores', 450, 608, blue)
}
function warp(d, s, f) {
  const second = s.second ?? phase(f, .24, .67) > .5
  for (let i = 0; i < 32; i++) {
    const x = 96 + i % 8 * 90, y = 220 + Math.floor(i / 8) * 68
    const pathA = i < s.split, active = pathA !== second
    const color = pathA ? blue : gold
    d.box(x, y, 77, 56, active ? color + '38' : recess, active ? color : edge, 8, active ? 3 : 1)
    mono(d, i + 1, x + 38, y + 28, 31, active ? color : ink.muted)
  }
  mono(d, '32 lanes · path ' + (second ? 'B' : 'A'), 450, 148, 50, second ? gold : blue)
  mono(d, (second ? 32 - s.split : s.split) + ' active', 450, 551, 51, ink.green)
}
function tile(d, s, f) {
  matrix(d, tileA, 71, 218, 42, blue, 0)
  matrix(d, tileB, 264, 218, 42, gold, -1, 0)
  matrix(d, tileC, 462, 218, 42, ink.pink, 0, 0, true)
  matrix(d, tileD, 659, 218, 42, ink.green, 0, 0, true, !s.cell)
  label(d, 'A', 155, 159, blue)
  label(d, 'B', 348, 159, gold)
  label(d, 'Old tile C', 546, 159, ink.pink)
  label(d, 'New tile D', 743, 159, ink.green)
  mono(d, 'D = AB + C', 450, 457, 47)
  mono(d, '2 + 2 + 0 + 0 + 4 = 8', 450, 540, 47, ink.green)
}
function memory(d, s, f) {
  for (let i = 0; i < 5; i++) d.box(89 + 3 * i, 259 - i * 13, 210, 129, '#292541', '#918ac6', 12, 2)
  mono(d, 'HBM', 198, 272, 48, '#ded4ff')
  label(d, 'Memory stack', 198, 342)
  flow(d, f, 315, 280, 553, 280, gold)
  const p = phase(f, 0, .57)
  badge(d, 'Tile', 328 + 106 * p, 228, 112, 55, gold)
  d.box(570, 166, 226, 238, recess, blue)
  label(d, 'On-chip', 683, 201, blue)
  for (let i = 0; i < 8; i++) {
    const x = 591 + i % 4 * 47, y = 231 + Math.floor(i / 4) * 72
    d.box(x, y, 42, 60, i < s.reuse ? '#664b2e' : panel, i < s.reuse ? gold : edge, 6)
    mono(d, i + 1, x + 21, y + 30, 27, i < s.reuse ? gold : ink.muted)
  }
  mono(d, Math.ceil(8 / s.reuse) + ' trips for 8 uses', 450, 482, 48, ink.green)
  label(d, 'H100 SXM 80 GB · peak 3.35 TB/s', 450, 557)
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
