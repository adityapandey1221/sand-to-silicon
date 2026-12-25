import {colors} from './palette.js'
export const ink=Object.freeze({
  ...Object.fromEntries(Object.entries(colors).map(([k,v])=>[k,'#'+v.toString(16).padStart(6,'0')])),
  light:'#f6f4ee',muted:'#a7b8cd',blue:'#69a8ff',green:'#5fdbb2',pink:'#ff97b4'
})
let surface
function brush(){
  const canvas=document.querySelector('#drawing')
  const d=canvas.getContext('2d')
  d.lineJoin='round'
  d.lineCap='round'
  const paint=(fill,stroke,w)=>{
    if(fill){d.fillStyle=fill;d.fill()}
    if(stroke){d.strokeStyle=stroke;d.lineWidth=w;d.stroke()}
  }
  d.text=(str,x,y,size=28,color=ink.light,align='center',weight=600)=>{
    d.font=weight+' '+size+'px "Inter Variable",sans-serif'
    d.fillStyle=color;d.textAlign=align;d.textBaseline='middle';d.fillText(str,x,y)
  }
  d.box=(x,y,w,h,fill,stroke,r=16,lineWidth=2)=>{
    d.beginPath();d.roundRect(x,y,w,h,r);paint(fill,stroke,lineWidth)
  }
  d.dot=(x,y,r,fill,stroke,lineWidth=2)=>{
    d.beginPath();d.arc(x,y,r,0,Math.PI*2);paint(fill,stroke,lineWidth)
  }
  d.line=(x,y,u,v,color,width=3)=>{
    d.beginPath();d.moveTo(x,y);d.lineTo(u,v);paint(null,color,width)
  }
  d.wire=(pts,color,width=3)=>{
    d.beginPath();d.moveTo(pts[0],pts[1])
    for(let j=2;j<pts.length;j+=2)d.lineTo(pts[j],pts[j+1])
    paint(null,color,width)
  }
  d.arrow=(x,y,u,v,color,width=3)=>{
    const a=Math.atan2(v-y,u-x),l=Math.min(26,width*2+10)
    d.line(x,y,u,v,color,width)
    d.beginPath();d.moveTo(u-l*Math.cos(a-.53),v-l*Math.sin(a-.53));d.lineTo(u,v)
    d.lineTo(u-l*Math.cos(a+.53),v-l*Math.sin(a+.53));paint(null,color,width)
  }
  const sprites=new Map()
  d.glow=(x,y,r,color)=>{
    let s=sprites.get(color)
    if(!s){
      s=document.createElement('canvas');s.width=s.height=128
      const c=s.getContext('2d'),g=c.createRadialGradient(64,64,0,64,64,64)
      g.addColorStop(0,color);g.addColorStop(1,'transparent')
      c.fillStyle=g;c.fillRect(0,0,128,128)
      if(sprites.size<64)sprites.set(color,s)
    }
    d.drawImage(s,x-r,y-r,r*2,r*2)
  }
  return d
}
// One retained, transparent drawing surface shared by all diagram chapters.
// The browser composites it directly, avoiding texture uploads to the 3D scene.
export function diagram({controls,redraw,camera},spec){
  const d=surface??=brush(),state={},nodes=new Map()
  controls.innerHTML=spec.html||''
  controls.classList.add('lesson')
  const result={unit:'Diagram',animate:false}
  function show(selector,visible){
    if(!nodes.has(selector))nodes.set(selector,controls.querySelectorAll(selector))
    for(const el of nodes.get(selector))if(el.hidden===!!visible)el.hidden=!visible
  }
  const unit=label=>{result.unit=label}
  const animate=()=>{result.animate=true}
  spec.setup?.(controls,state,redraw)
  const reset=()=>spec.reset?.(state)
  reset()
  return {diagram:true,reset,update(frame){
    camera.zoom=1
    result.unit='Diagram'
    result.animate=false
    frame.show=show;frame.unit=unit;frame.animate=animate
    d.save()
    d.setTransform(1.5,0,0,1.5,0,0)
    d.clearRect(0,0,900,680)
    spec.draw(d,state,frame)
    d.restore()
    return result
  }}
}
