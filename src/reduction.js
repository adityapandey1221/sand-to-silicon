import * as T from 'three'
import {mesh,group,ramp,material} from './stage.js'
import {tau,steel,light,brass,dark,carbon,hot,cyl,band,bolts,box,shell,pipe,repeat,molten,halo} from './quartz-tools.js'
import {random} from './views.js'

export function sand(g){
 const rand=random()
 const sandMat=material(0xffffff,.11,.43)
 sandMat.flatShading=true
 // Uneven granular surface and loose grains at the foot of the mound.
 const core=mesh(g,new T.ConeGeometry(1.266,.775,72),material(0x805530,0,.99),'Quartz sand',0,.377,0)
 core.scale.x=1.12
 const grains=new T.DodecahedronGeometry(1,0)
 const palette=[0xf1daa9,0xc19663,0xebc991,0x966c4a,0xb79170,0xd0b58d,0xe9dcca]
 repeat(g,grains,sandMat,'Quartz sand',7600,(o,i,a)=>{
   const r=1.34*Math.sqrt(rand())*(i%8?1:1.19),s=.015+.029*rand()
   const x=Math.sin(a)*r,z=Math.cos(a)*r
   const h=Math.max(0,.77-.59*r+.048*Math.sin(8*x)*Math.cos(4*z)+.07*rand())
   o.position.set(x*1.12,s*.72+h,z)
   o.scale.set(s,s*(.56+.35*rand()),s*(.6+.6*rand()))
   o.rotation.set(rand()*3,rand()*3,rand()*3)
   return new T.Color(palette[Math.floor(rand()*palette.length)]).multiplyScalar((.26+.65*rand())*(.70+.30*Math.cos(1.6*x-.4)))
 })
 const rock=new T.IcosahedronGeometry(1,2)
 const pos=rock.attributes.position
 for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
   const f=1+.08*Math.cos(x*7+y*6-z*2)+.09*Math.sin(z*4-y*5)
   pos.setXYZ(i,x*f+.27*y,Math.min(.87-y*.08,y*f*.93),z*f*.82)
 }
 rock.computeVertexNormals()
 const crystal=new T.ShaderMaterial({
   uniforms:{time:{value:0}},
   vertexShader:`varying vec3 N,P,V;
   void main(){
     vec4 p=modelMatrix*vec4(position,1.);
     N=normalize(mat3(modelMatrix)*normal);
     V=cameraPosition-p.xyz;P=position;
     gl_Position=projectionMatrix*viewMatrix*p;
   }`,
   fragmentShader:`varying vec3 N,P,V;
   uniform float time;
   // A few tilted planes fracture the refracted ray inside the grain.
   float fissure(vec3 p,vec3 axis){
     float w=dot(p,axis)+.085*sin(dot(p.zxy,axis)*9.);
     w+=.017*sin(w*24.+p.x*33.)+.003*cos(110.*p.z);
     return (1.-smoothstep(.0,.023,abs(w)))*.27+.09*step(0.,w);
   }
   void main(){
     vec3 v=normalize(V),n=normalize(N),r=reflect(-v,n);
     if(!gl_FrontFacing)n=-n;
     vec3 q=refract(-v,n,.646)+P*.57;
     float f=pow(1.-abs(dot(n,v)),2.);
     float l=.5+.5*sin(q.y*8.+q.x*11.+cos(q.z*15.));
     float ridge=abs(sin(dot(q,vec3(1.,1.6,-.7))*6.+.15*sin(20.*P.z)));
     float glint=pow(max(0.,dot(r,normalize(vec3(sin(.77*time),.74,.45)))),30.);
     vec3 c=mix(vec3(.115,.19,.22),vec3(.95,.91,.82),.55*l+.43*(.5+.5*r.y));
     float lace=fissure(q,vec3(.57,.21,-.28))+fissure(q,vec3(.39,-.94,.33))+fissure(q,vec3(.4,.75,.37));
     c+=lace*vec3(.82,.96,1.)+.2*pow(1.-abs(r.x),12.);
     c+=.037*fract(sin(dot(P,vec3(437.,911.,738.)))*6422.);
     c+=.08*(1.-smoothstep(0.,.09,ridge));
     c+=vec3(.22,.43,.54)*f+vec3(.85,.94,1.)*glint;
     c+=vec3(.54,.8,.95)*pow(max(0.,r.y),15.);
     gl_FragColor=vec4(c,gl_FrontFacing?.64+.33*f:.62);
   }`,transparent:true,side:T.DoubleSide})
 const grain=mesh(g,rock,crystal,'Quartz · silicon dioxide')
 const shine=halo(g,0,0,0,.53,0xfff8e0)
 return {grain,shine,update(t){
   const k=ramp(1.4,8,t)
   grain.scale.setScalar(.092+.295*k)
   grain.position.set(0,.88+.51*k,0)
   grain.rotation.set(.25+.035*t,.14*t,.32)
   crystal.uniforms.time.value=t
   shine.position.copy(grain.position)
   shine.position.y+=.22*k
   shine.position.z+=.22*k
   shine.material.opacity=.4*Math.pow(.5+.5*Math.sin(2*t),5)
 }}
}

export function furnace(g){
 const updatePool=molten(g,.89,.92)
 const wall=material(0x9b6750,.11,.76)
 cyl(g,'Furnace base',dark,1.16,.2,.15)
 bolts(g,1.07,.26,30)
 cyl(g,'Steel shell',steel,1.04,.56,.53)
 band(g,brass,1.04,.72,.036)
 band(g,dark,1.04,.38,.025)
 shell(g,'Steel shell',steel,1.04,.083,.81,.93,1.16)
 shell(g,'Refractory lining',wall,.955,.083,.81,.92,1.16)
 for(const y of [.81,1.45,1.72])shell(g,'Steel binding',dark,1.075,.053,y,.059,1.16)
 const rand=random()
 repeat(g,new T.IcosahedronGeometry(1,0),material(0xffffff,.14,.58),'Quartz and carbon charge',245,(o,i,a)=>{
   const r=Math.sqrt(rand())*.76
   const y=.98+.23*rand()
   o.position.set(r*Math.sin(a),y,.91*r*Math.cos(a)-.05)
   o.rotation.set(rand()*3,rand()*3,a)
   o.scale.setScalar(.065+.093*rand())
   return new T.Color(rand()<.52?0xffd8a8:0x302724).multiplyScalar(.3+rand()*.67)
 })
 for(let i=0;i<3;i++){
   const x=.47*Math.sin(i*tau/3),z=-.47*Math.cos(i*tau/3)
   cyl(g,'Carbon electrode',carbon,.148,1.68,1.865,x,z)
   for(const y of [2.12,2.31,2.64])cyl(g,'Electrode clamp',brass,.18,.085,y,x,z)
   cyl(g,'Contact jacket',steel,.173,.16,2.215,x,z)
   pipe(g,'Power lead',dark,[[x,2.38,z],[x,2.69,z],[x,2.69,-.91]],.053)
   halo(g,x,1.23,z+.12,.91)
 }
 const lightSource=new T.PointLight(0xff680d,3,2.44)
 lightSource.position.set(-.1,1.04,.52);g.add(lightSource)
 const tap=group(g)
 tap.position.set(-.30,.86,.93)
 box(tap,dark,'Tap channel',0,-.048,.22,.23,.066,.62)
 for(const x of [-.115,.115])box(tap,steel,'Tap channel',x,-.012,.22,.038,.13,.62)
 const flow=group(tap)
 pipe(flow,'Molten silicon',hot,[[0,0,-.14],[0,0,.45],[0,-.025,.58],[0,-.12,.65],[0,-.681,.73]],.056)
 const flare=halo(tap,0,-.17,.68,.96)
 const ladle=group(tap);ladle.position.set(0,-.79,.713)
 cyl(ladle,'Ladle base',dark,.31,.09,.08)
 const cup=new T.LatheGeometry([[.29,.064],[.302,.069],[.403,.472],[.38,.475],[.269,.092],[.002,.092]].map(p=>new T.Vector2(...p)),64)
 mesh(ladle,cup,dark,'Ladle')
 for(const y of [.08,.37,.47])band(ladle,steel,.302+.21*y,y,.024)
 const fill=cyl(ladle,'Collected silicon',hot,.37,.018,.475)
 for(const x of [-.41,.41])box(ladle,steel,'Lifting lug',x,.37,0,.098,.09,.16)
 const gas=[]
 for(let j=0;j<7;j++)gas.push(mesh(g,new T.SphereGeometry(.026,12,8),light,'Carbon monoxide'))
 return {tap,gas,update(t){
   gas.forEach((d,i)=>{
     const k=(t*.42+i/7)%1
     d.visible=t<15.8
     d.position.set(-.54+.071*Math.cos(9*k),1.24+k*.87,.12+.036*Math.sin(13*k))
     d.scale.setScalar(Math.sin(k*Math.PI))
   })
   updatePool(t)
   const k=ramp(14.8,16.3,t)
   flow.scale.set(k,1,1);flow.visible=k>.01
   flare.material.opacity=k*.89
   fill.visible=k>.2
   const level=ramp(15.4,20.35,t)
   fill.scale.set(.77+.23*level,1,.77+.23*level)
   fill.position.y=.132+.333*level
   lightSource.intensity=3+.38*Math.sin(t*7)+.37*Math.sin(t*14)
 }}
}
