import * as T from 'three'
import {group, mesh, mix, ramp} from '../stage.js'
import {random} from '../views.js'
import {createSand} from './sand.js'
import {createProcess} from './hookProcess.js'

const question='What is the capital of France?'
const width=1.74, height=3.52, glassW=1.636, glassH=3.412, front=.104
function outline(w,h,r){
  const x=w/2,y=h/2,s=new T.Shape()
  s.moveTo(-x+r,-y)
  s.lineTo(x-r,-y)
  s.absarc(x-r,-y+r,r,-Math.PI/2,0)
  s.lineTo(x,y-r)
  s.absarc(x-r,y-r,r,0,Math.PI/2)
  s.lineTo(-x+r,y)
  s.absarc(-x+r,y-r,r,Math.PI/2,Math.PI)
  s.lineTo(-x,-y+r)
  s.absarc(-x+r,-y+r,r,Math.PI,Math.PI*1.5)
  return s
}
function slab(w,h,r,depth,b=.011){
  const geo=new T.ExtrudeGeometry(outline(w-2*b,h-2*b,r-b),{
    depth,bevelThickness:b,bevelSize:b,bevelSegments:4,curveSegments:14
  })
  geo.translate(0,0,-depth/2)
  return geo
}
function face(w,h,r){
  const geo=new T.ShapeGeometry(outline(w,h,r),20)
  const {position,uv}=geo.attributes
  for(let i=0;i<uv.count;i++)uv.setXY(i,position.getX(i)/w+.5,position.getY(i)/h+.5)
  return geo
}
function erosion(material,amount){
  material.onBeforeCompile=shader=>{
    shader.uniforms.breakup=amount
    shader.vertexShader='varying vec3 localPoint;\n'+shader.vertexShader
    shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalPoint=position;')
    shader.fragmentShader='uniform float breakup; varying vec3 localPoint;\n'+shader.fragmentShader
    shader.fragmentShader=shader.fragmentShader.replace('#include <clipping_planes_fragment>',`
      #include <clipping_planes_fragment>
      if(breakup>0.){
        float grain=fract(sin(dot(floor(localPoint*156.),vec3(12.9898,78.233,29.137)))*43758.5453);
        if(breakup>.49+.19*localPoint.y+.18*(grain-.5)+.04*localPoint.x)discard;
      }
    `)
  }
  return material
}
function chassis(phone,amount){
  const metal=(color,metalness,roughness)=>erosion(new T.MeshPhysicalMaterial({
    color,metalness,roughness,anisotropy:.42,envMapIntensity:1.35
  }),amount)
  const titanium=metal(0x858890,.88,.31)
  const edge=metal(0xc4c7ce,.92,.21)
  const dark=metal(0x15171a,.29,.36)
  const antenna=metal(0x414144,.18,.5)
  mesh(phone,slab(width,height,.223,.153,.019),titanium,'Brushed titanium band')
  mesh(phone,slab(width-.012,height-.012,.214,.014,.012),edge,'Polished leading bevel',0,0,.081)
  mesh(phone,slab(width-.032,height-.032,.201,.013,.006),dark,'Gasket and black glass',0,0,.091)
  mesh(phone,slab(width-.032,height-.032,.201,.021,.008),dark,'Graphite rear glass',0,0,-.083)
  for(const [sign,y,h] of [[1,.73,.294],[-1,.82,.219],[-1,.48,.219],[-1,1.16,.12]]){
    mesh(phone,slab(.113,h,.041,.017,.006),edge,'Machined side button',sign*.873,y,-.005).rotation.y=Math.PI/2
  }
  const grille=new T.CylinderGeometry(.013,.013,.008,12).rotateX(Math.PI/2)
  for(const sign of [-1,1]){
    for(const y of [-1.32,1.34])mesh(phone,new T.BoxGeometry(.007,.024,.124),antenna,'Antenna break',sign*.871,y,0)
    for(let i=0;i<5;i++)mesh(phone,grille,dark,'Speaker aperture',sign*(.28+.072*i),-1.759,0)
  }
  mesh(phone,slab(.241,.064,.03,.007,.004),dark,'USB-C port',0,-1.761,0).rotation.x=Math.PI/2
}
function conversation(amount){
  const canvas=document.createElement('canvas')
  canvas.width=768
  canvas.height=1600
  const ctx=canvas.getContext('2d',{alpha:false})
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace
  texture.anisotropy=8
  let previousValue,previousSend,previousDots,previousPulse,previousReply
  function box(x,y,w,h,r,color){
    ctx.fillStyle=color
    ctx.beginPath()
    ctx.roundRect(x,y,w,h,r)
    ctx.fill()
  }
  function circle(x,y,r,color){
    ctx.fillStyle=color
    ctx.beginPath()
    ctx.arc(x,y,r,0,Math.PI*2)
    ctx.fill()
  }
  function stroke(color,w,draw){
    ctx.strokeStyle=color
    ctx.lineWidth=w
    ctx.lineCap='round'
    ctx.lineJoin='round'
    ctx.beginPath()
    draw()
    ctx.stroke()
  }
  function print(value,x,y,size,weight=500,color='#f5f4f6',align='left'){
    ctx.font=`${weight} ${size}px Arial, sans-serif`
    ctx.fillStyle=color
    ctx.textAlign=align
    ctx.fillText(value,x,y)
  }
  function lines(value,x,y,max,size,step){
    ctx.font=`500 ${size}px Arial, sans-serif`
    let line=''
    for(const word of value.split(' ')){
      const trial=line?line+' '+word:word
      if(line&&ctx.measureText(trial).width>max){
        print(line,x,y,size)
        y+=step
        line=word
      }else line=trial
    }
    print(line,x,y,size)
  }
  // Keep the original canvas rasterization for the moving marks. Only their
  // opacity and placement change, so those changes need no texture uploads.
  const marks=document.createElement('canvas')
  marks.width=marks.height=64
  const mask=marks.getContext('2d')
  mask.beginPath()
  mask.arc(16,16,12,0,Math.PI*2)
  mask.roundRect(43,5,3,35,1)
  mask.fill()
  const masks=new T.CanvasTexture(marks)
  masks.anisotropy=texture.anisotropy
  const dotAlpha={value:new T.Vector3()}
  const caretLeft={value:-64}
  const material=erosion(new T.MeshBasicMaterial({map:texture,toneMapped:false}),amount)
  const applyErosion=material.onBeforeCompile
  material.onBeforeCompile=shader=>{
    applyErosion(shader)
    Object.assign(shader.uniforms,{marks:{value:masks},dotAlpha,caretLeft})
    shader.fragmentShader=`uniform sampler2D marks;
      uniform vec3 dotAlpha;
      uniform float caretLeft;
    `+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec2 screen=vec2(vMapUv.x,1.-vMapUv.y)*vec2(768.,1600.);
      vec2 dx=dFdx(screen)/64.;
      vec2 dy=dFdy(screen)/64.;
      float markAlpha=0.;
      float markOpacity=1.;
      vec3 ink=vec3(1.);
      if(dotAlpha.x>0. && screen.x>323. && screen.x<445. && abs(screen.y-678.)<18.){
        int dotIndex=int(floor((screen.x-319.5)/43.));
        vec2 spot=screen-vec2(341.+43.*float(dotIndex),678.)+16.;
        markAlpha=textureGrad(marks,vec2(spot.x,64.-spot.y)/64.,dx*vec2(1.,-1.),dy*vec2(1.,-1.)).a;
        markOpacity=dotAlpha[dotIndex];
      }else if(caretLeft>=0. && abs(screen.x-caretLeft)<7. && abs(screen.y-1386.5)<22.){
        vec2 spot=screen-vec2(caretLeft,1369.)+vec2(43.,5.);
        markAlpha=textureGrad(marks,vec2(spot.x,64.-spot.y)/64.,dx*vec2(1.,-1.),dy*vec2(1.,-1.)).a;
        ink=vec3(238.,238.,241.)/255.;
      }
      if(markAlpha>0.){
        vec3 base=sRGBTransferOETF(diffuseColor).rgb;
        vec3 painted=sRGBTransferEOTF(vec4(mix(base,ink,markOpacity),1.)).rgb;
        diffuseColor.rgb=mix(diffuseColor.rgb,painted,markAlpha);
      }
    `)
  }
  const dotOpacity=phase=>.73+.27*Math.cos(phase)**2
  function paint(value,send,time,dots,caret,reply=''){
    const pulse=dots?Math.round(time*20)*.3:null
    if(pulse!==previousPulse){
      previousPulse=pulse
      if(dots)dotAlpha.value.set(dotOpacity(pulse),dotOpacity(pulse-.7),dotOpacity(pulse-1.4))
      else dotAlpha.value.set(0,0,0)
    }
    caretLeft.value=caret&&!send?(value?Math.min(599,70+value.length*15):104):-64
    if(value===previousValue&&send===previousSend&&dots===previousDots&&reply===previousReply)return
    previousReply=reply
    previousValue=value
    previousSend=send
    previousDots=dots
    const tint=ctx.createLinearGradient(0,0,768,1550)
    tint.addColorStop(0,'#202124')
    tint.addColorStop(.6,'#171819')
    tint.addColorStop(1,'#171819')
    ctx.fillStyle=tint
    ctx.fillRect(0,0,768,1600)
    box(285,25,198,54,27,'#080809')
    circle(453,52,9,'#151922')
    circle(452,51,3,'#253043')
    print('9:41',86,69,34,700)
    for(let i=0;i<4;i++)box(580+i*10,67-i*6,6,7+i*6,2,'#efeff2')
    for(let i=0;i<3;i++)stroke('#efeff2',4,()=>ctx.arc(642,70,10+i*7,-2.3,-.84))
    stroke('#99989c',2,()=>ctx.roundRect(675,52,37,20,6))
    box(679,56,29,12,3,'#efeff2')
    box(715,58,3,7,2,'#99989c')
    stroke('#d8d8db',4,()=>{
      ctx.moveTo(47,135);ctx.lineTo(77,135)
      ctx.moveTo(47,149);ctx.lineTo(66,149)
    })
    print('ChatGPT',384,157,42,600,'#f4f4f5','center')
    stroke('#b0b0b4',4,()=>{
      ctx.moveTo(477,138);ctx.lineTo(486,146);ctx.lineTo(495,138)
      ctx.moveTo(690,135);ctx.lineTo(690,157);ctx.lineTo(713,157)
      ctx.moveTo(698,146);ctx.lineTo(716,128)
    })
    ctx.fillStyle='#303033'
    ctx.fillRect(32,196,704,2)
    if(send>0&&value){
      const y=mix(1090,423,send)
      box(136,y,586,174,44,'#414348')
      lines(value,173,y+67,512,54,59)
    }else if(!value){
      print('How can I help?',384,749,54,600,'#e6e7ec','center')
    }
    if(dots){
      circle(112,678,32,'#2b3232')
      ctx.save()
      ctx.translate(112,678)
      for(let i=0;i<6;i++){
        ctx.rotate(Math.PI/3)
        stroke('#e6ece7',2.7,()=>{
          ctx.moveTo(-3,-5);ctx.lineTo(-3,-16);ctx.quadraticCurveTo(11,-21,16,-7);ctx.lineTo(12,0)
        })
      }
      ctx.restore()
    }
    if(reply)lines(reply,65,774,652,58,71)
    box(40,1334,688,107,53,'#292a2c')
    if(!send&&value)lines(value,69,1378,510,32,36)
    else print('Message',121,1399,34,500,'#a9a9ad')
    if(send||!value)stroke('#cbd0cf',3.5,()=>{
      ctx.moveTo(68,1387);ctx.lineTo(93,1387)
      ctx.moveTo(80.5,1374);ctx.lineTo(80.5,1400)
    })
    circle(666,1388,32,'#efeff1')
    stroke('#212223',4,()=>{
      ctx.moveTo(666,1402);ctx.lineTo(666,1374)
      ctx.moveTo(655,1384);ctx.lineTo(666,1373);ctx.lineTo(677,1384)
    })
    box(264,1563,240,8,4,'#f1f1f2')
    texture.needsUpdate=true
  }
  return {material,paint}
}
function reflection(phone,amount){
  const uniforms={shift:{value:0},dissolve:amount}
  const glass=new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,
    vertexShader:`
      varying vec2 uvHere; varying vec3 local;
      void main(){
        uvHere=uv;local=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      uniform float shift,dissolve; varying vec2 uvHere; varying vec3 local;
      void main(){
        if(dissolve>0.){
          float grit=fract(sin(dot(floor(local*156.),vec3(12.9898,78.233,29.137)))*43758.5453);
          if(dissolve>.49+.19*local.y+.18*(grit-.5)+.04*local.x)discard;
        }
        float line=uvHere.x+.86*uvHere.y+shift;
        float soft=.075*smoothstep(.91,1.2,line);
        float stripe=.065*exp(-pow((line-1.34)*14.,2.));
        gl_FragColor=vec4(.72,.78,.87,soft+stripe);
      }`
  })
  mesh(phone,face(glassW,glassH,.17),glass,'Glass reflection',0,0,front+.002).renderOrder=2
  return uniforms
}
function pixelGlass(scene){
  const pixels=group(scene,'Screen pixel detail')
  const settings={reveal:{value:0},opacity:{value:0},shine:{value:0}}
  const panel=new T.ShaderMaterial({
    uniforms:settings,transparent:true,depthWrite:false,
    vertexShader:`
      varying vec2 coord;
      void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,
    fragmentShader:`
      uniform float reveal,opacity,shine; varying vec2 coord;
      void main(){
        vec2 p=(coord-.5)*vec2(1.,.78);
        vec2 g=coord*vec2(43.,34.);
        vec2 gp=(floor(g)+.5)/vec2(43.,34.)-.5;
        gp.y*=.78;
        float disk=1.-smoothstep(.266,.31,length(mix(p,gp,reveal)));
        vec2 cell=fract(g);
        float gap=smoothstep(.025,.12,cell.x)*smoothstep(.025,.12,1.-cell.x)
                 *smoothstep(.03,.12,cell.y)*smoothstep(.03,.12,1.-cell.y);
        float rgb=floor(cell.x*3.);
        vec3 stripe=mix(vec3(.45,.66,1.),vec3(1.,.68,.56),step(rgb,.1));
        stripe=mix(stripe,vec3(.72,1.,.74),1.-step(.1,abs(rgb-1.)));
        vec3 color=vec3(.018,.022,.029)+disk*mix(vec3(.94,.95,.96),mix(vec3(.14,.15,.18),stripe,gap),reveal*.86);
        color+=vec3(.57,.76,.9)*.19*exp(-pow((p.x+p.y+shine)*6.,2.));
        float frame=smoothstep(.001,.008,min(min(coord.x,1.-coord.x),min(coord.y,1.-coord.y)));
        gl_FragColor=vec4(color,opacity*frame);
      }`
  })
  mesh(pixels,face(3.08,2.39,.126),panel,'Magnified middle dot').renderOrder=3
  const inset=new T.MeshBasicMaterial({color:0x283039,transparent:true,toneMapped:false})
  const light=new T.MeshBasicMaterial({color:0xf4f5f5,transparent:true,toneMapped:false})
  mesh(pixels,face(.62,.22,.08),inset,'Frozen dots inset',1.14,1.04,.014).renderOrder=4
  for(let i=0;i<3;i++)mesh(pixels,new T.CircleGeometry(i===1?.030:.023,20),light,'',1.014+i*.126,1.04,.017).renderOrder=5
  return (opacity,reveal,shift)=>{
    pixels.visible=opacity>.001
    settings.opacity.value=opacity
    settings.reveal.value=reveal
    settings.shine.value=shift
    inset.opacity=opacity*.98
    light.opacity=opacity
    return pixels
  }
}
function makeDust(scene){
  const rng=random(),coords=[],traits=[]
  for(let i=0;i<3100;i++){
    const x=(rng()-.5)*width,y=(rng()-.5)*height
    if(Math.hypot(Math.max(0,Math.abs(x)-.66),Math.max(0,Math.abs(y)-1.55))>.21)continue
    coords.push(x,y,(rng()-.5)*.16+.1)
    traits.push(rng(),rng(),rng())
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(coords,3))
  geo.setAttribute('trait',new T.Float32BufferAttribute(traits,3))
  const uniforms={progress:{value:0}}
  const points=new T.Points(geo,new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      uniform float progress;attribute vec3 trait;varying float alpha,tint;
      void main(){
        float boundary=.49+.19*position.y+.18*(trait.x-.5)+.04*position.x;
        float age=max(0.,progress-boundary);
        vec3 offset=vec3((trait.y-.5)*3.6*age,(1.35+trait.x)*age-6.9*age*age,(trait.z-.42)*1.9*age);
        vec4 mv=modelViewMatrix*vec4(position+offset,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((1.45+5.*pow(trait.z,5.))*8./-mv.z,1.,9.);
        alpha=smoothstep(0.,.073,age)*(1.-smoothstep(.42,.81,age))*(.47+.53*trait.y);
        tint=trait.z;
      }`,
    fragmentShader:`
      varying float alpha,tint;
      void main(){
        float fall=1.-smoothstep(.08,.5,length(gl_PointCoord-.5));
        gl_FragColor=vec4(mix(vec3(1.,.57,.23),vec3(1.,.92,.72),tint),fall*alpha);
      }`}))
  points.frustumCulled=false
  points.renderOrder=5
  scene.add(points)
  return points
}

export function create({scene,camera,controls,redraw}){
  const sand=createSand(scene)
  const phone=group(scene,'Titanium phone')
  const amount={value:0}
  chassis(phone,amount)
  const chat=conversation(amount)
  const screen=mesh(phone,face(glassW,glassH,.17),chat.material,'Conversation',0,0,front)
  const shine=reflection(phone,amount)
  const pixelGlassUpdate=pixelGlass(scene)
  const dust=makeDust(scene)
  const process=createProcess(redraw)
  let lastBeat=-1
  let draft=null,sent=false,typing=null,magnify=null,shift=null,tilt=null
  let slider,readout
  function setRange(label,render,value,update,min=0,max=1){
    const row=document.createElement('label')
    row.className='control-row'
    const title=document.createElement('span')
    title.textContent=label
    slider=document.createElement('input')
    slider.type='range'
    slider.step='.01'
    slider.min=min
    slider.max=max
    slider.setAttribute('aria-label',label)
    readout=document.createElement('output')
    slider.value=value
    readout.textContent=render(value)
    slider.addEventListener('input',()=>{
      const next=Number(slider.value)
      readout.textContent=render(next)
      update(next)
      redraw()
    })
    row.append(title,slider,readout)
    controls.append(row)
  }
  const percent=n=>Math.round(n*100)+'%'
  const signed=n=>Math.round(n*24)+'°'
  function widgets(i,p){
    if(i===lastBeat)return
    lastBeat=i
    controls.hidden=i===0
    controls.replaceChildren()
    slider=readout=null
    if(i===1){
      const form=document.createElement('form')
      form.className='control-row'
      const input=document.createElement('input')
      input.type='text'
      input.maxLength=question.length
      input.placeholder='Type the last word'
      input.value=draft??''
      input.setAttribute('aria-label','Complete the staged question')
      input.addEventListener('input',()=>{
        draft=input.value
        sent=false
        redraw()
      })
      const button=document.createElement('button')
      button.textContent='Send'
      form.addEventListener('submit',e=>{
        e.preventDefault()
        sent=true
        redraw()
      })
      form.append(input,button)
      controls.append(form)
      setRange('Typing',percent,typing??p,n=>{typing=n;draft=null;sent=false;input.value=''})
    }
    if(i===2)setRange('Magnify',percent,magnify??ramp(.28,.88,p),n=>magnify=n)
    if(i===3)setRange('Glass reflection',percent,shift??.5,n=>shift=n)
    if(i===4){
      process.reset()
      controls.append(process.panel)
      setRange('Tilt hand',signed,tilt??0,n=>tilt=n,-1,1)
    }
  }
  function syncRange(value,format){
    if(!slider||slider===document.activeElement)return
    slider.value=value
    readout.textContent=format(value)
  }
  function reset(){
    draft=typing=magnify=shift=tilt=null
    sent=false
    lastBeat=-1
  }
  function pick(hits){
    if(lastBeat===2&&hits.some(hit=>hit.object===screen)){
      magnify=magnify===1?0:1
      redraw()
    }
  }
  function update({i,p,t,clock,mobile,orbit,reduced}){
    const s=i+p
    widgets(i,p)
    const level=ramp(.05,.96,s)
    const drift=reduced?0:.028*Math.sin(clock*.59)
    const close=i===2?magnify??ramp(.28,.88,p):i===3?1-ramp(.09,.61,p):0
    amount.value=1.20*ramp(3.02,3.72,s)
    phone.rotation.set(.026*(1-level)-orbit.y*.012,-.32+.28*level+orbit.x*.013,-.20+.18*level,'YXZ')
    phone.position.set(0,.028+drift-.32*ramp(3.26,3.72,s),0)
    phone.visible=s<3.72
    screen.userData.label=i===2?'Waiting dots · select to magnify':undefined
    screen.userData.pickable=i===2
    dust.rotation.copy(phone.rotation)
    dust.position.copy(phone.position)
    dust.visible=s>3.08&&s<4.02
    dust.material.uniforms.progress.value=1.09*ramp(3.02,3.99,s)
    const handTilt=tilt??(i===4?orbit.x/30:0)
    sand(s,clock,handTilt)

    const distance=mix(8,6.18,close)
    camera.position.set(0,0,distance)
    camera.lookAt(0,.25*close,0)
    camera.zoom=mobile?Math.min(.60,camera.aspect*1.45):1
    camera.updateProjectionMatrix()

    const reflect=(shift??.5)
    shine.shift.value=(reflect-.5)*1.15+orbit.x*.014+.048*Math.sin(clock*.42)
    const plateOpacity=ramp(.45,.9,close)
    const panel=pixelGlassUpdate(plateOpacity,ramp(.44,.99,close),shine.shift.value)
    panel.position.set(0,.125*close,1.20*close)
    panel.scale.setScalar((distance-panel.position.z)/8)
    panel.rotation.set(-orbit.y*.003,orbit.x*.003,0)

    if(phone.visible){
      let value=question,send=1,dots=true
      if(i===0){
        if(p>.12){
          const rewind=ramp(.12,.86,p)
          value=question.slice(0,Math.round(question.length*(1-rewind)))
          send=1-ramp(.12,.45,p)
          dots=p<.27
        }
      }
      if(i===1){
        const step=typing??p
        value=sent?question:draft!==null?'What is the capital of '+draft:question.slice(0,Math.round(question.length*T.MathUtils.clamp(step/.60,0,1)))
        send=sent?1:draft!==null?0:ramp(.64,.79,step)
        dots=send>.92
        syncRange(step,percent)
      }
      if(i===2)syncRange(close,percent)
      if(i===3)syncRange(reflect,percent)
      const beatTime=reduced?0:i===2?Math.min(clock,t+Math.max(0,1.8-p*8)):clock
      const frozen=i>=3||(i===2&&close>.12)
      chat.paint(value,send,frozen?0:beatTime,dots,reduced||Math.floor(clock*2)%2===0)
    }
    if(i===4){
      process.update(p,handTilt,reduced)
      syncRange(tilt??0,signed)
    }
    return {metres:.044,distance,animate:!reduced}
  }
  return {update,reset,pick}
}

// The return trip uses the same shell, screen shader and grain paths.
export function returnPhone(scene){
  const phone=group(scene,'The original question'),amount={value:0}
  chassis(phone,amount)
  const chat=conversation(amount)
  mesh(phone,face(glassW,glassH,.17),chat.material,'Conversation',0,0,front)
  const shine=reflection(phone,amount)
  const dust=makeDust(scene)
  return {phone,paint(prompt,send,time,reply,dissolve){
    amount.value=1.2*dissolve
    shine.shift.value=.14
    chat.paint(prompt,send,time,!reply&&send===1,false,reply)
    dust.visible=dissolve>0&&dissolve<1
    dust.position.copy(phone.position)
    dust.rotation.copy(phone.rotation)
    dust.material.uniforms.progress.value=dissolve*1.11
  }}
}
