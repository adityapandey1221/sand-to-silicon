import * as T from 'three'
import {group, floor, material, mesh, mix, ramp} from '../stage.js'
import {sand,furnace} from '../reduction.js'
import {distill,deposit} from '../purification.js'
import {growth} from '../growth.js'
import {wafer} from '../wafer.js'
import {box,repeat,pipe,steel,brass,dark} from '../quartz-tools.js'
import {ball,beam,block,inspect,tag,unitReader,view} from './material-study.js'

export const captions={
 '04.03':'We turn crude silicon into a temporary liquid compound, trichlorosilane. Because it boils at a lower temperature than the impurities, we boil and catch its clean vapor.',
 '04.04':'Purified trichlorosilane gas reacts with hydrogen on glowing rods, depositing a thick layer of ultra-pure solid silicon.'
}
export const formulas={
 '04.03':{tex:'\\text{SiHCl}_3\\;(\\text{bp } 31.8^\\circ\\text{C}) \\;\\longrightarrow\\; \\text{clean vapor}',fallback:'SiHCl₃ (bp 31.8 °C) → clean vapor',note:'Separates silicon from higher-boiling impurities',aria:'Trichlorosilane boils at 31.8 degrees Celsius to form clean vapor'},
 '04.05':{tex:'99.9999999\\% = 1 - 10^{-9}',fallback:'99.9999999% = 1 − 10⁻⁹',note:'Nine nines purity · 1 foreign atom per billion',aria:'99.9999999 percent equals 1 minus 10 to the minus 9'}
}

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

function callout(parent,text,size,x,y,z){
 const s=tag(parent,text,size)
 s.position.set(x,y,z)
 s.material.depthTest=false
 s.renderOrder=6
 return s
}

export function create({scene,camera,controls,redraw}){
 const ui=unitReader(controls,redraw,'wafer')
 const grid=floor(scene)
 const stations=Array.from({length:7},()=>group(scene))
 const [rock,arc,chem,rod,purity,fracture,finish]=stations
 const sandPile=sand(rock), furnaceTool=furnace(arc), chemistry=distill(chem), deposition=deposit(rod), process=growth(finish)

 // Upgrade sawn wafer material to sleek reflective silicon like ref 31.
 if(process.discs.length){
  const discMat=process.discs[0].material
  discMat.color.setHex(0x9fb3c6)
  discMat.metalness=.86
  discMat.roughness=.18
 }

 // Ribbed Czochralski furnace shroud for 04.07 (inspired by Branch ref 30).
 const shroud=group(finish,'Crystal puller chamber')
 const shroudMat=material(0x28323d,.82,.28)
 shroudMat.side=T.DoubleSide
 const shroudArc=Math.PI*1.28
 const shroudStart=Math.PI*.36
 mesh(shroud,new T.CylinderGeometry(1.38,1.38,2.44,48,1,true,shroudStart,shroudArc),shroudMat,'Furnace wall',0,1.42,0)
 const ribMat=material(0x3a4756,.78,.24)
 repeat(shroud,new T.BoxGeometry(.075,2.42,.09),ribMat,'Chamber rib',11,(o,k)=>{
  const a=shroudStart+(k/10)*shroudArc
  o.position.set(1.33*Math.sin(a),1.42,1.33*Math.cos(a))
  o.rotation.y=a
 })
 const warmLiner=new T.MeshBasicMaterial({color:0xff7b22,transparent:true,opacity:.24,side:T.DoubleSide,depthWrite:false})
 mesh(shroud,new T.CylinderGeometry(1.29,1.29,.84,36,1,true,shroudStart,shroudArc),warmLiner,'Thermal glow',0,1.18,0)
 mesh(shroud,new T.RingGeometry(.46,1.42,48,1,shroudStart,shroudArc),shroudMat,'Upper heat shield',0,2.64,0).rotation.x=Math.PI/2

 const lattice=group(rock,'Quartz bond network')
 const si=material(0xaccce9,.42,.24),oxygen=material(0xf28b65,.18,.28)
 const links=material(0x7590a8,.48,.34)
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
 const quartzTag=callout(lattice,'Shared oxygen',.24,.22,2.04,.12)

 const gasTag=callout(arc,'Carbon monoxide gas',.24,-.64,2.02,.57)
 const streamTag=callout(arc,'Molten silicon',.23,.16,.66,1.70)
 const cleanTag=callout(chem,'Purified liquid',.24,1.18,1.22,.46)
 const residueTag=callout(chem,'Impurities',.24,-1.08,.56,1.06)
 const vaporTag=callout(chem,'Vapor · 31.8 °C',.23,.22,2.78,.16)
 const residue=pipe(chem,'Residue trace',brass,[[-.46,.2,.04],[-.46,.2,.76],[-1.34,.2,.76]],.066)
 const compound=group(chem,'Chemical conversion vessel')
 box(compound,dark,'Conversion pedestal',-1.5,.18,0,.44,.34,.36)
 block(compound,steel,'Conversion vessel',.4,.63,.37,-1.57,.62,.02)
 const rodTag=callout(rod,'Hot silicon rods',.24,.06,1.88,.88)

 // 04.05: High-contrast crystalline 10x10x10 cube + host-lattice zoom at level 3.
 const purityCubes=group(purity,'Thousandfold enlargement')
 const tile=material(0x6f92b4,.72,.22)
 block(purityCubes,material(0x142230,.65,.34),'Crystal interior',1.72,1.72,1.72,0,0,0,.05)
 const cubeBatch=repeat(purityCubes,new T.BoxGeometry(.152,.152,.152),tile,'One of 1,000 locations',1000,(o,k)=>{
  o.position.set((k%10-4.5)*.187,(Math.floor(k/10)%10-4.5)*.187,(Math.floor(k/100)-4.5)*.187)
 })
 const foreignMat=material(0xffae42,.42,.20)
 foreignMat.emissive=new T.Color(0xff8418)
 foreignMat.emissiveIntensity=.42
 const target=block(purityCubes,foreignMat,'Selected cube',.172,.172,.172,.2805,.4675,.852,.016)
 const cubeTag=callout(purity,'1 in 1,000 group',.25,.35,2.30,.62)

 const sampleCluster=group(purity,'Foreign atom in silicon crystal')
 const sample=ball(sampleCluster,foreignMat,'Illustrative foreign atom',.27,0,1.20,0)
 const hostMat=material(0x83a7c8,.68,.22)
 const hostBond=material(0x526d85,.55,.32)
 const hostCenter=vec(0,1.20,0)
 const hostOffsets=[
  vec(-.56,.46,.32),vec(.56,.46,-.32),vec(-.56,-.46,-.32),vec(.56,-.46,.32),
  vec(-.62,-.36,.42),vec(.62,.36,.42)
 ]
 for(const off of hostOffsets){
  const p=hostCenter.clone().add(off)
  ball(sampleCluster,hostMat,'Silicon host atom',.135,p.x,p.y,p.z)
  beam(sampleCluster,hostBond,'Crystal bond',hostCenter,p,.022)
 }
 const focusTag=callout(purity,'1 foreign atom / billion',.25,0,2.08,.24)

 // 04.06: Specular crystal grains with distinct seams and deflected electron path.
 const patchGroup=group(fracture,'Crystal grains in a rod section')
 patchGroup.position.y=1.12
 patchGroup.rotation.x=-.24
 const patches=[]
 const mats=[material(0x41586e,.76,.22),material(0x88a2bd,.72,.19),material(0x2d4359,.78,.24)]
 const rowMat=material(0xd6ecff,.35,.22)
 const lineMat=material(0x9ec0de,.55,.30)
 for(let j=0;j<3;j++){
  const panel=group(patchGroup,'Crystal grain')
  panel.position.x=(j-1)*.88
  block(panel,mats[j],'Silicon crystal grain',.82,1.66,.26,0,0,0,.044)
  const rows=group(panel)
  repeat(rows,new T.SphereGeometry(.034,12,8),rowMat,'Repeated crystal site',48,(o,k)=>{
   o.position.set((k%6-2.5)*.112,(Math.floor(k/6)-3.5)*.135,.142)
  })
  repeat(rows,new T.BoxGeometry(.60,.012,.010),lineMat,'Crystal lattice row',8,(o,k)=>{
   o.position.set(0,(k-3.5)*.135,.134)
  })
  patches.push(rows)
 }
 // Glowing amber-copper grain boundaries between panels.
 const seamMat=new T.MeshBasicMaterial({color:0xff9c48,toneMapped:false})
 const cleftMat=material(0x0b121a,.4,.6)
 for(const sx of [-.44,.44]){
  block(patchGroup,cleftMat,'Grain fissure',.06,1.66,.25,sx,0,-.01,.008)
  const pts=[vec(sx-.018,-.78,.145),vec(sx+.022,-.40,.145),vec(sx-.020,0,.145),vec(sx+.018,.42,.145),vec(sx-.015,.78,.145)]
  for(let k=1;k<pts.length;k++)beam(patchGroup,seamMat,'Crystal grain seam',pts[k-1],pts[k],.017)
 }
 // Illustrative electron path scattering at boundaries.
 const pathMat=new T.MeshBasicMaterial({color:0x24e6ff,toneMapped:false})
 const ePts=[vec(-1.18,-.08,.175),vec(-.44,.08,.175),vec(.44,-.20,.175),vec(1.18,.14,.175)]
 for(let k=1;k<ePts.length;k++)beam(patchGroup,pathMat,'Scattered electron path',ePts[k-1],ePts[k],.015)
 patches[0].rotation.z=.24
 patches[2].rotation.z=-.20
 const seamTag=callout(fracture,'Crystal boundaries',.26,0,2.22,.16)

 const polished=wafer(scene)
 const diameter=group(polished.root,'300 mm diameter')
 diameter.position.set(0,.017,.02)
 const measure=new T.MeshBasicMaterial({color:0xe4f6ff,toneMapped:false})
 beam(diameter,measure,'Diameter',vec(-.99,0,0),vec(.99,0,0),.007)
 for(const x of [-.99,.99])beam(diameter,measure,'Diameter endpoint',vec(x,0,-.075),vec(x,0,.075),.009)
 const diameterTag=callout(diameter,'300 mm',.23,0,.24,0)
 const pullTag=callout(finish,'Seed crystal',.24,.72,1.88,.25)
 const sawTag=callout(finish,'Diamond wire web',.24,-.98,1.80,.28)
 const sliceTag=callout(finish,'300 mm wafers',.24,-.96,1.76,.24)

 for(const root of [...stations,polished.root])inspect(root)

 function update({i,p,mobile,orbit,reduced,snapshot}){
  if(!snapshot)ui.mount(i,widgets[i])
  const value=(key,fallback)=>ui.value(key,fallback,snapshot)
  const q=reduced?(p<.35?.14:.9):p
  const w=ramp(0,.85,q)
  const active=Math.min(i,6)
  for(let j=0;j<stations.length;j++)stations[j].visible=j===active&&i<9
  polished.root.visible=i===9
  shroud.visible=i===6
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
   vaporTag.visible=true
   az=mix(18,3,w);el=18;d=5.95;y=1.34;metres=2.4;x=clean?.18:-.23
   read=clean?'Distillation · trichlorosilane vapor purified':'Conversion and distillation · heavier impurities stay behind'
  }else if(i===3){
   const hours=value('hours',Math.round(w*100))/100
   deposition.update(mix(35.2,40.71,hours))
   az=mix(5,-11,w);el=16;d=5.15;y=1.24;metres=.5
   read='Deposition · hours pass · '+Math.round(hours*100)+'% grown'
  }else if(i===4){
   const level=value('zoom',Math.min(3,Math.floor(ramp(.04,.95,q)*4)))
   purityCubes.position.set(-.14,1.20,0)
   purityCubes.rotation.y=.18
   purityCubes.visible=level<3
   cubeTag.visible=level<3
   sampleCluster.visible=focusTag.visible=level>=3
   cubeBatch.visible=level<3;target.visible=level<3
   az=mix(-20,19,w);el=mix(18,34,w);d=level===3?3.45:5.15-.34*level
   if(mobile)d*=1.12
   read=['1 billion sites · 1,000 groups','1 million sites · 1,000 groups','1,000 sites · 1 foreign site','99.9999999% pure · 1 foreign atom per billion'][level]
   ui.read(read,snapshot)
   grid(0,1.6,q,.32)
   view(camera,mobile,orbit,az,el,d,1.16)
   return {unit:level===3?'1 atom':'1,000 groups'}
  }else if(i===5){
   const align=value('patch',Math.round(w*100))/100
   patches[1].rotation.z=mix(-.32,.24,align)
   az=mix(-15,12,w);el=12;d=mobile?5.5:4.72;y=1.20;metres=.035
   read='Cooled rod · misaligned crystal rows scatter electrons'
  }else if(i===6){
   const speed=value('pull',50)/100
   process.update(mix(46.8,57.8,w))
   const width=1.13-.26*speed
   process.body.scale.x*=width;process.body.scale.z*=width
   pullTag.visible=q<.76
   pullTag.position.set(.74,1.88+.28*w,.25)
   sawTag.visible=sliceTag.visible=false
   az=mix(12,24,w);el=mix(14,11,w);d=mobile?5.15:mix(4.48,4.08,w);y=1.34+.18*w;metres=.34
   read='Crystal growth · hours pass · speed '+Math.round(speed*100)+'%'
  }else if(i===7){
   const space=value('space',Math.round(w*100))/100
   process.update(mix(60.3,71.6,w))
   for(let j=0;j<process.discs.length;j++){
    const extra=j>=28?(j-27)*space*.062:0
    process.discs[j].position.y+=(j-15.5)*space*.028+extra
   }
   pullTag.visible=false
   sawTag.visible=q>.42&&q<.76
   sliceTag.visible=q>=.76
   az=mix(26,14,w);el=mix(20,15,w);d=mobile?5.38:mix(4.72,4.45,w);y=mix(1.22,1.44,w);metres=.34
   read=q<.44?'End trimming and grinding · later':'Wire sawing · later · gaps enlarged'
  }else if(i===8){
   const end=q>.68
   const wipe=value('wipe',Math.round(w*100))/100
   process.update(end?79.3:mix(74.34,77.8,q/.68))
   process.finished.children.at(-1).material.uniforms.polish.value=mix(-1.06,1.06,wipe)
   pullTag.visible=sawTag.visible=sliceTag.visible=false
   az=mix(18,-12,w);el=mix(19,34,w);d=4.15;y=1.26;metres=.15
   read=(q<.24?'Lapping':q<.44?'Etching':q<.68?'Rinsing':'Polishing')+' · later'
  }else{
   const tilt=value('tilt',Math.round(w*100))/100
   polished.root.position.y=1.20
   polished.root.rotation.x=mix(-.24,.24,tilt)
   polished.root.rotation.z=.10
   polished.update(0)
   az=mix(22,-12,w);el=mix(19,34,w);d=mix(4.65,3.78,w);y=1.24;metres=.15
   read='Inspection · 300 mm blank wafer'
  }
  ui.read(read,snapshot)
  grid(0,1.5,q,.55)
  return {metres,distance:view(camera,mobile,orbit,az,el,d,y,x,z)}
 }
 return {update,reset(){ui.reset()}}
}
