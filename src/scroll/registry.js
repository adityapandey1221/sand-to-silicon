// Single ordered section registry for From Sand to Paris.
// Keeps section ordering, module paths, deep-link aliases, and hero asset paths in one place.

const modules = import.meta.glob('./{hook,electric,bits,wafer,carriers,transistor,logic,adders,memory,cpu,chip,software,tokens,vectors,training,reading,picking,network,finale}.js')

export const SECTIONS = Object.freeze([
  { id: '01', chapter: 1, name: 'hook', module: './hook.js', kind: '3d' },
  { id: '02', chapter: 2, name: 'electricity', module: './electric.js', kind: '3d' },
  { id: '03', chapter: 3, name: 'bits', module: './bits.js', kind: '3d' },
  { id: '04', chapter: 4, name: 'wafer', module: './wafer.js', kind: '3d', heroDir: '/hero/04' },
  { id: '05', chapter: 5, name: 'carriers', module: './carriers.js', kind: '3d' },
  { id: '06', chapter: 6, name: 'transistor', module: './transistor.js', kind: '3d', heroDir: '/hero/06' },
  { id: '07', chapter: 7, name: 'logic', module: './logic.js', kind: '2d' },
  { id: '08', chapter: 8, name: 'adders', module: './adders.js', kind: '2d' },
  { id: '09', chapter: 9, name: 'memory', module: './memory.js', kind: '2d' },
  { id: '10', chapter: 10, name: 'cpu', module: './cpu.js', kind: '2d' },
  { id: '11', chapter: 11, name: 'chip', module: './chip.js', kind: 'hybrid', heroDir: '/hero/11' },
  { id: '12', chapter: 12, name: 'software', module: './software.js', kind: '2d' },
  { id: '13', chapter: 13, name: 'tokens', module: './tokens.js', kind: '2d' },
  { id: '14', chapter: 14, name: 'vectors', module: './vectors.js', kind: '2d' },
  { id: '15', chapter: 15, name: 'training', module: './training.js', kind: '2d' },
  { id: '16a', chapter: 16, name: 'reading', module: './reading.js', kind: '2d' },
  { id: '16b', chapter: 17, name: 'picking', module: './picking.js', kind: '2d' },
  { id: '17', chapter: 18, name: 'network', module: './network.js', kind: 'hybrid', heroDir: '/hero/17' },
  { id: '18', chapter: 19, name: 'finale', module: './finale.js', kind: 'hybrid', heroDir: '/hero/18' },
].map(Object.freeze))

export function sectionByChapter(chapter) {
  return SECTIONS[chapter - 1]
}

export function findSection(query) {
  if (!query) return undefined
  const key = String(query).trim().toLowerCase().replace(/^#/, '')
  const stripped = key.replace(/^0+/, '')
  return SECTIONS.find(s =>
    s.name === key ||
    s.id.toLowerCase() === key ||
    s.id.toLowerCase().replace(/^0+/, '') === stripped ||
    String(s.chapter) === stripped
  )
}

export async function loadSectionModule(chapter) {
  const entry = sectionByChapter(chapter)
  if (!entry || !modules[entry.module]) throw new Error('Unknown section chapter ' + chapter)
  return modules[entry.module]()
}
