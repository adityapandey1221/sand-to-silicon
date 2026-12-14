export const seed = 130571
export const shots = {
  style: {chapter:2, seconds:16, locks:[
    [0,'wafer',35,31,4.8],[4,'pattern',-26,13,3.7],
    [8,'routing',0,87,4.2],[13,'fin',-38,24,3.5],[16,'section',-31,29,3.65]
  ]},
  stack: {chapter:4, seconds:8, locks:[
    [0,'compact',35,31,4.8],[4,'explode',12,9,3.9],[8,'layers',-26,13,3.7]
  ]}
}
export function settings(query) {
  const q = new URLSearchParams(query)
  const name = q.get('scene') || Object.keys(shots).find(k=>shots[k].chapter===Number(q.get('chapter')))
  if ((q.has('chapter')||q.has('scene')) && !shots[name]) throw Error('Available tests are chapter 2 (style) and 4 (stack).')
  const number = (key,base,lo,hi)=>Math.max(lo,Math.min(hi,Number(q.get(key))||base))
  return {tests:name?[name]:['style','stack'], seed, preset:q.get('preset')||'native',
    scale:number('scale',1,.1,2),samples:Math.floor(number('samples',0,0,3000)),bench:q.get('bench')==='1'}
}
export function random() {
  let n=seed
  return ()=> ((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
}
