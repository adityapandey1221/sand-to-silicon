import assert from 'node:assert/strict'
import {browser,origin,observe} from './browser.js'
import {writeFileSync} from 'node:fs'
const b=await browser()
try{
 const page=await b.newPage({viewport:{width:960,height:540}})
 const errors=observe(page)
 await page.goto(origin+'/?bench=1&scale=0.2&samples=24'+(process.env.ONLY?'&scene='+process.env.ONLY:''))
 await page.waitForSelector('#results[open]',{timeout:600000})
 const json=await page.locator('textarea').inputValue()
 const data=JSON.parse(json)
 writeFileSync(process.argv[2],json+'\n')
 for(const c of data.chapters){
  console.log(c.name,c.triangles,c.calls,c.frameMs)
  assert(c.triangles>(c.name==="stack"?200000:10000)&&c.triangles<=1500000&&c.calls<=400)
  assert.equal(c.drops,0)
  assert.equal(c.frameMs.frames,24)
 }
 assert.deepEqual(errors,[])
}finally{await b.close()}
