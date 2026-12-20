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
const fmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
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
   const mod=await (name==='journey'?import('./journey.js'):name==='quartz'?import('./quartz.js'):name==='style'?import('./style.js'):import('./stack.js'))
   const scene=new T.Scene()
   lighting(scene)
   const {pose,...presentation}=mod.setup(scene,camera)
   const draw=t=>{pose(t,orbit);renderer.render(scene,camera)}
   const compileStart=performance.now()
   // Three gathers visible lights even when compiling hidden materials.
   // The two hot tools add one point light. Compile that variant as well.
   for(const t of mod.compilePoses??[0]){
     pose(t,orbit)
     await renderer.compileAsync(scene,camera)
   }
   const compileMs=performance.now()-compileStart
   return {scene,...presentation,steps:mod.steps,draw,dispose:()=>release(scene),compileMs,
     textureBytes:256*128*8+3*112*4*64*8}
 }
 await document.fonts.ready
 async function measure(loader){
   const results=await benchmark(renderer,options,loader,(name,k)=>status.textContent='Measuring '+name+' · '+Math.floor(k*100)+'%')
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
 if(options.bench&&options.tests[0]!=='journey')return measure(load)
 const started=performance.now()
 const name=options.tests[0],stack=name==='stack',journey=name==='journey',chapter=name==='quartz'||journey
 const loaded=await load(name)
 const {draw,scene,steps,labels:callouts,stageName,sources,sections,location:sceneTime,diagram,gpuLabels}=loaded
 const labelGPU=journey&&annotations(false,scene,camera,gpuLabels)
 const annotate=annotations(stack,scene,camera,callouts)
 const deviceLabels=journey&&annotations(false,scene,camera)
 const lesson=$('#lesson'),drawing=$('#lesson svg'),flip=$('#flip')
 const end=shots[name].seconds
 const slider=$('input'),rail=$('#progress'),play=$('#play')
 $('#mode').href=chapter||stack?'?scene=style':'?scene=stack'
 $('#mode span').textContent=chapter||stack?'Wafer study':'Metal stack'
 $('#mode').ariaLabel=$('#mode span').textContent
 $('#duration').textContent='/ '+fmt(end)
 slider.max=end
 if(chapter){
   document.body.classList.add('quartz')
   document.title='Quartz to a mirror · Sand to Silicon'
   $('#fact').hidden=false
 }
 if(journey){
   document.body.classList.add('journey')
   document.title='How does ChatGPT answer? · Sand to Silicon'
   $('#mode').href='?scene=quartz'
   $('#mode span').textContent=$('#mode').ariaLabel='Quartz chapter'
   $('#copy').setAttribute('aria-live','polite')
 }
 const labels=journey?sections.map(s=>s[1]):chapter?steps.map(s=>s[3]):stack?['Compact','Explode','Section']:['Wafer','Pattern','Wiring','FinFET']
 const stop=i=>journey?sections[i][0]:stack||chapter?steps[i]?.[0]:[0,4,8,13][i]
 const markers=labels.map((_,i)=>{
   const t=stop(i)
   const btn=document.createElement('button')
   btn.textContent=labels[i];btn.style.left=(100*t/end)+'%'
   btn.onclick=()=>seek(journey&&t?anchors[steps.findIndex(s=>s[0]===t)]:t)
   $('#markers').append(btn)
   return btn
 })
 let t=0,speed=1,playing=false,last=0,index=-1,raf=0
 let diagramKey=''
 const bounds=new T.Vector3()
 const hit=new T.Raycaster(),mouse=new T.Vector2(),tip=$('#tip')
 function render(time){
   t=Math.min(end,Math.max(0,time))
   draw(t)
   const [kind,local]=journey?sceneTime(t):[name,t]
   if(kind==='gpu')labelGPU(local,orbit)
   else if(kind==='style'&&journey)deviceLabels(local,orbit)
   else if(kind==='diagram')$('#leaders').replaceChildren()
   else annotate(local,orbit)
   slider.value=t;rail.style.width=(t/end*100)+'%'
   $('#elapsed').textContent=fmt(t)
   const active=steps.findLastIndex(row=>row[0]<=t)
   if(index!==active){
     index=active
     const [,title,desc]=steps[index]
     $('h1').textContent=title;$('#copy').textContent=desc
     $('#number').textContent=String(index+1).padStart(2,'0')+' / '+String(steps.length).padStart(2,'0')
     $('#category').textContent=journey?steps[index][3]:chapter?'Quartz to a mirror':stack?'Layer study':'Silicon study'
     $('#zoom span').textContent=index===steps.length-1?'Back to start':stack?'Next view':'Zoom in a level'
     if(chapter){
       $('#fact').textContent=steps[index][4]
       $('#references').innerHTML=sources(index)
     }
     const selected=journey?sections.findLastIndex(([at])=>at<=t):index
     markers.forEach((b,j)=>b.classList.toggle('selected',j===selected))
   }
   if(chapter){
     $('#back').hidden=t<.01
     $('#zoom span').textContent=journey?(index===steps.length-1?'Back to start':t<9?'Follow the question':'Next step'):t>=81?'Back to start':'Next view'
   }
   if(journey){
     const [at,title,,,,id]=steps[index]
     const chart=kind==='diagram'
     document.body.classList.toggle('accelerator',kind==='gpu')
     lesson.hidden=!chart
     flip.hidden=id!=='bit'
     $('#gesture').hidden=chart
     if(chart){
       const key=id+(id==='bit'?Number(t>=190):Math.min(6,t-at))
       if(key!==diagramKey){
         diagramKey=key
         drawing.innerHTML=diagram(id,t-at)
         drawing.setAttribute('aria-label',title+' · '+drawing.textContent)
       }
       if(!flip.hidden)flip.textContent=t<190?'Set input to 1':'Set input to 0'
     }
     // Dissolve between time periods. Keep the wafer at the same screen
     // position when the two camera paths meet.
     const edge=Math.min(...[9,59,71,82,183,264].map(x=>Math.abs(t-x)))
     canvas.style.opacity=chart?0:.48+.52*ramp(0,.8,edge)
     $('#leaders').style.opacity=canvas.style.opacity
     lesson.style.opacity=.74+.26*ramp(0,.6,edge)
   }
   const dim=$('#dimension')
   dim.hidden=journey||stack||(chapter?t<80.5||t>82.5:t>4.52)||Math.abs(orbit.y)>14
   if(!dim.hidden){
     const p=camera.position
     const n=Math.hypot(p.x,p.z)
     bounds.set(p.z/n,chapter?1.25:0,-p.x/n).project(camera)
     dim.style.width=Math.abs(bounds.x-(camera.aspect<1.12?0:.322))*100+'%'
     bounds.set(p.x/n,chapter?1.25:0,p.z/n).project(camera)
     dim.style.top=Math.min(83,50-50*bounds.y+3.6)+'%'
   }
   const tag=$('#tag')
   tag.textContent=chapter?stageName(t):stack?'72 layers  ·  Simplified':t>=1.5&&t<5.6?'After fabrication  ·  Time compressed':t>13.9?'Gate cross-section · Simplified':t>=10.12?'Enlarged switch · Simplified':t>=8.3?'Layers slide aside · Simplified':t>=5.6?'Simplified':''
   if(t>=end&&playing)pause()
 }
 // Include the instructional overlays in overview measurements. Preserve
 // the original WebGL-only measurements on standalone chapter paths.
 if(options.bench){
   $('main').hidden=false
   document.body.classList.add('measuring')
   return measure(async()=>({...loaded,draw:render,loadStart:started}))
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
 flip.onclick=()=>seek(t<190?192:185)
 const anchors=journey?steps.map(([at,,,,,id],i)=>i===0?0:at+(id&&id!=='bit'?7:Math.min(3,((steps[i+1]?.[0]??end)-at)*.5))):shots[name].locks.map(v=>v[0]).filter(a=>a<end)
 $('#zoom').onclick=()=>seek(journey?anchors[index+1]??0:chapter?anchors.find(a=>a>t+.01)??0:stop(index+1)??0)
 $('#back').onclick=()=>seek(journey?anchors[index-1]??0:anchors.findLast(a=>a<t-.01)??0)
 $('#sources').onclick=()=>{pause();$('#info').showModal()}
 $('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
 slider.oninput=()=>seek(+slider.value)
 addEventListener('wheel',e=>{
   if($('#info').open||e.ctrlKey)return
   const unit=e.deltaMode===1?16:e.deltaMode===2?innerHeight:1
   seek(t+e.deltaY*unit*(journey?.017:chapter?.009:.004))
 },{passive:true})
 // A vertical swipe anywhere on the stage scrubs the same clock as
 // the wheel. A horizontal drag orbits without advancing the story.
 let touch=null
 addEventListener('touchstart',e=>{
   touch=null
   if($('#info').open||e.touches.length!==1||e.target.closest('button,a,input,dialog'))return
   const finger=e.touches[0]
   touch={x:finger.clientX,y:finger.clientY,t,az:orbit.x}
 },{passive:true})
 addEventListener('touchmove',e=>{
   if(!touch||e.touches.length!==1)return
   const dx=e.touches[0].clientX-touch.x,dy=e.touches[0].clientY-touch.y
   if(!touch.axis&&Math.max(Math.abs(dx),Math.abs(dy))>5)touch.axis=Math.abs(dy)>Math.abs(dx)?'time':'orbit'
   if(touch.axis==='time')seek(touch.t-dy*23/innerHeight)
   if(touch.axis==='orbit'&&lesson.hidden){pause();orbit.x=touch.az-dx*.28;render(t)}
 },{passive:true})
 addEventListener('keydown',e=>{
   if($('#info').open||e.target.closest('input,button,a'))return
   if(e.code==='Space'){e.preventDefault();toggle()}
   if(e.key==='ArrowDown'||e.key==='PageDown')$('#zoom').click()
   if(e.key==='ArrowUp'||e.key==='PageUp')$('#back').click()
   if(e.key==='Home')seek(0)
   if(e.key==='End')seek(end)
   if(e.key==='ArrowRight')seek(t+.5)
   if(e.key==='ArrowLeft')seek(t-.5)
 })
 let drag=null
 canvas.onpointerdown=e=>{
   if(e.pointerType==='touch'||!lesson.hidden)return
   pause();canvas.setPointerCapture(e.pointerId)
   drag=[e.clientX,e.clientY,orbit.x,orbit.y];tip.style.display='none'
 }
 canvas.onlostpointercapture=()=>{drag=null}
 canvas.onpointermove=e=>{
   if(e.pointerType==='touch'||!lesson.hidden)return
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
