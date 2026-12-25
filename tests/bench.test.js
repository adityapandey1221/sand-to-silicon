import test from 'node:test'
import assert from 'node:assert/strict'
import {benchmark,stats} from '../src/bench.js'
import {settings,shots,random} from '../src/views.js'
test('nearest rank percentiles and strict thresholds',()=>{
 const s=stats([...Array(95).fill(16.7),18,19,20,33.3,34])
 assert.deepEqual([s.p50,s.p95,s.p99,s.worst,s.over16_7,s.over33_3],[16.7,16.7,33.3,34,5,1])
})
test('fixed paths and selection',()=>{
 assert.deepEqual(settings('?bench=1').tests,['quartz','style','stack'])
 assert.deepEqual(settings('?bench=1&chapter=4').tests,['stack'])
 assert.throws(()=>settings('?chapter=9'))
 assert.deepEqual(settings('?bench=1&chapter=1').tests,['quartz'])
 assert.deepEqual(settings('?view=fin').tests,['style'])
 assert.equal(shots.quartz.locks.length,16)
 assert.equal(settings('?scale=.5').scale,.5)
 assert.equal(random()(),random()())
 for(const scene of Object.values(shots)){
   assert.equal(scene.locks.at(-1)[0],scene.seconds)
   assert.equal(scene.locks[0][0],0)
 }
})

async function syntheticBench(t,{cadence,submitCosts=[],options={},hideAt,bufferWidth=2940}={}){
  let now=0,rafTimestamp=0,callbacks=0,draws=0,callbacksBeforeLoad
  const page=new EventTarget()
  page.hidden=false
  const globals={
    document:page,navigator:{userAgent:'benchmark test'},devicePixelRatio:2,
    performance:{now:()=>now},
    requestAnimationFrame:callback=>queueMicrotask(()=>{
      now=rafTimestamp+=cadence[callbacks%cadence.length]
      callbacks++
      if(callbacks===hideAt){
        page.hidden=true
        page.dispatchEvent(new Event('visibilitychange'))
        page.hidden=false
        page.dispatchEvent(new Event('visibilitychange'))
      }
      callback(rafTimestamp)
    })
  }
  for(const [key,value] of Object.entries(globals)){
    const original=Object.getOwnPropertyDescriptor(globalThis,key)
    Object.defineProperty(globalThis,key,{value,configurable:true})
    t.after(()=>{
      if(original)Object.defineProperty(globalThis,key,original)
      else delete globalThis[key]
    })
  }
  const gl={drawingBufferWidth:bufferWidth,drawingBufferHeight:1666,finish(){},getExtension(){return null}}
  const render={calls:0,triangles:0}
  const renderer={getContext:()=>gl,info:{programs:[],render}}
  const result=await benchmark(renderer,{tests:['chapter'],bench:true,samples:0,scale:1,...options},async()=>{
    callbacksBeforeLoad=callbacks
    assert.equal(draws,0)
    return {compileMs:0,textureBytes:0,dispose(){},draw(){
      now+=submitCosts[draws-9]??0
      draws++
      render.calls=draws
      render.triangles=draws*10
    }}
  },()=>{},{chapter:{chapter:1,seconds:.2}})
  return {baseline:result.rafBaseline,chapter:result.chapters[0],callbacksBeforeLoad}
}

test('non-drawing baseline flags a near-30 fps cadence without changing scene limits',async t=>{
  const submitCosts=[2,0,6,1,4,9,5,1,3,7,3,2]
  const {baseline,chapter,callbacksBeforeLoad}=await syntheticBench(t,{cadence:[33,34],submitCosts})
  assert.equal(callbacksBeforeLoad,65)
  assert.equal(baseline.frames,60)
  assert.deepEqual([baseline.p50,baseline.p95,baseline.avgFps],[33,34,29.851])
  assert.equal(baseline.timestampGranularity.smallestDistinctIntervalGapMs,1)
  assert.equal(baseline.hidden,false)
  assert.equal(baseline.cadenceNear30Fps,true)
  assert.match(baseline.diagnostic,/near 30 fps/)
  assert.equal(chapter.frameMs.p95,34)
  assert.equal(chapter.fullTest,true)
  assert.equal(chapter.withinLimits,false)
  assert.deepEqual(chapter.submitMs,{frames:12,p50:3,p95:9,p99:9,worst:9})
  assert.deepEqual(chapter.slowestSubmit.map(frame=>frame.frame),[5,9,2,6,4,8,10,0])
  assert.equal(chapter.slowestSubmit[0].submitMs,9)
  assert.deepEqual(chapter.checkpoints.at(-1),{t:.2,calls:21,triangles:210})
})

test('visible full-rate runs keep the native limits and report no observed timestamp gap on a uniform cadence',async t=>{
  const {baseline,chapter}=await syntheticBench(t,{cadence:[16]})
  assert.equal(baseline.cadenceNear30Fps,false)
  assert.equal(baseline.diagnostic,null)
  assert.equal(baseline.timestampGranularity.smallestDistinctIntervalGapMs,null)
  assert.equal(chapter.fullTest,true)
  assert.equal(chapter.withinLimits,true)
})

test('visibility transitions during the baseline are recorded independently',async t=>{
  const {baseline,chapter}=await syntheticBench(t,{cadence:[16],hideAt:3})
  assert.equal(baseline.hidden,true)
  assert.equal(chapter.hidden,false)
})

for(const [label,overrides] of Object.entries({
  partial:{options:{samples:4}},
  hidden:{hideAt:80},
  scaled:{options:{scale:.5},bufferWidth:1470},
  'scaled at the target buffer size':{options:{scale:.99999}}
})){
  test(`${label} runs stay ineligible`,async t=>{
    const {chapter}=await syntheticBench(t,{cadence:[16],...overrides})
    assert.equal(chapter.hidden,label==='hidden')
    assert.equal(chapter.fullTest,false)
    assert.equal(chapter.withinLimits,false)
  })
}
