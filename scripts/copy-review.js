import { copyFileSync, existsSync, mkdirSync } from 'node:fs'

// Only the approved study output belongs in the public build.
const media = [
  'style.webm',
  'style-wafer.jpg', 'style-pattern.jpg', 'style-routing.jpg',
  'style-fin.jpg', 'style-section.jpg',
  'stack-compact.jpg', 'stack-explode.jpg', 'stack-layers.jpg'
]
for (const file of media) {
  copyFileSync(`evidence/r2/${file}`, `dist/review/${file}`)
}

// Public Paris review assets are explicitly allowlisted. Capture runs may not
// have produced these files yet, so builds remain valid before capture.
const paris = ['landing.jpg', 'electric.jpg', 'bits.jpg', 'mobile.jpg', 'slice.mp4']
mkdirSync('dist/review', { recursive: true })
for (const file of paris) {
  const current = `evidence/paris/r3/${file}`
  const fallback = `evidence/paris/r2/${file}`
  const source = existsSync(current) ? current : fallback
  if (existsSync(source)) copyFileSync(source, `dist/review/${file}`)
}
