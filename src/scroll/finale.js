import { diagram, ink } from './diagram.js'
import { route } from './route.js'
import { ramp, mix } from '../stage.js'
import { replays, slots, rows, showPiece, vocabulary } from './parisMath.js'
import { bit, add } from './circuit-study.js'
import { createHeroScrub } from './hero-scrub.js'

const names = ['France', 'Germany']
const levels = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 7.7, 6.5, 5.3, 4, 2, 0, 0]
const places = [
  'The question',
  'Radio → glass fiber',
  'Data center',
  'Server rack',
  'Eight-GPU server',
  'GPU HBM memory',
  'Silicon die',
  'Tensor core · 4×4 tile',
  'Carry adder · teaching callback',
  'Logic gate · NAND + NOT',
  'FinFET transistor switch',
  '8-bit register · saved result',
  'Token IDs → embedding rows',
  'Causal attention · mixing clues',
  'Autoregressive loop · one piece at a time',
  'Logits → softmax chances',
  'Your screen',
  'Quartz sand',
]
const recalls = [
  '01   The frozen chat',
  '03   One byte · example route',
  '17   Cold & warm aisles',
  '17   Removable server trays',
  '13   Seven tokens (o200k_base)',
  '15   Trained weights stay loaded',
  '11   From wafer to silicon die',
  '14   Multiply-and-add tile (illustrative)',
  '08   Teaching callback: 5 + 3 carry adder',
  '07   Teaching callback: NAND then NOT',
  '06   n-channel FinFET · gate above source',
  '09   Teaching callback: 8-bit register',
  '13   Tokens  /  16a   Embeddings',
  '16a  One causal attention layer',
  '16b  Toy replay · each pick feeds back',
  '16b  Illustrative logits → softmax',
  '17   Reply streams home',
  '01   Back to the same grain of sand',
]

export const captions = {
  '18.02': 'On one typical route, radio carries your question from your phone to Wi-Fi, then light carries it over glass fiber.',
  '18.05': 'Using our o200k_base splitter, the server breaks the question into seven token IDs.',
  '18.08': 'Tensor cores multiply and add whole blocks of numbers at once. Here we trace one product from our toy attention layer.',
  '18.09': 'Zooming to a teaching callback from Section 08: our four-bit ripple adder passes carries from ones to eights (real GPUs use specialized MAC units).',
  '18.10': 'Zooming to a teaching callback from Section 07: gates combine high and low voltages—here 1 and 1 pass through NAND then NOT.',
  '18.11': 'Inside an n-channel FinFET, raising the gate voltage above the source attracts electrons into the silicon fin channel.',
  '18.12': 'Pulling back to a teaching callback from Section 09: on the rising clock edge, an eight-bit register latches 00001000 (8).',
  '18.15': 'The model predicts one token at a time, feeding each choice back in. In our toy example, high attention on the country raises its score next.',
}

export const formulas = {
  '18.14': {
    tex: String.raw`\text{mix} = \tfrac{2}{11}[5,0,0] + \tfrac{4}{11}[0,5,0] = \left[\tfrac{10}{11},\,\tfrac{20}{11},\,0\right]`,
    note: 'Toy example · attention-weighted value sum at seat 7',
    aria: 'Mix equals two elevenths times 5,0,0 plus four elevenths times 0,5,0',
  },
  '18.16': {
    tex: String.raw`P(\text{Paris}) = \frac{e^{3}}{e^{3} + 2e^{1} + 11} \approx 55.0\%`,
    note: 'Toy example · computed live in parisMath.js',
    aria: 'Probability of Paris equals e cubed over e cubed plus 2 e plus 11, about 55.0 percent',
  },
}

const lampBits = [0, 1, 0, 1, 0, 1, 1, 1]
const math = add(5, 3)
const cities = [slots.paris, slots.berlin, slots.rome]
const ordered = [...cities, ...vocabulary.map((_, i) => i).filter(i => !cities.includes(i))]
const examples = names.map(country => {
  const r = replays[country], pieces = r.question.map(showPiece), city = r.steps[5]
  const phrases = ['']
  for (const step of r.steps) phrases.push(phrases.at(-1) + step.pick.text)
  let subtotal = 0
  const edges = city.chances.map(v => subtotal += v)
  return {
    r, pieces, phrases, city, edges,
    question: r.question.map(t => t.text).join(''),
    share: city.chances.map(v => (100 * v).toFixed(1) + '%'),
    labels: vocabulary.map(showPiece),
  }
})

function strip(d, ex, y, ids, active) {
  for (let j = 0; j < 7; j++) {
    const x = 39 + j * 118
    const hot = active === j || (active === -2 && (j === 3 || j === 5))
    const c = hot ? ink.accent : ink.light
    d.box(x, y, 113, ids ? 96 : 54, hot ? '#3d2a19' : '#142638', hot ? c : '#456484', 11, hot ? 2.5 : 2)
    d.text(ex.pieces[j], x + 56, y + 27, 25, c)
    if (ids) d.text(ex.r.question[j].id, x + 56, y + 69, 26, ink.electron)
  }
}

function headerPill(d, text, tag = '') {
  d.box(74, 14, 752, 52, '#07131fe8', '#3c5976', 14)
  d.text(text, 450, 40, 29, ink.light)
  if (tag) {
    d.box(616, 72, 210, 28, '#162434e8', '#415e7c', 8)
    d.text(tag, 721, 86, 15, '#b8cfe6')
  }
}

function bottomRibbon(d, text, color = ink.light, sub = '') {
  const h = sub ? 86 : 68
  const y = 652 - h
  d.box(46, y, 808, h, '#07121cf2', '#3c5875', 16)
  d.text(text, 450, sub ? y + 30 : y + 34, sub ? 28 : 30, color)
  if (sub) d.text(sub, 450, y + 63, 21, '#b6cade')
}

function hardware(d, i, q, ex) {
  if (i === 1) {
    d.box(168, 534, 564, 116, '#07121cf2', '#3c5875', 16)
    for (let j = 0; j < 8; j++) bit(d, 226 + j * 64, 574, lampBits[j], 46)
    d.text('“W” (01010111) before encryption · example route', 450, 625, 23, '#c4d6e8')
  } else if (i === 2) {
    bottomRibbon(d, 'Cold aisle (blue) brings cool air across rows of racks', ink.blue)
  } else if (i === 3) {
    bottomRibbon(d, 'One removable GPU server tray slides forward', ink.light)
  } else if (i === 4) {
    d.box(26, 540, 848, 112, '#07121cf2', '#3c5875', 16)
    strip(d, ex, 552, false, Math.floor(7 * q))
    d.text('Seven tokens (o200k_base) handed to the eight-GPU tray', 450, 630, 22, '#bfd2e5')
  } else if (i === 5) {
    bottomRibbon(d, 'Trained weights stay in GPU HBM memory', ink.electron, 'Weights can span multiple GPUs in large deployments')
  } else if (i === 6) {
    bottomRibbon(d, 'Dozens of compute clusters run in parallel on the silicon die', ink.light)
  } else if (i === 7) {
    const a = ex.r.steps[0].attention
    bottomRibbon(
      d,
      `${ex.r.country}   ${a.piles[5]}/${a.total} × ${a.values[5][1]} = ${a.piles[5] * a.values[5][1]}/${a.total}`,
      ink.accent,
      'Cyan = inputs A · Gold = weights B · active MAC tile highlighted'
    )
  } else if (i === 8) {
    // Compact bottom readout below the 3D 4-bit adder so the 3D geometry stays unobstructed!
    const count = Math.floor(q * 4.99)
    d.box(64, 520, 772, 134, '#07121cf2', '#3f5d7c', 16)
    for (let j = 0; j < 4; j++) {
      const x = 678 - j * 152
      d.text((5 >> j & 1) + ' + ' + (3 >> j & 1), x, 547, 24, '#c7d8e8')
      bit(d, x, 591, j < count ? math.sum[j] : null, 44)
      if (j < 3 && count > j) {
        d.arrow(x - 32, 591, x - 114, 591, ink.one, 4)
        d.text('C' + (j + 1), x - 73, 569, 21, ink.one)
      }
    }
    d.text(count === 4 ? 'Teaching callback: 5 + 3 = 8 (1000₂) · carry ripples left' : 'Carry ripples right-to-left along the golden bridge', 450, 633, 22, ink.accent)
  } else if (i === 9) {
    bottomRibbon(d, '1 & 1  →  NAND gives 0  →  NOT gives 1', ink.one, 'Teaching callback · copper inputs on left, glowing 1 output on right')
  } else if (i === 10) {
    bottomRibbon(d, 'Gate voltage > source · electrons drift through the silicon fin', ink.electron, 'n-channel FinFET · orange gate wraps sage silicon fin on 3 sides')
  } else if (i === 11) {
    d.box(106, 534, 688, 118, '#07121cf2', '#3f5d7c', 16)
    for (let j = 0; j < 8; j++) bit(d, 206 + j * 69, 576, (5 + 3) >> (7 - j) & 1, 46)
    d.text('Clock rises (yellow bar) · 8-bit register latches 00001000 (8)', 450, 628, 24, ink.clock)
  }
}

function lookup(d, ex, q) {
  const j = Math.min(6, Math.floor(7 * q)), v = rows[vocabulary.indexOf(ex.r.question[j])]
  d.box(22, 108, 856, 468, '#07131ef5', '#3d5875', 20)
  d.text('Seven token IDs → seven learned rows', 450, 158, 36, ink.light)
  strip(d, ex, 214, true, j)
  d.arrow(94 + 118 * j, 326, 450, 408, ink.accent, 5)
  d.box(170, 418, 560, 74, '#112233', ink.accent, 14, 2.5)
  d.text(`${ex.pieces[j]}   →   [ ${v.value.join(' , ')} ]`, 450, 455, 38, ink.accent)
  d.text('Value coordinates from our toy model (illustrative)', 450, 534, 26, '#bfd2e5')
}

function attend(d, ex, q) {
  const a = ex.r.steps[0].attention
  d.box(20, 96, 860, 504, '#07131ef5', '#3d5875', 20)
  d.text('Which earlier clues reach the question mark?', 450, 140, 33, ink.light)
  for (let j = 0; j < 6; j++) {
    const x = 95 + j * 118
    d.beginPath(); d.moveTo(803, 304); d.quadraticCurveTo((803 + x) / 2, 134 + j * 22, x, 304)
    d.strokeStyle = j === 5 ? ink.electron : j === 3 ? ink.accent : '#627d9b'
    d.lineWidth = Math.max(2, a.weights[j] * 40); d.stroke()
  }
  strip(d, ex, 302, false, -2)
  for (let j = 0; j < 7; j++) {
    const color = j === 5 ? ink.electron : j === 3 ? ink.accent : '#b9cce0'
    d.text(`${a.piles[j]}/${a.total}`, 95 + j * 118, 386, 26, color)
  }
  d.box(74, 422, 752, 92, '#102030', '#405f7e', 14)
  d.text(
    `capital: 2/11 × [5,0,0]   +   ${ex.r.country}: 4/11 × [0,5,0]`,
    450, 451, 26, ink.light
  )
  d.text(
    `=  [ ${a.mix.map(n => n === 0 ? '0' : `${Math.round(n * a.total)}/${a.total}`).join(' , ')} ]`,
    450, 488, 30, ink.accent
  )
  d.text('Real transformers stack dozens of these layers.', 450, 558, 25, '#b8cbe0')
}

function choose(d, ex, q, draw) {
  const { city } = ex
  const choice = draw == null ? city.winner : ex.edges.findIndex(edge => draw < edge)
  d.box(24, 82, 852, 562, '#081422fa', '#44607e', 22)
  d.text(`Mixed clues  [ ${city.attention.mix.join(' , ')} ]`, 450, 126, 35, ink.light)
  d.text('Next piece', 82, 186, 25, '#b8cbe0', 'left')
  d.text('Logit score', 330, 186, 25, '#b8cbe0')
  d.text('Chance after softmax', 595, 186, 25, '#b8cbe0')
  for (let j = 0; j < 3; j++) {
    const index = ordered[j], y = 248 + j * 66
    const win = choice === index
    const c = win ? ink.one : ink.blue
    if (win) d.box(58, y - 27, 784, 54, '#132d3b', ink.one, 12, 2)
    d.text(vocabulary[index].text.trim(), 84, y, 33, c, 'left')
    d.text(city.scores[index], 330, y, 33, c)
    d.box(418, y - 15, 270, 30, '#20344b', null, 7)
    d.box(418, y - 15, 270 * city.chances[index] * ramp(0, .48, q), 30, c, null, 7)
    d.text(ex.share[index], 770, y, 31, c)
  }
  for (let j = 3; j < 14; j++) {
    const index = ordered[j], x = 112 + 67 * (j - 3)
    d.box(x, 444, 48, 52, '#20354a', null, 6)
    d.box(x, 496 - 520 * city.chances[index], 48, 520 * city.chances[index], index === choice ? ink.one : ink.blue, null, 4)
  }
  d.text(`11 other pieces · score 0 · ${ex.share[ordered[3]]} each`, 450, 526, 25, '#b8cbe0')
  d.text(`${draw == null ? 'Top pick' : 'Sampled'}   →   ${ex.labels[choice].replace('␠', '')}`, 450, 590, 38, ink.accent)
}

export function create(ctx) {
  const travel = route(ctx.scene, ctx.camera, true)
  const hero = createHeroScrub({ baseUrl: '/hero/18', count: 24, ext: 'webp', onReady: ctx.redraw })
  const caption = document.querySelector('#caption')
  let reveal, swap, trySample, sample, reply, output
  const api = diagram(ctx, {
    html: '<button data-reveal>Reveal</button><button data-country>Try Germany</button><button data-sample>Try sampling</button><label>Draw<input type="range" aria-label="Sample from chances" min="0" max="999" value="500"></label><output></output><span id="reply" class="spoken" aria-live="polite"></span>',
    setup(root, s, redraw) {
      reveal = root.querySelector('[data-reveal]')
      swap = root.querySelector('[data-country]')
      trySample = root.querySelector('[data-sample]')
      sample = root.querySelector('input')
      output = root.querySelector('output')
      reply = root.querySelector('#reply')
      reveal.onclick = () => { s.manual = !s.manual; redraw() }
      swap.onclick = () => { s.index = 1 - s.index; redraw() }
      trySample.onclick = () => { s.sample = s.sample == null ? .5 : null; sample.value = 500; redraw() }
      sample.oninput = () => { s.sample = +sample.value / 1000; redraw() }
    },
    reset(s) { s.i = -1; s.index = 0; s.sample = null; s.manual = false },
    draw(d, s, f) {
      const { i, p, beat, orbit, reduced } = f
      if (s.i !== i) { s.i = i; s.manual = false; s.sample = null }
      const ex = examples[s.index], pause = !!beat.predict && p < .26 && !s.manual
      const q = s.manual ? 1 : ramp(i ? .26 : .08, .90, p)
      const depth = i ? mix(levels[i - 1], levels[i], q) : 0
      const end = i === 17 ? q : 0
      const arrived = i === 17 ? 7 : i === 16 ? 5 + Math.min(2, Math.floor(q * 2.4)) : i === 15 ? 5 : i === 14 ? Math.min(5, Math.floor(q * 5.9)) : 0
      const words = ex.phrases[arrived]
      const info = travel(f, depth, ex.question, words, end, i === 0 ? ramp(.12, .36, p) : 1)
      f.unit(info.unit)
      if (f.snapshot) return
      if (reply.textContent !== words) reply.textContent = words
      const baseCaption = captions[beat.id] ?? beat.caption
      const shown = pause
        ? beat.predict
        : i === 16 && arrived === 7
          ? 'Your phone shows the reply, “' + ex.r.reply + '”'
          : i === 16
            ? 'Light carries bits back. The phone turns them into letters.'
            : s.index
              ? baseCaption.replaceAll('France', 'Germany').replaceAll('Paris', 'Berlin')
              : baseCaption
      if (caption.textContent !== shown) caption.textContent = shown
      reveal.hidden = !i || p >= .26
      reveal.textContent = s.manual ? 'Predict again' : 'Reveal'
      swap.hidden = i !== 15 || pause
      swap.textContent = s.index ? 'Try France' : 'Try Germany'
      trySample.hidden = i !== 15 || pause
      trySample.textContent = s.sample == null ? 'Try sampling' : 'Use top pick'
      sample.parentElement.hidden = s.sample == null
      const hint = pause
        ? 'Pause and predict · scroll or press Reveal'
        : s.sample != null
          ? 'Sampling draws by chance. Our default replay picks the top score.'
          : recalls[i]
      if (output.textContent !== hint) output.textContent = hint
      if (pause || i === 0 || i === 17) return

      // Blender Cycles hero descent sequence on beats 18.03–18.07 (i = 2..6) when user is not orbiting
      const orbiting = Math.abs(orbit.x) > 1.5 || Math.abs(orbit.y) > 1.5
      if (i >= 2 && i <= 6 && !orbiting) {
        const heroP = (i - 2 + q) / 5
        if (hero.draw(d, heroP, 52, 82, 796, 466, { radius: 18, reduced, border: '#466789' })) {
          d.box(70, 96, 224, 30, '#07121cd9', '#497399', 8)
          d.text('Cycles render · drag to orbit 3D', 182, 111, 16, '#b8d7f2')
        }
      }

      if (i < 12) {
        headerPill(d, places[i], i >= 7 ? 'Simulated hardware' : '')
        hardware(d, i, q, ex)
      } else if (i === 12) {
        lookup(d, ex, q)
      } else if (i === 13) {
        attend(d, ex, q)
      } else if (i === 14) {
        headerPill(d, places[i], 'Toy replay')
        d.box(46, 514, 808, 136, '#07121cf2', '#3c5875', 16)
        d.text(words || 'Choose the first token…', 450, 554, 34, ink.accent)
        d.text(
          arrived < 4
            ? 'Our toy model predicts one token at a time and appends it.'
            : `Attention on ${ex.r.country} raises its score in our toy replay.`,
          450, 610, 24, '#c4d6e8'
        )
      } else if (i === 15) {
        choose(d, ex, q, s.sample)
      }
    }
  })
  api.hybrid = true
  return api
}
