import test from 'node:test'
import assert from 'node:assert/strict'
import {createServer} from 'vite'
import {browser} from './browser.js'

test('Hook keeps screen animation and settled sand off the texture and matrix update path',async()=>{
 const vite=await createServer({server:{host:'127.0.0.1',port:0}})
 let chromium
 try{
  await vite.listen()
  chromium=await browser()
  const page=await chromium.newPage()
  await page.route('**/hook-performance.html',route=>route.fulfill({
   contentType:'text/html',
   body:'<!doctype html><html><body></body></html>'
  }))
  await page.goto('http://127.0.0.1:'+vite.httpServer.address().port+'/hook-performance.html')
  const states=await page.evaluate(async()=>{
   const [{Scene,PerspectiveCamera,IcosahedronGeometry},{create}]=await Promise.all([
    import('/node_modules/.vite/deps/three.js'),import('/src/scroll/hook.js')
   ])
   const scene=new Scene(), camera=new PerspectiveCamera(36,390/844,.01,100)
   const controls=document.createElement('div')
   document.body.append(controls)
   const {update}=create({scene,camera,controls,redraw(){}})
   const pose=(i,p,clock)=>update({i,p,t:clock,clock,mobile:true,orbit:{x:0,y:0},reduced:false})
   const texture=scene.getObjectByName('Conversation').material.map
   const waiting=[]
   for(const clock of [0,.13,.89,3.21]){
    pose(0,.03,clock)
    waiting.push(texture.version)
   }
   pose(1,.42,12)
   const typing=[texture.version]
   pose(1,.42,12.51)
   typing.push(texture.version)
   pose(1,.55,12.51)
   typing.push(texture.version)
   const dune=scene.getObjectByName('Sand grains')
   const original=new IcosahedronGeometry(1).attributes.position.array
   const indexed=dune.geometry.toNonIndexed().attributes.position.array
   const hand=scene.getObjectByName('A handful of sand').instanceMatrix
   const trail=[]
   for(const p of [.12,.12,.98,1,.12]){
    pose(4,p,57)
    trail.push(hand.version)
   }
   return {waiting,typing,trail,vertices:dune.geometry.attributes.position.count,
    facets:dune.geometry.index.count/3,grains:dune.count,sameFacets:indexed.every((v,i)=>v===original[i])}
  })
  assert(states.waiting.every(version=>version===states.waiting[0]))
  assert.equal(states.typing[0],states.typing[1],'Caret toggles without repainting the conversation')
  assert.equal(states.typing[2],states.typing[1]+1,'The typed text still repaints the conversation')
  assert.deepEqual(states.trail.map(version=>version-states.trail[0]),[0,0,1,1,2])
  assert.deepEqual([states.vertices,states.facets,states.grains],[12,20,12500])
  assert(states.sameFacets,'Indexed sand facets retain their original positions and winding')
 }finally{
  await chromium?.close()
  await vite.close()
 }
})
