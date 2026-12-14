import * as T from 'three'
import {mesh,material,shader} from './stage.js'

export const tau=2*Math.PI
export const steel=material(0x96a5b5,.86,.24), light=material(0xe3e7eb,.51,.27)
export const dark=material(0x293342,.68,.33), carbon=material(0x222125,.2,.64)
export const brass=material(0xd27832,.75,.28), ivory=material(0xe4dcca,.06,.36)
export const hot=new T.MeshBasicMaterial({color:0xff8523,toneMapped:false})
export const aqua=new T.MeshBasicMaterial({color:0x58e9ff,toneMapped:false})
export function cyl(g,name,m,r,h,y,x=0,z=0,top=r,n=64){
 return mesh(g,new T.CylinderGeometry(top,r,h,n),m,name,x,y,z)
}
export function band(g,m,r,y,w=.022,name='Retaining ring',x=0,z=0){
 const ring=mesh(g,new T.TorusGeometry(r,w,8,80),m,name,x,y,z)
 ring.rotation.x=Math.PI/2
 return ring
}
export function box(g,m,name,x,y,z,w,h,d){
 return mesh(g,new T.BoxGeometry(w,h,d),m,name,x,y,z)
}
export function pipe(g,name,m,points,r=.026){
 const line=new T.CurvePath()
 const path=points.map(p=>new T.Vector3(...p))
 let last=path[0]
 for(let i=1;i<path.length;i++){
   const pt=path[i],next=path[i+1]
   const a=next?pt.clone().lerp(last,Math.min(.4,.09/last.distanceTo(pt))):pt
   line.add(new T.LineCurve3(last,a))
   if(next){
     last=pt.clone().lerp(next,Math.min(.4,.09/next.distanceTo(pt)))
     line.add(new T.QuadraticBezierCurve3(a,pt,last))
   }
 }
 const tube=mesh(g,new T.TubeGeometry(line,80,r,10,false),m,name)
 tube.userData.path=line
 return tube
}
// Annular solid with two closed cut faces. The missing sector faces the viewer.
export function shell(g,name,m,r,wall,y,h,angle=1.03,x=0){
 const s=new T.Shape()
 s.absarc(0,0,r,-Math.PI/2+angle,1.5*Math.PI-angle,false)
 s.absarc(0,0,r-wall,1.5*Math.PI-angle,-Math.PI/2+angle,true)
 s.closePath()
 const geo=new T.ExtrudeGeometry(s,{depth:h,curveSegments:48,bevelThickness:.005,bevelSize:.004,bevelSegments:2})
 return mesh(g,geo.rotateX(-Math.PI/2),m,name,x,y,0)
}
export function repeat(g,geo,m,name,count,place){
 const batch=new T.InstancedMesh(geo,m,count)
 const o=new T.Object3D()
 for(let i=0;i<count;i++){
   const color=place(o,i,i/count*tau)
   o.updateMatrix()
   batch.setMatrixAt(i,o.matrix)
   if(color)batch.setColorAt(i,color)
 }
 batch.name=name
 g.add(batch)
 return batch
}
export function bolts(g,r,y,count=18,x=0,z=0){
 return repeat(g,new T.CylinderGeometry(.027,.027,.037,6),steel,'Flange bolts',count,(o,i,a)=>{
   o.position.set(x+r*Math.sin(a),y,z+r*Math.cos(a))
 })
}
export function halo(g,x,y,z,size,colour=0xff6610){
 const s=new T.Sprite(new T.SpriteMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,color:colour}))
 s.material.onBeforeCompile=program=>{
   program.fragmentShader=program.fragmentShader.replace('#include <map_fragment>',
   'diffuseColor.a *= pow(max(0., 1.-length(vUv-.5)*2.), 3.);')
 }
 s.material.defines={USE_UV:''}
 s.position.set(x,y,z);s.scale.set(size,size,1);g.add(s)
 return s
}
export function molten(g,r,y){
 const mat=shader(`
 uniform float time;
 void main(){
   vec2 p=(vUv-.5)*2.;
   float d=length(p);
   float wave=sin(17.*p.x+sin(p.y*10.+time)+time)*sin(12.*p.y-time);
   float swirls=.5+.5*sin(28.*d+wave*3.+sin(14.*p.x+time)+time*2.);
   vec3 c=mix(vec3(1.,.29,.035),vec3(1.,.89,.36),.48+.27*wave+.21*swirls);
   c+=vec3(.18,.43,.26)*pow(d,8.);
   gl_FragColor=vec4(c,1.);
 }`,{time:{value:0}})
 const pool=mesh(g,new T.CircleGeometry(r,96),mat,'Molten silicon',0,y,0)
 pool.rotation.x=-Math.PI/2
 const glow=halo(g,0,y+.04,0,r*3.4)
 glow.material.opacity=.48
 return t=>{mat.uniforms.time.value=t}
}
