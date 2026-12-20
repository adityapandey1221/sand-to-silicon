import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {group, mesh, material} from '../stage.js'
import {colors} from './palette.js'

const pi=Math.PI
const round=(w,h,d,r)=>new RoundedBoxGeometry(w,h,d,2,r)
const disc=(r,depth,sides=48)=>new T.CylinderGeometry(r,r,depth,sides).rotateX(pi/2)
const ring=(r,tube)=>new T.TorusGeometry(r,tube,8,48)

// Bake small hardware details into one draw per finish, shared by all eight units.
function assembly(){
 const parts=[]
 return {
  add(geo,color,x,y,z){
   const g=geo.index?geo.toNonIndexed():geo
   g.translate(x,y,z)
   const n=g.getAttribute('position').count
   const values=new Float32Array(n*3)
   const c=new T.Color(color)
   for(let i=0;i<n;i++)c.toArray(values,i*3)
   g.setAttribute('color', new T.BufferAttribute(values,3))
   parts.push(g)
  },
  build(metalness,roughness){
   const mat=material(0xffffff,metalness,roughness)
   mat.vertexColors=true
   return new T.Mesh(mergeGeometries(parts),mat)
  }
 }
}
const alloy=0x8e9da9, dark=0x131a22, graphite=0x303e4a
export function buildModule(){
 const unit=new T.Group()
 const plate=assembly(),trim=assembly(), lever=assembly()
 plate.add(round(1.81,4.8,.32,.12),dark,0,0,-.19)
 plate.add(round(1.765,4.755,.082,.04),graphite,0,0,-.025)
 trim.add(round(1.798,4.79,.048,.02),alloy,0,0,-.06)
 // Ferrules, socket, engraved index marks.
 const ly=1.345,sy=-.54
 for(const [x,y] of [[.685,2.16],[-.685,2.16],[.685,-2.16],[-.685,-2.16]]){
  plate.add(disc(.106,.012,20),dark,x,y,.018)
  trim.add(disc(.078,.032,20),0x929ba6,x,y,.031)
  trim.add(disc(.042,.016,6),dark,x,y,.043)
 }
 for(const [y,r] of [[ly,.635],[sy,.53]]){
  plate.add(disc(r+.062,.015),0x0b1117,0,y,.024)
  trim.add(disc(r,.074),0x677481,0,y,.045)
  trim.add(ring(r-.036,.04),alloy,0,y,.08)
  plate.add(disc(r-.07,.08),dark,0,y,.11)
 }
 trim.add(ring(.526,.024),0x8996a5,0,ly,.152)
 for(const sign of [-1,1]){
  for(let i=-2;i<=2;i++)plate.add(new T.BoxGeometry(.085+(i===0?.075:0),.018,.01),0xb5c5d6,sign*.709,sy+i*.21,.022)
  plate.add(round(.022,.38,.012,.005),0x758090,sign*.642,.43,.02)
 }
 trim.add(disc(.462,.127,6),0x9ba8b6,0,sy,.165)
 trim.add(disc(.369,.13),dark,0,sy,.19)
 trim.add(ring(.335,.028),alloy,0,sy,.254)
 trim.add(new T.SphereGeometry(.309,32,16),0x46515b,0,sy,.18)
 plate.add(round(.88,.526,.054,.026),0x677481,0,-1.84,.009)
 plate.add(round(.84,.49,.056,.027),0x050b14,0,-1.84,.021)
 unit.add(plate.build(.38,.58),trim.build(.74,.34))
 const pivot=group(unit)
 pivot.position.set(0,sy,.19)
 lever.add(new T.CylinderGeometry(.121,.075,.72,32).rotateX(pi/2),alloy,0,0,.575)
 lever.add(disc(.17,.12,32),dark,0,0,.899)
 lever.add(new T.CapsuleGeometry(.165,.215,4,32).rotateX(pi/2),0xb4c0cc,0,0,1.181)
 for(let i=0;i<4;i++)lever.add(new T.TorusGeometry(.166,.007,4,32),0x627283,0,0,1.09+i*.048)
 pivot.add(lever.build(.66,.38))

 // The warm diffuser sits below a polished lens. The reflected light bars
 // are integrated into the lens shader to avoid transparent glass sorting.
 const lensMat=new T.ShaderMaterial({
  uniforms:{level:{value:0},onColor:{value:new T.Color(colors.one)},offColor:{value:new T.Color(colors.zero)}},
  vertexShader:`varying vec3 N,V,local;
    void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      local=position;
      V=-p.xyz;
      N=normalMatrix*normal;
      gl_Position=projectionMatrix*p;
    }`,
  fragmentShader:`varying vec3 N,V,local;
   uniform float level;
   uniform vec3 onColor,offColor;
   void main(){
     vec3 n=normalize(N), v=normalize(V), r=reflect(-v,n);
     float radius=length(local.xy)*2.;
     float center=1.-smoothstep(.32,1.,radius);
     float edge=pow(1.-max(0.,dot(n,v)),2.);
     float ribs=sin(240.*radius)*.025;
     vec3 c=mix(offColor*(.28+.48*center+.14*n.y+ribs),
          onColor*(.7+center*1.45+ribs)+vec3(.76,.40,.11)*center*center,level);
     c+=vec3(.42,.7,.98)*edge*.55;
     c+=vec3(.4,.65,.94)*pow(max(0.,dot(r,normalize(vec3(-.55,.68,.51)))),10.)*.22;
     float bar=length((r.xy-vec2(-.37,.685))*vec2(1.,4.));
     c+=vec3(.86,.94,1.)*(1.-smoothstep(.15,.23,bar))*step(0.,r.z)*.32;
     c+=.29*pow(max(0.,dot(r,normalize(vec3(.66,-.33,.49)))),64.);
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
   }`
 })
 const lens=mesh(unit,new T.SphereGeometry(.499,48,24,0,2*pi,0,pi/2).rotateX(pi/2),lensMat,'Lamp',0,ly,.154)
 lens.scale.z=.72
 mesh(unit,new T.PlaneGeometry(3.3,3.3),new T.ShaderMaterial({
  transparent:true,depthWrite:false, blending:T.AdditiveBlending,
  vertexShader:'varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 q;void main(){
    float d=length(q);
    gl_FragColor=vec4(1.,.38,.055,exp(-10.*d)*.89*(1.-smoothstep(.32,.5,d)));
  }`
 }),'Halo',0,ly,.527)
 mesh(unit,new T.PlaneGeometry(.76,.45),new T.MeshBasicMaterial({toneMapped:false}),'Readout',0,-1.84,.052)
 return unit
}
export function display(parent,w,h,width,height){
 const canvas=document.createElement('canvas')
 canvas.width=width
 canvas.height=height
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 const plane=mesh(parent,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
  map,toneMapped:false,transparent:true,depthWrite:false
 }))
 const ctx=canvas.getContext('2d')
 let previous
 return {
  plane,map,
  draw(key,paint){
   if(previous===key)return
   previous=key
   ctx.clearRect(0,0,width,height)
   ctx.save()
   paint(ctx)
   ctx.restore()
   map.needsUpdate=true
  }
 }
}

export function phone(parent,width,bankWidth,columns){
 const holder=group(parent)
 mesh(holder,round(width,7.5,.28,.125),material(0x8d9dab,.85,.26),'Frame',0,0,.09)
 mesh(holder,round(width-.12,7.39,.19,.09),material(0x0d141d,.35,.17),'Glass',0,0,.151)
 mesh(holder,round(1.21,.22,.06,.03),material(0x030408),'Camera',0,3.38,.236)
 const grid=display(holder,bankWidth,bankWidth,columns*96,columns*96)
 grid.plane.position.z=.32
 grid.draw(true,ctx=>{
  for(let i=0;i<columns**2;i++){
   const x=(i%columns)*96+48,y=Math.floor(i/columns)*96+48
   ctx.fillStyle='#3b4e63'
   ctx.beginPath();ctx.roundRect(x-45,y-45,90,90,7);ctx.fill()
   ctx.fillStyle='#09131d'
   ctx.beginPath();ctx.arc(x,y,34,0,2*pi);ctx.fill()
   ctx.fillStyle=i%3===1?'#ff982f':'#667787'
   ctx.beginPath();ctx.arc(x,y,28,0,2*pi);ctx.fill()
  }
 })
 const sample=group(parent)
 const grain=mesh(sample,new T.DodecahedronGeometry(.36,0),new T.MeshStandardMaterial({
  color:0xe2eaf2,metalness:.24,roughness:.23,flatShading:true
 }),'Quartz sample',0,0,.5)
 return {holder,sample,grain,grid:grid.plane}
}
