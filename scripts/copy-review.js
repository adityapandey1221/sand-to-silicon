import { copyFileSync } from 'node:fs'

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
