import {test} from 'node:test'
import {strict as assert} from 'node:assert'
import {browser,observe} from './browser.js'
import {preview} from 'vite'

test('Paris scroll story chapters, controls and benchmark',async()=>{
 const server=await preview({preview:{port:4185,host:'127.0.0.1',strictPort:true}})
 const b=await browser()
 const url='http://127.0.0.1:4185/'
 try{
  const page=await b.newPage({viewport:{width:390,height:844}}),errors=observe(page)
  await page.goto(url+'?chapter=1')
  await page.waitForFunction(()=>window.paris?.ready)
  assert.match(await page.locator('h1').textContent(),/Sand/)
  const seekBeat=id=>page.evaluate(id=>window.paris.seek(window.paris.beats.find(b=>b.id===id).start),id)
  await seekBeat('01.03')
  const magnify=page.getByRole('slider',{name:'Magnify'})
  const magnification=page.locator('[aria-label="Magnify"] + output')
  assert.equal(await magnification.textContent(),'0%')
  await magnify.fill('0.7')
  assert.equal(await magnification.textContent(),'70%')
  const quartzLocks=await page.evaluate(()=>window.paris.beats.find(b=>b.id==='01.05').locks)
  for(const lock of quartzLocks){
   await page.evaluate(t=>window.paris.seek(t),lock)
   assert.equal(await page.locator('#ruler b').textContent(),'Hand · 2 cm')
  }
  await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight))
  await page.waitForFunction(()=>document.querySelector('#chapterNo').textContent===window.paris.beats.at(-1).id.split('.')[0])
  await page.evaluate(()=>window.scrollTo(0,0))
  await page.waitForFunction(()=>document.querySelector('#chapterNo').textContent==='01')
  await seekBeat('02.10')
  const cut=page.getByRole('button',{name:'Cut wire'})
  const close=page.getByRole('button',{name:'Close switch'})
  const current=page.locator('#loop + output')
  assert.match(await current.textContent(),/Current\s+0\.[1-9]\d A/)
  await cut.click()
  await close.waitFor()
  assert.match(await current.textContent(),/Current\s+0\.00 A/)
  await close.click()
  await cut.waitFor()
  assert.match(await current.textContent(),/Current\s+0\.[1-9]\d A/)
  await seekBeat('03.07')
  const name=page.getByRole('textbox',{name:'Type a name'})
  await name.fill('é')
  assert.equal(await page.locator('#bits-byte').getAttribute('max'),'2')
  await page.locator('#bits-byte').fill('2')
  assert.equal(await page.getByRole('textbox',{name:'Type a name'}).inputValue(),'é')
  await seekBeat('03.08')
  const bitmap=page.getByRole('textbox',{name:'Edit sixteen bits from top left to bottom right'})
  await bitmap.fill('0110100110010110')
  const bitmapMetrics=await page.evaluate(()=>window.paris.metrics)
  assert(bitmapMetrics.calls>0 && bitmapMetrics.triangles>0,'Expected visible bitmap geometry to render')
  // Visit the adjacent camera beats in both directions and confirm each seek draws.
  for(const id of ['03.07','03.08','03.07']){
   await seekBeat(id)
   const metrics=await page.evaluate(()=>window.paris.metrics)
   assert(metrics.calls>0 && metrics.triangles>0,`Expected rendered geometry after seeking ${id}`)
  }
  const fade=await page.evaluate(async()=>{
   const gl=document.querySelector('#model').getContext('webgl2')
   const copy=gl.copyTexSubImage2D
   let copies=0
   gl.copyTexSubImage2D=function(...args){copies++;return copy.apply(this,args)}
   const sample=async t=>{
    const before=copies
    await window.paris.seek(t)
    return {copies:copies-before,calls:window.paris.metrics.calls}
   }
   const end=window.paris.beats.find(b=>b.id==='03.08').start
   try{
    return {before:await sample(end-1.55),first:await sample(end-1.5),middle:await sample(end-.75),
      end:await sample(end),reverse:await sample(end-.75)}
   }finally{gl.copyTexSubImage2D=copy}
  })
  assert.deepEqual(Object.values(fade).map(f=>f.copies),[0,1,0,0,1])
  assert.equal(fade.middle.calls,fade.before.calls+1,'The cached fade adds one fullscreen draw')
  assert.equal(fade.first.calls,fade.reverse.calls)
  await page.evaluate(()=>window.paris.seek(0))
  await page.waitForFunction(()=>document.querySelector('#chapterNo').textContent==='01')
  assert.deepEqual(errors,[])

  await page.goto(url+'?bench=1&chapter=2&samples=4&scale=.25')
  await page.waitForFunction(()=>window.paris?.results,null,{timeout:120000})
  const {chapters}=await page.evaluate(()=>window.paris.results)
  assert.equal(chapters.length,1)
  const [chapter]=chapters
  assert.equal(chapter.chapter,2)
  assert.equal(chapter.frameMs.frames,4)
  assert.deepEqual(chapter.resolution,[{frame:0,w:735,h:417}])
  assert(chapter.calls>0)
  assert(chapter.triangles>0)
  assert.equal(chapter.withinLimits,false)
  assert.deepEqual(errors,[])
 }finally{await b.close();server.httpServer.close()}
})
