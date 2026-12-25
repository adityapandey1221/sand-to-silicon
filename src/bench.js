import {shots} from './views.js'

const frame=()=>new Promise(resolve=>requestAnimationFrame(()=>resolve(performance.now())))
const round=x=>Math.round(x*1000)/1000
function distribution(s){
  const p=q=>round(s[Math.ceil(q*s.length)-1])
  return {frames:s.length,p50:p(.5),p95:p(.95),p99:p(.99),worst:p(1)}
}

export function stats(samples){
  const s=Float64Array.from(samples).sort()
  let total=0,over16_7=0,over33_3=0
  for(const ms of s){
    total+=ms
    if(ms>16.7)over16_7++
    if(ms>33.3)over33_3++
  }
  return {...distribution(s),avgFps:round(1000*s.length/total),over16_7,over33_3}
}

function watchVisibility(){
  let hidden=document.hidden
  const update=()=>{hidden ||= document.hidden}
  document.addEventListener('visibilitychange',update)
  return {
    get hidden(){update();return hidden},
    stop(){document.removeEventListener('visibilitychange',update)}
  }
}

async function measureRafBaseline(){
  const warmup=4,count=60
  const intervals=new Float64Array(count),timestampIntervals=new Float64Array(count)
  const visibility=watchVisibility()
  try{
    await new Promise(resolve=>{
      let i=-warmup-1,prev,prevTimestamp
      function sample(timestamp){
        const now=performance.now()
        if(i>=0){
          intervals[i]=now-prev
          timestampIntervals[i]=timestamp-prevTimestamp
        }
        prev=now
        prevTimestamp=timestamp
        if(++i===count)resolve()
        else requestAnimationFrame(sample)
      }
      requestAnimationFrame(sample)
    })
    const timing=stats(intervals)
    const cadenceNear30Fps=timing.avgFps>=28&&timing.avgFps<=32&&
      timing.p50>=31&&timing.p50<=36&&timing.p95<=40
    // A gap between distinct rAF timestamp intervals is observable. The
    // interval itself may just reflect cadence, and does not establish clock precision.
    const steps=Float64Array.from(timestampIntervals,ms=>Math.round(ms*1e6)).sort()
    let smallestGap=Infinity
    for(let i=1;i<steps.length;i++){
      const gap=steps[i]-steps[i-1]
      if(gap>0)smallestGap=Math.min(smallestGap,gap)
    }
    return {...timing,hidden:visibility.hidden,cadenceNear30Fps,
      timestampGranularity:{smallestDistinctIntervalGapMs:Number.isFinite(smallestGap)?smallestGap/1e6:null},
      diagnostic:cadenceNear30Fps?'Non-drawing requestAnimationFrame callbacks ran near 30 fps before scene timing.':null}
  }finally{
    visibility.stop()
  }
}

function keepWorst(rows,current,key){
  const value=current[key]
  let index=rows.length
  while(index>0&&value>rows[index-1][key])index--
  if(index>=8)return
  rows.splice(index,0,{...current})
  if(rows.length>8)rows.pop()
}

function roundFrame({t,ms,submitMs,...frame}){
  return {...frame,t:round(t),ms:round(ms),submitMs:round(submitMs)}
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
  if(options.bench)report.rafBaseline=await measureRafBaseline()
  for(const name of options.tests){
    const {seconds,chapter}=paths[name]
    const count=Math.max(2,options.samples||seconds*60)
    const resolution=[],checkpoints=[],slowFrames=[],slowSubmissions=[]
    const samples=new Float64Array(Math.ceil(count)),submissions=new Float64Array(samples.length)
    const checkpointStride=Math.ceil(count/16)
    const start=performance.now()
    // Duration and clip planes belong to this scene only.
    const loaded=await load(name)
    const {draw,compileMs,textureBytes,dispose,loadStart=start}=loaded
    const loadMs=loaded.loadMs??performance.now()-loadStart
    for(let i=0;i<=8;i++){draw(seconds*i/8);await frame()}
    gl.finish()
    const gpu=timer(gl)
    const visibility=watchVisibility()
    const currentFrame={}
    let drops=0,hidden,calls=0,triangles=0
    try{
      let prev=await frame()
      for(let i=0;i<count;i++){
        const t=seconds*i/(count-1)
        if(i%10===0)progress(name,i/count)
        const programsBefore=renderer.info.programs.length
        gpu.start()
        draw(t)
        gpu.end()
        // Time from the callback to synchronous submission, before waiting for rAF again.
        const submitMs=performance.now()-prev
        const {calls:frameCalls,triangles:frameTriangles}=renderer.info.render
        calls=Math.max(calls,frameCalls)
        triangles=Math.max(triangles,frameTriangles)
        if(i%checkpointStride===0||i===count-1)checkpoints.push({t:round(t),calls:frameCalls,triangles:frameTriangles})
        const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,last=resolution.at(-1)
        if(!last||last.w!==w||last.h!==h){
          if(last&&(w<last.w||h<last.h))drops++
          resolution.push({frame:i,w,h})
        }
        const now=await frame()
        const ms=now-prev
        samples[i]=ms
        submissions[i]=submitMs
        // Attribute the callback interval to the pose submitted during it.
        // The driver may still be processing earlier frames.
        currentFrame.frame=i
        currentFrame.t=t
        currentFrame.calls=frameCalls
        currentFrame.triangles=frameTriangles
        currentFrame.ms=ms
        currentFrame.submitMs=submitMs
        currentFrame.programsBefore=programsBefore
        currentFrame.programsAfter=renderer.info.programs.length
        if(ms>33.3)keepWorst(slowFrames,currentFrame,'ms')
        keepWorst(slowSubmissions,currentFrame,'submitMs')
        prev=now
      }
      hidden=visibility.hidden
    }finally{
      visibility.stop()
    }
    const timing=stats(samples)
    const target=resolution.length===1&&resolution[0].w===2940&&resolution[0].h===1666
    const fullTest=!options.samples&&!hidden&&target&&(options.scale??1)===1
    report.chapters.push({name,chapter,includesOverlay:paths!==shots||name==='journey',loadMs:round(loadMs),shaderCompileMs:round(compileMs),
      frameMs:timing,slowestOver33:slowFrames.map(roundFrame),submitMs:distribution(submissions.sort()),
      slowestSubmit:slowSubmissions.map(roundFrame),resolution,drops,calls,triangles,
      textureBytes:typeof textureBytes==='function'?textureBytes():textureBytes,
      gpuMs:await gpu.results(),hidden,atTargetSize:target,fullTest,
      withinLimits:fullTest&&timing.p95<=16.7&&timing.worst<=33&&timing.over33_3===0&&!drops&&calls<=400&&triangles<=1500000,
      checkpoints})
    dispose()
  }
  return report
}
