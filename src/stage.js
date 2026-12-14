import * as T from 'three'
import {shots} from './views.js'

export const mix=T.MathUtils.lerp
export const ramp=(a,b,t)=>T.MathUtils.smootherstep(t,a,b)
export const group=(parent,name='')=>{const g=new T.Group();g.name=name;parent.add(g);return g}
export function mesh(parent,geo,mat,name,...pos){
  const obj=new T.Mesh(geo,mat)
  obj.name=name||''
  if(pos.length)obj.position.set(...pos)
  parent.add(obj)
  return obj
}
export function material(color,metalness=.1,roughness=.4){
  return new T.MeshStandardMaterial({color,metalness,roughness})
}
export function shader(fragmentShader,uniforms={},opts={}){
  return new T.ShaderMaterial({uniforms,vertexShader:`
    varying vec2 vUv;
    varying vec3 world;
    void main(){
      vUv=uv;
      vec4 pos=modelMatrix*vec4(position,1.);
      world=pos.xyz;
      gl_Position=projectionMatrix*viewMatrix*pos;
    }`,fragmentShader:'varying vec2 vUv; varying vec3 world;\n'+fragmentShader,...opts})
}

// Synthetic strip lights in linear radiance. PMREM prefilters the lobes
// for rough metals so reflections follow the inspection orbit.
function studio(){
 const w=256,h=128,data=new Uint16Array(w*h*4)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const a=(x/w-.5)*2*Math.PI,b=(y/h-.5)*Math.PI
   const bar=(at,width)=>Math.exp(-Math.pow((a-at)/width,8))
   const value=.075+.48*Math.max(0,Math.sin(b))
     +((bar(-1.4,.35)*5+bar(.3,.16)*3+bar(2.5,.38)*4)*ramp(-.42,.2,b))
     +Math.exp(-Math.pow((b-1.16)*7,2))*2
   const blue=bar(-2.6,.4)*ramp(-.4,.4,b)*3
   data.set([value,value+blue*.56,value+blue,1].map(T.DataUtils.toHalfFloat),4*(x+w*y))
 }
 const tex=new T.DataTexture(data,w,h,T.RGBAFormat,T.HalfFloatType)
 tex.mapping=T.EquirectangularReflectionMapping;tex.needsUpdate=true
 return tex
}
export const env=studio()
export function lighting(scene){
 scene.environment=env
 scene.environmentIntensity=.64
 scene.add(new T.HemisphereLight(0xebf6ff,0x59493f,.75))
 for(const [x,y,z,c,k] of [[3,6,4,0xfff4e4,2.3],[-3,2,-4,0x82dfff,2.1],[-3,2,2,0xffffff,.45]]){
   const light=new T.DirectionalLight(c,k)
   light.position.set(x,y,z);scene.add(light)
 }
}
export function cameraPath(camera,name,t,orbit,radius,centerY=0,extraElevation=0){
 const keys=shots[name].locks
 let i=1
 while(i<keys.length-1&&t>keys[i][0])i++
 const from=keys[i-1],to=keys[i],f=ramp(from[0],to[0],t)
 const read=k=>mix(from[k],to[k],f)
 const az=(read(2)+orbit.x)*Math.PI/180
 const el=T.MathUtils.clamp(read(3)+extraElevation+orbit.y,5,88)*Math.PI/180
 const d=read(4)*radius
 camera.position.set(d*Math.cos(el)*Math.sin(az),centerY+d*Math.sin(el),d*Math.cos(el)*Math.cos(az))
 camera.lookAt(0,centerY,0)
 const aspect=camera.aspect, narrow=aspect<1.12
 const scale=narrow?Math.max(1,1.22/aspect):Math.max(.83,1.65/aspect)
 camera.zoom=1/scale
 camera.setViewOffset(aspect*1000,1000,narrow?0:-aspect*161,narrow?-50:0,aspect*1000,1000)
 camera.updateMatrixWorld()
}
export function floor(scene){
 const mat=shader(`
 uniform float size,time,shadow;
 float hex(vec2 p){
   vec2 s=vec2(1.73205,1.);
   vec2 a=mod(p,s)-s*.5,b=mod(p-s*.5,s)-s*.5;
   vec2 q=abs(dot(a,a)<dot(b,b)?a:b);
   return .5-max(dot(q,vec2(.866025,.5)),q.y);
 }
 void main(){
   vec2 p=world.xz/size;
   float r=length(p);
   float h=hex(p*6.4);
   float edge=1.-smoothstep(.002,.005+fwidth(h),h);
   float fade=exp(-.17*r*r);
   vec3 col=vec3(.025,.036,.054)+fade*(vec3(.071,.092,.115)+vec3(.02,.066,.085)*exp(-2.*abs(p.y+.75)));
   col+=vec3(.072,.092,.11)*edge*fade;
   float path=abs(abs(p.y+clamp(p.x*.56,-.44,.44))-1.13);
   float line=1.-smoothstep(.001,.002+fwidth(path),path);
   float pulse=pow(.5+.5*cos(4.*p.x-time*1.5),12.);
   col+=vec3(.01,.62,.72)*fade*(line*.36+exp(-path*60.)*.16)*(pulse+.15);
   col*=1.-shadow*.88*(1.-smoothstep(.6,1.14,r));
   gl_FragColor=vec4(col,1.);
 }`,{size:{value:1},time:{value:0},shadow:{value:1}})
 const plane=mesh(scene,new T.PlaneGeometry(120,120),mat,'')
 plane.rotation.x=-Math.PI/2
 return (y,size,t,shadow=1)=>{
    plane.position.y=y;plane.scale.setScalar(size)
    mat.uniforms.time.value=t;mat.uniforms.size.value=size;mat.uniforms.shadow.value=shadow
 }
}
export function release(scene){
 const all=new Set()
 scene.traverse(o=>{if(o.isSprite)all.add(o.material);if(o.isMesh){all.add(o.geometry);all.add(o.material);if(o.isInstancedMesh)all.add(o)}})
 all.forEach(m=>m.dispose())
}
