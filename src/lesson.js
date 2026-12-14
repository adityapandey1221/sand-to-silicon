import {rows,weighted,context,attention,scores,weights,probabilities,draw,tickets} from './example.js'
import {ramp} from './stage.js'

// A 640 × 408 drawing surface. All motion is a function of local time,
// including the example draw, so rewinding restores the same evidence.
const ice='#87f2ff',gold='#ffbd7c',white='#f3f9ff',muted='#b0c2d7',line='#516c85'
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const text=(x,y,s,size=23,c=white,w=520)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${c}" font-weight="${w}">${s}</text>`
const rect=(x,y,w,h,stroke=line,fill='url(#slab)',r=13)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`
const path=(d,c=line,w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
const dot=(x,y,r,c=ice)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const lamp=(x,y,c=ice)=>dot(x,y,15,c+'28')+dot(x,y,7,c)+dot(x,y,3,white)
const label=(x,y,s,c=muted)=>text(x,y,s,21,c)
const box=(x,y,s,c=ice,width=152)=>rect(x-width/2,y-34,width,68,c)+text(x,y+10,s,30,c)
const defs=`<defs><linearGradient id="slab" x2="0.18" y2="1">
<stop stop-color="#28445b"/><stop offset="1" stop-color="#0c1827"/></linearGradient></defs>`
const pieces=['A','␣grain','␣of','␣sand']
function network(p,back){
 const c=back?gold:ice,x=back?471-306*p:165+306*p
 return text(320,57,back?'“ sand”':'“A grain of…”',38,c)+
 rect(24,142,139,102,muted)+rect(35,153,117,72,line,'#09131e',4)+
 path('M12 251H175L165 259H22Z',muted,3)+
 text(94,201,back?'sand':'Send ↑',24,c)+
 repeat(3,i=>rect(473,132+45*i,143,40,line,'url(#slab)',7)+dot(595,152+45*i,4,c)+repeat(6,j=>path(`M${488+j*9} ${146+45*i}v12`,muted,3)))+
 repeat(3,i=>path(`M166 ${174+i*24}H468`,line))+
 repeat(3,i=>rect(171+270*((p+(i+1)*.27)%1),167+i*24,20,13,line,'#2c4b61',3))+
 path('M166 198H468',c,2)+rect(x-19,187,38,22,c,c,4)+
 label(94,307,'Browser')+label(545,307,'Servers')+label(319,150,back?'← Reply':'Packets →',c)+
 path('M135 358H505')+rect(199,334,242,47,line,'#0c1b29',24)+text(320,365,'Encrypted link',22,white)
}
function tokens(kind,p){
 const row=kind==='rows',mix=kind==='attention'
 if(mix){
   return label(149,40,'Values')+label(473,40,'Contribution')+repeat(3,i=>{
     const y=100+81*i,c=i===1?gold:ice
     return text(67,y+8,pieces[i],22,c)+text(188,y+8,'['+rows[i].join(', ')+']',26)+
       text(313,y+8,'× '+(attention[i]*100)+'%',25,c)+
       appear(p,i*.18,box(482,y,'['+weighted[i].join(', ')+']',c,155))
   })+path('M390 310H577')+text(380,270,'+',24)+
   label(225,366,'Clues mixed together')+appear(p,.7,box(482,358,'['+context.join(', ')+']',gold,155))
 }
 return text(320,46,'A grain of',36)+repeat(3,i=>{
   const x=126+i*194,c=i===1?gold:ice
   let s=box(x,126,pieces[i],c)
   s+=path(`M${x} 164v42`,line)+lamp(x,165+p*40,c)+appear(row?1:p,i*.25,text(x,244,'ID '+i,27,c))
   if(row)s+=appear(p,i*.25,repeat(2,j=>rect(x-66+j*68,269,64,58,c,'#102334',6)+text(x-32+j*68,307,rows[i][j],26)))
   return s
 })+(row?label(320,375,'Two values per piece'):label(320,332,'␣ marks a space before the word'))
}
function appear(p,start,body){
 const opacity=ramp(start,start+.24,p)
 return `<g opacity="${opacity}" transform="translate(0 ${12*(1-opacity)})">${body}</g>`
}
function inverter(high){
 const top=high?line:ice,bottom=high?gold:line
 return label(317,31,'High voltage',ice)+label(317,398,'Low voltage',gold)+
 path('M317 53V82M317 151V258M317 327V359',muted,4)+
 path('M281 53H353',ice,5)+path('M281 359H353',gold,5)+
 path('M317 205H462',high?gold:ice,5)+
 path('M170 205H215V118H255M215 205V292H255',high?ice:gold,3)+
 repeat(2,i=>{
   const y=82+176*i,on=high?i===1:i===0,c=i?bottom:top
   return path(`M317 ${y+69}l${on?0:48} -69`,c,6)+dot(317,y,8,c)+dot(317,y+69,8,c)+
   text(425,y+44,on?'Closed':'Open',22,on?c:muted)
 })+label(98,139,'Input')+box(98,205,high?'1':'0',high?ice:gold,133)+
 label(537,139,'Output')+box(537,205,high?'0':'1',high?gold:ice,133)+lamp(317,205,high?gold:ice)
}
function addition(p){
 const a=Number(p>=.18),b=Number(p>=.52)
 const carry=a&b,sum=a^b
 return label(305,34,'Carry only when both switches close')+
   path('M85 89H173M248 89H355M430 89H495',ice,4)+
   repeat(2,i=>{
      const x=173+182*i,k=i?b:a
      return dot(x,89,7,ice)+dot(x+75,89,7,ice)+path(`M${x} 89l${60+15*k} ${-34+34*k}`,ice,5)+text(x+37,132,k===1?'1':'0',22,ice)
   })+dot(509,89,12,carry?gold:line)+text(564,97,carry?'1':'0',25,carry?gold:muted)+
   path('M78 164H555')+
   text(318,220,a+' + '+b,37)+appear(p,.52,path('M310 238Q256 236 222 278M222 255V278H246',gold,3))+
   box(212,317,carry,gold)+box(416,317,sum,ice)+
   label(212,392,'Twos · carry',gold)+label(416,392,'Ones',ice)
}
function multiply(p){
 return label(116,79,'Our mix',ice)+label(116,185,'Weights',gold)+
 repeat(2,i=>{
   const x=281+206*i,w=weights[3][i]
   return box(x,72,context[i])+text(x,133,'×',26,muted)+box(x,179,w.toFixed(2),gold)+
   path(`M${x} 218V253`)+lamp(x,218+35*p)+appear(p,i*.16,text(x,294,(context[i]*w).toFixed(2),33,white))
 })+text(384,292,'+',32)+path('M194 322H570')+label(116,377,'“ sand”',gold)+
 appear(p,.64,text(384,381,'Score ≈ '+scores[3].toFixed(2),36,gold))
}
function chances(p,pick){
 if(!pick)return label(70,42,'Piece')+label(184,42,'Score')+label(291,42,'Shares')+label(461,42,'Chance')+
   repeat(4,i=>{
     const y=100+78*i,c=i===3?gold:ice,w=172*probabilities[i]
     return text(70,y+9,pieces[i],25,c)+text(184,y+9,i===3?'≈ 1.61':'0',23)+text(291,y+9,i===3?5:1,25,c)+rect(352,y-10,172,20,'none','#233547',5)+
       appear(p,.08*i,rect(352,y-10,w,20,'none',c,5)+text(576,y+9,(probabilities[i]*100).toFixed(1)+'%',23,c))
   })+appear(p,.69,label(406,399,'8 shares = 100%'))
 return text(320,49,'8 equally likely tickets',29)+repeat(tickets.length,i=>{
   const x=50+(i%4)*140,y=82+Math.floor(i/4)*106,chosen=i===(p>=.75?draw:Math.floor(p*18)%8)
   return rect(x,y,120,86,chosen?gold:line,chosen?'#55331c':'url(#slab)',10)+
   text(x+60,y+52,pieces[tickets[i]],24,i<3?muted:gold)
 })+appear(p,.75,path('M250 284V310H320V330',gold,3)+lamp(320,310,gold)+text(320,374,'ID 3  →  “ sand”',32,gold))
}
export function diagram(kind,elapsed){
 const p=ramp(0,6,elapsed)
 let body
 switch(kind){
   case 'send':case 'return':body=network(p,kind==='return');break
   case 'tokens':case 'rows':case 'attention':body=tokens(kind,p);break
   case 'bit':body=inverter(elapsed>=7);break
   case 'add':body=addition(p);break
   case 'multiply':body=multiply(p);break
   case 'odds':case 'pick':body=chances(p,kind==='pick');break
 }
 return defs+body
}
