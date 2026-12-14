import * as T from 'three'
import {mesh,group,ramp,material} from './stage.js'
import {tau,steel,light,brass,dark,carbon,aqua,cyl,band,bolts,shell,pipe,repeat,halo} from './quartz-tools.js'

export function distill(g){
 const mist=material(0x279bb1,.23,.23)
 const column=group(g)
 column.position.x=-.47
 cyl(column,'Baseplate',dark,.59,.14,.1)
 bolts(column,.52,.18)
 shell(column,'Distillation column',steel,.46,.04,.16,2.03,1.06)
 for(let i=0;i<9;i++){
   const y=.32+.202*i
   cyl(column,'Distillation tray',steel,.422,.038,y)
   cyl(column,'Condensed liquid',mist,.407,.023,y+.029)
   cyl(column,'Downcomer',light,.049,.20,y-.058,(i%2?1:-1)*.28,.14)
   shell(column,'Reinforcement',dark,.48,.029,y,.03,1.06)
 }
 cyl(column,'Column head',steel,.47,.2,2.28,0,0,.26)
 band(column,brass,.46,2.18,.035)
 band(column,dark,.47,.22,.036)
 cyl(column,'Vapor outlet',steel,.116,.19,2.44)
 pipe(g,'Chlorosilane feed',brass,[[-1.51,.28,0],[-1.51,1.17,0],[-.89,1.17,0]],.065)
 pipe(g,'Less volatile impurities',brass,[[-.46,.18,0],[-.46,.18,.7],[-1.34,.18,.7]],.049)
 pipe(g,'Overhead vapor',steel,[[-.47,2.5,0],[-.47,2.6,0],[.87,2.6,0],[.87,2.28,0]],.055)
 const condenser=group(g);condenser.position.x=.87
 cyl(condenser,'Condenser',dark,.23,.95,1.85)
 for(let i=0;i<10;i++)band(condenser,brass,.244,1.51+i*.075,.034,'Cooling coil')
 for(const y of [1.39,2.31])cyl(condenser,'Condenser flange',light,.28,.09,y)
 cyl(condenser,'Receiver',steel,.36,.68,.5)
 for(const y of [.18,.8])band(condenser,dark,.36,y,.032)
 cyl(condenser,'Condensate',aqua,.044,.6,1.1)
 cyl(condenser,'Receiver base',dark,.43,.125,.09)
 const line=pipe(g,'Purified trichlorosilane',mist,[[1.18,.48,0],[1.51,.48,0],[1.51,1.14,0],[1.85,1.14,0]],.046)
 pipe(g,'Reflux',steel,[[.59,.65,0],[.24,.65,0],[.24,1.99,0],[-.13,1.99,0]],.03)
 const drops=[]
 for(let i=0;i<6;i++)drops.push(mesh(g,new T.SphereGeometry(.056,12,8),aqua,'Purified stream'))
 const bubbles=repeat(column,new T.SphereGeometry(.017,8,6),aqua,'Rising vapor',57,(o,i,a)=>{
   o.position.set(.24*Math.sin(a*11),.36+i*.031,.25*Math.cos(a*13)+.095)
 })
 return {column,condenser,update(t){
   bubbles.position.y=.201*((t*.95)%1)
   drops.forEach((d,i)=>{d.visible=t>26;line.userData.path.getPointAt((i/6+t*.48)%1,d.position)})
 }}
}

export function deposit(g){
 const rods=group(g)
 cyl(g,'Reactor base',dark,.99,.21,.18)
 cyl(g,'Baseplate',steel,.96,.08,.32)
 band(g,brass,.95,.28,.032)
 bolts(g,.89,.37,24)
 shell(g,'Siemens reactor',steel,.89,.058,.37,1.47,1.34)
 const bell=new T.LatheGeometry([[.88,1.82],[.87,1.95],[.83,2.06],[.73,2.2],[.61,2.31],[.44,2.39],[.22,2.44],[.15,2.45]]
   .map(p=>new T.Vector2(...p)),64,1.34,tau-2*1.34)
 const jacket=steel.clone();jacket.side=T.DoubleSide
 mesh(g,bell,jacket,'Bell jar in section')
 cyl(g,'Exhaust',steel,.15,.22,2.51)
 band(g,dark,.15,2.59,.028)
 pipe(g,'Gas inlet',brass,[[-1.18,.72,0],[-1.18,.18,0],[-.87,.18,0]],.055)
 const hotRod=material(0x999ea7,.82,.28)
 const cores=[]
 for(const [x,z,h] of [[-.46,.08,1.42],[0,-.44,1.63],[.46,.08,1.42],[0,.46,1.22]]){
   for(const dx of [-.135,.135]){
     cyl(g,'Graphite chuck',carbon,.117,.14,.43,x+dx,z)
     band(g,brass,.11,.39,.013,'Power contact',x+dx,z)
     cores.push(cyl(rods,'Polysilicon rod',hotRod,.11,h,.5+h/2,x+dx,z))
   }
   const bridge=cyl(rods,'Silicon bridge',hotRod,.103,.27,.5+h,x,z)
   bridge.rotation.z=Math.PI/2
   cores.push(bridge)
 }
 const glow=halo(g,0,1.26,.68,2.9)
 const inlet=[]
 for(let i=0;i<19;i++)inlet.push(mesh(g,new T.SphereGeometry(.015,8,6),aqua,'Trichlorosilane vapor and hydrogen'))
 const fragment=group(g)
 const shardMat=material(0xa6b6c7,.86,.22)
 shardMat.flatShading=true
 for(let i=0;i<16;i++){
   const part=mesh(fragment,new T.IcosahedronGeometry(.10+.026*Math.cos(i),0),shardMat,'Crystal grains',
     .137*Math.sin(4*i),.15*Math.cos(3*i),.128*Math.sin(i))
   part.rotation.set(.6*i,i,1.6*i)
 }
 return {rods,fragment,update(t){
   inlet.forEach((o,i)=>{
      const f=(t*.49+i*.314)%1
      o.position.set(.64*Math.cos(i*7+.7*f),.36+1.48*f,.64*Math.sin(i*7+.7*f))
      o.visible=t<40
   })
   const k=ramp(35.2,41.3,t),show=ramp(40.7,43.6,t)
   for(const m of cores)m.scale.set(.16+.84*k,1,.16+.84*k)
   hotRod.emissive.setRGB(2.35,.29,.015).multiplyScalar(1-ramp(39,43,t))
   glow.material.opacity=.72*(1-ramp(39,43,t))
   fragment.visible=show>0
   fragment.position.set(.12+.77*show,1.24-.23*show,.43+.52*show)
   fragment.scale.setScalar(1.15*show)
   fragment.rotation.set(t*.17,t*.56,.1)
 }}
}
