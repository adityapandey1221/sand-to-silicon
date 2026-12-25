import teaching from '../src/scroll/teaching.json' with {type:'json'}
// Build the public timeline without shipping the private production notes.
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const path='src/scroll/timeline.json'
const {chapters,beats}=JSON.parse(readFileSync(path))
chapters.length=3
beats.length=24
const names='wafer carriers transistor logic adders memory cpu chip software tokens vectors training reading picking network finale'.split(' ')
const seconds=s=>Number(s.slice(0,2))*60+Number(s.slice(-2))
const plain=s=>s.replace(/[*`]/g,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').trim()
const source=readFileSync('DESIGN.md','utf8').split('## Worked examples')[0]
for(const heading of source.split(/^## (?=\d)/m).slice(4)){
 const [intro,...scenes]=heading.trim().split(/^### /m)
 const [,num,title]=intro.match(/^([\da-b]+) (.+)/)
 const ch=chapters.length+1
 const name=names[ch-4],start=beats.at(-1).end
 const opening=intro.match(/Open with\*\* “(.+)”/)[1]
 const links=Array.from(intro.matchAll(/\[([^\]]+)\]\((https:[^ )]+)\)/g),m=>[m[1],m[2]])
 const quiz=intro.match(/Explain it back\*\* · (.+)/)[1]
 for(const [i,body] of scenes.entries()){
  const [,id,title]=body.match(/^([\dab.]+) · (.+)/)
  const [,a,b]=body.match(/`(\d\d:\d\d)–(\d\d:\d\d)`/)
  const views=[],locks=[]
  for(const [,time,v] of body.matchAll(/`(\d\d:\d\d) ([A-Z])`/g)){locks.push(seconds(time));views.push(v)}
  const caption=teaching[id]??plain(body.match(/^> (.+)/m)[1])
  const note=plain(body.match(/\*\*Accuracy\*\* · (.+)/)[1])
  const predict=body.match(/\*\*Predict\*\* · “(.+?)”/)?.[1]
  assert.equal(seconds(a),beats.at(-1).end,id)
  assert(locks.length>=2,id)
  beats.push({id,ch,i,title,start:seconds(a),end:seconds(b),locks,views,caption,note,predict})
 }
 const end=beats.at(-1).end
 chapters.push({name,num,title,opening,links,quiz,chapter:ch,start,end,seconds:end-start})
}
console.log(chapters.length,beats.length,beats.flatMap(b=>b.locks).length,beats.at(-1))
assert.equal(beats.length,211)
writeFileSync(path,JSON.stringify({chapters,beats},null,2)+'\n')
