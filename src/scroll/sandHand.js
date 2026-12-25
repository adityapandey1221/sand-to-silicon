import * as T from 'three'
import {group,mesh,mix,ramp} from '../stage.js'

// The hand is a teaching maquette. Loft the palm, heel of the thumb and
// four curved fingers around their own splines. Radii describe the changing
// height and width at each joint. One unit corresponds to about 55 mm.
function loft(root,material,sections,bend=0){
  const curve=new T.CatmullRomCurve3(sections.map(([x,y,z])=>new T.Vector3(x,y,z)))
  const radius=new T.CatmullRomCurve3(sections.map(([x,y,z,a,b=a])=>new T.Vector3(a,b,0)),false,'catmullrom')
  const geo=new T.BufferGeometry(),v=[],index=[],colors=[]
  const steps=sections.length*5,ring=32,binormal=new T.Vector3(0,0,1)
  for(let i=0;i<=steps;i++){
    const t=i/steps, p=curve.getPoint(t),r=radius.getPoint(t),axis=curve.getTangent(t)
    const normal=axis.clone().cross(binormal).normalize()
    binormal.crossVectors(normal,axis).normalize()
    for(let j=0;j<ring;j++){
      const a=j*Math.PI*2/ring,cs=Math.cos(a),sn=Math.sin(a)
      const top=r.x*cs+bend*sn*sn*(1.-Math.abs(p.x*.46))
      const q=p.clone().addScaledVector(normal,top).addScaledVector(binormal,r.y*sn)
      v.push(...q.toArray())
      const contact=Math.exp(-3.2*(q.x*q.x+q.z*q.z))*ramp(-.4,.03,q.y)*(1-ramp(.04,.45,q.y))
      const occlude=.94-.84*contact
      const reflection=.36*Math.exp(-1.3*(q.x*q.x+q.z*q.z))*ramp(-.2,.32,q.y)
      colors.push(occlude*(1+reflection),occlude*(1-.28*reflection),occlude*(1-.8*reflection))
      if(i<steps){
        const a=ring*i+j,b=ring*i+(j+1)%ring
        index.push(a,a+ring,b, b,a+ring,b+ring)
      }
    }
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(v,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.setIndex(index)
  geo.computeVertexNormals()
  return mesh(root,geo,material,'Cupped hand')
}

function sculpture(root){
  const porcelain=new T.MeshStandardMaterial({color:0x3a526e,metalness:.41,roughness:.46,vertexColors:true})
  // Fine reference grid on the model, with grazing-angle rim lighting.
  porcelain.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 xyz;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n xyz=position;')
    shader.fragmentShader='varying vec3 xyz;\n'+shader.fragmentShader.replace('#include <opaque_fragment>', `
      vec3 cells=xyz*9.;
      vec3 bands=abs(fract(cells-.5)-.5)/max(fwidth(cells),vec3(.001));
      float grid=1.-smoothstep(.05,.75,min(min(bands.x,bands.y),bands.z));
      float edge=pow(max(0.,1.-dot(normal,normalize(vViewPosition))),2.);
      outgoingLight+=vec3(.026,.087,.18)*grid+vec3(.07,.28,.52)*edge;
      outgoingLight*=1.-smoothstep(1.58,4.,xyz.x);
      #include <opaque_fragment>
    `)
  }
  loft(root,porcelain,[
    [3.94,-1.41,.44,.59,.75],[2.1,-.66,.23,.46,.61],[1.45,-.41,.15,.365,.54],
    [1.16,-.33,.10,.322,.521],[1.03,-.31,.07,.34,.55],[.66,-.29,.024,.353,.644],
    [.35,-.29,.02,.315,.736],[.0,-.26,0,.278,.75],[-.39,-.16,-.025,.262,.73],
    [-.53,-.11,-.035,.221,.679],[-.65,-.08,-.09,.154,.586],[-.73,-.06,-.15,.002,.01]
  ],.12)
  // Heel and opposable thumb.
  loft(root,porcelain,[
    [.977,-.26,-.15,.07],[.76,-.19,-.3,.306,.31],[.57,-.094,-.408,.324,.32],
    [.41,.077,-.54,.278,.246],[.284,.242,-.694,.223,.192],[.149,.388,-.777,.185,.176],
    [.04,.499,-.796,.184,.165],[-.086,.59,-.786,.163,.166],[-.216,.66,-.766,.169,.176],
    [-.314,.683,-.763,.129,.14],[-.367,.687,-.763,.016,.023]
  ])
  for(const [sx,y,z,w,dz,len,h] of [
    [-.53,.014,-.523,.18,-.082,1.16,.73],
    [-.55,-.048,-.164,.177,-.025,1.26,.79],
    [-.51,-.038,.187,.168,.026,1.174,.76],
    [-.37,.012,.498,.146,.05,.952,.65]
  ]){
    const shape=(u,v,r)=>[sx-len*u,y+v*h,z+dz*u,r*w,r*w*1.02]
    loft(root,porcelain,[
      shape(-.24,-.225,.39),shape(-.09,-.131,1.12),shape(.063,.001,1.024),
      shape(.265,.125,1.025),shape(.368,.194,.91),shape(.423,.23,1.01),
      shape(.51,.314,.986),shape(.621,.486,.87),shape(.687,.563,.804),
      shape(.749,.658,.874),shape(.835,.897,.836),shape(.853,1,.59),shape(.85,1.038,.01)
    ])
  }
}

// Granules follow their own ballistic paths. Their final positions and one
// short rebound are computed from the same seed for reverse scrolling.
function cascade(root,rand){
  const n=6840,positions=new Float32Array(n*3),end=new Float32Array(n*3)
  const random=new Float32Array(n*3)
  const geom=new T.IcosahedronGeometry(1)
  const palette=[0xffc060,0xffe8bc,0xf3a554,0xc07a34,0xf5ca8b]
  const mat=new T.MeshStandardMaterial({metalness:.16,roughness:.34,flatShading:true})
  const grains=new T.InstancedMesh(geom,mat,n),o=new T.Object3D(),color=new T.Color()
  grains.frustumCulled=false
  grains.name='A handful of sand'
  let settledAt=0
  for(let i=0;i<n;i++){
    const a=rand()*Math.PI*2,r=(.695+(rand()**18)*.135)*Math.sqrt(rand())
    const x=r*Math.cos(a)*1.16,z=r*Math.sin(a)*.876
    const height=.49-.686*r+.019*Math.sin(7*x+2*z)+.017*Math.cos(21*z)+(rand()-.5)*.065
    end.set([x-.067,Math.max(.014+.021*rand()+.06*z*z,height),z],i*3)
    positions.set([.44*(rand()-.54)-.48,3.6+rand()*1.97,.54*(rand()-.5)-1.77],i*3)
    random.set([rand()*.96+.14*r,.55+.14*rand(),rand()*.111],i*3)
    settledAt=Math.max(settledAt,3.17+random[i*3]*.69+1.25*random[i*3+1])
    const size=.009+rand()*.018
    o.scale.set(size,size*.71,size*1.08)
    o.rotation.set(rand()*3,rand()*3,rand()*3)
    o.updateMatrix()
    grains.setMatrixAt(i,o.matrix)
    color.setHex(palette[Math.floor(rand()*palette.length)])
    grains.setColorAt(i,color.multiplyScalar((.41+.71*rand())*(.72+height)))
  }
  root.add(grains)
  const core=mesh(root,new T.ConeGeometry(.689,.459,40),new T.MeshStandardMaterial({color:0x653411,roughness:.88}),'Sand',-.067,.29,0)
  let lastTime
  return s=>{
    const fill=ramp(3.84,4.47,s)
    core.scale.setScalar(.001+fill)
    core.position.y=.195*fill
    s=Math.min(s,settledAt)
    if(s===lastTime)return
    lastTime=s
    const output=grains.instanceMatrix.array
    for(let i=0;i<n;i++){
      const n3=i*3,j=i*16
      const u=(s-3.17-random[n3]*.69)/random[n3+1]
      const flight=Math.max(0,Math.min(1,u)),bounce=Math.max(0,Math.min(1,(u-1)*4))
      const scale=.83+.17*bounce
      output[j+12]=mix(positions[n3],end[n3]*scale,flight*flight)
      output[j+13]=mix(positions[n3+1],end[n3+1],flight*flight)+random[n3+2]*4*bounce*(1-bounce)
      output[j+14]=mix(positions[n3+2],end[n3+2]*scale,flight*flight)
    }
    grains.instanceMatrix.needsUpdate=true
  }
}

function quartz(root){
  const geo=new T.IcosahedronGeometry(1,2)
  const p=geo.attributes.position
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
    const h=1+.08*Math.cos(5*x+4*y)+.06*Math.sin(4*y-7*z)
    p.setXYZ(i,x*h-.12*y,Math.min(.76+.1*x,y*h),z*h*.86)
  }
  geo.computeVertexNormals()
  // Fissures refracted behind a faceted surface with a moving strip highlight.
  const mat=new T.ShaderMaterial({
    vertexShader:`
      varying vec3 p, n, v;
      void main(){
        p=position;
        n=normalize(normalMatrix*normal);
        vec4 w=modelViewMatrix*vec4(p,1.);
        v=-w.xyz;
        gl_Position=projectionMatrix*w;
      }`,
    fragmentShader:`
      varying vec3 p, n, v;
      float fracture(vec3 q,vec3 a){
        float k=dot(q,a)+.029*sin(q.y*14.+7.*q.z)+.008*cos(q.x*93.);
        return .26*step(.0,k)+.31*exp(-abs(k)*36.);
      }
      void main(){
        vec3 N=normalize(n);
        vec3 V=normalize(v);
        vec3 r=reflect(-V,N), q=p*.66+refract(-V,N,.653);
        float f=pow(1.-max(dot(N,V),0.),2.2);
        float cloud=sin(14.*q.y+9.*q.x+sin(4.*q.z));
        float lace=fracture(q,vec3(.6,-.43,.16))+fracture(q,vec3(.1,.08,-.27))+fracture(q,vec3(-.41,.68,.17));
        vec3 crystal=mix(vec3(.16,.23,.28),vec3(.98,.88,.76),.37+.3*r.y+.19*cloud);
        crystal+=vec3(.23,.27,.29)*lace+vec3(.75,.93,1.)*f;
        crystal+=vec3(.17,.09,.03)*pow(max(.0,-r.y),3.);
        crystal+=.59*exp(-abs(r.x-.4*r.y-.37)*12.);
        crystal+=.18*exp(-abs(q.x+.45*q.y+.3*q.z)*8.);
        gl_FragColor=vec4(1.14*(1.-exp(-1.56*crystal)),1.);
      }`
  })
  const grain=mesh(root,geo,mat,'One quartz grain')
  return (s,tilt)=>{
    const focus=ramp(4.28,4.92,s)
    grain.visible=s>4.15
    grain.position.set(-.13-tilt*.35,.58+focus*1.055,.03-focus*.72)
    grain.scale.setScalar(.043+focus*.505)
    grain.rotation.set(s-4,.65*tilt+focus*1.16,s*1.7)
  }
}

export function makeHand(scene,rand){
  const hand=group(scene)
  sculpture(hand)
  const fall=cascade(hand,rand),lift=quartz(hand)
  return (s,tilt)=>{
    hand.visible=s>3.31
    if(!hand.visible)return
    const arrive=ramp(3.31,3.83,s)
    hand.position.set(.1,-3.7+arrive*3.12,0)
    hand.rotation.set(.48+.06*tilt,-.21,tilt*.18,'YXZ')
    fall(s)
    lift(s,tilt)
  }
}
