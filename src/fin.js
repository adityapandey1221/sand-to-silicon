import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mesh,group,material,shader} from './stage.js'


export function buildFin(parent){
 const g=group(parent,'FinFET'), cut=[]
 const silicon=material(0x303b48,.64,.23),oxide=material(0xede6d6,.05,.48)
 const active=material(0x7fa360,.08,.34),gate=material(0xc24c30,.28,.31)
 const liner=material(0xfff7df,.09,.37),cap=material(0x98b978,.08,.3)
 function block(name,x,y,z,w,h,d,mat,r=.012){
    const part=mesh(g,new RoundedBoxGeometry(w,h,d,2,r),mat,name,x,y,z)
    cut.push({part,x,w})
    return part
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

   block('Oxide spacer',sign*.205,.279,0,.048,.421,.189,oxide,.006)
 }
 block('Gate dielectric',0,.433,0,.376,.024,.18,liner,.002)
 // One continuous U profile avoids an artificial seam across the gate.
 const outline=new T.Shape()
 for(const [i,[z,y]] of [[-.69,.07],[-.09,.07],[-.09,.445],[.09,.445],[.09,.07],[.69,.07],[.69,.67],[-.69,.67]].entries()){
   if(i===0)outline.moveTo(-z,y)
   else outline.lineTo(-z,y)
 }
 outline.closePath()
 const body=new T.ExtrudeGeometry(outline,{depth:.35,bevelSize:.004,bevelThickness:.005,bevelSegments:3})
 body.translate(0,0,-.175).rotateY(Math.PI/2)
 cut.push({part:mesh(g,body,gate,'Gate electrode'),x:0,w:.36})
 // Soft baked contact footprints over the isolation layer.
 const shade=shader(`
   uniform float trim;
   void main(){
    vec2 q=abs(vec2(mix(trim*.5-0.5,0.5,vUv.x),vUv.y-.5))*vec2(2.,1.52);
    float d=length(max(q-vec2(.18,.69),0.));
    float s=length(max(abs(q-vec2(.62,0.))-vec2(.264,.22),0.));
    gl_FragColor=vec4(.062,.033,.028,.54*exp(-min(d,s)*14.));
   }`,{trim:{value:0}},{transparent:true,depthWrite:false})
 const ao=mesh(g,new T.PlaneGeometry(1.99,1.51),shade,'',0,.069,0)
 ao.rotation.x=-Math.PI/2
 return {root:g,section(amount){
    const plane=-1.02*(1-amount)
    for(const {part,x,w} of cut){
      const left=Math.max(plane,x-w/2),right=x+w/2
      part.visible=right>left
      part.scale.x=Math.max(0,(right-left)/w)
      part.position.x=(left+right)/2
    }
    shade.uniforms.trim.value=amount
    ao.scale.x=1-.5*amount
    ao.position.x=.5*amount
  }}
}
// Distant array in the focal falloff. A softened procedural tile replaces
// subpixel transistors beyond the inspection window.
export function field(parent){
 const mat=shader(`
 uniform float lift,enter;
 float box(vec2 p, vec2 b, float blur){
   vec2 d=abs(p)-b;
   return 1.-smoothstep(-blur,blur,max(d.x,d.y));
 }
 void main(){
   vec2 coord=world.xz/vec2(.00445,.00355);
   vec2 cell=floor(coord+.5);
   vec2 uv=fract(coord+.5)-.5;
   float blur=.013+.065*lift;
   float tile=box(uv,vec2(.47),blur);
   vec3 bg=vec3(.048,.068,.092);
   vec3 c=vec3(.75,.73,.67)*tile;
   c*=.69+.31*smoothstep(-.47,-.4,uv.y);
   c*=1.-.51*box(uv+vec2(.018,-.036),vec2(.46,.28),blur+.04);
   c=mix(c,vec3(.29,.39,.21),box(uv,vec2(.44,.25),blur));
   c=mix(c,vec3(.59,.73,.38),box(uv-vec2(.008,.026),vec2(.413,.184),blur));
   c*=1.-.49*box(uv+vec2(.025,-.018),vec2(.14,.44),blur+.028);
   c=mix(c,vec3(.94,.90,.78),box(uv,vec2(.13,.13),blur));
   c=mix(c,vec3(.53,.14,.07),box(uv,vec2(.10,.42),blur));
   c=mix(c,vec3(.91,.41,.24),box(uv-vec2(.012,.03),vec2(.09,.39),blur));
   float light=.75+.22*sin(cell.x+cell.y*3.);
   float fade=(.87-.74*lift)*exp(-length(coord)*.088);
   gl_FragColor=vec4(mix(vec3(.078,.082,.106),mix(bg,c*light,fade),enter),1.);
 }`,{lift:{value:0},enter:{value:0}})
 const surface=mesh(parent,new T.PlaneGeometry(.5,.5),mat,'Transistor array')
 surface.rotation.x=-Math.PI/2
 return {root:surface,update(k,enter){
   mat.uniforms.enter.value=enter
   mat.uniforms.lift.value=k
   surface.position.y=-.00215*(.48+5*k)
 }}
}
