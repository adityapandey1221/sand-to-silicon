export const seed = 130571
export const shots = {
  quartz: {chapter:1, seconds:83, locks:[
    [0,'sand',-17,14,6.2],[2,'pile',-10,21,5.87],[9,'grain',25,12,2.18],
    [13,'furnace',-17,15,7.26],[19,'tap',-43,16,7.24],
    [23,'column',-9,14,7.13],[31,'outlet',11,14,6.83],
    [35,'reactor',18,15,6.82],[44,'rods',-15,11,6.22],
    [48,'crucible',-28,25,6.35],[56,'seed',12,14,6.55],
    [60,'ingot',26,10,6.85],[69,'saw',23,20,5.4],
    [73,'slices',33,16,6.28],[81,'mirror',35,31,3.81],[83,'crystal',37,26,3.45]
  ]},
  style: {chapter:2, seconds:16, locks:[
    [0,'wafer',35,31,4.8],[4,'pattern',-26,13,3.7],
    [8,'routing',0,87,4.2],[13,'fin',-38,24,3.5],[16,'section',-31,29,3.65]
  ]},
  stack: {chapter:4, seconds:8, locks:[
    [0,'compact',35,31,4.8],[4,'explode',12,9,3.9],[8,'layers',-26,13,3.7]
  ]}
}
// Narrative locks share the original clocks where we revisit a physical model.
shots.journey={chapter:0,seconds:276,locks:[
 [0,'ask'],[7,'question'],[11,'network'],[17,'receive'],[22,'pieces'],[29,'ids'],[34,'lookup'],[41,'values'],
 [48,'clues'],[55,'mix'],[61,'parallel'],[65,'memory'],[68,'processor'],[72,'wires'],[80,'switch'],
 ...shots.quartz.locks.map(([t,key])=>[82+t,'make-'+key]),
 ...shots.style.locks.slice(1).map(([t,key])=>[165+t,'chip-'+key]),
 [185,'low'],[192,'high'],[199,'ones'],[207,'carry'],[213,'products'],[222,'sum'],[228,'scores'],[235,'chances'],
 [241,'tickets'],[249,'sample'],[254,'stream'],[261,'screen'],[265,'word'],[276,'answer']
]}
export function settings(query) {
  const q = new URLSearchParams(query)
  const name = q.get('scene') || (q.has('chapter')&&Object.keys(shots).find(k=>shots[k].chapter===Number(q.get('chapter'))))
  if ((q.has('chapter')||q.has('scene')) && !Object.hasOwn(shots,name)) throw Error('Available tests are the journey, chapter 1 (quartz), 2 (style) and 4 (stack).')
  const number = (key,base,lo,hi)=>Math.max(lo,Math.min(hi,Number(q.get(key))||base))
  const single=name||Object.keys(shots).find(k=>shots[k].locks.some(l=>l[1]===q.get('view')))
  const tests=single?[single]:q.get('bench')==='1'?['quartz','style','stack']:q.has('t')?['quartz']:['journey']
  return {tests,seed, preset:q.get('preset')||'native',
    scale:number('scale',1,.1,2),samples:Math.floor(number('samples',0,0,3000)),bench:q.get('bench')==='1'}
}
export function random() {
  let n=seed
  return ()=> ((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
}
