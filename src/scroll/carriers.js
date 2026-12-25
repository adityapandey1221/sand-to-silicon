import * as T from 'three'
import {group, floor, material, mix, ramp} from '../stage.js'
import {wafer} from '../wafer.js'
import {colors} from './palette.js'
import {ball,beam,block,circle,inspect,tag,unitReader,view} from './material-study.js'
import {region,siliconDevice} from './doped-silicon.js'

export const captions={
 '05.07':'As electrons and holes diffuse across the seam, they leave fixed + and − ions behind in a depletion zone. That built-in electric field opposes further net spreading.'
}
export const formulas={
 '05.04':{tex:'\\text{P (5 outer } e^-\\text{)} \\;\\longrightarrow\\; 4\\text{ bonds} + 1\\text{ free } e^-',fallback:'P (5 outer e⁻) → 4 bonds + 1 free e⁻',note:'Phosphorus stays locked as a fixed + donor ion',aria:'Phosphorus with 5 outer electrons forms 4 bonds plus 1 free electron'},
 '05.05':{tex:'\\text{B (3 outer } e^-\\text{)} \\;\\longrightarrow\\; 3\\text{ bonds} + 1\\text{ hole}',fallback:'B (3 outer e⁻) → 3 bonds + 1 hole',note:'The missing electron leaves a mobile positive-like hole',aria:'Boron with 3 outer electrons forms 3 bonds plus 1 hole'}
}

const widgets=[
 [['neighbors','Crystal view',['Four neighbors','Wider crystal']]],
 [['warm','Temperature',0,100],['metal','Sample',['Pure silicon','Copper']]],
 [['swap','Replace center atom',['Silicon','Phosphorus']]],
 [['donors','Phosphorus atoms',0,3]],
 [['boron','Replace center atom',['Silicon','Boron']]],
 [['hop','Electron hops',0,3]],
 [['join','Boundary',0,100]],
 [['probe','Probe position',0,100]]
]
const vec=(...xyz)=>new T.Vector3(...xyz)
const cyan=new T.MeshBasicMaterial({color:colors.electron,toneMapped:false})
const rose=new T.MeshBasicMaterial({color:colors.hole,toneMapped:false})
const pale=new T.MeshBasicMaterial({color:0xf6f8ff,toneMapped:false})
const silicon=material(0x7ca2c4,.50,.22)
const oxide=material(0xd0dee8,.38,.28)
const copper=material(0xb86e48,.74,.26)
const donor=material(0x28bfb4,.46,.22)
const acceptor=material(0xe074a6,.42,.26)
const darkPin=material(0x223344,.65,.30)

function callout(parent,text,size,x,y,z){
 const s=tag(parent,text,size)
 s.position.set(x,y,z)
 s.material.depthTest=false
 s.renderOrder=6
 s.userData.baseSize=size
 return s
}
function scaleTag(sprite,mult){
 const v=sprite.userData.baseSize*mult
 sprite.scale.set(3.69*v,v,1)
}

function diamond(parent){
 const root=group(parent,'Silicon crystal')
 const center=vec(0,1.24,0)
 // Shallow-depth, wide-spaced tetrahedral arrangement so front atoms never occlude the center.
 const offsets=[
  vec(.62,.50,.25),
  vec(-.62,.50,-.25),
  vec(-.62,-.50,.25),
  vec(.62,-.50,-.25)
 ]
 const body=ball(root,silicon,'Silicon atom · four bonds',.195,center.x,center.y,center.z)
 body.userData.pickable=true
 const four=[]
 const out=group(root,'Wider silicon lattice')
 const extras=[]
 const outerSpec=[
  [vec(1.26,.88,.04),vec(1.30,.08,.34)],
  [vec(-1.26,.88,-.04),vec(-1.30,.08,-.34)],
  [vec(-1.26,-.88,.04),vec(-.46,-1.10,.06)],
  [vec(1.26,-.88,-.04),vec(.46,-1.10,-.06)]
 ]
 for(const [j,offset] of offsets.entries()){
  const end=center.clone().add(offset)
  ball(root,silicon,'Silicon neighbor',.150,end.x,end.y,end.z)
  beam(root,oxide,'Shared bond',center,end,.038)
  const pair=group(root,'Shared electron pair')
  const spot=center.clone().lerp(end,.48)
  const across=vec(-offset.y,offset.x,0).normalize().multiplyScalar(.082)
  for(const s of [-1,1]){
   const p=spot.clone().addScaledVector(across,s)
   ball(pair,cyan,'Bound electron',.046,p.x,p.y,p.z)
  }
  four.push({pair,spot})
  for(const rel of outerSpec[j]){
   const site=center.clone().add(rel)
   extras.push(ball(out,silicon,'Silicon atom',.126,site.x,site.y,site.z))
   beam(out,oxide,'Silicon bond',end,site,.024)
  }
 }
 return {root,body,four,out,extras,center}
}

function ion(parent,name,mat,sign,x,y,z,r=.155){
 const g=group(parent,name)
 g.position.set(x,y,z)
 const atom=ball(g,mat,name,r,0,0,0)
 const s=r*.46,t=r*.105
 // Crisp sign on both front face and angled top face for clear readability from any view.
 beam(g,pale,name,vec(-s,0,r+.008),vec(s,0,r+.008),t)
 if(sign>0)beam(g,pale,name,vec(0,-s,r+.009),vec(0,s,r+.009),t)
 beam(g,pale,name,vec(-s*.85,r+.008,0),vec(s*.85,r+.008,0),t*.95)
 if(sign>0)beam(g,pale,name,vec(0,r+.009,-s*.85),vec(0,r+.009,s*.85),t*.95)
 return {root:g,atom}
}

function miniArrow(parent,mat,name,x1,x2,y,z){
 const dir=Math.sign(x2-x1)
 const g=group(parent,name)
 beam(g,mat,name,vec(x1,y,z),vec(x2,y,z),.016)
 beam(g,mat,name,vec(x2,y,z),vec(x2-dir*.12,y+.075,z),.016)
 beam(g,mat,name,vec(x2,y,z),vec(x2-dir*.12,y-.075,z),.016)
 return g
}

export function create({scene,camera,controls,redraw}){
 const ui=unitReader(controls,redraw,'carriers')
 const grid=floor(scene)
 const crystal=diamond(scene)
 const mirror=wafer(scene)

 // 05.06: Hole hopping platform with directional electron/hole arrows.
 const platform=group(scene,'Carrier motion demonstration')
 block(platform,material(0x223344,.68,.26),'Sample mount',3.18,.18,1.38,0,.18,0)
 region(platform,'p',3.04,.44,1.28,0,.47,0)
 beam(platform,oxide,'Row of bonds',vec(-1.18,1.08,.13),vec(1.18,1.08,.13),.042)
 const hopCenters=[-1.16,-.58,0,.58,1.16]
 for(const x of hopCenters)ball(platform,silicon,'Silicon atom',.135,x,1.08,.13)
 const hopping=hopCenters.map(x=>ball(platform,cyan,'Electron filling a hole',.080,x,1.26,.31))
 const hole=circle(platform,rose,'Hole · an empty electron state',.118,-1.16,1.26,.33)
 const holeInner=circle(platform,pale,'Hole highlight',.090,-1.16,1.26,.335)
 const hopTag=callout(platform,'Hole',.26,-1.16,1.76,.32)
 miniArrow(platform,cyan,'Electrons hop left',.92,-.92,1.52,.32)
 const eDirTag=callout(platform,'Electrons hop ←',.23,-.74,2.16,.32)
 miniArrow(platform,rose,'Hole moves right',-.92,.92,.86,.56)
 const hDirTag=callout(platform,'Hole moves →',.23,.76,2.16,.32)
 ion(platform,'Fixed negative boron ion',acceptor,-1,-1.18,.58,.68,.13)

 // Copper comparison (05.02 toggle).
 const metal=group(scene,'Copper comparison')
 block(metal,copper,'Copper sample',2.93,.45,1.5,0,.58,0)
 for(let j=0;j<15;j++)ball(metal,copper,'Copper atom',.117,(j%5-2)*.46,1.05,(Math.floor(j/5)-1)*.38)
 const electrons=Array.from({length:15},()=>ball(scene,cyan,'Free electron',.064,0,1.2,0))
 const releasedHole=circle(scene,rose,'Hollow ring · an empty state',.118,0,0,0)

 // Exact lattice vertices for phosphorus donors (center + outer top-right + outer bottom-left).
 const donorIdx=[null,0,4]
 const p2=crystal.extras[donorIdx[1]].position
 const p3=crystal.extras[donorIdx[2]].position
 const impurity=ion(crystal.root,'Fixed positive phosphorus ion',donor,1,crystal.center.x,crystal.center.y,crystal.center.z,.195)
 const second=ion(crystal.root,'Fixed positive phosphorus ion',donor,1,p2.x,p2.y,p2.z,.158)
 const third=ion(crystal.root,'Fixed positive phosphorus ion',donor,1,p3.x,p3.y,p3.z,.158)

 // Non-colliding enlarged callouts placed cleanly outside the crystal network.
 const bondTag=callout(crystal.root,'Four shared bonds',.26,0,2.34,0)
 const heatTag=callout(crystal.root,'Bound pair',.24,-1.08,2.18,.18)
 const freeTag=callout(crystal.root,'Free electron',.25,1.02,2.22,.24)
 const donorTag=callout(crystal.root,'Phosphorus',.26,-.52,2.24,.20)
 const extraTag=callout(crystal.root,'Extra electron',.24,.94,1.64,.42)
 const donorsTag=callout(crystal.root,'Fixed + donors',.25,-1.04,2.44,.16)
 const roamTag=callout(crystal.root,'Roaming electrons',.25,1.12,2.48,.16)
 const boronTag=callout(crystal.root,'Boron',.26,-.52,2.24,.20)
 const holeTag=callout(crystal.root,'Hole (empty spot)',.24,.96,1.64,.40)
 const alternative=ball(crystal.root,acceptor,'Boron atom',.202,crystal.center.x,crystal.center.y,crystal.center.z)
 alternative.userData.pickable=true

 // 05.07: PN Junction with distinct depletion zone and anchored fixed +/- ions.
 const junction=group(scene,'Junction between two kinds of silicon')
 const left=region(junction,'n',1.40,.62,1.46,-.74,.56,0)
 const right=region(junction,'p',1.40,.62,1.46,.74,.56,0)
 const depletion=group(junction,'Depletion zone · immobile charged ions')
 block(depletion,material(0x283646,.52,.36),'Depletion zone',.68,.64,1.49,0,.56,0,.022)
 const edgeMat=new T.MeshBasicMaterial({color:0xffb866,toneMapped:false})
 for(const sx of [-.34,.34]){
  beam(depletion,edgeMat,'Depletion boundary',vec(sx,.885,-.72),vec(sx,.885,.72),.011)
  beam(depletion,edgeMat,'Depletion boundary',vec(sx,.26,.75),vec(sx,.885,.75),.011)
 }
 const ions=[]
 for(const z of [-.44,0,.44]){
  // Anchor pins locking fixed ions into the crystal lattice.
  beam(depletion,darkPin,'Crystal anchor',vec(-.18,.86,z),vec(-.18,1.03,z),.022)
  beam(depletion,darkPin,'Crystal anchor',vec(.18,.86,z),vec(.18,1.03,z),.022)
  ions.push(ion(depletion,'Fixed positive donor ion (+)',donor,1,-.18,1.06,z,.128).root)
  ions.push(ion(depletion,'Fixed negative acceptor ion (−)',acceptor,-1,.18,1.06,z,.128).root)
 }
 const holes=Array.from({length:8},()=>circle(junction,rose,'Hole',.086,0,1.03,0))
 const arrow=group(junction,'Electric field · opposes further net spreading')
 beam(arrow,pale,'Electric field',vec(-.42,0,0),vec(.44,0,0),.018)
 beam(arrow,pale,'Electric field direction',vec(.44,0,0),vec(.28,.092,0),.018)
 beam(arrow,pale,'Electric field direction',vec(.44,0,0),vec(.28,-.092,0),.018)
 arrow.position.set(0,1.40,.46)
 const nTag=callout(junction,'N-type (e⁻)',.26,-1.14,1.62,.05)
 const pTag=callout(junction,'P-type (holes)',.26,1.14,1.62,.05)
 const ionTag=callout(junction,'Fixed + / − ions',.25,0,1.88,.08)
 const depTag=callout(junction,'Depletion zone',.24,0,.16,1.04)

 const device=siliconDevice(scene)
 const probe=group(device.root,'Movable test lead')
 beam(probe,oxide,'Probe tip',vec(0,.82,.47),vec(0,1.18,.47),.066)
 beam(probe,copper,'Test lead',vec(0,1.17,.47),vec(0,1.75,.47),.09)
 const gap=callout(device.root,'Gap',.25,0,.98,1.10)

 for(const object of [mirror.root,crystal.root,platform,metal,junction,device.root])inspect(object)
 for(const electron of electrons)inspect(electron)
 inspect(releasedHole)

 let current=-1
 function update({i,p,mobile,orbit,reduced,snapshot}){
  if(!snapshot){current=i;ui.mount(i,widgets[i])}
  const value=(key,fallback)=>ui.value(key,fallback,snapshot)
  const q=reduced?(p<.35?.14:.91):p
  const w=ramp(.07,.80,q)
  const copperMode=i===1&&value('metal',0)===1
  const siliconReveal=i!==0||q>.19
  const tagMult=mobile?1.22:1
  crystal.root.visible=i<5&&siliconReveal&&!copperMode
  mirror.root.visible=i===0&&!siliconReveal
  mirror.root.position.set(0,1.14,0)
  mirror.root.rotation.z=.13
  crystal.out.visible=i===0?value('neighbors',0)===1:i!==2&&i!==4
  platform.visible=i===5
  junction.visible=i===6
  metal.visible=copperMode
  device.root.visible=i===7
  crystal.body.visible=true
  for(const {pair} of crystal.four)pair.visible=true
  for(const terminal of device.contacts)terminal.visible=true
  bondTag.visible=i===0
  heatTag.visible=freeTag.visible=false
  donorTag.visible=extraTag.visible=false
  donorsTag.visible=roamTag.visible=false
  boronTag.visible=holeTag.visible=false
  impurity.root.visible=second.root.visible=third.root.visible=false
  alternative.visible=false
  releasedHole.visible=false
  for(const electron of electrons)electron.visible=false
  for(const sp of [bondTag,heatTag,freeTag,donorTag,extraTag,donorsTag,roamTag,boronTag,holeTag,hopTag,eDirTag,hDirTag,nTag,pTag,ionTag,depTag,gap])scaleTag(sp,tagMult)

  let az=mix(-15,15,w),el=19,d=5.45,y=1.24,read='',metres=2.0e-10
  if(i===0){
   const expanded=crystal.out.visible
   d=expanded?(mobile?7.1:6.15):mix(4.65,4.28,w)
   if(!siliconReveal){az=-12;el=32;d=4.25;metres=.15}
   read=!siliconReveal?'Polished silicon wafer':expanded?'Repeating crystal · diagram':'One atom · four shared bonds'
  }else if(i===1){
   const warm=value('warm',Math.round(w*100))/100
   const total=copperMode?8+Math.round(warm*6):Number(warm>=.24)
   const spot=crystal.four[0].spot
   for(let j=0;j<total;j++){
    const part=electrons[j]
    part.visible=true
    if(copperMode)part.position.set(-1.4+2.8*((j/total+warm*.35)%1),1.12+.23*Math.sin(j*6),.55*Math.cos(j*3))
    else part.position.set(spot.x+.48*warm,spot.y+.34*warm,spot.z+.26*warm)
   }
   if(total&&!copperMode){
    crystal.four[0].pair.visible=false
    releasedHole.visible=true
    releasedHole.position.copy(spot)
    releasedHole.position.z+=.06
   }
   heatTag.visible=!copperMode
   freeTag.visible=!copperMode&&total>0
   d=copperMode?5.1:(mobile?6.75:5.75)
   if(copperMode)el=30
   read=(copperMode?'Copper':'Pure silicon')+' · '+total+' free '+(total===1?'electron':'electrons')+' shown'
  }else if(i===2){
   const swapped=value('swap',+(q>.39))===1
   crystal.body.visible=!swapped
   impurity.root.visible=donorTag.visible=extraTag.visible=swapped
   impurity.root.children.slice(1).forEach(mark=>{mark.visible=false})
   electrons[0].visible=swapped
   electrons[0].position.set(.42,1.44,.48)
   d=mobile?5.35:4.68
   read=swapped?'Phosphorus · four bonds and one extra electron':'Silicon · four shared bonds'
  }else if(i===3){
   const count=value('donors',Math.round(3*w))
   const available=[impurity,second,third]
   d=mobile?7.15:6.15
   crystal.body.visible=count===0
   for(let j=0;j<count;j++){
    const {root}=available[j]
    if(j>0)crystal.extras[donorIdx[j]].visible=false
    root.visible=true
    for(let k=1;k<root.children.length;k++)root.children[k].visible=true
    const electron=electrons[j]
    electron.visible=true
    const ang=q*3.6+j*2.1
    electron.position.set(root.position.x+.36*Math.cos(ang),root.position.y+.36+.18*q,root.position.z+.36+.14*Math.sin(ang))
   }
   for(let j=count;j<3;j++)if(j>0)crystal.extras[donorIdx[j]].visible=true
   donorsTag.visible=roamTag.visible=count>0
   read=count+' roaming '+(count===1?'electron':'electrons')+' · fixed positive donors'
  }else if(i===4){
   const swapped=value('boron',+(q>.4))===1
   alternative.visible=boronTag.visible=holeTag.visible=swapped
   crystal.body.visible=!swapped
   if(swapped){
    const {pair,spot}=crystal.four[0]
    pair.visible=false
    releasedHole.visible=true
    releasedHole.position.copy(spot)
    releasedHole.position.z+=.07
   }
   d=mobile?5.35:4.68
   read=swapped?'Boron · one missing electron state':'Silicon · all four shared bonds'
  }else if(i===5){
   const step=value('hop',Math.floor(ramp(.12,.89,q)*3.99))
   for(let j=0;j<hopping.length;j++){
    hopping[j].visible=j!==step
    hopping[j].position.x=hopCenters[j]
   }
   hole.position.x=holeInner.position.x=hopCenters[step]
   hopTag.position.set(hole.position.x,1.76,.32)
   az=2;el=14;d=mobile?6.45:5.55;y=1.08
   read=step+' of 3 hops · electrons left, hole right'
  }else if(i===6){
   const balance=value('join',Math.round(w*100))/100
   left.position.x=-.71-.34*(1-balance)
   right.position.x=.71+.34*(1-balance)
   const depleted=balance>.36
   depletion.visible=depleted
   ionTag.visible=depleted
   arrow.visible=depTag.visible=balance>.47
   for(const mark of ions)mark.visible=depleted
   const count=8-Math.round(4*balance)
   for(let j=0;j<8;j++){
    const electron=electrons[j]
    electron.visible=holes[j].visible=j<count
    const lane=j%4
    const x=left.position.x-.46+lane*.22-(balance>.36?.12*balance:0)
    const z=j<4?.38:-.36
    electron.position.set(x,1.02,z)
    holes[j].position.set(-x,1.02,z)
   }
   az=mix(-6,10,w);el=27;d=mobile?6.85:5.95;y=1.08
   read=balance>.71?'Balanced depletion zone · field opposes net spreading':'Electrons and holes diffuse across the seam'
  }else{
   const where=value('probe',Math.round(w*100))/100
   probe.position.x=mix(-1.02,1.02,where)
   az=mix(11,22,w);el=24;d=mobile?6.75:5.75;y=1.01;metres=2e-7
   read=where>.27&&where<.73?'Probe over gap · path interrupted':'Probe touching N type silicon'
  }
  if(i!==3){
   crystal.extras[donorIdx[1]].visible=true
   crystal.extras[donorIdx[2]].visible=true
  }
  grid(0,1.52,q,.42)
  ui.read(read,snapshot)
  const distance=view(camera,mobile,orbit,az,el,d,y)
  return i===5||i===6?{unit:'Diagram'}:{metres,distance}
 }
 function pick(hits){
  for(const {object} of hits){
   if(object===crystal.body||object===alternative){
    if(current===2)return ui.set('swap',1)
    if(current===4)return ui.set('boron',object===alternative?0:1)
   }
  }
  return false
 }
 return {update,pick,reset(){ui.reset();current=-1}}
}
