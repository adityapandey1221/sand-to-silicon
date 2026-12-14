import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene, PerspectiveCamera, DoubleSide} from 'three'
import {setup} from '../src/quartz.js'
import {shots} from '../src/views.js'

// The software sample can miss a handoff between tools. Check the geometry
// budget before frustum culling for every pose on the 60 Hz path.
test('Chapter 1 can be scrubbed in either direction within the geometry budget',()=>{
 const scene=new Scene(),camera=new PerspectiveCamera(36,2940/1666,.01,100)
 const {pose}=setup(scene,camera)
 const orbit={x:0,y:0}
 const at=t=>{
   pose(t,orbit)
   scene.updateMatrixWorld()
   const state=[...camera.matrixWorld.elements]
   scene.traverseVisible(o=>{
     if(o.isMesh||o.isSprite)state.push(o.id,...o.matrixWorld.elements)
   })
   return state
 }
 const path=[...shots.quartz.locks.map(row=>row[0]),11.2,20.8,32.5,45.8,74,76.1,79].sort((a,b)=>a-b)
 const forward=path.map(at)
 for(let i=path.length-1;i>=0;i--)assert.deepEqual(at(path[i]),forward[i],'reverse pose at '+path[i])
 let peakCalls=0,peakTriangles=0
 const frames=shots.quartz.seconds*60
 for(let i=0;i<frames;i++){
   pose(shots.quartz.seconds*i/(frames-1),orbit)
   let calls=0,triangles=0
   scene.traverseVisible(o=>{
     if(!o.isMesh&&!o.isSprite)return
     const g=o.geometry
     const copies=o.isInstancedMesh?o.count:1
     const passes=o.material.transparent&&o.material.side===DoubleSide&&!o.material.forceSinglePass?2:1
     triangles+=passes*copies*(g.index??g.attributes.position).count/3
     calls+=passes
   })
   peakCalls=Math.max(peakCalls,calls)
   peakTriangles=Math.max(peakTriangles,triangles)
 }
 console.log('Chapter 1 pre-cull bound',frames,'poses',peakCalls,'calls',peakTriangles,'triangles')
 assert(peakCalls<=400&&peakTriangles<=1500000)
})
