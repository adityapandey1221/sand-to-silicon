import {diagram,ink} from './diagram.js'
import {route} from './route.js'
import {ramp,mix} from '../stage.js'
import {replays} from './parisMath.js'

const prompt=replays.France.question.map(x=>x.text).join('')
const targets=[0,.63,1.45,4,5,0]
const labels=['Model size','Send the bits','Follow the pulse','Open the roof','Inspect memory','Return the reply']
const notes=['Memory needed','Phone → Wi-Fi box','Light inside glass','Cold aisle · blue    Warm aisle · orange','Weights ready','A stream of reply pieces']
export function create(ctx){
 const travel=route(ctx.scene,ctx.camera,false)
 let range,label,button
 const api=diagram(ctx,{
   html:'<label><span></span><input type="range" min="0" max="100"></label><button>Hide weights</button>',
   setup(root,s,redraw){
     range=root.querySelector('input');label=root.querySelector('span');button=root.querySelector('button')
     range.oninput=()=>{s.q=+range.value/100;redraw()}
     button.onclick=()=>{s.stored=!s.stored;redraw()}
   },
   reset(s){s.i=-1;s.stored=true},
   draw(d,s,f){
     const {i,p}=f
     if(s.i!==i){s.q=null;s.i=i;label.textContent=labels[i];button.hidden=i!==4}
     const q=s.q??ramp(.06,.94,p)
     if(s.q==null)range.value=Math.round(q*100)
     const depth=mix(targets[i-1]||0,targets[i],q)
     const info=travel(f,depth,prompt,i===5&&q>.95?replays.France.reply:'',0,1,s.stored)
     f.unit(info.unit)
     if(i===0){
       d.box(125,526,650,118,'#09131df5','#29415a')
       d.text('Example · '+Math.round(4+q*36)+' GB of weights',450,559,33,ink.light)
       d.box(175,598,550,17,'#38485e',null,6)
       d.box(175,598,550*(.10+.90*q),17,ink.one,null,6)
       d.line(285,580,285,630,ink.light,4)
       d.text('Phone memory · 8 GB',450,31,30,ink.muted)
     }else if(i===1){
       for(let j=0;j<3;j++){
         d.beginPath();d.arc(544,311,76+j*50+q*28,-.75,.75);d.strokeStyle=ink.electron;d.lineWidth=4;d.stroke()
       }
       d.box(745,264,112,91,'#202b3b',ink.blue)
       d.text('Wi-Fi',801,309,29)
     }else if(i===2){
       d.dot(653,221,139,'#14364b88','#58a3d7',3)
       for(let j=0;j<3;j++){d.beginPath();d.ellipse(653,221,32+j*39,139,0,0,Math.PI*2);d.strokeStyle='#6592b8';d.lineWidth=2;d.stroke()}
       d.beginPath();d.moveTo(545,268);d.quadraticCurveTo(663,19,775,219);d.strokeStyle=ink.one;d.lineWidth=5;d.stroke()
     }else if(i===4){
       button.textContent=s.stored?'Hide weights':'Restore weights'
     }
     if(i>0){
       d.box(90,565,720,72,'#081422ef','#2b4259',18)
       d.text(i===4&&!s.stored?'No weights · nothing to run':i===3?depth>3.45?'One server · eight GPUs':depth>2.55?'A rack holds rows of servers':'One building · many racks':notes[i],450,603,30,ink.light)
     }
   }
 })
 api.hybrid=true
 return api
}
