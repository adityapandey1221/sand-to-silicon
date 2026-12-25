import * as T from 'three'
import {group, floor, material, mix, ramp} from '../stage.js'
import {wafer} from '../wafer.js'
import {colors} from './palette.js'
import {ball,beam,block,circle,inspect,tag,unitReader,view} from './material-study.js'
import {region,siliconDevice} from './doped-silicon.js'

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
const pale=new T.MeshBasicMaterial({color:0xf6f5ea,toneMapped:false})
const silicon=material(0x6e94b6,.36,.24)
const oxide=material(0xd5e1e7,.29,.34)
const copper=material(0xad6440,.68,.30)
const donor=material(0x32b4a9,.35,.26)
const acceptor=material(0xd874a1,.3,.35)

function diamond(parent){
 const root=group(parent,'Silicon crystal')
 const center=vec(0,1.22,0)
 const offsets=[vec(1,1,1),vec(-1,-1,1),vec(1,-1,-1),vec(-1,1,-1)].map(p=>p.multiplyScalar(.55))
 const body=ball(root,silicon,'Silicon atom · four bonds',.205,0,1.22,0)
 body.userData.pickable=true
 const four=[]
 const out=group(root,'Wider silicon lattice')
 const extras=[]
 for(const [j,offset] of offsets.entries()){
  const end=center.clone().add(offset)
  ball(root,silicon,'Silicon neighbor',.157,end.x,end.y,end.z)
  beam(root,oxide,'Shared bond',center,end,.045)
  const pair=group(root,'Shared electron pair')
  const spot=center.clone().lerp(end,.47)
  const across=vec(offset.z,0,-offset.x).normalize().multiplyScalar(.075)
  for(const s of [-1,1]){
   const p=spot.clone().addScaledVector(across,s)
   ball(pair,cyan,'Bound electron',.044,p.x,p.y,p.z)
  }
  four.push({pair,spot})
  for(const [k,next] of offsets.entries()){
   if(k===j)continue
   const site=end.clone().sub(next)
   extras.push(ball(out,silicon,'Silicon atom',.123,site.x,site.y,site.z))
   beam(out,oxide,'Silicon bond',end,site,.026)
  }
 }
 return {root,body,four,out,extras}
}
function ion(parent,name,mat,sign,x,y,z){
 const g=group(parent,name)
 g.position.set(x,y,z)
 const atom=ball(g,mat,name,.135,0,0,0)
 beam(g,pale,name,vec(-.06,0,.133),vec(.06,0,.133),.012)
 if(sign>0)beam(g,pale,name,vec(0,-.06,.134),vec(0,.06,.134),.012)
 return {root:g,atom}
}

export function create({scene,camera,controls,redraw}){
 const ui=unitReader(controls,redraw,'carriers')
 const grid=floor(scene)
 const crystal=diamond(scene)
 const mirror=wafer(scene)
 const platform=group(scene,'Carrier motion demonstration')
 block(platform,material(0x26394a,.62,.29),'Sample mount',3.15,.17,1.36,0,.19,0)
 const pPanel=region(platform,'p',3.04,.42,1.28,0,.46,0)
 const rail=beam(platform,oxide,'Row of bonds',vec(-1.18,1.06,.13),vec(1.18,1.06,.13),.044)
 const hopCenters=[-1.16,-.58,0,.58,1.16]
 for(const x of hopCenters)ball(platform,silicon,'Silicon atom',.133,x,1.06,.13)
 const hopping=hopCenters.map(x=>ball(platform,cyan,'Electron filling a hole',.076,x,1.23,.31))
 const hole=circle(platform,rose,'Hole · an empty electron state',.106,-1.16,1.23,.32)
 const hopTag=tag(platform,'Hole',.19)
 ion(platform,'Fixed negative boron ion',acceptor,-1,-1.18,.56,.66)

 const metal=group(scene,'Copper comparison')
 block(metal,copper,'Copper sample',2.93,.45,1.5,0,.58,0)
 for(let j=0;j<15;j++)ball(metal,copper,'Copper atom',.117,(j%5-2)*.46,1.05,(Math.floor(j/5)-1)*.38)
 const electrons=Array.from({length:15},()=>ball(scene,cyan,'Free electron',.059,0,1.2,0))
 const releasedHole=circle(scene,rose,'Hollow ring · an empty state',.102,0,0,0)
 const impurity=ion(crystal.root,'Fixed positive phosphorus ion',donor,1,0,1.22,0)
 const third=ion(crystal.root,'Fixed positive phosphorus ion',donor,1,-1.1,1.22,1.1)
 const second=ion(crystal.root,'Fixed positive phosphorus ion',donor,1,1.1,1.22,1.1)
 const donorTag=tag(crystal.root,'Phosphorus',.185)
 donorTag.position.set(-.05,1.94,.53)
 const boronTag=tag(crystal.root,'Boron',.185)
 boronTag.position.set(-.05,1.90,.53)
 const heatTag=tag(crystal.root,'Bound pair',.16)
 heatTag.position.set(.55,1.98,-.16)
 const bondTag=tag(crystal.root,'Four shared bonds',.215)
 bondTag.position.set(0,2.2,0)
 const alternative=ball(crystal.root,acceptor,'Boron atom',.209,0,1.22,0)
 alternative.userData.pickable=true

 const junction=group(scene,'Junction between two kinds of silicon')
 const left=region(junction,'n',1.52,.64,1.52,-.8,.57,0)
 const right=region(junction,'p',1.52,.64,1.52,.8,.57,0)
 const ions=[]
 for(const z of [-.48,0,.48]){
  ions.push(ion(left,'Fixed positive donor ion',donor,1,.55,0,z).root)
  ions.push(ion(right,'Fixed negative acceptor ion',acceptor,-1,-.55,0,z).root)
 }
 for(const mark of ions)mark.position.y=.45
 const holes=Array.from({length:8},()=>circle(junction,rose,'Hole',.079,0,1.15,0))
 const boundary=block(junction,material(0xafa29d,.55,.55),'Region with few mobile charges',.14,.64,1.51,0,.57,0,.012)
 const arrow=group(junction,'Field · N to P')
 beam(arrow,pale,'Electric field',vec(-.4,0,0),vec(.42,0,0),.015)
 beam(arrow,pale,'Electric field direction',vec(.42,0,0),vec(.27,.084,0),.015)
 beam(arrow,pale,'Electric field direction',vec(.42,0,0),vec(.27,-.084,0),.015)
 arrow.position.set(0,1.28,.67)
 const nTag=tag(junction,'N type',.215)
 nTag.position.set(-1.16,1.55,0)
 const pTag=tag(junction,'P type',.215)
 pTag.position.set(1.16,1.55,0)
 const device=siliconDevice(scene)
 const probe=group(device.root,'Movable test lead')
 beam(probe,oxide,'Probe tip',vec(0,.82,.47),vec(0,1.18,.47),.066)
 beam(probe,copper,'Test lead',vec(0,1.17,.47),vec(0,1.75,.47),.09)
 const gap=tag(device.root,'Gap',.19)
 gap.position.set(0,.93,1.08)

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
  donorTag.visible=boronTag.visible=heatTag.visible=false
  bondTag.visible=i===0
  impurity.root.visible=second.root.visible=third.root.visible=false
  alternative.visible=false
  releasedHole.visible=false
  for(const electron of electrons)electron.visible=false
  let az=mix(-24,25,w),el=25,d=5.3,y=1.27,read='',metres=2.0e-10
  if(i===0){
   const expanded=crystal.out.visible
   d=expanded?6:mix(4.55,4.12,w)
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
    else part.position.set(spot.x+.5*warm,spot.y+.27*warm,spot.z+.29*warm)
   }
   if(total&&!copperMode){
    crystal.four[0].pair.visible=false
    releasedHole.visible=true
    releasedHole.position.copy(spot)
   }
   heatTag.visible=!copperMode
   if(copperMode){el=30;d=5.1}
   read=(copperMode?'Copper':'Pure silicon')+' · '+total+' free '+(total===1?'electron':'electrons')+' shown'
  }else if(i===2){
   const swapped=value('swap',+(q>.39))===1
   crystal.body.visible=!swapped
   impurity.root.visible=donorTag.visible=swapped
   impurity.root.children.slice(1).forEach(mark=>{mark.visible=false})
   electrons[0].visible=swapped
   electrons[0].position.set(.21,1.34,.41)
   d=4.6
   read=swapped?'Phosphorus · four bonds and one extra electron':'Silicon · four shared bonds'
  }else if(i===3){
   const count=value('donors',Math.round(3*w))
   const available=[impurity,second,third]
   d=5.75
   crystal.body.visible=count===0
   for(let j=0;j<count;j++){
    const {root}=available[j]
    if(j>0)crystal.extras[(j-1)*3].visible=false
    root.visible=true
    for(let k=1;k<root.children.length;k++)root.children[k].visible=true
    const electron=electrons[j]
    electron.visible=true
    electron.position.set(root.position.x+.36*Math.sin(q*5+j),root.position.y+.37+q*.26,root.position.z+.46*Math.cos(q*3+j))
   }
   for(let j=count;j<3;j++)if(j>0)crystal.extras[(j-1)*3].visible=true
   read=count+' roaming '+(count===1?'electron':'electrons')+' · fixed positive donors'
  }else if(i===4){
   const swapped=value('boron',+(q>.4))===1
   alternative.visible=boronTag.visible=swapped
   crystal.body.visible=!swapped
   if(swapped){
    const {pair,spot}=crystal.four[0]
    pair.visible=false
    releasedHole.visible=true
    releasedHole.position.copy(spot)
    releasedHole.position.z+=.05
   }
   d=4.6
   read=swapped?'Boron · one missing electron state':'Silicon · all four shared bonds'
  }else if(i===5){
   const step=value('hop',Math.floor(ramp(.12,.89,q)*3.99))
   for(let j=0;j<hopping.length;j++){
    hopping[j].visible=j!==step
    hopping[j].position.x=hopCenters[j]
   }
   hole.position.x=hopCenters[step]
   hopTag.position.set(hole.position.x,1.70,.32)
   az=3;el=14;d=5.6;y=1.00
   read=step+' of 3 hops · electrons left, hole right'
  }else if(i===6){
   const balance=value('join',Math.round(w*100))/100
   left.position.x=-.77-.29*(1-balance)
   right.position.x=.77+.29*(1-balance)
   for(const mark of ions)mark.visible=balance>.36
   boundary.visible=arrow.visible=balance>.47
   const count=8-Math.round(4*balance)
   for(let j=0;j<8;j++){
    const electron=electrons[j]
    const offset=j<4?-.11*balance:-.51*balance
    electron.visible=holes[j].visible=j<count
    const x=left.position.x-.14+(j%4-1.5)*.24-offset
    const z=(j<4?.37:-.36)
    electron.position.set(x,.99,z)
    holes[j].position.set(-x,.99,z)
   }
   az=mix(-8,15,w);el=27;d=5.7;y=1
   read=balance>.71?'Balanced junction · no net current':'Electrons and holes spread toward the boundary'
  }else{
   const where=value('probe',Math.round(w*100))/100
   probe.position.x=mix(-1.02,1.02,where)
   az=mix(11,22,w);el=24;d=5.8;y=1.01;metres=2e-7
   read=where>.27&&where<.73?'Probe over gap · path interrupted':'Probe touching N type silicon'
  }
  if(i!==3){
   crystal.extras[0].visible=true
   crystal.extras[3].visible=true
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
