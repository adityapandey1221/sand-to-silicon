import * as T from 'three'
import {group, material, mesh, mix, ramp, shader} from '../stage.js'
import {ball, beam, block, circle} from './material-study.js'
import {amber, bar, cyan, label, light, vec, white, wire} from './transistor-hardware.js'
import {colors} from './palette.js'

const slate=material(0x25384a,.64,.31)
const edge=material(0x6b8da5,.62,.27)
const teal=material(colors.n,.38,.33)
const gate=material(colors.gate,.58,.26)
const oxide=material(colors.oxide,.29,.26)
const warm=light(0xffc385)

export function makeFin(parent){
 const root=group(parent,'Planar, tri-gate and gate-all-around design comparison')
 block(root,slate,'Silicon substrate',3.2,.23,1.8,0,.25,0)
 block(root,material(colors.p,.25,.38),'Silicon body',3.09,.38,1.68,0,.51,0)
 const geometry=new T.BoxGeometry(1,1,1)
 const fin=mesh(root,geometry,teal,'Thin silicon fin')
 const flat=block(root,teal,'Planar silicon sheet',2.73,.11,.90,0,.735,0,.029)
 const face=[]
 for(const s of [-1,1]){
  block(root,edge,s<0?'Source contact':'Drain contact',.44,.2,.69,s*1.28,.786,0)
  const end=block(root,teal,s<0?'Raised source end':'Raised drain end',.44,.27,.33,s*1.31,1.01,0)
  face.push(end)
 }
 const mantle=group(root,'Gate controls the top and both sides')
 const sheet=group(root,'Separate gate-all-around design')
 const plane=block(root,gate,'Planar gate',.86,.18,.99,0,.878,0)
 const dielectric=block(root,oxide,'Planar gate dielectric',.91,.042,1.03,0,.807,0)
 const top=block(mantle,gate,'Gate across the top surface',.88,.18,.85,0,1.53,0)
 const topOx=block(mantle,oxide,'Dielectric over fin',.91,.044,.396,0,1.43,0)
 const legs=[]
 for(const s of [-1,1]){
  block(mantle,slate,'Gate support',.88,.10,.22,0,.71,s*.337)
  legs.push({
   leg:bar(mantle,gate,'Gate alongside the fin',.88,.74,.18,0,1.14,s*.32),
   liner:bar(mantle,oxide,'Dielectric on fin side',.91,.74,.045,0,1.14,s*.21),
   glow:bar(mantle,cyan,'Side channel surface',1.10,.53,.010,0,1.10,s*.193)
  })
 }
 const topGlow=bar(mantle,cyan,'Top channel surface',1.12,.009,.31,0,1.44,0)
 const names=[
  label(root,'Planar MOSFET',.203,0,1.75,.68),
  label(root,'FinFET',.212,0,1.93,.68),
  label(root,'Gate-all-around',.203,0,2.02,.62)
 ]
 const finSide=label(mantle,'Side',.129,.86,1.23,.64)
 const otherSide=label(mantle,'Side',.129,-.86,1.23,-.64)
 const finTop=label(mantle,'Top',.129,0,1.76,-.19)
 block(sheet,gate,'Gate wrapped around the nanosheets',.80,1.04,.85,0,1.22,0)
 for(const y of [.91,1.20,1.49]){
  block(sheet,oxide,'Dielectric surrounds sheet on all sides',.91,.143,.55,0,y,0,.041)
  block(sheet,teal,'Silicon nanosheet',2.72,.085,.377,0,y,0,.03)
  bar(sheet,cyan,'Sheet channel',1.05,.016,.39,0,y+.048,0)
 }
 for(const x of [-1.32,1.32])block(sheet,teal,'Nanosheet terminal',.43,.78,.52,x,1.18,0)
 return {root,set(u,isSheet){
  const rising=ramp(.04,.72,u)
  const wrap=ramp(.35,.94,u)
  flat.visible=plane.visible=dielectric.visible=rising<.11&&!isSheet
  fin.visible=rising>=.11&&!isSheet
  fin.position.set(0,mix(.75,1.075,rising),0)
  fin.scale.set(2.77,mix(.09,.72,rising),mix(.88,.372,rising))
  for(const end of face){end.visible=fin.visible;end.position.y=mix(.79,1.03,rising)}
  mantle.visible=rising>=.11&&!isSheet
  sheet.visible=isSheet
  const topY=mix(.94,1.54,rising)
  top.position.y=topY
  topOx.position.y=topY-.103
  topGlow.position.y=topY-.101
  topGlow.visible=wrap>.48
  for(const [index,{leg,liner,glow}] of legs.entries()){
   const s=index===0?-1:1
   const span=Math.max(.013,(topY-.77)*wrap)
   liner.scale.y=leg.scale.y=span
   liner.position.y=leg.position.y=topY-.07-span*.5
   liner.position.z=s*mix(.39,.210,rising)
   leg.position.z=s*mix(.48,.322,rising)
   glow.visible=wrap>.56
  }
  finTop.visible=finSide.visible=otherSide.visible=wrap>.7
  for(let j=0;j<names.length;j++)names[j].visible=j===(isSheet?2:rising>.16?1:0)
 }}
}

function plaque(parent,name,measure){
 const root=group(parent,name)
 block(root,slate,name,1.55,.94,.105,0,0,0,.04)
 const perimeter=[[ -.68,-.34,.063],[.68,-.34,.063],[.68,.34,.063],[-.68,.34,.063],[-.68,-.34,.063]]
 wire(root,edge,'Magnified view boundary',perimeter,.008)
 label(root,name,.134,0,.54,.15)
 label(root,measure,.129,0,-.55,.15)
 return root
}
function hair(parent){
 const bronze=material(0x996a4a,.27,.43)
 const cut=material(0x462d26,.28,.58)
 const start=vec(-.53,-.27,.27),end=vec(.52,.26,.35)
 beam(parent,bronze,'Hair fibre',start,end,.165)
 beam(parent,cut,'Hair cross-section',vec(end.x-.018,end.y-.010,end.z),vec(end.x+.018,end.y+.010,end.z),.153)
 for(let j=0;j<12;j++){
  const u=.06+j*.073
  const x=mix(start.x,end.x,u),y=mix(start.y,end.y,u)
  beam(parent,bronze,'Overlapping hair cuticle scale',vec(x-.05,y+.05,.414),vec(x+.037,y-.058,.414),.017)
 }
}
function bloodCell(parent){
 const points=[
  new T.Vector2(0,-.075),new T.Vector2(.15,-.080),new T.Vector2(.29,-.132),
  new T.Vector2(.42,-.128),new T.Vector2(.49,-.064),new T.Vector2(.50,0),
  new T.Vector2(.49,.064),new T.Vector2(.42,.128),new T.Vector2(.29,.132),
  new T.Vector2(.15,.080),new T.Vector2(0,.075)
 ]
 const cell=mesh(parent,new T.LatheGeometry(points,64),material(0xc72f40,.19,.35),'Red blood cell · biconcave profile',0,0,.24)
 cell.rotation.set(1.15,.20,.31)
 cell.scale.setScalar(.77)
}
function virus(parent){
 const root=group(parent,'Illustrative enveloped virus')
 root.position.z=.27
 mesh(root,new T.IcosahedronGeometry(.225,2),material(0x7050a9,.37,.33),'Virus envelope')
 const protein=material(0xb687ec,.29,.42)
 for(let j=0;j<29;j++){
  const y=1-2*(j+.5)/29,r=Math.sqrt(1-y*y),a=j*2.399963
  const b=vec(r*Math.cos(a),y,r*Math.sin(a))
  beam(root,protein,'Surface protein',b.clone().multiplyScalar(.21),b.clone().multiplyScalar(.295),.014)
  ball(root,protein,'Surface protein tip',.028,b.x*.294,b.y*.294,b.z*.294)
 }
}
function feature(parent){
 block(parent,edge,'Illustrative patterned layers',1.02,.45,.38,0,0,.24,.026)
 for(const x of [-.32,0,.32]){
  block(parent,teal,'Silicon ridge',.16,.44,.51,x,0,.38,.02)
  block(parent,gate,'Gate cutaway',.24,.11,.53,x,.095,.41,.018)
 }
 wire(parent,amber,'Bracket · example feature width',[[.05,-.18,.719],[.05,-.29,.719],[.29,-.29,.719],[.29,-.18,.719]],.013)
}
function rulerBand(parent){
 const uniforms={count:{value:1},covered:{value:0}}
 const mat=shader(`
 uniform float count,covered;
 void main(){
   float y=vUv.y,x=vUv.x;
   float density=fwidth(x)*count;
   float phase=abs(fract(x*count+.5)-.5);
   float major=abs(fract(x*count*.1+.5)-.5);
   float line=(1.-smoothstep(.075,.075+max(density,.025),phase))*step(.51,y);
   float longLine=(1.-smoothstep(.02,.02+max(density*.1,.01),major))*step(.25,y);
   line=mix(line,.25*step(.5,y),smoothstep(.25,.9,density));
   longLine=mix(longLine,.23*step(.25,y),smoothstep(.25,.9,density*.1));
   vec3 col=mix(vec3(.07,.12,.17),vec3(.1,.36,.43),step(x,covered));
   col=mix(col,vec3(.85,.95,1.),max(line,longLine));
   col+=vec3(.33,.53,.63)*(step(.95,y)+1.-step(.055,y));
   gl_FragColor=vec4(col,1.);
 }`,uniforms)
 const obj=mesh(parent,new T.PlaneGeometry(2.96,.32),mat,'Graduated ruler with 1,000 equal intervals',0,0,.05)
 obj.userData.label='Ticks represent equal intervals'
 return {uniforms,obj}
}
export function makeScale(parent){
 const root=group(parent,'Scale comparison and nanometer ruler')
 const cards=[
  plaque(root,'Hair','70 µm'),
  plaque(root,'Red blood cell','8 µm'),
  plaque(root,'Virus','100 nm'),
  plaque(root,'Feature width','8 nm')
 ]
 hair(cards[0]);bloodCell(cards[1]);virus(cards[2]);feature(cards[3])
 const ruler=group(root,'Metric ruler')
 const band=rulerBand(ruler)
 const rulerLabels=[
  label(ruler,'1 millimeter',.16,0,.30,.23),
  label(ruler,'1 micrometer',.16,0,.30,.23),
  label(ruler,'1 nanometer',.16,0,.30,.23),
  label(ruler,'8 µm across cell',.165,0,.30,.23)
 ]
 const lens=group(ruler,'Enlarged eight-nanometer intervals')
 const lensBase=block(lens,slate,'Ruler magnifier',1.4,.34,.06,0,-.36,.09,.035)
 lensBase.userData.label='Magnified detail of the intervals on the ruler'
 for(let j=0;j<=10;j++){
  const length=j%5===0?.23:.13
  bar(lens,white,'An 8 nm tick interval',.013,length,.013,(j-5)*.11,-.215-length/2,.13)
 }
 wire(lens,amber,'Width of one interval',[[-.11,-.39,.145],[-.11,-.46,.145],[0,-.46,.145],[0,-.39,.145]],.009)
 label(lens,'8 nm',.112,-.055,-.59,.16)
 const ring=circle(ruler,cyan,'Magnification cursor',.21,-1.48,.0,.092)
 return {root,set(q,mode,compare,stack,mobile){
  const appear=ramp(.00,.42,q)
  for(let j=0;j<cards.length;j++){
   const card=cards[j]
   const row=j<2?1:0
   const col=j%2-.5
   card.position.set(col*1.78,1.28+row*1.36,.07)
   card.rotation.y=col*.085
   card.visible=compare
   card.scale.setScalar(mix(.86,1,appear))
  }
  ruler.position.set(0,compare?.27:1.53,.47)
  ruler.scale.setScalar(compare?.91:1)
  const thousand=mode===1||mode===2
  band.uniforms.count.value=compare||thousand?1000:1
  band.uniforms.covered.value=compare?stack:thousand?1:0
  for(let j=0;j<rulerLabels.length;j++)rulerLabels[j].visible=j===(compare?3:mode)
  lens.visible=compare&&!mobile||compare&&stack>.16
  ring.visible=compare
  ring.position.x=mix(-1.45,1.45,stack)
 }}
}
