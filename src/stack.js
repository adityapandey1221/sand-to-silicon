import {floor,cameraPath,mix,ramp} from './stage.js'
import {metal} from './metal.js'
export const steps=[
 [0,'Metal stack','This model combines 16 metal levels and 56 insulating films.','72','Layers'],
 [4,'Exploded stack','Thin local lines connect through vertical vias to the wider routes above.','16','Metal levels'],
 [8,'Layer section','The pale strip shows the insulating films. The rest is cut away to reveal the wires.','56','Dielectric films']
]
export function setup(scene,camera){
 const ground=floor(scene)
 const stack=metal(scene,true)
 return {pose(t,orbit){
   const k=ramp(.15,4,t)
   stack.update(1.95*k)
   cameraPath(camera,'stack',t,orbit,mix(1.17,1.75,k),.3+.64*k)
   ground(-.21,1.31,t)
 }}
}
