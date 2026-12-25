import {test} from 'node:test'
import {strict as assert} from 'node:assert'
import story from '../src/scroll/timeline.json' with {type:'json'}
test('Storyboard is contiguous and has all the published camera locks',()=>{
 let end=0
 for(const b of story.beats){
   assert.equal(b.start,end)
   assert(b.locks.every(t=>t>=b.start&&t<b.end))
   assert(b.caption&&b.note)
   end=b.end
 }
 assert.equal(story.beats.length,211)
 assert.equal(story.beats.flatMap(b=>b.locks).length,449)
 assert.equal(end,2831)
 assert(story.chapters.at(-1).seconds>=300)
})
