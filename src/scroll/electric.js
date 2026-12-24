import * as T from 'three'
import {floor, group, material, mesh, mix, ramp} from '../stage.js'
import {colors} from './palette.js'
import {ball, box, can, cell, glass, glow, interact, lamp, lever, pump, shadow, tag, tube,
  black, brass, cyan, orb, silver} from './electric-kit.js'
import './electric.css'

const smooth=(t,a,b)=>ramp(a,b,t)
const clamp=x=>Math.max(0,Math.min(1,x))

function lattice(scene){
  const world=group(scene)
  const copperRow=group(world), glassRow=group(world)
  const rim=glass(0x87c9fe,.27), core=material(0xc77746,.18,.68), frost=material(0x73a8c0,.13,.69)
  const copperBase=material(0x9e5232,.27,.61)
  const samples=[]
  for(const row of [copperRow,glassRow]){
    const metal=row===copperRow
    box(row,metal?copperBase:frost,0,.076,0,4.72,.152,1.42)
    shadow(row,0,0,7.2,2.9)
    for(let k=-3;k<=3;k++){
      for(const z of [-.33,.33]){
        const x=k*.66
        interact(ball(row,metal?core:frost,x,.44,z,.197),metal?'Copper center':'Glass model')
        ball(row,rim,x,.44,z,.323)
      }
    }
    for(let k=0;k<14;k++){
      const e=ball(row,cyan,0,0,0,.048)
      const light=glow(row,0,0,0,.32,colors.electron)
      light.material.opacity=.42
      samples.push({e,light,k,metal})
    }
  }
  const plus=tag(copperRow,'+',0,.61,.515,.202)
  const labels=[tag(copperRow,'Copper',0,.25,1.08,1.26,'#ffbc7c'),tag(glassRow,'Glass',0,.25,1.08,.98,'#b2def8')]
  const probe=group(copperRow)
  const electron=ball(probe,cyan,0,0,0,.089)
  interact(electron,'Negative charge')
  tag(probe,'−',0,.046,.084,.156,'#102331')
  tag(probe,'Electron',0,.57,.11,.99,'#b5f2ff')
  glow(probe,0,0,0,.54,colors.electron).material.opacity=.6
  const arrow=new T.ArrowHelper(new T.Vector3(-1,0,0),new T.Vector3(),.3,0xffc46e,.095,.103)
  copperRow.add(arrow)
  return {world,draw({u,reach,metal,time}){
    const split=smooth(u,2.93,3.07)
    glassRow.visible=split>.01
    glassRow.scale.setScalar(mix(.68,1,split))
    glassRow.position.z=1.09+.3*(1-split)
    copperRow.position.z=-1.17*split
    labels.forEach((label,k)=>{
      label.visible=split>.68
      label.material.opacity=(k===0)===metal?1:.86
    })
    const distance=mix(.78,.36,reach)
    probe.position.set(distance,.93,.55)
    probe.visible=arrow.visible=u>=1.88&&u<3
    plus.visible=u>1.5&&u<3
    arrow.position.copy(probe.position)
    arrow.position.x-=.075
    arrow.position.y-=.046
    arrow.setDirection(new T.Vector3(-distance,-.36,0).normalize())
    arrow.setLength(distance*.73,.095,.15)
    for(const {e,light,k,metal:flow} of samples){
      const moving=flow&&u>=3&&metal
      const x=moving?((k%7*.66+time*.64)%4.62)-2.15
        :(k%7-3)*.66+.13*Math.sin(k*4.3)+.086*split
      e.position.set(x,.716+.06*Math.cos(k),(k<7?-.33:.33)+.097*Math.sin(k*1.6))
      light.position.copy(e.position)
      e.visible=light.visible=u<1.99||u>=2.94||Math.abs(x)>.82
    }
  }}
}

// One route, traversed in opposite directions. The water analogy follows
// conventional current. In the wire we track electrons from minus to plus.
function route(g,water){
  const y=water?.35:.247
  const way=[[1.5,y,-.95],[1.5,y,-1.05],[1.29,y,-1.22],[.6,y,-1.22],[-.6,y,-1.22],[-1.25,y,-1.22],[-1.5,y,-.98],[-1.5,y,-.54],[-1.5,y,.54],[-1.5,y,.99],[-1.27,y,1.22],[-.55,y,1.22],[.55,y,1.22],[1.28,y,1.22],[1.5,y,1.035],[1.5,y,.94]]
  const wire=material(0xcc6838,.55,.245)
  const waterGlass=glass(0x9cddff,.8)
  const waterCore=material(0x106b95,.12,.24)
  const sections=water?[[0,3],[4,15]]:[[0,3],[4,7],[8,11],[12,15]]
  for(const [a,b] of sections){
    const part=way.slice(a,b+1)
    if(!water){
      part[0]=[part[0][0],a===0?.375:y,part[0][2]]
      part[part.length-1]=[part.at(-1)[0],b===15?.375:y,part.at(-1)[2]]
    }
    if(water)tube(g,waterCore,part,.108)
    interact(tube(g,water?waterGlass:wire,part,water?.147:.065),water?'Water pipe':'Copper wire')
  }
  for(const z of [-1.22,1.22])shadow(g,0,z,5.5,.5)
  const neck=group(g)
  neck.position.set(0,y,-1.22)
  const resistor=can(neck,water?waterGlass:material(0xead1ad,.28,.39),0,0,0,.147,1.206)
  resistor.rotation.z=Math.PI/2
  const throat=water?can(neck,waterCore,0,0,0,.108,1.2):null
  if(throat)throat.rotation.z=Math.PI/2
  interact(resistor,water?'Narrow pipe':'Resistance')
  for(const x of [-.6,.6]){
    can(neck,silver,x,0,0,.165,.087).rotation.z=Math.PI/2
    if(!water)can(neck,x<0?black:brass,x*.62,0,0,.155,.072).rotation.z=Math.PI/2
  }
  const curve=new T.CatmullRomCurve3(way.map(p=>new T.Vector3(...p)))
  const white=new T.MeshBasicMaterial({color:0xf7fcff,toneMapped:false})
  const pulse=ball(g,white,0,0,0,.113),aura=glow(g,0,0,0,.74,0xfaffff)
  const dots=new T.InstancedMesh(orb,water?white:cyan,42)
  g.add(dots)
  const point=new T.Vector3(),temp=new T.Object3D()
  const label=tag(g,water?'Water analogy':'Electric circuit',0,.37,2.12,3.02,water?'#f5fbff':'#c0efff')
  const openLabel=tag(g,water?'Valve open':'Switch closed',0,.6,.1,2.40,'#ffe6c5')
  const shutLabel=tag(g,water?'Valve shut':'Switch open',0,.6,.1,2.37,'#ffe6c5')
  const marker=group(g)
  marker.position.set(-.83,y+.06,1.22)
  can(marker,silver,0,0,0,.198,.052).rotation.z=Math.PI/2
  return ({phase,resistance,show,front,u,closed,current})=>{
    marker.visible=u>=6&&u<7
    label.visible=show&&u>=9
    openLabel.visible=label.visible&&closed
    shutLabel.visible=label.visible&&!closed
    const width=1-.65*clamp((resistance-3)/9)
    if(water)throat.scale.x=throat.scale.z=resistor.scale.x=resistor.scale.z=width
    pulse.visible=aura.visible=!water&&front>0&&front<1
    if(pulse.visible){
      curve.getPointAt(front,point)
      pulse.position.copy(point);pulse.position.y+=.145
      aura.position.copy(pulse.position)
    }
    for(let i=0;i<42;i++){
      const t=(i/42+(water?-phase:phase)%1+1)%1
      curve.getPointAt(t,temp.position)
      const {x,z}=temp.position
      const atNeck=z< -1.16&&Math.abs(x)<.55
      const atSwitch=z>1.16&&Math.abs(x)<.55
      const skip=water?atSwitch&&Math.abs(x)<.12
        :(!closed&&atSwitch)||(x< -1.42&&Math.abs(z)<.61)
      temp.position.y+=water?(atNeck?.137*width:.137):(atNeck||atSwitch?.20:.116)
      temp.scale.setScalar(skip?0:water?(current>0?.041:.026):(current>0?.046:.033))
      temp.updateMatrix()
      dots.setMatrixAt(i,temp.matrix)
    }
    dots.instanceMatrix.needsUpdate=true
  }
}

function bench(scene,toggle){
  const whole=group(scene),power=group(whole),fluid=group(whole)
  const bulb=lamp(power),switchArm=lever(power,toggle),electric=route(power,false)
  const pumpTurn=pump(fluid),hydro=route(fluid,true)
  const valve=group(fluid)
  valve.position.set(0,.36,1.22)
  can(valve,silver,0,0,0,.21,.23).rotation.z=Math.PI/2
  can(valve,black,0,.2,0,.077,.27)
  const handle=box(valve,brass,0,.34,0,.49,.073,.095,.024)
  cell(power)
  const lampLabel=tag(power,'Bulb',-1.6,1.98,.27,.79)
  const wireLabel=tag(power,'Wire',-.75,.82,-1.3,.79)
  const battery=tag(power,'Battery',1.49,1.19,-.47,1.18)
  const gap=tag(power,'Gap',.52,.61,1.62,.53,'#ffd09c')
  const switchLabel=tag(power,'Switch',0,.58,1.63,.93,'#ffd09c')
  const pumpLabel=tag(fluid,'Pump',1.37,1.08,-.43,.95,'#fff')
  const meters=[]
  for(const g of [fluid,power]){
    const gauge=group(g)
    gauge.position.set(-.03,.46,-.06)
    can(gauge,brass,0,0,0,.461,.1)
    can(gauge,black,0,.056,0,.423,.052)
    for(let i=0;i<=10;i++){
      const a=(i/10-.5)*4.25
      box(gauge,i>8?brass:silver,.338*Math.sin(a),.1,-.338*Math.cos(a),.022,.023,.06,.006).rotation.y=-a
    }
    const pivot=group(gauge)
    box(pivot,brass,0,.117,-.116,.054,.035,.355)
    can(gauge,silver,0,.133,0,.062,.044)
    meters.push({gauge,pivot})
  }
  return {whole,draw(state){
    const {spread,lit,lift,phase,u,volts}=state
    const separation=2.19
    power.position.x=separation*spread
    fluid.position.x=-separation*spread
    fluid.scale.setScalar(spread)
    fluid.visible=spread>.004
    valve.visible=spread>.5
    handle.rotation.y=lift*Math.PI/2
    battery.visible=u<.96||u>=4&&u<5.02||u>8.26&&u<9.2
    pumpLabel.visible=u>=4&&u<5.02
    lampLabel.visible=wireLabel.visible=u<.95
    gap.visible=lift>.65&&(u<.96||u>8.26&&u<9.2)
    switchLabel.visible=lift<=.65&&(u<.96||u>8.26&&u<9.2)
    for(const {gauge,pivot} of meters){
      gauge.visible=u>=4.72&&u<6
      pivot.rotation.y=-(volts/6-.5)*4.25
    }
    bulb(lit);switchArm(lift);electric(state)
    if(fluid.visible){hydro(state);pumpTurn(-phase*34)}
  }}
}


function comparisonLabels(node){
  const diagram=document.createElement('div')
  diagram.className='electric-comparison'
  diagram.hidden=true
  diagram.innerHTML=`
    <div><span>Water loop</span><strong></strong></div>
    <span class="electric-comparison-link" role="img" aria-label="compares with">↔</span>
    <div><span>Electric circuit</span><strong></strong></div>
  `
  node.closest('#stage').append(diagram)
  const [water,electric]=diagram.querySelectorAll('strong')
  const terms=[
    ['Pressure difference','Voltage (electric push)'],
    ['Water flow rate','Current (charge per second)'],
    ['Narrower pipe','Greater resistance']
  ]
  let active=-1
  return (i,show)=>{
    const pair=i<6?0:i-5
    diagram.hidden=!show||i<4||i>7
    if(diagram.hidden||active===pair)return
    active=pair
    const [waterTerm,electricTerm]=terms[pair]
    water.textContent=waterTerm
    electric.textContent=electricTerm
  }
}

function circuitReadout(node){
  const readout=document.createElement('div')
  readout.className='electric-readout'
  readout.innerHTML=`
    <div><span>Voltage</span><output aria-live="off"></output></div>
    <span class="electric-operation">÷</span>
    <div><span>Resistance</span><output aria-live="off"></output></div>
    <span class="electric-operation">=</span>
    <div><span>Current</span><output aria-live="off"></output></div>
  `
  node.append(readout)
  const outputs=[...readout.querySelectorAll('output')]
  return ({volts,resistance,current,closed})=>{
    readout.classList.toggle('electric-open',!closed)
    const values=[volts+(volts===1?' volt':' volts'),resistance+' ohms',current.toFixed(2)+' amps']
    outputs.forEach((output,i)=>{
      if(output.textContent!==values[i])output.textContent=values[i]
    })
  }
}

function controlPanel(node,options,redraw){
  let active=-1
  const switchKey=i=>i===9?'endClosed':i<4?'introClosed':'closed'
  function toggle(){
    options[switchKey(active)]=!options.lastClosed
    redraw()
  }
  function slider(name,text,min,max,step,units){
    const label=document.createElement('label')
    label.className='control-row'
    const input=document.createElement('input'),output=document.createElement('output')
    input.type='range';input.id=name;input.step=step;input.min=min;input.max=max
    input.setAttribute('aria-label',text)
    input.style.cssText='flex:1;min-width:60px;width:105px'
    label.append(text,input,output)
    node.append(label)
    input.addEventListener('input',()=>{options[name]=Number(input.value);redraw()})
    return v=>{
      if(+input.value!==v)input.value=v
      const val=+input.value+units
      if(output.textContent!==val)output.textContent=val
    }
  }
  let ui=[]
  function update(i,values){
    if(active!==i){
      active=i
      node.replaceChildren()
      const experiment=i>=4&&i<=7
      node.classList.toggle('electric-experiment',experiment)
      ui=[]
      if(i===0||i===9||i===4||i===5||i===6||i===7){
        const button=document.createElement('button')
        button.id='loop'
        button.onclick=toggle
        node.append(button)
        ui.push(v=>{
          const title=v.closed?'Cut wire':'Close switch'
          if(button.textContent!==title)button.textContent=title
        })
      }
      if(experiment){
        const status=document.createElement('span')
        status.className='electric-status'
        node.append(status)
        ui.push(v=>{
          const label=v.closed?'Closed loop':'Open loop'
          if(status.textContent!==label)status.textContent=label
        })
        ui.push(circuitReadout(node))
      }
      if(i===3){
        for(const s of ['Copper','Glass']){
          const button=document.createElement('button')
          button.textContent=s
          button.onclick=()=>{options.metal=s==='Copper';redraw()}
          node.append(button)
          ui.push(v=>button.setAttribute('aria-pressed',String(v.metal===(s==='Copper'))))
        }
      }
      if(i===1){
        const angle=slider('angle','Rotate',-30,30,1,'°')
        ui.push(v=>angle(v.angle))
      }
      if(i===2){
        const reach=slider('reach','Pull closer',0,100,1,'%')
        ui.push(v=>reach(Math.round(100*v.reach)))
      }
      if(i===8){
        const trace=slider('trace','Slow motion',0,100,1,'%')
        ui.push(v=>trace(Math.round(100*v.front)))
      }
      if(i>=4&&i!==8){
        const volts=slider('volts','Voltage',0,6,.1,' V')
        ui.push(v=>volts(Math.round(v.volts*10)/10))
      }
      if(i===7){
        const resistance=slider('resistance','Resistance',3,12,.5,' Ω')
        ui.push(v=>resistance(Math.round(v.resistance*2)/2))
      }
      if(i===3||i===9){
        const output=document.createElement('output')
        output.style.fontVariantNumeric='tabular-nums'
        if(i>=4)node.firstChild.after(output)
        else node.append(output)
        ui.push(v=>{
          const text=i===3?(v.metal?'Free to drift':'Held in place'):'Current  '+v.current.toFixed(2)+' A'
          if(output.textContent!==text)output.textContent=text
        })
      }
    }
    for(const fn of ui)fn(values)
  }
  return {toggle,update,switchKey}
}

export function create({scene,camera,controls,redraw}){
  const options={}
  const ui=controlPanel(controls,options,redraw)
  const label=comparisonLabels(controls)
  const ground=floor(scene),circuit=bench(scene,ui.toggle),atoms=lattice(scene)
  let phase=0,lastClock=0,lastBeat=-1
  function update({i,p,t,orbit,mobile,reduced,clock,snapshot}){
    const u=i+p
    const split=smooth(u,3.9,4.1)*(1-smooth(u,7.8,8.11))+smooth(u,9.20,9.52)
    const approach=smooth(u,.77,1.38)
    const micro=u>=1.39&&u<3.98
    const select=smooth(u,1.78,2.25)*(1-smooth(u,2.8,3.26))
    const angle=options.angle??0
    const reach=options.reach!=null?options.reach*.01:smooth(u,2,2.65)
    const metal=options.metal??u<3.64
    const volts=options.volts??Math.round(10*(i===4?mix(1,4,smooth(p,.07,.65)):i===5?mix(4,6,smooth(p,.12,.76)):i>=6?6:4))/10
    const resistance=options.resistance??Math.round(2*mix(3,10,smooth(u,7,7.82)))/2
    const front=i===8?(options.trace!=null?options.trace*.01:clamp((p-.18)*2.65)):0
    const autoLift=i<=1?1-smooth(u,.13,.32):smooth(u,9.52,9.67)
    const switchOverride=options[ui.switchKey(i)]
    const lift=i===8?0:switchOverride==null?autoLift:Number(!switchOverride)
    const closed=lift<.07
    const current=closed?volts/resistance:0
    const lit=Math.pow(current*.5,.8)*(i===8?smooth(front,.38,.57):1)
    const time=reduced?t:clock
    // Integrate flow during playback so changing a control changes speed
    // without jumping the particles to a new position.
    const elapsed=time-lastClock
    if(!snapshot){
      options.lastClosed=closed
      if(reduced||elapsed<0||elapsed>.3||Math.abs(i-lastBeat)>1)phase=current*p*.2046
      else phase=(phase+current*elapsed*.062)%1
      lastClock=time
      lastBeat=i
      ui.update(i,{metal,angle,reach,volts,resistance,front,closed,current})
      label(i,split>.87)
    }
    const state={metal,reach,volts,resistance,front,closed,current,lit,lift,phase:i===8?front*.012:phase,u,time,spread:split,show:split>.87}
    circuit.whole.visible=!micro
    atoms.world.visible=micro
    let x=0,y=.72,z=0,el=mix(33,56,split),az=18*(1-split),width=5.35+3.72*split,height=4.36+.32*split
    if(micro){
      atoms.draw(state)
      el=mix(30,49,smooth(u,2.89,3.1))
      az=mix(-25,8,smooth(u,1.39,2.39))+(angle+orbit.x)*.62
      x=-.14*select
      y=.48
      z=.36*select
      width=5.5+.25*select
      height=3.45+.64*smooth(u,2.89,3.1)
    }else{
      circuit.draw(state)
      if(u<1.39){
        x=-.45*approach;y=mix(.77,.31,approach);z=approach*1.21
        az=mix(24,-19,approach);el=mix(33,19,approach)
        const zoom=smooth(u,1,1.41)
        width=mix(5.33,3.9,zoom)
        height=mix(4.34,2.8,zoom)
      }else if(i>=8){
        az=mix(mix(-9,7,smooth(u,8,9.34)),0,split);el=mix(38,56,split)
      }
    }
    const a=T.MathUtils.degToRad(az+orbit.x*.67),e=T.MathUtils.degToRad(el+orbit.y*.65)
    const distance=Math.max(width/(camera.aspect*(mobile?.87:.49)),height/(mobile?.41:.68))/(2*Math.tan(camera.fov*Math.PI/360))
    camera.position.set(x+distance*Math.sin(a)*Math.cos(e),y+distance*Math.sin(e),z+distance*Math.cos(a)*Math.cos(e))
    camera.lookAt(x,y,z);camera.zoom=1;camera.updateProjectionMatrix()
    ground(0,4.65,t,.07)
    return {metres:micro?3.87e-10:.025,distance,animate:!reduced&&(i===3||(!micro&&current>0&&i!==8))}
  }
  function pick(hits){
    for(const {object} of hits){
      if(!object.userData.click)continue
      let enabled=true
      object.traverseAncestors(o=>{if(!o.visible)enabled=false})
      if(enabled){object.userData.click();return true}
    }
    return false
  }
  return {update,pick,reset(){for(const key of Object.keys(options))delete options[key]}}
}
