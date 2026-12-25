import * as T from 'three'
import '@fontsource-variable/newsreader/standard.css'
import '@fontsource-variable/newsreader/standard-italic.css'
import '@fontsource-variable/manrope'
import '@fontsource-variable/inter'
import {createIcons,BookOpen, Maximize, Minimize, ArrowDown, ArrowRight, ArrowLeft, X, RotateCcw, Play, Pause, List, ChevronRight, Layers, MoveHorizontal} from 'lucide'
import {lighting} from '../stage.js'
import {benchmark} from '../bench.js'
import {colors} from './palette.js'
import {chapters,beats,total,clamp,pose,scaleBar} from './time.js'
import {findSection,loadSectionModule} from './registry.js'
import {renderFormula} from './formula.js'
import './story.css'

const $=s=>document.querySelector(s)
const q=new URLSearchParams(location.search)
const bench=q.get('bench')==='1', capture=q.has('capture')
const deterministic=capture||bench
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const prefersReducedMotion=()=>motion.matches&&!deterministic
const scale=clamp(+q.get('scale')||1,.1,2)
const fmt=v=>Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0')
const pad=n=>String(n).padStart(2,'0')
const smooth=(v,a,b)=>T.MathUtils.smoothstep(v,a,b)
function cut(id,lead,progress=0){
  const beat=beats.find(beat=>beat.id===id)
  const time=beat.start+(beat.end-beat.start)*progress
  return {start:time-lead,end:time,next:pose(time+1e-6)}
}
// Views whose geometry changes discontinuously. The overlap ends before the
// destination's first fixed view and is driven by story time in either direction.
const cuts=[cut('02.01',1.65),cut('02.02',1.55,.39),cut('02.04',1.40,.98),
  cut('03.01',1.65),cut('03.04',1.30),cut('03.06',1.45),cut('03.07',1.40),
  cut('03.08',1.55),cut('03.09',1.65)]
const overlapAt=time=>prefersReducedMotion()?undefined:cuts.find(c=>time>c.start&&time<c.end)
const ladder=['Sand','Silicon','Transistor','Gate','Adder','Memory','CPU','Chip','Software','Tokens','GPU','Model','Data center']
const icon=n=>`<i data-lucide="${n}"></i>`
const button=(id,text,name,extra='')=>`<button id="${id}" title="${text}" aria-label="${text}">${icon(name)}${extra}</button>`
const logo=`<svg width="42" height="34" viewBox="0 0 42 34" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M2 26 17 6l6 8M12 26l13-17 13 17M18 26l8-10 5 7M25 26h1"/></g><circle fill="currentColor" cx="34" cy="6" r="3"/></svg>`
document.body.innerHTML=`<main>
  <div id="stage">
  <canvas id="model" aria-label="Interactive 3D scene. Drag horizontally to turn it."></canvas>
  <div class="vignette"></div>
  <canvas id="drawing" width="1350" height="1020" hidden aria-hidden="true"></canvas>
  <div id="toy" hidden>Toy example · illustrative probabilities</div>
  <header>
    <a class="brand" href="#hook">${logo} Sand to Paris</a>
    <nav>${button('sources','Sources','book-open','<span>Sources</span>')}${button('menu','Chapters','list','<span>Chapters</span>')}</nav>
  </header>
  <article>
    <div class="eyebrow"><b id="chapterNo"></b><span></span><strong></strong></div>
    <h1></h1>
    <p id="caption"></p>
    <div id="formula" hidden></div>
    <button id="scroll"><i>${icon('arrow-down')}</i>Scroll to explore</button>
    <div id="widgets"></div>
    <div id="tools">${button('reset','Reset this experiment','rotate-ccw','Reset')}<span>${icon('move-horizontal')} Drag to turn</span></div>
    <button id="finish" hidden>Back to the question ${icon('rotate-ccw')}</button>
  </article>
  <button id="ladder" aria-label="Zoom ladder">${ladder.map(n=>`<i title="${n}"></i>`).join('')}<span><b></b><small></small></span></button>
  <div id="quartz-label" hidden>Quartz · enlarged</div>
  <div id="ruler"><b></b><i></i></div>
  <div id="tip" hidden></div>
  <footer>
    ${button('play','Play','play',icon('pause'))}<time>0:00</time>
    <div id="track"><div id="segments">${chapters.map(c=>`<div style="flex:${c.seconds}"><i></i></div>`).join('')}</div>
    <input type="range" id="scrub" min="0" max="${total}" step=".05" value="0" aria-label="Explore timeline"></div>
    <time>${fmt(total)}</time>
    <div class="arrows">${button('prev','Previous scene','arrow-left')}${button('next','Next scene','arrow-right')}</div>
    ${button('full','Toggle fullscreen','maximize',icon('minimize'))}
  </footer>
  <output id="loading" hidden></output>
  <dialog><form method="dialog">${button('close','Close','x')}</form><div id="panel"></div></dialog>
  </div>
  <div id="pages">${chapters.map(c=>`<section aria-label="${c.title}" id="${c.name}">${beats.filter(b=>b.ch===c.chapter).map(b=>`<div id="beat-${b.id}"${b.predict?' class="predict"':''} style="height:${(b.end-b.start)*10}svh"><span>${b.title}. ${b.caption}</span></div>`).join('')}</section>`).join('')}</div>
</main>`
createIcons({icons:{BookOpen,Maximize,Minimize,ArrowDown,ArrowRight,ArrowLeft,X,RotateCcw,Play,Pause,List,ChevronRight,Layers,MoveHorizontal}})
for(const [key,value] of Object.entries(colors))document.documentElement.style.setProperty('--'+key,'#'+value.toString(16).padStart(6,'0'))
const canvas=$('#model'),stage=$('#stage'),modal=$('dialog'),panel=$('#panel'),loading=$('#loading')
const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:q.get('preset')!=='fast',powerPreference:'high-performance'})
renderer.toneMapping=T.ACESFilmicToneMapping
renderer.info.autoReset=false
const fadeScene=new T.Scene(),fadeCamera=new T.Camera()
const fadeGeometry=new T.BufferGeometry()
fadeGeometry.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))
const fadeMaterial=new T.ShaderMaterial({
  uniforms:{incoming:{value:null}},
  vertexShader:`varying vec2 uvFrame;
    void main(){uvFrame=position.xy*.5+.5;gl_Position=vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D incoming;
    varying vec2 uvFrame;
    void main(){gl_FragColor=texture2D(incoming,uvFrame);}`,
  transparent:true,depthTest:false,depthWrite:false,toneMapped:false,
  blending:T.CustomBlending,blendSrc:T.ConstantAlphaFactor,blendDst:T.OneMinusConstantAlphaFactor
})
const fadeTriangle=new T.Mesh(fadeGeometry,fadeMaterial)
fadeTriangle.frustumCulled=false
fadeScene.add(fadeTriangle)
const modules=import.meta.glob('./{hook,electric,bits,wafer,carriers,transistor,logic,adders,memory,cpu,chip,software,tokens,vectors,training,reading,picking,network,finale}.js')
const entries=new Map(),pending=new Map()
function load(n){
  if(!pending.has(n)) pending.set(n,(async()=>{
    const loadStart=performance.now()
    const make=await loadSectionModule(n,modules)
    const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.01,150)
    lighting(scene)
    const controls=document.createElement('div')
    controls.className='controls'
    controls.hidden=true
    $('#widgets').append(controls)
    const api=await make.create({scene,camera,controls,redraw})
    const item={scene,camera,controls,api,captions:make.captions,formulas:make.formulas,loadMs:performance.now()-loadStart,quartz:scene.getObjectByName('One quartz grain')}
    entries.set(n,item)
    return item
  })().catch(error=>{
    pending.delete(n)
    throw error
  }))
  return pending.get(n)
}
let mobile=false,w=0,h=0,span=0,at=0,target=0,expectedScroll=scrollY,current,baselinePrograms=0
let playing=false,raf=0,last=0,idle=0,requestId=0,scrolling=false
let cachedCut,fadeTexture
let orbit={x:0,y:0}
const segments=[...document.querySelectorAll('#segments i')]
const dots=[...document.querySelectorAll('#ladder i')]
const quartzLabel=$('#quartz-label'),labelPosition=new T.Vector3()
function resize(){
  cachedCut=undefined
  w=stage.clientWidth;h=stage.clientHeight
  mobile=w/h<1.04
  stage.classList.toggle('compact',mobile)
  const ratio=scale*(bench?1:Math.min(devicePixelRatio,mobile?1.25:1.5))
  renderer.setSize(Math.round((bench?2940:w)*ratio),Math.round((bench?1666:h)*ratio),false)
  if(fadeTexture&&(fadeTexture.image.width!==canvas.width||fadeTexture.image.height!==canvas.height))disposeFadeTexture()
  span=document.documentElement.scrollHeight-innerHeight
}
const levels=[0,0,0,1,1,2,3,4,5,6,7,8,9,10,11,11,11,12]
const finaleLevels=[8,12,12,12,12,10,7,10,4,3,2,5,9,11,11,11,8,0]
function copy(state){
  const {chapter,beat}=state
  const hero=beat===beats[0],first=beat.i===0
  stage.classList.toggle('intro',hero)
  $('#chapterNo').textContent=chapter.num??pad(beat.ch)
  const entry=entries.get(beat.ch),api=entry.api
  $('#drawing').hidden=!api.diagram
  $('#model').style.visibility=api.diagram&&!api.hybrid?'hidden':''
  $('#tools span').hidden=!!api.diagram&&!api.hybrid
  $('#toy').hidden=!(beat.ch===16||beat.ch===17||beat.ch===19&&beat.i>=12)
  stage.classList.toggle('extended',beat.ch>3)
  $('.eyebrow strong').textContent=chapter.title
  $('h1').innerHTML=hero?'From Sand<br> to <em>Paris</em>':first?chapter.opening:beat.title
  $('#caption').textContent=hero?chapter.opening:(entry.captions?.[beat.id]??beat.caption)
  renderFormula($('#formula'),api.formula?.(state)??entry.formulas?.[beat.id])
  $('#prev').disabled=hero
  $('#next').disabled=beat===beats.at(-1)
  $('#finish').hidden=beat!==beats.at(-1)
  $('#tip').hidden=true
  $('article').scrollTop=0
  const level=beat.ch===1&&beat.i<4?-1:beat.ch===4&&beat.i<2?0:beat.ch===19?
    finaleLevels[beat.i]:levels[beat.ch-1]
  dots.forEach((d,i)=>d.classList.toggle('active',level===i))
  $('#ladder b').textContent=level<0?'':ladder[level]
  $('#ladder small').textContent=beat.ch===2?'Electricity':beat.ch===3?'Bits':''
  for(const [k,e] of entries)e.controls.hidden=k!==beat.ch
}
function prepare(entry,state,time,reduced,snapshot=false){
  const {camera,api}=entry
  const {beat,chapter,p,t,i}=state
  camera.aspect=w/h
  camera.clearViewOffset()
  const info=api.update({i,p,t,clock:time-chapter.start,mobile,orbit,reduced,snapshot,beat})

  const desktopRoom=T.MathUtils.smoothstep(camera.aspect,1.24,1.65)
  const framing=beat.ch===2?.055:beat.ch===3&&i<3?.10:0
  camera.zoom*=1+framing*desktopRoom

  camera.setViewOffset(w,h,w*(mobile?.01:-.17),h*(mobile?.17:0),w,h)
  camera.updateProjectionMatrix()
  return info
}
function disposeFadeTexture(){
  cachedCut=undefined
  fadeTexture?.dispose()
  fadeTexture=undefined
  fadeMaterial.uniforms.incoming.value=null
}
function fadeTextureBytes(){
  return fadeTexture?fadeTexture.image.width*fadeTexture.image.height*4:0
}
function cacheFade(cut,incoming,reduced){
  fadeTexture??=new T.FramebufferTexture(canvas.width,canvas.height)
  prepare(incoming,cut.next,cut.next.time,reduced,true)
  renderer.render(incoming.scene,incoming.camera)
  // Copy the resolved drawing buffer on the GPU to keep its MSAA and display colors.
  renderer.copyFramebufferToTexture(fadeTexture)
  fadeMaterial.uniforms.incoming.value=fadeTexture
  cachedCut=cut
}
function drawFade(opacity){
  // Both frames are premultiplied RGBA over the same CSS backdrop. Interpolating
  // all four channels here gives the same result as fading the two composited layers.
  fadeMaterial.blendAlpha=opacity
  renderer.autoClear=false
  renderer.render(fadeScene,fadeCamera)
  renderer.autoClear=true
}
function draw(seconds,time=seconds){
  const state=pose(seconds),{beat,chapter,t,p}=state
  const entry=entries.get(beat.ch),{scene,camera}=entry
  if(beat!==current?.beat)copy(state)
  current=state
  at=seconds
  const reduced=prefersReducedMotion()
  renderer.info.reset()
  const cut=overlapAt(seconds),incoming=cut&&entries.get(cut.next.beat.ch)
  if(!incoming)cachedCut=undefined
  else if(cut!==cachedCut)cacheFade(cut,incoming,reduced)
  const info=prepare(entry,state,time,reduced)
  if(!entry.api.diagram||entry.api.hybrid)renderer.render(scene,camera)
  if(incoming)drawFade(smooth(seconds,cut.start,cut.end))
  quartzLabel.hidden=beat.id!=='01.05'||p<.61||!entry.quartz?.visible
  if(!quartzLabel.hidden){
    entry.quartz.getWorldPosition(labelPosition).project(camera)
    quartzLabel.style.left=clamp((labelPosition.x+1)*w/2,75,w-75)+'px'
    quartzLabel.style.top=Math.max(h*.12,(1-labelPosition.y)*h/2-h*.10)+'px'
  }
  const introEnd=beats[0].end
  const intro=reduced?Number(beat===beats[0]):1-smooth(seconds,introEnd-.48,introEnd+.52)
  stage.style.setProperty('--intro-opacity',intro)
  const settling=reduced||beat===beats[0]?0:1-smooth(seconds-beat.start,0,.65)
  stage.style.setProperty('--copy-offset',settling*6+'px')
  stage.style.setProperty('--copy-opacity',1-settling*.15)
  const [width,text]=scaleBar(h,camera.fov,camera.zoom,info)
  $('#ruler b').textContent=beat.id==='01.05'?'Hand · '+text:text
  $('#ruler i').style.width=width+'px'
  $('time').textContent=fmt(seconds)
  $('#scrub').value=seconds
  segments.forEach((el,k)=>el.style.transform='scaleX('+clamp((seconds-chapters[k].start)/chapters[k].seconds)+')')
  if(!deterministic&&!reduced&&info.animate&&!modal.open&&target===at)schedule()

}
function schedule(){
  if(raf)return
  if(!last)last=performance.now()
  raf=requestAnimationFrame(frame)
}
function frame(now){
  raf=0
  const dt=last?clamp((now-last)/1000,0,.1):0
  last=now
  if(scrolling){
    scrolling=false
    const pos=scrollY/span*total
    const nearest=beats.find(b=>Math.abs(b.start-pos)<total/span*.51)
    seek(nearest?.start??pos,false)
  }else if(playing&&target===at){
    seek(at+dt)
    if(at>=total)play(false)
    else if(target===at)schedule()
  }else if(current&&!bench&&!modal.open&&target===at){
    idle+=dt
    draw(at,at+idle)
  }
  if(!raf)last=0
}
function redraw(){if(current){cachedCut=undefined;draw(at,at+idle)}}
function moveScroll(value){
  window.scrollTo({top:span*value/total,behavior:'instant'})
  expectedScroll=scrollY
}
async function seek(value,move=true){
  const id=++requestId,seconds=clamp(value,0,total),n=pose(seconds).beat.ch
  target=seconds
  if(move){
    scrolling=false
    moveScroll(seconds)
  }
  const incoming=overlapAt(seconds)?.next.beat.ch??n
  const needsLoad=!entries.has(n)||!entries.has(incoming)
  if(needsLoad){
    loading.hidden=false
    loading.textContent='Loading '+chapters[(entries.has(n)?incoming:n)-1].title+'…'
    try{await Promise.all([load(n),load(incoming)])}catch(error){
      if(id!==requestId)return
      console.error(error)
      play(false)
      loading.textContent='Unable to load this chapter. Refresh to try again.'
      return false
    }
    if(id!==requestId)return false
  }
  loading.hidden=true
  if(seconds!==at)idle=0
  draw(seconds)
  if(playing){
    if(needsLoad)last=performance.now()
    schedule()
  }
  return true
}
function play(v){
  if(playing===v)return
  playing=v
  stage.classList.toggle('playing',v)
  const label=v?'Pause':'Play'
  $('#play').setAttribute('aria-label',label)
  $('#play').title=label
  if(v){
    if(at>=total)seek(0)
    if(target===at){last=performance.now();schedule()}
  }
}
function jump(t){play(false);return seek(t)}
function open(title,content){
  play(false)
  panel.innerHTML=`<h2>${title}</h2>${content}`
  modal.showModal()
  modal.scrollTop=0
}
function menu(){
  open('Chapters',chapters.map(c=>`<a href="#${c.name}" class="jump"><b>${c.num??pad(c.chapter)}</b><span>${c.title}<small>${c.opening}</small></span>↗</a>`).join('')+
  '<h3>Scene index</h3>'+beats.map(b=>`<a class="index" href="#beat-${b.id}">${b.id}　${b.title}</a>`).join(''))
}
function sources(){
  const {beat,chapter}=current
  open(beat.title,`<h3>What’s simplified</h3><p>${beat.note}</p><h3>Try explaining it</h3><p>${chapter.quiz}</p><h3>Further reading</h3>`+
    chapter.links.map(([text,url])=>`<a href="${url}" rel="noopener" target="_blank">${text} ↗</a>`).join('')+
    '<p>This is a simulation. Nothing you type is sent to a model.</p>')
}
const anchor=hash=>{
  if(!hash)return undefined
  const clean=hash.replace(/^#/,'')
  const sec=findSection(clean)
  if(sec)return chapters[sec.chapter-1]?.start
  return beats.find(b=>'beat-'+b.id===clean||b.id===clean)?.start
}
function wire(){
  $('#menu').onclick=menu
  $('#sources').onclick=sources
  $('#ladder').onclick=()=>open('Zoom ladder','<p>Follow the lit dot as we move from a grain to a working model.</p>'+ladder.map((n,k)=>`<div class="level">${pad(k+1)}　${n}</div>`).join(''))
  modal.onclick=e=>{if(e.target===modal)modal.close()}
  modal.onclose=redraw
  document.addEventListener('click',e=>{
    const link=e.target.closest('a[href^="#"]')
    if(!link||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
    e.preventDefault()
    modal.close()
    if(location.hash!==link.hash){
      history.replaceState({time:at},'')
      history.pushState(null,'',link.hash)
    }
    jump(anchor(link.hash.slice(1))??0)
  })
  addEventListener('popstate',e=>{
    const destination=e.state?.time??anchor(location.hash.slice(1))??chapters[+q.get('chapter')-1]?.start
    if(destination!==undefined)jump(destination)
  })
  $('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
  if(!document.fullscreenEnabled)$('#full').hidden=true
  $('#play').onclick=()=>play(!playing)
  $('#reset').onclick=()=>{orbit={x:0,y:0};entries.get(current.beat.ch).api.reset();redraw()}
  $('#scroll').onclick=$('#next').onclick=()=>jump(current.beat.end)
  $('#prev').onclick=()=>jump(beats[beats.indexOf(current.beat)-1]?.start??0)
  $('#finish').onclick=()=>jump(0)
  $('#scrub').oninput=e=>jump(+e.target.value)
  $('#widgets').addEventListener('pointerdown',()=>play(false))
  window.addEventListener('scroll',()=>{
    if(!span||scrollY===expectedScroll)return
    expectedScroll=scrollY
    play(false)
    scrolling=true
    schedule()
  },{passive:true})
  for(const evt of ['wheel','touchstart'])addEventListener(evt,()=>play(false),{passive:true})
  addEventListener('keydown',e=>{
    if(modal.open||e.target.closest('input,textarea,button,select,a'))return
    if(e.code==='Space'&&!e.repeat){e.preventDefault();play(!playing)}
    if(e.key==='ArrowRight'){e.preventDefault();$('#next').click()}
    if(e.key==='ArrowLeft'){e.preventDefault();$('#prev').click()}
  })
  addEventListener('resize',()=>{resize();moveScroll(target);redraw()})
  motion.addEventListener('change',redraw)
  canvas.addEventListener('webglcontextrestored',redraw)
  const ray=new T.Raycaster()
  let down
  function hits(e){
    const {scene,camera}=entries.get(current.beat.ch)
    const box=canvas.getBoundingClientRect()
    ray.setFromCamera({x:(e.clientX-box.left)/box.width*2-1,y:1-(e.clientY-box.top)/box.height*2},camera)
    const targets=[]
    scene.traverseVisible(o=>{if(o.userData.label||o.userData.pickable)targets.push(o)})
    return ray.intersectObjects(targets,true)
  }
  canvas.onpointerdown=e=>{
    play(false)
    down={x:e.clientX,y:e.clientY,start:orbit}
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove=e=>{
    const tip=$('#tip')
    if(down){
      tip.hidden=true
      orbit={x:clamp(down.start.x+(e.clientX-down.x)*.2,-30,30),y:clamp(down.start.y+(e.clientY-down.y)*.12,-12,12)}
      redraw()
    }else if(e.pointerType==='mouse'){
      const hover=hits(e)[0]?.object?.userData
      tip.hidden=!hover?.label
      canvas.style.cursor=hover?.pickable?'pointer':'grab'
      if(!tip.hidden){
        tip.textContent=hover.label
        tip.style.left=Math.min(w-180,e.clientX+12)+'px'
        tip.style.top=e.clientY-36+'px'
      }
    }
  }
  canvas.onpointerup=e=>{
    if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<6)entries.get(current.beat.ch).api.pick?.(hits(e))
    down=null
  }
  canvas.onlostpointercapture=canvas.onpointercancel=()=>down=null
  canvas.onpointerleave=()=>$('#tip').hidden=true
}

function textureBytes(scene){
  const textures=new Set()
  const add=t=>{if(t?.isTexture)textures.add(t)}
  add(scene.environment)
  scene.traverse(o=>{
    for(const m of [o.material].flat()){
      if(!m)continue
      Object.values(m).forEach(add)
      for(const u of Object.values(m.uniforms||{}))add(u.value)
    }
  })
  let bytes=0
  for(const texture of textures){
    if(texture.isCompressedTexture){
      bytes+=texture.mipmaps.reduce((sum,mip)=>sum+mip.data.byteLength,0)
      continue
    }
    const images=[texture.image].flat()
    for(const image of images){
      if(!image)continue
      const channels=texture.format===T.RedFormat?1:texture.format===T.RGFormat?2:4
      const scalarBytes=texture.type===T.FloatType?4:texture.type===T.HalfFloatType?2:1
      const base=image.data?.byteLength??image.width*image.height*(image.depth??1)*channels*scalarBytes
      bytes+=Math.ceil(base*(texture.generateMipmaps?4/3:1))
    }
  }
  const env=scene.environment
  if(env?.mapping===T.EquirectangularReflectionMapping){
    // Three's persistent, RGBA16F cube-UV environment atlas.
    const cube=2**Math.floor(Math.log2(env.image.width/4))
    bytes+=3*Math.max(cube,112)*4*cube*8
  }
  return bytes
}
async function runBench(ch){
  const paths=Object.fromEntries(chapters.map(c=>[c.name,c]))
  const tests=ch?[ch.name]:Object.keys(paths)
  const options={tests,bench:true,preset:q.get('preset')||'native',seed:130571,scale,samples:clamp(Math.trunc(+q.get('samples')||0),0,300)}
  loading.hidden=false
  loading.textContent='Preparing the benchmark…'
  const report=await benchmark(renderer,options,async name=>{
    const c=paths[name]
    const entry=await load(c.chapter)
    if(c.chapter<chapters.length)await load(c.chapter+1)
    const {scene,camera,loadMs}=entry
    const start=performance.now()
    for(const t of beats.filter(b=>b.ch===c.chapter).flatMap(b=>b.locks)){
      prepare(entry,pose(t),t,false)
      await renderer.compileAsync(scene,camera)
    }
    if(cuts.some(cut=>cut.end>c.start&&cut.start<c.end))await renderer.compileAsync(fadeScene,fadeCamera)
    const compileMs=performance.now()-start
    return {draw:t=>draw(Math.min(c.end===total?total:c.end-.0001,c.start+t)),compileMs,loadMs,
      textureBytes:()=>textureBytes(scene)+fadeTextureBytes(),dispose:disposeFadeTexture}
  },(name,p)=>loading.textContent=name+' · '+Math.round(p*100)+'%',paths)
  loading.hidden=true
  window.paris.results=report
  window.paris.ready=true
  open('Benchmark results','<button id="copyResults">Copy results</button><textarea readonly aria-label="Benchmark JSON"></textarea><a href="/">Back to the story</a>')
  modal.addEventListener('close',()=>location.assign('/'),{once:true})
  const area=$('textarea')
  area.value=JSON.stringify(report,null,2)
  $('#copyResults').onclick=async()=>{
    area.select()
    try{await navigator.clipboard.writeText(area.value);$('#copyResults').textContent='Copied'}
    catch{$('#copyResults').textContent='Selected · copy with your keyboard'}
  }
}
async function start(){
  resize()
  await document.fonts.ready
  const key=q.get('chapter')
  const sec=findSection(key)
  const ch=sec?chapters[sec.chapter-1]:undefined
  window.paris={beats,chapters,seek:jump,ready:false,get time(){return at},get metrics(){
    const {calls,triangles}=renderer.info.render
    const programs=renderer.info.programs?.length??0
    return {calls,triangles,programs,compiled:baselinePrograms?Math.max(0,programs-baselinePrograms):0,textureBytes:current?textureBytes(entries.get(current.beat.ch).scene)+fadeTextureBytes():0}
  }}
  if(bench){await runBench(ch);return}
  loading.hidden=false
  loading.textContent='Preparing the story…'
  await renderer.compileAsync(fadeScene,fadeCamera)
  const pos=history.state?.time??anchor(location.hash.slice(1))??ch?.start??(scrollY/span*total||0)
  // Compile each material and exercise live light/instancing variants with
  // a one-pixel scissor. No shader work is deferred to a chapter boundary.
  stage.inert=true
  await Promise.all(chapters.map(c=>load(c.chapter)))
  renderer.setScissor(0,0,1,1)
  renderer.setScissorTest(true)
  try{
    for(const c of chapters){
      const entry=entries.get(c.chapter)
      if(entry.api.diagram&&!entry.api.hybrid)continue
      loading.textContent='Lighting '+c.title+'…'
      await renderer.compileAsync(entry.scene,entry.camera)
      for(const b of beats){
        if(b.ch!==c.chapter)continue
        for(const t of b.locks){
          prepare(entry,pose(t),t,false,true)
          renderer.render(entry.scene,entry.camera)
        }
      }
    }
  }finally{
    renderer.setScissorTest(false)
    stage.inert=false
  }
  baselinePrograms=renderer.info.programs?.length??0
  if(!await seek(pos))return
  wire()
  window.paris.ready=true
}
start().catch(e=>{console.error(e);$('#loading').hidden=false;$('#loading').textContent='Unable to start. Refresh or check WebGL 2.'})
