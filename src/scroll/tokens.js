import { diagram, ink } from './diagram.js'
import { questionTokens, showPiece, vocabulary } from './parisMath.js'
import { badge, beatControls, bind, button, edge, flow, group, label, mono, panel, phase, recess, select, tokenColors } from './mathArt.js'

const questions = [questionTokens('France'), questionTokens('Germany')]
const question = 'What is the capital of France?'
const encoder = new TextEncoder()
const decoder = new TextDecoder()
const inputKeys = ['W', ' ', '?']
const source = ['banana', 'band', 'banana']
const colors = [ink.blue, ink.pink, ink.green]
const pairNames = ['an', 'ba', 'na']
const spaceIDs = [10128, 56501]

function merge(word, pair) {
  const pieces = []
  for (let p = 0; p < word.length; p++) {
    const chunk = word.slice(p, p + 2)
    if (chunk === pair) {
      pieces.push(chunk)
      p++
    } else pieces.push(word[p])
  }
  return pieces
}

function drawBits(d, letter, y, reveal) {
  const bytes = encoder.encode(letter)
  const bits = bytes[0].toString(2).padStart(8, '0')
  for (let i = 0; i < 8; i++) {
    const x = 146 + i * 87
    const on = bits[i] === '1'
    if (on && reveal) d.glow(x, y, 48, ink.one)
    d.dot(x, y, 30, on && reveal ? '#6c4c19' : recess, on && reveal ? ink.one : edge, 3)
    mono(d, reveal ? bits[i] : '·', x, y + 1, 31, on && reveal ? ink.one : ink.muted)
    label(d, String(2 ** (7 - i)), x, y + 56)
  }
  mono(d, reveal ? 'Byte value ' + bytes[0] : 'Predict the lights', 450, y + 122, 42, ink.light)
}

function tokenStrip(d, s, f) {
  const tokens = questions[s.country]
  const sorted = f.i === 6 && s.sorted
  const strip = sorted ? [...tokens].sort((a, b) => a.id - b.id) : tokens
  const labelMode = f.i !== 3 || phase(f, 0.05, 0.27) > 0.9
  for (let i = 0; i < strip.length; i++) {
    const token = strip[i]
    const slot = vocabulary.indexOf(token)
    const color = tokenColors[slot]
    const selected = token === tokens[s.token]
    const x = 70 + i * 110
    const y = 242 - 55 * (1 - phase(f, 0.05 + i * 0.04, 0.29 + i * 0.04))
    if (selected) d.glow(x + 54, y + 34, 76, color)
    d.box(x, y, 106, 67, selected ? '#22334c' : panel, color, 10, selected ? 4 : 1.5)
    mono(d, labelMode ? showPiece(token) : token.text, x + 53, y + 34, token.text.length > 7 ? 24 : 27, color)
    if (f.i !== 3 || selected) {
      flow(d, f, x + 53, y + 75, x + 53, y + 133, color, i / 7)
      badge(d, token.id, x + 4, y + 145, 98, 53, color, recess)
    }
  }
  const token = tokens[s.token]
  if (f.i === 6) {
    label(d, sorted ? 'Numerical order' : 'Sentence order', 450, 187)
    mono(d, sorted ? 'Adjacent IDs can name unrelated pieces.' : 'Which keys belong together in meaning?', 450, 515, 33)
    return
  }
  const bytes = encoder.encode(token.text)
  mono(d, showPiece(token) + '    →    ' + token.id, 450, 504, 42, tokenColors[vocabulary.indexOf(token)])
  label(d, 'Exact UTF-8 bytes: ' + Array.from(bytes).join('  '), 450, 565)
}

export function create(ctx) {
  return diagram(ctx, {
    html: group(0, select('byte', 'Character', ['W', 'Space', '?']) + button('reveal', 'Predict / reveal')) +
      group(1, '<label>New spelling <input data-action="spelling" value="glimmerfox" maxlength="16" size="12"></label>') +
      group(2, select('pair', 'Merge pair', pairNames) + button('merge', 'Merge / undo')) +
      group(3, select('country', 'Country', ['France', 'Germany'])) +
      group(4, select('token', 'Inspect token', ['What', ' is', ' the', ' capital', ' of', ' country', '?'])) +
      group(5, button('space', 'Remove / add space')) +
      group(6, button('sort', 'Sort IDs / restore order')),
    setup(root, s, redraw) {
      s.tokenSelect = root.querySelector('[data-action="token"]')
      bind(root, s, redraw, (state, key, value) => {
        switch (key) {
          case 'byte': state.byte = Number(value); state.reveal = false; break
          case 'reveal': state.reveal = !(state.reveal ?? true); break
          case 'spelling': state.spelling = value; break
          case 'pair': state.pair = Number(value); state.merged = false; break
          case 'merge': state.merged = !(state.merged ?? true); break
          case 'country': state.country = Number(value); state.token = 5; break
          case 'token': state.token = Number(value); break
          case 'space': state.noSpace = !state.noSpace; break
          case 'sort': state.sorted = !state.sorted; break
        }
      })
    },
    reset(s) {
      Object.assign(s, { byte: 0, reveal: null, spelling: 'glimmerfox', pair: 0,
        merged: null, country: 0, token: 5, noSpace: false, sorted: false })
      s.resetInputs?.()
      s.tokenSelect.selectedIndex = 5
    },
    draw(d, s, f) {
      beatControls(f, 7)
      const sentence = questions[s.country].map(token => token.text).join('')
      d.box(55, 90, 790, 66, recess, edge, 20)
      mono(d, f.i === 0 || f.i === 5 ? question : sentence, 450, 124, 34, ink.light)
      if (f.i === 0) {
        const letter = inputKeys[s.byte]
        badge(d, letter === ' ' ? '␠' : letter, 370, 186, 160, 98, ink.blue)
        flow(d, f, 450, 294, 450, 362, ink.blue)
        drawBits(d, letter, 420, s.reveal ?? phase(f, 0.18, 0.35) > 0.8)
        return
      }
      if (f.i === 1) {
        const chars = Array.from(s.spelling)
        d.box(55, 203, 790, 147, panel, edge)
        d.box(55, 386, 790, 147, panel, edge)
        label(d, 'Each character · ' + chars.length + ' pieces', 91, 238, ink.blue, 'left')
        label(d, 'Whole-word lookup · ' + (chars.length ? 1 : 0) + ' piece', 91, 421, ink.green, 'left')
        const width = Math.min(64, 726 / Math.max(chars.length, 1))
        for (let i = 0; i < chars.length; i++) {
          badge(d, chars[i] === ' ' ? '␠' : chars[i], 86 + i * width, 264 + (1 - phase(f, 0.08 + i * 0.025, 0.28 + i * 0.025)) * 15,
            width - 4, 57, ink.blue)
        }
        if (chars.length) badge(d, s.spelling, 86, 447, Math.max(105, chars.length * 23), 57, ink.green)
        label(d, 'A fixed dictionary needs a way to handle new spellings.', 450, 575)
        return
      }
      if (f.i === 2) {
        const selected = pairNames[s.pair]
        const active = s.merged ?? phase(f, 0.23, 0.56) > 0.8
        const merged = source.map(word => merge(word, selected))
        const after = merged.reduce((sum, list) => sum + list.length, 0)
        for (let i = 0; i < pairNames.length; i++) {
          const count = source.reduce((n, word) => n + Array.from(word).filter((_, j) => word.slice(j, j + 2) === pairNames[i]).length, 0)
          badge(d, pairNames[i] + ' × ' + count, 177 + i * 185, 191, 175, 56, s.pair === i ? ink.one : ink.muted)
        }
        source.forEach((word, row) => {
          const pieces = active ? merged[row] : Array.from(word)
          let x = 229
          pieces.forEach(piece => {
            const width = piece.length === 1 ? 62 : 96
            badge(d, piece, x, 286 + row * 74, width, 59, piece === selected ? ink.one : colors[row])
            x += width + 9
          })
        })
        mono(d, '16 pieces → ' + (active ? after : '?'), 450, 555, 44, ink.one)
        return
      }
      if (f.i === 5) {
        const n = Number(s.noSpace)
        const literal = [' France', 'France'][n]
        const bytes = encoder.encode(literal)
        const y = 240
        badge(d, '␠', 221 - (s.noSpace ? 94 : 0), y, 90, 93, s.noSpace ? ink.muted : ink.blue)
        badge(d, 'France', 322, y, 356, 93, ink.green)
        flow(d, f, 450, y + 111, 450, y + 169, ink.green)
        badge(d, spaceIDs[n], 337, y + 185, 226, 83, ink.green)
        label(d, 'UTF-8: ' + Array.from(bytes).join('  '), 450, 558)
        label(d, 'Decoded: “' + decoder.decode(bytes).replace(/^ /, '␠') + '”', 450, 606, ink.light)
        return
      }
      tokenStrip(d, s, f)
    },
  })
}
