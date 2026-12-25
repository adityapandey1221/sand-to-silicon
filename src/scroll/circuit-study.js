import { ink } from './diagram.js'

export const panel = '#111e2e'
export const edge = '#415d77'
export const dark = '#09131d'
export const dimWire = '#557392'
export const bits = (n, width = 4) => n.toString(2).padStart(width, '0')
export const level = n => n ? ink.one : dimWire
export const clamp = n => Math.max(0, Math.min(1, n))
export const smooth = n => { const p = clamp(n); return p * p * (3 - 2 * p) }
export const beat = (f, start, end) => smooth((f.p - start) / (end - start))

export function title(d, text, detail = '') {
  d.text(text, 450, 68, 43, ink.light)
  if (detail) d.text(detail, 450, 114, 27, '#bfd0e3')
}

export function foot(d, text, color = '#bfd0e3') {
  d.text(text, 450, 628, 31, color)
}

export function card(d, x, y, w, h, label, value, color = ink.one) {
  d.box(x, y, w, h, panel, color, 18, 2.5)
  d.text(label, x + w / 2, y + 35, 28, ink.light)
  d.text(value, x + w / 2, y + h * .68, 38, color)
}

export function bit(d, x, y, n, size = 55) {
  const color = n === null ? ink.muted : n === 1 ? ink.one : '#7a97b5'
  if (n === 1) d.glow(x, y, size * .72, ink.one)
  d.box(x - size / 2, y - size / 2, size, size, n === 1 ? '#133e43' : dark, color, 10, 2.5)
  d.text(n ?? '–', x, y + 1, size * .62, n === 0 ? '#dbe7f4' : color)
}

export function word(d, x, y, n, width = 4, step = 62) {
  for (let i = 0; i < width; i++) bit(d, x + i * step, y, n === null ? null : (n >>> (width - i - 1)) & 1, step - 7)
}

export function path(d, points, color, progress, width = 6) {
  d.wire(points, color, width)
  if (progress == null || progress < 0 || progress > 1) return
  let length = 0
  for (let i = 2; i < points.length; i += 2) {
    length += Math.hypot(points[i] - points[i - 2], points[i + 1] - points[i - 1])
  }
  let remaining = length * progress
  for (let i = 2; i < points.length; i += 2) {
    const x = points[i - 2], y = points[i - 1]
    const dx = points[i] - x, dy = points[i + 1] - y
    const span = Math.hypot(dx, dy)
    if (span && remaining <= span) {
      d.glow(x + dx * remaining / span, y + dy * remaining / span, 26, color)
      d.dot(x + dx * remaining / span, y + dy * remaining / span, 7, '#efffff')
      break
    }
    remaining -= span
  }
}

export function listeners(root, redraw, entries) {
  for (const [id, action] of Object.entries(entries)) {
    const input = root.querySelector(`[data-${id}]`)
    if (!input) continue
    input.addEventListener(input.matches('input') ? 'input' : input.matches('select') ? 'change' : 'click', () => {
      action(input)
      redraw()
    })
  }
}

export function group(f, visible, selectors) {
  for (const selector of selectors) f.show(`[data-${selector}]`, visible)
}

export function flipButton(root, id, label, state) {
  const button = root.querySelector(`[data-${id}]`)
  button.textContent = `${label} ${state}`
  button.setAttribute('aria-pressed', String(!!state))
}

export const control = (id, label) => `<button type="button" data-${id}>${label}</button>`
export const slider = (id, label, min, max, value, step = 1) => `<label data-${id}-wrap>${label}<input data-${id} type="range" min="${min}" max="${max}" step="${step}" value="${value}"></label>`

function calculate(a, b) {
  const carry = [0], sum = []
  for (let i = 0; i < 4; i++) {
    const A = a >> i & 1, B = b >> i & 1, p = A ^ B
    sum[i] = p ^ carry[i]
    carry[i + 1] = (A & B) | (p & carry[i])
  }
  return { carry, sum }
}

const additions = Array.from({ length: 256 }, (_, i) => calculate(i >> 4, i & 15))
export const add = (a, b) => additions[(a & 15) * 16 + (b & 15)]

export function ripple(d, a, b, step, spread = 0, compact = false) {
  const { carry, sum } = add(a, b)
  const origin = compact ? 256 : 238
  const gap = compact ? 142 : 148 + spread * 22
  const top = compact ? 236 : 244
  const middle = top + 188
  d.text('a', 96, top, 32, ink.light)
  d.text('b', 96, top + 66, 32, ink.light)
  d.text('sum', 96, middle + 106, 32, ink.light)
  for (let i = 3; i >= 0; i--) {
    const x = origin + (3 - i) * gap
    d.text(8 >> (3 - i), x, top - 52, 34, ink.accent)
    bit(d, x, top, a >> i & 1, 46)
    bit(d, x, top + 66, b >> i & 1, 46)
    d.wire([x - 14, top + 25, x - 44, top + 27, x - 44, middle - 54, x - 18, middle - 54, x - 18, middle - 34], level(a >> i & 1), 4)
    d.line(x + 14, top + 90, x + 14, middle - 34, level(b >> i & 1), 4.5)
    d.box(x - 46, middle - 34, 92, 68, panel, step >= i + 1 ? ink.one : edge, 12, 3)
    d.text('ADD', x, middle, 29, ink.light)
    d.line(x, middle + 34, x, middle + 79, step >= i + 1 ? level(sum[i]) : dimWire, 4.5)
    bit(d, x, middle + 106, step >= i + 1 ? sum[i] : null, 50)
    const next = i === 3 ? 114 : x - gap + 46
    smoothPath(d, x - 46, middle, next, middle, step >= i + 1 ? level(carry[i + 1]) : dimWire, step - i - 1, 6.5)
    const midX = (x - 46 + next) / 2
    d.text(`C${i + 1}`, midX, middle - 46, 30, carry[i + 1] && step >= i + 1 ? ink.one : '#c8d6e6')
  }
  d.line(114, middle, 114, middle - 24, step >= 4 ? level(carry[4]) : dimWire, 4.5)
  bit(d, 114, middle - 46, step >= 4 ? carry[4] : null, 44)
  d.text('overflow', 114, middle + 44, 26, '#bfd0e3')
  d.line(origin + 3 * gap + 46, middle, 844, middle, dimWire, 4.5)
  d.text('C0 = 0', 808, middle + 44, 28, '#bfd0e3')
}

export const instruction = Object.freeze({
  address: '0x1000',
  bytes: ['33', '85', 'A5', '00'],
  word: '0x00A58533',
  assembly: 'add a0, a1, a0',
  fields: ['funct7', 'rs2', 'rs1', 'funct3', 'rd', 'opcode'],
  patterns: ['0000000', '01010', '01011', '000', '01010', '0110011'],
  roles: ['ADD family', 'Read x10', 'Read x11', 'ADD family', 'Write x10', 'Register op']
})

export function instructionFields(d, focus = -1, dest = 10) {
  for (let i = 0; i < 6; i++) {
    const x = 64 + (i % 3) * 264, y = 159 + Math.floor(i / 3) * 150
    const type = i === 4 ? ink.pink : i === 1 || i === 2 ? ink.one : ink.blue
    card(d, x, y, 244, 130, instruction.fields[i], i === 4 ? bits(dest, 5) : instruction.patterns[i], focus === -1 || focus === i ? type : edge)
  }
  d.text(focus === 4 ? `Write x${dest}` : instruction.roles[focus] ?? instruction.word, 450, 515, 38, ink.light)
}

export function locator(d, text = 'x = a + b') {
  d.box(704, 6, 166, 32, '#201c19', '#63482f', 9)
  d.text(text, 787, 22, 22, ink.accent)
}

export const delaySlider = slider('ripple', 'Carry progress', 0, 400, 400)
export const delayControl = slider('delay', 'Carry delay', 1, 6, 4)
export const rippleControls = ['ripple-wrap', 'delay-wrap', 'replay']
export const rippleMarkup = delaySlider + delayControl + control('replay', 'Replay carry')

export function carryStep(seconds, delay = 4) {
  if (seconds < 3) return Math.max(0, seconds) / 3
  return Math.min(4, 1 + (seconds - 3) / delay)
}

export function toggleText(node, label, on) {
  node.textContent = label
  node.setAttribute('aria-pressed', String(!!on))
}

export function smoothPath(d, x, y, u, v, color, progress, width = 6) {
  d.line(x, y, u, v, color, width)
  if (progress < 0 || progress > 1) return
  d.glow(x + (u - x) * progress, y + (v - y) * progress, 22, color)
  d.dot(x + (u - x) * progress, y + (v - y) * progress, 6, '#f5fbff')
}

export const addressAt = (index, offset = 0) => '0x' + (0x1000 + index * 4 + offset).toString(16).toUpperCase()
export const wordHex = n => '0x' + (n >>> 0).toString(16).toUpperCase().padStart(8, '0')
export const word32 = n => (n >>> 0).toString(2).padStart(32, '0')
export const instructionFor = dest => (0x00A58533 & ~(31 << 7)) | ((dest & 31) << 7)

export function byteAt(n, i) {
  return ((n >>> (i * 8)) & 255).toString(16).toUpperCase().padStart(2, '0')
}

export function byteStrip(d, x, y, n, index = 0, gap = 135, selected = true) {
  for (let i = 0; i < 4; i++) {
    card(d, x + i * gap, y, gap - 13, 105, addressAt(index, i), byteAt(n, i), selected ? ink.blue : edge)
  }
}

export function clockTicks(d, y, active, reveal = 1) {
  for (let i = 0; i < 4; i++) {
    const x = 154 + i * 180
    const color = i === active ? ink.clock : edge
    d.wire([x - 63, y + 12, x, y + 12, x, y - 22, x + 66, y - 22, x + 66, y + 12, x + 117, y + 12], color, 5)
    if (i === active) d.glow(x, y - 20, 30, ink.clock)
    if (reveal > i / 4) d.text(i + 1, x + 26, y + 48, 28, i === active ? ink.clock : ink.muted)
  }
}
