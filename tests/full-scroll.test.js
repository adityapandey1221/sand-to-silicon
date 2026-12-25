import { test } from 'node:test'
import { strict as assert } from 'node:assert'
import { preview } from 'vite'
import { browser, observe } from './browser.js'
import { replays, slots } from '../src/scroll/parisMath.js'
import { SECTIONS, findSection } from '../src/scroll/registry.js'

test('parisMath replays compute France -> Paris and Germany -> Berlin consistently', () => {
  assert.equal(replays.France.reply, 'The capital of France is Paris.')
  assert.equal(replays.Germany.reply, 'The capital of Germany is Berlin.')
  const frCity = replays.France.steps[5]
  const deCity = replays.Germany.steps[5]
  assert.equal(frCity.winner, slots.paris)
  assert.equal(deCity.winner, slots.berlin)
  assert.equal((frCity.chances[slots.paris] * 100).toFixed(1), '55.0')
  assert.equal((deCity.chances[slots.berlin] * 100).toFixed(1), '55.0')
  const frSum = frCity.chances.reduce((a, b) => a + b, 0)
  assert(Math.abs(frSum - 1) < 1e-9, 'Probabilities must sum to 1')
})

test('section registry resolves all 19 chapters and section aliases accurately', () => {
  assert.equal(SECTIONS.length, 19)
  assert.equal(findSection('04').name, 'wafer')
  assert.equal(findSection('16a').name, 'reading')
  assert.equal(findSection('16b').name, 'picking')
  assert.equal(findSection('17').name, 'network')
  assert.equal(findSection('18').name, 'finale')
  assert.equal(findSection('#finale').id, '18')
})

test('Full 18-section scroll passes budgets, deep links, finale Paris math, and mobile layout', async () => {
  const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
  const b = await browser()
  const baseUrl = `http://127.0.0.1:${server.httpServer.address().port}/`
  try {
    const page = await b.newPage({ viewport: { width: 1200, height: 750 }, deviceScaleFactor: 1 })
    const errors = observe(page)

    // Deep-link directly to Finale (#18)
    await page.goto(`${baseUrl}#18`)
    await page.waitForFunction(() => window.paris?.ready, null, { timeout: 120000 })
    assert.equal(await page.locator('#chapterNo').textContent(), '18')

    // Sweep every chapter (start, midpoint, and last lock) verifying budgets and zero post-load compiles
    const report = await page.evaluate(async () => {
      const results = []
      for (const c of window.paris.chapters) {
        const chapterBeats = window.paris.beats.filter(b => b.ch === c.chapter)
        const sampleTimes = [
          chapterBeats[0].locks[0],
          chapterBeats[Math.floor(chapterBeats.length / 2)].locks.at(-1),
          chapterBeats.at(-1).locks.at(-1),
        ]
        for (const t of sampleTimes) {
          const ok = await window.paris.seek(t)
          const m = window.paris.metrics
          results.push({
            section: c.num ?? String(c.chapter).padStart(2, '0'),
            ok,
            calls: m.calls,
            triangles: m.triangles,
            compiled: m.compiled,
            overflow: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
          })
        }
      }
      return results
    })
    assert.equal(report.length, 19 * 3)
    for (const r of report) {
      assert.equal(r.ok, true, `Seek failed in section ${r.section}`)
      assert(r.calls <= 400, `Draw call budget exceeded in ${r.section}: ${r.calls}`)
      assert(r.triangles <= 1_500_000, `Triangle budget exceeded in ${r.section}: ${r.triangles}`)
      assert.equal(r.compiled, 0, `Post-load shader compile detected in ${r.section}`)
      assert.equal(r.overflow, 0, `Desktop horizontal overflow in ${r.section}: ${r.overflow}px`)
    }

    // Verify Finale 18.16 Paris -> Germany interactive switch and 18.17 Paris delivery
    await page.evaluate(() => window.paris.seek(window.paris.beats.find(b => b.id === '18.16').locks.at(-1)))
    await page.waitForFunction(() => !document.querySelector('#formula').hidden)
    assert.match(await page.locator('#caption').textContent(), /Paris/)
    await page.locator('.controls:not([hidden]) [data-country]').click()
    assert.match(await page.locator('#caption').textContent(), /Berlin/)
    await page.locator('.controls:not([hidden]) [data-country]').click()
    await page.evaluate(() => window.paris.seek(window.paris.beats.find(b => b.id === '18.17').locks.at(-1)))
    assert.match(await page.locator('#reply').textContent(), /The capital of France is Paris\./)

    // Verify mobile 390px zero overflow across key sections including 08, 14, 16a, 16b, 17, 18
    await page.setViewportSize({ width: 390, height: 844 })
    for (const beatId of ['01.01', '04.07', '06.08', '08.08', '11.07', '14.13', '16a.15', '16b.10', '17.04', '18.16', '18.18']) {
      const overflow = await page.evaluate(async id => {
        const beat = window.paris.beats.find(b => b.id === id)
        await window.paris.seek(beat.locks.at(-1))
        return Math.max(0, document.documentElement.scrollWidth - window.innerWidth)
      }, beatId)
      assert.equal(overflow, 0, `Mobile 390px horizontal overflow at ${beatId}: ${overflow}px`)
    }

    // Verify deep link to specific beat (#16b.11)
    await page.goto(`${baseUrl}#16b.11`)
    await page.waitForFunction(() => window.paris?.ready, null, { timeout: 120000 })
    assert.equal(await page.locator('#chapterNo').textContent(), '16b')
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
    server.httpServer.close()
  }
})
