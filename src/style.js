import * as T from 'three'
import {mix,ramp,group,cameraPath,floor} from './stage.js'
import {wafer} from './wafer.js'
import {metal} from './metal.js'
import {buildFin,field} from './fin.js'

export const steps=[
 [0,'Silicon wafer','Chips start on a polished disc of single-crystal silicon.','300 mm','Diameter'],
 [4,'Patterned wafer','Each rectangle is a die, a single chip before it’s cut free.','300 mm','Diameter'],
 [7.2,'Interconnects','Copper lines carry signals. Vertical links called vias connect the levels.','M0–M8','Routing'],
 [10.12,'FinFET','The gate controls current between source and drain. It wraps three sides of the fin.','3 sides','Gate coverage']
]
export function setup(scene,camera){
 const ground=floor(scene)
 const w=wafer(scene)
 const routing=metal(scene)
 const device=buildFin(scene),hero=device.root,array=field(scene)
 const shadowColor=new T.Color(0x14151b)
 const background=new T.Color()
 scene.background=background
 function pose(t,orbit){
   const zoom=ramp(4,8,t),dive=ramp(8,13,t),lift=ramp(10.55,13,t)
   const axis=mix(.794,.963,ramp(0,4,t))
   const radius=axis*Math.pow(.071,zoom)*Math.pow(.045,dive)
   const center=.012*ramp(5,8,t)*(1-ramp(8,10.5,t))+.00022*dive
   camera.near=.006*radius;camera.far=100*radius
   cameraPath(camera,'style',t,orbit,radius,center,11*ramp(1.3,4,t)*(1-zoom))
   ground(-.185,1,t)
   w.root.visible=t<7.66
   w.update(t)
   routing.root.visible=t>4.7&&t<10.7
   routing.root.scale.setScalar(.042*ramp(4.7,6,t))
   const tilt=ramp(6.2,8,t)*(1-ramp(8.25,10.4,t))
   routing.root.rotation.set(-.66*tilt,-.33*tilt,0)
   routing.root.position.y=.00002+.009*tilt
   routing.update(.54*ramp(7,9.6,t),ramp(8.45,10.65,t))
   const size=.00215
   hero.visible=t>8.4
   array.root.visible=t>7.6
   hero.scale.setScalar(size)
   array.update(lift,ramp(7.6,9.1,t))
   device.section(ramp(13.55,15.37,t))
   hero.position.y=-.12*size*(1-lift)
   const cut=ramp(13.55,15.37,t)
   hero.rotation.y= .74*cut
   hero.position.x=-size*.27*cut
   hero.position.z=size*.24*cut
   hero.scale.multiplyScalar(1+.23*cut)
   background.copy(shadowColor)
 }
 return {pose}
}
