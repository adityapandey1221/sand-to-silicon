// Tiny Tapeout IHP26a project 13, converted by scripts/layout.py.
// Physical X/Y, schematic layer heights. Never infer the netlist instance from a cell type.
import * as T from 'three'
import {group,material,mesh} from '../stage.js'
import borg from './borg.json' with {type:'json'}
export const net=borg.net
const palette=[
  [0x45c89e,.30,.28], // Active
  [0xc84a2d,.36,.28], // Poly gate
  [0xf9dfb0,.84,.22], // Contact
  [0xd98a52,.88,.20], // Metal 1
  [0xffd68e,.86,.22], // Via 1
  [0x6ea9d6,.88,.22], // Metal 2
  [0xffd482,.86,.22], // Via 2
  [0xe59854,.90,.19], // Metal 3
  [0xffcf75,.86,.22], // Via 3
  [0x86bce6,.88,.22], // Metal 4
  [0xffdf91,.86,.22], // Via 4
  [0xd49257,.90,.19], // Metal 5
  [0xffe29c,.86,.22], // TopVia
  [0xf0bc72,.92,.18], // TopMetal
]
export function buildBorg(scene){
 const root=group(scene)
 const layers=borg.layers.map(([id,polys],index)=>{
   const shapes=polys.map(poly=>new T.Shape(poly.map(([x,y])=>new T.Vector2(x,y))))
   const geo=new T.ExtrudeGeometry(shapes,{depth:1,bevelEnabled:false})
   const [col,m,r]=palette[index]??[0xe7b579,.85,.22]
   const object=mesh(root,geo,material(col,m,r),'IHP layer '+id+'/0')
   object.userData.label=object.name
   object.rotation.x=-Math.PI/2
   return object
 })
 mesh(root,new T.BoxGeometry(8,.22,6),material(0x1b2c3e,.84,.18),'Silicon',0,-.12,0)
 mesh(root,new T.BoxGeometry(8.18,.08,6.18),material(0x0d1722,.70,.32),'Silicon base',0,-.25,0)
 return {root,spread(amount,ceiling){
   const pitch=.075+amount*.24
   for(let i=0;i<layers.length;i++){
     const obj=layers[i],vertical=i>=2&&i%2===0
     obj.visible=i<=ceiling
     obj.position.y=pitch*i
     obj.scale.z=vertical?pitch:.068
   }
 }}
}
