import {floor,cameraPath,mix,ramp} from './stage.js'
import {metal} from './metal.js'
export const steps=[
 [0,'Metal stack','Sixteen copper routing levels sit inside a stack of patterned films.','72','Layers'],
 [4,'Exploded stack','Thin local lines connect through vertical vias to the wider routes above.','16','Metal levels'],
 [8,'Layer section','A rear cutaway keeps 56 dielectric films visible alongside the copper routing.','56','Dielectric films']
]
export function setup(scene,camera){
 const ground=floor(scene)
 const stack=metal(scene,true)
 return {pose(t,orbit){
   const k=ramp(.15,4,t)
   stack.update(1.95*k)
   cameraPath(camera,'stack',t,orbit,mix(.97,1.55,k),.3+.64*k)
   ground(-.21,1.31,t)
 }}
}
