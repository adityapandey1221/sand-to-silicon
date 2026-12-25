import * as T from 'three'
import {group, material, mesh, mix, ramp, shader} from '../stage.js'
import {ball, beam, block, circle} from './material-study.js'
import {amber, bar, cyan, label, light, scaleLabel, vec, white, wire} from './transistor-hardware.js'
import {colors} from './palette.js'

const slate=material(0x25384a,.66,.28)
const edge=material(0x7c9eb8,.68,.24)
const finMat=material(0x7ec4a8,.44,.22)
const stiMat=material(0x6c9c64,.22,.36)
const pBody=material(colors.p,.38,.30)
const gate=material(colors.gate,.48,.25)
const oxide=material(0xf2e6ce,.24,.24)

export function makeFin(parent){
 const root=group(parent,'Planar, tri-gate and gate-all-around design comparison')
 // Silicon wafer base + planar body (fades visually under STI pads as fin rises).
 block(root,slate,'Silicon substrate',3.36,.24,2.14,0,.22,0,.04)
 const planarBody=block(root,pBody,'Silicon body',3.22,.34,1.98,0,.50,0,.035)
 // Shallow trench isolation (STI) sage pads flanking the raised fin (as in Branch ref 12).
 const stiGroup=group(root,'Oxide isolation pads')
 for(const s of [-1,1]){
  block(stiGroup,stiMat,'Shallow trench isolation',3.20,.26,.82,0,.47,s*.58,.03)
 }

 // Planar MOSFET parts (visible only at start of morph).
 const flat=block(root,finMat,'Planar silicon sheet',2.90,.12,.96,0,.72,0,.028)
 const plane=block(root,gate,'Planar gate',.64,.20,1.22,0,.89,0,.025)
 const dielectric=block(root,oxide,'Planar gate dielectric',.72,.05,1.26,0,.79,0,.012)
 const planarEnds=group(root,'Planar contacts')
 for(const s of [-1,1])block(planarEnds,edge,s<0?'Source contact':'Drain contact',.40,.18,.84,s*1.32,.77,0,.025)

 // Slender sage-green silicon fin passing cleanly through the perpendicular gate bridge.
 const geometry=new T.BoxGeometry(1,1,1)
 const fin=mesh(root,geometry,finMat,'Thin silicon fin')
 const finCaps=[]
 for(const s of [-1,1]){
  const cap=block(root,edge,s<0?'Source fin contact':'Drain fin contact',.22,.20,.44,s*1.48,.66,0,.025)
  finCaps.push(cap)
 }

 // Wrapped 3-sided FinFET terracotta gate bar (narrow along X, wide across Z like ref 12) + protruding ivory oxide collar.
 const mantle=group(root,'Gate wraps top and both sides of the fin')
 const top=block(mantle,gate,'Gate across the top surface',.58,.24,1.88,0,1.52,0,.028)
 const topOx=block(mantle,oxide,'Gate oxide over fin top',.70,.055,.35,0,1.38,0,.012)
 const topGlow=bar(mantle,cyan,'Top channel surface',1.04,.018,.22,0,1.35,0)
 const wings=[]
 for(const s of [-1,1]){
  wings.push({
   wing:block(mantle,gate,'Gate wrapping fin side',.58,.86,.74,0,1.02,s*.57,.024),
   liner:block(mantle,oxide,'Gate oxide on fin side',.70,.84,.055,0,1.00,s*.165,.010),
   glow:bar(mantle,cyan,'Side channel surface',1.04,.64,.016,0,.98,s*.132)
  })
 }

 // Gate-all-around (Nanosheet) architecture with perpendicular gate bridge and 3 wrapped silicon sheets.
 const sheet=group(root,'Gate-all-around nanosheet design')
 block(sheet,gate,'Gate wrapping all nanosheets',.62,1.12,1.84,0,1.14,0,.028)
 for(const y of [.82,1.14,1.46]){
  block(sheet,oxide,'Gate oxide around nanosheet',.74,.165,.54,0,y,0,.026)
  block(sheet,finMat,'Silicon nanosheet',2.94,.095,.38,0,y,0,.022)
  bar(sheet,cyan,'Nanosheet channel',1.06,.020,.40,0,y+.052,0)
 }
 for(const x of [-1.42,1.42])block(sheet,edge,'Nanosheet terminal',.34,.86,.56,x,1.14,0,.028)

 // Large, non-overlapping callouts placed cleanly outside the structure.
 const names=[
  label(root,'Planar MOSFET',.26,0,2.24,0),
  label(root,'FinFET · 3-sided gate',.26,0,2.34,0),
  label(root,'Gate-all-around',.26,0,2.34,0)
 ]
 const finTag=label(mantle,'Silicon fin',.22,-1.28,1.76,.05)
 const gateTag=label(mantle,'Wrapped gate',.22,-.22,.62,1.14)
 const oxTag=label(mantle,'Ivory gate oxide',.21,1.08,1.66,.26)
 const allTags=[...names,finTag,gateTag,oxTag]

 return {root,set(u,isSheet,mobile=false){
  const mult=mobile?1.24:1
  for(const sp of allTags)scaleLabel(sp,mult)
  const rising=ramp(.04,.72,u)
  const wrap=ramp(.32,.92,u)
  const isPlanar=rising<.11&&!isSheet
  flat.visible=plane.visible=dielectric.visible=planarEnds.visible=isPlanar
  planarBody.visible=isPlanar
  stiGroup.visible=!isPlanar
  fin.visible=!isPlanar&&!isSheet
  const finH=mix(.14,.88,rising)
  const finD=mix(.92,.24,rising)
  const finY=.48+finH*.5
  fin.position.set(0,finY,0)
  fin.scale.set(2.96,finH,finD)
  for(const cap of finCaps){cap.visible=fin.visible}
  mantle.visible=fin.visible
  sheet.visible=isSheet
  const finTopY=.48+finH
  top.position.y=finTopY+.16
  topOx.position.y=finTopY+.028
  topGlow.position.y=finTopY+.005
  topGlow.visible=wrap>.45
  const wingH=Math.max(.04,(finTopY-.56)*wrap)
  for(const [index,{wing,liner,glow}] of wings.entries()){
   const s=index===0?-1:1
   wing.scale.y=wingH/.86
   wing.position.y=finTopY+.08-wingH*.5
   wing.position.z=s*mix(.72,.54,rising)
   liner.scale.y=wingH/.84
   liner.position.y=finTopY+.02-wingH*.5
   liner.position.z=s*(finD*.5+.028)
   glow.scale.y=Math.max(.05,(finH-.14)/.64)
   glow.position.y=finY
   glow.position.z=s*(finD*.5+.008)
   glow.visible=wrap>.52
  }
  finTag.visible=gateTag.visible=oxTag.visible=wrap>.65
  for(let j=0;j<names.length;j++)names[j].visible=j===(isSheet?2:rising>.16?1:0)
 }}
}

function plaque(parent,name,measure,tags){
 const root=group(parent,name)
 block(root,slate,name,1.72,.98,.11,0,0,0,.045)
 const perimeter=[[-.77,-.39,.066],[.77,-.39,.066],[.77,.39,.066],[-.77,.39,.066],[-.77,-.39,.066]]
 wire(root,edge,'Magnified view boundary',perimeter,.010)
 tags.push(label(root,name,.215,0,.61,.16))
 tags.push(label(root,measure,.205,0,-.61,.16))
 return root
}
function hair(parent){
 const bronze=material(0xa4714e,.32,.38)
 const cut=material(0x462d26,.28,.55)
 const start=vec(-.62,-.30,.28),end=vec(.62,.30,.36)
 beam(parent,bronze,'Hair fibre',start,end,.205)
 beam(parent,cut,'Hair cross-section',vec(end.x-.02,end.y-.01,end.z),vec(end.x+.02,end.y+.01,end.z),.190)
 for(let j=0;j<12;j++){
  const u=.06+j*.074
  const x=mix(start.x,end.x,u),y=mix(start.y,end.y,u)
  beam(parent,bronze,'Overlapping hair cuticle scale',vec(x-.06,y+.06,.46),vec(x+.045,y-.068,.46),.020)
 }
}
function bloodCell(parent){
 const points=[
  new T.Vector2(0,-.075),new T.Vector2(.15,-.080),new T.Vector2(.29,-.132),
  new T.Vector2(.42,-.128),new T.Vector2(.49,-.064),new T.Vector2(.50,0),
  new T.Vector2(.49,.064),new T.Vector2(.42,.128),new T.Vector2(.29,.132),
  new T.Vector2(.15,.080),new T.Vector2(0,.075)
 ]
 const cell=mesh(parent,new T.LatheGeometry(points,64),material(0xd83244,.22,.30),'Red blood cell · biconcave profile',0,0,.26)
 cell.rotation.set(1.15,.20,.31)
 cell.scale.setScalar(.92)
}
function virus(parent){
 const root=group(parent,'Illustrative enveloped virus')
 root.position.z=.29
 mesh(root,new T.IcosahedronGeometry(.270,2),material(0x7c58ba,.40,.30),'Virus envelope')
 const protein=material(0xc294f6,.32,.38)
 for(let j=0;j<29;j++){
  const y=1-2*(j+.5)/29,r=Math.sqrt(1-y*y),a=j*2.399963
  const b=vec(r*Math.cos(a),y,r*Math.sin(a))
  beam(root,protein,'Surface protein',b.clone().multiplyScalar(.255),b.clone().multiplyScalar(.355),.017)
  ball(root,protein,'Surface protein tip',.034,b.x*.355,b.y*.355,b.z*.355)
 }
}
function feature(parent){
 block(parent,edge,'Illustrative patterned layers',1.24,.52,.40,0,.02,.24,.028)
 for(const x of [-.38,0,.38]){
  block(parent,finMat,'Silicon fin',.17,.50,.54,x,.02,.40,.022)
  block(parent,oxide,'Gate oxide',.23,.14,.56,x,.10,.42,.016)
  block(parent,gate,'Gate cutaway',.27,.11,.58,x,.10,.43,.018)
 }
 wire(parent,amber,'Bracket · example feature width',[[.06,-.20,.76],[.06,-.32,.76],[.34,-.32,.76],[.34,-.20,.76]],.018)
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
   vec3 col=mix(vec3(.07,.12,.17),vec3(.1,.38,.46),step(x,covered));
   col=mix(col,vec3(.88,.96,1.),max(line,longLine));
   col+=vec3(.36,.58,.68)*(step(.95,y)+1.-step(.055,y));
   gl_FragColor=vec4(col,1.);
 }`,uniforms)
 const obj=mesh(parent,new T.PlaneGeometry(3.16,.36),mat,'Graduated ruler with 1,000 equal intervals',0,0,.05)
 obj.userData.label='Ticks represent equal intervals'
 return {uniforms,obj}
}
export function makeScale(parent){
 const root=group(parent,'Scale comparison and nanometer ruler')
 const allTags=[]
 const cards=[
  plaque(root,'Hair','70 µm',allTags),
  plaque(root,'Red blood cell','8 µm',allTags),
  plaque(root,'Virus','100 nm',allTags),
  plaque(root,'Feature width','8 nm',allTags)
 ]
 hair(cards[0]);bloodCell(cards[1]);virus(cards[2]);feature(cards[3])
 const ruler=group(root,'Metric ruler')
 const band=rulerBand(ruler)
 const rulerLabels=[
  label(ruler,'1 millimeter',.24,0,.38,.23),
  label(ruler,'1 micrometer',.24,0,.38,.23),
  label(ruler,'1 nanometer',.24,0,.38,.23),
  label(ruler,'8 µm across cell',.225,0,.36,.23)
 ]
 allTags.push(...rulerLabels)
 const lens=group(ruler,'Enlarged eight-nanometer intervals')
 const lensBase=block(lens,slate,'Ruler magnifier',1.52,.38,.06,0,-.40,.09,.035)
 lensBase.userData.label='Magnified detail of the intervals on the ruler'
 for(let j=0;j<=10;j++){
  const length=j%5===0?.26:.15
  bar(lens,white,'An 8 nm tick interval',.015,length,.013,(j-5)*.12,-.24-length/2,.13)
 }
 wire(lens,amber,'Width of one interval',[[-.12,-.42,.145],[-.12,-.50,.145],[0,-.50,.145],[0,-.42,.145]],.011)
 allTags.push(label(lens,'8 nm',.195,-.06,-.66,.16))
 const ring=circle(ruler,cyan,'Magnification cursor',.23,-1.56,.0,.095)
 return {root,set(q,mode,compare,stack,mobile){
  const mult=mobile?1.22:1
  for(const sp of allTags)scaleLabel(sp,mult)
  const appear=ramp(.00,.42,q)
  for(let j=0;j<cards.length;j++){
   const card=cards[j]
   const row=j<2?1:0
   const col=j%2-.5
   card.position.set(col*1.92,1.10+row*1.56,.07)
   card.rotation.y=col*.075
   card.visible=compare
   card.scale.setScalar(mix(.88,1,appear))
  }
  ruler.position.set(0,compare?-.06:1.54,.47)
  ruler.scale.setScalar(compare?.88:1.05)
  const thousand=mode===1||mode===2
  band.uniforms.count.value=compare||thousand?1000:1
  band.uniforms.covered.value=compare?stack:thousand?1:0
  for(let j=0;j<rulerLabels.length;j++)rulerLabels[j].visible=j===(compare?3:mode)
  lens.visible=compare&&!mobile||compare&&stack>.16
  ring.visible=compare
  ring.position.x=mix(-1.54,1.54,stack)
 }}
}
