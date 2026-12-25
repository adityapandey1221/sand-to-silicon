import {floor, mix, ramp} from '../stage.js'
import {inspect, unitReader, view} from './material-study.js'
import {label, makeBench, makeMOS} from './transistor-hardware.js'
import {makeFin, makeScale} from './transistor-scale.js'

const widgets=[
 [['speed','Lever speed',['Normal','Slow motion']]],
 [['lead','Trace a terminal',['Clear','Source','Drain']]],
 [['plate','Gate plate position',0,100]],
 [['gate','Gate voltage',0,1,.01]],
 [['gate','Gate voltage',0,1,.01],['drain','Drain voltage',0,.25,.01]],
 [['input','Gate input',['Low','High']]],
 [['common','Shared gate input',['Low','High']]],
 [['form','Planar to FinFET',0,100],['sheets','Device family',['Planar / fin','Nanosheet']]],
 [['metric','Metric magnifier',['mm','µm','nm','Cell ruler']],['stack','8 nm intervals',0,1000]]
]

function idleTime(clock,t,reduced,snapshot){
 return reduced||snapshot?0:Math.max(0,clock-t)
}

export function create({scene,camera,controls,redraw}){
 const grid=floor(scene)
 const ui=unitReader(controls,redraw,'transistor')
 const bench=makeBench(scene)
 const nmos=makeMOS(scene,'n')
 const pmos=makeMOS(scene,'p')
 const fin=makeFin(scene)
 const scale=makeScale(scene)
 const finishLabel=label(nmos.root,'n-channel MOSFET',.158,0,1.93,.45)
 const gapLabel=label(nmos.root,'Gap',.15,0,.90,1.01)
 for(const root of [bench.root,nmos.root,pmos.root,fin.root,scale.root])inspect(root)
 let current=-1
 const n={terminals:false,gateIn:0,filmIn:0,gain:0,bias:0,time:0,settle:0,
  which:0,circuit:false,showCurrent:false,compare:false,fields:false}
 const pType={terminals:true,gateIn:1,filmIn:1,gain:0,bias:1,time:0,settle:1,compare:true}
 const info={unit:'Diagram',animate:false}
 function update({i,p,t,clock=t,mobile,orbit,reduced,snapshot}){
  if(!snapshot){current=i;ui.mount(i,widgets[i])}
  const q=reduced?(p<.42?.12:.92):p
  const w=ramp(.05,.94,q)
  const idle=idleTime(clock,t,reduced,snapshot)
  const value=(key,fallback)=>ui.value(key,fallback,snapshot)
  const compare=i===6
  const narrow=mobile&&camera.aspect<.78
  bench.root.visible=i===0
  nmos.root.visible=i<=6
  pmos.root.visible=compare
  fin.root.visible=i===7
  scale.root.visible=i===8
  finishLabel.visible=i===5
  gapLabel.visible=i<2&&q>.12
  nmos.root.scale.setScalar(1)
  nmos.root.position.set(0,0,0)
  nmos.root.rotation.set(0,0,0)
  n.terminals=i>=1
  n.gateIn=Number(i>=3)
  n.filmIn=n.gateIn
  n.gain=0
  n.bias=0
  n.time=q*3+idle
  n.settle=reduced||snapshot?0:1
  n.which=0
  n.circuit=i===5
  n.showCurrent=i===4
  n.compare=compare
  n.fields=i===2
  info.unit='Diagram'
  info.animate=false
  let az=mix(-18,11,w),el=21,d=6.12,y=.94,read=''
  if(i===0){
   const slow=value('speed',0)===1
   const effective=slow?Math.min(1,q*.75+idle*.22):Math.min(1,q*1.24+idle*.65)
   bench.set(effective,Math.min(1,q*1.24+idle*.65))
   if(narrow){
    bench.root.position.set(0,.88,-.59)
    bench.root.scale.setScalar(.82)
    nmos.root.position.set(0,-.06,.58)
    nmos.root.scale.setScalar(.88)
    az=2;el=29;d=6.6;y=1.04
   }else{
    bench.root.position.set(-1.64,0,0)
    bench.root.scale.setScalar(.86)
    nmos.root.position.x=1.43
    nmos.root.scale.setScalar(.90)
    az=mix(-9,7,w);el=22;d=mix(7.8,7.35,w);y=.91
   }
   info.animate=effective<1
   read=slow?'Slow motion · watch the orange contacts bounce':'Orange · lever contact   /   Cyan · gate voltage'
  }else if(i===1){
   const selected=value('lead',q>.37?1:0)
   n.which=selected
   n.bias=1
   az=mix(10,-10,w);d=mix(6.35,5.65,w)
   read=selected===1?'Source and P body share the battery return':selected===2?'Drain connects to the positive supply':'Two N+ terminals · an open gap between them'
  }else if(i===2){
   const position=value('plate',Math.round(ramp(.12,.88,q)*100))/100
   n.filmIn=Math.max(ramp(.025,.32,q),ramp(0,.25,position))
   n.gateIn=position
   n.gain=.43*position
   az=mix(-13,13,w);el=mix(22,13,w);d=mix(6.0,5.53,w);y=1.05
   read=position>.83?'The field passes through the film. Electrons stay below it.':'Ivory dielectric first, terracotta gate above'
  }else if(i===3){
   n.gain=value('gate',Number(ramp(.11,.79,q).toFixed(2)))
   az=mix(12,-6,w);el=mix(15,10,w);d=5.47;y=.89
   read=n.gain>.41?n.gain.toFixed(2)+' V gate · channel forms · equal ends, no net drift':n.gain.toFixed(2)+' V gate · holes move away from the surface'
  }else if(i===4){
   n.gain=value('gate',1)
   const volts=value('drain',Number((.25*ramp(.12,.79,q)).toFixed(2)))
   n.bias=volts/.25
   az=mix(-7,9,w);el=13;d=5.72;y=.95
   info.animate=n.bias>0
   read=volts.toFixed(2)+' V drain · '+(!volts?'equal ends, no net drift':n.gain<=.40?'off-state leakage enlarged':'electron drift slowed for viewing')
  }else if(i===5){
   const input=value('input',Number(q<.64))
   n.gain=input
   n.bias=1
   az=mix(8,-12,w);el=mix(17,29,w);d=mix(6.42,6.66,w);y=.94
   info.animate=!!input
   read=input?'High input · conducting channel · lamp on':'Low input · channel disappears · lamp off'
  }else if(compare){
   const high=value('common',Number(q<.48))
   n.gain=high
   n.bias=1
   pType.gain=1-high
   pType.time=n.time
   pType.settle=n.settle
   if(narrow){
    nmos.root.position.set(0,-.02,.65)
    pmos.root.position.set(0,1.18,-.72)
    az=mix(2,-4,w);el=32;d=7.24;y=1.47
   }else{
    nmos.root.position.set(-1.73,0,.04)
    pmos.root.position.set(1.73,0,-.04)
    az=mix(-7,6,w);el=19;d=10.9;y=.96
   }
   nmos.root.scale.setScalar(.82)
   pmos.root.scale.setScalar(.82)
   pmos.set(pType)
   info.animate=true
   read=high?'nMOS +1 V · on   /   pMOS 0 V · off':'nMOS 0 V · off   /   pMOS −1 V · on'
   read+=' · voltages relative to source'
  }else if(i===7){
   const shape=value('form',Math.round(ramp(.13,.84,q)*100))/100
   const sheets=value('sheets',0)===1
   fin.set(shape,sheets)
   az=mix(-20,49,w);el=mix(26,24,w);d=mix(6.05,5.41,w);y=1.06
   read=sheets?'Nanosheet · gate surrounds each channel':shape>.58?'FinFET · top and two sides':'Planar to fin · comparing device designs'
  }else{
   const mode=value('metric',q<.18?0:q<.34?1:q<.50?2:3)
   const intervals=value('stack',Math.round(ramp(.49,.94,q)*1000))
   const showCards=mode===3||intervals>0
   scale.set(q,mode,showCards,intervals/1000,narrow)
   az=0;el=showCards?8:14;d=showCards?6.22:5.50;y=showCards?1.55:1.51
   info.unit=showCards?'Illustrative sizes':'Metric zoom'
   read=showCards?intervals.toLocaleString('en-US')+' × 8 nm = '+(intervals*.008).toFixed(3).replace(/\.?0+$/,'')+' µm · 8 µm across the cell':
    mode===0?'1 mm = 1,000 µm':mode===1?'1 µm = 1,000 nm':'1 nm = one billionth of a meter'
  }
  if(i<=6)nmos.set(n)
  if(mobile){
   const widthFactor=Math.max(1,.58/camera.aspect)
   d*=widthFactor*(narrow?1.05:1.10)
   if(i===8)y+=.06
  }
  grid(-.015,i===7?1.77:2.15,t*.19,.66)
  view(camera,mobile,orbit,az,el,d,y)
  ui.read(read,snapshot)
  return info
 }
 function pick(hits){
  if(current!==1)return false
  for(const {object} of hits){
   const lead=object.userData.lead
   if(lead)return ui.set('lead',lead==='source'?1:2)
  }
  return false
 }
 return {update,pick,reset(){ui.reset();current=-1}}
}
