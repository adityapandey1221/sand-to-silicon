import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {floor,material,mesh,ramp,shader,cameraPath} from './stage.js'
import {repeat} from './quartz-tools.js'

// Representative package with cutaway over the compute die. The overlaid
// floorplan identifies repeated units, not a vendor's die photograph.
export function accelerator(root,camera){
 const ground=floor(root)
 const copper=material(0xe29b57,.73,.27),edge=material(0x7a92a9,.85,.22)
 const black=material(0x283348,.45,.29),silicon=material(0x354b6c,.77,.18)
 const slab=(name,w,h,d,y,m)=>mesh(root,new RoundedBoxGeometry(w,h,d,2,.012),m,name,0,y,0)
 slab('Package substrate',3.08,.16,2.41,-.18,material(0x074c43,.38,.43))
 slab('Copper edge',3.085,.015,2.415,-.116,copper)
 slab('Interposer',2.64,.065,1.84,-.064,black)
 slab('Interposer edge',2.63,.013,1.83,-.032,edge)
 slab('GPU die',1.49,.115,1.51,.038,silicon)
 const base=new T.BoxGeometry()
 const bank=(o,i)=>o.position.set(i%2?1.026:-1.026,0,(Math.floor(i/2)%3-1)*.554)
 repeat(root,base,black,'Memory stack',6,(o,i)=>{bank(o,i);o.position.y=.046;o.scale.set(.38,.14,.476)})
 repeat(root,base,edge,'Stacked memory layers',42,(o,i)=>{bank(o,i);o.position.y=-.01+Math.floor(i/6)*.019;o.scale.set(.384,.006,.48)})
 repeat(root,new RoundedBoxGeometry(.382,.025,.476,2,.009),silicon,'High-bandwidth memory',6,(o,i)=>{bank(o,i);o.position.y=.128})
 repeat(root,base,copper,'Capacitor terminals',152,(o,i)=>{
   const side=i%4,a=(Math.floor(i/4)-18.5)/19
   o.position.set(side<2?a*1.35:side===2?-1.427:1.427,-.085,side>=2?a:side===0?-1.055:1.055)
   o.scale.set(side<2?.044:.104,.035,side<2?.104:.035)
 })
 repeat(root,base,black,'Decoupling capacitors',152,(o,i)=>{
   const side=i%4,a=(Math.floor(i/4)-18.5)/19
   o.position.set(side<2?a*1.35:side===2?-1.427:1.427,-.08,side>=2?a:side===0?-1.055:1.055)
   o.scale.set(side<2?.045:.061,.037,side<2?.061:.036)
 })
 repeat(root,new T.SphereGeometry(.026,8,5),edge,'Solder balls',36*28,(o,i)=>{o.position.set((i%36-17.5)*.083,-.277,(Math.floor(i/36)-13.5)*.083)})
 const mat=shader(`
 uniform float time;
 void main(){
   vec2 cell=vUv*9.;
   vec2 p=fract(cell);
   vec2 axis=abs(p-.5);
   float edge=max(axis.x,axis.y);
   float ring=smoothstep(.426,.45,edge)*(1.-smoothstep(.46,.485,edge));
   float trace=step(.55,fract(25.*p.y))*step(.21,fract(6.*p.x));
   float bus=step(.44,p.x)*step(p.x,.56);
   float lane=step(.12,fract(p.y*4.));
   float flash=pow(.5+.5*cos(floor(cell.x)*.8+floor(cell.y)*.7-time*3.),6.);
   vec3 c=mix(vec3(.048,.13,.2),vec3(.145,.4,.58),lane*trace);
   c=mix(c,vec3(.84,.5,.24),bus*.9+ring*.6);
   c+=vec3(.06,.5,.63)*flash*lane;
   c+=.35*exp(-pow(abs(vUv.x+.65*vUv.y-.6-.3*sin(time*.5))*5.,2.));
   c*=1.-smoothstep(.46,.5,edge)*.94;
   float hero=1.-step(.5,length(floor(cell)-4.));
   c+=hero*vec3(1.,.6,.21)*(.26+ring*.7);
   gl_FragColor=vec4(c,1.);
 }`,{time:{value:0}})
 const die=mesh(root,new T.PlaneGeometry(1.45,1.47),mat,'Parallel compute units',0,.096,0)
 die.rotation.x=-Math.PI/2
 return {pose(t,orbit){
   camera.near=.003;camera.far=100
   cameraPath(camera,'journey',t,orbit,1,.05+.046*ramp(65,71,t),0,[[59,'',-35,32,6.35],[65,'',18,45,6.37],[71,'',0,86,.44]])
   mat.uniforms.time.value=t
   ground(-.306,1.75,t,.96)
 },labels(t,line){
   const fade=ramp(59,60,t)*(1-ramp(65,67,t))
   line(root,[1.01,.144,-.54],'Memory',.84,.255,fade)
   line(root,[0,.097,0],'Compute units',.48,.29,fade)
   line(root,[0,.097,0],'One calculation',.51,.3,ramp(65,67,t)*(1-ramp(69,70,t)))
 }}
}
