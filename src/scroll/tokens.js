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

export const captions = {
  '13.03': 'In a BPE-style teaching example, the most frequent neighbor pair ("an") joins first into one reusable piece.',
  '13.04': 'After thousands of merges, the o200k_base splitter breaks our question into seven reusable chunks called tokens.',
}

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

function pillWidth(token) {
  const len = token.text.length
  if (len <= 1) return 64
  if (len === 3) return 88
  if (len === 4) return 104
  if (len === 7) return 154
  return 160
}

function drawTokenLabel(d, token, cx, cy, size, color, showSpace = true) {
  const raw = token.text
  if (!showSpace || !raw.startsWith(' ')) {
    mono(d, raw, cx, cy, size, color)
    return
  }
  const rest = raw.slice(1)
  d.font = `700 ${size}px "Inter Variable",sans-serif`
  const spW = d.measureText('␠').width
  const restW = d.measureText(rest).width
  const gap = 4
  const start = cx - (spW + gap + restW) / 2
  d.textAlign = 'left'
  d.textBaseline = 'middle'
  d.fillStyle = '#ffd584'
  d.fillText('␠', start, cy)
  d.fillStyle = color
  d.fillText(rest, start + spW + gap, cy)
}

function drawBits(d, letter, y, reveal) {
  const bytes = encoder.encode(letter)
  const bits = bytes[0].toString(2).padStart(8, '0')
  d.text('8-bit UTF-8 / ASCII byte', 450, y - 54, 24, '#b8cde2', 'center', 600)
  for (let i = 0; i < 8; i++) {
    const x = 136 + i * 90
    const on = bits[i] === '1'
    if (on && reveal) d.glow(x, y, 52, ink.one)
    d.dot(x, y, 32, on && reveal ? '#6c4c19' : recess, on && reveal ? ink.one : '#4e6a8a', 3.5)
    mono(d, reveal ? bits[i] : '·', x, y + 1, 34, on && reveal ? ink.one : '#a8bdd4')
    d.text(String(2 ** (7 - i)), x, y + 58, 26, '#bfd2e6', 'center', 600)
  }
  mono(d, reveal ? 'Byte value ' + bytes[0] : 'Predict the lights', 450, y + 122, 44, ink.light)
}

function tokenStrip(d, s, f) {
  const tokens = questions[s.country]
  const sorted = f.i === 6 && s.sorted
  const strip = sorted ? [...tokens].sort((a, b) => a.id - b.id) : tokens
  const labelMode = f.i !== 3 || phase(f, 0.05, 0.27) > 0.9

  // Compute proportional widths with generous 11px breathing room between every token pill
  const gap = 11
  const widths = strip.map(pillWidth)
  const totalW = widths.reduce((sum, w) => sum + w, 0) + gap * (strip.length - 1)
  let x = Math.round(446 - totalW / 2)

  // Concrete merge-to-token bridge on 13.04 (f.i === 3)
  if (f.i === 3) {
    const countryName = s.country === 0 ? 'France' : 'Germany'
    const countryId = s.country === 0 ? 10128 : 17237
    const parts = s.country === 0 ? '␠Fr + an + ce' : '␠Germ + an + y'
    d.box(38, 148, 796, 48, '#0c1927', '#4a6a8c', 12, 2)
    d.text(`e.g. a + n → an   ···   ${parts}  →  ␠${countryName} (ID ${countryId})`, 436, 172, 23, '#ffd584', 'center', 700)
  } else if (f.i === 6) {
    d.box(236, 150, 400, 42, '#0c1927', '#4a6a8c', 12, 2)
    d.text(sorted ? 'Numerical ID order (smallest → largest)' : 'Sentence order', 436, 171, 24, ink.light, 'center', 700)
  } else {
    d.text('7 tokens from o200k_base · ␠ marks a leading space', 436, 174, 24, '#bfd2e6', 'center', 600)
  }

  for (let i = 0; i < strip.length; i++) {
    const token = strip[i]
    const slot = vocabulary.indexOf(token)
    const color = tokenColors[slot]
    const selected = token === tokens[s.token]
    const w = widths[i]
    const cx = x + w / 2
    const y = 232 - 44 * (1 - phase(f, 0.05 + i * 0.04, 0.29 + i * 0.04))
    if (selected) d.glow(cx, y + 36, 80, color)
    d.box(x, y, w, 72, selected ? '#21354f' : panel, color, 13, selected ? 4 : 2)
    const fontSize = token.text.length >= 8 ? 27 : token.text.length >= 7 ? 29 : 31
    drawTokenLabel(d, token, cx, y + 36, fontSize, color, labelMode)
    if (f.i !== 3 || selected) {
      flow(d, f, cx, y + 80, cx, y + 138, color, i / 7)
      d.box(x, y + 148, w, 60, recess, selected ? color : color + 'bb', 12, selected ? 3 : 2)
      mono(d, token.id, cx, y + 178, w < 72 ? 29 : 31, color)
    }
    x += w + gap
  }

  const token = tokens[s.token]
  if (f.i === 6) {
    d.box(44, 488, 784, 96, '#0c1927', '#456384', 14, 2)
    mono(d, sorted ? 'Neighbors like 290, 328, 382 share no meaning.' : 'Which IDs belong together in meaning?', 436, 520, 29, ink.light)
    d.text('IDs are arbitrary lookup keys — next, we give them coordinates.', 436, 558, 24, '#ffd584', 'center', 600)
    return
  }
  const bytes = encoder.encode(token.text)
  d.box(74, 476, 724, 124, '#0c1927', tokenColors[vocabulary.indexOf(token)] + '88', 16, 2)
  const pieceText = showPiece(token)
  mono(d, `${pieceText}   →   ID ${token.id}`, 436, 518, 42, tokenColors[vocabulary.indexOf(token)])
  d.text('o200k_base  ·  UTF-8 bytes: ' + Array.from(bytes).join('  '), 436, 568, 26, '#c7daee', 'center', 600)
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
      // Clean question banner inset well clear of right-side navigation rail on desktop & mobile
      d.box(52, 62, 768, 66, recess, '#4a6889', 20, 2.5)
      mono(d, f.i === 0 || f.i === 5 ? question : sentence, 436, 95, 36, ink.light)
      if (f.i === 0) {
        const letter = inputKeys[s.byte]
        d.box(350, 168, 172, 98, panel, ink.blue, 14, 3)
        mono(d, letter === ' ' ? '␠' : letter, 436, 217, 46, ink.blue)
        flow(d, f, 436, 274, 436, 344, ink.blue)
        drawBits(d, letter, 424, s.reveal ?? phase(f, 0.18, 0.35) > 0.8)
        return
      }
      if (f.i === 1) {
        const chars = Array.from(s.spelling)
        d.box(52, 174, 768, 162, panel, '#466485', 16, 2.5)
        d.box(52, 368, 768, 162, panel, '#466485', 16, 2.5)
        d.text('Each character · ' + chars.length + ' separate pieces', 84, 212, 28, ink.blue, 'left', 700)
        d.text('Whole-word lookup · ' + (chars.length ? 1 : 0) + ' piece (misses new words)', 84, 406, 28, ink.green, 'left', 700)
        const width = Math.min(68, 704 / Math.max(chars.length, 1))
        for (let i = 0; i < chars.length; i++) {
          badge(d, chars[i] === ' ' ? '␠' : chars[i], 82 + i * width, 246 + (1 - phase(f, 0.08 + i * 0.025, 0.28 + i * 0.025)) * 14,
            width - 6, 62, ink.blue)
        }
        if (chars.length) badge(d, s.spelling, 82, 440, Math.max(140, chars.length * 25), 62, ink.green)
        d.text('A fixed dictionary needs reusable subword chunks for new spellings.', 436, 578, 26, '#c6daee', 'center', 600)
        return
      }
      if (f.i === 2) {
        const selected = pairNames[s.pair]
        const active = s.merged ?? phase(f, 0.23, 0.56) > 0.8
        const merged = source.map(word => merge(word, selected))
        const after = merged.reduce((sum, list) => sum + list.length, 0)
        const selectedCount = source.reduce((n, word) => n + Array.from(word).filter((_, j) => word.slice(j, j + 2) === selected).length, 0)

        // Pair frequency counts
        for (let i = 0; i < pairNames.length; i++) {
          const count = source.reduce((n, word) => n + Array.from(word).filter((_, j) => word.slice(j, j + 2) === pairNames[i]).length, 0)
          const isSel = s.pair === i
          d.box(142 + i * 200, 148, 188, 56, isSel ? '#2b2416' : panel, isSel ? ink.one : '#4a6889', 12, isSel ? 3 : 2)
          mono(d, `"${pairNames[i]}" × ${count}`, 236 + i * 200, 176, 31, isSel ? ink.one : '#bfd2e6')
        }

        // Concrete visual pair-merge step: [a] + [n] -> [an]
        d.box(126, 218, 620, 62, '#0c1927', ink.one, 14, 2)
        badge(d, selected[0], 162, 227, 52, 44, ink.blue, '#132436')
        mono(d, '+', 234, 249, 32, ink.light)
        badge(d, selected[1], 254, 227, 52, 44, ink.blue, '#132436')
        d.arrow(320, 249, 386, 249, ink.one, 4.5)
        badge(d, selected, 400, 227, 86, 44, ink.one, '#2e2412')
        d.text(`Most frequent (${selectedCount}×)`, 608, 249, 25, '#ffd584', 'center', 700)

        // Word rows showing the concrete merge in action
        source.forEach((word, row) => {
          const pieces = active ? merged[row] : Array.from(word)
          const widths = pieces.map(pc => pc.length === 1 ? 66 : 108)
          const rowW = widths.reduce((a, b) => a + b, 0) + (pieces.length - 1) * 10
          let x = Math.round(436 - rowW / 2)
          pieces.forEach((piece, idx) => {
            const w = widths[idx]
            const isMerged = piece === selected
            if (isMerged) d.glow(x + w / 2, 330 + row * 74, 54, ink.one)
            d.box(x, 300 + row * 74, w, 60, isMerged ? '#2d2313' : panel, isMerged ? ink.one : colors[row], 12, isMerged ? 3.5 : 2)
            mono(d, piece, x + w / 2, 330 + row * 74, 33, isMerged ? ink.one : colors[row])
            x += w + 10
          })
        })
        mono(d, '16 pieces  →  ' + (active ? after + ' pieces' : '?'), 436, 550, 40, ink.one)
        d.text('BPE teaching example · repeating merges builds chunks like "␠France"', 436, 598, 24, '#bfd2e6', 'center', 600)
        return
      }
      if (f.i === 5) {
        const n = Number(s.noSpace)
        const literal = [' France', 'France'][n]
        const bytes = encoder.encode(literal)
        const y = 232
        d.box(134, 152, 604, 46, '#0c1927', s.noSpace ? ink.pink : ink.blue, 12, 2)
        d.text(s.noSpace ? 'Leading space removed → completely different ID' : 'Leading space included → part of the token', 436, 175, 25, ink.light, 'center', 700)

        d.box(204 - (s.noSpace ? 96 : 0), y, 108, 98, s.noSpace ? recess : '#16293d', s.noSpace ? '#4e6884' : '#ffd584', 14, 3)
        mono(d, '␠', 258 - (s.noSpace ? 96 : 0), y + 49, 44, s.noSpace ? '#708aa6' : '#ffd584')

        d.box(326, y, 344, 98, panel, ink.green, 14, 3)
        mono(d, 'France', 498, y + 49, 46, ink.green)

        flow(d, f, 436, y + 108, 436, y + 170, ink.green)
        d.box(296, y + 182, 280, 88, recess, ink.green, 16, 3.5)
        mono(d, spaceIDs[n], 436, y + 226, 44, ink.green)

        d.text('o200k_base  ·  UTF-8 bytes: ' + Array.from(bytes).join('  '), 436, 548, 26, '#c7daee', 'center', 600)
        d.text('Decoded text: “' + decoder.decode(bytes).replace(/^ /, '␠') + '”', 436, 594, 29, ink.light, 'center', 700)
        return
      }
      tokenStrip(d, s, f)
    },
  })
}
