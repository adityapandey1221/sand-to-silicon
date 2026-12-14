import * as T from 'three'
import {group,material,mesh} from './stage.js'
import {random} from './views.js'
const railColors=[0xc17743,0xe69c62,0xa15a32,0xf1b477,0xb8673a,0xe2945f,0xcd7941]
export function metal(parent,stress=false){
 const rand=random(),root=group(parent,'Interconnects')
 const box=new T.BoxGeometry(), copper=material(0xffffff,.78,.23)
 const post=new T.CylinderGeometry(1,1,1,6,1,true)
 const levels=stress?16:9
 const dummy=new T.Object3D(),tint=new T.Color(),planes=[]
 function batch(g,geo,list,name){
   const obj=new T.InstancedMesh(geo,copper,list.length)
   obj.name=name;g.add(obj)
   list.forEach(([x,y,z,w,h,d,col],i)=>{
     dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.updateMatrix()
     obj.setMatrixAt(i,dummy.matrix);obj.setColorAt(i,tint.setHex(col))
   })
 }
 const white=material(0xdfd2bb,.08,.54)
 const grey=material(0x685956,.35,.36)
 const base=material(0x22272d,.75,.26)
 if(stress)mesh(root,box,base,'Silicon substrate',0,-.06,0).scale.set(2.03,.12,2.03)
 for(let i=0;i<levels;i++){
   const layer=group(root),vias=group(root)
   const n=Math.floor((stress?166:75)/(1+3*(i/levels)**2))
   const pitch=2/n,lines=[],columns=[]
   const height=stress?.042:.058
   const thick=height*(.18+.35*i/levels)
   for(let j=0;j<n;j++){
     const a=-1+pitch*(j+.5)
     let b=-1
     while(b<.998){
       const len=Math.min(1-b,(.5+rand())*(stress?.063:.24)*(1+i/levels*2))
       const width=pitch*(.36+rand()*.38),x=b+len/2
       const col=railColors[Math.floor(rand()*railColors.length)]
       if(len>.004)lines.push([a,0,x,width,thick,len*.96,col])
       b+=len+.001
     }
     if(i<levels-1){
       const nextN=Math.floor((stress?166:75)/(1+3*((i+1)/levels)**2))
       for(let z=0;z<nextN;z++){
         if(rand()>(stress?.21:.082))continue
         columns.push([a,.5,-1+2*(z+.5)/nextN,pitch*.16,1,pitch*.16,0xd38c56])
       }
     }
   }
   layer.rotation.y=vias.rotation.y=i%2*Math.PI/2
   batch(layer,box,lines,'M'+i+' · copper lines')
   if(columns.length)batch(vias,post,columns,'Copper vias')
   // Retain a strip of the surrounding dielectric at the rear section wall.
   if(stress){
     const films=group(root,'Dielectric section'),num=i<8?4:3
     for(let j=0;j<num;j++){
       const f=mesh(films,box,j===0?grey:white,'Dielectric film',0,(j+.5)/num,-.955)
       f.scale.set(2,.96/num,.09)
     }
     planes.push({layer,vias,films,height})
   }else planes.push({layer,vias,height})
 }
 return {root,update(explode){
   planes.forEach(({layer,vias,films,height},i)=>{
     const interval=height*(1+explode)
     layer.position.y=vias.position.y=interval*i
     vias.scale.y=interval
     if(films){films.position.y=interval*i;films.scale.y=height}
   })
 }}
}
