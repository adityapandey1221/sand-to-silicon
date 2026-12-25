import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mesh} from '../stage.js'

const up=new T.Vector3(0,1,0)
const direction=new T.Vector3()
const cylinder=new T.CylinderGeometry(1,1,1,10)
const sphere=new T.SphereGeometry(1,18,12)
const torus=new T.TorusGeometry(1,.108,8,28)
export function beam(parent,mat,name,a,b,r){
 const part=mesh(parent,cylinder,mat,name)
 return join(part,a,b,r)
}
export function join(part,a,b,r){
 direction.subVectors(b,a)
 part.position.copy(a).lerp(b,.5)
 part.scale.set(r,direction.length(),r)
 part.quaternion.setFromUnitVectors(up,direction.normalize())
 return part
}
export function ball(parent,mat,name,r,x,y,z){
 const part=mesh(parent,sphere,mat,name,x,y,z)
 part.scale.setScalar(r)
 return part
}
export function circle(parent,mat,name,r,x,y,z){
 const part=mesh(parent,torus,mat,name,x,y,z)
 part.scale.setScalar(r)
 return part
}
export function block(parent,mat,name,w,h,d,x,y,z,r=.045){
 return mesh(parent,new RoundedBoxGeometry(w,h,d,2,r),mat,name,x,y,z)
}
export function tag(parent,name,value){
 const canvas=document.createElement('canvas')
 canvas.width=384;canvas.height=104
 const c=canvas.getContext('2d')
 c.font='600 38px Arial'
 const width=Math.min(378,c.measureText(name).width+47)
 c.beginPath()
 c.roundRect((384-width)/2,13,width,77,18)
 c.fillStyle='#0d1927e8'
 c.fill()
 c.strokeStyle='#92c4d57a'
 c.lineWidth=2
 c.stroke()
 c.fillStyle='#edf7ff'
 c.textAlign='center'
 c.textBaseline='middle'
 c.fillText(name,192,53,width-28)
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace
 const item=new T.Sprite(new T.SpriteMaterial({map,depthWrite:false,toneMapped:false}))
 item.name=name
 item.scale.set(3.69*value,value,1)
 parent.add(item)
 return item
}
export function inspect(root){
 root.traverse(obj=>{
  if(obj.isMesh&&obj.name&&!obj.userData.label)obj.userData.label=obj.name
 })
}
export function view(camera,mobile,orbit,az,el,d,y=0,x=0,z=0){
 const a=(az+orbit.x)*Math.PI/180
 const e=T.MathUtils.clamp(el+orbit.y,5,87)*Math.PI/180
 const h=d*Math.cos(e)
 camera.zoom=mobile?Math.min(.72,camera.aspect*1.04):.91
 camera.position.set(x+h*Math.sin(a),y+d*Math.sin(e),z+h*Math.cos(a))
 camera.lookAt(x,y,z)
 camera.updateMatrixWorld()
 return d
}
export function unitReader(controls,redraw,section){
 let current=-1, note, fields=[], values=new Map()
 function mount(i, specs){
  if(i===current)return
  current=i
  controls.replaceChildren()
  fields=[]
  for(const spec of specs){
   const [key,label,min,max,step]=spec
   const row=document.createElement('div')
   row.className='control-row'
   if(typeof min==='number'){
    const title=document.createElement('label')
    const input=document.createElement('input')
    input.id=section+'-'+key
    title.htmlFor=input.id;title.textContent=label
    input.type='range';input.min=min;input.max=max;input.step=step||1
    input.addEventListener('input',()=>{values.set(key,+input.value);redraw()})
    row.append(title,input)
    fields.push({key,input,value:null})
   }else{
    const buttons=min.map((value,index)=>{
     const button=document.createElement('button')
     button.type='button';button.textContent=value
     button.addEventListener('click',()=>{values.set(key,index);redraw()})
     row.append(button)
     return button
    })
    row.setAttribute('role','group')
    row.setAttribute('aria-label',label)
    fields.push({key,buttons,value:null})
   }
   controls.append(row)
  }
  note=document.createElement('output')
  controls.append(note)
 }
 return {
  mount,
  reset(){current=-1;values.clear()},
  value(key,fallback,snapshot){
   if(snapshot)return fallback
   const field=fields.find(field=>field.key===key)
   const value=values.get(key)??fallback
   if(field.input){
    if(+field.input.value!==value)field.input.value=value
   }else for(let j=0;j<field.buttons.length;j++){
    const pressed=String(j===value)
    if(field.buttons[j].getAttribute('aria-pressed')!==pressed)field.buttons[j].setAttribute('aria-pressed',pressed)
   }
   return value
  },
  set(key,value){
   const field=fields.find(field=>field.key===key)
   if(field){values.set(key,value);redraw();return true}
   return false
  },
  read(text,snapshot){
   if(!snapshot&&note.textContent!==text)note.textContent=text
  }
 }
}
