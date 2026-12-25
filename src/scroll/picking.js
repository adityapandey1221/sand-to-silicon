import { diagram, ink } from './diagram.js'
import { replays, showPiece, slots, softmax, vocabulary } from './parisMath.js'
import { badge, beatControls, bind, button, edge, fixed, flow, group, label, mono, panel, percent, phase, range, recess, select, tokenColors } from './mathArt.js'

const gold = ink.accent, green = ink.green, blue = ink.blue
const choices = vocabulary.map(showPiece)
const slotByToken = new Map(vocabulary.map((token, slot) => [token, slot]))
const names = ['France', 'Germany']
const barSlots = [slots.The, slots.capital, slots.of, slots.france, slots.germany, slots.is, slots.stop,
  slots.paris, slots.berlin, slots.rome, slots.period, slots.what, slots.the, slots.question]
const base = replays.France.steps[0]
const colors = tokenColors
const nl = new Float64Array(14)
for (let i = 0; i < 14; i++) nl[i] = base.scores[i]

// Shared 2-score softmax example carried seamlessly from 16b.04 into 16b.05 (computed via parisMath.js).
const exampleDefault = softmax([2, 1])

export const captions = {
  '16b.04': `Turn each score into a positive pile using e raised to the score. Score 2 makes e² ≈ ${fixed(exampleDefault.piles[0])}; score 1 makes e¹ ≈ ${fixed(exampleDefault.piles[1])} (total ${fixed(exampleDefault.total)}).`,
  '16b.05': `Divide those same piles by their ${fixed(exampleDefault.total)} total: ${fixed(exampleDefault.piles[0])} ÷ ${fixed(exampleDefault.total)} is ${percent(exampleDefault.chances[0])} and ${fixed(exampleDefault.piles[1])} ÷ ${fixed(exampleDefault.total)} is ${percent(exampleDefault.chances[1])}. This rule is called softmax.`,
}

export const formulas = {
  '16b.04': {
    tex: String.raw`\text{pile}_i = e^{s_i},\quad e^2 \approx ${fixed(exampleDefault.piles[0])},\;\; e^1 \approx ${fixed(exampleDefault.piles[1])}`,
    note: 'Each +1 score multiplies the pile by e ≈ 2.72',
    aria: `Pile sub i equals e to the s sub i; e squared is approximately ${fixed(exampleDefault.piles[0])} and e to the 1 is approximately ${fixed(exampleDefault.piles[1])}`,
  },
  '16b.05': {
    tex: String.raw`P_i = \frac{e^{s_i}}{\sum_j e^{s_j}}`,
    note: `Softmax: ${fixed(exampleDefault.piles[0])}/${fixed(exampleDefault.total)} = ${percent(exampleDefault.chances[0])}, ${fixed(exampleDefault.piles[1])}/${fixed(exampleDefault.total)} = ${percent(exampleDefault.chances[1])}`,
    aria: 'Probability P sub i equals e to the s sub i divided by the sum over j of e to the s sub j',
  },
}

function fitMono(d, text, x, y, maxW, size = 30, color = ink.light, align = 'center', weight = 650) {
  const str = String(text)
  d.font = weight + ' ' + size + 'px "Inter Variable",sans-serif'
  const measured = d.measureText(str).width
  const finalSize = measured > maxW ? Math.max(19, Math.floor(size * (maxW / measured))) : size
  d.text(str, x, y, finalSize, color, align, weight)
}

function shortTray(d, contents, active = -1, y = 146, { margin = 40, h = 56, rowGap = 10, highlight = null } = {}) {
  const columns = contents.length <= 7 ? contents.length : 7
  const gap = 6
  const usable = 900 - margin * 2
  const w = Math.min(120, (usable - gap * (columns - 1)) / columns)
  const rowW = columns * w + (columns - 1) * gap
  const startX = (900 - rowW) / 2
  for (let i = 0; i < contents.length; i++) {
    const item = contents[i], index = slotByToken.get(item), color = colors[index]
    const col = i % columns, row = Math.floor(i / columns)
    const x = startX + col * (w + gap)
    const yy = y + row * (h + rowGap)
    const isAct = active === i
    const isHi = highlight?.includes(i)
    if (isAct) d.glow(x + w / 2, yy + h / 2, 58, color)
    d.box(x, yy, w, h, isAct ? color + '44' : isHi ? color + '22' : panel, isAct ? '#ffffff' : color, 9, isAct ? 3 : isHi ? 2.5 : 1.6)
    fitMono(d, choices[index], x + w / 2, yy + h / 2, w - 12, 28, isAct ? '#ffffff' : color, 'center', isAct ? 750 : 650)
  }
}

function readout(d, step, options = {}) {
  const { scores, chances } = step
  const {
    mode = 'scores',
    select: inspectSlot = -1,
    winnerSlot = step.winner ?? -1,
    y = 146,
    rise = 1,
    rowPitch = 50,
  } = options
  const padTop = 18, padBot = 16
  const totalH = padTop + padBot + 7 * rowPitch
  d.box(24, y, 852, totalH, recess, '#3f5674', 16, 2)
  d.line(450, y + 14, 450, y + totalH - 14, '#2a3d55', 1.5)

  const barH = rowPitch >= 48 ? 22 : 18
  const fontSize = rowPitch >= 48 ? 29 : 26
  const rowH = rowPitch - 6

  for (let i = 0; i < barSlots.length; i++) {
    const slot = barSlots[i]
    const colX = i < 7 ? 38 : 464
    const colW = 398
    const yy = y + padTop + (i % 7) * rowPitch + rowPitch / 2
    const value = mode === 'scores' ? scores[slot] : chances[slot]
    const multiple = mode === 'scores' ? value / 5 : value
    const color = colors[slot]
    const isWinner = slot === winnerSlot
    const isSelected = slot === inspectSlot

    if (isWinner) {
      d.glow(colX + colW / 2, yy, 78, color)
      d.box(colX, yy - rowH / 2, colW, rowH, color + '36', color, 9, 3)
    } else if (isSelected) {
      d.box(colX, yy - rowH / 2, colW, rowH, color + '22', color, 9, 2.2)
    } else if (i % 2 === 1) {
      d.box(colX, yy - rowH / 2, colW, rowH, '#122031', null, 7)
    }

    const namePrefix = isWinner ? '★ ' : ''
    fitMono(d, namePrefix + choices[slot], colX + 10, yy, 142, fontSize, isWinner ? '#ffffff' : isSelected ? color : '#d4e2f2', 'left', isWinner ? 780 : 620)

    const barX = colX + 156, barW = 136
    d.box(barX, yy - barH / 2, barW, barH, '#223348', '#3c5372', 6, 1.2)
    const width = rise * barW * Math.min(1, Math.abs(multiple))
    if (width > 1) {
      d.box(barX, yy - barH / 2, Math.max(4, width), barH, value < 0 ? ink.pink : color, null, 6)
    }

    const valStr = mode === 'scores' ? fixed(value) : percent(value)
    d.text(valStr, colX + colW - 10, yy, fontSize, isWinner ? '#ffffff' : isSelected ? color : '#dce7f5', 'right', isWinner ? 780 : 640)
  }
  return y + totalH
}

function layers(d, s, f) {
  d.text('A row travels upward through stacked layers', 450, 74, 32, ink.light, 'center', 650)
  for (let i = 0; i < 4; i++) {
    const y = 132 + i * 102 + (1 - phase(f, 0.03 + i * .05, .32 + i * .05)) * 44
    const chosen = s.floor === i, color = chosen ? gold : blue
    if (chosen) d.glow(450, y + 38, 120, gold)
    d.box(126, y, 648, 76, chosen ? '#4b3724' : panel, color, 14, chosen ? 3.5 : 2)
    d.text('Layer ' + (4 - i), 166, y + 38, 34, chosen ? '#fff3d6' : color, 'left', 700)
    if (chosen) {
      d.text('Mix clues  →  update row', 742, y + 38, 31, green, 'right', 700)
      flow(d, f, 450, y + 72, 450, y - 22, green)
    } else {
      for (let k = 0; k < 8; k++) d.dot(470 + k * 34, y + 38, 5, k === 4 ? green : '#4a6280')
    }
  }
  d.text('Transformer stack', 450, 594, 46, green, 'center', 750)
}

function fan(d, s, f) {
  d.text('14-piece toy vocabulary (13 tokens + Stop)', 450, 54, 29, ink.muted, 'center', 620)
  const w = 116, gap = 6, startX = (900 - (7 * w + 6 * gap)) / 2
  for (let i = 0; i < vocabulary.length; i++) {
    const x = startX + (i % 7) * (w + gap), color = colors[i], token = vocabulary[i]
    const y = 112 + Math.floor(i / 7) * 168 + (1 - phase(f, .02 + i * .018, .37 + i * .019)) * 42
    const active = i === s.choice
    if (active) d.glow(x + w / 2, y + 36, 80, color)
    d.box(x, y, w, 72, active ? '#2b3e56' : panel, active ? '#ffffff' : color, 11, active ? 4 : 1.8)
    fitMono(d, choices[i], x + w / 2, y + 36, w - 12, 30, active ? '#ffffff' : color, 'center', active ? 750 : 650)
    d.text(token.stop ? 'Local' : String(token.id), x + w / 2, y + 106, 28, active ? gold : color, 'center', 650)
  }
  const chosen = vocabulary[s.choice]
  d.box(130, 514, 640, 88, recess, colors[s.choice], 16, 2.5)
  d.text(chosen.stop ? 'Stop · local end-of-reply symbol' : choices[s.choice] + '  →  token ID ' + chosen.id, 450, 558, 40, colors[s.choice], 'center', 750)
}

function output(d, s, f) {
  shortTray(d, replays[names[s.country]].question, 6, 42, { margin: 36, h: 58 })
  d.text('Possible next pieces · raw scores (logits)', 450, 134, 30, gold, 'center', 700)
  readout(d, base, { y: 160, select: s.bar, winnerSlot: base.winner, rise: phase(f, 0, .53), rowPitch: 50 })
  d.box(96, 566, 708, 68, panel, colors[s.bar], 12, 2)
  d.text(
    choices[s.bar] + ' score:  4 × ' + (s.bar === slots.The ? '1 = 4.00  (top logit)' : '0 = 0.00'),
    450, 600, 32, colors[s.bar], 'center', 700
  )
}

function drawPileDots(d, amount, x, y, w, h, color) {
  const full = Math.floor(amount)
  const cols = 16
  const maxDots = 32
  const shownFull = Math.min(full, maxDots)
  const r = 13, stepX = 44, stepY = 36
  const startX = x + 28
  const startY = y + h / 2 - (shownFull >= cols ? stepY / 2 : 0)

  for (let i = 0; i < shownFull; i++) {
    const cx = startX + (i % cols) * stepX
    const cy = startY + Math.floor(i / cols) * stepY
    d.dot(cx, cy, r, color)
  }
  const frac = amount - full
  if (frac > 0.01 && shownFull < maxDots) {
    const cx = startX + (shownFull % cols) * stepX
    const cy = startY + Math.floor(shownFull / cols) * stepY
    d.dot(cx, cy, r, recess, color, 2)
    d.beginPath()
    d.moveTo(cx, cy); d.arc(cx, cy, r, -Math.PI / 2, frac * 2 * Math.PI - Math.PI / 2)
    d.closePath(); d.fillStyle = color; d.fill()
  }
  if (full > maxDots) {
    d.text('+' + fixed(amount - maxDots, 1) + ' more', x + w - 20, y + h / 2, 26, color, 'right', 700)
  }
}

const supMap = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '.': '·' }
const toSup = value => String(value).split('').map(ch => supMap[ch] ?? ch).join('')

function piles(d, s, f) {
  const pair = softmax([s.exp, 1])
  const [pileA, pileB] = pair.piles
  const expTextA = 'e' + toSup(Number.isInteger(s.exp) ? s.exp : fixed(s.exp, 1))

  d.text('Two example scores  →  positive piles (illustrative)', 450, 38, 28, ink.muted, 'center', 650)

  // Choice A (adjustable via Score slider, default 2 → e² ≈ 7.39)
  d.box(28, 66, 844, 212, panel, gold, 16, 2.5)
  badge(d, 'Score A = ' + fixed(s.exp, 1), 52, 86, 276, 66, gold, recess)
  flow(d, f, 344, 119, 446, 119, gold)
  d.text(expTextA, 395, 95, 28, gold, 'center', 700)
  badge(d, 'Pile A ≈ ' + fixed(pileA), 462, 86, 384, 66, gold, '#332617')
  d.box(52, 168, 796, 92, recess, '#4a3d2b', 12, 1.5)
  drawPileDots(d, pileA, 52, 168, 796, 92, gold)

  // Choice B (reference score 1 → e¹ ≈ 2.72)
  d.box(28, 298, 844, 180, panel, blue, 16, 2.5)
  badge(d, 'Score B = 1', 52, 316, 276, 64, blue, recess)
  flow(d, f, 344, 348, 446, 348, blue)
  d.text('e¹', 395, 324, 28, blue, 'center', 700)
  badge(d, 'Pile B ≈ ' + fixed(pileB), 462, 316, 384, 64, blue, '#17283f')
  d.box(52, 396, 796, 66, recess, '#2d4666', 12, 1.5)
  drawPileDots(d, pileB, 52, 396, 796, 66, blue)

  // Combined Total carried directly into 16b.05
  d.box(88, 502, 724, 80, '#102230', green, 14, 2.5)
  d.text(`Combined total:  ${fixed(pileA)} + ${fixed(pileB)} = ${fixed(pair.total)}`, 450, 542, 35, green, 'center', 750)
  d.text('Pile = e raised to the score · every +1 multiplies the pile by e ≈ 2.72', 450, 622, 27, gold, 'center', 620)
}

function chanceStrip(d, chances, y, width = 852, height = 50) {
  let x = (900 - width) / 2
  d.box(x, y, width, height, recess, '#466080', 10, 2)
  d.save()
  d.beginPath(); d.roundRect(x, y, width, height, 10); d.clip()
  for (let i = 0; i < chances.length; i++) {
    const w = width * chances[i]
    d.fillStyle = colors[i]; d.fillRect(x, y, Math.max(0, w - 2), height)
    if (w >= 68) fitMono(d, percent(chances[i]), x + w / 2, y + height / 2, w - 10, 30, '#0f1824', 'center', 780)
    x += w
  }
  d.restore()
}

function chances(d, s, f) {
  // Carry the EXACT SAME two example scores from 16b.04 (default 2 and 1 → 7.39 and 2.72, total 10.11)
  const pair = softmax([s.exp, 1])
  const [pileA, pileB] = pair.piles
  const [chA, chB] = pair.chances

  // Top Bridge Panel: Same two piles divided by their total (y=[20..194])
  d.box(24, 20, 852, 174, panel, gold, 16, 2.5)
  d.text(`Same two piles ÷ total ${fixed(pair.total)}  →  chances (softmax)`, 450, 48, 27, gold, 'center', 700)

  d.box(42, 70, 396, 54, '#2b2216', gold, 10, 2)
  fitMono(d, `Score ${fixed(s.exp, 1)}:  ${fixed(pileA)} ÷ ${fixed(pair.total)} = ${percent(chA)}`, 240, 97, 376, 27, gold, 'center', 750)
  d.box(462, 70, 396, 54, '#142438', blue, 10, 2)
  fitMono(d, `Score 1:  ${fixed(pileB)} ÷ ${fixed(pair.total)} = ${percent(chB)}`, 660, 97, 376, 27, blue, 'center', 750)

  // Two-color 100% strip for the two example scores
  const sx = 42, sw = 816, sy = 138, sh = 42
  const wA = sw * chA
  d.box(sx, sy, sw, sh, recess, edge, 9)
  d.save()
  d.beginPath(); d.roundRect(sx, sy, sw, sh, 9); d.clip()
  d.fillStyle = gold; d.fillRect(sx, sy, Math.max(0, wA - 2), sh)
  d.fillStyle = blue; d.fillRect(sx + wA, sy, sw - wA, sh)
  if (wA >= 80) d.text(percent(chA), sx + wA / 2, sy + sh / 2, 27, '#121a26', 'center', 800)
  if (sw - wA >= 80) d.text(percent(chB), sx + wA + (sw - wA) / 2, sy + sh / 2, 27, '#121a26', 'center', 800)
  d.restore()

  // Bridge to the 14-token toy vocabulary
  const data = s.changed ?? base
  const winner = data.scores.indexOf(Math.max(...data.scores))
  d.text(`Same rule on all 14 toy choices (total pile = ${fixed(data.total)})`, 450, 222, 26, ink.light, 'center', 650)
  const bottomY = readout(d, data, { mode: 'chances', y: 244, select: slots.The, winnerSlot: winner, rise: phase(f, 0, .48), rowPitch: 43 })
  chanceStrip(d, data.chances, bottomY + 14, 852, 48)
}

function pick(d, s, f) {
  const sequence = replays[names[s.country]], index = f.i === 5 ? 0 : s.pickStep
  const step = sequence.steps[index], prefix = step.attention.prefix
  const bottomY = readout(d, step, { mode: 'chances', select: s.inspect ?? step.winner, winnerSlot: step.winner, y: 34, rowPitch: 49 })

  const p = phase(f, 0, .60)
  // Row 1: Original 7-token question cleanly inside margins
  const row1Y = bottomY + 24
  shortTray(d, sequence.question, prefix.length <= 7 ? prefix.length - 1 : -1, row1Y, { margin: 38, h: 52 })

  // Row 2: Reply picks so far + animated incoming pick gliding horizontally (never touches Row 1)
  const row2Y = row1Y + 72
  const replySoFar = prefix.slice(sequence.question.length)
  const slotW = 138, gap = 14
  const startX = 48
  d.text('Reply:', startX, row2Y + 30, 26, ink.muted, 'left', 650)
  let nextX = startX + 94
  for (let i = 0; i < replySoFar.length; i++) {
    const tok = replySoFar[i], slot = slotByToken.get(tok), color = colors[slot]
    d.box(nextX, row2Y, slotW, 58, color + '30', color, 10, 2.5)
    fitMono(d, choices[slot], nextX + slotW / 2, row2Y + 29, slotW - 14, 28, '#ffffff', 'center', 700)
    nextX += slotW + gap
  }
  // Dashed target seat for the newly picked token
  d.save()
  d.setLineDash([8, 8])
  d.box(nextX, row2Y, slotW + 20, 58, recess, colors[step.winner], 10, 2)
  d.restore()

  // Picked winner badge glides horizontally straight into the dashed target slot
  const pickX = nextX + (1 - p) * 180
  const pickY = row2Y
  if (p < 0.85) {
    d.arrow(pickX - 10, pickY + 29, nextX + slotW + 26, pickY + 29, colors[step.winner], 3.5)
  }
  d.glow(pickX + (slotW + 20) / 2, pickY + 29, 64, colors[step.winner])
  d.box(pickX, pickY, slotW + 20, 58, colors[step.winner] + '44', '#ffffff', 10, 3)
  fitMono(d, choices[step.winner], pickX + (slotW + 20) / 2, pickY + 29, slotW + 6, 30, '#ffffff', 'center', 780)

  d.text(
    `Top pick ${choices[step.winner]} (${percent(step.chances[step.winner])}) → joins seat ${prefix.length + 1}`,
    450, 626, 30, colors[step.winner], 'center', 700
  )
}

function arc(d, x, xx, y, height, color, width, blocked = false) {
  d.save()
  if (blocked) d.setLineDash([12, 10])
  d.beginPath(); d.moveTo(x, y)
  d.quadraticCurveTo((x + xx) / 2, y - height, xx, y)
  d.lineWidth = width; d.strokeStyle = color; d.stroke()
  d.restore()
}

function capital(d, s, f) {
  const seq = replays[names[s.country]], late = s.late ?? phase(f, 0.1, .52) > .7
  const active = late ? 8 : 3, countryIdx = 5
  const trayY = 232, pillH = 58, rowGap = 16
  shortTray(d, seq.steps[2].attention.prefix, active, trayY, { margin: 40, h: pillH, rowGap, highlight: [countryIdx] })

  // Compute exact column geometry matching shortTray(margin=40, 7 cols)
  const colW = (900 - 80 - 6 * 6) / 7
  const colCenter = c => 40 + c * (colW + 6) + colW / 2

  if (late) {
    // Route smoothly from the right edge of Seat 9 (␠capital, Row 2 col 1) through empty Row 2 space up into Seat 6 (country, Row 1 col 5)
    const xFrom = colCenter(1) + colW / 2 + 8
    const yFrom = trayY + pillH + rowGap + pillH / 2
    const xTo = colCenter(5)
    const yTo = trayY + pillH + 8
    d.save()
    d.beginPath()
    d.moveTo(xFrom, yFrom)
    d.quadraticCurveTo(xTo, yFrom + 28, xTo, yTo)
    d.lineWidth = 7; d.strokeStyle = blue; d.stroke()
    d.restore()
    d.arrow(xTo, yTo + 26, xTo, yTo, blue, 6)
    d.box(384, 386, 210, 60, '#102135', blue, 30, 2.5)
    d.text(percent(seq.steps[2].attention.weights[countryIdx]), 489, 417, 36, blue, 'center', 780)
  } else {
    const xFrom = colCenter(3), xTo = colCenter(5)
    arc(d, xFrom, xTo, trayY - 8, 150, ink.pink, 4, true)
    d.box(384, 96, 300, 50, '#2a1522', ink.pink, 25, 2)
    d.text('Blocked forward link', 534, 122, 27, ink.pink, 'center', 700)
  }
  d.text('Seat ' + (active + 1) + ' · ␠capital', 450, 496, 46, late ? blue : gold, 'center', 750)
  d.text(
    late ? `Now ${seq.country} is behind it in the prefix, so attention can read it.` : `${seq.country} sits at a later seat, so seat 4 cannot see it.`,
    450, 560, 29, ink.light, 'center', 620
  )
}

function country(d, s, f) {
  const seq = replays[names[s.country]], p = phase(f, .17, .63), step = seq.steps[3]
  const att = step.attention
  const countryNum = Math.round(att.piles[5])
  const den = Math.round(att.total)
  const val = att.values[5][s.country ? 2 : 1]

  shortTray(d, att.prefix, 9, 54, { margin: 40, h: 56, rowGap: 12, highlight: [5] })

  d.box(104, 224, 692, 152, recess, gold, 16, 2.5)
  d.text(`Country clue at seat 10 (␠of) from ${seq.country}`, 450, 264, 29, ink.muted, 'center', 650)
  d.text(`${countryNum}/${den} × ${val} = ${countryNum * val}/${den} ≈ ${fixed(att.mix[s.country ? 2 : 1])}`, 450, 326, 46, gold, 'center', 780)

  flow(d, f, 450, 384, 450, 448, gold)
  badge(d, '␠of', 88, 462, 212, 82, blue)
  badge(d, '␠' + seq.country, 336, 462, 228, 82, gold)
  badge(d, p > .6 ? '␠is' : '…', 600, 462, 212, 82, green)
  d.text('The country clue is carried into the reply', 450, 598, 29, ink.light, 'center', 620)
}

const clueSeats = [3, 5, 8, 10]
function count(d, s, f) {
  const seq = replays[names[s.country]], att = seq.steps[5].attention
  const den = Math.round(att.total)

  // Generous 42px horizontal margins so both token rows sit comfortably inside 390px mobile bounds
  shortTray(d, att.prefix, 11, 44, { margin: 42, h: 56, rowGap: 12, highlight: clueSeats })
  d.text(`8 ordinary + 2 × 2 capital + 2 × 4 country = ${den} counters`, 450, 206, 27, ink.light, 'center', 650)

  const cardW = 198, gap = 14
  const startX = (900 - (4 * cardW + 3 * gap)) / 2
  for (let i = 0; i < 4; i++) {
    const seat = clueSeats[i], x = startX + i * (cardW + gap)
    const token = att.prefix[seat], slot = slotByToken.get(token), color = colors[slot]
    const muted = i === s.mute
    const pileNum = Math.round(att.piles[seat])
    const contrib = att.terms[seat].reduce((sum, v) => sum + v, 0)
    d.box(x, 240, cardW, 174, muted ? recess : panel, muted ? '#465a73' : color, 14, muted ? 1.5 : 2.5)
    d.text('Seat ' + (seat + 1), x + cardW / 2, 272, 25, muted ? '#708299' : ink.muted, 'center', 650)
    fitMono(d, choices[slot], x + cardW / 2, 314, cardW - 18, 30, muted ? '#708299' : color, 'center', 750)
    d.text(`${pileNum}/${den} × 5`, x + cardW / 2, 358, 28, muted ? '#708299' : ink.light, 'center', 650)
    d.text(muted ? 'muted' : '= ' + fixed(contrib, 1), x + cardW / 2, 394, 27, muted ? '#708299' : color, 'center', 750)
  }

  const hidden = s.mute >= 0 ? clueSeats[s.mute] : -1
  const term = att.terms[hidden]
  const mix = att.mix
  d.box(122, 448, 656, 126, '#102230', green, 16, 2.5)
  d.text(
    '[ ' + fixed(mix[0] - (term?.[0] ?? 0)) + ',  ' + fixed(mix[1] - (term?.[1] ?? 0)) + ',  ' + fixed(mix[2] - (term?.[2] ?? 0)) + ' ]',
    450, 496, 52, green, 'center', 780
  )
  d.text('[ capital,  France,  Germany ]', 450, 548, 28, ink.light, 'center', 620)
  d.text('Toy head sums clues across seats (illustrative)', 450, 616, 25, ink.muted, 'center', 600)
}

function rank(d, s, f) {
  const sequence = replays[names[s.country]], decision = sequence.steps[5]
  const showScores = s.logits ?? phase(f, .13, .5) < .72
  const distribution = showScores ? 'scores' : 'chances'

  // Top city score summary chips highlighting the winning city
  const cities = [slots.paris, slots.berlin, slots.rome]
  const chipW = 256, chipGap = 20
  const chipStart = (900 - (3 * chipW + 2 * chipGap)) / 2
  for (let i = 0; i < cities.length; i++) {
    const slot = cities[i], isWin = slot === decision.winner, color = colors[slot]
    const cx = chipStart + i * (chipW + chipGap)
    if (isWin) d.glow(cx + chipW / 2, 56, 62, color)
    d.box(cx, 28, chipW, 56, isWin ? color + '36' : panel, isWin ? color : '#3f5570', 12, isWin ? 3 : 1.5)
    d.text(
      (isWin ? '★ ' : '') + choices[slot] + '  ' + fixed(decision.scores[slot]),
      cx + chipW / 2, 56, 30, isWin ? '#ffffff' : color, 'center', isWin ? 780 : 650
    )
  }

  const bottomY = readout(d, decision, { mode: distribution, select: decision.winner, winnerSlot: decision.winner, y: 102, rowPitch: 49 })
  chanceStrip(d, decision.chances, bottomY + 14, 852, 50)

  // Prominent Winner Banner
  const winColor = colors[decision.winner]
  d.glow(450, 602, 92, winColor)
  d.box(164, 564, 572, 76, winColor + '30', winColor, 16, 3)
  d.text(
    `★  ${choices[decision.winner]} wins  ·  ${percent(decision.chances[decision.winner])}`,
    450, 602, 42, '#ffffff', 'center', 800
  )
}

const decoded = Object.fromEntries(names.map(country => {
  const steps = replays[country].steps
  return [country, steps.map((_, i) => steps.slice(0, i + 1).map(step => step.pick.text).join(''))]
}))

function finish(d, s, f) {
  const seq = replays[names[s.country]], index = s.finish ?? (phase(f, .16, .72) >= .9 ? 7 : 6)
  const step = seq.steps[index]
  d.box(38, 108, 824, 256, recess, '#466080', 22, 2.5)
  d.text('Decoded reply', 450, 158, 30, blue, 'center', 700)
  fitMono(d, decoded[seq.country][index], 450, 248, 770, 48, ink.light, 'center', 700)
  const stop = step.pick.stop
  if (!stop) {
    for (let i = 0; i < 3; i++) d.dot(426 + i * 24, 320 + (f.reduced ? 0 : 4 * Math.sin(8 * f.clock + i)), 5, blue)
  }
  const badgeColor = stop ? gold : green
  d.glow(450, 468, 74, badgeColor)
  badge(d, stop ? 'Stop' : showPiece(step.pick), 266, 422, 368, 92, badgeColor)
  d.text(stop ? 'Stop signal ends generation cleanly' : 'Generated piece ' + (index + 1) + ' of 7', 450, 566, 32, ink.light, 'center', 650)
}

const views = [layers, fan, output, piles, chances, pick, pick, capital, country, count, rank, finish]

export function create(ctx) {
  return diagram(ctx, {
    html: group('0', select('floor', 'Unfold layer', ['4', '3', '2', '1'])) +
      group('1', select('choice', 'Inspect piece', choices)) + group('2', select('bar', 'Inspect score', choices)) +
      group('3', range('exp', 'Score', -2, 4, 2, .1)) + group('4', range('boost', 'The score', 0, 5, 4, .1)) +
      group('5', select('inspect', 'Compare chance', choices)) + group('6', button('pickStep', 'Previous / next pick')) +
      group('7', button('late', 'Switch capital seat')) + group('8 9 10 11', select('country', 'Question country', names)) +
      group('9', select('mute', 'Mute clue', ['None', 'Seat 4', 'Seat 6', 'Seat 9', 'Seat 11'])) +
      group('10', button('logits', 'Scores / chances')) + group('11', range('finish', 'Pick or stop', 1, 8, 8)),
    setup(root, s, redraw) {
      bind(root, s, redraw, (state, key, value, el) => {
        switch (key) {
          case 'boost': {
            const scores = Array.from(nl)
            scores[slots.The] = Number(value)
            s.changed = { scores, ...softmax(scores) }
            break
          }
          case 'country':
            s.country = Number(value)
            s.mute = -1
            s.finish = null
            root.querySelector('[data-action="mute"]').selectedIndex = 0
            root.querySelector('[data-action="finish"]').value = 8
            break
          case 'pickStep': s.pickStep = 1 - s.pickStep; break
          case 'finish': case 'mute': s[key] = Number(value) - 1; break
          default:
            if (el.tagName === 'BUTTON') {
              s[key] = !(s[key] ?? s.defaults[key])
              el.setAttribute('aria-pressed', s[key])
            } else s[key] = Number(value)
        }
      })
      s.scores = root.querySelector('[data-action="bar"]')
      s.compare = root.querySelector('[data-action="inspect"]')
    },
    reset(s) {
      Object.assign(s, { floor: 0, choice: 0, bar: slots.The, exp: 2, changed: null,
        country: 0, inspect: null, pickStep: 1, late: null, mute: -1, logits: null,
        finish: null, defaults: {} })
      s.resetInputs?.()
      s.scores.selectedIndex = slots.The
      s.compare.selectedIndex = slots.The
    },
    draw(d, s, f) {
      beatControls(f)
      f.unit('Model replay')
      s.defaults.late = phase(f, .1, .52) > .7
      s.defaults.logits = phase(f, .13, .5) < .72
      const caption = document.querySelector('#caption')
      const baseCaption = captions[f.beat.id] ?? f.beat.caption
      const line = s.country ? baseCaption.replaceAll('France', 'Germany').replaceAll('Paris', 'Berlin') : baseCaption
      if (caption.textContent !== line) caption.textContent = line
      views[f.i](d, s, f)
    },
  })
}
