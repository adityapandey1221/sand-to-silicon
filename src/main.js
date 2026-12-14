import {annotations} from "./labels.js"
import "@fontsource-variable/inter"
import * as T from 'three'
import {createIcons, Layers3,BookOpen,Maximize,Play,Pause,ScanSearch,Orbit,RotateCcw,X} from 'lucide'
import {shots,settings} from './views.js'
import {benchmark} from './bench.js'
import {lighting,release,ramp} from './stage.js'
import './style.css'

const $=s=>document.querySelector(s)
const canvas=$('#world'),status=$('#status')
createIcons({icons:{Layers3,BookOpen,Maximize,Play,Pause,ScanSearch,Orbit,RotateCcw,X}})
const fmt=t=>'0:'+String(Math.floor(t)).padStart(2,'0')
async function main(){
 const options=settings(location.search)
 const renderer=new T.WebGLRenderer({canvas,antialias:options.preset!=='fast',powerPreference:'high-performance'})
 renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.toneMappingExposure=1
 const camera=new T.PerspectiveCamera(36,1,.01,100)
 const resize=()=>{
   const ratio=options.scale*(options.bench?1:devicePixelRatio)
   const w=Math.round((options.bench?2940:innerWidth)*ratio)
   const h=Math.round((options.bench?1666:innerHeight)*ratio)
   camera.aspect=w/h
   renderer.setSize(w,h,false)
 }
 resize()
 const orbit={x:0,y:0}
 async function load(name){
   camera.near=.01;camera.far=100
   const mod=await (name==='style'?import('./style.js'):import('./stack.js'))
   const scene=new T.Scene()
   lighting(scene)
   const {pose}=mod.setup(scene,camera)
   const draw=t=>{pose(t,orbit);renderer.render(scene,camera)}
   const compileStart=performance.now()
   pose(0,orbit)
   await renderer.compileAsync(scene,camera)
   const compileMs=performance.now()-compileStart
   return {scene,steps:mod.steps,draw,dispose:()=>release(scene),compileMs,
     textureBytes:256*128*8+3*112*4*64*8}
 }
 await document.fonts.ready
 if(options.bench){
   const results=await benchmark(renderer,options,load,(name,k)=>status.textContent='Measuring '+name+' · '+Math.floor(k*100)+'%')
   status.hidden=true
   $('textarea').value=JSON.stringify(results,null,2)
   $('#copyResults').onclick=async e=>{
     try{await navigator.clipboard.writeText($('textarea').value);e.target.textContent='Copied'}
     catch{$('textarea').select();document.execCommand('copy')}
   }
   $('#results').showModal()
   console.log(JSON.stringify(results))
   return
 }
 const name=options.tests[0],stack=name==='stack'
 const {draw,scene,steps}=await load(name)
 const annotate=annotations(stack,scene,camera)
 const end=shots[name].seconds
 const slider=$('input'),rail=$('#progress'),play=$('#play')
 $('#mode').href=stack?'/':'?scene=stack'
 $('#mode span').textContent=stack?'Wafer study':'Metal stack'
 $('#mode').ariaLabel=$('#mode span').textContent
 $('#duration').textContent='/ '+fmt(end)
 slider.max=end
 const labels=stack?['Compact','Explode','Section']:['Wafer','Pattern','Wiring','FinFET']
 const stop=i=>stack?steps[i]?.[0]:[0,4,8,13][i]
 const markers=steps.map((_,i)=>{
   const t=stop(i)
   const btn=document.createElement('button')
   btn.textContent=labels[i];btn.style.left=(100*t/end)+'%'
   btn.onclick=()=>seek(t)
   $('#markers').append(btn)
   return btn
 })
 let t=0,speed=1,playing=false,last=0,index=-1,raf=0
 const bounds=new T.Vector3()
 const hit=new T.Raycaster(),mouse=new T.Vector2(),tip=$('#tip')
 function render(time){
   t=Math.min(end,Math.max(0,time))
   draw(t)
   annotate(t,orbit)
   slider.value=t;rail.style.width=(t/end*100)+'%'
   $('#elapsed').textContent=fmt(t)
   const active=steps.findLastIndex(row=>row[0]<=t)
   if(index!==active){
     index=active
     const [,title,desc]=steps[index]
     $('h1').textContent=title;$('#copy').textContent=desc
     $('#number').textContent='0'+(index+1)+' / 0'+steps.length
     $('#category').textContent=stack?'Layer study':'Silicon study'
     $('#zoom span').textContent=index===steps.length-1?'Back to start':stack?'Next view':'Zoom in a level'
     markers.forEach((b,j)=>b.classList.toggle('selected',j===index))
   }
   const dim=$('#dimension')
   dim.hidden=stack||t>4.52||Math.abs(orbit.y)>14
   if(!dim.hidden){
     const p=camera.position
     const n=Math.hypot(p.x,p.z)
     bounds.set(p.z/n,0,-p.x/n).project(camera)
     dim.style.width=Math.abs(bounds.x-(camera.aspect<1.12?0:.322))*100+'%'
     bounds.set(p.x/n,0,p.z/n).project(camera)
     dim.style.top=Math.min(83,50-50*bounds.y+3.6)+'%'
   }
   const tag=$('#tag')
   tag.textContent=stack?'72 layers  ·  Simplified':t>=1.5&&t<5.6?'After fabrication  ·  Time compressed':t>13.9?'Gate cross-section · Simplified':t>=10.12?'Enlarged switch · Simplified':t>=8.3?'Layers slide aside · Simplified':t>=5.6?'Simplified':''
   if(t>=end&&playing)pause()
 }
 function pause(){playing=false;cancelAnimationFrame(raf);play.ariaLabel='Play'}
 function seek(time){pause();tip.style.display='none';orbit.x=orbit.y=0;render(time)}
 function tick(now){const dt=(now-last)/1000;last=now;render(t+speed*dt);if(playing)raf=requestAnimationFrame(tick)}
 function toggle(){
   if(playing){pause();return}
   if(t>=end)seek(0)
   orbit.x=orbit.y=0;playing=true;play.ariaLabel='Pause';tip.style.display='none'
   last=performance.now();raf=requestAnimationFrame(tick)
 }
 play.onclick=toggle
 $('#reset').onclick=()=>seek(0)
 $('#speed').onclick=e=>{speed=speed===1?1.5:speed===1.5?2:speed===2?.5:1;e.currentTarget.textContent=speed+'×'}
 $('#zoom').onclick=()=>seek(stop(index+1)??0)
 $('#sources').onclick=()=>{pause();$('#info').showModal()}
 $('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
 slider.oninput=()=>seek(+slider.value)
 addEventListener('wheel',e=>{if(!$('#info').open)seek(t+e.deltaY*.004)},{passive:true})
 addEventListener('keydown',e=>{
   if($('#info').open||e.target.closest('input,button,a'))return
   if(e.code==='Space')toggle()
   if(e.key==='ArrowRight')seek(t+.5)
   if(e.key==='ArrowLeft')seek(t-.5)
 })
 let drag=null
 canvas.onpointerdown=e=>{
   pause();canvas.setPointerCapture(e.pointerId)
   drag=[e.clientX,e.clientY,orbit.x,orbit.y];tip.style.display='none'
 }
 canvas.onlostpointercapture=()=>{drag=null}
 canvas.onpointermove=e=>{
   if(drag){
     orbit.x=drag[2]-(e.clientX-drag[0])*.28
     orbit.y=drag[3]+(e.clientY-drag[1])*.24
     render(t);return
   }
   if(playing)return
   mouse.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2)
   hit.setFromCamera(mouse,camera)
   const objects=[]
   scene.traverseVisible(o=>{if(o.name&&o.isMesh)objects.push(o)})
   const part=hit.intersectObjects(objects,false)[0]?.object
   tip.style.display=part?'block':'none'
   if(part){
     tip.textContent=part.name
     tip.style.left=Math.min(innerWidth-tip.offsetWidth-8,e.clientX+16)+'px'
     tip.style.top=e.clientY+17+'px'
   }
 }
 canvas.onpointerleave=()=>tip.style.display='none'
 addEventListener('resize',()=>{resize();render(t)})
 $('main').hidden=false;status.hidden=true
 const q=new URLSearchParams(location.search)
 const lock=shots[name].locks.find(l=>l[1]===q.get('view'))
 seek(lock?.[0]??(Number(q.get('t'))||0))
 window.study={seek,locks:shots[name].locks}
}
main().catch(error=>{status.textContent=error.message;console.error(error)})
