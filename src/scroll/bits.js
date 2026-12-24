import * as T from 'three'
import {group, floor, ramp, mix} from '../stage.js'
import {buildModule, display, phone} from './bits-hardware.js'
import './bits.css'

const on='#ff962f', off='#57616d', ink='#ebf1fa', quiet='#9bacbe'
const binary=(x,n)=>x.toString(2).padStart(n,'0')
const encoder=new TextEncoder()
const countThresholds=[.014,.038,.066,.44,.88,.92,.96]
const phoneWidth=3.75, bankWidth=5.5, bankColumns=8
const switchCount=bankColumns**2
export function bytesOf(text){
 const bytes=[]
 for (const ch of text){
  const part=encoder.encode(ch)
  part.forEach((byte,i)=>bytes.push({ch,i,len:part.length,byte}))
 }
 return bytes
}

function word(ctx,text,x,y,size,color=ink){
 ctx.fillStyle=color
 ctx.font='600 '+size+'px "Inter Variable", Arial, sans-serif'
 ctx.textBaseline='middle';ctx.textAlign='center'
 ctx.fillText(text,x,y)
}
function tile(ctx,x,y,w,h,bg,edge,width=3){
 ctx.beginPath();ctx.roundRect(x-w/2,y-h/2,w,h,Math.min(h*.19,16))
 ctx.fillStyle=bg;ctx.fill()
 if(edge){ctx.lineWidth=width;ctx.strokeStyle=edge;ctx.stroke()}
}
function dot(ctx,x,y,r,color){
 ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()
}
function drawStates(c,showDigit,value){
 for(let n=0;n<=1;n++){
  const x=384+340*n, active=n===value, y=273-(active?34:0)
  tile(c,x,y,264,260,'#172431',active?'#ffb761':'#33465c',active?5:2)
  const a=y-40
  dot(c,x,a,58,n?on:off)
  dot(c,x,a,50,n?'#ffb552':'#122030')
  word(c,showDigit?n:n?'ON':'OFF',x,y+67,58,n?on:ink)
 }
}
function patterns(c,n,value){
 const count=2**n,half=count/2
 const columns=Math.min(8,2**Math.ceil((n-1)/2)),rows=half/columns
 const sx=Math.min(322,518/columns),sy=Math.min(151,(n<5?392:330)/rows)
 word(c,half+' × 2 = '+count+' patterns',576,51,n>=7?61:68)
 word(c,n===1?'Switch off':'Add 0 on the left',296,127,44,ink)
 word(c,n===1?'Switch on':'Add 1 on the left',856,127,44,'#ffba75')
 if(n>=5){
  const suffix=binary(value%half,n-1)
  word(c,'0 '+suffix,296,198,51,ink)
  word(c,'1 '+suffix,856,198,51,'#ffba75')
 }
 for(let k=0;k<count;k++){
  const index=k%half
  const x=(k<half?296:856)+(index%columns-(columns-1)/2)*sx
  const y=(n<5?337:397)+(Math.floor(index/columns)-(rows-1)/2)*sy
  const chosen=k===value
  const paired=index===value%half
  tile(c,x,y,sx*.94,sy*.88,chosen?'#62412c':paired?'#304258':'#172739',chosen?on:paired?ink:'#54718e',paired?4:1.4)
  for(let b=0;b<n;b++){
   const yes=(k>>b)&1,dx=(n*.5-.5-b)*sx*.77/n
   if(n<5)word(c,yes,x+dx,y+1,Math.min(sx*.92/n,sy*.57),yes?on:quiet)
   else dot(c,x+dx,y,Math.min(10,.296*sx/n),yes?on:'#7e94a7')
  }
 }
}
function addition(c,value){
 for(let b=0;b<3;b++){
  const w=1<<b,x=576+(1-b)*264,y=150,yes=value&w
  tile(c,x,y,158,123,'#162434',yes?on:off,4)
  word(c,w,x,y,86,yes?on:quiet)
  word(c,'Add '+(yes?w:0),x,269,55,yes?on:quiet)
 }
 const sum=[4,2,1].map(w=>w&value).join(' + ')
 word(c,binary(value,3)+' = '+sum+' = '+value,576,390,86)
}
function letters(c,byte){
 const {ch,len,byte:value,i}=byte
 const symbol=ch===' '?'Space':ch
 const places=[128,64,32,16,8,4,2,1]
 const total=places.filter(w=>w&value)
 const sum=total.length>1?total.join(' + ')+' = ':''
 word(c,sum+value,576,68,total.length>5?54:72)
 const mapping=value<128?'ASCII: '+value+' means '+symbol:symbol+'  ·  UTF-8 byte '+(i+1)+' of '+len
 word(c,mapping,576,174,58)
 for(const [k,w] of places.entries()){
  const x=114+k*132,yes=value&w
  tile(c,x,333,115,114,'#0d161e',yes?on:off)
  word(c,yes?1:0,x,333,78,yes?on:quiet)
  word(c,w,x,453,45,yes?on:quiet)
 }
}

function paint(c,picture,mode){
 const x=325
 for(let k=0;k<16;k++){
  const lit=(picture>>(15-k))&1
  tile(c,x+(k%4-1.5)*116,308+(Math.floor(k/4)-1.5)*116,107,107,lit?ink:'#18222c','#465566')
 }
 const chars=[picture>>8,picture&255]
 if(mode===0){
  word(c,'Pixels → bits',842,57,50)
  for(let k=0;k<16;k++){
   const bit=(picture>>(15-k))&1
   word(c,bit,842+(k%4-1.5)*82,308+(Math.floor(k/4)-1.5)*116,76,bit?on:quiet)
  }
 }else{
  const message=mode===1?String(picture):chars.map(x=>x<32||x>126?'·':x===32?'␣':String.fromCharCode(x)).join(' ')
  word(c,mode===1?'Number':'ASCII text',842,117,47,quiet)
  for(let k=0;k<16;k++)word(c,(picture>>(15-k))&1,842+(k%8-3.5)*58,213+Math.floor(k/8)*84,74,(picture>>(15-k))&1?on:quiet)
  word(c,message,842,442,90)
 }
}
const cacheTexture=(parent,n)=>{
 const slot=display(parent,1,1,240,128)
 slot.plane.visible=false
 slot.draw(n,c=>word(c,n,120,67,116,n===1?on:quiet))
 return slot.map
}

export function create({scene,camera,controls,redraw}){
 controls.classList.add('bits-controls')
 const board=group(scene)
 const ground=floor(scene)
 board.rotation.x=-Math.PI/2
 const labels=display(board,8.1,4.05,1152,576)
 const blank=cacheTexture(board,''),digits=[cacheTexture(board,0),cacheTexture(board,1)]
 const template=buildModule(),modules=[]
 for(let k=0;k<8;k++){
  const unit=k?template.clone():template
  board.add(unit)
  const lamp=unit.getObjectByName('Lamp')
  lamp.material=lamp.material.clone()
  const numeral=unit.getObjectByName('Readout')
  numeral.material=numeral.material.clone()
  modules.push({unit,lamp,numeral,lever:unit.children[2],halo:unit.getObjectByName('Halo')})
 }
 const end=phone(board,phoneWidth,bankWidth,bankColumns)
 const phoneLabel=display(end.holder,3,.54,480,86)
 phoneLabel.plane.position.set(0,2.91,.35)
 phoneLabel.draw('phone',c=>word(c,'Phone outline',240,43,61))
 const bankLabel=display(end.holder,4.1,.65,656,104)
 bankLabel.draw('switches',c=>word(c,switchCount+' demo switches',328,52,66))
 const grainLabel=display(end.sample,3,.65,480,104)
 grainLabel.plane.position.set(0,-.64,.72)
 grainLabel.draw('quartz',c=>{
  word(c,'Quartz grain',240,38,61)
  word(c,'Enlarged',240,91,33)
 })
 const init=()=>({single:null,count3:null,count8:null,patterns:null,number:null,target:5,step:null,name:'A',byte:0,bytes:bytesOf('A'),picture:null,mode:0,size:null})
 let state=init(),current=-1,n=1,value=0
 function flip(k){
  const next=value^(1<<k)
  if(current<=1)state.single=next
  else if(current===2||current===5)state.patterns=next
  else if(current===3)state.number=next
  else if(current===4)state.step=next
  else if(current===7)state.picture=next
  else return
  redraw()
 }
 function paintPixel(k){
  state.picture=value^(1<<(15-k));redraw()
 }
 function pick(intersections){
  for(const {object,uv} of intersections){
   if(object===labels.plane&&current===7){
    const x=Math.floor((uv.x*1152-93)/116),y=Math.floor(((1-uv.y)*576-76)/116)
    if(x>=0&&y>=0&&x<4&&y<4){paintPixel(4*y+x);return true}
   }
   if(object.userData.pickable&&object.userData.bit!==undefined&&modules[object.userData.bit].unit.visible){
    flip(object.userData.bit);return true
   }
  }
 }
 let range,readout,buttons,fit
 function row(){
  const div=document.createElement('div')
  div.className='control-row'
  controls.append(div)
  return div
 }
 function button(el,label,fn){
  const node=document.createElement('button')
  node.type='button'
  node.textContent=label
  node.addEventListener('click',fn)
  el.append(node)
  return node
 }
 function slider(id,label,min,max,fn){
  const r=row()
  const text=document.createElement('label')
  text.htmlFor=id;text.textContent=label
  range=document.createElement('input')
  range.type='range';range.min=min;range.max=max;range.id=id
  readout=document.createElement('output')
  readout.htmlFor.add(id)
  range.addEventListener('input',()=>{fn(+range.value);redraw()})
  r.append(text,range,readout)
 }
 function mount(i){
  controls.replaceChildren()
  range=readout=fit=null;buttons=[]
  if(i<2){
   const r=row()
   buttons.push(button(r,'',()=>flip(0)))
   readout=document.createElement('output')
   r.append(readout)
  }
  if(i===2||i===5){
   slider('bits-count','Switches',1,i===2?3:8,x=>state[i===2?'count3':'count8']=x)
   const r=row()
   for(let b=i===2?2:7;b>=0;b--){
    const btn=button(r,'',()=>flip(b))
    btn.className='bits-digit'
    btn.dataset.index=b
    btn.setAttribute('aria-label','Bit '+(b+1)+' from the right')
    buttons.push(btn)
   }
  }
  if(i===3){
   slider('bits-target','Target',0,7,x=>state.target=x)
   const r=row()
   for(const b of [2,1,0])buttons.push(button(r,'',()=>flip(b)))
  }
  if(i===4)slider('bits-number','Count',0,7,x=>state.step=x)
  if(i===6){
   const r=row()
   const input=document.createElement('input')
   input.type='text';input.value=state.name;input.id='bits-name'
   input.maxLength=32;input.placeholder='Type a name';input.autocomplete='off';input.spellcheck=false
   input.setAttribute('aria-label','Type a name')
   input.addEventListener('input',()=>{
    state.name=input.value
    state.bytes=bytesOf(state.name)
    state.byte=Math.max(0,state.bytes.length-1)
    redraw()
   })
   r.append(input)
   slider('bits-byte','Byte',1,state.bytes.length,x=>state.byte=x-1)
  }
  if(i===7){
   const r=row()
   for(const [k,name] of ['Picture','Number','ASCII'].entries()){
    const btn=button(r,name,()=>{state.mode=k;redraw()})
    buttons.push(btn)
   }
   const r2=row()
   const input=document.createElement('input')
   input.type='text';input.inputMode='numeric';input.value=binary(value,16);input.maxLength=16
   input.setAttribute('aria-label','Edit sixteen bits from top left to bottom right')
   input.className='bits-picture-input'
   input.addEventListener('input',()=>{
    const clean=input.value.replace(/[^10]/g,'')
    if(input.value!==clean)input.value=clean
    state.picture=parseInt(clean||'0',2);redraw()
   })
   input.addEventListener('blur',()=>input.value=binary(value,16))
   r2.append(input)
   button(r2,'Clear',()=>{state.picture=0;redraw()})
  }
  if(i===8){
   slider('bits-shrink','Switch size',1,100,x=>state.size=x)
   fit=document.createElement('output')
   fit.htmlFor.add('bits-shrink')
   fit.className='bits-fit'
   row().append(fit)
  }
 }
 function refresh(i,size){
  if(current!==i){mount(i);current=i}
  if(i<2){
   buttons[0].textContent=value?'Turn off':'Turn on'
   readout.value=value?'Switch is on':'Switch is off'
  }
  if(i===2||i===5){
   range.value=n
   readout.value=n
   range.setAttribute('aria-valuetext',n+(n===1?' switch, ':' switches, ')+2**n+' patterns')
   buttons.forEach(btn=>{
    const k=+btn.dataset.index
    const lit=(value>>k)&1
    btn.hidden=k>=n
    btn.textContent=lit
    btn.setAttribute('aria-pressed',!!lit)
   })
  }
  if(i===3){
   range.value=state.target
   readout.value=state.target+(value===state.target?' ✓':'')
   buttons.forEach((btn,j)=>{
    const w=4>>j
    btn.textContent=w+(value&w?' on':' off')
    btn.setAttribute('aria-label','Place worth '+w)
    btn.setAttribute('aria-pressed',!!(value&w))
   })
  }
  if(i===4){range.value=value;readout.value=value+' = '+binary(value,3)}
  if(i===6){
   range.max=Math.max(1,state.bytes.length)
   range.disabled=state.bytes.length<=1
   range.value=state.byte+1
   readout.value=state.bytes.length?range.value+' / '+range.max:'—'
  }
  if(i===7){
   buttons.forEach((btn,k)=>{
    btn.setAttribute('aria-pressed',state.mode===k)
   })
   const input=controls.querySelector('input')
   if(document.activeElement!==input)input.value=binary(value,16)
  }
  if(i===8){
   range.value=size;readout.value=range.value+'%'
   const message=bankWidth*size/100>phoneWidth
    ?'Switch bank spills past the phone edges'
    :'Switch bank fits inside the outline'
   if(fit.value!==message)fit.value=message
  }
 }

 function update({i,p,orbit,mobile,reduced,t,snapshot}){
  const bitCount=i===2?(state.count3??(1+Number(p>.26)+Number(p>.61))):
                 i===5?(state.count8??Math.min(8,3+Math.floor(p*6.2))):0
  n=bitCount||(i<2?1:i<5?3:8)
  const selected=state.bytes[state.byte]
  if(i<=1)value=state.single??Number(i===1||p>.38)
  else if(bitCount)value=(state.patterns??(i===5&&n===8?65:5))&((1<<n)-1)
  else if(i===3)value=state.number??(p<.25?1:p<.48?2:p<.70?4:5)
  else if(i===4)value=state.step??countThresholds.filter(threshold=>p>=threshold).length
  else if(i===6)value=selected?.byte??0
  else value=state.picture??(p<.18?0x4140:0x4141)
  const size=state.size??Math.round(100-65*ramp(.26,.65,p))
  if(!snapshot)refresh(i,size)
  const lensZoom=i===8&&state.size===null?ramp(.71,1,p):0
  const az=(orbit.x+(reduced?0:9*Math.cos(t*.137)))*Math.PI/180
  const tilt=(17-orbit.y+(reduced?0:7*Math.sin(t*.176)))*Math.PI/180
  const height=9.98/Math.min(mobile?.413:.70,camera.aspect*(mobile?.84:.472))
  const distance=height/(2*Math.tan(18*Math.PI/180))*mix(1,.84,lensZoom)
  camera.position.set(distance*Math.sin(az),distance*Math.cos(az)*Math.cos(tilt),distance*Math.cos(az)*Math.sin(tilt))
  camera.up.set(0,0,-1)
  camera.lookAt(0,0,0)
  camera.zoom=1
  camera.updateProjectionMatrix()
  ground(-.56,5.8,t,.6)
  const scale=Math.min(1.1,(mobile?5.14:5.42)/n,i>=5?.81:1.1)
  const weights=i===3||i===4
  const showName=i===6&&state.bytes.length>0
  const railY=weights?2:i>=5?-2.36:-1.89
  const showRail=(i<7&&(i!==6||showName))||i===7
  for(let k=0;k<8;k++){
   const {unit,lever,lamp,halo,numeral}=modules[k]
   unit.visible=showRail&&k<n
   if(!unit.visible)continue
   const lit=(value>>k)&1
   unit.scale.setScalar(i===7?.44:scale)
   unit.position.set(((n-1)/2-k)*1.87*(i===7?.44:scale),i===7?-3.27:railY,.12)
   lamp.material.uniforms.level.value=lit
   halo.visible=!!lit
   lever.rotation.x=lit?-.78:.78
   numeral.material.map=i===0?blank:digits[lit]
   const id=k+'-'+i+'-'+n+'-'+lit
   if(unit.userData.id!==id){
    unit.traverse(o=>{
     if(o.isMesh)o.userData={label:(i<=1?'Switch':weights?'Place worth '+(1<<k):'Bit '+(i===7?16-k:n-k))+(lit?' · On':' · Off'),bit:k,pickable:i<6||i===7}
    })
    unit.userData.id=id
   }
  }
  labels.plane.visible=i<8
  labels.plane.position.set(0,weights?-2.56:i===7?.74:i>=5?1.81:2.86,.33)
  labels.plane.scale.setScalar(i===7?1.20:i>=5?1.24:i===2?1.06:1)
  labels.plane.userData.pickable=i===7
  labels.plane.userData.label=i===7?'Tap a square to paint':''
  if(i<8)labels.draw([i,n,value,state.mode,state.byte,state.name].join('-'),c=>{
   if(i<2)drawStates(c,i,value)
   else if(bitCount)patterns(c,n,value)
   else if(weights)addition(c,value)
   else if(i===6)showName?letters(c,selected):word(c,'Type a name',576,287,95)
   else paint(c,value,state.mode)
  })
  end.holder.visible=i===8
  end.grid.scale.setScalar(size/100)
  bankLabel.plane.position.set(0,-bankWidth*size/200-.32,.35)
  end.sample.visible=i===8&&lensZoom>.14
  end.sample.position.set(3.42,-2.48,.35)
  end.grain.scale.setScalar(1.3)
  end.grain.rotation.set(.3,.7,p*5)
  if(i===8)return {metres:.02,distance}
  return i===7?{unit:'1 pixel',distance}:{metres:.02/scale,distance}
 }
 return {update,pick,reset(){state=init();current=-1}}
}
