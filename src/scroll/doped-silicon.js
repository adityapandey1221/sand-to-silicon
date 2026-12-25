import * as T from 'three'
import {group,material} from '../stage.js'
import {repeat} from '../quartz-tools.js'
import {block} from './material-study.js'
import {colors} from './palette.js'

export function region(parent,type,w,h,d,x,y,z){
 const root=group(parent,type==='n'?'N type silicon':'P type silicon')
 root.position.set(x,y,z)
 const name=root.name
 const base=new T.Color(colors[type]).multiplyScalar(.86)
 block(root,material(base,.46,.24),name,w,h,d,0,0,0,.042)
 // Subtle top crystal-wafer sheen strip and clean micro-doping indicators on front face.
 const rim=material(type==='n'?0x2a948e:0xb8628a,.58,.20)
 block(root,rim,name,w-.05,.022,d-.05,0,h/2+.002,0,.008)
 const ink=new T.MeshBasicMaterial({color:type==='n'?0x73e2dc:0xf2a3c8,transparent:true,opacity:.32,depthWrite:false})
 if(type==='n'){
  repeat(root,new T.CircleGeometry(.016,10),ink,'',30,(o,i)=>{
   o.position.set((i%6-2.5)*w*.148,(Math.floor(i/6)-2)*h*.165,d/2+.004)
  })
 }else{
  repeat(root,new T.RingGeometry(.014,.023,12),ink,'',24,(o,i)=>{
   o.position.set((i%6-2.5)*w*.148,(Math.floor(i/6)-1.5)*h*.20,d/2+.004)
  })
 }
 return root
}

export function siliconDevice(parent){
 const root=group(parent,'Silicon cross-section')
 const oil=material(0x28394c,.72,.24)
 const metal=material(0xd89e66,.84,.21)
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
