import * as T from 'three'
import {group,box,rod,ring,gem,make} from './cast.mjs'
const {sin,cos,PI}=Math, V=T.Vector3, ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
export default function({width:w,height:h,fps}){
 let seed=461,rand=()=> (seed=seed*16807%2147483647)/2147483647
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(42,w/h,.07,180),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
 r.setSize(w,h);document.body.append(r.domElement)
 let canvas=document.createElement('canvas');canvas.width=w;canvas.height=h
 let ctx=canvas.getContext('2d')
 let sky=new T.Mesh(new T.SphereGeometry(110,40,24),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 v;void main(){vec3 d=normalize(v);float y=d.y+.04*sin(6.*d.x);vec3 c=mix(vec3(.83,.31,.22),vec3(.265,.189,.51),smoothstep(-.16,.22,y));c=mix(c,vec3(.019,.027,.136),smoothstep(.16,.71,y));gl_FragColor=vec4(c,1.);}`}))
 scene.add(sky);scene.fog=new T.FogExp2(0x655399,.029)
 let stars=[];for(let j=0;j<4300;j++){let v=new V(rand()-.5,rand()-.27,rand()-.5).normalize().multiplyScalar(78);stars.push(...v.toArray())}
 let sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(stars,3));scene.add(new T.Points(sg,new T.PointsMaterial({color:0xffebea,fog:false,size:.19})))
 let moon=new T.Mesh(new T.SphereGeometry(13,64,32),new T.MeshBasicMaterial({color:0xffebbf,fog:false}));moon.position.set(4,26,56);scene.add(moon)
 for(let j of [14,14.6,17.7]){let m=ring(scene,0xffc28e,4,26,56,j,.054);m.material=new T.MeshBasicMaterial({color:0xffbd85,fog:false})}
 scene.add(new T.HemisphereLight(0xffebff,0x9f72f4,1.12))
 for(let [x,y,z,c,k]of [[5,6,2,0xffcc95,2.1],[-3,4,-4,0x82ceff,3.21],[1,2,6,0xff8760,1.37]]){let d=new T.DirectionalLight(c,k);d.position.set(x,y,z);scene.add(d)}
 const stone=0x232245,blue=0x444471,gold=0xd38a42,lit='!ff963c'
 for(let i=0;i<85;i++){let t=rand()*6.283,d=16+rand()*34,y=-6+rand()*14,x=sin(t)*d,z=cos(t)*d
 let tower=group(scene,'ruins',x,y,z);tower.rotation.y=t
 box(tower,stone,0,-10,0,3,20,3,0)
 for(let j=0;j<3;j++)box(tower,blue,0,-j*.53,0,3.8-j*.21,.38,3.8-j*.21,0)
 if(i%2){gem(tower,blue,0,1.087,0,2,3,2);box(tower,lit,0,-3,-1.51,.15,3,.04,0)}
 }
 for(let j=0;j<24;j++){let t=j*PI/12,g=group(scene,'shrine');g.rotation.y=t
 box(g,j%2?stone:blue,0,-.317,4.91,1.26,.543,2.24)
 if(Math.abs(sin(t))>.6&&j%2===1){let H=2+rand()*5;box(g,stone,0,H/2,5.7,.744,H,.729)
 for(let k of [0,.233,H-.41,H-.11])box(g,gold,0,k,5.7,.89,.106,.89)
 gem(g,lit,0,H+.542,5.7,.224,.46,.22);box(g,lit,0,H*.61,5.328,.057,H*.446,.044)}
 }
 rod(scene,stone,[0,-1,0],[0,-.03,0],4.48,4.48,48)
 for(let radius of [2.5,2.61,3.84,4.024,5.29])ring(scene,radius===2.61?lit:gold,0,0,0,radius,.024).rotation.x=PI/2
 for(let i=0;i<32;i++){let g=group(scene,'inlay');g.rotation.y=i*PI/16;gem(g,gold,0,-.007,3.27,.12,.034,i%2?.213:.491)}
 let shade=new T.Mesh(new T.CircleGeometry(1,48),new T.MeshBasicMaterial({color:0x0b0920}));shade.rotation.x=-PI/2;shade.scale.set(1.24,.76,1);scene.add(shade)
 const hero=make(0),big=make(12),baby=make(12);scene.add(hero,big,baby)
 let get=(o,n)=>o.getObjectByName(n),head=get(hero,'head'),dragon=get(big,'head'),child=get(baby,'head')
 const smile=[-1,1].map(s=>box(head,0x482431,s*.171,-.227,.684,.112,.046,.035))
 const egg=group(scene,'egg',0,2.61,1.269)
 let shell=new T.Mesh(new T.IcosahedronGeometry(.656,2),new T.MeshStandardMaterial({color:0xffc589,emissive:0xf27415,emissiveIntensity:.32,flatShading:true}));shell.scale.y=1.206;egg.add(shell)
 for(let j=0;j<10;j++){let p=group(egg,'glyph');p.rotation.y=j*PI/5;gem(p,gold,0,-.243,.598,.126,.249,.078);gem(p,lit,0,-.237,.689,.05,.106,.024)}
 let cracks=[]
 for(let j=0;j<5;j++){let q=group(egg,'split');q.rotation.y=j*1.22;let prev
 for(let k=0;k<=8;k++){let y=-.59+k*.161,x=rand()*.23-.11,z=Math.sqrt(.666**2-(y/1.207)**2-x*x)
 if(k)cracks.push([rod(q,'!ffffbb',prev,[x,y,z],.024,.019),k]);prev=[x,y,z]}}
 let magic=new T.PointLight(0xff912d,4,5);scene.add(magic)
 const dust=[],bits=[]
 for(let j=0;j<166;j++)dust.push([gem(scene,j%3?lit:'!fffec4',rand()*13-6.5,0,rand()*14-7,.009+rand()*.015),rand()*11,rand()])
 for(let j=0;j<45;j++)bits.push([gem(scene,j%3?lit:0xffcc84,0,0,0,.027+rand()*.046,.136,.046),new V(rand()*6-3,rand()*5+1,rand()*6-3)])
 function glow(point,size,color,power){
 let v=point.clone().project(cam);if(v.z>1||v.z<0)return
 let x=(v.x+1)*w/2,y=(1-v.y)*h/2,rad=w*size,g=ctx.createRadialGradient(x,y,0,x,y,rad)
 g.addColorStop(0,'rgba('+color+','+power+')');g.addColorStop(.39,'rgba('+color+','+power*.34+')');g.addColorStop(1,'rgba('+color+',0)');ctx.fillStyle=g;ctx.fillRect(x-rad,y-rad,rad*2,rad*2)}
 return frame=>{
 let t=frame/fps,E=(a,b)=>ease((frame-a)/(b-a)),burst=E(281,286)*(1-E(286,304)),age=Math.max(0,t-9.5),nod=E(351,413),turn=E(298,370)
 let y=2.58+.032*sin(3*t)+.153*E(97,126)+.036*sin(47*t)*E(225,281)
 egg.position.y=y;egg.rotation.z=.059*sin(44*t)*E(229,284)
 egg.visible=frame<286;cracks.forEach(([m,k])=>m.visible=frame>220+Math.floor((k-1)/3)*22)
 shell.material.emissiveIntensity=.16+.36*E(220,285)+burst*3
 magic.position.set(0,y+.09,1.99);magic.intensity=3.16+sin(t*5)*.38+burst*28+E(214,277)*3-E(297,322)*5.4
 smile.forEach((m,j)=>{m.visible=frame>300;m.rotation.z=(j*2-1)*.58*E(300,337)})
 let look=E(74,109)-E(180,215)
 head.rotation.set(.218-.552*look+.066*sin(t*2.179),.22*look+.417*turn,.093*sin(t*1.7))
 for(let s of [-1,1]){let k=s<0?'L':'R'
 get(hero,'arm'+k).rotation.set(-.83-(y-2.58)*.93,0,-s*.12)
 get(hero,'elbow'+k).rotation.set(-1.05,-s*.07,-s*.519)
 get(hero,'eye'+k).scale.y=1-.94*Math.pow(Math.max(0,cos(2.161*t+.55)),160)
 get(big,'wing'+k).rotation.set(.1,s*(.392+.38*sin(t*3.518)),s*(.24+.376*sin(t*3.518)))
 get(baby,'wing'+k).rotation.set(0,s*(.546+.394*sin(t*10)+.694*turn),s*(.255+.384*sin(t*10)))
 get(big,'eye'+k).scale.y=1-.524*nod
 get(baby,'eye'+k).scale.y=1-.615*E(404,422)}
 get(baby,'jaw').rotation.x=.08+.3*Math.max(0,sin(age*9))*E(290,309)
 get(big,'jaw').rotation.x=.081+.382*(E(148,178)-E(186,210))
 child.rotation.x=-.22-.202*nod+.085*sin(age*6)
 baby.visible=frame>=285;baby.scale.setScalar(.284*E(284,302))
 baby.position.set(0,2.488+.062*E(290,309)+.044*sin(age*5),1.27);baby.rotation.y=.018+1.476*turn
 big.visible=frame<75||(frame>=135&&frame<210)||frame>=345
 let intro=frame<75,close=frame>=135&&frame<210
 big.rotation.y=intro?3.27:close?3.472:-1.564
 big.scale.setScalar(intro?1.546:1.31)
 dragon.rotation.x=intro?.358:close?.284+.161*E(141,197):.31+.11*nod
 let target=intro?new V(.667*sin(t),11.06-2.116*E(0,76)+.21*cos(t*3.518),10.36-3.644*E(0,76)):close?new V(.253*sin(t*3),6.48-1.295*E(135,199),4.468-1.158*E(135,209)):new V(4.37-1.46*nod,5.97-1.549*nod+.039*sin(t*5),1.27)
 big.position.set(0,0,0);big.position.copy(target.sub(dragon.getWorldPosition(new V())))
 // Anticipate the wing beat, brace, shield the hatch, relax.
 const beat=(a,b,c,d)=>E(a,b)-E(c,d),pulse=(t,w)=>Math.exp(-(((frame-t)/w)**2))
 const fear=beat(78,104,195,219),flinch=beat(267,284,292,309),relief=E(299,333)
 const inhale=sin(3.03*t),brace=beat(39,69,187,221)+flinch
 const torso=get(hero,'chest'),hips=get(hero,'hips')
 const dip=.057*brace+.024*(1-inhale)+.056*pulse(287,4)
 hips.position.y=1.68-dip
 torso.rotation.set(.055*brace-.047*relief,.085*sin(t*1.34)+turn*.087,.027*sin(2.2*t))
 head.rotation.x+=-.585*beat(4,51,69,75)+.119*flinch+.086*relief+.046*pulse(330,6)
 head.rotation.z+=-.111*fear+.152*relief
 head.rotation.y+=.127*beat(86,95,106,121)
 const wide=beat(86,103,138,177)+.71*beat(296,303,315,325)
 const blink=Math.max(...[82,126,226,297,352,424].map(j=>pulse(j,1.8)),flinch)
 smile.forEach(m=>m.visible=false)
 let mouth=get(hero,'mouth')
 mouth.scale.set(1-.491*wide+.264*relief,1+1.844*wide+.838*relief,1)
 get(hero,'tongue').visible=wide>.25||relief>.2
 const raise=.061*E(100,124)+.104*relief
 for(let s of [-1,1]){
  const k=s<0?'L':'R',joint=(actor,key)=>get(actor,key+k)
  let bend=Math.acos(1-dip/1.56)
  joint(hero,'leg').rotation.x=-bend;joint(hero,'knee').rotation.x=2*bend
  joint(hero,'lid').scale.y=(1-.949*blink)*(1+.085*wide-.239*relief)
  joint(hero,'iris').position.set(-s*.032+.041*turn+.018*sin(t*3),.049*beat(79,90,187,202)-.033*E(208,219),.049)
  const brow=joint(hero,'brow')
  brow.position.y=.214+.106*wide+.039*relief+.032*s*fear
  brow.rotation.z=s*(.182-.49*fear-.25*relief+.061*flinch)
  let lip=joint(hero,'lip');lip.visible=wide<.27;lip.position.set(s*(.126+.024*relief),.065*relief-.016*brace,0);lip.rotation.z=s*(.76*relief-.362*brace)
  joint(hero,'arm').rotation.x-=raise+.084*flinch
  joint(hero,'arm').rotation.z+=s*.026*sin(t*4)
  joint(hero,'elbow').rotation.z-=s*(.074*brace+.164*relief)
  joint(hero,'hand').rotation.x=.106*sin(t*2)-.23*relief
  for(const [actor,young] of [[big,false],[baby,true]]){
   const relax=young?E(382,419):nod
   const blinkD=young?Math.max(pulse(315,2),pulse(411,4)):Math.max(pulse(152,2.55),pulse(421,6))
   joint(actor,'eye').scale.setScalar(young?1.168:1)
   joint(actor,'lid').scale.y=(1-.939*blinkD)*(1-.339*relax)
   joint(actor,'brow').rotation.z=s*((young?-.1:.283)-.335*relax)
   joint(actor,'iris').position.x=-s*.055+(young?.043:-.057)*turn
   joint(actor,'iris').scale.x=young?1.92:1+.57*relax
   joint(actor,'fore').rotation.x=-.254+.268*sin(3*t+s*.4)
   joint(actor,'hind').rotation.x=.3+.143*sin(3*t+s*.4)
   joint(actor,'wing').rotation.x+=.213*cos(t*(young?10:3.518)+s*.15)
   for(let j=0;j<7;j++)get(actor,'tail'+j).rotation.y=-.281+.134*sin(t*3-j*.6)
  }
 }
 for(let j=0;j<6;j++){
  get(hero,'fold'+j).rotation.set(-.157+.321*sin(6*t-j*.61),.22+.153*cos(4*t-j*.6),.113*sin(t*5-j*.526))
 }
 egg.position.y+=raise*.59-dip
 egg.position.x=torso.rotation.y*1.15
 baby.position.y+=.073+.094*pulse(317,5)
 baby.position.x+=.15*turn
 child.rotation.z=.236*sin(age*4)*(1-nod)+.115*nod
 child.rotation.y=.197*sin(age*5)*(1-nod)
 get(baby,'jaw').rotation.x=.071+.352*(pulse(310,3)+pulse(320,3)+pulse(337,3)+pulse(404,3)+pulse(430,3))
 const anchor=dragon.getWorldPosition(new V())
 dragon.rotation.z=.085*sin(t*2)+.111*nod
 dragon.rotation.y=.119*sin(t*2.51)*(1-nod)
 get(big,'neck').rotation.x=.097*sin(t*2.71)+.193*nod
 big.position.set(0,0,0);big.position.copy(anchor.add(new V(.162*nod,.084*nod,0)).sub(dragon.getWorldPosition(new V())))
 // A smaller hatchling leaves a line of sight to the courier's reaction.
 baby.scale.multiplyScalar(.832)
 baby.position.x+=.291*E(288,328)
 baby.position.y-=.076
 head.rotation.x-=.184*relief
 for(const s of [-1,1]){
  const k=s<0?'L':'R'
  get(baby,'wing'+k).rotation.z-=s*.526*relief
  get(big,'iris'+k).position.x+=.105*turn
  get(hero,'ankle'+k).rotation.x=-Math.acos(1-dip/1.56)
 }
 const nose=child.localToWorld(new V(0,.02,1.701))
 const muzzle=dragon.localToWorld(new V(0,.052,1.702))
 big.position.addScaledVector(nose.sub(muzzle),E(378,413)*.995)

 dust.forEach(([m,u,v])=>{m.position.y=(u+t*(v+.415))%11;m.scale.setScalar(.016*(1.1+.833*sin(t*3+u*3)))})
 bits.forEach(([m,v],j)=>{m.visible=age>0&&age<1.536;m.position.copy(v).multiplyScalar(age+.11);m.position.y+=2.697-4.905*age*age;m.position.z+=1.269;m.rotation.set(j+age*9,j*3+age*6,age*9)})
 const shot=(x,y,z,a,b,c,fov)=>{cam.position.set(x,y,z);cam.lookAt(a,b,c);cam.fov=fov;cam.updateProjectionMatrix()}
 if(intro)shot(-2.68+t*.32,2.07,-10.73+1.12*t,0,5,2,51)
 else if(frame<135)shot(1.851-.96*E(75,135),3.713,7.86-1.19*E(75,135),0,3.469,.589,42)
 else if(close)shot(-3.338+.65*E(135,209),5.33,-5.669+.612*E(135,209),0,5.974-.712*E(135,209),3.27,45)
 else if(frame<285)shot(-1.865+1.644*E(210,285),3.184,5.96-.914*E(210,285),0,2.786,1.24,42)
 else if(frame<345)shot(-.15-1.74*E(285,345),3.553,5.136+2.719*E(285,345),0,3.162,1.33,43)
 else shot(-.33-1.47*E(345,449),4.064,11.774-3.235*E(345,449),1.261-.261*nod,4.336-.571*nod,1.137,43)
 sky.position.copy(cam.position);r.render(scene,cam);ctx.globalCompositeOperation='source-over';ctx.drawImage(r.domElement,0,0)
 ctx.globalCompositeOperation='lighter'
 glow(moon.position,.86,'254,105,44',.32)
 glow(egg.position,.423,'255,103,16',frame<286?.225:.071)
 if(big.visible)for(let k of ['eyeR','eyeL'])glow(get(big,k).getWorldPosition(new V()),.128,'255,113,11',.302)
 if(burst)glow(egg.position,1.88,'255,218,164',burst)
 ctx.globalCompositeOperation='source-over'
 let g=ctx.createRadialGradient(w/2,h*.476,w*.33,w/2,h*.5,h*.63);g.addColorStop(0,'#07031c00');g.addColorStop(1,'#07031cb5');ctx.fillStyle=g;ctx.fillRect(0,0,w,h)
 return canvas.toDataURL('image/jpeg',.97)
 }
}
