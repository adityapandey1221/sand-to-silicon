// Lazy-loaded KaTeX formula renderer for crisp, accessible DOM equations.
// Keeps KaTeX out of the initial JS bundle until a section renders a formula.

let katexPromise

function loadKatex() {
  if (!katexPromise) {
    katexPromise = Promise.all([
      import('katex'),
      import('katex/dist/katex.min.css'),
    ]).then(([mod]) => mod.default)
  }
  return katexPromise
}

export function renderFormula(container, spec) {
  if (!container) return
  if (!spec || !spec.tex) {
    container.hidden = true
    container.dataset.tex = ''
    return
  }
  const key = spec.tex + '|' + (spec.note || '')
  if (container.dataset.tex === key && !container.hidden) return
  container.dataset.tex = key
  container.hidden = false
  container.setAttribute('aria-label', spec.aria || spec.tex)
  container.innerHTML = `<span class="formula-math"></span>${spec.note ? `<small class="formula-note">${spec.note}</small>` : ''}`
  const target = container.querySelector('.formula-math')
  target.textContent = spec.fallback || spec.tex
  loadKatex().then(katex => {
    if (container.dataset.tex !== key) return
    katex.render(spec.tex, target, { throwOnError: false, displayMode: false })
  }).catch(() => {
    // Plain-text fallback already populated.
  })
}
