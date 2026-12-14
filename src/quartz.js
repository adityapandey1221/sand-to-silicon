import * as T from 'three'
import {group, floor, cameraPath, ramp, mix} from './stage.js'
import {sand,furnace} from './reduction.js'
import {distill,deposit} from './purification.js'
import {growth} from './growth.js'

export const steps=[
 [0,'Quartz sand','Quartz contains silicon bonded to oxygen. How do we free the silicon?','Quartz','SiO₂'],
 [11,'Arc furnace','In an electric furnace, carbon takes oxygen from chunks of quartz. The molten silicon still contains impurities.','Furnace','SiO₂ + 2C → Si + 2CO'],
 [21,'Distillation','We make trichlorosilane because it boils easily. Impurities that evaporate less readily stay behind.','Distill','SiHCl₃'],
 [33,'Polysilicon','We vaporize the purified liquid and add hydrogen. Silicon collects on hot rods as many tiny crystals.','Deposit','9N  ·  99.9999999% Si'],
 [46,'Crystal growth','A seed rises from molten silicon. Atoms line up with the seed, forming one crystal without boundaries between grains.','Grow','Czochralski process'],
 [58,'Wafer slicing','The crystal grows into a cylinder called an ingot. We trim the ends, grind it to size and cut thin discs.','Slice','Wire saw · Thickness enlarged'],
 [71,'A mirror finish','Lapping flattens the faces. Etching removes damage. After rinsing, a polishing pad leaves a mirror.','Polish','300 mm silicon wafer']
]
const notes=[
 'Quartz is silicon dioxide. Industrial furnaces use selected quartz or quartzite chunks. The sand grain is enlarged to introduce the chemistry.',
 'The equation shows the net reduction. Carbon in the charge is a reactant. Intermediate reactions and gas treatment are omitted.',
 'The furnace product reacts with hydrogen chloride to make trichlorosilane. Separate cuts also remove more volatile impurities. The column represents multiple separations. The blue path traces the purified stream.',
 'In the Siemens process, trichlorosilane and hydrogen react at heated rods. Nine nines is Intel’s illustrative purity. The fragment shows many crystal orientations.',
 'Grain boundaries can trap charges and disrupt current. The growing crystal and quartz crucible rotate. Pull speed and heat regulate the diameter. Dopant control and the furnace enclosure are omitted.',
 'Both ends are cropped before grinding. The web removes a little silicon at each cut. The number, thickness and spacing of wafers are illustrative.',
 'Lapping, chemical etching, rinsing, polishing, cleaning and inspection precede fabrication. The surface is still blank.'
]
export function sources(index){
 return '<h2>'+steps[index][1]+'</h2><p>'+notes[index]+'</p><p>Chapter 1 · Quartz to a mirror</p>'+
 '<a target="_blank" rel="noopener" href="https://www.pveducation.org/pvcdrom/manufacturing-si-cells/refining-silicon">PV Education · Refining silicon ↗</a>'+
 '<a target="_blank" rel="noopener" href="https://www.sumcosi.com/english/products/process/">SUMCO · Crystal growth and finishing ↗</a>'+
 '<a target="_blank" rel="noopener" href="https://download.intel.com/newsroom/kits/chipmaking/pdfs/Sand-to-Silicon_32nm-Version.pdf">Intel · Sand to silicon, slides 3–17 ↗</a>'
}
const stages=[
 [0,'Quartz grain'],[10,'Furnace charge'],[15,'Tapping'],[20,'Chemical conversion'],[22,'Distillation'],
 [26,'Condensation'],[32,'Vaporization'],[34,'Deposition'],[40,'Cooled rods'],[45,'Remelting'],[49,'Seeding'],
 [51,'Pulling'],[58,'Ingot'],[61,'Cropping'],[63,'Grinding'],[66,'Wire saw'],[71,'Separation'],
 [74.2,'Lapping'],[75.66,'Etching'],[76.76,'Rinsing'],[77.8,'Polishing'],[80.6,'Clean & inspect'],[82,'Polished wafer']
]
export function stageName(t){
 const [at,title]=stages.findLast(([s])=>s<=t)
 return (at?'◷  Later  ·  ':'')+title+'  ·  Simplified'
}
export function setup(scene,camera){
 const ground=floor(scene)
 scene.background=new T.Color(0x070b10)
 const roots=[sand,furnace,distill,deposit,growth].map(make=>{
   const root=group(scene)
   return {...make(root),root}
 })
 const [pile,arc,chem,rods,cz]=roots
 const center=[[0,.36],[2,.44],[9,1.34],[13,.96],[19,1.02],[23,1.36],[31,1.20],[35,1.22],[44,1.14],
   [48,1.05],[56,1.29],[60,1.72],[66,1.31],[69,1.32],[73,1.32],[75,1.25],[83,1.25]]
 const shifts=[[9.55,12.6],[19.55,22.65],[31.5,34.55],[44.5,47.65]]
 function pose(t,orbit){
   const i=center.findIndex(([s])=>s>t)
   const a=center[i-1]??center.at(-1),b=center[i]??a
   const y=mix(a[1],b[1],ramp(a[0],b[0],t))
   cameraPath(camera,'quartz',t,orbit,1,y)
   // Translate the process line past the lens along its horizontal axis.
   // The floor and lighting remain in the same coordinate system.
   const station=shifts.reduce((n,[start,end])=>n+ramp(start,end,t),0)
   const angle=Math.atan2(camera.position.x,camera.position.z)-orbit.x*Math.PI/180
   for(let j=0;j<roots.length;j++){
     const {root,update}=roots[j]
     const offset=j-station
     root.visible=Math.abs(offset)<.999
     if(!root.visible)continue
     const shift=offset*3.42
     root.position.set(shift*Math.cos(angle),0,-shift*Math.sin(angle))
     root.scale.setScalar(1-ramp(.63,1,Math.abs(offset)))
     update(t)
   }
   // Carry the selected grain across the scale change to the furnace.
   if(t>9.55&&t<12.6){
     const k=ramp(9.55,12.6,t)
     const pos=pile.grain.position
     const shift=3.42*k/Math.max(.001,pile.root.scale.x)
     pos.x=shift*Math.cos(angle)
     pos.z=-shift*Math.sin(angle)
     pos.y+=.68*Math.sin(k*Math.PI)
     pile.shine.position.copy(pos)
   }
   if(t>44.5&&t<46.5){
     const k=ramp(44.5,46.5,t)
     const scale=rods.root.scale.x
     const pos=rods.fragment.position
     const dx=cz.root.position.x-rods.root.position.x,dz=cz.root.position.z-rods.root.position.z
     const f=ramp(45.9,48.4,t)
     pos.x=mix(pos.x,(dx-1.6+1.18*f)/scale,k)
     pos.y=mix(pos.y,(2.24-1.52*f)/scale,k)
     pos.z=mix(pos.z,(dz+.29)/scale,k)
     rods.fragment.scale.setScalar((1.15-.15*k)/scale)
   }
   if(t>=46.5)rods.fragment.visible=false
   ground(0,1.33,t,.94)
 }
 function labels(t,line){
   const show=(from,to,obj,pos,name,x,y)=>line(obj,pos,name,x,y,ramp(from,from+.42,t)*(1-ramp(to-.42,to,t)))
   show(1,9.69,pile.grain,[.47,.49,0],'Quartz grain',.82,.25)
   show(12.18,19.75,arc.root,[.47,2.02,.235],'Electrode',.852,.255)
   show(12.38,15.62,arc.root,[-.54,1.91,.13],'CO gas ↑',.49,.32)
   show(12.28,15.61,arc.root,[-.31,1.22,.53],'Quartz + carbon',.477,.44)
   show(15.95,19.7,arc.tap,[0,-.18,.665],'Molten silicon',.815,.618)
   show(22.38,26.66,chem.column,[0,1.47,.25],'Trays',.492,.33)
   show(22.45,31.8,chem.condenser,[0,1.78,.24],'Condenser',.864,.25)
   show(23,31.77,chem.root,[-1.24,.18,.7],'Impurities',.449,.702)
   show(26.62,31.77,chem.root,[1.49,.76,0],'Purified liquid',.85,.746)
   show(34.42,40.72,rods.root,[.13,1.38,.46],'Hot rods',.832,.39)
   show(40.93,44.82,rods.root,[-.59,1.58,.08],'Cooled silicon',.489,.29)
   show(42.14,44.93,rods.fragment,[0,.02,0],'Rod fragment',.841,.38)
   show(47.4,52.58,cz.grip,[0,.095,0],'Seed crystal',.816,.28)
   show(47.29,58.1,cz.tool,[-.52,1.025,.42],'Melt',.479,.47)
   show(52.92,61.66,cz.body,[.24,.19,.34],'Single crystal',.835,.36)
   show(63.23,65.77,cz.body,[.33,.14,.26],'Ingot',.794,.63)
   show(66.57,69.86,cz.saw,[0,.62,.43],'Saw wires',.846,.28)
   show(71.78,74.33,cz.discs[31],[.22,0,.18],'One wafer',.823,.246)
   show(74.31,75.6,cz.plates,[.26,.18,.57],'Lapping plates',.844,.295)
   show(75.52,76.93,cz.bath,[.44,.075,.55],'Etch bath',.85,.38)
   show(78,80.27,cz.pad,[0,.055,.56],'Polishing pad',.809,.24)
 }
 return {pose,labels,stageName,sources}
}

export const compilePoses=[48,0]
