import {diagram,ink} from './diagram.js'
import {route} from './route.js'
import {ramp,mix} from '../stage.js'
import {replays,slots,rows,showPiece,vocabulary} from './parisMath.js'
import {bit,add} from './circuit-study.js'

const names=['France','Germany']
const levels=[0,1,2,3,4,5,6,7,8,9,10,7.7,6.5,5.3,4,2,0,0]
const places=['The question','Radio → glass fiber','Data center','Rack','Server','GPU memory','Chip','Tensor core','Adder','Logic gate','Transistor','Register','Token lookup','Attention','One token at a time','City scores','Your screen','Quartz']
const recalls=['01   The frozen chat','03   One byte','17   Glass carries light','17   Rows of computers','13   Seven pieces','15   Training has finished','11   From wafer to chip','14   Multiply and add','08   Four-bit example · GPU circuits differ','07   Example circuit · NAND then NOT','06   Gate voltage','09   Our eight-bit register','13   Tokens   /   16a   Embeddings','16a   One attention layer','16b   Keep adding pieces','16b   Scores become chances','17   The trip home','01   The same grain']
const lampBits=[0,1,0,1,0,1,1,1]
const math=add(5,3)
const cities=[slots.paris,slots.berlin,slots.rome]
const ordered=[...cities,...vocabulary.map((_,i)=>i).filter(i=>!cities.includes(i))]
const examples=names.map(country=>{
 const r=replays[country],pieces=r.question.map(showPiece),city=r.steps[5]
 const phrases=['']
 for(const step of r.steps)phrases.push(phrases.at(-1)+step.pick.text)
 let subtotal=0
 const edges=city.chances.map(v=>subtotal+=v)
 return {r,pieces,phrases,city,edges,question:r.question.map(t=>t.text).join(''),
  share:city.chances.map(v=>(100*v).toFixed(1)+'%'),labels:vocabulary.map(showPiece)}
})
function strip(d,ex,y,ids,active){
 for(let j=0;j<7;j++){
   const x=39+j*118,hot=active===j||active===-2&&(j===3||j===5)
   const c=hot?ink.accent:ink.light
   d.box(x,y,113,ids?101:55,hot?'#402d1d':'#152739',hot?c:'#426080',11)
   d.text(ex.pieces[j],x+56,y+27,25,c)
   if(ids)d.text(ex.r.question[j].id,x+56,y+72,28,ink.electron)
 }
}
function ribbon(d,text,y=585,color=ink.light){
 d.box(50,y-38,800,76,'#07121bf5','#374f65',16)
 d.text(text,450,y,32,color)
}
function hardware(d,i,q,ex){
 if(i===1){
   for(let j=0;j<8;j++)bit(d,226+j*64,542,lampBits[j],50)
   d.text('“W” before encryption',450,610,28,ink.light)
 }else if(i===2)ribbon(d,'Blue aisle brings cool air in',590,ink.blue)
 else if(i===3)ribbon(d,'One tray slides out of the rack')
 else if(i===4)strip(d,ex,552,false,Math.floor(7*q))
 else if(i===5)ribbon(d,'The weights stay put as the question arrives')
 else if(i===6)ribbon(d,'Many blocks can work at once')
 else if(i===7){
   const a=ex.r.steps[0].attention
   ribbon(d,'France     '+a.piles[5]+' / '+a.total+'  ×  '+a.values[5][1]+'  =  '+(a.piles[5]*a.values[5][1])+' / '+a.total,580,ink.accent)
 }else if(i===8){
   const count=Math.floor(q*4.99)
   d.box(98,453,704,201,'#07121bfd','#385575')
   for(let j=0;j<4;j++){
     const x=675-j*149
     d.text((5>>j&1)+' + '+(3>>j&1),x,494,30)
     bit(d,x,552,j<count?math.sum[j]:null,54)
     if(j<3&&count>j){d.arrow(x-40,554,x-99,554,ink.one,5);d.text('C'+(j+1),x-72,598,27,ink.one)}
   }
   d.text(count===4?'5 + 3 = 8':'Carry moves left',451,629,27,ink.light)
 }else if(i===9)ribbon(d,'1 and 1   →   NAND gives 0   →   NOT gives 1')
 else if(i===10)ribbon(d,'Gate above source · drain positive · dots drift',593,ink.electron)
 else if(i===11){
   d.box(116,486,668,137,'#091320ee','#374f65')
   for(let j=0;j<8;j++)bit(d,207+j*69,532,(5+3)>>(7-j)&1)
   d.text('Clock rises · the register keeps eight',450,592,30)
 }
}
function lookup(d,ex,q){
 const j=Math.min(6,Math.floor(7*q)),v=rows[vocabulary.indexOf(ex.r.question[j])]
 d.box(18,118,864,457,'#07121bf5','#3a506b',20)
 d.text('Seven IDs → seven learned rows',450,169,38)
 strip(d,ex,228,true,j)
 d.arrow(94+118*j,348,450,420,ink.accent,5)
 d.text(ex.pieces[j]+'   →   ['+v.value.join(' , ')+']',450,462,42,ink.accent)
 d.text('Value part of the teaching row',450,529,29,ink.muted)
}
function attend(d,ex,q){
 const a=ex.r.steps[0].attention
 d.box(18,104,864,482,'#07121bf5','#3a506b',21)
 d.text('Which clues reach the question mark?',450,153,34)
 for(let j=0;j<6;j++){
   const x=95+j*118
   d.beginPath();d.moveTo(803,342);d.quadraticCurveTo((803+x)/2,80+j*38,x,342)
   d.strokeStyle=j===5?ink.electron:j===3?ink.accent:'#607997';d.lineWidth=a.weights[j]*38;d.stroke()
 }
 strip(d,ex,332,false,-2)
 for(let j=0;j<7;j++)d.text(a.piles[j]+' / '+a.total,95+j*118,421,27,j===5?ink.electron:ink.light)
 d.text('One layer mixes the clues',450,483,32,ink.accent)
 d.text('Real models pass the result through more layers.',450,539,28,ink.muted)
}
function choose(d,ex,q,draw){
 const {city}=ex,choice=draw==null?city.winner:ex.edges.findIndex(edge=>draw<edge)
 d.box(25,82,850,557,'#091522fa','#425975',24)
 d.text('Clues   [ '+city.attention.mix.join(' , ')+' ]',450,126,37)
 d.text('Next piece',88,190,27,ink.muted,'left')
 d.text('Score',335,190,27,ink.muted)
 d.text('Chance after softmax',610,190,27,ink.muted)
 for(let j=0;j<3;j++){
   const index=ordered[j],y=250+j*66,c=choice===index?ink.one:ink.blue
   d.text(vocabulary[index].text.trim(),85,y,33,c,'left')
   d.text(city.scores[index],335,y,33,c)
   d.box(420,y-14,265,28,'#22364d',null,6)
   d.box(420,y-14,265*city.chances[index]*ramp(0,.48,q),28,c,null,6)
   d.text(ex.share[index],771,y,31,c)
 }
 for(let j=3;j<14;j++){
   const index=ordered[j],x=112+67*(j-3)
   d.box(x,442,47,52,'#20354a',null,6)
   d.box(x,494-520*city.chances[index],47,520*city.chances[index],index===choice?ink.one:ink.blue,null,4)
 }
 d.text('11 other pieces · score 0 · '+ex.share[ordered[3]]+' each',450,526,27,ink.muted)
 d.text((draw==null?'Top pick':'Sample')+'   →   '+ex.labels[choice].replace('␠',''),450,590,37,ink.accent)
}
export function create(ctx){
 const travel=route(ctx.scene,ctx.camera,true)
 const caption=document.querySelector('#caption')
 let reveal,swap,trySample,sample,reply,output
 const api=diagram(ctx,{
   html:'<button data-reveal>Reveal</button><button data-country>Try Germany</button><button data-sample>Try sampling</button><label>Draw<input type="range" aria-label="Sample from chances" min="0" max="999" value="500"></label><output></output><span id="reply" class="spoken" aria-live="polite"></span>',
   setup(root,s,redraw){
     reveal=root.querySelector('[data-reveal]');swap=root.querySelector('[data-country]')
     trySample=root.querySelector('[data-sample]');sample=root.querySelector('input')
     output=root.querySelector('output');reply=root.querySelector('#reply')
     reveal.onclick=()=>{s.manual=!s.manual;redraw()}
     swap.onclick=()=>{s.index=1-s.index;redraw()}
     trySample.onclick=()=>{s.sample=s.sample==null ? .5 : null;sample.value=500;redraw()}
     sample.oninput=()=>{s.sample=+sample.value/1000;redraw()}
   },
   reset(s){s.i=-1;s.index=0;s.sample=null;s.manual=false},
   draw(d,s,f){
     const {i,p,beat}=f
     if(s.i!==i){s.i=i;s.manual=false;s.sample=null}
     const ex=examples[s.index],pause=!!beat.predict&&p<.26&&!s.manual
     const q=s.manual?1:ramp(i ? .26 : .08,.90,p)
     const depth=i?mix(levels[i-1],levels[i],q):0
     const end=i===17?q:0
     const arrived=i===17?7:i===16?5+Math.min(2,Math.floor(q*2.4)):i===15?5:i===14?Math.min(5,Math.floor(q*5.9)):0
     const words=ex.phrases[arrived]
     const info=travel(f,depth,ex.question,words,end,i===0?ramp(.12,.36,p):1)
     f.unit(info.unit)
     if(f.snapshot)return
     if(reply.textContent!==words)reply.textContent=words
     const shown=pause?beat.predict:i===16&&arrived===7?'Your phone shows the reply, “'+ex.r.reply+'”':i===16?'Light carries bits back. The phone turns them into letters.':s.index?beat.caption.replaceAll('France','Germany').replaceAll('Paris','Berlin'):beat.caption
     if(caption.textContent!==shown)caption.textContent=shown
     reveal.hidden=!i||p>=.26
     reveal.textContent=s.manual?'Predict again':'Reveal'
     swap.hidden=i!==15||pause
     swap.textContent=s.index?'Try France':'Try Germany'
     trySample.hidden=i!==15||pause
     trySample.textContent=s.sample==null?'Try sampling':'Use top pick'
     sample.parentElement.hidden=s.sample==null
     const hint=pause?'Pause and predict · scroll to reveal':s.sample!=null?'Sampling draws by chance. Our replay uses the top pick.':recalls[i]
     if(output.textContent!==hint)output.textContent=hint
     if(pause||i===0||i===17)return
     if(i<12){
       d.text(places[i],450,65,38,ink.light)
       hardware(d,i,q,ex)
     }else if(i===12)lookup(d,ex,q)
     else if(i===13)attend(d,ex,q)
     else if(i===14){
       ribbon(d,words||'Choose the first token',517,ink.accent)
       ribbon(d,arrived<4?'The first three picks use fixed rules.':'The country clue raises the score for '+ex.r.country+'.',610)
     }else if(i===15)choose(d,ex,q,s.sample)
   }
 })
 api.hybrid=true
 return api
}
