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
 return text(320,46,'A grain of',36)+repeat(3,i=>{
   const x=126+i*194,c=i===1?gold:ice
   let s=box(x,126,pieces[i],c)
   if(mix){
     const amount=i===1?50:25
     return s+label(x,203,amount+'%',c)+path(`M${x} 224Q${x} 266 320 290`,c,amount/5)+
       dot(x+(320-x)*p*p,224+84*p-18*p*p,amount/6,c)
   }
   s+=path(`M${x} 164v42`,line)+lamp(x,165+p*40,c)+text(x,244,'ID '+i,27,c)
   if(row){
     const values=[[2,0],[0,2],[2,0]][i]
     s+=repeat(2,j=>rect(x-66+j*68,269,64,58,c,'#102334',6)+text(x-32+j*68,307,values[j],26))
   }
   return s
 })+(mix?box(320,327,'Mixed clues',ice,236):row?label(320,375,'Two values per piece'):label(320,332,'␣ marks a space before the word'))
}
function processor(p){
 return repeat(20,i=>{
   const y=76+i*13.4,d=Math.abs(9.5-i)*6
   return path(`M18 ${y-d+60}H92L144 ${y}H496L548 ${y+d-60}H622`,i%4?line:ice,1.5)
 })+rect(145,24,350,354,line,'#122334',16)+rect(154,32,332,336,ice,'url(#slab)',12)+
 repeat(12,i=>repeat(12,j=>{
   const lit=(i+j+Math.floor(12*p))%5===0
   return rect(177+24*j,58+24*i,21,21,lit?ice:'#45718a',lit?'#419dad':'#133247',3)
 }))+rect(241,162,158,80,gold,'#091725',7)+text(320,215,'GPU',39,gold,630)+
 label(320,398,'Many calculations in parallel',muted)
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
 return label(214,54,'Twos')+label(410,54,'Ones')+path('M312 70V362')+
 text(410,128,'1',50)+text(410,201,'1',50)+text(106,201,'+',45)+path('M94 225H531',muted,3)+
 box(214,292,'1',gold)+box(410,292,'0',ice)+
 path('M393 249Q312 167 233 249M233 230V249H252',gold,3)+
 dot(393-160*p,249-164*p*(1-p),6,gold)+label(214,373,'Carry',gold)+label(410,373,'Sum',ice)
}
function multiply(p){
 return label(320,42,'Values from the text',ice)+
 repeat(2,i=>{
   const x=211+218*i
   return box(x,98,i?'1':'2')+text(x,163,'×',29,muted)+box(x,212,i?'2':'3',gold)+
   path(`M${x} 249V307`)+lamp(x,251+55*p)+text(x,349,i?'2':'6',37,white)
 })+label(526,169,'Weights ↓',gold)+text(320,349,'+',33)+text(510,349,'= 8',37,ice)
}
function chances(p,pick){
 if(!pick)return label(148,39,'Next piece')+label(467,39,'Chance')+
   repeat(4,i=>{
     const y=100+78*i,c=i===3?gold:ice,w=i===3?267:53.4
     return text(125,y+9,pieces[i],30,c)+rect(224,y-10,268,20,'none','#233547',5)+
       rect(224,y-10,w,20,'none',c,5)+text(553,y+9,i===3?'62.5%':'12.5%',24,c)
   })
 return text(320,49,'8 equally likely tickets',29)+repeat(8,i=>{
   const x=50+(i%4)*140,y=82+Math.floor(i/4)*106,chosen=i===5
   return rect(x,y,120,86,chosen?gold:line,chosen?'#55331c':'url(#slab)',10)+
   text(x+60,y+52,pieces[Math.min(i,3)],24,i<3?muted:gold)
 })+path('M250 284V310H320V330',gold,3)+lamp(250+70*p,310,gold)+text(320,374,'ID 3  →  “ sand”',32,gold)
}
export function diagram(kind,elapsed){
 const p=ramp(0,6,elapsed)
 let body
 switch(kind){
   case 'send':case 'return':body=network(p,kind==='return');break
   case 'tokens':case 'rows':case 'attention':body=tokens(kind,p);break
   case 'gpu':body=processor(p);break
   case 'bit':body=inverter(elapsed>=7);break
   case 'add':body=addition(p);break
   case 'multiply':body=multiply(p);break
   case 'odds':case 'pick':body=chances(p,kind==='pick');break
 }
 return defs+body
}
