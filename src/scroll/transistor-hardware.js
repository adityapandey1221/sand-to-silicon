import * as T from 'three'
import {group, material, mesh, mix, ramp} from '../stage.js'
import {ball, beam, block, circle, tag} from './material-study.js'
import {region, siliconDevice} from './doped-silicon.js'
import {colors} from './palette.js'

export const vec=(x,y,z)=>new T.Vector3(x,y,z)
export const light=color=>new T.MeshBasicMaterial({color,toneMapped:false})
export const white=light(0xe4f4ff)
export const cyan=light(colors.electron)
export const pink=light(colors.hole)
export const amber=light(0xffae5b)
const copper=material(0xcb8d57,.76,.26)
const dark=material(0x25384a,.57,.32)
const steel=material(0x8193a0,.62,.25)
const oxide=material(colors.oxide,.28,.26)
const gateMetal=material(colors.gate,.52,.29)
const trace=light(0x465b72)
const box=new T.BoxGeometry(1,1,1)

export function bar(parent,mat,name,w,h,d,x,y,z){
 const obj=mesh(parent,box,mat,name,x,y,z)
 obj.scale.set(w,h,d)
 return obj
}
export function label(parent,text,size,x,y,z){
 const sprite=tag(parent,text,size)
 sprite.position.set(x,y,z)
 sprite.material.depthTest=false
 sprite.renderOrder=6
 sprite.userData.baseSize=size
 return sprite
}
export function scaleLabel(sprite,mult){
 const v=(sprite.userData.baseSize||.2)*mult
 sprite.scale.set(3.69*v,v,1)
}
export function wire(parent,mat,name,points,r=.028){
 const root=group(parent,name)
 for(let j=1;j<points.length;j++){
  const part=beam(root,mat,name,vec(...points[j-1]),vec(...points[j]),r)
  if(j<points.length-1)ball(root,mat,name,r,...points[j])
  part.userData.label=name
 }
 return root
}
export function arrow(parent,mat,name,x1,x2,y,z){
 const s=Math.sign(x2-x1)
 const root=wire(parent,mat,name,[[x1,y,z],[x2,y,z],[x2-s*.15,y+.085,z]],.018)
 beam(root,mat,name,vec(x2,y,z),vec(x2-s*.15,y-.085,z),.018)
 return root
}

function lamp(parent,name,x,y,z){
 const root=group(parent,name)
 root.position.set(x,y,z)
 const glass=new T.MeshStandardMaterial({color:0xd3e5e9,roughness:.26,metalness:.15,transparent:true,opacity:.29,depthWrite:false})
 const core=new T.MeshBasicMaterial({color:0x272d32,toneMapped:false})
 block(root,dark,'Ceramic lamp socket',.42,.19,.40,0,.10,0,.055)
 for(let j=0;j<3;j++)block(root,copper,'Lamp base',.31,.045,.31,0,.21+j*.039,0,.022)
 const bulb=ball(root,glass,'Lamp glass',.235,0,.45,0)
 bulb.scale.y=.27
 ball(root,core,'Lamp filament',.084,0,.43,0)
 for(const side of [-1,1])beam(root,copper,'Filament support',vec(side*.059,.30,0),vec(side*.035,.42,0),.012)
 const haloMat=new T.SpriteMaterial({map:glowMap(),color:0xffa637,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false})
 const halo=new T.Sprite(haloMat)
 halo.position.y=.46
 halo.scale.set(1.25,1.25,1)
 root.add(halo)
 return {root,set(power){
  core.color.setHex(power>.02?0xffd290:0x3c454f).multiplyScalar(mix(.55,1,power))
  haloMat.opacity=power*.8
  glass.emissive.setHex(0xff801d).multiplyScalar(power*.5)
 }}
}
let glow
function glowMap(){
 if(glow)return glow
 const size=64,data=new Uint8Array(size*size*4)
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const r=Math.hypot((x+.5)/32-1,(y+.5)/32-1)
  const j=(y*size+x)*4
  data[j]=data[j+1]=data[j+2]=255
  data[j+3]=Math.round(255*Math.max(0,1-r)**3)
 }
 glow=new T.DataTexture(data,size,size,T.RGBAFormat)
 glow.needsUpdate=true
 return glow
}

const bounce=[0,.72,.28,.99,.63,.99,.88,1,1]
function makeSignal(parent,name,mat,x,y,z,width,shape){
 for(let j=0;j<5;j++)bar(parent,trace,'Timing grid',.010,.43,.018,x+width*j/4,y+.212,z)
 bar(parent,trace,'Timing axis',width,.012,.015,x+width/2,y,z)
 const n=80
 const points=new Float32Array((n+1)*3)
 for(let j=0;j<=n;j++)points.set([x+width*j/n,y+.36*shape(j/n),z+.026],j*3)
 const geo=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(points,3))
 const signal=new T.Line(geo,new T.LineBasicMaterial({color:mat.color,toneMapped:false}))
 signal.name=name
 parent.add(signal)
 const cursor=ball(parent,mat,name,.032,x,y,z+.029)
 return phase=>{
  const count=Math.floor(phase*n)
  geo.setDrawRange(0,count+1)
  cursor.position.set(points[count*3],points[count*3+1],z+.028)
 }
}
function motion(u){
 const b=T.MathUtils.clamp((u-.34)*12,0,8)
 return b<=0?0:mix(bounce[Math.floor(b)],bounce[Math.min(8,Math.floor(b)+1)],b%1)
}
export function makeBench(parent){
 const root=group(parent,'Mechanical switch comparison')
 block(root,dark,'Switch demonstration chassis',2.75,.15,1.82,0,.18,.05)
 block(root,steel,'Lever hinge',.32,.32,.34,-.85,.44,.38)
 block(root,copper,'Fixed contact',.27,.18,.33,.61,.39,.38)
 const lever=group(root,'Mechanical metal lever')
 lever.position.set(-.85,.59,.38)
 block(lever,steel,'Mechanical metal lever',1.52,.10,.25,.73,0,0)
 block(lever,copper,'Moving contact',.26,.095,.24,1.46,-.045,0,.02)
 wire(root,copper,'Lamp circuit',[[.61,.37,.14],[.61,.37,-.29],[.92,.37,-.29]],.026)
 const bulb=lamp(root,'Bench lamp',.93,.25,-.28)
 beam(root,steel,'Hinge pin',vec(-.85,.55,.13),vec(-.85,.55,.59),.10)
 label(root,'Lever contact',.195,-.64,1.66,.42)
 label(root,'Gate voltage',.195,.84,1.66,.42)
 block(root,dark,'Timing display',2.72,.61,.12,0,1.25,.32)
 const leverTrace=makeSignal(root,'Bouncing lever contact',amber,-1.22,1.06,.41,1.06,motion)
 const gateTrace=makeSignal(root,'Smooth gate voltage',cyan,.14,1.06,.41,1.09,u=>ramp(.2,.60,u))
 return {root,set(leverPhase,voltagePhase){
  const contact=motion(leverPhase)
  lever.rotation.z=mix(.42,-.095,contact)
  leverTrace(leverPhase)
  gateTrace(voltagePhase)
  bulb.set(ramp(.8,1,contact))
 }}
}

function markLead(root,key){
 root.traverse(obj=>{if(obj.isMesh){obj.userData.lead=key;obj.userData.pickable=true}})
}
export function makeMOS(parent,polarity){
 const n=polarity==='n'
 const model=siliconDevice(parent)
 const {root,contacts}=model
 const sourceX=n?-1.01:1.01
 root.name=n?'N-channel MOSFET':'P-channel MOSFET'
 if(n){
  for(const island of model.n)island.position.z=.183
 }else{
  root.remove(model.body,...model.n)
  region(root,'n',3.25,.59,1.64,0,.48,0)
  for(const x of [-1.01,1.01])region(root,'p',.9,.29,1.34,x,.65,.183)
 }
 const source=contacts[n?0:1],drain=contacts[n?1:0]
 const ends=group(root,'Terminal labels')
 const srcTag=label(ends,'Source',.215,sourceX,1.50,.41)
 const drnTag=label(ends,'Drain',.215,-sourceX,1.50,.41)
 const endTagL=label(root,n?'N+':'P+',.185,-1.01,.66,.99)
 const endTagR=label(root,n?'N+':'P+',.185,1.01,.66,.99)
 const bodyTag=label(root,n?'P body':'N body',.195,0,.35,.91)
 const gate=group(root,'Gate stack')
 const film=block(gate,oxide,'Gate dielectric · insulating film',1.13,.082,1.22,0,.817,.16,.017)
 const filmLabel=label(gate,'Insulating film',.205,0,.92,1.04)
 const cap=group(gate,'Gate electrode')
 block(cap,gateMetal,'Gate electrode · field-effect control',1.11,.196,1.17,0,.952,.15,.025)
 block(cap,copper,'Gate input contact',.14,.23,.17,0,1.14,.02,.021)
 const gateTag=label(cap,'Gate',.205,0,1.36,.42)
 const plus=group(cap,'Positive gate charge')
 for(const x of [-.32,0,.32]){
  bar(plus,amber,'Positive gate charge',.104,.017,.013,x,1.085,.753)
  bar(plus,amber,'Positive gate charge',.017,.10,.013,x,1.085,.753)
 }
 const gateLead=wire(root,gateMetal,'Insulated input lead',[[0,1.22,.02],[0,1.67,.02],[0,1.67,-.74],[-.53,1.67,-.74]],.035)
 const inputTag=label(root,'Gate input',.195,-.95,1.88,-.74)
 const carriers=group(root,n?'Electrons below the dielectric':'Holes below the dielectric')
 const carrierMat=n?new T.MeshBasicMaterial({color:colors.electron,toneMapped:false}):new T.MeshBasicMaterial({color:0xffa8d2,toneMapped:false})
 const pathMat=light(n?0x26b8d6:0xe05896)
 const channel=bar(carriers,pathMat,n?'Electron-rich channel':'Hole-rich channel',1.3,.052,.078,0,.758,.862)
 const mobileCharges=Array.from({length:23},(_,j)=>{
  const name=n?'Channel electron':'Channel hole · empty state'
  const obj=n?ball(carriers,carrierMat,name,.040,0,.760,.908):circle(carriers,carrierMat,name,.048,0,.760,.908)
  return {obj,u:j/23}
 })
 const majority=Array.from({length:12},(_,j)=>{
  const x=(j%6-2.5)*.19
  const y=.57-Math.floor(j/6)*.10
  const obj=n?circle(carriers,pink,'Hole repelled from the surface',.030,x,y,.868):ball(carriers,cyan,'Electron repelled from the surface',.028,x,y,.868)
  return {obj,y}
 })
 const field=group(root,'Electric field beneath positively charged gate')
 for(const x of [-.39,0,.39])wire(field,white,'Electric field through dielectric',[[x,1.02,.862],[x,.824,.862],[x-.037,.864,.862]],.011)
 const current=arrow(root,white,'Conventional current · towards source',.57,-.57,.636,1.05)
 label(current,'Conventional current',.185,0,.43,1.15)

 const returnPoints=[[sourceX,1.24,.24],[sourceX*1.47,1.24,.24],[sourceX*1.70,.36,.24],[sourceX*1.70,.36,-.83]]
 const supplyPoints=[[-sourceX,1.24,.24],[-sourceX*1.49,1.24,.24],[-sourceX*1.71,.39,.24],[-sourceX*1.71,.39,-.83]]
 const returnName=n?'Source to battery return · 0 V':'Source to high rail'
 const supplyName=n?'Drain to positive rail':'Drain to low rail'
 const sourceLead=wire(root,copper,returnName,returnPoints,.039)
 const drainLead=wire(root,copper,supplyName,supplyPoints,.039)
 const sourceTrace=wire(root,cyan,returnName,returnPoints,.054)
 const drainTrace=wire(root,amber,supplyName,supplyPoints,.054)
 const bodyTie=wire(root,copper,n?'P body tied to source':'N body tied to source',[[sourceX*.80,.43,.849],[sourceX*1.18,.43,.87],[sourceX*1.70,.36,.85],[sourceX*1.70,.36,.24]],.023)
 const rail=group(root,'Drain bias supply')
 const supplyVoltage=group(rail,'Positive drain bias')
 const zeroVoltage=group(rail,'Equal end voltages')
 const battery=block(rail,dark,'Bias supply',1.42,.30,.78,0,.35,-1.14)
 block(rail,steel,'Battery terminal',.27,.10,.26,-.54,.55,-.92,.028)
 block(rail,copper,'Battery terminal',.27,.10,.26,.54,.55,-.92,.028)
 wire(rail,copper,returnName,[[sourceX*1.70,.36,-.83],[sourceX*.54,.36,-.83],[sourceX*.54,.55,-.92]],.030)
 wire(rail,copper,supplyName,[[-sourceX*1.71,.39,-.83],[-sourceX*.54,.39,-.83],[-sourceX*.54,.55,-.92]],.030)
 label(supplyVoltage,n?'Drain bias':'Low rail',.195,-sourceX*.77,.82,-1.03)
 label(zeroVoltage,'0 V',.175,-sourceX*.77,.82,-1.03)
 label(rail,n?'Return · 0 V':'High rail',.195,sourceX*.77,.82,-1.03)
 battery.userData.label='Adjustable bias supply · source and body share one terminal'
 const load=lamp(root,'Simplified drain load',-sourceX*1.65,.40,-.36)
 // The lamp's drain-side terminal and outgoing wire complete the same circuit.
 const loadWire=wire(root,copper,'Drain circuit through the lamp',[
  ...supplyPoints.slice(0,3),[-sourceX*1.71,.49,-.10],[-sourceX*1.65,.49,-.16],[-sourceX*1.65,.49,-.54],[-sourceX*1.71,.39,-.83]
 ],.040)
 if(n)for(const [lead,key] of [[source,'source'],[sourceLead,'source'],[sourceTrace,'source'],[drain,'drain'],[drainLead,'drain'],[drainTrace,'drain'],[loadWire,'drain']])markLead(lead,key)
 block(root,copper,'Body connection contact',.15,.11,.10,sourceX*.8,.43,.85,.018)

 // Clear compare-mode badges showing ON/OFF state and carrier type (electrons vs holes).
 const stateOn=label(root,n?'nMOS · ON':'pMOS · ON',.32,0,1.98,.34)
 const stateOff=label(root,n?'nMOS · OFF':'pMOS · OFF',.32,0,1.98,.34)
 const channelTag=label(root,n?'Electron channel':'Hole channel',.285,0,-.05,1.02)
 const allTags=[srcTag,drnTag,endTagL,endTagR,bodyTag,filmLabel,gateTag,inputTag,stateOn,stateOff,channelTag]

 for(const contact of contacts)contact.traverse(o=>{
  if(o.isMesh)o.userData.label=contact===source?'Source contact':'Drain contact'
 })
 cap.children[0].userData.label='Metal-oxide-semiconductor field-effect transistor · MOSFET gate'
 return {root,set({terminals=true,gateIn=0,filmIn=0,gain=0,bias=0,time=0,settle=0,which=0,circuit=false,showCurrent=false,compare=false,fields=false,tagScale=1}){
  for(const t of allTags)scaleLabel(t,tagScale)
  ends.visible=terminals
  source.visible=drain.visible=terminals
  rail.visible=terminals&&!compare
  sourceLead.visible=terminals
  drainLead.visible=terminals&&!circuit
  bodyTie.visible=terminals
  sourceTrace.visible=terminals&&which===1
  drainTrace.visible=terminals&&which===2&&!circuit
  supplyVoltage.visible=bias>0
  zeroVoltage.visible=!supplyVoltage.visible
  gate.visible=filmIn>0
  film.scale.x=Math.max(.001,filmIn)
  filmLabel.visible=filmIn>.68&&fields
  cap.visible=gateIn>0
  cap.position.y=.62*(1-gateIn)
  gateTag.visible=!compare
  plus.visible=n&&fields&&gain>.08
  gateLead.visible=inputTag.visible=circuit
  field.visible=fields&&gateIn>.86&&gain>.05
  carriers.visible=gateIn>.62
  const channelAmount=ramp(.40,.78,gain)
  const isOn=channelAmount>.2
  stateOn.visible=compare&&isOn
  stateOff.visible=compare&&!isOn
  channelTag.visible=compare&&isOn
  const count=channelAmount>0?Math.max(1,Math.round(23*channelAmount)):0
  const leakage=channelAmount===0&&bias>.07&&showCurrent
  channel.visible=channelAmount>.05
  channel.scale.x=mix(.65,1.30,channelAmount)
  channel.scale.y=compare?.072:.052
  const drift=settle*(.33*bias*channelAmount+.018*Number(leakage))*time*(n?1:-1)
  for(let j=0;j<mobileCharges.length;j++){
   const {obj,u}=mobileCharges[j]
   obj.visible=j<count||(leakage&&j===0)||(fields&&gain>.05&&j<4)
   if(!obj.visible)continue
   if(leakage){
    obj.scale.setScalar(.022)
    obj.position.set(-.62+1.24*(((u+drift)%1+1)%1),.75,.906)
    continue
   }
   const v=bias>.01?((u+drift)%1+1)%1:u
   const local=bias>.01?0:.022*Math.sin(j*3.8+time*2)*settle
   const baseR=n?.044:.056
   obj.scale.setScalar(mix(.026,baseR,channelAmount))
   obj.position.set(-.625+1.25*v+local,mix(.65,.766,gain)+(j%3-1)*.021,.916+(j%2)*.026)
  }
  for(let j=0;j<majority.length;j++){
   const {obj,y}=majority[j]
   obj.visible=!compare||gain<.6
   obj.position.y=y-.18*ramp(.08,.70,gain)
  }
  current.visible=showCurrent&&channelAmount>.12&&bias>.03
  load.root.visible=loadWire.visible=circuit
  load.set(channelAmount*bias)
 }}
}
