// ORIGIN=http://localhost:4173 OUT=evidence/paris/r1 node tests/paris-capture.js locks|quick|clip
import {browser,observe,origin} from './browser.js'
import {mkdirSync,writeFileSync,mkdtempSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {join} from 'node:path'
import assert from 'node:assert/strict'

const mode=process.argv[2] || 'quick'
assert(['locks','quick','clip'].includes(mode),'Choose locks, quick or clip')
const out=process.env.OUT || 'evidence/paris/r1'
const fps=Number(process.env.FPS || 12)
assert(Number.isInteger(fps) && fps>=4 && fps<=60)
const viewport=mode==='clip'?{width:864,height:540}:{width:1200,height:750}
mkdirSync(out,{recursive:true})

// The cut is indexed by chapter and scene progress, so it follows retimed captions.
// Each edit uses the real widget's listener and is applied in visual order.
function highlights(beats){
  const frames=[]
  function shot(id,duration,start=0,end=1,edit){
    const beat=beats.find(b=>b.id===id)
    const count=Math.round(duration*fps)
    for(let k=0;k<count;k++){
      const u=k/(count-1)
      const p=start+(end-start)*u
      const t=beat.start+(beat.end-beat.start)*Math.min(.999,p)
      frames.push({id,t:+t.toFixed(4),action:edit?.(u,k,count)})
    }
  }
  shot('01.01',1.5,0,.65)
  shot('01.02',2)
  shot('01.03',1.5)
  shot('01.04',1)
  shot('01.05',1.5)
  shot('02.01',1.5)
  shot('02.02',1)
  shot('02.03',1)
  shot('02.04',1)
  shot('02.05',1)
  shot('02.06',2,.15,.95,u=>['#volts',(1.5+4*u).toFixed(1)])
  shot('02.10',2,.15,.15,(_,k,n)=>
    [Math.round(n*.25),Math.round(n*.65)].includes(k)?['#loop']:undefined)
  shot('03.01',1)
  shot('03.02',1)
  shot('03.03',1.5)
  shot('03.04',1)
  shot('03.05',1.5)
  shot('03.06',1.5)
  shot('03.07',2,.4,.95,u=>['#bits-name','Ada'.slice(0,1+Math.floor(2.8*u))])
  shot('03.08',1.5)
  shot('03.09',1.5)
  return frames
}

const b=await browser()
try{
  const page=await b.newPage({viewport,deviceScaleFactor:1,reducedMotion:'no-preference'})
  const errors=observe(page)
  const url=new URL(origin)
  url.searchParams.set('capture','1')
  url.searchParams.set('scale','1')
  await page.goto(url.href)
  await page.waitForFunction(()=>window.paris?.ready,null,{timeout:60000})
  await page.evaluate(()=>document.fonts.ready)
  const beats=await page.evaluate(()=>window.paris.beats)
  assert.equal(beats.length,24)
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
    // Repeated poses are intentional holds after a live input change.
    if(frame.t!==previous || frame.action){
      await page.evaluate(async ({t,action})=>{
        await window.paris.seek(t)
        if(action){
          const [selector,value]=action
          const control=document.querySelector(selector)
          if(!control)throw Error('Missing control '+selector+' at '+t)
          if(value===undefined)control.click()
          else if(control.value!==value){
            control.value=value
            control.dispatchEvent(new Event('input',{bubbles:true}))
          }
          await window.paris.seek(t)
        }
      },frame)
      const {data}=await client.send('Page.captureScreenshot',{
        format:'jpeg',quality:mode==='clip'?91:95,fromSurface:true,optimizeForSpeed:true
      })
      lastImage=Buffer.from(data,'base64')
      previous=frame.t
    }
    frame.file ??=String(index).padStart(5,'0')+'.jpg'
    writeFileSync(join(folder,frame.file),lastImage)
    if(index%24===0)console.log(mode,index+1,'/',frames.length,frame.id)
  }
  assert.deepEqual(errors,[])
  const manifest={mode,viewport,deviceScaleFactor:1,seed:130571,preset:'native',
    direction:'forward',fps:mode==='clip'?fps:undefined,frames}
  writeFileSync(join(out,mode+'.json'),JSON.stringify(manifest,null,2)+'\n')
  if(mode==='clip'){
    execFileSync('ffmpeg',['-v','error','-y','-framerate',String(fps),'-i',join(folder,'%05d.jpg'),
      '-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-movflags','+faststart',join(out,'slice.mp4')])
  }else{
    for(let offset=0;offset<frames.length;offset+=8){
      execFileSync('montage',['-font','DejaVu-Sans','-pointsize','13','-background','#14191b',
        '-fill','#eddece','-tile','2x','-geometry','540x338+4+4','-label','%t',
        ...frames.slice(offset,offset+8).map(f=>join(folder,f.file)),
        '-quality','90',join(out,mode+'-sheet-'+(1+offset/8)+'.jpg')])
    }
  }
  console.log('Saved',frames.length,mode,'frames for',out)
}finally{
  await b.close()
}
