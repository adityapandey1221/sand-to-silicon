import * as T from 'three'
import {group,material,mesh} from './stage.js'
import {random} from './views.js'
const railColors=[0xc17743,0xe69c62,0xa15a32,0xf1b477,0xb8673a,0xe2945f,0xcd7941]
export function metal(parent,stress=false){
 const rand=random(),root=group(parent,'Interconnects')
 const box=new T.BoxGeometry(), copper=routedMetal()
 const post=new T.CylinderGeometry(1,1,1,6,1,true)
 const levels=stress?16:9
 const dummy=new T.Object3D(),tint=new T.Color(),planes=[]
 function batch(g,geo,list,name){
   const obj=new T.InstancedMesh(geo,copper,list.length)
   obj.name=name;g.add(obj)
   list.forEach(([x,y,z,w,h,d,col],i)=>{
     dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.updateMatrix()
     obj.setMatrixAt(i,dummy.matrix);obj.setColorAt(i,tint.setHex(col))
   })
 }
 const white=material(0xdfd2bb,.08,.54)
 const grey=material(0x685956,.35,.36)
 const base=material(0x22272d,.75,.26)
 if(stress)mesh(root,box,base,'Silicon substrate',0,-.06,0).scale.set(2.03,.12,2.03)
 for(let i=0;i<levels;i++){
   const layer=group(root),vias=group(root)
   const n=Math.floor((stress?166:96)/(1+3*(i/levels)**2))
   const pitch=2/n,lines=[],columns=[]
   const height=stress?.042:.053
   const thick=height*(.18+.35*i/levels)
   for(let j=0;j<n;j++){
     const a=-1+pitch*(j+.5)
     let b=-1
     while(b<.998){
       const len=Math.min(1-b,(.28+1.45*rand())*(stress?.063:.24)*(1+i/levels*2))
       const width=pitch*(.15+rand()*.39),x=b+len/2
       const col=rand()<.18?0x87949e:railColors[Math.floor(rand()*railColors.length)]
       if(len>.004)lines.push([a,0,x,width,thick,len*.96,col])
       b+=len+.001
     }
     if(i<levels-1){
       const nextN=Math.floor((stress?166:96)/(1+3*((i+1)/levels)**2))
       for(let z=0;z<nextN;z++){
         if(rand()>(stress?.21:.082))continue
         columns.push([a,.5,-1+2*(z+.5)/nextN,pitch*.105,1,pitch*.105,0xf5ac66])
       }
     }
   }
   layer.rotation.y=vias.rotation.y=i%2*Math.PI/2
   batch(layer,box,lines,'M'+i+' · copper lines')
   if(columns.length)batch(vias,post,columns,'Copper vias')
   // Retain a strip of the surrounding dielectric at the left section wall.
   if(stress){
     const films=group(root,'Dielectric section'),num=i<8?4:3
     for(let j=0;j<num;j++){
       const f=mesh(films,box,j===0?grey:white,'Dielectric film',-.845,(j+.5)/num,0)
       f.scale.set(.31,.91/num,2.012)
     }
     planes.push({layer,vias,films,height})
   }else planes.push({layer,vias,height})
 }
 return {root,update(explode,peel=0){
   planes.forEach(({layer,vias,films,height},i)=>{
     const interval=height*(1+explode)
     layer.position.y=vias.position.y=interval*i
     const opening=T.MathUtils.smootherstep(peel,(levels-1-i)*.055,(levels-1-i)*.055+.53)
     layer.position.x=vias.position.x=opening*(i%2?2.9:-2.9)
     layer.visible=vias.visible=opening<1
     vias.scale.y=interval
     if(films){films.position.y=interval*i;films.scale.y=height}
   })
 }}
}

// Per-instance copper shading. Side occlusion and a long reflection strip
// keep fine vertical posts legible when the section opens.
function routedMetal(){
 return new T.ShaderMaterial({
   vertexShader:`
    varying vec3 vNormal,local,vColor,positionWS;
    void main(){
      local=position;
      vec4 point=modelMatrix*instanceMatrix*vec4(position,1.);
      positionWS=point.xyz;
      vNormal=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
      vColor=instanceColor;
      gl_Position=projectionMatrix*viewMatrix*point;
    }`,
   fragmentShader:`
    varying vec3 vNormal,local,vColor,positionWS;
    void main(){
     vec3 N=normalize(vNormal);
     vec3 eye=normalize(cameraPosition-positionWS);
     vec3 R=reflect(-eye,N);
     float top=max(N.y,0.);
     float strip=exp(-pow(abs((R.x+.35*R.z+.12)*3.1),2.));
     float edge=smoothstep(.39,.5,abs(local.x))*top;
     float ao=.46+.54*smoothstep(-.5,.46,local.y);
     vec3 col=vColor*(.12+.35*max(dot(N,normalize(vec3(-.5,.8,.4))),0.)+.64*top)*ao;
     col+=vec3(1.,.80,.60)*(.22*strip+.17*edge)*ao;
     col+=vec3(.24,.35,.48)*pow(1.-abs(dot(N,eye)),4.)*.31;
     gl_FragColor=vec4(col,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`
 })
}
