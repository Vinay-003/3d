import * as T from 'three'
import {human,dragon,block} from 'actors'
const {sin,cos,PI,abs,max,min,exp}=Math,tau=PI*2,V=(...a)=>new T.Vector3(...a)
const clamp=x=>max(0,min(1,x)),sm=x=>clamp(x)**2*(3-2*clamp(x))
export default function build({scene}){
let seed=3491,rand=()=> (seed=seed*16807%2147483647)/2147483647
const mats=new Map()
function mesh(p,geo,col,x=0,y=0,z=0){
 if(!mats.has(col))mats.set(col,typeof col==='string'?new T.MeshBasicMaterial({color:col}):new T.MeshStandardMaterial({color:col,metalness:col===gold?.55:.12,roughness:.48}))
 const m=new T.Mesh(geo,mats.get(col));m.position.set(x,y,z);p.add(m);return m
}
function group(p,x=0,y=0,z=0){let g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
const box=(p,c,x,y,z,w,h,d)=>mesh(p,new T.BoxGeometry(w,h,d),c,x,y,z)
const cyl=(p,c,x,y,z,top,base,h,n=block?8:36)=>mesh(p,new T.CylinderGeometry(top,base,h,n),c,x,y,z)
const ring=(p,c,y,r,w)=>{let m=mesh(p,new T.TorusGeometry(r,w,6,96),c,0,y,0);m.rotation.x=PI/2;return m}
const jewel=(p,c,x,y,z,r)=>mesh(p,new T.OctahedronGeometry(r),c,x,y,z)
const gold=0xe7a538,obs=0x191630,stone=0x5d5673,ivory=0xffe3aa,ember='#ffcd56',ice='#79eeff',red=0x881a40
scene.background=new T.Color(0xd5968d);scene.fog=new T.FogExp2(0xdfa18b,.034)
let hemi=new T.HemisphereLight(0xffe9ff,0xc09ca9,1.64),key=new T.DirectionalLight(0xffda96,2.83),back=new T.DirectionalLight(0xff9465,3)
scene.add(hemi,key,back);key.position.set(-6,10,8);back.position.set(4,6,-10)
key.castShadow=true;key.shadow.mapSize.set(1536,1536);Object.assign(key.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:.3,far:46});key.shadow.camera.updateProjectionMatrix();key.shadow.normalBias=.022;key.shadow.bias=-.00021
const fire=new T.PointLight(0xffa62d,0,12);scene.add(fire)
const floor=group(scene)
cyl(floor,obs,0,-.37,0,16,16,.72,72)
for(let i=0;i<6;i++)ring(floor,i===2?ember:gold,.004,[1.92,2.13,3.14,3.27,6.91,10][i],.028)
for(let i=0;i<48;i++){
 let p=group(floor);p.rotation.y=i*tau/48
 box(p,i%4?gold:ember,0,.01,2.64,.08,.03,i%4?.25:.72)
 box(p,stone,0,.001,6,.023,.014,5.33)
 if(i%4===0)box(p,gold,0,.01,1.52,1.52,.02,.05).rotation.y=.51
}
const sun=mesh(scene,new T.SphereGeometry(6,48,32),'#fff3ba',0,13,-44);sun.material.fog=false
for(let i=0;i<34;i++){
 const a=i*tau/34,h=5+rand()*15
 cyl(scene,0x4d426b,sin(a)*37,h/2-1,cos(a)*37,.2,6,h,6)
}
const flags=[]
for(let i=0;i<24;i++){
 const a=i*tau/24,p=group(scene,14*sin(a),0,-14*cos(a));p.rotation.y=-a
 if(cos(a)<-.17||i===0)continue
 let h=10+3*cos(a)
 cyl(p,stone,0,h/2,0,.56,.79,h)
 for(let y of [.44,1.41,h-1,h])cyl(p,gold,0,y,0,.9,.9,.19)
 cyl(p,obs,0,h+1.94,0,.03,1.1,3.82)
 if(i%2){
  let cloth=box(p,i%4===1?red:0x154260,0,7.18,.84,1.44,5,.08);flags.push(cloth)
  jewel(p,ember,0,7.5,.955,.47).scale.y=1.57
  for(let s of [-1,1])box(p,gold,s*.65,7.14,.9,.04,5,.04)
 }
 for(let j=0;j<4;j++)box(p,j%2?obs:stone,0,.33+j*.53,-1.3-j*.62,4.48,.58,1.33)
 for(let j=0;j<7;j++){
  let x=(j%4-1.5)*.84,y=1.93+Math.floor(j/4)*.58,z=-2.96-Math.floor(j/4)*.71
  cyl(p,[red,obs,0x145668][j%3],x,y,z,.22,.38,1.06)
  mesh(p,block?new T.BoxGeometry(.46,.47,.47):new T.SphereGeometry(.25,10,8),0x412f46,x,y+.72,z)
  box(p,ember,x,y+.72,z+.235,.24,.035,.04)
 }
}
const [hero,sis,rival,teacher,giant]=['hero','sister','rival','teacher','giant'].map(human)
const drake=dragon()
for(let p of [hero,sis,rival,teacher,giant,drake])scene.add(p)
const chair=group(scene),wood=0x853e1e
for(let i of [-1,1]){
 for(let k of [-1,1])box(chair,wood,.87*i,.46,.74*k,.165,.92,.165)
 box(chair,wood,.87*i,1.99,-.74,.165,2.41,.165)
 box(chair,wood,0,i===1?3:2.57,-.74,1.84,.27,.13)
}
for(let i=-2;i<=2;i++)box(chair,0xbb6330,i*.38,.89,0,.37,.16,1.74)
const crown=group(scene)
cyl(crown,gold,0,0,0,.82,.77,.28,16)
for(let j=0;j<10;j++){
 let p=group(crown);p.rotation.y=j*tau/10
 cyl(p,gold,0,.35,.68,.01,.26,j%2?.58:.89,4)
 jewel(p,ember,0,.06,.81,.126)
}
const halo=group(scene)
for(let rad of [1.42,1.61,2.19])mesh(halo,new T.TorusGeometry(rad,.028,6,90),ember)
for(let j=0;j<48;j++){
 let p=group(halo);p.rotation.z=j*tau/48
 box(p,ember,0,2.03,0,.048,j%4?.46:1.02,.03)
 if(j%4===0)jewel(p,ivory,0,2.72,0,.12)
}
function medal(color){
 let g=group(scene)
 let a=cyl(g,color,0,0,0,.29,.29,.09,10);a.rotation.x=PI/2
 jewel(g,'#fff0b7',0,0,.076,.164)
 for(let i of [-1,1])box(g,red,.11*i,-.31,0,.14,.38,.05).rotation.z=.27*i
 return g
}
const badge=medal(gold),silver=medal(0xb9ebff)
const dust=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({color:0xffcf66}),670)
const tmp=new T.Object3D();scene.add(dust);dust.frustumCulled=false
let particles=Array.from({length:670},()=>[rand(),rand(),rand(),rand()])
const glyph=group(scene)
for(let i=0;i<3;i++)ring(glyph,ember,0,2+i*.21,.035)
for(let i=0;i<24;i++){let p=group(glyph);p.rotation.y=i*tau/24;jewel(p,ember,0,0,2.18,.106).scale.y=2}
scene.traverse(m=>{if(m.isMesh&&!m.isInstancedMesh){m.castShadow=m.material?.isMeshStandardMaterial===true&&m.geometry.type!=='TorusGeometry';m.receiveShadow=true}})
const get=(p,k)=>p.getObjectByName(k)
function rot(p,k,x,y=0,z=0){const m=get(p,k);if(m)m.rotation.set(x,y,z)}
function act(p,x,z,yaw,walk=0,bow=0,raise=0,y=0,t=0){
 let step=walk*sin(t*8),b=sin(t*3.8)
 p.visible=true;p.position.set(x,y+.073*abs(step),z);p.rotation.y=yaw
 rot(p,'chest',bow*.69+.026*b,.13*step,.026*b)
 rot(p,'head',.21*bow-.09*raise+.048*b,.085*sin(t*2))
 for(let s of [-1,1]){
  let k=s<0?'L':'R'
  rot(p,'leg'+k,.59*step*s-.42*bow);rot(p,'knee'+k,max(0,-step*s)*.66+.84*bow)
  rot(p,'arm'+k,-.13-.5*step*s-raise*1.34,0,s*(.14+.41*raise+.046*b));rot(p,'elbow'+k,-.15-.57*raise)
  let eye=get(p,'lid'+k)||get(p,'eye'+k)
  if(eye)eye.scale.y=1-.95*powBlink(t+(p===hero?0:1))
 }
}
const powBlink=t=>Math.pow(max(0,cos(t*2.28)),140)
function at(t){
 const E=(a,b)=>sm((t-a)/(b-a)),inT=(a,b)=>t>=a&&t<b
 const power=E(33,33.56),sit=E(31.96,33),summon=E(23.82,24.27)
 for(let p of [hero,sis,rival,teacher,giant,drake,chair,badge,silver,crown,halo])p.visible=false
 scene.fog.density=.022;const dark=E(11,13)*(1-E(18.76,19.7))+.89*E(28,32.75)
 scene.fog.color.set(0xe29c87).lerp(new T.Color(0x3a3362),dark);scene.background.copy(scene.fog.color)
 hemi.intensity=1.69-.69*dark;back.intensity=2.6+power*3
 flags.forEach((m,i)=>m.rotation.x=.036*sin(i+t*4))
 let flare=0
 for(let time of [5.63,13.35,23.92,33])flare+=exp(-abs(t-time)*3.3)
 fire.position.set(0,power?4.7:1.47,1.93);fire.intensity=flare*95+power*13;fire.color.set(inT(11,19)?0x9854ff:0xffaa33)
 glyph.visible=flare>.014||inT(19,33.5);glyph.rotation.y=t*1.5;glyph.position.y=.09+flare*1.82;glyph.scale.setScalar(1+.39*flare)
 if(t<4.1){
  act(hero,0,1.4,.1,0,0,0,0,t);act(sis,-2.95,-1,.37,0,0,0,0,t);act(rival,2.95,-1,-.37,0,0,0,0,t)
 }
 if(inT(4.1,11)){
  act(sis,-.8,1,.29,0,0,E(4.32,5.55)*(1-E(6.86,8.4)),0,t)
  rot(sis,'head',-.38*E(5.5,6.6)+.59*E(7.45,9),.47*(1-E(7,8)))
  silver.visible=t>=8;silver.position.set(-.44,2.7+1.85*(1-E(8,9.54)),block?1.74:1.51);silver.rotation.y=(1-E(8,9.53))*tau*2
 }
 if(inT(5.47,11)||inT(33,39.7)){
  let b=E(36.5,38.17),k=E(5.47,6.63)
  act(giant,t<11?.79:-3.74,-4.95,.27,0,b,.32*(1-b),-2.12*b,t);giant.scale.setScalar(2.18*k)
  rot(giant,'head',.31+.34*b)
 }
 if(inT(11,15.9)||inT(25.39,28)){
  let laugh=inT(25,28)?1:0
  act(rival,0,.64,-.27,0,laugh*.35,.2+E(11.5,13.12)*.84,0,t)
  if(laugh){rot(rival,'armL',-1.56,0,-.14);rot(rival,'armR',-.12,0,.21);rot(rival,'head',-.13+.16*sin(t*16),-.28,.1);rot(rival,'chest',.19+.15*cos(t*16))}
 }
 if(inT(13.18,19.13)||inT(28,39.7)){
  let k=E(13.18,14.43),b=.49*E(28,30.41)*(1-E(32.4,33.14))+E(33.4,35.82)
  drake.visible=true;drake.position.set(t<19?0:4.47,0,t<19?-6.61:-8.5);drake.scale.setScalar((block?1.97:1.54)*k)
  drake.rotation.y=t<19?.11:-.27
  drake.userData.animate(t,b,E(13.77,14.63)*(1-E(15.63,17.4))+.35*E(28.3,29)*(1-E(29,30.39)))
  if(!block){get(drake,'headPivot').scale.setScalar(1.42);get(drake,'neckPivot').rotation.x+=.17*(1-b)}
 }
 if(inT(15.9,19.13)||inT(39.7,45)){
  let b=E(42.27,44.43),a=E(39.91,40.81),v=E(41.19,42.55)
  act(teacher,t<19?-1.58:0,t<19?1+E(16.4,17.8):.4,t<19?.53:-.23,t<18?.85:0,b,0,-.59*b,t)
  rot(teacher,'head',t<19?-.49:.13+.09*b,0)
  rot(teacher,'armR',-.12-.84*a+.74*v,0,.12-.48*a+.84*v);rot(teacher,'elbowR',-.15-1.35*a+1.28*v)
  badge.visible=true;badge.position.copy(get(teacher,'chest').localToWorld(V(.25,.94,block?.74:.47))).lerp(get(teacher,'handR').getWorldPosition(V()),v)
  badge.rotation.y=-.16+v*.56
 }
 if(inT(19.13,25.39)||inT(28,39.7)||t>=45){
  let enter=E(19.13,21.7),raise=E(21.73,23.48)*(1-E(23.82,24.59))
  act(hero,-1.42*(1-enter),-3.67*(1-enter)+1.52*(1-sit)+.29*sit,.41*(1-enter)+.79*E(28,29.7)*(1-E(30.32,31.89)),1-enter+E(30.91,31.49)*(1-sit),0,raise,-.73*sit,t)
  rot(hero,'head',.35*E(23.9,25)-.66*E(28,29.3)+.41*E(30.46,31.91)-.19*E(33,34),.23*sin(t*1.5)*(1-power))
  for(let s of [-1,1]){
   let k=s<0?'L':'R'
   if(sit){rot(hero,'leg'+k,-1.51*sit,-s*.15*sit);rot(hero,'knee'+k,1.51*sit);rot(hero,'elbow'+k,-.12-1.41*sit)}
  }
  if(sit){hero.position.z+=.19*sit}
  chair.visible=summon>0;chair.scale.setScalar(summon);chair.position.set(0,1.33*(1-summon),0)
  hero.position.x-=1.72*E(23.1,24.15)*(1-E(28,31.3))
  crown.visible=halo.visible=t>=33;crown.position.set(0,(block?4.65:4.04)+.82*(1-power)+.078*sin(3*t),0)
  crown.scale.setScalar((block?1.14:.66)*power);crown.rotation.y=t*.59
  halo.position.set(0,3.35,-1.83);halo.scale.setScalar(power);halo.rotation.z=t*.21
 }
 particles.forEach(([a,b,c,d],i)=>{
  let burst=inT(33,35)?1-exp(-(t-33)*2.7):0,angle=t*(.12+d*.14)+tau*b,radius=.8+8*a
  if(burst)radius*=burst
  tmp.position.set(radius*sin(angle),(c*12+t*(.36+d)+burst*3)%12,radius*cos(angle)-1.1)
  tmp.scale.setScalar((.008+.034*d)*(1+flare));tmp.updateMatrix();dust.setMatrixAt(i,tmp.matrix)
 })
 dust.instanceMatrix.needsUpdate=true
}
function camera(t){
 const E=(a,b)=>sm((t-a)/(b-a)),shot=(x,y,z,X,Y,Z=0,fov=39)=>({eye:V(x,y,z),look:V(X,Y,Z),fov,blur:.007})
 const b=block?1:0
 if(t<4.1){let u=E(0,4.1);return shot(-4+5*u,11-8*u,23-13*u,0,2.1+1.16*u,1)}
 if(t<5.67)return shot(-2,3,7.72+b,-.8,3.22,1)
 if(t<8)return shot(2,1.2,23-3*E(5.7,8),0,4.8,-2)
 if(t<11)return shot(.15,3.7,7.44+b-E(8,11),-.58,3.31,1)
 if(t<13.35)return shot(-1.94+3*E(11,13.35),2,8.43+b,0,3.27)
 if(t>=14.57&&t<15.9)return shot(3,6.5,block?10:6,0,block?7.5:8,-3)
 if(t<15.9)return shot(-2,1.49,21.72,0,5.21,-3)
 if(t<19.13)return shot(2,3.3,10.7,-1.36,3.59,1.72)
 if(t<22)return shot(-2+3*E(19.13,22),2.29,10.81-E(19.13,22)*.41,-.45,2.5,-2+3*E(19.13,22))
 if(t<23.9)return shot(.28,3.62,7.19+b,0,3.66,1.45)
 if(t<25.39)return shot(3.51,3.16,11.2,-.65,2.25)
 if(t<28)return shot(-2.16,3.18,6.47+b,0,3.37,.66)
 if(t<29.54)return shot(1,5.2,block?8:4.85,2.72,block?6.95-2.43*E(28,29.54):7.13-.53*E(28,29.54),-4)
 if(t<31.24)return shot(-2.6,3.35,11.72,.42,3.01,-1)
 if(t<33)return shot(3.42,1.34,10.22-2.22*E(31.24,33),0,2.7-.36*E(32,33))
 if(t<36.3)return shot(-1.36+2*E(33,36.3),1.22,10+13.3*E(33,36.3),.37,3.45,-1.37)
 if(t<39.7)return shot(2.82-5.7*E(36.3,39.7),3.69,26.36,0,3.71,-2.5)
 if(t<45)return shot(-1.51+1.8*E(39.7,45),3.4,6.6+b+3.21*E(41.59,44),0,3.14-1.26*E(42,44),.45)
 return shot(-.65+.91*E(45,48),2.05,10.42-3.84*E(45,48)+b,0,3.09)
}
return {seconds:48,camera,at}
}
