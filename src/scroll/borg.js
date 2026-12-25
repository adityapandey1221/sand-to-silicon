// Tiny Tapeout IHP26a project 13, converted by scripts/layout.py.
// Physical X/Y, schematic layer heights. Never infer the netlist instance from a cell type.
import * as T from 'three'
import {group,material,mesh} from '../stage.js'
import borg from './borg.json' with {type:'json'}
export const net=borg.net
const palette=[0x4fba9c,0xb84328,0xf7d9b2,0xc98257,0xfac98a,0x75a8c6,0xffd28f,0xd99354,0xffcf75,0x87b5d8,0xffdf91,0xc39063,0xffdd97,0xe7b579]
export function buildBorg(scene){
 const root=group(scene)
 const layers=borg.layers.map(([id,polys],index)=>{
   const shapes=polys.map(poly=>new T.Shape(poly.map(([x,y])=>new T.Vector2(x,y))))
   const geo=new T.ExtrudeGeometry(shapes,{depth:1,bevelEnabled:false})
   const object=mesh(root,geo,material(palette[index],.47,.29),'IHP layer '+id+'/0')
   object.userData.label=object.name
   object.rotation.x=-Math.PI/2
   return object
 })
 const silicon=mesh(root,new T.BoxGeometry(8,.2,6),material(0x293b4b,.68,.35),'Silicon',0,-.11,0)
 return {root,spread(amount,ceiling){
   const pitch=.075+amount*.24
   for(let i=0;i<layers.length;i++){
     const obj=layers[i],vertical=i>=2&&i%2===0
     obj.visible=i<=ceiling
     obj.position.y=pitch*i
     obj.scale.z=vertical?pitch:.065
   }
 }}
}
