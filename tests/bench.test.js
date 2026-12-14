import test from 'node:test'
import assert from 'node:assert/strict'
import {stats} from '../src/bench.js'
import {settings,shots,random} from '../src/views.js'
test('nearest rank percentiles and strict thresholds',()=>{
 const s=stats([...Array(95).fill(16.7),18,19,20,33.3,34])
 assert.deepEqual([s.p50,s.p95,s.p99,s.worst,s.over16_7,s.over33_3],[16.7,16.7,33.3,34,5,1])
})
test('fixed paths and selection',()=>{
 assert.deepEqual(settings('?bench=1').tests,['quartz','style','stack'])
 assert.deepEqual(settings('?bench=1&chapter=4').tests,['stack'])
 assert.throws(()=>settings('?chapter=9'))
 assert.deepEqual(settings('?bench=1&chapter=1').tests,['quartz'])
 assert.deepEqual(settings('?view=fin').tests,['style'])
 assert.equal(shots.quartz.locks.length,16)
 assert.equal(settings('?scale=.5').scale,.5)
 assert.equal(random()(),random()())
 for(const scene of Object.values(shots)){
   assert.equal(scene.locks.at(-1)[0],scene.seconds)
   assert.equal(scene.locks[0][0],0)
 }
})
