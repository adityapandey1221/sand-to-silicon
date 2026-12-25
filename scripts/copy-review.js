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
const paris = ['landing.jpg', 'electric.jpg', 'bits.jpg', 'mobile.jpg', 'quartz.jpg', 'slice.mp4']
const rounds = ['r6', 'r5b', 'r5', 'r4', 'r3', 'r2']
mkdirSync('dist/review', { recursive: true })
for (const file of paris) {
  const source = rounds.map(round => `evidence/paris/${round}/${file}`).find(existsSync)
  if (source) copyFileSync(source, `dist/review/${file}`)
}
