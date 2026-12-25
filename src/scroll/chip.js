import * as T from 'three'
import {diagram,ink as k} from './diagram.js'
import {title,foot,word,path,bit,smooth} from './circuit-study.js'
import {buildBorg,net} from './borg.js'
import {view} from './material-study.js'
import {metal} from '../metal.js'
import {material,mesh,group} from '../stage.js'
import url from './borg.webp'
const tours=['Input A','Input A','Pin A','Gate position','Routing detour','Test gap','Magnification','Layer spacing','Open the carrier','Spin coat','Move the mask','Follow the light','Develop','Etch depth','Implant mask','Line up gate','Polish','Lift layers','Select a die','Lift bond wires','Trace power']
const cycle=['Coat','Expose','Develop','Etch','Fill','Polish']
const fab=['Cleanroom · later','Spin · minutes later','Expose · next tool','Extreme ultraviolet · other process','Developer · later','Etch · next tool','Add atoms · new mask','Build a switch · many steps later','Metal · later','Repeat · many days later','Test and cut · later','Wire bonding · later','Solder and cool · later']
const colors=[0x244364,0xb84328,0xebe0c7,0x66c6a1,0xeda162,0x5288b8,0x9b73f8,0x285e4e,0x6d7c89]
function factory(scene){
 const root=group(scene)
 const cube=new T.BoxGeometry(),disc=new T.CylinderGeometry(1,1,1,96)
 const mats=colors.map((c,i)=>material(c,i===4?.85:.36,.32))
 const pool=Array.from({length:140},()=>mesh(root,cube,mats[0],''))
 let cursor=0
 function part(m,x,y,z,w,h,l,geo=cube){
   const o=pool[cursor++]
   o.visible=true;o.material=mats[m];o.geometry=geo;o.position.set(x,y,z);o.scale.set(w,h,l);o.rotation.set(0,0,0)
   return o
 }
 return function draw(i,q,p){
   cursor=0
   root.visible=i>=8&&i!==17
   if(!root.visible)return
   if(i===8){
     part(8,0,-.7,0,3.65,.12,2.55)
     for(let j=0;j<8;j++)part(5,0,-.52+.15*j,0,1.14,.05,1.14,disc)
     for(const a of [-1,1])part(4,a*(1.18+.52*q),.13,0,.09,1.63,2.16)
     part(2,0,1+q*.28,0,2.55,.12,2.3)
   }else if(i===9){
     part(0,0,-.16,0,1.65,.28,1.65,disc)
     part(2,0,0,0,1.65,.055,1.65,disc)
     part(3,0,.065,0,.06+q*1.58,.062,.06+q*1.58,disc)
     part(8,0,1.09,0,.14,.65,.14,disc)
     part(3,0,.46,0,.043,.66,.043,disc)
     part(2,Math.sin(q*34)*1.63,0,Math.cos(q*34)*1.63,.12,.08,.12)
   }else if(i>=10&&i<=16){
     part(0,0,-.48,0,3.65,.53,2.2)
     const shift=i===10||i===14||i===15?(q-.5)*1.3:0
     if(i<=13){
       for(const a of [-1,1]){
         const w=1.47-a*shift,x=a*(1.82-w/2)
         part(2,x,-.09,0,w,.24,2.19)
         if(i!==11)part(3,x,.13,0,w,.2,2.18)
         if(i===10)part(8,x,1.28,0,w,.09,2.22)
       }
       part(2,shift,-.09-(i===13?q*.118:0),0,.7,.24*(i===13?1-q:1)+.001,2.19)
       if(i!==13)part(i===10||i===12?5:3,shift,.13,0,.7,.2*(i===12?1-q:1)+.001,2.19)
       if(i===10||i===13)for(let j=0;j<9;j++)part(i===10?6:1,shift+.22*(j%3-1),.86,(Math.floor(j/3)-1)*.66,.026,1.35,.025)
       if(i===11){
         const pts=[[-1.56,1.35],[-.72,.65],[.58,1.52],[1.5,.89],[.1,.25]]
         for(let j=1;j<5;j++){
           const [x,y]=pts[j-1],[u,v]=pts[j]
           part(8,u,v,0,.57,.085,.36).rotation.z=j===4?0:.22
           if(q*4>=j-1)part(6,(x+u)/2,(y+v)/2,0,Math.hypot(u-x,v-y),.041,.055).rotation.z=Math.atan2(v-y,u-x)
         }
       }
     }else{
       for(const a of [-1,1]){
         part(3,a*1.1,-.18,0,1.03,.19,2.17)
         if(i===14){
           part(8,a*1.69+shift,.86,0,.86,.09,2.17)
           for(let j=0;j<15;j++)part(4,a*.88+shift+.13*(j%4),1.25-((p*3+j*.19)%1)*1.34,(j%5-2)*.43,.048,.054,.05)
         }else{
           part(4,a*1.11,.28,0,.31,.81,.42)
           if(i===16)part(4,a*1.11,.72,0,.45,.16,2.13)
         }
       }
       if(i>=15){
         part(2,shift,-.045,0,.98,.085,2.16)
         part(1,shift,.25,0,.95,.5,2.14)
       }
       if(i===16)part(8,-2.4+4.8*q,1.03,0,.64,.35,1.25,disc)
     }
   }else if(i===18){
     part(8,0,-.21,0,1.9,.15,1.9,disc)
     for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){
       if(a*a+b*b>19)continue
       const on=a===Math.round(q*6)-3&&b===0
       part(on?4:0,a*.38,on?.62:0,b*.38,.36,.15,.36)
     }
     part(2,-1.71+p*3.42,.16,0,.025,.22,3.1)
   }else{
     if(i===20){
       part(7,0,-.66,0,4.5,.15,3.4)
       for(let j=0;j<10;j++)part(4,0,-.57,(j-4.5)*.29,4.35,.016,.047)
     }
     part(0,0,-.25,0,2.55,.47,2.21)
     part(5,0,.06,0,1.41,.15,1.61)
     for(let j=0;j<10;j++)for(const a of [-1,1]){
       const z=(j-4.5)*.193
       part(4,a*1.43,-.4,z,.38,.13,.084)
       for(let h=0;h<2;h++)part(4,a*(.78+.36*h),.175,z,.47,.026,.029).rotation.z=a*(h?-1:1)*(.25+.48*q)
     }
     if(i===20)part(8,0,.33+(1-p)*.47,0,2.55,.6,2.21)
   }
   for(let j=cursor;j<pool.length;j++)pool[j].visible=false
 }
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
       title(d,'Inside Borg · TinyQV','The rule for each four-bit chunk')
       d.box(31,167,838,83,'#0b1623','#304356')
       d.text('val sum = a_for_add + b_for_add + cy_in.asUInt',450,209,30,k.green)
       const a=Math.round(q*15),b=3,total=a+b+flag
       word(d,130,341,a);word(d,528,341,b)
       d.text('+',416,341,50);d.text('+ '+flag,814,341,34,k.clock)
       d.arrow(450,396,450,456,k.accent)
       word(d,326,507,total,5)
       foot(d,a+' + '+b+' + '+flag+' = '+total+'   ·   left bit carries out')
     }else if(i===2){
       const a=+(q>.5),y=1-(a&flag)
       extra.textContent='Pin B · '+flag
       title(d,'Control example · NAND','From the submitted gate-level Verilog')
       for(let j=0;j<3;j++)d.text(net[j],135,217+45*j,32,k.green,'left')
       bit(d,193,417,a);bit(d,193,511,flag)
       d.line(220,417,344,417,k.copper);d.line(220,511,344,511,k.copper)
       d.box(344,382,215,165,'#182d41',k.accent,40)
       d.text('NAND',453,463,42);d.line(559,463,685,463,k.copper);bit(d,710,463,y)
       foot(d,'Only two high inputs pull the output low')
     }else if(i<6){
       title(d,['Find space','Make a path','Check the gaps'][i-3],'Practice layout · viewed from above')
       const x=i===3?107+q*480:i===5?128+q*150:138
       for(let j=0;j<5;j++)d.line(65,177+j*92,831,177+j*92,'#52647a')
       for(let j=0;j<4;j++)for(let a=0;a<7;a++)if(j!==1&&j!==2||a>=3&&a<5)
         d.box(81+a*107,185+j*92,96,74,'#243951','#486180',6)
       d.box(x,279,93,70,'#24796e',k.green,7);d.text('A',x+46,314)
       d.box(696,371,93,70,'#953d69',k.pink,7);d.text('B',742,406)
       const y=i===4?216-q*65:223
       path(d,[x+46,314,x+46,y,742,y,742,406],k.copper,p,9)
       d.dot(742,y,11,k.clock)
       foot(d,i===3&&x+93>402&&x<606?'Overlap · slide it clear':i===5&&x+93>367?'Gap too small · move A left':'Copper route · '+Math.round(Math.abs(696-x)+720-2*y)+' drawing units')
     }else if(i===6&&!layout.root.visible){
       const z=1+42*Math.pow(q/.73,4),w=830*z,h=305*z
       
       d.save();d.beginPath();d.roundRect(35,126,830,419,11);d.clip()
       d.drawImage(image,450-w*(.5-.395*smooth(q*4)),340-h*(.5-.313*smooth(q*4)),w,h)
       d.dot(450-w*.395*(1-smooth(q*4)),340-h*.313*(1-smooth(q*4)),18,null,k.clock,5);d.restore()
       d.text('Borg project area',450,75,40);foot(d,'854.4 × 313.74 µm · real mask layout')
       f.unit('Plan view')
     }else if(i===6||i===7){
       const v=i===6?0:q
       layout.spread(v,Math.min(+select.value,i===6?3:13))
       mobile&&layout.root.scale.setScalar(.86);if(!mobile)layout.root.scale.setScalar(1)
       view(camera,mobile,orbit,12+v*16,77-v*48,18+v*3,v*1.55)
       f.unit('8 µm wide')
       check.textContent='Same gate type · layer heights enlarged'
       d.text('NAND neighborhood · Borg',450,49,30,k.accent)
       d.drawImage(image,20,558,202,74);d.dot(41,572,7,null,k.clock,3)
     }else if(i===17){
       stack.update(q*1.8)
       view(camera,mobile,orbit,23,27,7.6,.5)
       const turn=p<.45?p/.45:p<.53?1:1+(p-.53)*5
       d.beginPath();d.ellipse(450,333,321,258,0,-Math.PI/2,turn*2*Math.PI-Math.PI/2);d.strokeStyle=k.accent;d.lineWidth=3;d.stroke()
       for(let j=0;j<6;j++){
         const a=Math.PI*j/3-Math.PI/2
         const x=450+321*Math.cos(a),y=333+258*Math.sin(a)
         const active=Math.floor(turn*6)%6===j
         d.box(x-90,y-27,180,54,'#0a1825',active?k.one:'#4e739a',24)
         d.text(cycle[j],x,y,28,active?k.one:k.light)
       }
       f.unit('Example stack')
     }else{
       view(camera,mobile,orbit,26-20*p,i===18?54:28,7.24,.24)
       d.text(['Wafer carrier','Resist on oxide','Light through a mask','Reflections · separate example','Open stripe','Cut through oxide','Add atoms','Align the gate','Copper and contacts','','One tested die','Fine gold wires','Power and return paths'][i-8],450,57,32,k.light)
       f.unit(i<10||i===18?'300 mm wafer':i>=19?'Package · enlarged':'Cross-section')
     }
   }
 })
 api.hybrid=true
 return api
}
