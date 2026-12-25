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
const rail = 770
const nl = new Float64Array(14)
for (let i = 0; i < 14; i++) nl[i] = base.scores[i]

function shortTray(d, contents, active = -1, y = 146) {
  const columns = contents.length <= 7 ? contents.length : 7
  for (let i = 0; i < contents.length; i++) {
    const item = contents[i], index = slotByToken.get(item), color = colors[index]
    const w = Math.min(126, rail / columns)
    const x = (900 - columns * w) / 2 + i % columns * w
    const yy = y + Math.floor(i / columns) * 60
    d.box(x + 1, yy, w - 4, 51, active === i ? color + '38' : panel, color, 8, active === i ? 3 : 1.5)
    mono(d, choices[index], x + (w - 2) / 2, yy + 25, 26, color)
  }
}
function readout(d, step, options = {}) {
  const { scores, chances } = step
  const { mode = 'scores', select = -1, y = 160, rise = 1 } = options
  d.box(54, y, 792, 332, recess, edge, 16)
  for (let i = 0; i < barSlots.length; i++) {
    const slot = barSlots[i], x = i < 7 ? 72 : 464
    const yy = y + 34 + (i % 7) * 44
    const value = mode === 'scores' ? scores[slot] : chances[slot]
    const multiple = mode === 'scores' ? value / 5 : value
    const color = colors[slot], selected = slot === select
    if (selected) d.box(x - 5, yy - 19, 371, 39, color + '20', color, 6)
    label(d, choices[slot], x + 4, yy, color, 'left')
    d.box(x + 142, yy - 8, 128, 16, '#233247', null, 4)
    const width = rise * 128 * Math.min(1, Math.abs(multiple))
    if (width > 0.5) d.box(x + 142, yy - 8, width, 16, value < 0 ? ink.pink : color, null, 4)
    mono(d, mode === 'scores' ? fixed(value) : percent(value), x + 354, yy, 27, selected ? color : ink.light, 'right')
  }
}
function layers(d, s, f) {
  label(d, 'A row travels through stacked layers', 450, 141)
  for (let i = 0; i < 4; i++) {
    const y = 221 + i * 86 + (1 - phase(f, 0.03 + i * .05, .32 + i * .05)) * 48
    const chosen = s.floor === i, color = chosen ? gold : blue
    d.box(192, y, 516, 64, chosen ? '#4e3a2a' : panel, color, 13, chosen ? 3 : 1.5)
    label(d, 'Layer ' + (4 - i), 229, y + 32, color, 'left')
    if (chosen) {
      label(d, 'Mix → update row', 669, y + 32, green, 'right')
      flow(d, f, 450, y + 58, 450, y - 19, green)
    } else for (let k = 0; k < 8; k++) d.dot(469 + k * 27, y + 33, 4, k === 4 ? green : edge)
  }
  mono(d, 'Transformer', 450, 595, 43, green)
}
function fan(d, s, f) {
  for (let i = 0; i < vocabulary.length; i++) {
    const x = 70 + i % 7 * 110, color = colors[i], token = vocabulary[i]
    const y = 197 + Math.floor(i / 7) * 133 + (1 - phase(f, .02 + i * .018, .37 + i * .019)) * 46
    if (i === s.choice) d.glow(x + 53, y + 32, 75, color)
    d.box(x, y, 106, 65, i === s.choice ? '#2c3c50' : panel, color, 10, i === s.choice ? 4 : 1.5)
    mono(d, choices[i], x + 53, y + 32, 27, color)
    mono(d, token.stop ? 'Local' : token.id, x + 53, y + 99, 26, color)
  }
  const chosen = vocabulary[s.choice]
  mono(d, chosen.stop ? 'Stop · local symbol' : choices[s.choice] + ' → ID ' + chosen.id, 450, 547, 48, colors[s.choice])
}
function output(d, s, f) {
  shortTray(d, replays[names[s.country]].question, 6, 107)
  label(d, 'Possible next pieces · logits', 450, 191, gold)
  readout(d, base, { y: 223, select: s.bar, rise: phase(f, 0, .53) })
  mono(d, choices[s.bar] + ' score: 4 × ' + (s.bar === slots.The ? '1 = 4' : '0 = 0'), 450, 595, 33, colors[s.bar])
}
function piles(d, s, f) {
  const amount = Math.exp(s.exp)
  const full = Math.floor(amount)
  const max = Math.min(full, 64)
  badge(d, 'Score ' + fixed(s.exp), 110, 164, 289, 76, blue)
  flow(d, f, 414, 202, 506, 202, gold)
  badge(d, 'Pile ' + fixed(amount), 519, 164, 270, 76, gold)
  d.box(110, 277, 679, 226, panel, edge, 14)
  for (let i = 0; i < max; i++) d.dot(145 + i % 16 * 39, 463 - Math.floor(i / 16) * 47, 12, gold)
  const frac = amount - full
  if (frac > .01 && max < 64) {
    const x = 145 + max % 16 * 39, y = 463 - Math.floor(max / 16) * 47
    d.dot(x, y, 12, recess, gold)
    d.beginPath()
    d.moveTo(x, y); d.arc(x, y, 12, -Math.PI / 2, frac * 2 * Math.PI - Math.PI / 2)
    d.closePath(); d.fillStyle = gold; d.fill()
  }
  label(d, 'Pile size = e raised to the score', 450, 559, gold)
}
function chanceStrip(d, chances, y, width = 792) {
  let x = (900 - width) / 2
  d.box(x, y, width, 45, recess, edge, 8)
  d.save()
  d.beginPath(); d.roundRect(x, y, width, 45, 8); d.clip()
  for (let i = 0; i < chances.length; i++) {
    const w = width * chances[i]
    d.fillStyle = colors[i]; d.fillRect(x, y, Math.max(0, w - 2), 45)
    if (w >= 71) mono(d, percent(chances[i]), x + w / 2, y + 22, 29, '#131c2a')
    x += w
  }
  d.restore()
}
function chances(d, s, f) {
  const data = s.changed ?? base
  label(d, 'Pile ÷ ' + fixed(data.total) + ' total', 450, 122, gold)
  readout(d, data, { mode: 'chances', y: 160, select: slots.The, rise: phase(f, 0, .48) })
  chanceStrip(d, data.chances, 523)
  label(d, 'All 14 choices · 100%', 450, 604)
}
function pick(d, s, f) {
  const sequence = replays[names[s.country]], index = f.i === 5 ? 0 : s.pickStep
  const step = sequence.steps[index], prefix = step.attention.prefix
  readout(d, step, { mode: 'chances', select: s.inspect ?? step.winner, y: 108 })
  const p = phase(f, 0, .60)
  if (prefix.length <= 7) shortTray(d, prefix, prefix.length - 1, 540)
  else badge(d, 'Seat ' + prefix.length + ' · ' + showPiece(prefix.at(-1)), 66, 527, 295, 67, blue)
  badge(d, choices[step.winner], 433 + p * 215, 458 + p * 67, 178, 68, colors[step.winner])
  label(d, 'Pick for seat ' + (prefix.length + 1), 737, 617)
}
function arc(d, x, xx, y, height, color, width, blocked = false) {
  d.save()
  if (blocked) d.setLineDash([11, 10])
  d.beginPath(); d.moveTo(x, y)
  d.quadraticCurveTo((x + xx) / 2, y - height, xx, y)
  d.lineWidth = width; d.strokeStyle = color; d.stroke()
  d.restore()
}
function capital(d, s, f) {
  const seq = replays[names[s.country]], late = s.late ?? phase(f, 0.1, .52) > .7
  const active = late ? 8 : 3, country = 5
  shortTray(d, seq.steps[2].attention.prefix, active, 277)
  if (late) {
    arc(d, 235, 674, 267, 220, blue, 7)
    d.arrow(664, 243, 674, 265, blue, 5)
    mono(d, percent(seq.steps[2].attention.weights[country]), 450, 141, 43, blue)
  } else {
    arc(d, 396, 624, 265, 150, ink.pink, 3, true)
    label(d, 'Blocked forward link', 501, 153, ink.pink)
  }
  mono(d, 'Seat ' + (active + 1) + ' · capital', 450, 464, 46, late ? blue : gold)
  label(d, late ? 'The country is already in the prefix.' : 'The country sits at a later seat.', 450, 527)
}
function country(d, s, f) {
  const seq = replays[names[s.country]], p = phase(f, .17, .63), step = seq.steps[3]
  shortTray(d, step.attention.prefix, 9, 129)
  label(d, 'Country contribution at seat ten', 450, 302)
  mono(d, '4/15 × 5 = 20/15', 450, 364, 51, gold)
  flow(d, f, 450, 404, 450, 458, gold)
  badge(d, 'of', 133, 474, 187, 76, blue)
  badge(d, seq.country, 355, 474, 190, 76, gold)
  badge(d, p > .6 ? 'is' : '…', 580, 474, 187, 76, green)
}
const clueSeats = [3, 5, 8, 10]
function count(d, s, f) {
  const seq = replays[names[s.country]], att = seq.steps[5].attention
  shortTray(d, att.prefix, 11, 112)
  label(d, '8 ordinary + 2 × 2 capital + 2 × 4 country = 20 counters', 450, 263)
  for (let i = 0; i < 4; i++) {
    const seat = clueSeats[i], x = 65 + 193 * i, token = att.prefix[seat], color = colors[slotByToken.get(token)]
    const muted = i === s.mute
    d.box(x, 312, 178, 132, muted ? recess : panel, muted ? edge : color, 12)
    label(d, 'Seat ' + (seat + 1), x + 89, 338, muted ? ink.muted : color)
    mono(d, (i % 2 ? 4 : 2) + '/20 × 5', x + 89, 390, 36, muted ? ink.muted : color)
  }
  const hidden = s.mute >= 0 ? clueSeats[s.mute] : -1
  const term = att.terms[hidden]
  const mix = att.mix
  mono(d, '[ ' + fixed(mix[0] - (term?.[0] ?? 0)) + ', ' + fixed(mix[1] - (term?.[1] ?? 0)) + ', ' +
    fixed(mix[2] - (term?.[2] ?? 0)) + ' ]', 450, 520, 54, green)
  label(d, '[ capital, France, Germany ]', 450, 578)
}
function rank(d, s, f) {
  const sequence = replays[names[s.country]], decision = sequence.steps[5]
  const showScores = s.logits ?? phase(f, .13, .5) < .72
  const distribution = showScores ? 'scores' : 'chances'
  const [c, france, germany] = decision.attention.mix
  label(d, 'Paris ' + fixed(c + france) + '  ·  Berlin ' + fixed(c + germany) + '  ·  Rome ' + fixed(c), 450, 124)
  readout(d, decision, { mode: distribution, select: decision.winner, y: 162 })
  chanceStrip(d, decision.chances, 515)
  const winner = choices[decision.winner].replace('␠', '')
  mono(d, winner + '  ' + percent(decision.chances[decision.winner]), 450, 598, 44, colors[decision.winner])
}
const decoded = Object.fromEntries(names.map(country => {
  const steps = replays[country].steps
  return [country, steps.map((_, i) => steps.slice(0, i + 1).map(step => step.pick.text).join(''))]
}))
function finish(d, s, f) {
  const seq = replays[names[s.country]], index = s.finish ?? (phase(f, .16, .72) >= .9 ? 7 : 6)
  const step = seq.steps[index]
  d.box(67, 174, 765, 227, recess, edge, 24)
  label(d, 'Decoded reply', 450, 221, blue)
  mono(d, decoded[seq.country][index], 450, 309, 43)
  const stop = step.pick.stop
  if (!stop) {
    for (let i = 0; i < 3; i++) d.dot(429 + i * 22, 366 + (f.reduced ? 0 : 4 * Math.sin(8 * f.clock + i)), 4, blue)
  }
  badge(d, stop ? 'Stop' : showPiece(step.pick), 286, 457, 328, 84, stop ? gold : green)
  label(d, stop ? 'Generation complete' : 'Piece ' + (index + 1) + ' of 7', 450, 578)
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
      const caption=document.querySelector('#caption')
      const line=s.country ? f.beat.caption.replaceAll('France','Germany').replaceAll('Paris','Berlin') : f.beat.caption
      if(caption.textContent!==line)caption.textContent=line
      views[f.i](d, s, f)
    },
  })
}
