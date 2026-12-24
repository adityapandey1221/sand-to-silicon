// ORIGIN=http://localhost:4173 OUT=evidence/paris/r5b node tests/paris-capture.js locks|quick|stills|quartz|clip|bench
import {browser,observe,origin} from './browser.js'
import {mkdirSync,writeFileSync,mkdtempSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {join} from 'node:path'
import assert from 'node:assert/strict'

const mode=process.argv[2] || 'quick'
assert(['locks','quick','stills','quartz','clip','bench'].includes(mode),
  'Choose locks, quick, stills, quartz, clip or bench')
const out=process.env.OUT || 'evidence/paris/r1'
const fps=Number(process.env.FPS || 10)
assert(Number.isInteger(fps) && fps>=10 && fps<=60)
const viewport=mode==='clip'?{width:864,height:540}:['stills','quartz'].includes(mode)?
  {width:1440,height:900}:{width:1200,height:750}
const scale=mode==='clip'?.85:mode==='bench'?.25:1
mkdirSync(out,{recursive:true})

// Shots use scene progress so the edit follows retimed captions.
function highlights(beats){
  const frames=[]
  function shot(id,duration,start,end,{fade=false,inputs=[]}={}){
    const beat=beats.find(b=>b.id===id)
    const count=Math.round(duration*fps)
    if(fade){
      const from=frames.length-1, steps=Math.round(.5*fps)
      for(let k=1;k<steps;k++)frames.push({transition:'fade-through-dark',from,to:from+steps})
    }
    for(let k=0;k<count;k++){
      const p=start+(end-start)*k/(count-1)
      const t=beat.start+(beat.end-beat.start)*p
      const action=inputs.find(([seconds])=>Math.round(seconds*fps)===k)?.slice(1)
      frames.push({id,t:+t.toFixed(4),action})
    }
  }
  shot('01.01',2.2,0,.5)
  shot('01.03',2.6,.23,.86,{fade:true})
  shot('01.05',4.2,.06,.92,{fade:true})
  shot('02.06',3.2,.32,.94,{fade:true,inputs:[
    [0,'#volts','1.5'],[1,'#volts','3'],[2,'#volts','6']
  ]})
  shot('02.07',2.6,.01,.98,{inputs:[[.9,'#volts','3.6'],[1.65,'#volts','6']]})
  shot('02.08',2.9,.01,.87,{inputs:[[.4,'#resistance','3'],[1.2,'#resistance','6'],[2,'#resistance','10']]})
  shot('02.10',2.7,.24,.8,{fade:true,inputs:[[.8,'#loop'],[1.8,'#loop']]})
  shot('03.04',3.7,.18,.94,{fade:true})
  shot('03.07',3.3,.35,.87,{fade:true,inputs:[
    [.65,'#bits-name','Ad'],[1.35,'#bits-name','Ada']
  ]})
  shot('03.08',3.1,.01,.92,{inputs:[
    [1.35,'[aria-label="Edit sixteen bits from top left to bottom right"]','0110100110010110']
  ]})
  shot('03.09',2.3,.28,.94,{fade:true})
  return frames
}

async function clearLoading(page,t){
  const state=await page.evaluate(async t=>{
    const drawn=await window.paris.seek(t)
    return {drawn,time:window.paris.time,title:document.querySelector('h1').textContent,
      loading:!document.querySelector('#loading').hidden, ...window.paris.metrics}
  },t)
  assert.equal(state.drawn,true)
  assert.equal(state.time,t)
  assert.equal(state.loading,false)
  assert(state.calls>0 && state.triangles>0,'Expected a rendered 3D scene')
  return state.title.trim()
}

async function stills(page,beats){
  const shots=[
    {file:'landing.jpg',t:0,title:/From Sand.*Silicon/},
    {file:'electric.jpg',id:'02.06'},
    {file:'bits.jpg',id:'03.04'},
    {file:'mobile.jpg',t:0,title:/From Sand.*Silicon/,viewport:{width:390,height:844}}
  ]
  const manifest=[]
  for(const shot of shots){
    const {file,id,viewport:size=viewport}=shot
    const beat=beats.find(beat=>beat.id===id)
    const t=shot.t??beat.locks.at(-1)
    await page.setViewportSize(size)
    const title=await clearLoading(page,t)
    if(shot.title)assert.match(title,shot.title)
    else assert.equal(title,beat.title)
    if(id==='02.06'){
      const volts=Number(await page.locator('#volts').inputValue())
      assert(volts>=5,'Expected the late high-voltage pose')
    }
    if(id==='03.04'){
      assert.equal(await page.locator('#bits-target').inputValue(),'5')
      const buttons=await page.locator('.controls:not([hidden]) button[aria-pressed]').allTextContents()
      assert.deepEqual(buttons,['4 on','2 off','1 on'])
    }
    const path=join(out,file)
    await page.screenshot({path,quality:95,fullPage:false})
    const dimensions=execFileSync('identify',['-format','%wx%h',path],{encoding:'utf8'})
    assert.equal(dimensions,size.width+'x'+size.height)
    manifest.push({file,id,t,title,viewport:size})
  }
  writeFileSync(join(out,'stills.json'),JSON.stringify(manifest,null,2)+'\n')
  console.log('Saved',manifest.length,'verified stills for',out)
}

function encodeClip(folder,frames){
  const path=n=>join(folder,frames[n].file)
  const pattern=join(folder,'%05d.jpg')
  for(let index=0;index<frames.length;index++){
    const {from,to}=frames[index]
    if(from===undefined)continue
    const count=to-from-1
    const midpoint=(count+1)/2
    const fade=base=>`'${base}+(if(lt(N,${midpoint}),A,B)-${base})*abs(1-N/${midpoint})'`
    execFileSync('ffmpeg',['-v','error','-y','-filter_complex_threads','1',
      '-loop','1','-framerate',String(fps),'-i',path(from),
      '-loop','1','-framerate',String(fps),'-i',path(to),
      '-filter_complex',`[0:v][1:v]blend=c0_expr=${fade(14)}:c1_expr=${fade(128)}:c2_expr=${fade(128)}`,
      '-frames:v',String(count),'-q:v','2','-start_number',String(index),pattern])
    index+=count-1
  }
  execFileSync('ffmpeg',['-v','error','-y','-framerate',String(fps),'-i',pattern,
    '-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-movflags','+faststart',join(out,'slice.mp4')])
}

async function bench(page){
  await page.waitForFunction(()=>window.paris?.results,null,{timeout:240000})
  const report=await page.evaluate(()=>window.paris.results)
  assert.equal(report.scale,.25)
  assert.equal(report.samples,8)
  assert.deepEqual(report.chapters.map(chapter=>chapter.chapter),[1,2,3])
  for(const chapter of report.chapters){
    assert.equal(chapter.frameMs.frames,8)
    assert.deepEqual(chapter.resolution,[{frame:0,w:735,h:417}])
    assert(chapter.calls>0 && chapter.triangles>0)
  }
  writeFileSync(join(out,'cloud.json'),JSON.stringify(report,null,2)+'\n')
  console.log('Saved the 8-frame-per-chapter benchmark for',out)
}

const b=await browser()
try{
  const page=await b.newPage({viewport,deviceScaleFactor:1,reducedMotion:'no-preference'})
  const errors=observe(page)
  const url=new URL(origin)
  url.searchParams.set('scale',String(scale))
  if(mode==='bench'){
    url.searchParams.set('bench','1')
    url.searchParams.set('samples','8')
  }else url.searchParams.set('capture','1')
  const response=await page.goto(url.href)
  assert(response?.ok(),`Could not open ${url.href}`)
  if(mode==='bench'){
    await bench(page)
    assert.deepEqual(errors,[])
  }else{
    await page.waitForFunction(()=>window.paris?.ready,null,{timeout:60000})
    await capture(page,errors)
  }
}finally{
  await b.close()
}

async function capture(page,errors){
  await page.evaluate(()=>document.fonts.ready)
  const beats=await page.evaluate(()=>window.paris.beats)
  assert.equal(beats.length,24)
  if(mode==='quartz'){
    const beat=beats.find(beat=>beat.id==='01.05')
    const title=await clearLoading(page,beat.locks.at(-1))
    assert.equal(title,beat.title)
    await page.screenshot({path:join(out,'quartz.jpg'),quality:95,fullPage:false})
    assert.deepEqual(errors,[])
    console.log('Saved the quartz still for',out)
    return
  }
  if(mode==='stills'){
    await stills(page,beats)
    assert.deepEqual(errors,[])
    return
  }
  const all=beats.flatMap(beat=>beat.locks.map((t,k)=>({
    id:beat.id,t,view:beat.views?.[k],file:beat.id+'-'+(k+1)+'.jpg'
  })))
  assert.equal(all.length,48)
  const frames=mode==='clip'?highlights(beats):mode==='locks'?all:
    [0,3,9,11,17,21,33,37,43,47].map(i=>all[i])
  if(mode==='clip')mkdirSync('test-results',{recursive:true})
  const folder=mode==='clip'?mkdtempSync('test-results/paris-'):join(out,mode)
  mkdirSync(folder,{recursive:true})
  const client=await page.context().newCDPSession(page)
  let lastImage,previous
  for(const [index,frame] of frames.entries()){
    frame.file ??=String(index).padStart(5,'0')+'.jpg'
    if(frame.transition)continue
    // Repeated poses are intentional holds after a live input change.
    if(frame.t!==previous || frame.action){
      await page.evaluate(async ({t,action})=>{
        if(!await window.paris.seek(t))throw Error('Seek failed at '+t)
        if(action){
          const [selector,value]=action
          const control=document.querySelector('.controls:not([hidden]) '+selector)
          if(!control)throw Error('Missing control '+selector+' at '+t)
          if(value===undefined)control.click()
          else if(control.value!==value){
            control.value=value
            control.dispatchEvent(new Event('input',{bubbles:true}))
          }
        }
      },frame)
      const {data}=await client.send('Page.captureScreenshot',{
        format:'jpeg',quality:mode==='clip'?91:95,fromSurface:true,optimizeForSpeed:true
      })
      lastImage=Buffer.from(data,'base64')
      previous=frame.t
    }
    writeFileSync(join(folder,frame.file),lastImage)
    if(index%24===0)console.log(mode,index+1,'/',frames.length,frame.id)
  }
  assert.deepEqual(errors,[])
  const manifest={mode,viewport,deviceScaleFactor:1,scale,seed:130571,preset:'native',
    direction:'forward',fps:mode==='clip'?fps:undefined,frames}
  writeFileSync(join(out,mode+'.json'),JSON.stringify(manifest,null,2)+'\n')
  if(mode==='clip'){
    encodeClip(folder,frames)
  }else{
    for(let offset=0;offset<frames.length;offset+=8){
      execFileSync('montage',['-font','DejaVu-Sans','-pointsize','13','-background','#14191b',
        '-fill','#eddece','-tile','2x','-geometry','540x338+4+4','-label','%t',
        ...frames.slice(offset,offset+8).map(f=>join(folder,f.file)),
        '-quality','90',join(out,mode+'-sheet-'+(1+offset/8)+'.jpg')])
    }
  }
  console.log('Saved',frames.length,mode,'frames for',out)
}
