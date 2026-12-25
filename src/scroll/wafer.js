import * as T from 'three'
import {group, floor, material, mesh, mix, ramp} from '../stage.js'
import {sand,furnace} from '../reduction.js'
import {distill,deposit} from '../purification.js'
import {growth} from '../growth.js'
import {wafer} from '../wafer.js'
import {box,repeat,pipe,steel,brass,dark} from '../quartz-tools.js'
import {ball,beam,block,inspect,tag,unitReader,view} from './material-study.js'

const widgets=[
 [['open','Quartz view',['Grain','Bond network']]],
 [['cut','Furnace cutaway',0,100]],
 [['stream','Distillation stream',['Clean stream','Residue']]],
 [['hours','Rod growth',0,100]],
 [['zoom','Enlargement',0,3]],
 [['patch','Crystal orientation',0,100]],
 [['pull','Pull speed',0,100]],
 [['space','Slice spacing',0,100]],
 [['wipe','Polish split',0,100]],
 [['tilt','Wafer tilt',0,100]]
]
const vec=(x,y,z)=>new T.Vector3(x,y,z)

export function create({scene,camera,controls,redraw}){
 const ui=unitReader(controls,redraw,'wafer')
 const grid=floor(scene)
 const stations=Array.from({length:7},()=>group(scene))
 const [rock,arc,chem,rod,purity,fracture,finish]=stations
 const sandPile=sand(rock), furnaceTool=furnace(arc), chemistry=distill(chem), deposition=deposit(rod), process=growth(finish)
 const lattice=group(rock,'Quartz bond network')
 const si=material(0xaccce9,.29,.27),oxygen=material(0xf28b65,.12,.31)
 const links=material(0x657e93,.45,.4)
 // A cropped tetrahedral Si–O network. Every oxygen connects two silicon sites.
 const sites=[vec(-.82,.86,.07),vec(-.02,1.42,.3),vec(.76,.86,.08),vec(-.03,.78,-.65),vec(1.11,1.69,-.48),vec(-.99,1.68,-.6)]
 for(const pt of sites)ball(lattice,si,'Silicon atom',.115,pt.x,pt.y,pt.z)
 for(const [a,b] of [[0,1],[0,3],[0,5],[1,2],[1,3],[1,5],[2,3],[2,4],[3,4],[4,5]]){
  const pos=sites[a].clone().lerp(sites[b],.5)
  pos.y+=.09
  ball(lattice,oxygen,'Shared oxygen atom',.078,pos.x,pos.y,pos.z)
  beam(lattice,links,'Silicon–oxygen bond',sites[a],pos,.025)
  beam(lattice,links,'Silicon–oxygen bond',pos,sites[b],.025)
 }
 const quartzTag=tag(lattice,'Shared oxygen',.18)
 quartzTag.position.set(.18,1.94,0)

 const gasTag=tag(arc,'Carbon monoxide gas',.18)
 gasTag.position.set(-.64,1.89,.57)
 const streamTag=tag(arc,'Molten silicon',.17)
 streamTag.position.set(.12,.57,1.63)
 const cleanTag=tag(chem,'Purified liquid',.18)
 cleanTag.position.set(1.05,1.07,.41)
 const residueTag=tag(chem,'Residue',.18)
 residueTag.position.set(-1.02,.42,1)
 const residue=pipe(chem,'Residue trace',brass,[[-.46,.2,.04],[-.46,.2,.76],[-1.34,.2,.76]],.066)
 const compound=group(chem,'Chemical conversion vessel')
 box(compound,dark,'Conversion pedestal',-1.5,.18,0,.44,.34,.36)
 block(compound,steel,'Conversion vessel',.4,.63,.37,-1.57,.62,.02)
 const rodTag=tag(rod,'Hot silicon rods',.18)
 rodTag.position.set(.06,1.6,.84)

 const purityCubes=group(purity,'Thousandfold enlargement')
 const tile=material(0x7d9fbd,.42,.29)
 const cubeBatch=repeat(purityCubes,new T.BoxGeometry(.146,.146,.146),tile,'One of 1,000 locations',1000,(o,k)=>{
  o.position.set((k%10-4.5)*.187,(Math.floor(k/10)%10-4.5)*.187,(Math.floor(k/100)-4.5)*.187)
 })
 const target=block(purityCubes,material(0xffac56,.35,.24),'Selected cube',.156,.156,.156,.2805,.4675,.8415,.012)
 const sample=ball(purity,material(0xffac56,.44,.21),'Illustrative foreign atom',.31,.23,1.19,.34)
 const focusTag=tag(purity,'One foreign atom',.19)
 focusTag.position.set(.23,1.89,.34)

 const patchGroup=group(fracture,'Crystal grains in a rod section')
 patchGroup.position.y=1.10
 patchGroup.rotation.x=-.28
 const patches=[]
 const mats=[material(0x536778,.58,.34),material(0x8294b1,.4,.3),material(0x3b5268,.54,.28)]
 for(let j=0;j<3;j++){
  const panel=group(patchGroup,'Crystal grain')
  panel.position.x=(j-1)*.79
  block(panel,mats[j],'Silicon crystal grain',.784,1.63,.24,0,0,0,.046)
  const rows=group(panel)
  repeat(rows,new T.SphereGeometry(.029,10,8),si,'Repeated crystal site',60,(o,k)=>{
   o.position.set((k%6-2.5)*.1,(Math.floor(k/6)-4.5)*.105,.134)
  })
  patches.push(rows)
 }
 patches[0].rotation.z=.22
 patches[2].rotation.z=-.18
 const seamTag=tag(fracture,'Crystal boundaries',.20)
 seamTag.position.set(0,2.1,.1)

 const polished=wafer(scene)
 const diameter=group(polished.root,'300 mm diameter')
 diameter.position.set(0,.017,.02)
 const measure=new T.MeshBasicMaterial({color:0xe4f6ff,toneMapped:false})
 beam(diameter,measure,'Diameter',vec(-.99,0,0),vec(.99,0,0),.006)
 for(const x of [-.99,.99])beam(diameter,measure,'Diameter endpoint',vec(x,0,-.075),vec(x,0,.075),.008)
 const diameterTag=tag(diameter,'300 mm',.145)
 diameterTag.position.set(0,.17,0)
 const pullTag=tag(finish,'Seed crystal',.18)
 const sawTag=tag(finish,'Diamond wire web',.18)
 sawTag.position.set(.13,1.94,.28)

 for(const root of [...stations,polished.root])inspect(root)

 function update({i,p,mobile,orbit,reduced,snapshot}){
  if(!snapshot)ui.mount(i,widgets[i])
  const value=(key,fallback)=>ui.value(key,fallback,snapshot)
  const q=reduced?(p<.35?.14:.9):p
  const w=ramp(0,.85,q)
  const active=Math.min(i,6)
  for(let j=0;j<stations.length;j++)stations[j].visible=j===active&&i<9
  polished.root.visible=i===9
  let az=10,el=23,d=5.0,y=1.28,metres=.42,x=0,z=0,read=''
  if(i===0){
   const reveal=value('open',+(q>.52))
   const extent=reveal?ramp(.16,.69,q):0
   const amount=reveal?Math.max(.82,extent):0
   sandPile.update(mix(5,8.8,w))
   sandPile.grain.position.x=-.62*amount
   sandPile.grain.position.y=1.33
   sandPile.grain.scale.setScalar(.63-.26*amount)
   lattice.visible=!!reveal
   lattice.position.x=.46
   lattice.scale.setScalar(.86+.08*extent)
   quartzTag.visible=!!reveal
   az=mix(-27,-16,w);el=mix(13,24,w);d=mix(4,4.65,amount);y=1.02
   metres=reveal?1.8e-10:.0007
   read=reveal?'Silicon and shared oxygen · enlarged':'Selected quartz grain'
  }else if(i===1){
   const cut=value('cut',Math.round(w*100))/100
   furnaceTool.update(mix(12.9,19.1,w))
   arc.rotation.y=mix(.95,0,cut)
   gasTag.visible=q<.49;streamTag.visible=q>=.49
   az=8;el=19;d=5.7;y=1.32;metres=1.7
   read='Furnace · later · '+Math.round(cut*100)+'% cutaway'
  }else if(i===2){
   const clean=value('stream',+(q<.50))===0
   chemistry.update(mix(23,30.5,w))
   cleanTag.visible=clean;residueTag.visible=!clean;residue.visible=!clean
   az=mix(18,3,w);el=19;d=6.0;y=1.31;metres=2.4;x=clean?.18:-.23
   read=clean?'Distillation · later · purified liquid':'Conversion and distillation · later · residue'
  }else if(i===3){
   const hours=value('hours',Math.round(w*100))/100
   deposition.update(mix(35.2,40.71,hours))
   az=mix(5,-11,w);el=16;d=5.2;y=1.24;metres=.5
   read='Deposition · hours pass · '+Math.round(hours*100)+'% grown'
  }else if(i===4){
   const level=value('zoom',Math.min(3,Math.floor(ramp(.04,.95,q)*4)))
   purityCubes.position.set(-.2,1.20,0)
   purityCubes.rotation.y=.16
   purityCubes.visible=level<3;sample.visible=focusTag.visible=level>=3
   cubeBatch.visible=level<3;target.visible=level<3
   az=mix(-20,19,w);el=mix(18,39,w);d=level===3?3.4:5.5-.39*level
   read=['1 billion sites · 1,000 groups','1 million sites · 1,000 groups','1,000 sites · 1 foreign site','99.9999999% pure · 1 foreign atom per billion'][level]
   ui.read(read,snapshot)
   grid(0,1.6,q,.32)
   view(camera,mobile,orbit,az,el,d,1.12)
   return {unit:level===3?'1 atom':'1,000 groups'}
  }else if(i===5){
   const align=value('patch',Math.round(w*100))/100
   patches[1].rotation.z=mix(-.30,.22,align)
   az=mix(-18,13,w);el=11;d=5.4;y=1.22;metres=.035
   read='Cooled rod · compare row directions'
  }else if(i===6){
   const speed=value('pull',50)/100
   process.update(mix(46.8,57.8,w))
   const width=1.13-.26*speed
   process.body.scale.x*=width;process.body.scale.z*=width
   pullTag.visible=q<.72
   pullTag.position.set(.42,1.79+.35*w,.27)
   sawTag.visible=false
   az=mix(12,30,w);el=16;d=5.75;y=1.40+.13*w;metres=.34
   read='Crystal growth · hours pass · speed '+Math.round(speed*100)+'%'
  }else if(i===7){
   const space=value('space',Math.round(w*100))/100
   process.update(mix(60.3,71.6,w))
   for(let j=0;j<process.discs.length;j++)process.discs[j].position.y+=(j-15.5)*space*.038
   pullTag.visible=false;sawTag.visible=q>.46&&q<.87
   az=mix(31,15,w);el=mix(28,20,w);d=6.4;y=1.03;metres=.34
   read=q<.44?'End trimming and grinding · later':'Wire sawing · later · gaps enlarged'
  }else if(i===8){
   const end=q>.68
   const wipe=value('wipe',Math.round(w*100))/100
   process.update(end?79.3:mix(74.34,77.8,q/.68))
   process.finished.children.at(-1).material.uniforms.polish.value=mix(-1.06,1.06,wipe)
   pullTag.visible=sawTag.visible=false
   az=mix(18,-12,w);el=mix(19,34,w);d=4.2;y=1.26;metres=.15
   read=(q<.24?'Lapping':q<.44?'Etching':q<.68?'Rinsing':'Polishing')+' · later'
  }else{
   const tilt=value('tilt',Math.round(w*100))/100
   polished.root.position.y=1.20
   polished.root.rotation.x=mix(-.24,.24,tilt)
   polished.root.rotation.z=.10
   polished.update(0)
   az=mix(22,-12,w);el=mix(19,34,w);d=mix(4.9,3.9,w);y=1.24;metres=.15
   read='Inspection · 300 mm blank wafer'
  }
  ui.read(read,snapshot)
  grid(0,1.5,q,.55)
  return {metres,distance:view(camera,mobile,orbit,az,el,d,y,x,z)}
 }
 return {update,reset(){ui.reset()}}
}
