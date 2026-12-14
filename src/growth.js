import * as T from 'three'
import {group,mesh,ramp,mix,material,shader} from './stage.js'
import {tau,steel,dark,light,brass,carbon,ivory,aqua,cyl,band,bolts,shell,repeat,molten,halo} from './quartz-tools.js'
import {wafer} from './wafer.js'

function puller(g){
 const vessel=group(g)
 cyl(vessel,'Rotating pedestal',dark,.83,.21,.14)
 bolts(vessel,.74,.25)
 cyl(vessel,'Graphite support',carbon,1.04,.48,.5,0,0,1.12)
 band(vessel,steel,1.06,.41,.059)
 shell(vessel,'Heater',dark,1.13,.083,.73,.43,1.21)
 shell(vessel,'Quartz crucible',ivory,1.01,.092,.72,.54,1.21)
 shell(vessel,'Heating element',brass,1.15,.03,.86,.048,1.21)
 shell(vessel,'Heating element',brass,1.15,.03,1.03,.048,1.21)
 const spin=group(vessel)
 const pool=molten(spin,.927,1.02)
 const liquid=shader(`
   void main(){
     float d=vUv.y;
     float wave=.03*sin(vUv.x*88.)+.015*cos(vUv.x*201.);
     vec3 c=mix(vec3(.62,.09,.015),vec3(1.,.46,.034),smoothstep(-.08,.77,d+wave));
     c+=vec3(1.,.4,.28)*smoothstep(.79,1.,d+wave*.48);
     gl_FragColor=vec4(c,1.);
   }`)
 mesh(spin,new T.CylinderGeometry(.924,.903,.28,128,1,true),liquid,'Silicon melt',0,.88,0)
 repeat(spin,new T.BoxGeometry(.047,.12,.01),steel,'Rotation marks',36,
   (o,i,a)=>{o.position.set(1.101*Math.sin(a),.603,1.101*Math.cos(a));o.rotation.y=a})
 const shine=halo(vessel,0,1,.7,1.2)
 const charge=group(vessel)
 const raw=material(0x9cacc3,.74,.31)
 raw.flatShading=true
 for(let i=0;i<17;i++){
   const piece=mesh(charge,new T.IcosahedronGeometry(.103,0),raw,'Polysilicon fragment',.13*Math.cos(3*i),.14*Math.sin(4*i),.12*Math.cos(i))
   piece.rotation.set(.6*i,i,1.6*i)
 }
 const ring=band(vessel,new T.MeshBasicMaterial({color:0xfff4c4}),.44,1.031,.013,'Growth interface')
 const hot=new T.PointLight(0xff761e,1.9,1.56)
 hot.position.set(0,1.15,.31);vessel.add(hot)
 return {vessel,update(t,diameter){
   const drop=ramp(45.9,48.4,t)
   charge.position.set(-1.6+drop*1.18,2.24-1.52*drop,.29)
   charge.rotation.y=t*.74
   charge.visible=t<48.4&&t>=46.5
   spin.rotation.y=-t*.58
   pool(t)
   ring.scale.setScalar(diameter)
   ring.visible=diameter>0
   shine.material.opacity=.6
   vessel.position.y=-3*ramp(58,62,t)
   vessel.visible=t<62
 }}
}
// Circumferential striations on the as-grown ingot catch the strip light.
function boule(){
 const mat=material(0x818894,.84,.213)
 mat.onBeforeCompile=p=>{
   p.fragmentShader=p.fragmentShader.replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     float h=dot(vViewPosition,vec3(viewMatrix[1]));
     diffuseColor.rgb*=.97+.025*sin(h*510.)+.02*cos(h*98.)+.012*sin(h*333.);
     roughnessFactor+=.054*(.5+.5*cos(h*303.))*(1.-smoothstep(.004,.013,fwidth(h)));
   `)
 }
 return mat
}
export function growth(g){
 const tool=puller(g)
 const crystal=group(g),silicon=boule()
 const grip=group(crystal)
 cyl(grip,'Seed crystal',silicon,.044,.29,.15)
 cyl(grip,'Seed holder',steel,.096,.17,.352)
 band(grip,brass,.093,.297,.014)
 cyl(grip,'Pull shaft',dark,.052,.43,.64)
 const shoulder=cyl(crystal,'Crystal shoulder',silicon,.44,.31,0,0,0,.044,112)
 const body=cyl(crystal,'Single-crystal ingot',silicon,.44,1,0,0,0,.44,112)
 const tail=cyl(crystal,'Tail',silicon,.048,.21,0,0,0,.44,112)
 const grinder=group(crystal)
 cyl(grinder,'Grinding wheel',steel,.24,.34,0)
 cyl(grinder,'Abrasive',carbon,.252,.26,0)
 cyl(grinder,'Spindle',brass,.09,.49,0)
 const saw=group(crystal)
 // The wire web travels along Z as the rollers descend relative to the ingot.
 const pitch=1.64/32
 for(const z of [-.71,.71]){
   cyl(saw,'Wire guide roller',dark,.118,1.93,-.118,0,z)
   for(const y of [-.945,.945]){
     cyl(saw,'Roller hub',brass,.134,.093,y,0,z)
     cyl(saw,'Axle',steel,.059,.23,y,0,z)
   }
 }
 const wire=material(0xe3e8ef,.4,.29)
 repeat(saw,new T.CylinderGeometry(.004,.004,1.42,6),wire,'Diamond wire web',31,(o,i)=>{
   o.position.set(0,-.82+pitch*(i+1),0)
   o.rotation.x=Math.PI/2
 })
 const sliced=group(crystal)
 const raw=material(0x53606b,.57,.46)
 const discs=[]
 for(let i=0;i<32;i++)discs.push(cyl(sliced,'Sawn wafer',raw,.417,pitch,0,0,0,.417,96))
 const finished=wafer(g)
 const plates=group(g)
 for(const side of [-1,1]){
   const lap=group(plates)
   cyl(lap,'Lapping plate',dark,1.03,.15,.107*side)
   cyl(lap,'Abrasive face',ivory,1.024,.018,.027*side)
   cyl(lap,'Drive hub',steel,.32,.12,.216*side)
   cyl(lap,'Spindle',brass,.113,.24,.35*side)
   for(const r of [.48,.78,.975])band(lap,steel,r,.18*side,.012)
   bolts(lap,.64,.182*side)
 }
 const rinse=group(g)
 cyl(rinse,'Rinse head',steel,.47,.086,.67)
 cyl(rinse,'Rinse feed',dark,.11,.26,.82)
 repeat(rinse,new T.CylinderGeometry(.004,.008,.63,6),aqua,'Rinse water',26,(o,i,a)=>{
   o.position.set(.43*Math.sin(a),.32,.43*Math.cos(a))
 })
 const bath=group(g)
 const solution=material(0x50bdc2,.13,.19)
 solution.transparent=true;solution.opacity=.54;solution.depthWrite=false
 cyl(bath,'Etchant',solution,1.065,.192,0)
 cyl(bath,'Etch bath',dark,1.102,.083,-.125)
 band(bath,steel,1.067,.087,.018,'Etch bath rim')
 const pad=group(g)
 cyl(pad,'Polishing cloth',ivory,.63,.075,.043)
 cyl(pad,'Polishing head',steel,.619,.137,.142)
 band(pad,brass,.615,.167,.017)
 cyl(pad,'Spindle',dark,.14,.41,.409)
 bolts(pad,.42,.218,12)
 return {bath,plates,grip,body,tool:tool.vessel,saw,discs,pad,finished:finished.root,update(t){
   const dip=ramp(47.7,49.7,t)
   const widen=ramp(50.2,54.4,t)
   const length=1.64*ramp(53.6,59.7,t)
   const lift=ramp(58,61.2,t),cut=ramp(61.2,62.45,t)
   const roll=ramp(62.3,65,t),stand=ramp(69.4,72.6,t),expand=ramp(70.3,73.1,t)
   const zoom=ramp(72.9,74.6,t)
   const slice=ramp(66.5,69.5,t)
   const grind=ramp(63.2,65.8,t)
   const center=mix(1.02+.35*(1-dip)+length/2,1.36,lift)
   crystal.position.y=mix(center,.99,stand)-3*zoom
   crystal.rotation.z=-Math.PI/2*roll*(1-stand)
   crystal.rotation.y=.47*t*(1-ramp(60,61.8,t))
   tool.update(t,dip*(.106+.894*widen))
   grip.position.y=length/2+.31*widen+.8*cut-.012*(1-widen)
   grip.visible=t<62.45
   shoulder.position.y=length/2+.155*widen+.8*cut
   shoulder.scale.set(.10+.90*widen,widen*(1-cut),.10+.90*widen)
   shoulder.visible=widen>0&&cut<1
   body.scale.set(1-.052*grind,length,1-.052*grind)
   body.visible=length>.001&&t<66.5
   tail.position.y=-length/2-.105-.8*cut
   tail.scale.y=lift*(1-cut)
   tail.visible=lift>0&&cut<1
   grinder.visible=t>62.6&&t<66.4
   grinder.position.set(-.67-1.4*(1-ramp(62.6,63.2,t)+ramp(65.8,66.4,t)),mix(-.72,.72,grind),0)
   grinder.rotation.y=t*12
   saw.position.x=-.55+1.1*slice-1.7*(1-ramp(65.4,66.65,t))+1.8*ramp(69.5,71,t)
   saw.visible=t>65.4&&t<71
   sliced.visible=t>=66.5&&t<74.6
   const spacing=mix(pitch,.043,expand)
   discs.forEach((d,i)=>{
     d.position.y=(i-15.5)*spacing+.145*expand*Math.max(0,i-28)
     d.scale.set(1,1-.18*slice-.673*expand,1)
     d.visible=i<31||t<72.9
   })
   const y=mix(.99+15.5*spacing,1.25,zoom)
   const scale=mix(.417,1,zoom)
   const selected=discs[31]
   selected.position.y+=.055*expand
   const level=y+.49*expand*(1-zoom)
   const polish=ramp(77.8,80,t)
   finished.surface.uniforms.polish.value=t<77.8?-1:mix(-1.1,1.15,polish)
   finished.root.visible=t>=77.8
   finished.root.position.y=level
   finished.update(0)
   // Keep a continuous blank as it leaves the stack and moves between tools.
   selected.visible=t<77.8
   if(t>=72.9){
     selected.position.y=level-crystal.position.y
     selected.scale.set(scale/.417,mix(.147,.34,zoom),scale/.417)
     sliced.visible=t<77.8
     for(let i=0;i<31;i++)discs[i].visible=t<74.6
   }
   plates.visible=t>=74.2&&t<75.72
   plates.position.y=level
   plates.children.forEach((p,i)=>{
     p.position.y=(i*2-1)*1.38*(1-ramp(74.2,74.72,t)+ramp(75.21,75.72,t))
     p.rotation.y=(i*2-1)*t*3
   })
   bath.position.y=level-1.6*(1-ramp(75.5,75.96,t)+ramp(76.55,76.93,t))
   bath.visible=t>75.5&&t<76.93
   rinse.visible=t>=76.63&&t<77.98
   rinse.position.y=level
   rinse.rotation.y=t*4
   rinse.scale.setScalar(ramp(76.63,76.97,t)*(1-ramp(77.4,77.78,t)))
   pad.visible=t>=77.25&&t<80.7
   pad.position.set(-2+1.7*ramp(77.25,78.15,t)+.76*polish+1.85*ramp(79.87,80.7,t),level,0)
   pad.rotation.y=t*4
 }}
}
