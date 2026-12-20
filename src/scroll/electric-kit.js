import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {group,mesh,material, mix} from '../stage.js'
import {colors} from './palette.js'

const pi=Math.PI
export const brass=material(0xffbb60,.72,.23), silver=material(0xc7d2dd,.84,.24)
export const black=material(0x273545,.52,.35), ceramic=material(0xe8e2d7,.08,.24)
export const copper=material(colors.copper,.71,.25)
export const cyan=new T.MeshBasicMaterial({color:colors.electron,toneMapped:false})
export const orb=new T.SphereGeometry(1,16,12)
export function ball(parent,m,x,y,z,r){
  const o=mesh(parent,orb,m,'',x,y,z)
  o.scale.setScalar(r)
  return o
}
export function can(parent,m,x,y,z,r,h){
  return mesh(parent,new T.CylinderGeometry(r,r,h,40),m,'',x,y,z)
}
export function box(parent,m,x,y,z,w,h,d,r=.04){
  return mesh(parent,new RoundedBoxGeometry(w,h,d,2,r),m,'',x,y,z)
}
export function tube(parent,m,path,r,n=36){
  const points=path.map(p=>new T.Vector3(...p))
  const curve=new T.CatmullRomCurve3(points)
  return mesh(parent,new T.TubeGeometry(curve,n,r,12),m,'')
}
export function interact(o,label,click){
  o.userData={label,click,pickable:!!click}
  return o
}
function texture(w,h,paint){
  const canvas=document.createElement('canvas')
  canvas.width=w;canvas.height=h
  paint(canvas.getContext('2d'))
  const tex=new T.CanvasTexture(canvas)
  tex.colorSpace=T.SRGBColorSpace
  return tex
}
export function tag(g,s,x,y,z,w,tint='#fff'){
  const ratio=Math.max(1,s.length*.51+.55)
  const map=texture(Math.ceil(82*ratio),82,ctx=>{
    ctx.font='600 56px "Inter Variable", Arial,sans-serif'
    ctx.fillStyle=tint
    ctx.shadowColor='#000';ctx.shadowBlur=6
    ctx.textBaseline='middle';ctx.textAlign='center'
    ctx.fillText(s,ctx.canvas.width/2,44,ctx.canvas.width-6)
  })
  const sprite=new T.Sprite(new T.SpriteMaterial({map,depthWrite:false,toneMapped:false}))
  sprite.position.set(x,y,z);sprite.scale.set(w,w/ratio,1)
  g.add(sprite)
  return sprite
}
function radial(){
  return texture(96,96,ctx=>{
    const grd=ctx.createRadialGradient(48,48,0,48,48,48)
    for(const [i,a] of [[0,1],[.15,.72],[.4,.34],[.7,.09],[1,0]])grd.addColorStop(i,'rgba(255,255,255,'+a+')')
    ctx.fillStyle=grd;ctx.fillRect(0,0,96,96)
  })
}
let glowTexture
export function glow(g,x,y,z,r,color){
  const s=new T.Sprite(new T.SpriteMaterial({map:glowTexture??=radial(),color,transparent:true,depthWrite:false,toneMapped:false,blending:T.AdditiveBlending}))
  g.add(s);s.position.set(x,y,z);s.scale.set(r,r,1)
  return s
}
export function shadow(g,x,z,w,d,y=.005){
  const s=mesh(g,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:glowTexture??=radial(),color:0x000000,transparent:true,depthWrite:false,opacity:.95}),'',x,y,z)
  s.rotation.x=-pi/2
}
export function glass(color=0x87c9fe,reflection=1){
  return new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{tint:{value:new T.Color(color)},reflection:{value:reflection}},
    vertexShader:`varying vec3 n,v;
    void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      n=normalMatrix*normal;
      v=-p.xyz;
      gl_Position=projectionMatrix*p;
    }`,
    fragmentShader:`varying vec3 n,v;
    uniform vec3 tint;
    uniform float reflection;
    void main(){
      vec3 N=normalize(n), V=normalize(v);
      vec3 R=reflect(-V,N);
      float rim=pow(1.-clamp(dot(N,V),0.,1.),2.6);
      float strip=pow(max(0.,dot(R,normalize(vec3(-.94,.71,.1)))),28.);
      float line=(1.-smoothstep(.08,.12,abs(R.x-.7)))*smoothstep(0.,.25,R.y)*smoothstep(-.4,.1,R.z);
      float shine=reflection*(strip*1.4+line*.68+pow(max(0.,dot(R,normalize(vec3(.8,.5,-.7)))),16.));
      gl_FragColor=vec4(mix(tint, vec3(1.), clamp(shine,0.,1.)), min(.96,.055+rim*mix(.57,.93,reflection)+shine*.82));
      #include <colorspace_fragment>
    }`
  })
}

function terminal(g,x,z,y=.25){
  can(g,black,x,.1,z,.17,.2)
  can(g,brass,x,y/2,z,.122,y)
  can(g,silver,x,y,z,.086,.032)
  box(g,black,x,y+.018,z,.14,.01,.023,.003).rotation.y=.51
}

export function lamp(g){
  const body=group(g)
  body.position.set(-1.5,0,0)
  shadow(body,0,0,2,1.9)
  for(const z of [-.51,.51])terminal(body,0,z)
  can(body,black,0,.05,0,.56,.1)
  for(const [r,y,h] of [[.54,.125,.1],[.48,.18,.06],[.4,.235,.06],[.37,.29,.12]])can(body,ceramic,0,y,0,r,h)
  can(body,black,0,.37,0,.32,.08)
  can(body,brass,0,.55,0,.286,.34)
  for(let i=0;i<5;i++)can(body,silver,0,.42+.066*i,0,.31,.038)
  can(body,copper,0,.732,0,.312,.042)
  const shell=new T.SplineCurve([[.274,.74],[.281,.91],[.32,1.04],[.51,1.34],[.596,1.59],[.566,1.83],[.439,2.017],[.25,2.13],[.09,2.16],[0,2.17]].map(a=>new T.Vector2(...a)))
  interact(mesh(body,new T.LatheGeometry(shell.getPoints(40),64),glass(),'Glass bulb'),'Glass bulb')
  can(body,silver,0,.87,0,.062,.23)
  for(const s of [-1,1])tube(body,silver,[[s*.053,.83,0],[s*.1,1.19,0],[s*.198,1.44,0],[s*.206,1.67,0]],.014)
  const wire=new T.MeshStandardMaterial({color:0x9f6331,metalness:.65,roughness:.24,emissive:0xffac30})
  const turns=Array.from({length:145},(_,i)=>[mix(-.206,.206,i/144),1.66+.052*Math.cos(i*pi/8),.052*Math.sin(i*pi/8)])
  interact(tube(body,wire,turns,.015,240),'Filament')
  const a=glow(body,0,1.66,0,1.32,0xffbc45)
  const b=glow(body,0,1.66,0,3.5,0xff7010)
  const light=new T.PointLight(0xff9b38,2.5,4)
  light.position.set(0,1.66,0);body.add(light)
  return strength=>{
    wire.emissiveIntensity=18*strength
    light.intensity=1.54*strength
    a.material.opacity=1.8*strength
    b.material.opacity=.63*strength
  }
}

export function cell(g){
  const body=group(g)
  body.position.set(1.5,.375,0)
  body.rotation.x=pi/2
  shadow(g,1.5,0,1.7,3.1)
  for(const z of [-.68,.68])box(g,black,1.5,.085,z,.8,.17,.2)
  const bodyMat=material(0x18293b,.45,.25)
  interact(can(body,bodyMat,0,-.233,0,.343,1.34),'Battery')
  can(body,copper,0,.634,0,.344,.394)
  for(const y of [-.923,.845])can(body,silver,0,y,0,.343,.055)
  can(body,black,0,.885,0,.252,.03)
  can(body,brass,0,.929,0,.174,.086)
  can(body,ceramic,0,.43,0,.347,.023)
  for(const s of [-1,1]){
    const y=s>0?.64:-.733
    box(body,ceramic,0,y,-.347,.23,.038,.016)
    if(s>0)box(body,ceramic,0,y,-.347,.038,.242,.016)
  }
  // Small raised ribs catch the edge light.
  for(let i=0;i<5;i++)can(body,black,0,-.43+i*.049,0,.346,.018)
}

export function lever(g,toggle){
  const base=group(g)
  base.position.z=1.22
  box(base,black,0,.064,0,1.49,.128,.54,.056)
  for(const x of [-.55,.55])terminal(base,x,0,.268)
  shadow(g,0,1.22,2.6,1)
  const arm=group(base)
  arm.position.set(-.55,.304,0)
  box(arm,copper,.55,0,0,1.24,.078,.18,.023)
  can(arm,ceramic,1.06,.135,0,.065,.22)
  can(arm,black,1.06,.25,0,.118,.09)
  can(arm,brass,0,.056,0,.08,.043)
  base.traverse(o=>{if(o.isMesh)interact(o,'Switch',toggle)})
  return lift=>arm.rotation.z=lift*.84
}

export function pump(g){
  const body=group(g)
  body.position.set(1.5,.35,0)
  can(body,black,0,-.18,0,.49,.32)
  can(body,silver,0,0,0,.505,.1)
  can(body,material(0x11598b,.35,.32),0,.05,0,.445,.04)
  can(body,brass,0,.161,0,.099,.115)
  const rotor=group(body)
  for(let i=0;i<9;i++){
    const blade=group(rotor)
    blade.rotation.y=i*2*pi/9
    box(blade,ceramic,.217,.122,0,.312,.094,.052,.012).rotation.y=.46
  }
  interact(can(body,glass(),0,.174,0,.442,.069),'Pump')
  for(const z of [-.88,.88]){
    can(body,material(0x295670,.6,.26),0,0,.748*z,.143,.497).rotation.x=pi/2
    const ring=can(body,silver,0,0,z,.215,.122)
    ring.rotation.x=pi/2
  }
  shadow(g,1.5,0,1.7,1.8)
  return phase=>rotor.rotation.y=phase
}
