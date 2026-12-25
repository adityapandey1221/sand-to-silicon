// Universal fixed-view capture & budget harness for any section by id.
// Usage: node scripts/capture-section.js <sectionId|all> [outDir]
// Example: node scripts/capture-section.js 08
//          node scripts/capture-section.js 16a evidence/polish/16a
import { preview } from 'vite'
import { mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { browser, observe } from '../tests/browser.js'

const targetArg = (process.argv[2] || '').trim()
if (!targetArg) {
  console.error('Usage: node scripts/capture-section.js <sectionId|all> [outDir]')
  process.exit(1)
}
const outBase = process.argv[3] || 'evidence/polish'
const includeMobile = process.env.MOBILE !== '0'
const maxCallsBudget = 400
const maxTrisBudget = 1_500_000

const server = process.env.ORIGIN ? null : await preview({ preview: { host: '127.0.0.1', port: 0 } })
const baseUrl = process.env.ORIGIN || `http://127.0.0.1:${server.httpServer.address().port}/`
const b = await browser()

try {
  const page = await b.newPage({ viewport: { width: 1200, height: 750 }, deviceScaleFactor: 1, reducedMotion: 'no-preference' })
  const errors = observe(page)
  const res = await page.goto(`${baseUrl}?capture=1`, { waitUntil: 'domcontentloaded' })
  assert(res?.ok(), `Failed to load ${baseUrl}`)
  await page.waitForFunction(() => window.paris?.ready, null, { timeout: 120000 })
  await page.evaluate(() => document.fonts.ready)

  const { chapters, beats } = await page.evaluate(() => ({
    chapters: window.paris.chapters,
    beats: window.paris.beats,
  }))

  const matchChapter = (c, arg) => {
    const a = arg.toLowerCase()
    const num = (c.num ?? String(c.chapter).padStart(2, '0')).toLowerCase()
    return a === 'all' || a === num || a === num.replace(/^0+/, '') || a === c.name.toLowerCase() || a === String(c.chapter)
  }

  const selected = chapters.filter(c => matchChapter(c, targetArg))
  assert(selected.length > 0, `No section matched "${targetArg}"`)

  const cdp = await page.context().newCDPSession(page)

  for (const chapter of selected) {
    const secId = chapter.num ?? String(chapter.chapter).padStart(2, '0')
    const outDir = targetArg === 'all' ? join(outBase, secId) : (process.argv[3] || join(outBase, secId))
    const framesDir = join(outDir, 'frames')
    rmSync(framesDir, { recursive: true, force: true })
    mkdirSync(framesDir, { recursive: true })

    const chapterBeats = beats.filter(beat => beat.ch === chapter.chapter)
    const metrics = []
    const files = []

    // Desktop fixed views (every lock)
    await page.setViewportSize({ width: 1200, height: 750 })
    for (const beat of chapterBeats) {
      for (let k = 0; k < beat.locks.length; k++) {
        const t = beat.locks[k]
        const state = await page.evaluate(async time => {
          const ok = await window.paris.seek(time)
          await new Promise(r => requestAnimationFrame(r))
          const m = window.paris.metrics
          return {
            ok,
            time: window.paris.time,
            overflow: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
            ...m,
          }
        }, t)
        assert.equal(state.ok, true, `Seek failed at ${beat.id} (${t}s)`)
        const file = `${beat.id}-d${k + 1}.jpg`
        const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 90, fromSurface: true })
        writeFileSync(join(framesDir, file), Buffer.from(data, 'base64'))
        files.push(join(framesDir, file))
        metrics.push({ id: beat.id, time: t, mobile: false, calls: state.calls, triangles: state.triangles, compiled: state.compiled, textureBytes: state.textureBytes, overflow: state.overflow })
      }
    }

    // Mobile 390px representative views (last lock of each beat)
    if (includeMobile) {
      await page.setViewportSize({ width: 390, height: 844 })
      for (const beat of chapterBeats) {
        const t = beat.locks.at(-1)
        const state = await page.evaluate(async time => {
          const ok = await window.paris.seek(time)
          await new Promise(r => requestAnimationFrame(r))
          const m = window.paris.metrics
          return {
            ok,
            time: window.paris.time,
            overflow: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
            ...m,
          }
        }, t)
        assert.equal(state.ok, true, `Mobile seek failed at ${beat.id} (${t}s)`)
        const file = `${beat.id}-m.jpg`
        const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 88, fromSurface: true })
        writeFileSync(join(framesDir, file), Buffer.from(data, 'base64'))
        files.push(join(framesDir, file))
        metrics.push({ id: beat.id, time: t, mobile: true, calls: state.calls, triangles: state.triangles, compiled: state.compiled, textureBytes: state.textureBytes, overflow: state.overflow })
      }
    }

    const peakCalls = Math.max(0, ...metrics.map(m => m.calls))
    const peakTris = Math.max(0, ...metrics.map(m => m.triangles))
    const maxCompiled = Math.max(0, ...metrics.map(m => m.compiled))
    const maxOverflow = Math.max(0, ...metrics.map(m => m.overflow))

    const summary = {
      section: secId,
      name: chapter.name,
      title: chapter.title,
      captures: metrics.length,
      peakCalls,
      peakTriangles: peakTris,
      shaderCompilesAfterLoad: maxCompiled,
      maxOverflowPx: maxOverflow,
      errors: errors.length,
      budgetsPass: peakCalls <= maxCallsBudget && peakTris <= maxTrisBudget && maxCompiled === 0 && maxOverflow === 0 && errors.length === 0,
      poses: metrics,
    }
    writeFileSync(join(outDir, 'metrics.json'), JSON.stringify(summary, null, 2) + '\n')

    const desktopFiles = files.filter(f => !f.endsWith('-m.jpg'))
    const mobileFiles = files.filter(f => f.endsWith('-m.jpg'))
    if (desktopFiles.length) {
      execFileSync('montage', [
        '-background', '#0c121a', '-fill', '#e8dfd2', '-pointsize', '12',
        '-tile', '4x', '-geometry', '420x262+4+4', '-label', '%t',
        ...desktopFiles, '-quality', '88', join(outDir, 'sheet.jpg'),
      ])
    }
    if (mobileFiles.length) {
      execFileSync('montage', [
        '-background', '#0c121a', '-fill', '#e8dfd2', '-pointsize', '12',
        '-tile', '6x', '-geometry', '195x422+4+4', '-label', '%t',
        ...mobileFiles, '-quality', '86', join(outDir, 'sheet-mobile.jpg'),
      ])
    }
    rmSync(framesDir, { recursive: true, force: true })

    console.log(`[${secId}] ${chapter.title}: ${metrics.length} captures | peak ${peakCalls} calls, ${peakTris} tris | compiles=${maxCompiled} | overflow=${maxOverflow}px | pass=${summary.budgetsPass}`)
    assert(summary.budgetsPass, `Budget violation in section ${secId}: calls=${peakCalls}, tris=${peakTris}, compiled=${maxCompiled}, overflow=${maxOverflow}, errors=${errors.length}`)
  }
  assert.deepEqual(errors, [], `Console/page errors: ${errors.join('; ')}`)
} finally {
  await b.close()
  server?.httpServer.close()
}
