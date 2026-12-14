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
   await page.goto('http://127.0.0.1:4195/')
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
