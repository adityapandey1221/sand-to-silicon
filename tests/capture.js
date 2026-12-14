import {browser,observe,origin} from './browser.js'
import {mkdirSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const [dir='test-results',what='locks',name='style',width='1440',fps='12']=process.argv.slice(2)
mkdirSync(dir,{recursive:true})
const b=await browser()
try{
const page=await b.newPage({viewport:{width:+width,height:Math.round(width*9/16)}})
const errors=observe(page)
await page.goto(origin+'/?scene='+name)
await page.waitForFunction(()=>window.study!==undefined)
const views=await page.evaluate(()=>window.study.locks)
const capture=async(t,id)=>{
 await page.evaluate(t=>window.study.seek(t),t)
 await page.screenshot({path:dir+'/'+name+'-'+id+'.jpg',quality:94})
}
if(what==='locks'){
 for(const [time,id] of views)await capture(time,id)
}else{
 const count=views.at(-1)[0]*fps
 for(let i=0;i<count;i++)await capture(i/fps,String(i).padStart(4,'0'))
}
assert.deepEqual(errors,[])
}finally{await b.close()}
