import {shots} from './views.js'

const frame=()=>new Promise(resolve=>requestAnimationFrame(()=>resolve(performance.now())))
const round=x=>Math.round(x*1000)/1000
export function stats(samples){
  const s=[...samples].sort((a,b)=>a-b)
  const p=q=>round(s[Math.ceil(q*s.length)-1])
  return {frames:s.length,avgFps:round(1000*s.length/s.reduce((a,b)=>a+b,0)),
    p50:p(.5),p95:p(.95),p99:p(.99),worst:p(1),
    over16_7:s.filter(x=>x>16.7).length,over33_3:s.filter(x=>x>33.3).length}
}

// The entire scene is one forward pass. Never attribute shared work to a
// separate pass, or substitute a CPU measurement for a missing GPU timer.
function timer(gl){
  const ext=gl.getExtension('EXT_disjoint_timer_query_webgl2')
  const pending=[], times=[]
  let invalid=false
  function poll(){
    if(!ext)return
    const disjoint=gl.getParameter(ext.GPU_DISJOINT_EXT)
    if(disjoint)invalid=true
    while(pending.length){
      const q=pending[0]
      if(!disjoint&&!gl.getQueryParameter(q,gl.QUERY_RESULT_AVAILABLE))break
      if(!disjoint)times.push(gl.getQueryParameter(q,gl.QUERY_RESULT)/1e6)
      gl.deleteQuery(pending.shift())
    }
  }
  return {
    start(){
      if(!ext)return
      poll()
      const q=gl.createQuery()
      pending.push(q)
      gl.beginQuery(ext.TIME_ELAPSED_EXT,q)
    },
    end(){if(ext)gl.endQuery(ext.TIME_ELAPSED_EXT)},
    async results(){
      for(let i=0;i<90&&pending.length;i++){await frame();poll()}
      pending.forEach(q=>gl.deleteQuery(q))
      return {available:!!ext,disjoint:invalid,main:!invalid&&times.length?stats(times):null,
        shadows:null,ao:null,bloom:null,volumetrics:null,post:null}
    }
  }
}

export async function benchmark(renderer,options,load,progress,paths=shots){
  const gl=renderer.getContext()
  const report={...options,browser:navigator.userAgent,devicePixelRatio,chapters:[]}
  for(const name of options.tests){
    const {seconds,chapter}=paths[name]
    const count=Math.max(2,options.samples||seconds*60)
    const resolution=[],samples=[],cost=[],slowFrames=[]
    const start=performance.now()
    // Duration and clip planes belong to this scene only.
    const loaded=await load(name)
    const {draw,compileMs,textureBytes,dispose,loadStart=start}=loaded
    const loadMs=loaded.loadMs??performance.now()-loadStart
    for(let i=0;i<=8;i++){draw(seconds*i/8);await frame()}
    gl.finish()
    const gpu=timer(gl)
    let prev=await frame(),drops=0,hidden=document.hidden
    for(let i=0;i<count;i++){
      const t=seconds*i/(count-1)
      if(i%10===0)progress(name,i/count)
      const programsBefore=renderer.info.programs.length
      gpu.start()
      draw(t)
      gpu.end()
      const submitted=performance.now()
      const {calls,triangles}=renderer.info.render
      cost.push({t:round(t),calls,triangles})
      const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,last=resolution.at(-1)
      if(!last||last.w!==w||last.h!==h){
        if(last&&(w<last.w||h<last.h))drops++
        resolution.push({frame:i,w,h})
      }
      const now=await frame()
      const ms=now-prev
      samples.push(ms)
      // Attribute the callback interval to the pose submitted during it.
      // The driver may still be processing earlier frames.
      if(ms>33.3){
        slowFrames.push({frame:i,...cost[i],ms:round(ms),submitMs:round(submitted-prev),
          programsBefore,programsAfter:renderer.info.programs.length})
      }
      prev=now
      hidden ||= document.hidden
    }
    const peak=key=>Math.max(...cost.map(row=>row[key]))
    const timing=stats(samples)
    const calls=peak('calls'),triangles=peak('triangles')
    const target=resolution.length===1&&resolution[0].w===2940&&resolution[0].h===1666
    report.chapters.push({name,chapter,includesOverlay:paths!==shots||name==='journey',loadMs:round(loadMs),shaderCompileMs:round(compileMs),
      frameMs:timing,slowestOver33:slowFrames.sort((a,b)=>b.ms-a.ms).slice(0,8),resolution,drops,calls,triangles,
      textureBytes:typeof textureBytes==='function'?textureBytes():textureBytes,
      gpuMs:await gpu.results(),hidden,atTargetSize:target,
      fullTest:!options.samples&&!hidden&&target,
      withinLimits:!options.samples&&!hidden&&target&&timing.p95<=16.7&&timing.worst<=33&&timing.over33_3===0&&!drops&&calls<=400&&triangles<=1500000,
      checkpoints:cost.filter((_,i)=>i%Math.ceil(count/16)===0||i===count-1)})
    dispose()
  }
  return report
}
