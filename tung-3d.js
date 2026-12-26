import * as T from './assets/three/three.module.min.js'

const {PI,sin,cos,min,max,exp,abs,sqrt}=Math, tau=2*PI
const vec=(...a)=>new T.Vector3(...a), up=vec(0,1,0)
const clamp=x=>max(0,min(x,1)), mix=(a,b,t)=>a+(b-a)*t
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
const surface=(color,props)=>new T.MeshStandardMaterial({color,roughness:.48,...props})

function group(parent){
 const g=new T.Group()
 parent.add(g)
 return g
}
function mesh(parent,geometry,material,x=0,y=0,z=0){
 const m=new T.Mesh(geometry,material)
 m.position.set(x,y,z)
 parent.add(m)
 return m
}
const sphere=new T.SphereGeometry(1,16,12)
function round(parent,mat,x,y,z,w,h,d){
 const m=mesh(parent,sphere,mat,x,y,z)
 m.scale.set(w,h,d)
 return m
}
function lathe(parent,material,profile,n=28){
 return mesh(parent,new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),n),material)
}

// Wrap Tung's face onto a rounded log. The back has its own continuous grain.
function timber(face){
 const c=document.createElement('canvas')
 c.width=768;c.height=640
 const g=c.getContext('2d')
 const wash=g.createLinearGradient(0,0,0,640)
 wash.addColorStop(0,'#ffb441')
 wash.addColorStop(.33,'#c77324')
 wash.addColorStop(1,'#9b400e')
 g.fillStyle=wash
 g.fillRect(0,0,768,640)
 for(let i=0;i<720;i++){
  const x=i*1.08
  g.strokeStyle=i%3?'#5c240b1c':'#ffc37245'
  g.lineWidth=.25+1.5*sin(i*1.82)**4
  g.beginPath()
  g.moveTo(x,0)
  g.bezierCurveTo(x+sin(i)*5,220,x+cos(i)*8,430,x+sin(i*4)*4,640)
  g.stroke()
 }
 if(face){
  const half=170
  for(let i=-half;i<half;i++){
   const k=i/half
   g.globalAlpha=1-smooth((abs(k)-.72)/.28)
   const u=.47+.405*sin(k*1.35)
   g.drawImage(face,u*face.width,0,1,face.height,384+i,0,1,640)
  }
 }
 const map=new T.CanvasTexture(c)
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 return map
}
function makeBody(root,face){
 const body=group(root)
 const geo=new T.CylinderGeometry(.358,.318,1.98,72,76,true)
 const pos=geo.attributes.position,uv=geo.attributes.uv
 // Nose, eye sockets and cheeks are part of the continuous curved surface.
 for(let i=0;i<pos.count;i++){
  const a=(uv.getX(i)-.5)*tau,v=1-uv.getY(i)
  const bulge=(x,y,w,h)=>exp(-(((a-x)/w)**2+((v-y)/h)**2))
  const relief=.13*bulge(-.19,.312,.24,.051)+.068*bulge(-.16,.245,.146,.11)
    +.053*(bulge(-.73,.226,.44,.066)+bulge(.33,.216,.44,.066))
    +.064*(bulge(-.92,.309,.4,.06)+bulge(.61,.30,.38,.06))
    +.04*bulge(-.1,.41,.62,.06)
  const edge=max(0,1-min(v,1-v)*27)
  const r=.358-.04*v+relief-.045*edge**2
  pos.setXYZ(i,sin(a)*r,1.98*(1-v),cos(a)*r)
 }
 geo.computeVertexNormals()
 mesh(body,geo,surface(0xffffff,{map:timber(face),roughness:.66}))
 round(body,surface(0xffbb60),0,1.977,0,.316,.025,.316)
 round(body,surface(0x7d310c),0,.003,0,.276,.016,.276)
 return body
}

function makeBat(parent){
 const bat=group(parent)
 const maple=surface(0xffcf91,{map:timber(),roughness:.36})
 const tape=surface(0x69280e),trim=surface(0xffc15e)
 lathe(bat,maple,[[0,-.21],[.064,-.21],[.082,-.195],[.084,-.162],[.05,-.135],
  [.043,.24],[.055,.5],[.09,.86],[.115,1.12],[.122,1.43],[.116,1.48],[.092,1.51],[0,1.52]])
 mesh(bat,new T.CylinderGeometry(.052,.055,.38,16),tape,0,.055)
 for(const y of [-.135,.24,1.29,1.34]){
  const r=y>1?.122:.056
  mesh(bat,new T.CylinderGeometry(r,r,.023,24),y>1?tape:trim,0,y)
 }
 return bat
}

// Solve a two-link chain from the planted foot or the hand target.
// The pole gives the bend direction, even as the dancer turns around.
function chain(root,mat,thickness,length){
 const joint=round(root,mat,0,0,0,thickness,thickness,thickness)
 const parts=[1,.88].map(r=>mesh(root,new T.CylinderGeometry(thickness*r,thickness*r*.84,1,12),mat))
 function span(m,a,b){
  const delta=b.clone().sub(a)
  m.position.lerpVectors(a,b,.5)
  m.scale.y=delta.length()+.045
  m.quaternion.setFromUnitVectors(up,delta.normalize())
 }
 return (a,b,pole)=>{
  const dir=b.clone().sub(a),distance=dir.length()
  dir.normalize()
  pole.addScaledVector(dir,-pole.dot(dir)).normalize()
  const middle=joint.position.lerpVectors(a,b,.5).addScaledVector(pole,sqrt(max(0,length**2-distance**2/4)))
  span(parts[0],a,middle)
  span(parts[1],middle,b)
 }
}
function makeSide(root,s,wood){
 const foot=group(root), hand=group(root)
 const leg=chain(root,wood,.076,.565),arm=chain(root,wood,.061,.46)
 round(foot,wood,0,.087,.07,.111,.096,.212)
 round(foot,wood,0,.117,-.026,.082,.115,.095)
 for(let i=0;i<5;i++){
  const r=.039-.003*i
  round(foot,wood,s*(i-2)*.049,.056,.245-.014*i,r,r*1.2,r*1.7)
 }
 round(hand,wood,0,0,-.027,.084,.103,.074)
 for(let i=0;i<4;i++){
  if(s<0)round(hand,wood,-.014,(i-1.5)*.045,.044,.069,.026,.034)
  else round(hand,wood,(i-1.5)*.046,.106,0,.023,.093-.009*abs(i-1),.027).rotation.z=(1.5-i)*.15
 }
 round(hand,wood,-s*.067,.022,.052,.034,.065,.037).rotation.z=.76*s
 const bat=s<0?makeBat(hand):null
 return {s,foot,hand,bat,leg,arm}
}

function floor(scene){
 const c=document.createElement('canvas')
 c.width=c.height=128
 const g=c.getContext('2d'),fade=g.createRadialGradient(64,64,0,64,64,64)
 fade.addColorStop(0,'#22122580')
 fade.addColorStop(.55,'#37182538')
 fade.addColorStop(1,'#442d2900')
 g.fillStyle=fade;g.fillRect(0,0,128,128)
 const m=mesh(scene,new T.PlaneGeometry(2.35,.31),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}),0,.01,-.45)
 return m
}

// A short tapered streak follows only fast sweeps of the barrel.
// Sampling in world coordinates keeps the arc attached through the spins.
function batTrail(scene,bat){
 const n=20,positions=new T.BufferAttribute(new Float32Array(6*n),3)
 const colors=new T.BufferAttribute(new Float32Array(n*8),4)
 const geometry=new T.BufferGeometry(),indices=[]
 geometry.setAttribute('position',positions)
 geometry.setAttribute('color',colors)
 for(let i=0;i<n;i++){
  const j=i*2
  colors.setXYZW(j,1,.29,.018,.4*(1-i/n))
  colors.setXYZW(j+1,1,.78,.15,.87*(1-i/n))
  if(i)indices.push(j-2,j-1,j,j-1,j+1,j)
 }
 geometry.setIndex(indices)
 const mat=new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true,vertexColors:true,depthWrite:false})
 const ribbon=mesh(scene,geometry,mat)
 ribbon.frustumCulled=false
 const history=[]
 return (t,active)=>{
  ribbon.visible=false
  if(!active||t<=history[0]?.t){history.length=0;return}
  const tip=bat.localToWorld(vec(0,1.455,0)),base=bat.localToWorld(vec(0,1.30,0))
  history.unshift({t,tip,base})
  while(history.length>n||t-history.at(-1).t>.16)history.pop()
  const speed=tip.distanceTo(history.at(-1).tip)
  if(speed<.48)return
  mat.opacity=smooth((speed-.48)/.7)*.8
  history.forEach((v,i)=>{
   const p=v.base.clone().lerp(v.tip,clamp((t-v.t)/.16))
   positions.setXYZ(i*2,p.x,p.y,p.z)
   positions.setXYZ(i*2+1,v.tip.x,v.tip.y,v.tip.z)
  })
  positions.needsUpdate=true
  geometry.setDrawRange(0,6*(history.length-1))
  ribbon.visible=true
 }
}

// All choreography is expressed in beats. Targets are local to the spinning
// dancer so the feet, shoulders and bat share the same pivot.
function stance(){
 return {x:0,y:1.15,z:0,yaw:0,tilt:0,twist:0,pitch:0,jump:0,
  bat:.41,depth:.12,roll:0,
  feet:[[-.25,0,0],[.25,0,0]],
  hands:[[-.72,.38,.28],[.72,.38,.28]]}
}
function disco(p,b){
 const wave=sin(PI*b),bob=sin(PI*b*2),reach=(wave+1)/2
 p.x=.16*wave;p.y-=.11*bob**2
 p.tilt=.18*wave;p.twist=.42*sin(PI*b-.6)
 p.hands[0]=[-.74,.34+.61*reach,.37]
 p.hands[1]=[.60+.21*reach,.29+1.16*(1-reach),.26]
 p.roll=-.75*reach;p.bat=.28+.64*reach;p.depth=.32*bob
 p.feet[0][1]=max(0,wave)*.26
 p.feet[1][1]=max(0,-wave)*.26
 // Finish with a double heel tap and a reach to the sky.
 const finish=smooth((b-4)/.8)
 p.yaw=-.48*finish
 p.feet[0][2]=.39*finish*max(0,wave)
 p.feet[1][2]=.39*finish*max(0,-wave)
 p.hands[1][0]+=.16*finish
 p.jump=.155*finish*max(0,cos(2*PI*b))**2
}
function runningMan(p,b){
 const phase=PI*(b+2*smooth((b-4)/4))
 p.yaw=.75*sin(phase/4)
 p.pitch=.18;p.y-=.09*abs(sin(phase));p.jump=.09*max(0,cos(2*phase))
 for(const [i,s] of [[0,-1],[1,1]]){
  const step=sin(phase)*s, lift=max(0,cos(phase)*s)
  p.feet[i]=[s*.23,.57*lift,.52*step, .7*lift]
  p.hands[i]=[s*.57,.53+.26*lift,.13-.59*step]
 }
 p.bat=.36+.23*sin(phase)
 p.depth=.21-.53*cos(phase)
 p.twist=.38*sin(phase)
}
function robot(p,b){
 // Hold each lock, then snap to the next position on the half-beat.
 const steps=[0,1,1,-1,0,-1,1,0,0]
 const j=Math.floor(b)%8,k=smooth((b%1)*3.9)
 const lock=mix(steps[j],steps[j+1],k)
 const sweep=smooth((b-.08)%2*1.35)
 p.x=.10*lock+.06;p.y-=.18*abs(lock);p.tilt=-.13*lock
 p.yaw=.48*lock;p.twist=-.24*lock
 p.hands[0]=[-.63,.75+.34*lock,.29]
 p.hands[1]=[.76,.81-.58*lock,.35]
 p.bat=.12+1.18*(1-lock)*.5;p.depth=-.14
 p.roll=-PI*.5*(1+lock)
 p.feet[j%2][1]=.093*sin(PI*sweep)**2
}
function salsa(p,b){
 const r=PI*b,twirl=smooth((b-2.25)/1.7)+smooth((b-6.25)/1.7)
 p.yaw=tau*twirl+.32*sin(r*.5)
 p.tilt=.09*sin(r+.6);p.x=.19*sin(r)
 p.twist=.4*cos(r);p.y-=.084*cos(2*r)**2
 p.jump=.2*sin(PI*twirl)**2
 p.hands[0]=[-.7,.45+.37*cos(r),.37]
 p.hands[1]=[.65,1.02+.48*sin(r/2),.21]
 p.roll=-.9+.67*sin(r);p.bat=.5+.4*cos(r);p.depth=.38*sin(r)
 for(const [i,s] of [[0,-1],[1,1]]){
  const lift=max(0,s*sin(r))
  p.feet[i]=[s*(.23-.37*lift),.28*lift,.36*s*cos(r),-.5*lift]
 }
}
function squatKick(p,b){
 const r=PI*b,wave=sin(r)
 p.y=.74+.25*cos(r)**2;p.pitch=-.13
 p.tilt=-.14*wave;p.x=.17*wave
 p.yaw=-.58*wave+.34*cos(r/4)
 for(const [i,s] of [[0,-1],[1,1]]){
  const kick=max(0,-wave*s)**2
  p.feet[i]=[s*(.24+.32*kick),.54*kick,.84*kick,-1.03*kick]
  p.hands[i]=[s*.68,.56+.42*kick,.31]
 }
 p.roll=-1.24;p.bat=.42+.39*wave;p.depth=.32*cos(r)
}
function majorette(p,b){
 // A figure eight in front of the chest, then two baton flourishes.
 const r=PI*b, spin=smooth((b-1.6)/1.35)+smooth((b-5.6)/1.35)
 p.x=.13*sin(r/2);p.twist=.2*sin(r)
 p.hands[0]=[-.50+.19*sin(r*.5),.91+.2*cos(r),.74]
 p.hands[1]=[.67,.82-.54*cos(r/2),.09]
 p.tilt=.11*sin(r/2);p.jump=.23*max(0,-cos(r))**2
 p.yaw=.23*cos(r*.5);p.bat=.45+.3*cos(r)-tau*spin
 p.depth=.22*sin(r*2);p.roll=.85*sin(r)
 p.feet[0]=[-.25,.25*max(0,sin(r)),.22*cos(r)]
 p.feet[1]=[.25,.25*max(0,-sin(r)),-.22*cos(r)]
}
export const dances=[
 ['Disco',disco,.46],['Running man',runningMan,.42],['Robot',robot,.49],
 ['Salsa',salsa,.51],['Kazatchok',squatKick,.46],['Majorette',majorette,.5]
]

function pose(model,p){
 const {root,body,sides,shadow}=model
 root.position.set(p.x,p.jump,p.z)
 root.rotation.y=p.yaw
 body.position.y=p.y
 body.rotation.set(p.pitch,p.twist,p.tilt,'YXZ')
 shadow.position.x=p.x
 shadow.material.opacity=clamp(1-p.jump*1.85)
 for(const [i,{s,foot,hand,arm,leg}] of sides.entries()){
  const [x,y,z,flex=0]=p.feet[i]
  foot.position.set(x,y,z)
  foot.rotation.set(flex,s*.24,0)
  const hip=vec(.15*s,.01,0).applyQuaternion(body.quaternion).add(body.position)
  leg(hip,vec(x,y+.13,z),vec(.46*s,0,1))
  const shoulder=vec(s*.30,.82,.005).applyQuaternion(body.quaternion).add(body.position)
  const [hx,hy,hz]=p.hands[i]
  hand.position.set(hx,p.y+hy,hz)
  hand.rotation.set(s<0?p.depth:0,0,s<0?p.bat:p.roll,'ZXY')
  arm(shoulder,hand.position,vec(s,-1,-.32))
 }
}

export async function makeTung(canvas){
 const face=new Image()
 face.src=new URL('./assets/tung.webp',import.meta.url).href
 await face.decode()
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'})
 renderer.setClearColor(0,0)
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-2,2,4,0,.1,30)
 const root=group(scene),body=makeBody(root,face),shadow=floor(scene)
 const wood=surface(0xd07831)
 const sides=[-1,1].map(s=>makeSide(root,s,wood))
 const model={root,body,shadow,sides}
 const trail=batTrail(scene,sides[0].bat)
 scene.add(new T.HemisphereLight(0xfff6e5,0xffccb9,1.42))
 function light(color,intensity,x,y,z){
  const l=new T.DirectionalLight(color,intensity)
  l.position.set(x,y,z)
  scene.add(l)
 }
 light(0xffefcf,2.1,3,6,5)
 light(0xffca87,3.8,-3,3,-4)
 light(0xcbe5ff,.63,-4,1,3)

 function resize(width,height,peek){
  const scale=min(3,max(2,devicePixelRatio))
  renderer.setSize(Math.round(width*scale),Math.round(height*scale),false)
  const h=peek?1.49:4.19,w=h*width/height
  Object.assign(camera,{top:h/2,bottom:-h/2,left:-w/2,right:w/2})
  const y=peek?2.54:1.91
  camera.position.set(0,y+.95,10)
  camera.lookAt(0,y,0)
  camera.updateProjectionMatrix()
  shadow.visible=!peek
 }
 function draw(elapsed,index,peek){
  const p=stance()
  if(peek){
   const t=elapsed
   const rise=.68*smooth(t/.4)+.69*smooth((t-.65)/.36)-1.54*smooth((t-2.45)/.45)
   p.y=rise-.35
   p.tilt=.07*sin(t*5)
   p.yaw=.27*sin(t*4)
   p.hands[1]=[.75,1.44+.12*sin(5*t),.17]
   p.roll=.72*sin(t*16)
   p.hands[0]=[-.63,.65,.16]
   p.bat=.12+.08*cos(t*6)
   p.depth=.88
  }else{
   const [,dance,tempo]=dances[index]
   const b=clamp((elapsed-.4)/(tempo*8))*8
   dance(p,b)
   const start=smooth(elapsed/.4),end=smooth((elapsed-.4-8*tempo)/.45)
   const hidden=1-start+end
   p.jump+=.19*sin(PI*hidden)-3.95*hidden
   p.yaw+=1.3*(start-1+end)
   shadow.visible=hidden<.1
  }
  pose(model,p)
  trail(elapsed,!peek&&elapsed>.48&&elapsed<.4+dances[index][2]*8)
  renderer.render(scene,camera)
 }
 return {resize,draw,dispose:()=>renderer.dispose()}
}
