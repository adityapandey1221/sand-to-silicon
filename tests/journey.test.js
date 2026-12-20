import test from 'node:test'
import assert from 'node:assert/strict'
import {preview} from 'vite'
import {browser,observe} from './browser.js'
import {settings,shots} from '../src/views.js'
import {steps} from '../src/journey.js'

test('Overview follows one question in both directions and preserves standalone links',async()=>{
 assert.deepEqual(settings('').tests,['journey'])
 assert.deepEqual(settings('?view=grain').tests,['quartz'])
 assert.deepEqual(settings('?t=81').tests,['quartz'])
 assert.deepEqual(settings('?bench=1&scene=journey').tests,['journey'])
 const server=await preview({preview:{port:4195,host:'127.0.0.1',strictPort:true}})
 const b=await browser()
 try{
   const page=await b.newPage({viewport:{width:390,height:844},hasTouch:true})
   const errors=observe(page)
   await page.goto('http://127.0.0.1:4195/?scene=journey')
   await page.waitForFunction(()=>window.study!==undefined)
   const seek=t=>page.evaluate(t=>window.study.seek(t),t)
   assert.equal(await page.textContent('h1'),steps[0][1])
   const cdp=await page.context().newCDPSession(page)
   for(const [type,y] of [['touchStart',620],['touchMove',190],['touchEnd',0]]){
     await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:y?[{x:220,y}]:[]})
   }
   await page.waitForFunction(()=>document.querySelector('#lesson').hidden===false)
   await page.click('#zoom')
   assert.match(await page.textContent('#lesson'),/ID 1/)
   await page.click('#back')
   assert.equal(await page.textContent('h1'),steps[1][1])
   await page.click('#sources')
   assert.match(await page.textContent('#references'),/encrypted/)
   await page.keyboard.press('Escape')
   for(const [i,[t,title,,,,chart]] of steps.entries()){
     await seek(t+2)
     assert.equal(await page.textContent('h1'),title)
     assert.equal(await page.isVisible('#lesson'),!!chart)
     assert(await page.locator('#references a').count()>0)
     if(chart)assert.doesNotMatch(await page.textContent('#lesson'),/undefined|NaN/)
     if(chart==='bit'){
       const before=await page.textContent('#lesson svg')
       await page.click('#flip')
       assert.notEqual(await page.textContent('#lesson svg'),before)
       await page.click('#flip')
       assert.equal(await page.textContent('#lesson svg'),before)
     }
   }
   await page.mouse.wheel(0,20000)
   await page.waitForFunction(()=>document.querySelector('input').value===document.querySelector('input').max)
   assert.equal(await page.textContent('h1'),'A grain of sand')
   await page.mouse.wheel(0,-20000)
   await page.waitForFunction(()=>document.querySelector('input').value==='0')
   assert.equal(await page.textContent('h1'),steps[0][1])
   assert.deepEqual(errors,[])
 }finally{await b.close();server.httpServer.close()}
})

test('The mixed row produces five of eight tickets for sand',async()=>{
 const {context,probabilities,tickets,draw,scores}=await import('../src/example.js')
 assert.deepEqual(context,[1,2])
 assert.equal(scores[3].toFixed(2),'1.61')
 assert.deepEqual(probabilities.map(p=>Number((p*100).toFixed(1))),[12.5,12.5,12.5,62.5])
 assert.deepEqual(tickets,[0,1,2,3,3,3,3,3])
 assert.equal(tickets[draw],3)
})

test('Overview stays inside geometry limits at every native pose',async()=>{
 const {setup}=await import('../src/journey.js')
 const {Scene,PerspectiveCamera,DoubleSide}=await import('three')
 const scene=new Scene(),camera=new PerspectiveCamera(36,2940/1666,.01,100)
 const {pose}=setup(scene,camera)
 const count=shots.journey.seconds*60
 let maxCalls=0,maxTriangles=0
 for(let i=0;i<count;i++){
   pose(shots.journey.seconds*i/(count-1),{x:0,y:0})
   let calls=0,triangles=0
   scene.traverseVisible(o=>{
     if(!o.isMesh&&!o.isSprite)return
     const g=o.geometry
     const passes=o.material.transparent&&o.material.side===DoubleSide&&!o.material.forceSinglePass?2:1
     triangles+=passes*(o.isInstancedMesh?o.count:1)*(g.index??g.attributes.position).count/3
     calls+=passes
   })
   maxCalls=Math.max(maxCalls,calls)
   maxTriangles=Math.max(maxTriangles,triangles)
 }
 console.log('Overview pre-cull bound',count,'poses',maxCalls,'calls',maxTriangles,'triangles')
 assert(maxCalls<=400&&maxTriangles<=1500000)
})

test('Carry and ticket labels agree with the active paths in every frame',async()=>{
 const {diagram}=await import('../src/lesson.js')
 for(let i=0;i<=6*60;i++){
   const add=diagram('add',i/60)
   const inputs=Array.from(add.matchAll(/l(60 -34|75 0)"[^>]+\/><text[^>]+>([01])<\/text>/g))
   assert.equal(inputs.length,2)
   const [a,b]=inputs.map(([,arm,label])=>{
     assert.equal(arm==='75 0',label==='1')
     return Number(label)
   })
   assert(add.includes('>'+a+' + '+b+'</text>'))
   const output=x=>Number(add.match(new RegExp('x="'+x+'" y="327"[^>]*>([01])<'))[1])
   assert.equal(2*output(212)+output(416),a+b)
   const pick=diagram('pick',i/60)
   if(!pick.includes('opacity="0"')){
     assert.match(pick,/x="190" y="188"[^>]+fill="#55331c"/)
   }
 }
})
