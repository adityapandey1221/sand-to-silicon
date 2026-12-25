import { diagram, ink } from './diagram.js'
import { level, beat, bit, bits, byteStrip, card, carryStep, clamp, control, dark, edge, foot, group, instruction, instructionFor, listeners, locator, panel, path, ripple, slider, title, toggleText, wordHex } from './circuit-study.js'

const names = ['add', 'a0', 'a1', 'a0']
const meanings = ['operation · ADD', 'rd · write x10', 'rs1 · read x11', 'rs2 · read x10']
const patterns = ['0000000 · 000 · 0110011', '01010', '01011', '01010']
const appNames = ['Chat', 'Music', 'Maps']
const appColors = [ink.blue, ink.pink, ink.green]
const cpuSlices = [0, 1, 0, 2, 1, 0]
const question = 'What is the capital of France?'
const addWord = 0x00A58533
const retWord = 0x00008067
const compileSteps = ['Preprocess', 'Parse', 'Optimize', 'Generate']

function rawInstruction(d, f, s) {
  const dest = s.dest ?? (f.p > .28 && f.p < .59 ? 11 : 10)
  const mask = bits(dest, 5)
  title(d, 'One bit, a different destination', 'Change the five destination bits and watch the write port.')
  byteStrip(d, 122, 182, instructionFor(dest), 0, 168)
  d.text(wordHex(instructionFor(dest)), 450, 329, 40, ink.light)
  const from = 300, to = 615
  card(d, 133, 388, 202, 120, 'rd field', mask, ink.pink)
  card(d, 568, 388, 199, 120, 'Write port', `x${dest}`, ink.pink)
  path(d, [from + 35, 448, to - 47, 448], ink.pink, beat(f, .2, .75), 7)
  foot(d, dest === 10 ? 'The checked ADD writes register x10' : `Edited ADD sends the answer to register x${dest}`, ink.accent)
}

function assembly(d, f, s) {
  const focus = s.name ?? Math.min(3, Math.floor(f.p * 4))
  title(d, 'Give the fields names', 'Assembly uses a short name for each operation and register.')
  for (let i = 0; i < 4; i++) {
    const color = i === 0 ? ink.clock : i === 1 ? ink.pink : ink.electron
    const x = 101 + i * 180
    d.box(x, 209, 158, 116, focus === i ? '#243244' : panel, focus === i ? color : edge, 16, 3)
    d.text(names[i], x + 79, 266, 48, focus === i ? color : ink.light)
    if (focus === i) {
      d.line(x + 79, 325, x + 79, 372, color, 5)
      d.line(Math.min(x + 79, 450), 372, Math.max(x + 79, 450), 372, color, 5)
    }
  }
  d.text(meanings[focus], 450, 423, 36, ink.light)
  d.text(patterns[focus], 450, 478, 35, focus === 1 ? ink.pink : ink.electron)
  foot(d, instruction.assembly, ink.accent)
}

function plus(d, f, s) {
  title(d, 'Read the same plus sign', 'Python and unsigned C are two separate source examples.')
  const trace = s.trace ?? f.p > .45
  card(d, 69, 182, 344, 112, 'Python example', 'x = a + b', ink.green)
  card(d, 487, 182, 344, 112, 'C · unsigned integers', 'x = a + b;', ink.blue)
  path(d, [659, 294, 659, 321, 568, 321, 568, 350], trace ? ink.blue : edge, trace ? beat(f, .28, .88) : null, 5)
  path(d, [568, 441, 568, 471], trace ? ink.blue : edge, trace ? beat(f, .45, .9) : null, 5)
  d.box(327, 350, 481, 91, panel, trace ? ink.blue : edge, 15)
  d.text('add a0, a1, a0', 568, 396, 38, trace ? ink.light : ink.muted)
  d.box(327, 471, 481, 91, panel, trace ? ink.blue : edge, 15)
  d.text(instruction.word, 568, 518, 36, trace ? ink.blue : ink.muted)
  d.text('Separate integer rules', 240, 342, 26, ink.muted)
  foot(d, 'The blue path follows C into RV32I', ink.blue)
}

function compile(d, f, s) {
  const step = s.compile ?? Math.min(3, Math.floor(f.p * 4.15))
  title(d, 'Compile one unsigned sum', 'The compiler turns the C function into a target instruction.')
  for (let i = 0; i < 4; i++) {
    const x = 68 + i * 193
    d.box(x, 166, 181, 59, panel, i === step ? ink.one : edge, 12)
    d.text(compileSteps[i], x + 90, 196, 26, i === step ? ink.accent : ink.muted)
  }
  if (step === 0) {
    d.box(106, 260, 688, 275, panel, edge, 17)
    d.text('unsigned sum(unsigned a, unsigned b) {', 145, 309, 29, ink.light, 'left')
    d.text('unsigned x;', 181, 361, 30, ink.muted, 'left')
    d.text('x = a + b;', 181, 413, 34, ink.accent, 'left')
    d.text('return x;  }', 181, 466, 30, ink.light, 'left')
  } else if (step === 1) {
    card(d, 365, 254, 170, 95, 'Operator', '+', ink.accent)
    d.wire([450, 349, 450, 389, 264, 389, 264, 415], ink.blue, 4)
    d.wire([450, 389, 636, 389, 636, 415], ink.blue, 4)
    card(d, 147, 415, 234, 108, 'Unsigned input', 'a', ink.blue)
    card(d, 519, 415, 234, 108, 'Unsigned input', 'b', ink.blue)
  } else if (step === 2) {
    card(d, 113, 268, 674, 109, 'Typed operation · 32 bits', 'sum = unsigned add(a, b)', ink.blue)
    card(d, 221, 417, 459, 111, 'Return the sum directly', 'return sum', ink.accent)
  } else {
    card(d, 113, 268, 674, 109, 'RV32I instruction', instruction.assembly, ink.blue)
    card(d, 221, 417, 459, 111, 'Separate return', 'ret', ink.accent)
  }
  foot(d, step === 3 ? 'The result can stay in register a0' : step === 2 ? 'The compiler removes the separate local temporary' : step === 1 ? 'The tree gives plus its two operands' : 'Prepare the source before parsing', ink.accent)
}

function link(d, f, s) {
  const step = s.link ?? Math.min(2, Math.floor(f.p * 3.12))
  title(d, 'Make the program runnable', 'Assembly becomes bytes that a loader maps into memory.')
  card(d, 90, 166, 217, 102, 'Caller', 'call sum', step >= 1 ? ink.one : edge)
  card(d, 578, 166, 234, 102, 'Function', 'sum', ink.blue)
  path(d, [307, 219, 578, 219], step >= 1 ? ink.one : edge, beat(f, .13, .68), 6)
  d.text(step === 0 ? 'Object bytes' : step === 1 ? 'Linked call target' : 'Mapped example · first instruction', 450, 314, 29, ink.light)
  byteStrip(d, 119, 353, addWord, 0, 169, step >= 2)
  d.box(143, 498, 614, 57, panel, edge, 11)
  d.text(`RET · 67  80  00  00 · ${wordHex(retWord)}`, 450, 526, 30, ink.muted)
  foot(d, step === 2 ? 'The caller can enter at byte address 0x1000' : 'Link and load shown as teaching steps', ink.accent)
}

function exactReplay(d, f, s) {
  const mode = s.replayView ?? (f.p < .24 ? 0 : f.p < .49 ? 1 : 2)
  const a = s.flip ?? f.p > .71 ? 5 : 4
  if (mode === 0) {
    title(d, 'Return to the exact instruction', 'The cached bytes come from address 0x1000.')
    byteStrip(d, 120, 236, addWord, 0, 168)
    card(d, 253, 389, 394, 118, 'Instruction register', instruction.word, ink.blue)
    foot(d, instruction.assembly, ink.accent)
  } else if (mode === 1) {
    title(d, 'Read the two registers', 'The operand slots receive three and five.')
    card(d, 104, 216, 268, 117, 'rs1 · x11', '3', ink.electron)
    card(d, 528, 216, 268, 117, 'rs2 · x10', '5', ink.electron)
    d.arrow(239, 333, 239, 435, ink.electron, 5)
    d.arrow(661, 333, 661, 435, ink.electron, 5)
    d.text('Operand A', 239, 481, 33, ink.light)
    d.text('Operand B', 661, 481, 33, ink.light)
    foot(d, 'Register x10 already holds five', ink.accent)
  } else {
    title(d, 'Change the wire worth one', 'For the replay, the demonstration bus starts at four.')
    ripple(d, 3, a, a === 5 ? 0 : 4, 0, true)
    if (a === 5) {
      d.glow(679, 280, 64, ink.accent)
      d.box(638, 244, 82, 77, null, ink.accent, 14, 4)
    }
    foot(d, `Staged low bus · ${bits(a)} · ${a === 5 ? 'ones wire high' : 'ones wire low'}`, ink.accent)
  }
}

function mos(d, x, y, on, kind, label) {
  const color = kind === 'N' ? ink.electron : ink.pink
  d.dot(x, y - 27, 5, color)
  d.dot(x, y + 27, 5, color)
  d.line(x, y + 27, x - (on ? 0 : 18), y - (on ? 27 : 15), on ? color : ink.zero, 5)
  d.line(x - 24, y, x - 48, y, color, 4)
  d.text(label, x + 39, y, 27, color)
}

function transistor(d, f, s) {
  const gate = s.gate ?? beat(f, .19, .73)
  const on = gate > .48
  const charged = on ? 1 - clamp((gate - .48) * 2.8) : 1
  const y = charged > .42 ? 1 : 0
  const c1 = 1 - y
  const zoom = s.zoom ?? beat(f, .24, .47) * (1 - beat(f, .6, .84))
  title(d, 'Enter the first carry gate', 'AND here is a NAND followed by an inverter.')
  d.text('High rail', 277, 170, 27, ink.accent)
  d.line(154, 200, 401, 200, ink.one, 5)
  d.wire([190, 200, 190, 224], ink.one, 4)
  d.wire([353, 200, 353, 224], ink.one, 4)
  mos(d, 190, 251, false, 'P', 'A')
  mos(d, 353, 251, !on, 'P', 'B')
  d.wire([190, 278, 190, 315, 353, 315, 353, 278], level(y), 5)
  const nx = 275
  d.line(nx, 315, nx, 346, level(y), 5)
  mos(d, nx, 373, on, 'N', 'B')
  d.line(nx, 400, nx, 432, on ? ink.electron : ink.zero, 5)
  mos(d, nx, 459, true, 'N', 'A')
  d.line(nx, 486, nx, 521, ink.electron, 5)
  d.line(153, 522, 402, 522, ink.zero, 5)
  d.text('Low rail', 275, 554, 27, ink.muted)
  if (on) {
    const progress = beat(f, .31, .79)
    for (let i = 0; i < 4; i++) d.dot(nx, 520 - 199 * ((i * .19 + progress) % 1), 5, '#f1ffff')
  }
  d.dot(nx, 315, 8, level(y))
  path(d, [353, 315, 555, 315], level(y), beat(f, .36, .83), 6)
  bit(d, 489, 267, y, 48)
  d.text('Y', 489, 222, 31, ink.light)
  d.box(555, 281, 135, 68, panel, level(c1), 17)
  d.text('NOT', 622, 315, 29, ink.light)
  path(d, [690, 315, 767, 315], level(c1), beat(f, .66, .95), 6)
  bit(d, 795, 315, c1, 52)
  d.text('C1', 795, 255, 32, ink.light)
  if (zoom > .02) {
    d.save()
    d.globalAlpha = zoom
    d.box(460, 392, 358, 165, '#0e2a35', ink.electron, 18, 3)
    d.box(480, 486, 317, 51, '#27424b', edge, 7)
    d.box(490, 476, 70, 33, '#1d5c60', ink.n, 6)
    d.box(716, 476, 70, 33, '#1d5c60', ink.n, 6)
    d.box(580, 442, 116, 35, '#773b2f', ink.gate, 5)
    d.line(569, 480, 705, 480, ink.oxide, 4)
    if (on) {
      d.line(560, 492, 716, 492, ink.electron, 4)
      for (let i = 0; i < 5; i++) d.dot(560 + 150 * ((i * .2 + gate) % 1), 492, 4, '#f1ffff')
      d.arrow(590, 523, 681, 523, ink.electron, 3)
    }
    d.text('Upper N switch', 638, 417, 27, ink.light)
    d.restore()
  }
  foot(d, on ? c1 ? 'Y falls low · the inverter drives C1 high' : 'The NAND output is discharging' : 'B is low · the NAND output holds high', c1 ? ink.accent : ink.muted)
}

function result(d, f, s) {
  const time = s.writeTime ?? f.p
  const step = carryStep(time * 25, 3.8)
  const edgePassed = time >= .77
  if (!edgePassed) {
    title(d, 'Wait for the result to settle', 'C1, C2 and C3 lead into the eights place.')
    ripple(d, 3, 5, step, 0, true)
    foot(d, step >= 4 ? 'Bus reads 8 · x10 still holds 5' : 'Carry travels before the write arrives', ink.accent)
  } else {
    title(d, 'Return to x', 'The clock edge saves the settled value.')
    card(d, 79, 242, 212, 122, 'Settled ALU', '1000', ink.one)
    card(d, 609, 242, 212, 122, 'Register x10', '8', ink.pink)
    d.box(352, 252, 197, 102, panel, ink.one, 14)
    d.text('Result select', 450, 303, 28, ink.light)
    path(d, [291, 302, 352, 302], ink.one, clamp((time - .77) * 10), 5)
    path(d, [549, 302, 609, 302], ink.pink, clamp((time - .79) * 10), 5)
    d.wire([568, 485, 679, 485, 679, 426, 815, 426], ink.clock, 5)
    d.line(679, 426, 679, 364, ink.clock, 4)
    d.text('Rising edge', 694, 529, 31, ink.clock)
    d.text('x = 8', 351, 472, 58, ink.accent)
    foot(d, 'The write happens after the carries settle', ink.clock)
  }
}

function schedule(d, f, s) {
  const slot = s.slice ?? Math.min(5, Math.floor(f.p * 6))
  const active = cpuSlices[slot]
  title(d, 'Give each app a turn', 'The operating system schedules work on this single core.')
  for (let app = 0; app < 3; app++) {
    const y = 210 + app * 91
    const color = appColors[app]
    d.box(113, y, 674, 68, panel, app === active ? color : edge, 13)
    d.text(appNames[app], 171, y + 34, 29, color)
    d.text(app === active ? 'Running' : 'Waiting', 684, y + 34, 28, app === active ? color : ink.muted)
    let count = 0
    for (let i = 0; i <= slot; i++) if (cpuSlices[i] === app) count++
    d.line(275, y + 34, 550, y + 34, edge, 5)
    d.dot(291 + count * 61, y + 34, 9, color)
  }
  for (let i = 0; i < cpuSlices.length; i++) {
    const x = 114 + i * 113
    d.box(x, 519, 106, 49, i === slot ? '#253348' : dark, appColors[cpuSlices[i]], 9, i === slot ? 4 : 2)
    d.text(appNames[cpuSlices[i]], x + 53, 544, 26, appColors[cpuSlices[i]])
  }
  foot(d, `Slice ${slot + 1} · ${appNames[active]} resumes at its bookmark`, appColors[active])
}

function protection(d, f, s) {
  const selected = s.page ?? (f.p < .5 ? 0 : 1)
  const attempt = s.probe ?? false
  title(d, 'Same address, separate maps', 'Each app’s page table maps its address to a different row.')
  const activeColor = appColors[selected]
  for (let i = 0; i < 2; i++) {
    const y = 200 + i * 173
    const color = appColors[i]
    card(d, 71, y, 225, 112, `${appNames[i]} address`, '0x4000', i === selected ? color : edge)
    card(d, 632, y, 198, 112, 'Physical row', i === 0 ? '12' : '31', i === selected ? color : edge)
    path(d, [296, y + 56, 631, y + 56], i === selected ? color : edge, i === selected ? beat(f, .17, .79) : null, 6)
    d.box(357, y + 22, 189, 68, dark, i === selected ? color : edge, 12)
    d.text('Page table', 451, y + 56, 28, ink.light)
  }
  if (attempt) {
    const y = selected === 0 ? 256 : 429, other = selected === 0 ? 429 : 256
    d.wire([546, y, 589, y, 589, other, 616, other], ink.clock, 5)
    d.line(605, other - 13, 630, other + 13, ink.clock, 5)
    d.line(605, other + 13, 630, other - 13, ink.clock, 5)
  }
  foot(d, attempt ? 'Permission check · access blocked' : `${appNames[selected]} can reach its own mapped row`, attempt ? ink.clock : activeColor)
}

const packetPath = [168, 376, 724, 376]
const requestSteps = ['App request', 'System call', 'Driver', 'Network I/O']
function send(d, f, s) {
  const progress = s.sendAt === null ? beat(f, .2, .9) : f.reduced ? 1 : clamp((f.clock - s.sendAt) / 2.4)
  title(d, 'Hand the message to the system', 'The app gives the operating system the bytes to send.')
  d.box(124, 184, 651, 119, '#18344c', ink.blue, 24)
  d.text(question, 450, 224, 35, ink.light)
  for (let i = 0; i < 3; i++) d.dot(425 + 25 * i, 265, 5, i === Math.floor(progress * 13) % 3 ? ink.light : ink.blue)
  path(d, packetPath, ink.blue, progress, 6)
  for (let i = 0; i < 4; i++) {
    const x = 65 + i * 187
    const visited = progress >= i / 3
    d.box(x, 411, 174, 85, panel, visited ? ink.blue : edge, 13)
    d.text(requestSteps[i], x + 87, 453, 26, visited ? ink.light : ink.muted)
    d.line(x + 87, 376, x + 87, 411, visited ? ink.blue : edge, 4)
  }
  d.text(progress >= 1 ? 'Send completion signaled' : 'The driver queues bytes in a network buffer', 450, 549, 29, ink.light)
  foot(d, 'Simplified send path', ink.blue)
  if (s.sendAt !== null && progress < 1 && !f.reduced) f.animate()
}

export function create(ctx) {
  return diagram(ctx, {
    html: [
      slider('dest', 'Destination', 0, 31, 10), slider('name', 'Assembly word', 0, 3, 0),
      control('plus', 'Trace plus'), control('compile', 'Next stage'), control('link', 'Follow call'),
      control('replay-view', 'Instruction / bit'), control('flip', 'Flip ones wire'),
      slider('gate', 'Gate voltage', 0, 100, 0), control('zoom', 'Inside upper switch'),
      slider('write-time', 'Carry and write edge', 0, 100, 0), slider('slice', 'Time slice', 0, 5, 0),
      control('page', 'Switch app map'), control('protect', 'Try protected row'), control('send', 'Run system call')
    ].join(''),
    setup(root, s, redraw) {
      const nodes = root.querySelectorAll('input, button')
      s.nodes = Object.fromEntries(Array.from(nodes, node => [Object.keys(node.dataset)[0], node]))
      listeners(root, redraw, {
        dest: node => { s.dest = +node.value },
        name: node => { s.name = +node.value },
        plus: node => { s.trace = !(s.trace ?? s.p > .45); toggleText(node, 'Trace plus', s.trace) },
        compile: node => { s.compile = ((s.compile ?? Math.min(3, Math.floor(s.p * 4.15))) + 1) % 4; node.textContent = compileSteps[s.compile] },
        link: () => { s.link = ((s.link ?? Math.min(2, Math.floor(s.p * 3.12))) + 1) % 3 },
        'replay-view': () => { s.replayView = (s.replayView ?? (s.p < .24 ? 0 : s.p < .49 ? 1 : 2)) === 2 ? 0 : 2 },
        flip: () => { s.flip = !(s.flip ?? s.p > .71); s.replayView = 2 },
        gate: node => { s.gate = +node.value / 100 },
        zoom: node => { s.zoom = s.zoom === 1 ? 0 : 1; toggleText(node, 'Inside upper switch', s.zoom) },
        'write-time': node => { s.writeTime = +node.value / 100 },
        slice: node => { s.slice = +node.value },
        page: () => { s.page = 1 - (s.page ?? (s.p < .5 ? 0 : 1)); s.probe = false },
        protect: node => { s.probe = !s.probe; toggleText(node, 'Try protected row', s.probe) },
        send: () => { s.sendAt = s.clock }
      })
    },
    reset(s) {
      Object.assign(s, { p: 0, clock: 0, dest: null, name: null, trace: null, compile: null, link: null, replayView: null, flip: null, gate: null, zoom: null, writeTime: null, slice: null, page: null, probe: null, sendAt: null })
      s.nodes.dest.value = 10
      s.nodes.name.value = 0
      s.nodes.gate.value = 0
      s.nodes.writeTime.value = 0
      s.nodes.slice.value = 0
      s.nodes.compile.textContent = 'Next stage'
      toggleText(s.nodes.plus, 'Trace plus', false)
      toggleText(s.nodes.zoom, 'Inside upper switch', false)
      toggleText(s.nodes.protect, 'Try protected row', false)
    },
    draw(d, s, f) {
      const { i, p, clock } = f
      s.p = p
      s.clock = clock
      locator(d, i === 7 && (s.writeTime ?? p) >= .77 ? 'x = 8' : 'x = a + b')
      f.unit(i === 0 || i === 4 || i === 10 ? '1 byte · diagram' : i === 5 || i === 7 ? '4 bits · diagram' : i === 8 ? '1 time slice · diagram' : i === 9 ? '1 page · diagram' : i === 6 ? '1 gate · diagram' : '1 instruction · diagram')
      group(f, i === 0, ['dest-wrap'])
      group(f, i === 1, ['name-wrap'])
      group(f, i === 2, ['plus'])
      group(f, i === 3, ['compile'])
      group(f, i === 4, ['link'])
      group(f, i === 5, ['replay-view', 'flip'])
      group(f, i === 6, ['gate-wrap', 'zoom'])
      group(f, i === 7, ['write-time-wrap'])
      group(f, i === 8, ['slice-wrap'])
      group(f, i === 9, ['page', 'protect'])
      group(f, i === 10, ['send'])
      if (i === 0) rawInstruction(d, f, s)
      else if (i === 1) assembly(d, f, s)
      else if (i === 2) plus(d, f, s)
      else if (i === 3) compile(d, f, s)
      else if (i === 4) link(d, f, s)
      else if (i === 5) exactReplay(d, f, s)
      else if (i === 6) transistor(d, f, s)
      else if (i === 7) result(d, f, s)
      else if (i === 8) schedule(d, f, s)
      else if (i === 9) protection(d, f, s)
      else send(d, f, s)
    }
  })
}
