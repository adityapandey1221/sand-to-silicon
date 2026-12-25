import { ink } from './diagram.js'

export const panel = '#151f2d'
export const recess = '#0d1825'
export const edge = '#344862'
export const fog = '#70839e'
export const tokenColors = ['#83caff', '#b9b1ff', '#99aee0', '#ffe1a6', '#c2aef5', '#86e3b6',
  '#a4c6ea', '#92c9f5', '#ffb54d', '#a3b7c8', '#93d9f3', '#84dafa', '#f5a7b4', '#a2b5ca']

export const ease = value => {
  const t = Math.min(1, Math.max(0, value))
  return t * t * (3 - 2 * t)
}
export const phase = (f, begin = 0.12, end = 0.56) => f.reduced ? 1 : ease((f.p - begin) / (end - begin))
export const fixed = (value, digits = 2) => Number(value.toFixed(digits)).toString().replace('-', '−')
export const percent = (value, digits = 1) => (100 * value).toFixed(digits) + '%'
export const mono = (d, text, x, y, size = 35, color = ink.light, align = 'center') =>
  d.text(String(text), x, y, size, color, align, 630)
export const label = (d, text, x, y, color = ink.muted, align = 'center') =>
  d.text(text, x, y, 28, color, align, 600)
export function badge(d, text, x, y, w, h = 58, color = ink.light, fill = panel) {
  d.box(x, y, w, h, fill, color, 11, 2)
  mono(d, text, x + w / 2, y + h / 2, 31, color)
}
export function flow(d, f, x0, y0, x1, y1, color, offset = 0) {
  d.arrow(x0, y0, x1, y1, color + '84', 3)
  if (f.reduced) return
  const t = ((f.clock ?? f.t ?? 0) * 0.74 + offset) % 1
  const x = x0 + (x1 - x0) * t
  const y = y0 + (y1 - y0) * t
  d.dot(x, y, 5, color)
}
export function wireGrid(d, x, y, step, cols, rowCount, color = edge) {
  for (let j = 0; j <= cols; j++) d.line(x + j * step, y, x + j * step, y + rowCount * step, color, 1.6)
  for (let i = 0; i <= rowCount; i++) d.line(x, y + i * step, x + cols * step, y + i * step, color, 1.6)
}
export const group = (beats, content) => '<div class="math-controls" data-beats="' + beats + '">' + content + '</div>'
export const button = (key, text) => '<button type="button" data-action="' + key + '">' + text + '</button>'
export const range = (key, text, min, max, value, step = 1) =>
  '<label>' + text + ' <input data-action="' + key + '" type="range" min="' + min + '" max="' + max + '" value="' + value + '" step="' + step + '"></label>'
export const select = (key, text, values) => '<label>' + text + ' <select data-action="' + key + '">' +
  values.map((value, i) => '<option value="' + i + '">' + value + '</option>').join('') + '</select></label>'
export function beatControls(f) {
  const current = '[data-beats~="' + f.i + '"]'
  f.show('[data-beats]:not(' + current + ')', false)
  f.show(current, true)
}
export function bind(root, state, redraw, action) {
  const listen = event => {
    const element = event.target.closest('[data-action]')
    if (!element || (event.type === 'click' && element.tagName !== 'BUTTON')) return
    action(state, element.dataset.action, element.value, element)
    redraw()
  }
  root.addEventListener('click', listen)
  root.addEventListener('input', listen)
  state.resetInputs = () => {
    for (const item of root.querySelectorAll('input, select')) {
      if (item.tagName === 'SELECT') item.selectedIndex = 0
      else item.value = item.defaultValue
    }
  }
}
