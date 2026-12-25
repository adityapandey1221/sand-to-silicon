import {browser,observe} from './browser.js'
import {mkdirSync,writeFileSync} from 'node:fs'
import {strict as assert} from 'node:assert'
const base=process.env.ORIGIN||'http://127.0.0.1:4177'
const out=process.env.OUT||'evidence/paris/full'
const b=await browser()
try{
 const page=await b.newPage({viewport:{width:1056,height:660}})
 const errors=observe(page)
 await page.addInitScript(()=>{
   window.compiles=0
   const gl=WebGL2RenderingContext.prototype,compile=gl.compileShader
   gl.compileShader=function(...a){window.compiles++;return compile.apply(this,a)}
 })
 const first=+process.argv[2]||1
 await page.goto(base+'/?capture=1&chapter='+(first===16?'16a':first===17?'16b':first>17?first-1:first))
 await page.waitForFunction(()=>window.paris?.ready,null,{timeout:90000})
 const {chapters,beats}=await page.evaluate(()=>({chapters:paris.chapters,beats:paris.beats}))
 for(const c of chapters.filter(c=>c.chapter>=first&&c.chapter<=(+process.argv[3]||19))){
   const dir=out+'/'+(c.num||String(c.chapter).padStart(2,'0'))
   mkdirSync(dir,{recursive:true})
   const data=[]
   for(const mobile of [false,true]){
     await page.setViewportSize(mobile?{width:390,height:844}:{width:1056,height:660})
     for(const beat of beats.filter(b=>b.ch===c.chapter)){
       const locks=mobile?[beat.locks.at(-1)]:beat.locks
       for(const time of locks){
         const result=await page.evaluate(async t=>{
           const before=compiles
           await paris.seek(t)
           const article=document.querySelector('article')
           const box=article.getBoundingClientRect()
           return {time:t,chapter:document.querySelector('#chapterNo').innerText,...paris.metrics,compiled:compiles-before,
             overflow:Math.max(0,article.scrollHeight-article.clientHeight),bottom:Math.round(box.bottom)}
         },time)
         assert.equal(result.chapter.toLowerCase(),c.num||String(c.chapter).padStart(2,'0'))
         assert(result.calls<=400&&result.triangles<=1500000,JSON.stringify(result))
         data.push({...result,id:beat.id,mobile})
         if(!process.env.COUNTERS)await page.screenshot({path:dir+'/'+beat.id+'-'+time+(mobile?'-m':'')+'.jpg',type:'jpeg',quality:79})
       }
     }
   }
   writeFileSync(dir+'/metrics.json',JSON.stringify(data,null,1)+'\n')
   console.log(dir,data.length,Math.max(...data.map(d=>d.calls)),Math.max(...data.map(d=>d.triangles)),data.filter(d=>d.compiled).map(d=>[d.id,d.compiled]),'overflows',data.filter(d=>d.overflow>2).length)
   assert.deepEqual(errors,[])
 }
}finally{await b.close()}
