import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { group, mesh, material, mix, ramp } from '../stage.js'
import { returnPhone } from './hook.js'
import { buildFin } from '../fin.js'
import { createSand } from './sand.js'
import { colors } from './palette.js'
import { random } from '../views.js'

const units = [
  'Phone · 15 cm',
  'Glass fiber · enlarged',
  'Data center · 50 m',
  'Rack · 2 m',
  'GPU server · 60 cm',
  'GPU package · 10 cm',
  'Silicon die · 25 mm',
  'Tensor core · tile',
  'Carry adder · diagram',
  'Logic gate · NAND + NOT',
  'FinFET switch · enlarged',
]

// Each landmark has its own iconic 3D silhouette so adjacent descent beats are
// immediately distinguishable. Reduced-motion crossfades at fixed scale.
export function route(scene, camera, final) {
  const rand = random()
  const phone = returnPhone(scene)
  const stages = [phone.phone]
  for (let i = 1; i <= 10; i++) stages.push(group(scene))
  const [, link, room, stand, tray, board, die, tile, adder, gateStage, fin] = stages
  const registerStage = group(scene)
  const sandGroup = group(scene), sand = final ? createSand(sandGroup) : null

  const dark = 0x162130, slate = 0x26384d, blue = 0x2f6ba0, steel = 0x8d9fae
  const silver = 0xdbe5f0, pcb = 0x166353, gold = 0xe3a252, copper = 0xc87a3e
  const terracotta = 0xb84328, cyan = 0x5ee0ff, warm = 0xff9b4a

  const cube = new T.BoxGeometry(), shape = new T.Object3D(), tone = new T.Color()
  function batch(parent, name, lit = false, rough = .52, metal = .35) {
    const boxes = []
    function add(x, y, z, w, h, d, c, rx = 0, ry = 0, rz = 0) {
      boxes.push([x, y, z, w, h, d, c, rx, ry, rz])
    }
    add.done = () => {
      const mat = lit ? new T.MeshBasicMaterial({ toneMapped: false }) : material(0xffffff, rough, metal)
      const obj = new T.InstancedMesh(cube, mat, boxes.length)
      obj.userData.label = name
      boxes.forEach(([x, y, z, w, h, d, c, rx, ry, rz], i) => {
        shape.position.set(x, y, z)
        shape.rotation.set(rx, ry, rz)
        shape.scale.set(w, h, d)
        shape.updateMatrix()
        obj.setMatrixAt(i, shape.matrix)
        obj.setColorAt(i, tone.setHex(c))
      })
      shape.rotation.set(0, 0, 0)
      parent.add(obj)
      return obj
    }
    return add
  }
  const plate = (g, x, y, z, w, h, d, c, r = .035, rough = .52, metal = .34) =>
    mesh(g, new RoundedBoxGeometry(w, h, d, 2, r), material(c, rough, metal), '', x, y, z)

  // Stage 1: Optical fiber link
  const curve = new T.CatmullRomCurve3([
    new T.Vector3(-2.1, -.36, .35),
    new T.Vector3(-.72, -.58, 0),
    new T.Vector3(.62, .52, 0),
    new T.Vector3(1.9, .24, -.48),
  ])
  mesh(link, new T.TubeGeometry(curve, 90, .17, 20),
    new T.MeshPhysicalMaterial({ color: 0x90d4ff, transparent: true, opacity: .30, depthWrite: false, roughness: .15 }),
    'Glass cladding')
  mesh(link, new T.TubeGeometry(curve, 90, .052, 12), material(0x2f87e0, .38, .28), 'Glass core')
  const sparkMat = new T.MeshBasicMaterial({ color: colors.one, toneMapped: false })
  const sparks = Array.from({ length: 8 }, () => mesh(link, new T.SphereGeometry(.075, 12, 8), sparkMat, 'Pulse of light'))

  // Stage 2: Hyperscale Data Center hall with clear cold/warm aisles & ceiling busways
  const rack = batch(room, 'Server rows', false, .46, .42)
  const led = batch(room, 'Aisle & server lights', true)
  rack(0, -1.04, -.9, 6.2, .14, 5.4, 0x223040)
  // Raised floor grid lines
  for (let g = -3; g <= 3; g++) {
    rack(g * .96, -.96, -.9, .025, .01, 5.2, 0x3b5169)
    rack(0, -.96, -.9 + g * .82, 6.0, .01, .025, 0x3b5169)
  }
  for (let a = 0; a < 5; a++) {
    for (let j = 0; j < 6; j++) {
      const x = (a - 2) * 1.18, z = 1.24 - j * .78
      const focal = a === 2 && j === 0
      rack(x, -.04, z, .74, 1.88, .66, focal ? 0x1d354d : dark)
      rack(x, .92, z, .76, .07, .68, focal ? cyan : steel)
      // Overhead busbar
      if (j === 0) rack(x, 1.02, -.9, .14, .06, 5.1, 0x5c7288)
      for (let m = 0; m < 13; m++) {
        rack(x, .78 - m * .134, z + .34, .66, .106, .034, m % 2 ? 0x2a3e54 : 0x334b63)
        led(x - .25, .78 - m * .134, z + .365, .05, .026, .012, focal && m === 6 ? 0xffe07a : (m % 4 ? 0x62ffbe : warm))
      }
    }
  }
  for (let j = 0; j < 4; j++) {
    const isCold = j % 2 === 1
    led((j - 1.5) * 1.18, -.94, -.9, .14, .016, 5.0, isCold ? 0x56c6ff : 0xff8d42)
  }
  rack.done(); led.done()
  const roof = plate(room, 0, 1.14, -.9, 6.1, .11, 5.3, silver, .04, .35, .55)

  // Stage 3: Single Server Rack with sliding GPU tray
  const trays = batch(stand, 'Server rack', false, .42, .48)
  const indicators = batch(stand, 'Rack status lights', true)
  for (const a of [-1, 1]) {
    trays(a * .76, 0, 0, .09, 3.44, 1.5, steel)
    trays(a * .76, 0, .74, .04, 3.44, .04, 0x5280a8)
  }
  trays(0, 1.72, 0, 1.62, .09, 1.5, steel)
  trays(0, -1.72, 0, 1.62, .09, 1.5, steel)
  for (let j = 0; j < 17; j++) {
    if (j === 8) continue
    const y = 1.50 - j * .188
    trays(0, y, 0, 1.38, .165, 1.42, dark)
    for (let m = 0; m < 24; m++) trays(-.46 + .042 * m, y, .72, .015, .10, .028, steel)
    indicators(-.58, y, .735, .045, .052, .02, j % 3 ? 0x60ffae : warm)
  }
  trays.done(); indicators.done()
  const drawer = group(stand, 'GPU server tray')
  plate(drawer, 0, 0, 0, 1.38, .175, 1.44, blue, .025, .36, .52)
  mesh(drawer, new T.BoxGeometry(1.26, .04, .04), new T.MeshBasicMaterial({ color: cyan, toneMapped: false }), 'Active tray accent', 0, 0, .73)

  // Stage 4: 8-GPU Server Tray (SXM baseboard + finned heatsinks + gold NVLink)
  const server = batch(tray, 'Eight linked GPUs', false, .38, .55)
  const serverGlow = batch(tray, 'High-speed links', true)
  server(0, -.20, 0, 3.72, .26, 2.66, steel)
  server(0, -.05, 0, 3.54, .05, 2.52, pcb)
  for (let m = 0; m < 8; m++) {
    const x = (m % 4 - 1.5) * .85, z = m < 4 ? -.58 : .58
    const focal = m === 1
    server(x, .05, z, .76, .14, 1.02, focal ? 0x203b54 : dark)
    server(x, .16, z, .60, .09, .80, focal ? 0x9bb7cf : steel)
    for (let j = 0; j < 11; j++) server(x - .26 + j * .052, .25, z, .018, .105, .76, silver)
    server(x, .11, 0, .20, .06, .24, gold)
    serverGlow(x, .03, 0, .045, .02, .42, focal ? colors.one : 0x52c7f5)
  }
  serverGlow(0, .03, 0, 2.75, .02, .045, 0x52c7f5)
  server.done(); serverGlow.done()

  // Stage 5: GPU Package with 6 HBM3 stacks + lifted heat spreader + mirrored die
  plate(board, 0, -.20, 0, 3.56, .14, 2.94, pcb, .03, .45, .25)
  const pads = batch(board, 'Package traces', false, .32, .68)
  const memory = batch(board, 'Stored weights (HBM)', true)
  for (let j = 0; j < 43; j++) {
    const x = (j - 21) * .074
    pads(x, -.12, 0, .02, .012, 2.80, gold)
  }
  for (const side of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      const x = side * 1.15, z = (j - 1) * .81
      // Stacked HBM layers
      for (let tier = 0; tier < 3; tier++) {
        pads(x, -.04 + tier * .075, z, .64, .055, .72, tier === 2 ? 0x1b2b3d : dark)
      }
      for (let m = 0; m < 8; m++) memory(x - .22 + m * .062, .145, z, .026, .022, .58, 0x5fd2ff)
    }
  }
  pads.done()
  const weights = memory.done()
  const lid = plate(board, 0, .30, 0, 3.06, .14, 2.56, silver, .04, .28, .75)
  plate(board, 0, .03, 0, 1.42, .29, 1.84, 0x204d78, .02, .18, .68)

  // Stage 6: Silicon Die with distinct SM clusters & central L2 cache spine
  const regions = batch(die, 'Parallel GPU compute clusters', false, .26, .62)
  const dieGlow = batch(die, 'Active compute clusters', true)
  regions(0, -.14, 0, 3.62, .20, 2.98, 0x131d28)
  // Central L2 cache spine
  regions(0, .02, 0, .34, .12, 2.68, copper)
  for (let j = 0; j < 10; j++) {
    for (let m = 0; m < 8; m++) {
      const side = j < 5 ? -1 : 1
      const col = j < 5 ? j : j - 5
      const x = side * (.44 + col * .29), z = (m - 3.5) * .33
      const active = j === 5 && m === 3
      regions(x, .03, z, .24, .14, .27, active ? gold : (col % 2 ? 0x2d5e8c : 0x22496e))
      if (active || rand() < .24) dieGlow(x, .115, z, .16, .02, .18, active ? colors.one : 0x4cc9f0)
    }
  }
  regions.done(); dieGlow.done()

  // Stage 7: Iconic 4×4 Systolic Tensor Core Tile with A/B input rails & active MAC highlight
  const cells = batch(tile, 'Tensor core multiply-add tile', false, .32, .52)
  const cellGlow = batch(tile, 'Active multiply-add paths', true)
  // Dark silicon base frame
  cells(0, -.16, 0, 3.7, .16, 3.7, 0x121c27)
  // Left input A vector rail (cyan) & top weight B vector rail (gold)
  for (let k = 0; k < 4; k++) {
    const pos = (k - 1.5) * .72
    cells(-1.66, .02, pos, .28, .18, .54, 0x1e4d6b)
    cellGlow(-1.66, .13, pos, .18, .025, .40, k === 1 ? cyan : 0x3b8fb8)
    cells(pos, .02, -1.66, .54, .18, .28, 0x5c3e1d)
    cellGlow(pos, .13, -1.66, .40, .025, .18, k === 1 ? gold : 0xb87b35)
  }
  for (let i = 0; i < 16; i++) {
    const row = Math.floor(i / 4), col = i % 4
    const x = (col - 1.5) * .72, z = (row - 1.5) * .72
    const active = i === 5
    cells(x, .02, z, .62, .24, .62, active ? 0x6b4b1e : (row === 1 || col === 1 ? 0x294d6e : slate))
    cells(x, .17, z, .44, .06, .44, active ? gold : copper)
    if (active) cellGlow(x, .22, z, .36, .035, .36, colors.one)
    else if (row === 1) cellGlow(x, .15, z, .58, .02, .05, cyan)
    else if (col === 1) cellGlow(x, .15, z, .05, .02, .58, gold)
  }
  cells.done(); cellGlow.done()

  // Stage 8: Iconic 4-Bit Ripple-Carry Adder with elevated golden carry bridge & animated carry pulse
  const chain = batch(adder, 'Four-bit ripple-carry adder', false, .36, .45)
  const chainGlow = batch(adder, 'Carry & sum signals', true)
  chain(0, -.20, 0, 4.1, .14, 2.35, 0x111c28)
  const aBits = [0, 1, 0, 1], bBits = [0, 0, 1, 1], sBits = [1, 0, 0, 0]
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * .96
    // Distinct beveled adder tower
    chain(x, .04, 0, .66, .34, .92, blue)
    chain(x, .24, 0, .52, .06, .74, slate)
    // Operand A & B input pillars at top (-z)
    chain(x - .16, .06, -.82, .20, .24, .34, aBits[i] ? gold : dark)
    chainGlow(x - .16, .20, -.82, .14, .03, .22, aBits[i] ? colors.one : 0x456078)
    chain(x + .16, .06, -.82, .20, .24, .34, bBits[i] ? gold : dark)
    chainGlow(x + .16, .20, -.82, .14, .03, .22, bBits[i] ? colors.one : 0x456078)
    // Sum output pillar at bottom (+z)
    chain(x, .06, .84, .32, .26, .34, sBits[i] ? 0x1a5c54 : dark)
    chainGlow(x, .21, .84, .22, .035, .22, sBits[i] ? 0x5ef0c2 : 0x456078)
    // Elevated golden carry bridge linking right-to-left (C1, C2, C3)
    if (i > 0) {
      chain(x - .48, .28, 0, .34, .09, .16, copper)
      chainGlow(x - .48, .35, 0, .30, .03, .08, colors.one)
    }
  }
  chain.done(); chainGlow.done()
  const carryOrb = mesh(adder, new T.SphereGeometry(.11, 14, 10),
    new T.MeshBasicMaterial({ color: colors.one, toneMapped: false }), 'Carry pulse', 1.4, .42, 0)

  // Stage 9: Iconic 3D CMOS NAND + NOT Logic Gate (distinct silhouette, no waffle clutter!)
  const gateBase = plate(gateStage, 0, -.22, 0, 4.15, .16, 2.45, 0x121d2a, .04, .42, .45)
  gateBase.userData.label = 'Silicon gate substrate'
  // NAND D-shaped body extruded cleanly
  const nandShape = new T.Shape()
  nandShape.moveTo(-.55, -.52)
  nandShape.lineTo(.05, -.52)
  nandShape.absarc(.05, 0, .52, -Math.PI / 2, Math.PI / 2, false)
  nandShape.lineTo(-.55, .52)
  nandShape.closePath()
  const nandGeo = new T.ExtrudeGeometry(nandShape, { depth: .34, bevelEnabled: true, bevelThickness: .03, bevelSize: .025, bevelSegments: 2 })
  nandGeo.rotateX(-Math.PI / 2)
  mesh(gateStage, nandGeo, material(0x235584, .32, .45), 'NAND gate (1 & 1 → 0)', -.65, -.12, 0)
  // NAND inversion bubble
  mesh(gateStage, new T.SphereGeometry(.14, 18, 12), material(terracotta, .28, .35), 'Inversion bubble', .06, .06, 0)
  // NOT triangular inverter body
  const notShape = new T.Shape()
  notShape.moveTo(-.36, -.44)
  notShape.lineTo(.42, 0)
  notShape.lineTo(-.36, .44)
  notShape.closePath()
  const notGeo = new T.ExtrudeGeometry(notShape, { depth: .34, bevelEnabled: true, bevelThickness: .03, bevelSize: .025, bevelSegments: 2 })
  notGeo.rotateX(-Math.PI / 2)
  mesh(gateStage, notGeo, material(0x2a6660, .32, .45), 'NOT gate (0 → 1)', 1.02, -.12, 0)
  mesh(gateStage, new T.SphereGeometry(.12, 18, 12), material(gold, .28, .45), 'NOT output bubble', 1.56, .06, 0)
  // Copper traces & glowing signal rails for NAND + NOT
  const gateWires = batch(gateStage, 'Copper gate interconnects', false, .28, .72)
  const gateSig = batch(gateStage, 'Logic signal levels', true)
  // Two high inputs (1, 1) entering NAND
  for (const z of [-.28, .28]) {
    gateWires(-1.60, -.04, z, .82, .08, .12, copper)
    gateSig(-1.60, .02, z, .78, .03, .06, colors.one)
    // Vertical vias at perimeter
    gateWires(-1.92, .12, z, .14, .42, .14, gold)
  }
  // Intermediate LOW wire (NAND output = 0)
  gateWires(.44, -.04, 0, .52, .07, .10, 0x475e75)
  // Final HIGH output wire (NOT output = 1)
  gateWires(1.88, -.04, 0, .52, .08, .12, copper)
  gateSig(1.88, .02, 0, .50, .03, .06, 0x5ef0c2)
  gateWires(2.04, .12, 0, .14, .42, .14, gold)
  gateWires.done(); gateSig.done()

  // Stage 10: Hero FinFET Transistor with copper source/drain contacts + drifting electrons
  const device = buildFin(fin)
  device.root.scale.setScalar(1.72)
  for (const sign of [-1, 1]) {
    plate(fin, sign * 1.07, .82, 0, .42, .38, .42, copper, .025, .24, .78)
      .userData.label = sign === -1 ? 'Source copper contact' : 'Drain copper contact'
  }
  const charge = new T.MeshBasicMaterial({ color: colors.electron, toneMapped: false, depthTest: false })
  const carriers = Array.from({ length: 14 }, () => mesh(fin, new T.SphereGeometry(.042, 10, 8), charge, 'Electron'))

  // Dedicated Stage for 18.12: Iconic 8-Bit Flip-Flop Register with yellow clock bus
  const regBatch = batch(registerStage, '8-bit register (00001000 = 8)', false, .35, .48)
  const regGlow = batch(registerStage, 'Stored bit lights & clock bus', true)
  regBatch(0, -.18, 0, 4.28, .16, 1.88, 0x111d2b)
  // Yellow clock bus bar across front
  regBatch(0, -.04, .74, 3.96, .08, .14, 0x6b5620)
  regGlow(0, .02, .74, 3.90, .03, .06, colors.clock)
  for (let i = 0; i < 8; i++) {
    const x = (i - 3.5) * .48
    const isOne = i === 4 // 00001000 (bit worth 8)
    regBatch(x, .08, -.08, .40, .32, 1.06, isOne ? 0x1d4f57 : slate)
    regBatch(x, .02, .56, .06, .08, .32, copper)
    regGlow(x, .27, -.08, .28, .04, .68, isOne ? colors.one : 0x3b536b)
    regGlow(x, .06, .56, .04, .03, .28, colors.clock)
  }
  regBatch.done(); regGlow.done()

  const allGroups = [...stages, registerStage]
  const mats = allGroups.map(g => {
    const set = new Set()
    g.traverse(o => { if (o.material && o.material.isMeshStandardMaterial && g !== phone.phone) set.add(o.material) })
    for (const m of set) m.transparent = true
    return Array.from(set)
  })
  const scales = [.88, .92, .68, .95, .96, .92, .94, .96, .96, .96, .98]
  const tilts = [.015, .26, .48, .18, .68, .76, .88, .78, .66, .58, .40]
  const info = { unit: '', distance: 8, metres: .044 }

  return function travel(f, depth, prompt, reply = '', end = 0, send = 1, stored = true) {
    const { mobile, orbit, clock, reduced } = f
    const showRegister = !!(final && f.i === 11)
    const n = Math.floor(depth), a = depth - n
    const angle = showRegister ? .56 : mix(tilts[n], tilts[n + 1] ?? 0, a)
    camera.position.set(0, 0, 8)
    camera.lookAt(0, 0, 0)
    camera.zoom = mobile ? Math.min(.58, camera.aspect * 1.14) : .94

    for (let j = 0; j < stages.length; j++) {
      const o = stages[j], delta = depth - j
      o.visible = !showRegister && delta > -.86 && delta < .73
      if (!o.visible) continue
      const opacity = delta < 0 ? ramp(-.86, -.3, delta) : 1 - ramp(.18, .67, delta)
      for (const m of mats[j]) m.opacity = opacity
      if (reduced) {
        o.scale.setScalar(scales[j])
        o.position.set(0, 0, 0)
        o.rotation.set(angle - orbit.y * .012, (j === 0 ? -.12 : .42) + orbit.x * .012, -.035, 'XYZ')
      } else {
        o.scale.setScalar(scales[j] * Math.pow(delta > 0 ? 3.2 : 4.4, delta))
        o.rotation.set(angle - orbit.y * .012, (j === 0 ? -.12 : .42) + orbit.x * .012 + delta * .22, -.035, 'XYZ')
        o.position.set(0, 0, delta > 0 ? -delta * 2.2 : delta + 1.3)
        if (delta === 0) o.position.z = 0
      }
    }
    if (!reduced && !showRegister && n < 10 && a > 0) stages[n + 1].position.z = 1.3 * (1 - a)

    // Dedicated register stage for beat 18.12 ("Keep the result")
    registerStage.visible = showRegister
    if (showRegister) {
      const enter = reduced ? 1 : mix(.75, 1, ramp(0, .25, f.p))
      for (const m of mats[11]) m.opacity = enter
      registerStage.scale.setScalar(.96)
      registerStage.position.set(0, -.05, 0)
      registerStage.rotation.set(angle - orbit.y * .012, .26 + orbit.x * .012, -.02, 'XYZ')
    }

    phone.paint(prompt, send, clock, reply, end || ramp(.1, .64, depth))
    roof.position.y = 1.14 + 3 * ramp(1.65, 2.05, depth)
    roof.visible = depth < 1.94
    drawer.position.z = ramp(2.72, 3.28, depth) * .96
    lid.position.y = .30 + 2.1 * ramp(4.67, 5.07, depth)
    lid.visible = depth < 4.91
    weights.visible = stored
    carryOrb.position.x = 1.44 - ((clock * .75) % 1) * 2.88
    for (let j = 0; j < sparks.length; j++) curve.getPointAt((j * .118 + clock * .18) % 1, sparks[j].position)
    for (let j = 0; j < carriers.length; j++) {
      carriers[j].visible = depth > 9.6
      carriers[j].position.set(-1.35 + 2.7 * ((clock * .45 + j / 14) % 1), .56, .20)
    }
    sandGroup.visible = end > 0
    if (sandGroup.visible && sand) sand(3.25 + end * 1.68, clock, orbit.x / 30)
    info.unit = end > .5 ? 'Hand · 15 cm' : showRegister ? 'Register · 8 bits' : units[Math.round(depth)]
    return info
  }
}
