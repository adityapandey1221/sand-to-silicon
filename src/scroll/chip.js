import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {diagram,ink as k} from './diagram.js'
import {title,foot,word,path,bit,smooth,panel,edge,dark,dimWire} from './circuit-study.js'
import {buildBorg,net} from './borg.js'
import {view} from './material-study.js'
import {metal} from '../metal.js'
import {mesh,group} from '../stage.js'
import url from './borg.webp'

const tours=['Input A','Input A','Pin A','Gate position','Routing detour','Test gap','Magnification','Layer spacing','Open the carrier','Spin coat','Move the mask','Follow the light','Develop','Etch depth','Implant mask','Line up gate','Polish','Lift layers','Select a die','Lift bond wires','Trace power']
const cycle=[
  {name:'Coat',fill:'#1c4d3e',stroke:'#5fdbb2'},
  {name:'Expose',fill:'#2a2a66',stroke:'#9f84ff'},
  {name:'Develop',fill:'#1b4f54',stroke:'#5cd4d4'},
  {name:'Etch',fill:'#5c261d',stroke:'#ff7b47'},
  {name:'Fill',fill:'#1f4269',stroke:'#f0a55e'},
  {name:'Polish',fill:'#542b2b',stroke:'#ff946b'},
]
const fab=['Cleanroom · later','Spin · minutes later','Expose · next tool','Extreme ultraviolet · other process','Developer · later','Etch · next tool','Add atoms · new mask','Build a switch · many steps later','Metal · later','Repeat · many days later','Test and cut · later','Wire bonding · later','Solder and cool · later']

const fabTitles=[
  'Wafer carrier',
  'Resist on oxide',
  'Light through a mask',
  'EUV reflections · separate tool',
  'Open stripe in resist',
  'Cut trench through oxide',
  'Implant conducting pockets',
  'Align the transistor gate',
  'Copper wires & polish',
  '',
  'Test & saw into dies',
  'Fine gold bond wires',
  'Package & board power',
]

const fabSteps=[
  'Cleanroom · 300 mm wafers',
  'Step 1 · Coat',
  'Step 2 · Expose (UV)',
  'Separate process · EUV mirrors',
  'Step 3 · Develop',
  'Step 4 · Plasma etch',
  'Step 5 · Ion implant',
  'Step 5b · Gate stack',
  'Step 6 · Copper fill & CMP',
  '',
  'Probe test & dicing saw',
  'Wire-bonded package example',
  'Reflow solder & heat spreader',
]

const fabActions=[
  ['FOUP carrier protects 300 mm mirror-silicon wafers from dust', '#7fb4e8'],
  ['+ Added: Mint photoresist spun thinly over ivory oxide', '#5fdbb2'],
  ['UV light shines through mask → softens center resist', '#a78bfa'],
  ['Curved mirrors bounce 13.5 nm EUV light onto resist', '#a78bfa'],
  ['− Washed away: Lit resist dissolves, exposing ivory oxide', '#67d4f5'],
  ['− Carved away: Orange plasma etches oxide down to silicon', '#ff8547'],
  ['+ Implanted: Purple ions dope two conducting pockets in silicon', '#c084fc'],
  ['+ Aligned: Terracotta gate sits on thin ivory gate oxide', '#e06c4c'],
  ['+ Filled & polished: Copper fills grooves, CMP smooths flat', '#f0a55e'],
  null,
  ['Each die is tested, then a diamond blade saws the wafer apart', '#f0a55e'],
  ['Gold wires link tiny silicon pads out to package pins', '#f5c06b'],
  ['Soldered onto a circuit board for power, signals, and cooling', '#5fdbb2'],
]

const fabLegends=[
  [['Mirror Si','#355678'],['Carrier','#7b8d9e']],
  [['Silicon','#2b4764'],['Oxide','#efe5cf'],['Mint resist','#4fd4a0']],
  [['Silicon','#2b4764'],['Oxide','#efe5cf'],['Resist','#4fd4a0'],['Lit resist','#4fa6e8'],['UV rays','#9f7aff']],
  [['Silicon','#2b4764'],['Oxide','#efe5cf'],['Resist','#4fd4a0'],['EUV rays','#9f7aff'],['Mirrors','#8fa1b3']],
  [['Silicon','#2b4764'],['Oxide','#efe5cf'],['Resist','#4fd4a0'],['Washed','#4fa6e8']],
  [['Silicon','#2b4764'],['Oxide','#efe5cf'],['Resist','#4fd4a0'],['Plasma','#ff6b2b']],
  [['Silicon','#2b4764'],['Oxide','#efe5cf'],['Doped Si','#9366f5'],['Ion beam','#c084fc']],
  [['Silicon','#2b4764'],['Doped Si','#9366f5'],['Oxide','#efe5cf'],['Gate','#d05232'],['Copper','#eda05c']],
  [['Silicon','#2b4764'],['Oxide','#efe5cf'],['Gate','#d05232'],['Copper','#eda05c'],['CMP pad','#e06a4a']],
  null,
  [['Wafer','#2b4764'],['Tested die','#eda05c'],['Saw blade','#efe5cf']],
  [['Package','#2b4764'],['Die','#5a93c7'],['Gold wires','#f0b45c']],
  [['PCB','#256b54'],['Copper','#eda05c'],['Die & lid','#8fa1b3']],
]

export const captions={
  '11.13':'Back at our first tool, developer washes away the softened resist, leaving an open window down to the ivory oxide.',
  '11.14':'Hot plasma cuts straight through the exposed ivory oxide, carving a trench down to the dark silicon below.',
  '11.15':'Purple ions fire through the openings to dope two conducting pockets directly into the silicon.',
  '11.16':'A thin ivory oxide and terracotta gate line up right between the doped pockets to form one transistor.',
}

function makeMat(color,metalness,roughness,opts={}){
  return new T.MeshStandardMaterial({color,metalness,roughness,...opts})
}

function factory(scene){
 const root=group(scene)
 const cube=new T.BoxGeometry()
 const slab=new RoundedBoxGeometry(1,1,1,2,.032)
 const disc=new T.CylinderGeometry(1,1,1,72)
 const ball=new T.SphereGeometry(.5,14,10)
 // All MeshStandardMaterial instances share the same compiled shader program (0 post-load shader compiles).
 const mats=[
   makeMat(0x1b2f45,.90,.15),                                                    // 0: mirror silicon base
   makeMat(0xc84b2c,.26,.34,{emissive:0x2a0b04,emissiveIntensity:.5}),           // 1: terracotta gate
   makeMat(0xf1e7d2,.05,.30,{transparent:true,opacity:.90}),                     // 2: translucent ivory oxide
   makeMat(0x4fd4a0,.10,.18,{emissive:0x0a2e20,emissiveIntensity:.35}),          // 3: mint photoresist
   makeMat(0xefa25c,.94,.16,{emissive:0x2b1204,emissiveIntensity:.25}),          // 4: warm polished copper
   makeMat(0x52adf2,.14,.20,{emissive:0x1b5285,emissiveIntensity:.65}),          // 5: exposed / softened resist
   makeMat(0xa584ff,.05,.15,{emissive:0x7c4dff,emissiveIntensity:1.5,transparent:true,opacity:.52,depthWrite:false}), // 6: glowing blue-violet UV/EUV rays
   makeMat(0x1f5f4b,.16,.40),                                                    // 7: PCB solder mask green
   makeMat(0x8899aa,.85,.22),                                                    // 8: brushed chrome / photomask / mirrors
   makeMat(0xff7230,.05,.20,{emissive:0xff4d14,emissiveIntensity:1.6,transparent:true,opacity:.68,depthWrite:false}), // 9: fiery orange plasma etch
   makeMat(0xc07dff,.08,.18,{emissive:0x9333ea,emissiveIntensity:1.4,transparent:true,opacity:.74,depthWrite:false}), // 10: purple ion implant beam
   makeMat(0x7c5ce6,.55,.24,{emissive:0x3f2294,emissiveIntensity:.65}),          // 11: doped N+ silicon pocket
   makeMat(0x0d1722,.72,.34),                                                    // 12: dark plinth / rim accent
   makeMat(0xe85e3a,.10,.25,{emissive:0xc43b1b,emissiveIntensity:.85,transparent:true,opacity:.42,depthWrite:false}), // 13: warm CMP planarization glow
   makeMat(0x5cc9f5,.08,.18,{emissive:0x2578a8,emissiveIntensity:.55,transparent:true,opacity:.32,depthWrite:false}), // 14: translucent developer wash
 ]
 const pool=Array.from({length:180},()=>mesh(root,cube,mats[0],''))
 let cursor=0
 function part(m,x,y,z,w,h,l,geo=cube){
   const o=pool[cursor++]
   o.visible=true;o.material=mats[m];o.geometry=geo;o.position.set(x,y,z);o.scale.set(w,h,l);o.rotation.set(0,0,0)
   return o
 }
 function siliconBase(){
   part(12,0,-.79,0,3.78,.09,2.30,slab)
   part(0,0,-.48,0,3.68,.54,2.22,slab)
 }
 return function draw(i,q,p){
   cursor=0
   root.visible=i>=8&&i!==17
   if(!root.visible)return
   if(i===8){
     // FOUP wafer carrier
     part(12,0,-.75,0,3.78,.12,2.62,slab)
     part(8,0,-.66,0,3.55,.06,2.45,slab)
     for(let j=0;j<9;j++){
       part(0,0,-.54+.145*j,0,1.22,.048,1.22,disc)
       part(8,0,-.50+.145*j,0,.35,.018,.35,disc)
     }
     for(const a of [-1,1])part(4,a*(1.26+.54*q),.12,0,.09,1.65,2.22,slab)
     part(2,0,1.04+q*.28,0,2.68,.12,2.36,slab)
   }else if(i===9){
     // Spin coat resist onto oxide on mirror silicon wafer
     part(12,0,-.34,0,1.72,.08,1.72,disc)
     part(0,0,-.16,0,1.68,.26,1.68,disc)
     part(2,0,.005,0,1.68,.065,1.68,disc)
     const r=.14+q*1.52
     part(3,0,.072,0,r,.068,r,disc)
     if(q>.15)part(3,0,.11,0,r*.55,.025,r*.55,disc)
     part(8,0,1.12,0,.15,.68,.15,disc)
     part(8,0,.76,0,.07,.12,.07,disc)
     part(3,0,.44,0,.046,.62,.046,disc)
     part(3,0,.12,0,.11,.08,.11,ball)
     part(4,Math.sin(q*34)*1.66,0,Math.cos(q*34)*1.66,.12,.09,.12,ball)
   }else if(i>=10&&i<=16){
     siliconBase()
     const shift=i===10||i===14||i===15?(q-.5)*1.15:0
     if(i<=13){
       // Unified cross-section carried across Expose -> EUV -> Develop -> Etch
       for(const a of [-1,1]){
         const w=1.46-a*shift,x=a*(1.84-w/2)
         part(2,x,-.08,0,w,.26,2.20,slab)
         part(3,x,.15,0,w,.21,2.18,slab)
         if(i===10){
           // Chrome-on-glass photomask above
           part(8,x,1.26,0,w,.095,2.22,slab)
           part(12,x,1.32,0,w,.03,2.24,cube)
         }
       }
       // Center oxide (etched away during i===13)
       const oxH=i===13?Math.max(.004,.26*(1-q)):.26
       part(2,shift,-.21+oxH/2,0,.74,oxH,2.20,cube)
       // Center resist (unexposed mint on i===11 before beam hits; softened blue on i===10,12; gone on i===13)
       if(i!==13){
         const resH=i===12?Math.max(.004,.21*(1-q)):.21
         const lit=i===10||i===12||(i===11&&q>.75)
         part(lit?5:3,shift,.045+resH/2,0,.74,resH,2.18,cube)
       }
       if(i===10){
         // Glowing blue-violet UV light curtain + focused rays through mask opening
         part(6,shift,.78,0,.68,1.02,2.08,cube)
         for(let j=0;j<9;j++)part(6,shift+.22*(j%3-1),.84,(Math.floor(j/3)-1)*.64,.034,1.36,.034,disc)
       }
       if(i===11){
         // EUV reflective optics: polished mirrors + glowing violet beam
         const pts=[[-1.58,1.42],[-.76,.68],[.58,1.52],[1.48,.90],[.06,.24]]
         for(let j=1;j<5;j++){
           const [x,y]=pts[j-1],[u,v]=pts[j]
           const ang=j===4?0:j===2?-.26:.24
           part(8,u,v,0,.62,.075,.52,slab).rotation.z=ang
           part(12,u,v+.055*(j===2?1:-1),0,.64,.03,.54,cube).rotation.z=ang
           if(q*4>=j-1){
             const len=Math.hypot(u-x,v-y)
             part(6,(x+u)/2,(y+v)/2,0,len,.065,.18,cube).rotation.z=Math.atan2(v-y,u-x)
             part(6,(x+u)/2,(y+v)/2,0,len,.025,.05,cube).rotation.z=Math.atan2(v-y,u-x)
           }
         }
         if(q>.72)part(6,.06,.30,0,.64,.16,1.95,cube)
       }
       if(i===12){
         // Translucent developer liquid rinsing the softened opening
         part(14,shift,.34-.12*q,0,.74,.14*(1-q*.4),2.16,cube)
         for(let j=0;j<6;j++)part(14,shift+.24*(j%3-1),.56-.32*((p*2+j*.17)%1),(Math.floor(j/3)-.5)*.7,.07,.07,.07,ball)
       }
       if(i===13){
         // Fiery orange plasma etch column + energetic ion bolts carving the trench
         part(9,shift,.74-q*.16,0,.66,1.18+q*.14,2.04,cube)
         for(let j=0;j<9;j++)part(9,shift+.22*(j%3-1),.82,(Math.floor(j/3)-1)*.64,.036,1.42,.036,disc)
         // Glowing plasma glow at the trench floor
         part(9,shift,-.18+.22*(1-q),0,.70,.05,2.14,cube)
       }
     }else{
       // i===14 (Ion implant), i===15 (Align gate), i===16 (Copper fill & CMP)
       // Embedded purple doped N+ source & drain pockets inside top of silicon
       const dopeDepth=i===14?.06+.14*q:.20
       for(const a of [-1,1]){
         part(11,a*1.12,-.21-dopeDepth/2,0,1.02,dopeDepth,2.24,slab)
       }
       if(i===14){
         // Oxide flanks + implant mask blocks leaving two clean doping windows
         part(2,0,-.10,0,.98,.20,2.20,slab)
         part(3,0,.09,0,.98,.18,2.18,slab)
         for(const a of [-1,1]){
           part(8,a*1.68+shift*.6,.88,0,.86,.10,2.20,slab)
           part(10,a*1.12,.58,0,.72,1.12,2.02,cube)
           for(let j=0;j<12;j++){
             const fy=1.22-((p*3+j*.21)%1)*1.44
             part(10,a*(.86+.18*(j%4)),fy,(Math.floor(j/4)-1)*.62,.065,.085,.065,ball)
           }
         }
       }else{
         // Thin ivory gate oxide + aligned terracotta gate between doped pockets
         part(2,shift,-.15,0,1.02,.10,2.20,slab)
         part(1,shift,.18,0,.96,.56,2.16,slab)
         // Polished copper source/drain contacts rising from doped pockets
         for(const a of [-1,1]){
           part(4,a*1.12,.22,0,.36,.88,.54,slab)
           if(i===16){
             // Translucent ivory dielectric walls + upper copper trench wires
             part(2,a*1.58,.18,0,.52,.78,2.18,slab)
             part(2,a*.68,.18,0,.44,.78,2.18,slab)
             part(4,a*1.12,.68,0,.52,.18,2.16,slab)
           }
         }
         if(i===16){
           // CMP polishing head + warm red-amber planarization glow disc (ref 18)
           const px=-2.1+4.2*q
           part(13,px,.80,0,1.42,.08,1.42,disc)
           part(8,px,1.04,0,.76,.36,.76,disc)
           part(12,px,1.26,0,.30,.28,.30,disc)
         }
       }
     }
   }else if(i===18){
     // Wafer probe & dicing saw
     part(12,0,-.24,0,1.98,.12,1.98,disc)
     part(8,0,-.15,0,1.90,.06,1.90,disc)
     for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){
       if(a*a+b*b>19)continue
       const on=a===Math.round(q*6)-3&&b===0
       part(on?4:0,a*.38,on?.62:.02,b*.38,.35,.15,.35,slab)
     }
     part(2,-1.71+p*3.42,.18,0,.03,.24,3.15,cube)
   }else{
     // Wire-bonded package (i===19) and PCB + lid (i===20)
     if(i===20){
       part(7,0,-.66,0,4.55,.16,3.45,slab)
       for(let j=0;j<10;j++)part(4,0,-.57,(j-4.5)*.29,4.38,.02,.052,cube)
     }
     part(0,0,-.25,0,2.58,.47,2.24,slab)
     part(5,0,.07,0,1.42,.16,1.62,slab)
     for(let j=0;j<10;j++)for(const a of [-1,1]){
       const z=(j-4.5)*.193
       part(4,a*1.45,-.40,z,.38,.13,.086,slab)
       for(let h=0;h<2;h++)part(4,a*(.78+.36*h),.18,z,.48,.028,.032,cube).rotation.z=a*(h?-1:1)*(.25+.48*q)
     }
     if(i===20)part(8,0,.34+(1-p)*.46,0,2.58,.58,2.24,slab)
   }
   for(let j=cursor;j<pool.length;j++)pool[j].visible=false
 }
}

function drawHexBadge(d,x,y,w,h,fill,stroke,lineWidth=2.5){
  const hw=w/2,hh=h/2,tip=18
  d.beginPath()
  d.moveTo(x-hw+tip,y-hh)
  d.lineTo(x+hw-tip,y-hh)
  d.lineTo(x+hw,y)
  d.lineTo(x+hw-tip,y+hh)
  d.lineTo(x-hw+tip,y+hh)
  d.lineTo(x-hw,y)
  d.closePath()
  d.fillStyle=fill;d.fill()
  d.strokeStyle=stroke;d.lineWidth=lineWidth;d.stroke()
}

function drawFabOverlay(d,i){
  const idx=i-8
  const stepTitle=fabTitles[idx]
  const stepSub=fabSteps[idx]
  // Clean top header badge
  d.text(stepTitle,450,48,36,k.light,'center',700)
  if(stepSub){
    d.box(252,74,396,34,'#0a1522cc','#3b5878',17,1.5)
    d.text(stepSub,450,91,22,k.accent,'center',600)
  }
  // Bottom persistent action callout + layer legend
  const action=fabActions[idx]
  if(action){
    const [msg,col]=action
    d.box(46,530,808,44,'#08131ee6',col,12,2)
    d.text(msg,450,552,23,k.light,'center',600)
  }
  const legend=fabLegends[idx]
  if(legend){
    d.font='600 21px "Inter Variable",sans-serif'
    const gap=10
    const widths=legend.map(([name])=>Math.ceil(d.measureText(name).width)+48)
    const totalW=widths.reduce((a,b)=>a+b,0)+gap*(legend.length-1)
    let x=Math.round(450-totalW/2)
    for(let j=0;j<legend.length;j++){
      const [name,col]=legend[j],w=widths[j]
      d.box(x,586,w,40,'#091420e8','#35506e',10,1.5)
      d.box(x+10,596,20,20,col,'#ffffff44',5,1)
      d.text(name,x+38,606,21,k.light,'left',600)
      x+=w+gap
    }
  }
}

function drawProcessWheel(d,p){
  const cx=450,cy=342,rx=312,ry=224
  // Electric blue annular radial accent behind/around the exploding metal stack (matching ref 19)
  d.save()
  const grad=d.createRadialGradient(cx,cy,90,cx,cy,334)
  grad.addColorStop(0,'rgba(24,118,255,0)')
  grad.addColorStop(.16,'rgba(44,158,255,0.34)')
  grad.addColorStop(.50,'rgba(24,114,242,0.22)')
  grad.addColorStop(1,'rgba(12,48,118,0)')
  d.fillStyle=grad
  d.beginPath();d.arc(cx,cy,334,0,Math.PI*2);d.fill()
  // Radial electric-blue sunburst rays (hollow center so the 3D copper stack stays crisp)
  for(let r=0;r<48;r++){
    const a=r*Math.PI*2/48
    const r0=112+(r%3)*12,r1=252+(r%4)*18
    d.beginPath()
    d.moveTo(cx+r0*Math.cos(a),cy+r0*Math.sin(a)*.78)
    d.lineTo(cx+r1*Math.cos(a),cy+r1*Math.sin(a)*.78)
    d.strokeStyle=r%2?'rgba(98,195,255,0.24)':'rgba(54,150,255,0.16)'
    d.lineWidth=r%3===0?4:2.2
    d.stroke()
  }
  // Outer framing ring
  d.beginPath();d.ellipse(cx,cy,378,268,0,0,Math.PI*2)
  d.strokeStyle='rgba(195,226,255,0.36)';d.lineWidth=2;d.stroke()
  d.restore()

  const turn=p<.45?p/.45:p<.53?1:1+(p-.53)*5
  const activeIdx=Math.floor(turn*6)%6

  // Directional curved arrows + clockwise chevrons between Coat -> Expose -> Develop -> Etch -> Fill -> Polish
  for(let j=0;j<6;j++){
    const a0=Math.PI*j/3-Math.PI/2
    const a1=Math.PI*(j+1)/3-Math.PI/2
    const pad=.23
    const s0=a0+pad,s1=a1-pad
    const isActive=j===activeIdx
    const col=isActive?'#74dcff':'#5387b8'
    d.beginPath();d.ellipse(cx,cy,rx,ry,0,s0,s1)
    d.strokeStyle=col;d.lineWidth=isActive?4.5:2.5;d.stroke()
    // Clockwise chevrons along the curved arc
    const steps=5
    for(let c=1;c<=steps;c++){
      const ang=s0+(s1-s0)*(c/(steps+1))
      const px=cx+rx*Math.cos(ang),py=cy+ry*Math.sin(ang)
      const tx=-rx*Math.sin(ang),ty=ry*Math.cos(ang)
      const heading=Math.atan2(ty,tx)
      const sz=c===steps?13:8
      d.beginPath()
      d.moveTo(px-sz*Math.cos(heading-.58),py-sz*Math.sin(heading-.58))
      d.lineTo(px,py)
      d.lineTo(px-sz*Math.cos(heading+.58),py-sz*Math.sin(heading+.58))
      d.strokeStyle=isActive?'#c2f1ff':'#89b9e6'
      d.lineWidth=c===steps?3.5:2
      d.stroke()
    }
    // Crisp arrowhead right before the next step badge
    const ex=cx+rx*Math.cos(s1),ey=cy+ry*Math.sin(s1)
    const etx=-rx*Math.sin(s1),ety=ry*Math.cos(s1)
    const eh=Math.atan2(ety,etx)
    d.beginPath()
    d.moveTo(ex-16*Math.cos(eh-.46),ey-16*Math.sin(eh-.46))
    d.lineTo(ex+2*Math.cos(eh),ey+2*Math.sin(eh))
    d.lineTo(ex-16*Math.cos(eh+.46),ey-16*Math.sin(eh+.46))
    d.closePath()
    d.fillStyle=isActive?'#a8ecff':'#6fa7db';d.fill()
  }

  // Hexagonal step badges
  for(let j=0;j<6;j++){
    const a=Math.PI*j/3-Math.PI/2
    const x=cx+rx*Math.cos(a),y=cy+ry*Math.sin(a)
    const active=activeIdx===j
    const item=cycle[j]
    if(active)d.glow(x,y,74,item.stroke)
    drawHexBadge(d,x,y,174,54,active?item.fill:'#0d1c2ce8',active?k.one:item.stroke,active?3.5:2)
    d.text((j+1)+' '+item.name,x,y,26,active?'#ffffff':k.light,'center',active?700:600)
  }

  // Header & footer
  d.text('Repeat the process wheel',450,48,36,k.light,'center',700)
  d.box(134,612,632,40,'#08131ee6','#3a6794',12,1.5)
  d.text('70+ patterned layers · each cycle adds one slice of wiring',450,632,23,'#c9e4ff','center',600)
}

export async function create(ctx){
 const {scene,camera}=ctx,layout=buildBorg(scene),fabDraw=factory(scene)
 const stack=metal(scene)
 const image=new Image()
 image.src=url
 await image.decode()
 let input,label,extra,select,check
 const api=diagram(ctx,{
   html:'<label><span></span><input type="range" min="0" max="100"></label><button></button><select aria-label="Highest layer"><option value="13">All layers</option><option value="7">Up to metal 3</option><option value="3">Up to metal 1</option><option value="1">Active and gate</option></select><output></output>',
   setup(root,s,draw){
     input=root.querySelector('input');label=root.querySelector('span');extra=root.querySelector('button');select=root.querySelector('select');check=root.querySelector('output')
     input.oninput=()=>{s.q=+input.value/100;draw()}
     extra.onclick=()=>{s.toggle=!s.toggle;draw()}
     select.onchange=draw
   },
   reset(s){s.i=-1;select.value='13'},
   draw(d,s,f){
     const {i,p,orbit,mobile}=f
     if(s.i!==i){
       s.i=i;s.q=null;s.toggle=false
       label.textContent=tours[i];select.hidden=i!==6&&i!==7
       extra.hidden=i>2
     }
     const q=s.q??(i<2?5/15:i===15?.5:smooth((p-.11)/.74))
     if(s.q==null)input.value=Math.round(q*100)
     const flag=+s.toggle
     stack.root.visible=i===17
     layout.root.visible=i===7||i===6&&q>.73
     fabDraw(i,q,p)
     check.textContent=i>=8?fab[i-8]:''
     if(i<2){
       extra.textContent='Carry in · '+flag
       title(d,'Inside Borg · TinyQV','The real 4-bit adder rule in hardware code')
       // Larger, clearer code card
       d.box(38,154,824,104,'#0b1623','#3c5978',14,2.5)
       d.text('TinyQV SpinalHDL',74,179,22,k.muted,'left',600)
       d.text('val sum = a_for_add + b_for_add + cy_in.asUInt',450,222,33,k.green,'center',700)
       const a=Math.round(q*15),b=3,total=a+b+flag
       // Clear operand headers above enlarged 4-bit words
       d.text('a_for_add = '+a,188,296,28,k.light)
       d.text('b_for_add = '+b,554,296,28,k.light)
       d.text('cy_in',796,296,26,k.clock)
       word(d,92,350,a,4,64)
       d.text('+',376,350,52,k.accent)
       word(d,458,350,b,4,64)
       d.text('+',722,350,42,k.clock)
       bit(d,796,350,flag,56)
       d.arrow(450,402,450,454,k.accent,4.5)
       word(d,318,506,total,5,66)
       d.text('sum = '+total,714,506,34,k.one,'left',700)
       foot(d,a+' + '+b+' + '+flag+' = '+total+'   ·   leftmost bit carries to next chunk',k.accent)
     }else if(i===2){
       const a=+(q>.5),y=1-(a&flag)
       extra.textContent='Pin B · '+flag
       title(d,'Control example · NAND','From the submitted gate-level Verilog')
       // Crisp code card with enlarged netlist text and clean Verilog indentation
       d.box(46,154,808,162,'#0b1623','#3c5978',14,2.5)
       d.text('Gate-level Verilog (IHP 130 nm)',78,180,22,k.muted,'left',600)
       for(let j=0;j<3;j++)d.text(net[j].trim(),j===0?78:124,220+38*j,32,k.green,'left',600)
       // Enlarged NAND gate with explicit A, B, Y labels and inversion bubble
       d.text('A',100,406,36,a?k.one:k.light,'center',700)
       d.text('B',100,506,36,flag?k.one:k.light,'center',700)
       bit(d,168,406,a,62);bit(d,168,506,flag,62)
       d.line(199,406,318,406,a?k.one:dimWire,6)
       d.line(199,506,318,506,flag?k.one:dimWire,6)
       d.box(318,366,228,180,'#162a3e',k.accent,42,3.5)
       d.text('NAND',432,444,48,k.light,'center',700)
       d.text('NOT-AND',432,494,24,k.muted,'center',600)
       d.dot(558,456,13,'#162a3e',k.accent,4)
       d.line(571,456,698,456,y?k.one:dimWire,6)
       bit(d,734,456,y,66)
       d.text('Y',806,456,36,y?k.one:k.light,'center',700)
       foot(d,'Only two high inputs (A = 1, B = 1) pull output Y low',k.accent)
     }else if(i<6){
       title(d,['Find space','Make a path','Check the gaps'][i-3],'Practice layout · viewed from above')
       const x=i===3?107+q*480:i===5?128+q*150:138
       for(let j=0;j<5;j++)d.line(65,177+j*92,831,177+j*92,'#5e7490',2.5)
       for(let j=0;j<4;j++)for(let a=0;a<7;a++)if(j!==1&&j!==2||a>=3&&a<5)
         d.box(81+a*107,185+j*92,96,74,'#243951','#4f6b8c',6,2)
       d.box(x,279,93,70,'#24796e',k.green,8,3);d.text('A',x+46,314,36,k.light,'center',700)
       d.box(696,371,93,70,'#953d69',k.pink,8,3);d.text('B',742,406,36,k.light,'center',700)
       const y=i===4?216-q*65:223
       path(d,[x+46,314,x+46,y,742,y,742,406],k.copper,p,10)
       d.dot(742,y,13,k.clock,'#09131d',2)
       if(i===4)d.text('Via',784,y,24,k.clock,'left',700)
       if(i===5&&x+93>367){
         d.line(x+93,279,402,279,'#ff6b6b',4)
         d.text('Too close!',(x+93+402)/2,262,23,'#ff8a8a','center',700)
       }
       foot(d,i===3&&x+93>402&&x<606?'Overlap · slide gate A clear':i===5&&x+93>367?'Gap too small · move A left':'Copper route · '+Math.round(Math.abs(696-x)+720-2*y)+' drawing units',k.accent)
     }else if(i===6&&!layout.root.visible){
       const z=1+42*Math.pow(q/.73,4),w=830*z,h=305*z
       const viewUm=Math.max(10,Math.round(854.4/z))
       d.save();d.beginPath();d.roundRect(42,132,816,408,12);d.clip()
       d.drawImage(image,450-w*(.5-.395*smooth(q*4)),336-h*(.5-.313*smooth(q*4)),w,h)
       d.dot(450-w*.395*(1-smooth(q*4)),336-h*.313*(1-smooth(q*4)),18,null,k.clock,5);d.restore()
       d.box(42,132,816,408,null,'#4a6788',12,2.5)
       d.text('Borg project area · TinyQV',450,56,38,k.light,'center',700)
       // Live scale readout pill
       d.box(212,84,476,36,'#0b1623e6','#4a6788',18,1.5)
       d.text('Scale: '+viewUm+' µm wide   ·   '+z.toFixed(1)+'× zoom',450,102,23,k.clock,'center',700)
       foot(d,'854.4 × 313.74 µm · real Tiny Tapeout GDS mask layout',k.accent)
       f.unit(viewUm+' µm wide')
     }else if(i===6||i===7){
       const v=i===6?0:q
       const ceiling=Math.min(+select.value,i===6?3:13)
       layout.spread(v,ceiling)
       // Generous framing so Borg 3D stack never clips viewport edges, top pill, or mobile rail
       layout.root.scale.setScalar(mobile?.68:.92)
       const dist=mobile?24.5+v*4.8:20.6+v*3.8
       const targetY=v*1.48-(mobile?.35:.08)
       view(camera,mobile,orbit,12+v*16,74-v*45,dist,targetY)
       f.unit('8 × 6 µm · live 3D')
       check.textContent='Same gate type · layer heights enlarged'
       // Top title + live scale/layer readout
       d.text('NAND neighborhood · Borg',450,46,34,k.accent,'center',700)
       const topLabel=ceiling>=13?'All 14 GDS layers':ceiling>=7?'Up to Metal 3':ceiling>=3?'Up to Metal 1':'Active & Gate'
       const liftTag=i===7?' · lift '+Math.round(v*100)+'%':' · 8 × 6 µm die window'
       d.box(176,74,548,36,'#091420e6','#3c5a7a',18,1.5)
       d.text(topLabel+liftTag,450,92,22,k.light,'center',600)
       // Clean framed minimap at bottom-left + color key at bottom-right
       d.box(38,546,198,90,'#091420e8','#446384',10,2)
       d.drawImage(image,46,554,182,66);d.dot(66,568,7,null,k.clock,3)
       d.text('Location in Borg',137,628,17,k.muted,'center',600)
       const key=[['Active','#45c89e'],['Gate','#c84a2d'],['Vias','#ffd68e'],['Metal','#e59854']]
       for(let j=0;j<4;j++){
         const kx=260+j*150
         d.box(kx,586,140,42,'#091420e6','#314a66',10,1.5)
         d.box(kx+10,597,20,20,key[j][1],'#ffffff44',5,1)
         d.text(key[j][0],kx+38,607,21,k.light,'left',600)
       }
     }else if(i===17){
       stack.update(q*1.8)
       view(camera,mobile,orbit,23,27,mobile?10.2:9.0,.52)
       drawProcessWheel(d,p)
       f.unit('Example stack')
     }else{
       const tall=i===10||i===11||i===13||i===14
       const dist=tall?(mobile?11.5:10.0):(mobile?10.6:9.3)
       const ty=tall?.24:i===8?.06:.02
       view(camera,mobile,orbit,26-20*p,i===18?54:27,dist,ty)
       drawFabOverlay(d,i)
       f.unit(i<10||i===18?'300 mm wafer':i>=19?'Package · enlarged':'Cross-section')
     }
   }
 })
 api.hybrid=true
 return api
}
