import {Vector3} from 'three'
import {ramp} from './stage.js'

// World-space anchors, screen-space type. Hide the fixed callouts on orbit
// so they never identify a surface through an intervening part.
export function annotations(stack,scene,camera,custom){
 const svg=document.querySelector('#leaders')
 const origin=new Vector3()
 const route=scene.getObjectByName('Interconnects')
 const fin=scene.getObjectByName('FinFET')
 return (t,orbit)=>{
  if(innerWidth<760||camera.aspect<1.12||Math.abs(orbit.x)+Math.abs(orbit.y)>.1){
    svg.innerHTML='';return
  }
  let html=''
  function line(object,point,text,x,y,fade=1){
    if(fade<.01)return
    origin.set(...point).applyMatrix4(object.matrixWorld).project(camera)
    const x1=(1+origin.x)*innerWidth/2,y1=(1-origin.y)*innerHeight/2
    x*=innerWidth;y*=innerHeight
    const d=x1>x?1:-1
    html+='<g opacity="'+fade+'"><path d="M '+x1+' '+y1+' L '+(x+22*d)+' '+y+' H '+x+'"/><circle cx="'+x1+'" cy="'+y1+'" r="3"/><text x="'+(x-8*d)+'" y="'+(y+4)+'" text-anchor="'+(d>0?'end':'start')+'">'+text+'</text></g>'
  }
  if(custom)custom(t,line)
  else if(stack){
    const k=ramp(.15,4,t),step=.042*(1+1.95*k)
    line(route,[.45,15*step,.84],'Copper',.885,.26)
    line(route,[-.83,6*step,1.01],'Insulator',.46,.61,k)
    line(route,[.24,8.5*step,.99],'Vias',.88,.55,k)
  }else if(t>12.1){
    const f=ramp(12.1,12.9,t)
    line(fin,[.09,.666,-.38],'Gate',.595,.217,f)
    line(fin,[-.65,.42,.12],'Source',.473,.45,f*(1-ramp(13.6,14.2,t)))
    line(fin,[.8,.42,.12],'Drain',.89,.345,f*(1-ramp(13.6,14.8,t)))
    line(fin,[0,.433,.043],'Insulator',.839,.36,ramp(15.12,15.36,t))
    line(fin,[0,.28,0],'Silicon fin',.484,.50,ramp(14.95,15.36,t))
  }else if(t>6.8&&t<9){
    const k=ramp(6.8,7.5,t)*(1-ramp(8.4,9,t))
    line(route,[-.46,.65,-.5],'Copper lines',.49,.23,k)
    line(route,[.55,.30,.97],'Vertical vias',.88,.69,k)
  }else if(t>3.4&&t<6.65){
    line(scene,[0,.001,0],'One die',.53,.33,ramp(3.4,4,t)*(1-ramp(6,6.65,t)))
  }
  svg.innerHTML=html
 }
}
