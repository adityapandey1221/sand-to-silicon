const q = new URLSearchParams(location.search)
const legacy = q.has('scene') || q.has('view') || q.has('t') || q.get('chapter') === '4'
async function start() {
  if (legacy) {
    document.body.replaceChildren(document.querySelector('#archive').content)
    await import('./main.js')
    return
  }
  await import('./scroll/app.js')
}

start().catch(error => {
  console.error(error)
  const status = document.querySelector('#loading, #status, #startup')
  status.hidden = false
  status.textContent = 'Unable to start. Refresh or check WebGL 2.'
})
