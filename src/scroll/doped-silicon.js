import * as T from 'three'
import {group,material} from '../stage.js'
import {repeat} from '../quartz-tools.js'
import {block} from './material-study.js'
import {colors} from './palette.js'

export function region(parent,type,w,h,d,x,y,z){
 const root=group(parent,type==='n'?'N type silicon':'P type silicon')
 root.position.set(x,y,z)
 const name=root.name
 block(root,material(colors[type],.25,.37),name,w,h,d,0,0,0)
 const ink=new T.MeshBasicMaterial({color:type==='n'?0x63bcb7:0xd283a9,transparent:true,opacity:.48,depthWrite:false})
 if(type==='n'){
  repeat(root,new T.CircleGeometry(.014,8),ink,'',42,(o,i)=>{
   o.position.set((i%7-3)*w*.126,(Math.floor(i/7)-2.5)*h*.13,d/2+.003)
  })
 }else{
  repeat(root,new T.PlaneGeometry(w*.068,h*.32),ink,'',13,(o,i)=>{
   o.position.set((i-6)*w*.065,-h*.035,d/2+.003)
   o.rotation.z=-.38
  })
 }
 return root
}

export function siliconDevice(parent){
 const root=group(parent,'Silicon cross-section')
 const oil=material(0x36495d,.63,.25)
 const metal=material(0xd49b66,.8,.23)
 block(root,oil,'Silicon substrate',3.30,.19,1.69,0,.13,0,.055)
 const body=region(root,'p',3.25,.59,1.64,0,.48,0)
 const n=[]
 for(const x of [-1.01,1.01]){
  n.push(region(root,'n',.9,.29,1.34,x,.65,.13))
 }
 const contacts=[]
 for(const x of [-1.01,1.01]){
  const post=group(root,x<0?'Source contact':'Drain contact')
  block(post,metal,post.name,.37,.10,.49,x,.81,.24,.022)
  block(post,metal,post.name,.17,.48,.17,x,1.03,.24,.031)
  contacts.push(post)
 }
 return {root,body,n,contacts}
}
