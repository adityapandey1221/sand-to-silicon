import timeline from './timeline.json' with {type:'json'}
import {count} from './release.js'
export const chapters=timeline.chapters.slice(0,count),beats=timeline.beats.filter(b=>b.ch<=count)
export const total=beats.at(-1).end
export const clamp=(t,a=0,b=1)=>Math.min(Math.max(t,a),b)
export function pose(seconds){
  const time=clamp(seconds,0,total)
  const beat=beats.find(b=>time<b.end)??beats.at(-1)
  const chapter=chapters[beat.ch-1]
  return {time,beat,chapter,p:(time-beat.start)/(beat.end-beat.start),i:beat.i,t:time-chapter.start}
}
export function scaleBar(height,fov,zoom,{metres,distance,unit}){
  if(unit)return [64,unit]
  const step=2*distance*Math.tan(fov*Math.PI/360)*metres/(zoom*height)
  const pow=10**Math.floor(Math.log10(step*72))
  const length=[1,2,5,10].map(n=>n*pow).find(n=>n>=step*40)
  const [factor,suffix]=[[1,'m'],[1e-2,'cm'],[1e-3,'mm'],[1e-6,'µm'],[1e-9,'nm'],[1e-12,'pm']].find(([n])=>length>=n*.999)??[1e-12,'pm']
  return [length/step,Number((length/factor).toPrecision(3))+' '+suffix]
}
