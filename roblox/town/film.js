import * as T from 'three'
import {make,box,group,ring,gem,rod} from '../atlas/encore/cast.mjs'
const {sin,cos,PI,min,max,abs,pow}=Math,V=T.Vector3
let seed=97
const rnd=()=> (seed=seed*16807%2147483647)/2147483647
const scene=new T.Scene(), camera=new T.PerspectiveCamera(37,9/16,.09,100)
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
const quick=location.search.includes('quick'),W=quick?360:1080,H=W*16/9
r.setSize(W,H);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap
const output=document.querySelector('canvas');output.width=W;output.height=H
const ctx=output.getContext('2d');ctx.scale(W/1080,W/1080)
const world=group(scene,'town'),room=group(scene,'room'),night=0x272339,plum=0x492e48,oak=0x954533,cream=0xffdda2,gold=0xffae21,teal=0x267778,lit='!ffb94a',snow=0xe6eef9
function tile(p,c,x,y,z,w,h,d){return box(p,c,x,y,z,w,h,d,0)}
const sky=new T.HemisphereLight(0xfff0fa,0xe49d97,1.65),sun=new T.DirectionalLight(0xffe3af,2.5),edge=new T.DirectionalLight(0xffbc70,2)
scene.add(sky,sun,edge);edge.position.set(2,4,-6)
sun.position.set(-6,10,6);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536)
Object.assign(sun.shadow.camera,{left:-9,right:9,bottom:-9,top:9,near:.1,far:40});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.018;sun.shadow.bias=-.00016
const glow=new T.PointLight(0xffaf48,6,7);scene.add(glow)
scene.background=new T.Color(0xffd58c);scene.fog=new T.FogExp2(0xffbd92,.041)
function sign(p,text,x,y,z,w,h,bg='#37283a',fg='#ffe9a4'){
 const cv=document.createElement('canvas');cv.width=768;cv.height=Math.round(768*h/w)
 const c=cv.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,768,cv.height);c.strokeStyle=fg;c.lineWidth=7;c.strokeRect(14,14,740,cv.height-28)
 c.font='bold '+cv.height*.57+'px sans-serif';c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.fillText(text,384,cv.height*.53,692)
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace
 const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));mesh.position.set(x,y,z);p.add(mesh);return mesh
}
function pane(p,x,y,z,w,h){
 tile(p,night,x,y,z,w+.22,h+.24,.22);tile(p,lit,x,y,z+.13,w,h,.1)
 for(let i of [-1,0,1])tile(p,oak,x+i*w/2,y,z+.2,.075,h,.09)
 for(let i of [-1,1])tile(p,oak,x,y+i*h*.19,z+.2,w,.085,.1)
 box(p,cream,x,y-h/2,z+.23,w+.39,.15,.45)
}
function house(x,z,i){
 let p=group(world,'house',x,0,z),h=6.8+(i%3)*1.15,w=6.35
 tile(p,[0xca6956,0xf2b477,0x489594,0xd17b79][i%4],0,h/2,0,w,h,5)
 for(let a of [-1,1]){
  tile(p,oak,3*a,h*.5,2.56,.24,h,.34)
  for(let y of [1.65,h-1.7])pane(p,1.85*a,y,2.59,1.23,1.85)
  let roof=tile(p,i%2?0x25485c:0x783945,a*1.75,h+.92,0,4.34,.45,6.2);roof.rotation.z=-a*.58
  tile(p,plum,2.2*a,h+.8,-.7,.65,2.8,.7)
 }
 for(let j=0;j<10;j++)tile(p,oak,0,h+j*.2,0,6.3-j*.61,.23,5)
 for(let j=0;j<13;j++)tile(p,j%2?cream:0xb83639,(j-6)*.47,3.16,3.05,.474,.22,1.36).rotation.x=.22
 tile(p,plum,0,1.29,2.65,1.55,2.58,.25);box(p,gold,.51,1.22,2.8,.16,.16,.16)
 tile(p,oak,0,3.97,2.6,6.41,.29,.21)
}
for(let i=-3;i<=3;i++)house(i*6.55,-11-abs(i)*.7,i+4)
for(let i of [-1,1])for(let j=0;j<3;j++)house(i*(8.8+j*.54),-5+j*6,j+(i+1))
for(let x=-9;x<=9;x++)for(let z=-6;z<7;z++)tile(world,[0xac7f76,0x936e6c,0xb4857b][Math.floor(rnd()*3)],x*1.5+(z%2)*.75,-.12,z,1.49,.23,.987)
for(let i of [-1,1]){
 let p=group(world,'lantern',4.1*i,0,-3.7)
 box(p,night,0,2,0,.19,4,.19);box(p,night,0,.49,0,.43,1,.43);box(p,lit,0,4.11,0,.54,.92,.54)
 for(let y of [3.61,4.62])box(p,plum,0,y,0,.83,.2,.83)
 gem(p,gold,0,4.91,0,.34)
}
for(let j=-8;j<=8;j++){
 let y=6.7+j*j*.031
 tile(world,plum,j*.81,y,-4,.85,.047,.05).rotation.z=.076*j
 gem(world,[0xff3557,0x45ded0,gold][(j+9)%3],j*.81,y-.38,-4,.36,.58,.06)
}
for(let j=0;j<2;j++){
 let p=j?room:world
 if(j){
 tile(p,0x28646b,0,4,-4,19,13,.4)
 for(let i=-14;i<=14;i++){tile(p,0x663443,i*.62,1,-3.7,.6,2,.2);tile(p,i%2?oak:0x934d38,i*.86,-.09,0,.85,.17,17)}
 for(let y of [2,6.3])tile(p,oak,0,y,-3.45,19,.22,.4)
 for(let i of [-1,1]){
 pane(p,i*3.45,4,-3.66,3,3.7)
 for(let k=0;k<3;k++)box(p,0x9c3548,i*(4.83+k*.22),3.88,-3.22,.32,4.89,.38)
 }
 for(let k=-1;k<=1;k+=2){tile(p,plum,k*6.1,3,0,.36,9,12);for(let i=0;i<4;i++)tile(p,oak,k*5.67,1+i*1.42,-1,1,.18,4)}
 }
}
function disk(p,c,x,y,z,rad,d){
 let m=new T.Mesh(new T.CylinderGeometry(rad,rad,d,48),new T.MeshStandardMaterial({color:c,roughness:.4}))
 m.position.set(x,y,z);m.rotation.x=PI/2;p.add(m);return m
}
const clock=group(scene,'clock',0,4.12,-3.24)
disk(clock,plum,0,0,0,1.56,.22);disk(clock,cream,0,0,.14,1.37,.1)
ring(clock,gold,0,0,.23,1.4,.076)
for(let i=0;i<12;i++)box(clock,plum,sin(i*PI/6)*1.14,cos(i*PI/6)*1.14,.22,.09,i%3?.18:.32,.052).rotation.z=-i*PI/6
const minute=group(clock,'minute',0,0,.3),hour=group(clock,'hour',0,0,.26)
box(minute,0xa52b42,0,.49,0,.098,1.24,.07);box(hour,night,0,.39,0,.14,.87,.07);disk(clock,gold,0,0,.37,.14,.1)
const [K,L,M]=['Kavi','Lumen','Mira'].map(n=>{let a=make(n);scene.add(a);return a})
const counter=group(scene,'counter')
for(let j of [-1,1])for(let k of [-1,1])box(counter,plum,j*2.88,1,k*.71,.27,2,.28)
box(counter,oak,0,1.8,0,6.55,.47,2.15)
box(counter,0xffb873,0,2.06,0,6.74,.135,2.22)
for(let i=-3;i<=3;i++)box(counter,teal,i*.93,1.57,1.09,.92,.85,.08)
const label=sign(counter,'BAKERY',0,1.6,1.17,3.25,.74)
function loaf(p,burnt=false){
 let q=group(p,'loaf');box(q,burnt?0x381e28:0xd87828,0,0,0,1.35,.68,.81,.24)
 for(let i=-1;i<=1;i++)box(q,burnt?0x62322b:0xffd16c,i*.32,.31,0,.1,.07,.66).rotation.y=-.29
 return q
}
const toast=loaf(scene,true),bread=loaf(scene)
const plate=disk(scene,0xfef1d8,0,2.15,0,1,.065);plate.rotation.x=0
const rim=ring(scene,teal,0,2.2,0,.89,.034);rim.rotation.x=PI/2
const bed=group(scene,'bed',-.92,0,.34)
box(bed,oak,0,1,0,3.7,.77,4.8);box(bed,cream,0,1.48,0,3.66,.5,4.87,.21)
box(bed,plum,0,1.73,-2.23,3.76,3.5,.35)
box(bed,snow,0,2.27,-1.68,3.11,1.47,.71,.3)
box(bed,teal,0,1.97,.91,3.78,.93,3.55,.16)
for(let i=-2;i<=2;i++)box(bed,0x52afa5,i*.72,2.44,.94,.05,.05,3.36)
box(bed,cream,0,2.42,-.7,3.8,.29,.5)
const bottle=group(scene,'vial')
box(bottle,0x1a506f,0,.82,0,1.35,1.6,1.12,.18);box(bottle,teal,0,1.71,0,.76,.53,.69)
box(bottle,gold,0,2,0,.91,.3,.83);box(bottle,cream,0,.82,.572,1.18,.97,.05)
for(let i of [0,1])box(bottle,0xd9364e,0,.82,.61,i?.22:.7,i?.72:.22,.04)
const price=sign(scene,'1,000',.56,1.8,1.28,2.18,.95,'#922531')
const jar=group(scene,'jar')
for(let j of [-1,1])ring(jar,teal,0,j*.78,0,.64,.08).rotation.x=PI/2
let glass=new T.Mesh(new T.CylinderGeometry(.66,.66,1.54,16),new T.MeshPhongMaterial({color:0x84ffff,transparent:true,opacity:.23,depthWrite:false}));jar.add(glass)
for(let a of [0,1.55,3.14,4.7])rod(jar,teal,[.64*sin(a),-.78,.64*cos(a)],[.64*sin(a),.78,.64*cos(a)],.025)
const count=sign(scene,'32',0,1.59,1.31,1.6,.77)
function token(){
 const q=group(scene,'coin')
 disk(q,0xec8b0e,0,0,0,.72,.19);disk(q,0xffc526,0,0,.102,.63,.044)
 ring(q,'!ffdd42',0,0,.14,.652,.037);gem(q,'!fff187',0,0,.16,.31,.47,.087)
 for(let i of [-1,1])gem(q,cream,i*.425,0,.15,.054)
 return q
}
const coin=token()
const N=2100,coins=new T.InstancedMesh(new T.CylinderGeometry(.35,.35,.115,14),new T.MeshStandardMaterial({color:0xffc22d,metalness:.23,roughness:.34,emissive:0x703100}),N)
scene.add(coins);coins.frustumCulled=false
const tmp=new T.Object3D(),rand=Array.from({length:N},()=>Array.from({length:6},rnd))
const flakes=new T.InstancedMesh(new T.OctahedronGeometry(.043),new T.MeshBasicMaterial({color:0xfff8db}),440);scene.add(flakes);flakes.frustumCulled=false
const tear=gem(L.getObjectByName('head'),'!94ecff',.34,-.07,.75,.062,.122,.049)
scene.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh){o.castShadow=!o.material.transparent;o.receiveShadow=true}})
const get=(a,n)=>a.getObjectByName(n)
const clamp=x=>min(1,max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
const captions=[
[0,'In this town,'],[1.24,'your first lie'],[2.06,'of the day'],[2.66,'turns into gold.'],[4.11,'The bigger the lie,'],[5.43,'the more you get.'],
[7,'I told the baker'],[7.94,'I loved his'],[8.66,'burnt bread.'],[9.93,'One coin.'],[11.33,'My sister Lumen'],[13,'always spent'],[13.72,'her lie'],[14.27,'before I even'],[15.24,'woke up.'],[16.18,'Every morning,'],[17.12,"she’d give me"],[17.8,'her breakfast'],[18.48,'and say she’d'],[19.5,'already eaten.'],[20.92,'I never once'],[22.35,'saw her eat.'],[24.22,'Then,'],[25.05,'one winter,'],[26.37,'I got sick.'],[28,'The last bottle'],[29,'of medicine'],[29.7,'cost a thousand'],[30.97,'coins.'],[32.27,'Lumen emptied'],[33.13,'our whole jar.'],[34.65,'Thirty-two.'],[36.4,'It was almost'],[37.23,'midnight.'],[38.4,'She’d get'],[38.96,'one more lie.'],[40.73,'I asked her'],[41.44,'to tell me'],[42.06,'I was going'],[43.08,'to be okay.'],[44.94,'She shook her head,'],[46.46,'looked right at me'],[47.44,'and said,'],[48.48,''],[48.74,'“I wish'],[49.4,'I’d never had'],[50.66,'a brother.”'],[51.87,''],[53.35,'They dug us out'],[54.65,'at sunrise.'],[56.49,'They’re still'],[57.47,'finding gold.'],[59.63,'']]
function draw(t){
 const E=(a,b)=>ease((t-a)/(b-a)),between=(a,b)=>t>=a&&t<b
 const dawn=t>=53.35,inside=between(11.29,24.2)||between(26.36,53.35),cold=between(24.2,53.35)
 world.visible=!inside;room.visible=inside
 const mode=cold?0x6688be:0xffc69f
 scene.background.set(mode);scene.fog.color.set(mode);scene.fog.density=inside?.016:.024
 sun.intensity=cold?1.22:2.86;sky.intensity=cold?1.22:1.97;sky.color.set(cold?0xaac1ff:0xfff0ff);edge.intensity=cold?1.3:2.3
 glow.position.set(-1,3.6,2.1);glow.intensity=cold?10:4
 clock.visible=!inside||between(36.35,40.7);clock.position.set(0,inside?4.12:8.6,inside?-3.24:-7.66);clock.scale.setScalar(inside?1:1.67)
 minute.rotation.z=inside?.49*(1-E(36.36,38.44)):-t*.36;hour.rotation.z=inside?.026*(1-E(36.35,38.44)):1.87
 tear.visible=between(47,53.35);tear.position.y=-.08-.46*E(48.45,51.37)
 for(let m of [K,L,M,toast,bread,plate,rim,jar,price,count,bottle,bed,counter,coin,coins])m.visible=false
 label.visible=false;flakes.visible=true
 let target=new V(),eye=new V()
 function shot(x,y,z,tx,ty,tz=0){eye.set(x,y,z);target.set(tx,ty,tz)}
 function person(p,x,y,z,turn,scale=1,walk=0,sad=0,chat=0,nod=0,look=0){
  let phase=t*8+(p===K?2:0),step=sin(phase)*walk,breath=sin(t*3+(p===K?1:0))
  p.visible=true;p.scale.setScalar(scale);p.position.set(x,y+.071*abs(step),z);p.rotation.set(0,turn,0)
  get(p,'chest').rotation.set(.03*breath+sad*.14,step*.13,.023*breath)
  get(p,'head').rotation.set(nod+.035*breath,look+.062*sin(t*2),.038*sin(t*3)+.078*sad)
  for(let s of [-1,1]){
   let k=s<0?'L':'R',blink=pow(max(0,cos(t*2.41+(p===K?1.5:0))),128)
   get(p,'lid'+k).scale.y=(1-.94*blink)*(1-.3*sad)
   get(p,'iris'+k).position.x=-s*.023+.041*sin(t*1.8)
   get(p,'brow'+k).rotation.z=-s*(sad*.41+.064*breath)
   get(p,'leg'+k).rotation.x=s*step*.59;get(p,'knee'+k).rotation.x=.13*walk+max(0,-s*step)*.43
   get(p,'arm'+k).rotation.set(-s*step*.53-.13,0,s*(.13+.036*breath))
   get(p,'elbow'+k).rotation.x=-.22-.12*walk
   if(get(p,'lip'+k))get(p,'lip'+k).rotation.z=s*(.26-.65*sad)
  }
  get(p,'mouth').scale.y=1+chat*(1.3+sin(t*26))*1.17
 }
 const arm=(p,k,a,b,out=.13)=>{get(p,'arm'+k).rotation.set(-a,0,(k==='R'?1:-1)*out);get(p,'elbow'+k).rotation.x=-b}
 function table(z=0){counter.position.set(0,0,z);counter.visible=true}
 function goldAt(x,y,z,s,spin){coin.visible=true;coin.position.set(x,y,z);coin.scale.setScalar(s);coin.rotation.set(.15*sin(4*t),spin,.12*sin(t*2))}
 if(t<7){
  let u=E(0,3.98),v=E(4,6.95)
  person(K,-1.32+u*.56,0,-3+u*3,.38,.87,1-u,.04,0,-.32)
  person(L,1.48,0,-2.1+u*1.78,-.55,1,1-u,0,0,-.07)
  arm(K,'R',.52+u*.55,.66)
  goldAt(.04,4.75+.16*sin(t*3)+.47*v,.85,.85+v*.28,.1+sin(t*2)*.45+PI*4*E(.69,3.27))
  if(t<4)shot(-1+u*1.35,5.22+u*3,6.75+u*12,0,4.77-u*.7)
  else shot(2.6-v*4,2.1+v*2,10.7-2.1*v,.18,3.66+v*.51)
 }else if(t<11.29){
  table(-.8);label.visible=true
  person(M,1.33,0,-2.2,-.41,1,0,0,0,.16)
  person(K,-.89,0,.64,.58,.9,0,.65*E(8,9),between(7.94,9.37)?1:0,.17*sin(t*6))
  arm(K,'R',1.07,.88);arm(M,'L',.96,.54)
  toast.visible=true;toast.position.set(-.42,2.85+.42*E(7,8.4)-.6*E(9,9.78),1.89);toast.rotation.z=sin(t*3)*.11
  if(t<9.8)shot(2.3-2.86*E(7,9.75),4.4,11-3.4*E(7,9.75),-.03,3.25)
  else{let k=E(9.8,10.47);goldAt(.35,4.19-k*1.25+.22*sin(k*PI),2.28,.39,2*PI*k);shot(.61,3.62,6.86,.27,3.55-.38*k,1.62)}
 }else if(t<24.2){
  let u=E(11.29,15.58),pass=E(16.92,18.38)
  table(.6)
  person(L,3.55-2.19*u,0,-1.94+.96*u,-.63,1,1-u,.32+E(20.54,23)*.66,between(18.65,20.39)?1:0,.17+.27*E(20.46,23))
  person(K,-1.5,0,-.88,.59,.82,0,.1,0,.29-.57*E(18.1,21))
  arm(L,'L',.75+.34*pass,.63);arm(L,'R',.84,.73)
  arm(K,'R',.12+.85*pass,.48+.3*pass)
  plate.visible=rim.visible=bread.visible=true
  for(let o of [plate,rim,bread]){o.position.x=1.19-2.38*pass;o.position.z=.6}
  bread.position.y=2.52;bread.rotation.y=.22
  if(t<16.1)shot(1.8-u,4.21,6.15+u*2,3.25-2.74*u,3.52-.44*u,-1)
  else if(t<18.65)shot(-.53,6.37,10.52,1.03-pass*1.96,2.67,.27)
  else if(t<20.83)shot(-.7,3.72,5.29,1.28,3.75,-.92)
  else if(t<22.3)shot(.26,3.3,4.38,-1.33,3,-.73)
  else shot(-.3,3.41,6.26-E(22.3,24.2),1.26,3.62,-1)
 }else if(t<26.36){
  let u=E(24.2,26.36)
  person(L,2-u*2,0,-5+u*5,-.25,1,1,.44,0,.18)
  shot(-3+u*2,8-4*u,16-5*u,0,4-u)
 }else if(t<27.95||between(40.7,53.35)){
  bed.visible=true
  let shake=sin(t*17)*(t<28?.057:.012)
  person(K,-.89+shake,.25,-.64,.37,.84,0,.97,between(41.36,44.43)?1:0,-.31,.24)
  person(L,1.83,0,-.17,-.52,1,0,.97,between(48.79,51.35)?1:0,.28-.17*E(46,47.71),-.19+.45*sin((t-45)*10)*E(44.94,45.24)*(1-E(46.15,46.56)))
  arm(K,'R',.56+.53*E(41,43),.69)
  arm(L,'L',.52+.55*E(41,43),.46)
  if(t<28)shot(.26,4.65,6.77-E(26.36,27.95),-.84,3.42,-.47)
  else if(t<42.14)shot(-1.17,5.12,12.87,.19,3.18)
  else if(t<44.95)shot(1.64,4,5.25-E(42.14,44.95),-.73,3.46,-.51)
  else if(t<51.69)shot(-.79+1.56*E(45,51.7),3.46,6.89-2.12*E(45,51.65),1.68,3.75,-.13)
  else shot(.47,4.41,9+4*E(51.69,53.35),.28,3.23)
 }else if(t<36.35){
  table(.08)
  person(L,-1.39,0,-1.28,.33,1,0,.98,0,.24)
  if(t<32.18){
   bottle.visible=price.visible=true;bottle.position.set(.62,2.12,.47)
   shot(1.65-1.73*E(28,32),4.75-2.43*E(28,31.56),8.83-.78*E(29,32),.54,3.34-1.09*E(29,31),.65)
  }else{
   let u=E(32.18,33.21)
   jar.visible=true;jar.rotation.z=-u*2.22;jar.position.set(.39,3.37+.64*u,.27)
   arm(L,'R',1.64,.53,.49)
   count.visible=t>=34.63
   shot(.68-.51*u,5.9-2.75*E(33.76,35.4),10.61-3.46*E(34,36),0,3.21-.98*E(34,35.6))
  }
 }else if(t<40.7){shot(1.09-1.57*E(36.35,40.7),3.63,7.1-1.51*E(36.35,40.7),0,3.89,-3.1)}
 else{
  let up=E(53.35,54.69),hug=E(54.54,56.35),back=E(56.53,60)
  person(K,-1.2+.43*hug,-1.88+up*2,.25,.69,.87,0,.36*(1-hug),0,-.15,.22)
  person(L,1.1-.42*hug,-1.84+up*1.98,-.17,-.78,1,0,.44*(1-hug),0,.26,-.27)
  arm(K,'R',.47+hug,1.08);arm(L,'L',.67+hug,.78);arm(K,'L',1.3*hug,.81);arm(L,'R',1.43*hug,.62)
  shot(-1.7+back*4,4.2+back*9.3,9.27+back*13.3,0,2.92+.84*back)
  if(t>57.5){let k=E(57.5,59.58);goldAt(2.83-1.26*k,8.63+1.29*k,4.3+10*k,.84,k*PI*4)}
 }
 if(between(32.18,36.35)||t>=51.69){
  coins.visible=true;coins.count=t<37?32:N
  for(let i=0;i<coins.count;i++){
   let [a,b,c,d,e,f]=rand[i]
   if(t<37){
    let k=E(32.71+i*.038,33.24+i*.038)
    tmp.position.set(.72+k*(-.55+(i%8-3.5)*.39),3.49+.37*sin(PI*k)-k*(1.31-.075*Math.floor(i/8)),.29+k*(Math.floor(i/8)-1.5)*.4)
    tmp.scale.setScalar(.57);tmp.rotation.set(.17*c+7*(1-k),d,3*(1-k))
   }else{
    let x=(a-.5)*17,z=(b-.5)*12,h=.38+1.96*c+1.15*abs(x)/8+.38*cos(z*2)
    let k=clamp((t-51.69-i*.00044)*1.39)
    if(!dawn){x*=.59;z*=.71;h*=1.48}
    if(!dawn&&i<470){tmp.position.set(1.6+(a-.56)*k*16,3.36+k*(b*14-2)-k*k*11,k*c*9);tmp.scale.setScalar(1-k*.72)}
    else{tmp.position.set(x,h+(1-k*k)*10,z);tmp.scale.setScalar(.89+d*.65)}
    tmp.rotation.set(f*1.73-.7+(1-k)*7,e*PI,d*1.46-.7+(1-k)*4)
   }
   tmp.updateMatrix();coins.setMatrixAt(i,tmp.matrix)
  }
  coins.instanceMatrix.needsUpdate=true
 }
 for(let i=0;i<440;i++){
  let [a,b,c,d]=rand[i],s=cold&&!inside?1.83:inside?.28:.59
  tmp.position.set((a-.5)*21+sin(t+i)*.52,(b*15+300-t*(cold&&!inside?3:.43))%15-1,c*13-8)
  tmp.scale.setScalar(s*d);tmp.updateMatrix();flakes.setMatrixAt(i,tmp.matrix)
 }
 flakes.instanceMatrix.needsUpdate=true
 camera.position.copy(eye);camera.lookAt(target)
 r.render(scene,camera);ctx.drawImage(r.domElement,0,0,1080,1920)
 const grad=ctx.createLinearGradient(0,0,0,1920)
 grad.addColorStop(0,'#1b101e49');grad.addColorStop(.28,'#160e2500');grad.addColorStop(.59,'#160e2500');grad.addColorStop(1,'#130c2399')
 ctx.fillStyle=grad;ctx.fillRect(0,0,1080,1920)
 let [at,line]=captions.filter(x=>x[0]<=t).at(-1)
 ctx.save();ctx.translate(523,(between(28,36.35)?1584:1432)+9*(1-E(at,at+.085)));ctx.font='79px Town, sans-serif';ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=16;ctx.strokeStyle='#1b1326';ctx.strokeText(line,0,0,906)
 ctx.fillStyle=/gold|lie|coin|never|thousand|brother|Thirty|midnight/.test(line)?'#ffda53':'#fff8ea';ctx.fillText(line,0,0,906);ctx.restore()
 ctx.fillStyle='rgba(255,223,144,'+(.69*E(51.67,51.82)*(1-E(51.82,52.1))+.74*E(53.09,53.35)*(1-E(53.35,53.68)))+')';ctx.fillRect(0,0,1080,1920)
}
window.draw=draw;window.ready=document.fonts.load('79px Town').then(()=>draw(0))
