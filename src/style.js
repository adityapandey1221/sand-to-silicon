import * as T from 'three'
import {mix,ramp,group,cameraPath,floor} from './stage.js'
import {wafer} from './wafer.js'
import {metal} from './metal.js'
import {buildFin,field} from './fin.js'

export const steps=[
 [0,'Silicon wafer','A polished disc of single-crystal silicon forms the foundation of a microchip.','300 mm','Diameter'],
 [4,'Patterned wafer','Repeated cycles of patterning and deposition build many dies on one wafer.','300 mm','Diameter'],
 [8,'Interconnects','Layers of copper lines and vertical vias connect the transistors below.','M0–M8','Routing'],
 [13,'FinFET','A gate wraps three sides of a silicon fin to control current between source and drain.','3 sides','Gate coverage']
]
export function setup(scene,camera){
 const ground=floor(scene)
 const w=wafer(scene)
 const routing=metal(scene)
 const hero=buildFin(scene),array=field(scene)
 const shadowColor=new T.Color(0x14151b)
 const background=new T.Color()
 scene.background=background
 function pose(t,orbit){
   const zoom=ramp(4,8,t),dive=ramp(8,13,t),lift=ramp(10.55,13,t)
   const axis=mix(.66,.82,ramp(0,4,t))
   const radius=axis*Math.pow(.053,zoom)*Math.pow(.057,dive)
   const center=.006*ramp(5,8,t)-.006*ramp(8,11,t)
   camera.near=.006*radius;camera.far=100*radius
   cameraPath(camera,'style',t,orbit,radius,center,11*ramp(1.3,4,t)*(1-zoom))
   ground(-.235,1,t)
   w.root.visible=t<7.1
   w.update(t)
   routing.root.visible=t>4.7&&t<11.3
   routing.root.scale.setScalar(.042*ramp(4.7,6,t))
   routing.root.position.y=.00002+.23*ramp(8.55,11.4,t)
   routing.update(.42*ramp(7,9.6,t))
   const size=.00215
   hero.visible=array.visible=t>8.55
   hero.scale.setScalar(size)
   array.scale.setScalar(size)
   array.position.y=-size*(.36+lift*1.65)
   hero.position.y=-.12*size*(1-lift)
   array.material.color.setScalar(1-.89*lift)
   background.copy(shadowColor)
 }
 return {pose}
}
