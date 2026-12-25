import { diagram, ink } from './diagram.js'
import { attention, questionTokens, rows, showPiece, vocabulary } from './parisMath.js'
import { badge, beatControls, bind, button, edge, fixed, flow, group, label, mono, panel, percent, phase, range, recess, select, tokenColors, wireGrid } from './mathArt.js'

const gold = ink.accent, blue = ink.blue, green = ink.green
const tokens = questionTokens()
const ids = tokens.map(token => String(token.id))
const pieces = tokens.map(showPiece)
const seats = [4, 7]
const result = attention(tokens)
const snippets = [['The grass is', 'green'], ['Please close the', 'door'], ['A baby cat is a', 'kitten'], ['What is the capital of France', '?']]
const practiceTexts = ['France has a coastline.', 'I traveled to France.', 'What is the capital of France?']
const niceKey = ['0', '0', '0', 'ln 2', '0', 'ln 4', '0']
const titleX = 450
const seatX = i => 70 + i * 110
const centerX = i => seatX(i) + 53
const rowText = value => '[' + value.join(', ') + ']'

function strip(d, y, { index = -1, future = -1, order, idsVisible = false, seatsVisible = false } = {}) {
  for (let i = 0; i < 7; i++) {
    const from = order ? order[i] : i
    const x = seatX(i), color = future >= 0 && i >= future ? '#728299' : tokenColors[vocabulary.indexOf(tokens[from])]
    if (i === index) d.glow(x + 53, y + 27, 67, gold)
    d.box(x, y, 106, 60, future >= 0 && i >= future ? recess : panel, i === index ? gold : color, 8, i === index ? 3 : 1.5)
    mono(d, pieces[from], x + 53, y + 30, 27, color)
    if (idsVisible) mono(d, ids[from], x + 53, y + 94, 27, color)
    if (seatsVisible) label(d, String(i + 1), x + 53, y + 91, color)
  }
}
function stacked(d, shares, x, y, width, height = 62) {
  let start = x
  d.box(x, y, width, height, recess, edge, 8)
  d.save()
  d.beginPath(); d.roundRect(x, y, width, height, 8); d.clip()
  for (let i = 0; i < shares.length; i++) {
    const w = width * shares[i]
    if (w < 1) continue
    const color = tokenColors[vocabulary.indexOf(tokens[i])]
    d.fillStyle = color
    d.fillRect(start, y, Math.max(0, w - 2), height)
    if (w > 67) mono(d, percent(shares[i], 0), start + w / 2, y + height / 2, 29, '#131d2b')
    start += w
  }
  d.restore()
}
function tokenChart(d, s) {
  const value = s.sent
  const [start, ending] = snippets[value]
  mono(d, start, 450, 258, start.length > 24 ? 37 : 52)
  badge(d, s.covered ? '?' : ending, 295, 330, 310, 114, s.covered ? ink.muted : gold)
  label(d, s.covered ? 'Predict the missing piece' : 'The actual next piece', 450, 510)
}
function correction(d, s, f) {
  badge(d, 'The grass is …', 210, 115, 480, 72, blue)
  const labels = ['blue', 'green', 'other'], widths = [420, 70, 210]
  for (let i = 0; i < 3; i++) {
    const y = 247 + i * 66, tone = i === 1 ? green : i === 0 ? blue : ink.muted
    label(d, labels[i], 231, y, tone, 'right')
    d.box(252, y - 17, widths[i], 34, tone + '7d', tone, 6)
    label(d, [60, 10, 30][i] + '%', 268 + widths[i], y, tone, 'left')
  }
  const drawBack = s.back ?? phase(f, 0.1, .49) > .55
  if (drawBack) {
    d.box(104, 452, 692, 120, recess, green)
    mono(d, 'Actual piece: green', 455, 486, 36, green)
    label(d, 'Loss = −ln(0.10) ≈ 2.30', 455, 533)
    flow(d, f, 251, 449, 251, 334, green)
  }
}
function calendar(d, s, f) {
  const step = s.still ? s.date : Math.floor(phase(f, .03, .75) * 9)
  const freeze = step >= 8
  d.box(116, 142, 321, 339, recess, '#815e41', 17)
  d.box(116, 142, 321, 94, '#6d442d', '#c48458', 14)
  label(d, 'Earlier · training', 277, 187, '#ffe1b2')
  mono(d, ['Start', 'Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 7', 'Week 2', 'Week 3', 'Later', 'Frozen'][step], 277, 333, 54, gold)
  label(d, 'Time compressed', 277, 437)
  d.box(472, 142, 313, 339, panel, edge, 17)
  label(d, freeze ? 'Frozen dials' : 'Practice snippets', 628, 192, freeze ? green : blue)
  for (let i = 0; i < 3; i++) {
    const x = 537 + 91 * i, a = -.95 + .28 * step * (i + 1)
    d.dot(x, 325, 35, recess, freeze ? green : blue, 3)
    d.line(x, 325, x + 23 * Math.sin(a), 325 - 23 * Math.cos(a), freeze ? green : blue, 4)
    mono(d, fixed(Math.sin(a), 2), x, 398, 27, freeze ? green : blue)
  }
  label(d, freeze ? 'Your question arrives later' : snippets[step % snippets.length][0] + ' …', 450, 550)
}
function drawer(d, s, f) {
  const index = s.token, slot = vocabulary.indexOf(tokens[index])
  strip(d, 131, { index, idsVisible: true })
  const p = phase(f, 0, .46)
  flow(d, f, centerX(index), 248, 450, 317, gold)
  d.box(168, 329, 564, 212, '#233142', '#526880', 20)
  d.box(182, 346 + p * 33, 536, 142, recess, gold, 14, 3)
  label(d, 'ID ' + ids[index] + ' opens slot ' + (slot + 1) + ' of 14', 450, 366 + p * 33, gold)
  for (let i = 0; i < 14; i++) {
    const x = 195 + 37 * i
    mono(d, i === slot ? 1 : 0, x + 14, 420 + p * 33, 31, i === slot ? gold : ink.muted)
  }
  label(d, 'Starting vector', 450, 565)
}
function practice(d, s, f) {
  for (let i = 0; i < practiceTexts.length; i++) {
    const y = 143 + i * 61
    d.box(112, y, 675, 50, panel, edge, 10)
    label(d, practiceTexts[i], 450, y + 25, i === f.i % 3 ? gold : ink.light)
  }
  flow(d, f, 450, 335, 450, 386, green)
  badge(d, 'France · practice row', 231, 405, 438, 65, blue)
  mono(d, '[ ' + fixed(s.dial) + ', 2 ]', 450, 529, 52, green)
}
function embedding(d, s, f) {
  const length = phase(f, 0, .54)
  d.box(70, 119, 423, 433, recess, edge)
  wireGrid(d, 111, 169, 56, 6, 6)
  d.arrow(111, 449, 456, 449, ink.muted)
  d.arrow(167, 505, 167, 153, ink.muted)
  d.line(167, 449, 279, 449, gold, 3)
  d.line(279, 449, 279, 281, blue, 3)
  d.arrow(167, 449, 167 + 112 * length, 449 - 168 * length, green, 5)
  d.glow(279, 281, 55, green)
  badge(d, 'France', 530, 159, 288, 77, blue)
  if (s.embedding) badge(d, 'ID 10128', 530, 252, 288, 69, gold)
  mono(d, '[2, 3]', 674, 406, 54, green)
  label(d, 'Short example row', 674, 464)
}
function context(d, s, f) {
  label(d, 'Same starting row for capital', 450, 147, gold)
  badge(d, 'capital   [1, 2]', 268, 193, 364, 79, gold)
  for (let i = 0; i < 2; i++) {
    const x = 89 + i * 390
    badge(d, 'a capital', x, 360, 329, 68, blue)
    badge(d, s.context === i ? '···' : i ? 'city' : 'letter', x, 441, 329, 68, green)
    flow(d, f, i ? 541 : 360, 282, x + 165, 349, gold, i / 2)
  }
}
const order = [0, 3, 2, 1, 4, 5, 6]
function ordering(d, s, f) {
  const swapped = s.swapped ?? phase(f, 0, .58) < .7
  strip(d, 226, { order: swapped ? order : null, seatsVisible: true })
  label(d, swapped ? 'Two pieces traded seats' : 'Original question order', 450, 424, gold)
}
const ten = [1, 1, 1, 2, 1, 3, 1]
const uniform = Array(7).fill(1 / 7)
const motiveShares = ten.map(n => n / 10)
function clues(d, s, f) {
  const shares = s.shares ?? (phase(f, 0, .57) < .7 ? uniform : motiveShares)
  strip(d, 177, { index: 6 })
  for (let i = 0; i < 7; i++) {
    const x = centerX(i), width = Math.max(1, 29 * shares[i])
    d.line(x, 243, x, 313, gold, width)
    mono(d, percent(shares[i], 0), x, 354, 29)
  }
  stacked(d, shares, 70, 408, 766)
  label(d, 'Ten counters · move one at a time', 450, 527)
}
function map(d, s, f) {
  const radians = s.rotation * Math.PI / 180
  const cos = Math.cos(radians), sin = Math.sin(radians)
  const x = (a, c) => 455 + 91 * (a * cos - c * sin)
  const y = (a, b, c) => 352 - 65 * b + 34 * (a * sin + c * cos)
  const p = phase(f, 0, .56)
  for (let t = -3; t <= 3; t++) {
    d.line(x(t, -3), y(t, 0, -3), x(t, 3), y(t, 0, 3), edge, 1)
    d.line(x(-3, t), y(-3, 0, t), x(3, t), y(3, 0, t), edge, 1)
  }
  for (let i = 0; i < 2; i++) {
    const a = i ? 1 : -2, c = i ? 1 : -1, tone = i ? gold : blue
    const x0 = x(a, c), y0 = y(a, 0, c), x1 = x(a + 1.4, c + .45), y1 = y(a + 1.4, 1.9, c + .45)
    d.dot(x0, y0, 8, tone)
    d.glow(x1, y1, 48, tone); d.dot(x1, y1, 9, tone)
    d.arrow(x0, y0, x0 + (x1 - x0) * (i ? p : 1), y0 + (y1 - y0) * (i ? p : 1), tone, 5)
    label(d, i ? 'Germany' : 'France', x0, y0 + 42, tone)
    label(d, i ? 'Berlin' : 'Paris', x1, y1 - 34, tone)
  }
  label(d, 'Hand-placed teaching map', titleX, 548)
}
function links(d, from, to, color, width, lifted, blocked = false) {
  const x = centerX(from), xx = centerX(to)
  d.save()
  if (blocked) d.setLineDash([10, 12])
  d.beginPath()
  d.moveTo(x, 294)
  d.quadraticCurveTo((x + xx) / 2, lifted, xx, 294)
  d.strokeStyle = color
  d.lineWidth = width
  d.stroke()
  d.restore()
  d.dot(xx, 292, 5 + width / 3, color)
}
function mask(d, s, f) {
  const seat = seats[s.mask] - 1, future = seat + 1
  strip(d, 305, { index: seat, future, seatsVisible: true })
  for (let i = 0; i <= seat; i++) links(d, seat, i, blue, i === 5 ? 8 : 3, 166 - (seat - i) * 10)
  if (seat === 3) {
    links(d, seat, 5, ink.pink, 3, 94, true)
    label(d, 'Blocked', centerX(5), 188, ink.pink)
  }
  mono(d, 'Seat ' + (seat + 1) + ' can see ' + (seat + 1) + ' seats', 450, 520, 44)
}
function projection(d, s, f) {
  const isQuery = f.i === 11
  const radians = s.turn * Math.PI / 180
  const cos = Math.cos(radians), sin = Math.sin(radians)
  badge(d, isQuery ? '? row' : 'France row', 74, 145, 188, 72, blue)
  flow(d, f, 278, 182, 338, 182, blue)
  badge(d, isQuery ? 'Query table' : 'Key table', 350, 145, 212, 72, gold)
  flow(d, f, 581, 182, 640, 182, gold)
  badge(d, isQuery ? 'Query' : 'Key', 656, 145, 171, 72, green)
  const x = 450, y = 395
  d.dot(x, y, 112, recess, edge, 2)
  d.line(x - 107, y, x + 107, y, edge, 2)
  d.line(x, y - 107, x, y + 107, edge, 2)
  if (!isQuery) d.arrow(x, y, x + 96, y, blue, 4)
  d.arrow(x, y, x + 96 * cos, y - 96 * sin, green, 5)
  label(d, isQuery ? 'Practice query  [' + fixed(cos) + ', ' + fixed(sin) + ']' : 'Practice dot product: ' + fixed(cos), 450, 551)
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
  strip(d, 305, { index: 6 })
  for (let i = 0; i < 7; i++) {
    links(d, 6, i, tokenColors[vocabulary.indexOf(tokens[i])], 1.5 + current.weights[i] * 22, 191 - (6 - i) * 11)
    mono(d, fixed(current.piles[i]), centerX(i), 398, 29, gold)
  }
  stacked(d, current.weights, 70, 449, 766)
  label(d, 'Total counters ' + fixed(current.total), 450, 551)
}
function values(d, s, f) {
  strip(d, 148, { index: 6 })
  for (let i = 0; i < 7; i++) {
    const x = centerX(i), color = tokenColors[vocabulary.indexOf(tokens[i])]
    label(d, niceKey[i], x, 242)
    mono(d, rowText(result.values[i]), x, 286, 26, color)
    if (i === 3 || i === 5) {
      if (s.hide !== i) flow(d, f, x, 322, i === 3 ? 382 : 520, 398, color, i / 7)
      label(d, (i === 3 ? '2' : '4') + '/11 × 5', i === 3 ? 296 : 607, 371, s.hide === i ? ink.muted : color)
    }
  }
  badge(d, '[ ' + (s.hide === 3 ? '0' : '10/11') + ', ' + (s.hide === 5 ? '0' : '20/11') + ', 0 ]', 245, 426, 410, 84, green)
  label(d, 'Weighted sum at the question mark', 450, 560)
}
function layer(d, s, f) {
  const folded = s.folded ?? phase(f, .36, .76) > .85
  badge(d, 'Starting row   ?', 252, 115, 396, 64, blue)
  flow(d, f, 450, 188, 450, 234, blue)
  d.box(128, 241, 644, 281, panel, gold, 22, 3)
  if (folded) {
    mono(d, 'One decoder layer', 450, 348, 46, gold)
    label(d, 'Mix clues → update row', 450, 428, green)
  } else {
    flow(d, f, 164, 278, 164, 459, blue)
    flow(d, f, 736, 371, 736, 459, green)
    badge(d, 'Attention mix   +', 235, 273, 430, 61, blue)
    badge(d, 'Small network', 235, 361, 430, 61, gold)
    badge(d, 'Add its change   +', 235, 449, 430, 61, green)
  }
  flow(d, f, 450, 521, 450, 563, green)
  label(d, 'Updated row', 450, 601, green)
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
