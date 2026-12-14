import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mesh,group,material,shader} from './stage.js'
import {random} from './views.js'

export function buildFin(parent){
 const g=group(parent,'FinFET')
 const silicon=material(0x303b48,.64,.23),oxide=material(0xede6d6,.05,.48)
 const active=material(0x7fa360,.08,.34),gate=material(0xc24c30,.28,.31)
 const liner=material(0xfff7df,.09,.37),cap=material(0x98b978,.08,.3)
 function block(name,x,y,z,w,h,d,mat,r=.012){
    return mesh(g,new RoundedBoxGeometry(w,h,d,2,r),mat,name,x,y,z)
 }
 block('Silicon substrate',0,-.264,0,2,.19,1.52,silicon,.026)
 block('Isolation oxide',0,-.052,0,1.998,.24,1.518,oxide,.019)
 // Current runs along X. A continuous narrow fin connects the two
 // raised regions. Gate dielectric separates it from the three gate faces.
 block('Silicon fin',0,.244,0,1.82,.354,.132,active,.006)
 for(const sign of [-1,1]){
   block(sign===-1?'Source':'Drain',sign*.623,.236,0,.57,.34,.49,active,.045)
   block(sign===-1?'Source':'Drain',sign*.623,.405,0,.49,.016,.398,cap,.008)
   block('Gate dielectric',0,.251,sign*.078,.376,.366,.024,liner,.002)
   block('Gate electrode',0,.253,sign*.393,.36,.37,.605,gate,.006)
   block('Oxide spacer',sign*.205,.279,0,.048,.421,.189,oxide,.006)
 }
 block('Gate dielectric',0,.433,0,.376,.024,.18,liner,.002)
 block('Gate electrode',0,.55,0,.36,.224,1.392,gate,.012)
 // Soft baked contact footprints over the isolation layer.
 const shade=shader(`
   void main(){
    vec2 q=abs(vUv-.5)*vec2(2.,1.52);
    float d=length(max(q-vec2(.18,.69),0.));
    float s=length(max(abs(q-vec2(.62,0.))-vec2(.264,.22),0.));
    gl_FragColor=vec4(.062,.033,.028,.54*exp(-min(d,s)*14.));
   }`,{},{transparent:true,depthWrite:false})
 const ao=mesh(g,new T.PlaneGeometry(1.99,1.51),shade,'',0,.069,0)
 ao.rotation.x=-Math.PI/2
 return g
}
export function field(parent){
 const rand=random()
 const geo=new T.BoxGeometry()
 const mat=material(0xffffff,.18,.49)
 const parts=[],dummy=new T.Object3D(),tint=new T.Color()
 for(let i=-15;i<=15;i++)for(let j=-15;j<=15;j++){
   if(!i&&!j)continue
   const x=i*2.07,z=j*1.65
   parts.push([x,-.16,z,2,.4,1.55,0xcac6b9],[x,.18,z,1.86,.26,.49,0x799356],
     [x,.32,z,.38,.55,1.39,rand()>.5?0xbf4c2b:0x99351b])
 }
 const obj=new T.InstancedMesh(geo,mat,parts.length)
 parts.forEach(([x,y,z,w,h,d,c],i)=>{
   dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.updateMatrix()
   obj.setMatrixAt(i,dummy.matrix);obj.setColorAt(i,tint.setHex(c))
 })
 obj.name='Transistor array';parent.add(obj)
 return obj
}
