import {makeHand} from './sandHand.js'
import * as T from 'three'
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'
import {group,mesh,mix,ramp} from '../stage.js'
import {random} from '../views.js'

// Wind-carved crest lines. Sampling the same surface for the loose crystals
// keeps the macro facets and the distant dunes locked together in an orbit.
function bed(x,z) {
  const swell=(a,b)=>Math.exp(-a*a-b*b)
  const crest=z+.15+.46*Math.sin(x*1.3+.55)
  const bend=.3*Math.cos(1.45*x-.2*z)
  const fold=x+.1*Math.cos(z*1.8+x*.74)
  const ripple=Math.cos(fold*21+z*4)+.4*Math.cos(fold*33-z*3)
  return -2.11+.61*swell(x*.65,crest*.86)
    +1.4*swell((x-3.65)*.42,(z+1.9+bend)*.48)
    +.63*swell((x+2.44)*.59,(z+1.02-bend)*.72)
    +.47*swell((x-1.35)*.8,(z-.07-bend)*1.32)
    +.1*Math.cos(x*2.1+z+.2)*Math.sin(x*.7+z*2.7)
    +.014*ripple
}

function dune(g,rand){
  const field=new T.PlaneGeometry(12,7,220,104)
  field.rotateX(-Math.PI/2)
  field.translate(0,0,-1.8)
  const v=field.attributes.position
  for(let i=0;i<v.count;i++)v.setY(i,bed(v.getX(i),v.getZ(i))+.015*(rand()-.5))
  field.computeVertexNormals()
  const uniforms={time:{value:0}}
  const sandLight=`
    uniform float time;
    varying vec3 P;
    varying vec3 N;
    float hash(vec3 a){
      vec3 b=fract(vec3(a)*vec3(.1031,.1030,.0973));
      b+=dot(b,b.yzx+33.33);
      return fract((b.x+b.y)*b.z);
    }
    vec3 illuminate(vec3 p, vec3 n){
      float right=exp(-.6*pow(abs(p.x-2.),2.)-.27*(p.z+1.)*(p.z+1.));
      float left=exp(-.84*pow(abs(p.x+1.),2.)-.56*(p.z+.4)*(p.z+.4));
      float rim=max(.0,dot(n,normalize(vec3(-.85,.25,-.62))));
      float face=max(.0,dot(n,normalize(vec3(.95,.36,-.6))));
      vec3 gold=vec3(1.,.68,.33);
      vec3 light=gold*(right*(.31+1.02*rim)+left*(.34+.98*face));
      light+=vec3(.28,.165,.095)+vec3(.16,.128,.092)*n.y;
      light+=vec3(.23,.26,.34)*max(.0,rim*.5-face);
      float shade=1.-.89*exp(-1.55*pow(abs(p.x+.28),4.)-3.4*pow(abs(p.z-.18),2.));
      float falloff=1.-smoothstep(.35,2.,p.z);
      return light*shade*falloff;
    }
    float fade(vec3 p){
      return smoothstep(-5.,-1.3,p.x)*smoothstep(-5.,-1.9,p.z)*(1.-smoothstep(1.,1.65,p.z));
    }
  `
  const mat=new T.ShaderMaterial({uniforms,transparent:true,
    vertexShader:`
      varying vec3 P;
      varying vec3 N;
      void main(){
        P=position; N=normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
      }
    `,
    fragmentShader:sandLight+`
      void main(){
        vec3 st=P;
        float fine=hash(floor(st*227.));
        float coarse=hash(floor(st*80.));
        float shine=hash(floor(st*121.));
        float grit=.53+.285*coarse+.45*fine;
        vec3 color=illuminate(P,normalize(N))*grit;
        color+=smoothstep(.951,1.,shine)*color*1.15;
        gl_FragColor=vec4(color,fade(P));
      }
    `})
  const ridge=mesh(g,field,mat,'Quartz sand')
  ridge.renderOrder=-4
  // The fragment shader derives flat normals from position. Share the twelve
  // positions across the twenty faces without changing their shape or winding.
  const facets=new T.IcosahedronGeometry(1)
  facets.deleteAttribute('normal')
  facets.deleteAttribute('uv')
  const grains=new T.InstancedMesh(mergeVertices(facets),new T.ShaderMaterial({
    uniforms,transparent:true,
    vertexShader:`
      varying vec3 P;
      varying vec3 tint;
      void main(){
        tint=instanceColor;
        P=(instanceMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
      }`,
    fragmentShader:sandLight+`
      varying vec3 tint;
      void main(){
        vec3 n=normalize(cross(dFdx(P),dFdy(P)));
        vec3 l=normalize(vec3(-1.,.87,-.27));
        vec3 h=normalize(l+normalize(cameraPosition-P));
        float glint=pow(max(.0,dot(h,n)),18.);
        gl_FragColor=vec4(illuminate(P,n)*tint+vec3(1.,.89,.67)*glint,fade(P));
      }`
  }),12500)
  const o=new T.Object3D()
  const c=new T.Color()
  for(let i=0;i<grains.count;i++){
    const x=rand()*6.8-3.1,z=rand()*3.9-2.8,r=.004+.022*rand()**4
    o.scale.set(r*1.21,r*.92,r)
    o.position.set(x,bed(x,z)+.27*r,z)
    o.rotation.set(rand()*5,rand()*6,rand()*6)
    o.updateMatrix()
    grains.setMatrixAt(i,o.matrix)
    const tone=.5+.83*rand()
    grains.setColorAt(i,c.setRGB(tone,tone*(.79+.32*rand()),tone*(.7+.67*rand())))
  }
  grains.name='Sand grains'
  grains.renderOrder=-3
  g.add(grains)
}

// A broken spiral of glints behind the phone. The arc is 3D so the glass
// actually occludes the distant dust as the camera passes through the swirl.
function glints(g,rand){
  const count=2740, pos=[],params=[]
  const spread=()=>rand()+rand()+rand()-1.5
  for(let i=0;i<count;i++){
    const u=rand(), a=u*3.4
    const wide=i%2===0
    const r=1.52+.16*Math.cos(a)+spread()*(wide?.94:.18)
    const x=-r*Math.cos(a)-.47+u*1.07-.25*Math.sin(a*2.2)
    const y=-1.66+u*4.31+.18*Math.sin(a*2.1-1)+spread()*(wide?.65:.08)
    const z=.7-1.8*Math.sin(a)+spread()*(wide?1.91:.38)
    pos.push(x,y,z)
    params.push(rand()*6.28,rand()**3,rand())
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geometry.setAttribute('params',new T.Float32BufferAttribute(params,3))
  const uniforms={time:{value:0}}
  const points=new T.Points(geometry,new T.ShaderMaterial({uniforms,
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    vertexShader:`
      uniform float time;
      attribute vec3 params;
      varying float opacity;
      varying float size;
      varying float hue;
      void main(){
        vec3 p=position;
        p.xy+=vec2(.041*sin(params.x+time*.41),.07*cos(params.x+time*.37));
        vec4 v=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*v;
        float w=.5+.5*sin(time*(.8+params.z)+params.x);
        size=2.9+11.*params.y+18.*pow(w,8.)*params.y;
        gl_PointSize=clamp(size*8./max(-v.z,.1),1.,42.);
        opacity=(.26+.74*w)*(.28+.72*params.z)*smoothstep(.78,1.1,abs(p.x));
        hue=params.z;
      }`,
    fragmentShader:`
      varying float opacity;
      varying float size;
      varying float hue;
      void main(){
        vec2 q=gl_PointCoord-.5;
        float d=length(q);
        float a=1.-smoothstep(.02,.16,d)+.38*pow(max(.0,1.-d*2.),5.);
        vec3 col=mix(vec3(1.,.52,.12),vec3(1.,.83,.54),hue);
        gl_FragColor=vec4(col,opacity*a);
      }`
  }))
  g.add(points)
  return t=>uniforms.time.value=t
}

export function createSand(scene){
  const rand=random(), ground=group(scene)
  dune(ground,rand)
  const shimmer=glints(ground,rand),hand=makeHand(scene,rand)
  return (s,clock,tilt)=>{
    ground.visible=s<3.7
    ground.position.y=-3*ramp(3.1,3.7,s)
    shimmer(clock)
    hand(s,tilt)
  }
}
