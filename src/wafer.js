import * as T from 'three'
import {group,mesh,shader,material,ramp} from './stage.js'

export function wafer(parent){
 const root=group(parent,'Silicon wafer')
 const side=mesh(root,new T.CylinderGeometry(.999,.997,.019,240),material(0x8497ab,.94,.16),'Wafer edge',0,-.011,0)
 const ring=mesh(root,new T.TorusGeometry(.997,.003,8,256),material(0xb1edff,.83,.11),'Polished bevel')
 ring.rotation.x=Math.PI/2
 const surface=shader(`
 uniform float coat,leave,polish;
 float hash(vec2 p){return fract(sin(dot(p,vec2(43.41,73.51)))*1533.11);}
 float band(float x,float a,float w){return 1.-smoothstep(0.,w,abs(x-a));}
 void main(){
   vec2 p=world.xz;
   float r=length(p);
   vec3 eye=normalize(cameraPosition-world);
   float u=p.x*.82-p.y*.58;
   float v=p.y*.82+p.x*.58;
   float s=u+.35*eye.x+.15*eye.z;
   float rim=smoothstep(.967,1.,r);
   float f=pow(1.-max(0.,eye.y),3.);
   vec3 c=vec3(.047,.072,.108);
   c+=vec3(.10,.135,.17)*(.5+.5*v);
   c+=vec3(.36,.46,.58)*band(s,-.32,.58);
   c+=vec3(.18,.21,.24)*band(s,-.51,.19);
   c+=vec3(.09,.14,.19)*band(s,.89,.31);
   c+=vec3(.15,.18,.24)*band(v,-.82,.36);
   c+=f*vec3(.08,.133,.16);
   vec3 rainbow=.5+.5*cos(6.28*(u*.65+v*.25+eye.y*.32)+vec3(.2,2.35,4.5));
   c+=rainbow*.115*band(s,-.05,.85);
   vec2 d=p/vec2(.098,.077)+.5;
   vec2 q=fract(d);
   vec2 width=fwidth(d);
   vec2 margin=min(q,1.-q);
   float seam=min(smoothstep(.003,.008+width.x,margin.x),smoothstep(.003,.008+width.y,margin.y));
   vec2 blocks=q*vec2(6.,5.);
   float l=hash(floor(blocks));
   vec2 core=fract(blocks);
   float detail=step(.09,core.x)*step(.05,core.y);
   float lines=step(.5,fract(q.x*112.))*(1.-smoothstep(.003,.010,width.x));
   vec3 ink=vec3(.15,.12,.10)+rainbow*.35+vec3(.27,.26,.22)*l;
   vec3 die=(.22+c*.92)*ink*(.77+.29*detail+.16*lines);
   die+=.12*hash(floor(d))+.26*band(s,-.27,.3)*rainbow;
   die=mix(vec3(.038,.069,.10),die,seam);
   float sweep=coat*2.35-1.16-u;
   c=mix(c,die,smoothstep(-.07,.07,sweep)*(1.-smoothstep(.962,.97,r)));
   c+=vec3(.52,.92,1.)*band(sweep,0.,.028);
   c+=vec3(.08,.57,.77)*rim*(.35+.65*band(v,-.45,1.));
   c+=vec3(.32,.64,.83)*smoothstep(.992,1.,r);
   if(polish<1.05)c=mix(c,vec3(.48,.57,.64)+.17*eye.y,smoothstep(polish-.19,polish+.16,p.x));
   gl_FragColor=vec4(mix(c,vec3(.078,.082,.106),leave),1.);
 }`,{coat:{value:0},leave:{value:0},polish:{value:2}})
 const disk=mesh(root,new T.CircleGeometry(.9975,256),surface,'Polished silicon')
 disk.rotation.x=-Math.PI/2
 return {root,surface,update(t){surface.uniforms.coat.value=ramp(1.5,4,t);surface.uniforms.leave.value=ramp(5.8,7.6,t)}}
}
