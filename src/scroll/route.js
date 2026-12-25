import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {group,mesh,material,mix,ramp} from '../stage.js'
import {returnPhone} from './hook.js'
import {buildFin} from '../fin.js'
import {createSand} from './sand.js'
import {colors} from './palette.js'
import {random} from '../views.js'

const units=['Phone · 15 cm','Glass fiber · enlarged','Building · 50 m','Rack · 2 m','Tray · 60 cm','Package · 10 cm','Chip · 25 mm','Compute block','Adder · diagram','Wires · enlarged','Switch · enlarged']
// Each landmark has a local coordinate system. Approach, pass through the
// foreground, and bring its inner part up to the same camera on a log scale.
export function route(scene,camera,final){
 const rand=random()
 const phone=returnPhone(scene)
 const stages=[phone.phone]
 for(let i=1;i<=10;i++)stages.push(group(scene))
 const [,link,room,stand,tray,board,die,tile,adder,wires,fin]=stages
 const sandGroup=group(scene),sand=final?createSand(sandGroup):null
 const black=0x192434,blue=0x306390,steel=0x8999a8,silver=0xd6e0eb,pcb=0x176456,gold=0xd99850
 const cube=new T.BoxGeometry(),shape=new T.Object3D(),tone=new T.Color()
 function batch(parent,name,lit=false){
   const boxes=[]
   function add(x,y,z,w,h,d,c){boxes.push([x,y,z,w,h,d,c])}
   add.done=()=>{
     const mat=lit?new T.MeshBasicMaterial({toneMapped:false}):material(0xffffff,.55,.32)
     const obj=new T.InstancedMesh(cube,mat,boxes.length)
     obj.userData.label=name
     boxes.forEach(([x,y,z,w,h,d,c],i)=>{
       shape.position.set(x,y,z);shape.scale.set(w,h,d);shape.updateMatrix()
       obj.setMatrixAt(i,shape.matrix);obj.setColorAt(i,tone.setHex(c))
     })
     parent.add(obj)
     return obj
   }
   return add
 }
 const plate=(g,x,y,z,w,h,d,c,r=.035)=>mesh(g,new RoundedBoxGeometry(w,h,d,2,r),material(c,.58,.27),'',x,y,z)
 // A pulse travels along the glass. Radio and fiber are two separate links.
 const curve=new T.CatmullRomCurve3([new T.Vector3(-2,-.35,.35),new T.Vector3(-.7,-.62,0),new T.Vector3(.6,.56,0),new T.Vector3(1.8,.24,-.5)])
 mesh(link,new T.TubeGeometry(curve,90,.15,20),new T.MeshPhysicalMaterial({color:0x92d2ff,transparent:true,opacity:.29,depthWrite:false}),'Glass cladding')
 mesh(link,new T.TubeGeometry(curve,90,.047,12),material(0x2c7fd6,.48,.32),'Glass core')
 const sparkMat=new T.MeshBasicMaterial({color:colors.one,toneMapped:false})
 const sparks=Array.from({length:8},()=>mesh(link,new T.SphereGeometry(.067,12,8),sparkMat,'Pulse of light'))
 const rack=batch(room,'Server rows'),led=batch(room,'Powered servers',true)
 rack(0,-1,-.9,5.65,.12,5.15,steel)
 for(let a=0;a<5;a++)for(let j=0;j<6;j++){
   const x=(a-2)*1.11,z=1.16-j*.74
   rack(x,-.04,z,.69,1.82,.62,black)
   rack(x,.902,z,.71,.068,.64,steel)
   for(let m=0;m<13;m++){
     rack(x,.76-m*.133,z+.32,.62,.108,.032,m%2?0x2f4357:0x364a5c)
     led(x-.23,.76-m*.133,z+.34,.043,.027,.01,m%4?0x72ffcd:0xffb061)
     rack(x+.36,.76-m*.133,z,.018,.019,.54,steel)
   }
 }
 for(let j=0;j<4;j++)led((j-1.5)*1.11,-.93,-.9,.036,.012,4.93,j%2?0x74cdff:0xff9548)
 rack.done();led.done()
 const roof=plate(room,0,1,-.9,5.64,.12,5.13,silver)
 const trays=batch(stand,'Rack with removable computers'),indicators=batch(stand,'Status lights',true)
 for(const a of [-1,1])trays(a*.71,0,0,.08,3.31,1.43,steel)
 for(let j=0;j<17;j++){
   if(j===8)continue
   const y=1.49-j*.186
   trays(0,y,0,1.34,.17,1.39,black)
   for(let m=0;m<28;m++)trays(-.47+.038*m,y,.706,.013,.1,.028,steel)
   indicators(-.58,y,.72,.04,.052,.02,j%3?0x60ffae:0xffbb68)
 }
 trays.done();indicators.done()
 const drawer=plate(stand,0,0,0,1.34,.17,1.41,blue)
 const server=batch(tray,'Eight linked accelerators')
 server(0,-.18,0,3.55,.25,2.5,steel)
 server(0,-.04,0,3.4,.045,2.41,pcb)
 for(let m=0;m<8;m++){
   const x=(m%4-1.5)*.82,z=m<4?-.56:.56
   server(x,.056,z,.75,.14,.99,black)
   server(x,.166,z,.58,.09,.78,steel)
   for(let j=0;j<12;j++)server(x-.273+j*.05,.249,z,.018,.098,.75,silver)
   server(x,.12,0,.18,.06,.207,gold)
 }
 server.done()
 plate(board,0,-.19,0,3.45,.13,2.85,pcb)
 const pads=batch(board,'Package traces'),memory=batch(board,'Stored weights',true)
 for(let j=0;j<47;j++){
   const x=(j-23)*.067
   pads(x,-.112,0,.018,.01,2.74,gold)
 }
 for(const side of [-1,1])for(let j=0;j<3;j++){
   const x=side*1.12,z=(j-1)*.79
   pads(x,0,z,.63,.21,.72,black)
   for(let m=0;m<9;m++)memory(x-.24+m*.06,.116,z,.025,.018,.56,0x62c9ed)
 }
 pads.done()
 const weights=memory.done(),lid=plate(board,0,.29,0,2.99,.15,2.5,silver)
 plate(board,0,.03,0,1.39,.29,1.81,blue)
 const regions=batch(die,'Parallel compute units'),cells=batch(tile,'Multiply and add units')
 regions(0,-.13,0,3.51,.19,2.9,black)
 for(let j=0;j<12;j++)for(let m=0;m<9;m++){
   const x=(j-5.5)*.278,z=(m-4)*.298
   regions(x,.03,z,.247,.144,.262,j%3===1?gold:blue)
   for(let u=0;u<5;u++)regions(x+(u-2)*.04,.11,z,.024,.025,.205,rand()<.3?0x58d5d4:steel)
 }
 regions.done()
 for(let i=0;i<16;i++){
   const x=(i%4-1.5)*.71,z=(Math.floor(i/4)-1.5)*.71
   cells(x,0,z,.65,.23,.65,i===5?colors.one:0x3d637f)
   for(let j=0;j<4;j++)cells(x-.21+.14*j,.14,z,.09,.07,.51,gold)
 }
 cells.done()
 const chain=batch(adder,'Four adder columns')
 for(let i=0;i<4;i++){
   const x=(i-1.5)*.91
   chain(x,0,0,.77,.28,1.4,blue)
   if(i)chain(x-.45,.12,0,.21,.056,.14,gold)
   for(let j=0;j<8;j++)chain(x-.3+j*.085,.155,0,.04,.03,1.02,i===0?colors.one:steel)
 }
 chain.done()
 const lines=batch(wires,'Metal and vertical connections')
 for(let j=0;j<6;j++)for(let m=0;m<14;m++){
   const x=(m-6.5)*.26,y=(j-2.5)*.32
   lines(j%2?x:0,y,j%2?0:x,j%2?.102:3.6,.078,j%2?3.6:.102,m===6?gold:0xa96845)
   for(let n=0;n<14;n++)if(j!==5&&rand()<.26)lines(j%2?x:(n-6.5)*.26,y+.16,j%2?(n-6.5)*.26:x,.071,.32,.071,0xd9a368)
 }
 lines.done()
 // Distinguish the return pass by opening a row of eight storage cells.
 const row=batch(adder,'One register · eight stored bits')
 for(let i=0;i<8;i++){
   row((i-3.5)*.43,.38,0,.38,.14,.68,black)
   row((i-3.5)*.43,.49,0,.28,.1,.46,i===4?colors.one:steel)
 }
 const register=row.done()
 const device=buildFin(fin)
 device.root.scale.setScalar(1.65)
 const charge=new T.MeshBasicMaterial({color:colors.electron,toneMapped:false,depthTest:false})
 const carriers=Array.from({length:13},()=>mesh(fin,new T.SphereGeometry(.034,10,8),charge,'Electron'))
 const mats=stages.map(g=>{
   const set=new Set()
   g.traverse(o=>{if(o.material&&o.material.isMeshStandardMaterial&&g!==phone.phone)set.add(o.material)})
   for(const m of set)m.transparent=true
   return Array.from(set)
 })
 const scales=[.87,.91,.65,.95,.96,.91,.93,1,1,.89,1]
 const tilts=[.015,.27,.51,.17,.75,.86,1.02,.9,.77,.42,.39]
 const info={unit:'',distance:8,metres:.044}

 return function travel(f,depth,prompt,reply='',end=0,send=1,stored=true){
   const {mobile,orbit,clock}=f
   const n=Math.floor(depth),a=depth-n
   const angle=mix(tilts[n],tilts[n+1]??0,a)
   camera.position.set(0,0,8)
   camera.lookAt(0,0,0)
   camera.zoom=mobile?Math.min(.58,camera.aspect*1.14):.94
   for(let j=0;j<stages.length;j++){
     const o=stages[j],delta=depth-j
     o.visible=delta>-.86&&delta<.73
     if(!o.visible)continue
     const opacity=delta<0?ramp(-.86,-.3,delta):1-ramp(.18,.67,delta)
     for(const m of mats[j])m.opacity=opacity
     o.scale.setScalar(scales[j]*Math.pow(delta>0?3.4:4.8,delta))
     o.rotation.set(angle-orbit.y*.012,(j===0?-.12:.42)+orbit.x*.012+delta*.23,-.035,'XYZ')
     o.position.set(0,0,delta>0?-delta*2.3:delta+1.35)
     if(delta===0)o.position.z=0
   }
   // Keep the incoming landmark above the outgoing one without a depth jump.
   if(n<10&&a>0)stages[n+1].position.z=1.35*(1-a)
   phone.paint(prompt,send,clock,reply,end||ramp(.1,.64,depth))
   roof.position.y=1.02+3*ramp(1.65,2.05,depth)
   roof.visible=depth<1.94
   drawer.position.z=ramp(2.78,3.29,depth)*.92
   lid.position.y=.29+2*ramp(4.67,5.07,depth)
   lid.visible=depth<4.91
   weights.visible=stored
   register.visible=final&&f.i===11
   if(register.visible)register.position.y=.33*ramp(0,.7,f.p)
   for(let j=0;j<sparks.length;j++)curve.getPointAt((j*.118+clock*.18)%1,sparks[j].position)
   for(let j=0;j<carriers.length;j++){
     carriers[j].visible=depth>9.89
     carriers[j].position.set(-1.3+2.6*((clock*.43+j/13)%1),.56,.19)
   }
   sandGroup.visible=end>0
   if(sandGroup.visible&&sand)sand(3.25+end*1.68,clock,orbit.x/30)
   info.unit=end>.5?'Hand · 15 cm':units[Math.round(depth)]
   return info
 }
}
