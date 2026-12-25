import { diagram, ink } from './diagram.js'
import { route } from './route.js'
import { ramp, mix } from '../stage.js'
import { replays } from './parisMath.js'
import { createHeroScrub } from './hero-scrub.js'

const prompt = replays.France.question.map(x => x.text).join('')
// Smooth scale-hierarchy progression: Phone -> Wi-Fi -> Fiber -> Data center hall & rack -> 8-GPU server & HBM package -> Return to phone
const targets = [0, .65, 1.48, 3.15, 5.0, 0]
const labels = ['Model size', 'Send the bits', 'Follow the pulse', 'Enter the hall', 'Inspect GPU memory', 'Return the reply']
const notes = [
  'Example memory needed vs phone RAM',
  'Phone → Wi-Fi router (one common route)',
  'Pulses of light travel through glass fiber',
  'Cold aisle (blue) · racks · 8-GPU server',
  'Stored model weights stay in GPU HBM memory',
  'Reply tokens stream back to your screen',
]

export const captions = {
  '17.01': 'A large model’s weights can take up far more memory space than your phone has.',
  '17.04': 'Your question can arrive at a data center: rows of racks filled with multi-GPU servers.',
  '17.05': 'The model’s weights stay loaded in fast GPU memory (or across several GPUs) ready to compute.',
}

export function create(ctx) {
  const travel = route(ctx.scene, ctx.camera, false)
  const hero = createHeroScrub({ baseUrl: '/hero/18', count: 24, ext: 'webp', onReady: ctx.redraw })
  let range, label, button
  const api = diagram(ctx, {
    html: '<label><span></span><input type="range" min="0" max="100"></label><button>Hide weights</button>',
    setup(root, s, redraw) {
      range = root.querySelector('input')
      label = root.querySelector('span')
      button = root.querySelector('button')
      range.oninput = () => { s.q = +range.value / 100; redraw() }
      button.onclick = () => { s.stored = !s.stored; redraw() }
    },
    reset(s) { s.i = -1; s.stored = true },
    draw(d, s, f) {
      const { i, p, orbit, reduced } = f
      if (s.i !== i) { s.q = null; s.i = i; label.textContent = labels[i]; button.hidden = i !== 4 }
      const q = s.q ?? ramp(.06, .94, p)
      if (s.q == null) range.value = Math.round(q * 100)
      const depth = i === 3 ? mix(2.0, 4.0, q) : i === 4 ? mix(4.0, 5.0, q) : mix(targets[i - 1] || 0, targets[i], q)
      const info = travel(f, depth, prompt, i === 5 && q > .92 ? replays.France.reply : '', 0, 1, s.stored)
      f.unit(info.unit)

      // Top hierarchy pill (keeps middle focal zone 100% unobstructed)
      const stageTitle = i === 0 ? 'Phone memory · 8 GB example'
        : i === 1 ? 'Wireless hop · Phone → Wi-Fi'
        : i === 2 ? 'Fiber-optic backbone · schematic'
        : i === 3 ? (depth < 2.65 ? 'Data center hall · cold & warm aisles' : depth < 3.45 ? 'Inside one rack · server trays' : 'One server tray · eight linked GPUs')
        : i === 4 ? (depth < 4.5 ? 'Eight-GPU server tray' : 'GPU package · HBM memory & silicon die')
        : 'Returning tokens to your phone'
      d.box(130, 16, 640, 48, '#081422e8', '#3c5875', 14)
      d.text(stageTitle, 450, 40, 26, ink.light)

      // Optional Blender Cycles hero inset on 17.04–17.05 when user is not orbiting
      const orbiting = Math.abs(orbit.x) > 1.5 || Math.abs(orbit.y) > 1.5
      if ((i === 3 || i === 4) && !orbiting && s.stored) {
        const heroP = i === 3 ? mix(0.0, 0.48, q) : mix(0.48, 0.74, q)
        if (hero.draw(d, heroP, 60, 82, 780, 470, { radius: 18, reduced, border: '#466789' })) {
          d.box(80, 96, 206, 32, '#07121cd9', '#497399', 8)
          d.text('Studio render · drag to orbit 3D', 183, 112, 16, '#b8d7f2')
        }
      }

      if (i === 0) {
        d.box(100, 526, 700, 122, '#09131df2', '#395572', 16)
        d.text('Example · ' + Math.round(4 + q * 36) + ' GB of model weights', 450, 558, 30, ink.light)
        d.box(155, 594, 590, 22, '#2d4157', null, 7)
        d.box(155, 594, 590 * (.10 + .90 * q), 22, ink.one, null, 7)
        d.line(273, 578, 273, 630, ink.light, 4)
        d.text('8 GB phone', 273, 639, 19, '#c8d7e6')
      } else if (i === 1) {
        for (let j = 0; j < 3; j++) {
          d.beginPath(); d.arc(544, 311, 76 + j * 50 + q * 28, -.75, .75)
          d.strokeStyle = ink.electron; d.lineWidth = 4.5; d.stroke()
        }
        d.box(742, 260, 118, 94, '#1b2b3d', ink.blue, 14, 2.5)
        d.text('Wi-Fi', 801, 307, 30, ink.light)
      } else if (i === 2) {
        d.dot(660, 224, 134, '#14364b7a', '#5ea8dc', 3)
        for (let j = 0; j < 3; j++) {
          d.beginPath(); d.ellipse(660, 224, 32 + j * 38, 134, 0, 0, Math.PI * 2)
          d.strokeStyle = '#6592b8'; d.lineWidth = 2; d.stroke()
        }
        d.beginPath(); d.moveTo(552, 270); d.quadraticCurveTo(668, 28, 778, 222)
        d.strokeStyle = ink.one; d.lineWidth = 5; d.stroke()
      } else if (i === 4) {
        button.textContent = s.stored ? 'Hide weights' : 'Restore weights'
      }

      if (i > 0) {
        d.box(64, 576, 772, 68, '#081422f0', '#395572', 16)
        const footerText = i === 4 && !s.stored
          ? 'No weights loaded · GPU cannot answer'
          : i === 3
            ? (depth > 3.45 ? 'One server tray · eight linked GPUs' : depth > 2.65 ? 'One rack holds stacks of removable servers' : 'Cold aisle (blue) cools rows of racks')
            : notes[i]
        d.text(footerText, 450, 610, 28, ink.light)
      }
    }
  })
  api.hybrid = true
  return api
}
