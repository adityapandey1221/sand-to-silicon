// Scroll-scrubbed prerendered hero sequence player (Blender Cycles WebP frames).
// Lazy-loads frames on demand per section so initial bundle size stays minimal,
// scrubs deterministically by progress p in [0, 1], and falls back cleanly if unavailable.

export function createHeroScrub({ baseUrl, count = 24, ext = 'webp', onReady } = {}) {
  const frames = new Array(count).fill(null)
  const loading = new Set()
  let failed = false
  let readyCount = 0

  function frameUrl(index) {
    const n = String(Math.max(0, Math.min(count - 1, index)) + 1).padStart(3, '0')
    return `${baseUrl}/frame_${n}.${ext}`
  }

  function request(index) {
    if (failed || index < 0 || index >= count || frames[index] || loading.has(index)) return
    loading.add(index)
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => {
      loading.delete(index)
      frames[index] = img
      readyCount++
      onReady?.()
    }
    img.onerror = () => {
      loading.delete(index)
      if (index === 0 && readyCount === 0) failed = true
    }
    img.src = frameUrl(index)
  }

  function prefetch(center) {
    if (failed) return
    request(center)
    for (let offset = 1; offset <= 3; offset++) {
      request(center + offset)
      request(center - offset)
    }
    if (readyCount === 0) request(0)
  }

  function nearest(index) {
    if (frames[index]) return frames[index]
    for (let d = 1; d < count; d++) {
      if (index - d >= 0 && frames[index - d]) return frames[index - d]
      if (index + d < count && frames[index + d]) return frames[index + d]
    }
    return null
  }

  return {
    get available() { return !failed && readyCount > 0 },
    preloadAll() {
      if (failed) return
      for (let i = 0; i < count; i++) request(i)
    },
    frameAt(p, reduced = false) {
      const clamped = Math.max(0, Math.min(1, p))
      const idx = reduced
        ? Math.round(clamped * 2) * Math.floor((count - 1) / 2)
        : Math.round(clamped * (count - 1))
      prefetch(idx)
      return nearest(idx)
    },
    draw(d, p, x, y, w, h, { radius = 16, reduced = false, alpha = 1, border = '#36506a' } = {}) {
      const img = this.frameAt(p, reduced)
      if (!img) return false
      d.save()
      d.globalAlpha = alpha
      d.beginPath()
      d.roundRect(x, y, w, h, radius)
      d.clip()
      const ir = img.naturalWidth / Math.max(1, img.naturalHeight)
      const br = w / Math.max(1, h)
      let dw = w, dh = h, dx = x, dy = y
      if (ir > br) {
        dw = h * ir
        dx = x - (dw - w) / 2
      } else {
        dh = w / ir
        dy = y - (dh - h) / 2
      }
      d.drawImage(img, dx, dy, dw, dh)
      d.restore()
      if (border) {
        d.save()
        d.globalAlpha = alpha
        d.beginPath()
        d.roundRect(x, y, w, h, radius)
        d.strokeStyle = border
        d.lineWidth = 2
        d.stroke()
        d.restore()
      }
      return true
    },
    dispose() {
      frames.fill(null)
      loading.clear()
      readyCount = 0
    }
  }
}
