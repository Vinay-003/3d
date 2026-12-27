 for(const o of scene.children)if(o.name==='tower'&&o.position.z>0)o.visible=false
 // Atlas joint axes. Hold the supporting ankle in world space during the windup.
 const D=PI/180
 function rig(p,q){
  let a=get(p,'chest')
  a.rotation.set(q.lean*D,q.twist*D,q.roll*D)
  get(p,'head').rotation.set(...q.head.map(n=>n*D))
  for(let k of ['L','R']){
   const s=k==='R'?1:-1,[swing,out,bend]=q['arm'+k],[lift,apart,knee]=q['leg'+k]
   get(p,'arm'+k).rotation.set(-swing*D,0,s*out*D)
   get(p,'elbow'+k).rotation.x=-bend*D
   get(p,'leg'+k).rotation.set(-lift*D,0,s*apart*D)
   get(p,'knee'+k).rotation.x=knee*D
   get(p,'ankle'+k).rotation.x=(lift-knee)*D
  }
 }
 const guard={lean:9,armL:[26,12,85],armR:[43,16,63],legL:[41,0,37],legR:[6,0,48]}
 const load={lean:23,twist:26,armL:[-26,19,54],armR:[54,14,75],legL:[99,4,121],legR:[33,0,81],head:[-20,-19,0]}
 const strike={lean:-33,twist:-17,armL:[-53,16,23],armR:[64,24,49],legL:[119,0,4],legR:[8,0,18],head:[27,17,0]}
 const brace={lean:12,armL:[25,15,91],armR:[38,10,79],legL:[8,0,37],legR:[41,0,48]}
 const hit={lean:-12,armL:[-21,33,57],armR:[-32,32,62],legL:[12,0,39],legR:[21,0,50],head:[-13,0,0]}
 const plate=box(get(B,'chest'),0x263551,0,.917,.862,1.72,1.045,.105)
 const rp=rippleOverlay(plate),u=rp.material.uniforms;u.uCenter.value.set(0,0,.054)
 for(let j of [-1,1])box(plate,acid,0,j*.434,.056,1.49,.035,.018)
 const charge=lamp(0xff7720,0,6),contact=lamp(0xffbb55,0,9)
 const haloFX=[0,1,2].map((_,j)=>ring(scene,j===1?ember:white,0,0,0,1,.018))
 const bits=Array.from({length:85},()=>[gem(scene,rnd()<.6?white:ember,0,0,0,.046),rnd()*PI*2,2+11*rnd(),rnd()-.5])
 const chunks=[]
 for(let x=0;x<3;x++)for(let y=0;y<9;y++)for(let z=0;z<5;z++){
   const p=box(scene,y%4===1?ice:deck,0,0,0,.423,.708,.748)
   chunks.push([p,new V(4.85+x*.44,.355+y*.72,-1.3+z*.76),new V(-.72+rnd()*4.9,1+rnd()*6,rnd()*8-4),rnd()*7])
 }
 const boot=()=>get(A,'ankleL').localToWorld(new V(0,-.12,.604))
 function place(p,q,yaw,side,x,z){
  rig(p,q);p.position.set(0,0,0);p.rotation.set(0,yaw,0)
  let foot=get(p,'ankle'+side).getWorldPosition(new V())
  p.position.set(x-foot.x,.12-foot.y,z-foot.z)
 }
 function hero(q){
  place(A,q,1.51,'R',-1.24,-.6)
  get(A,'ankleL').rotation.x=.183
 }
 hero(mix(guard,strike,1))
 const mark=boot()
 const chest=()=>plate.localToWorld(new V(0,0,.054))
 const shadow=[A,B].map(()=>{let m=new T.Mesh(new T.CircleGeometry(1,32),new T.MeshBasicMaterial({color:0x070619}));m.rotation.x=-PI/2;scene.add(m);return m})
 function finisher(f){
  let E=(a,b)=>smooth((f-a)/(b-a)),hold=f>=46&&f<56,age=max(0,(f-56)/30),t=f/30
  const q=mix(mix(mix(guard,load,E(0,40)),strike,E(40,46)),guard,E(58,79))
  hero(q)
  get(A,'ankleL').rotation.x=lerp(.183,(q.legL[0]-q.legL[2])*D,E(60,79))
  place(B,mix(brace,hit,E(42,46)),-1.07,'L',0,0)
  B.position.add(mark.clone().sub(chest()))
  B.position.x+=2.18*(1-E(13,46));B.position.y*=E(38,46)
  const fly=1-(1-clamp(age/.925))**2
  B.position.x+=3.66*fly; B.position.y+=1.7*4*fly*(1-fly)
  B.rotation.x=-.95*fly
  if(hold&&boot().distanceTo(chest())>.0001)throw Error('missed contact')
  const flashPower=f<46?0:Math.exp(-.43*(f-46))
  const glow=E(4,39)*(1-E(46,51))
  charge.position.copy(boot()).add(new V(0,.07,.26));charge.intensity=glow*(16+4*sin(f*.65))
  contact.position.copy(mark);contact.position.z+=1;contact.intensity=90*flashPower
  rp.visible=f>=46&&f<65;u.uRadius.value=.12+E(46,57)*1.4;u.uTime.value=t*2;u.uAmp.value=1-E(54,65);u.uRings.value=34;u.uSpot.value=.235
  haloFX.forEach((o,j)=>{
   o.visible=f>=9&&f<66;o.position.copy(f<46?boot():mark)
   o.scale.setScalar(f<46?.135+glow*(.17+j*.077+.054*sin(f*.51+j)):.12+(f-46)*(.075+j*.024))
   o.rotation.set(j*.48,.2+j*.38,t*3)
  })
  bits.forEach(([p,a,v,z])=>{let k=(f-46)/30;p.visible=k>=0&&k<.63
   p.position.copy(mark).addScaledVector(new V(cos(a),sin(a),z),k*v);p.position.y-=7*k*k;p.rotation.z=a-PI/2;p.scale.set(.019,.147*(1-clamp(k/.65)),.019)})
  chunks.forEach(([p,base,v,j])=>{
   let k=max(0,(f-70-j*.31)/30)
   p.position.copy(base).addScaledVector(v,k);p.position.y=max(.33,p.position.y-7.83*k*k);p.rotation.set(k*j,k*3,k*j*.73)
  })
  shadow.forEach((m,i)=>{let p=i?B:A;m.position.set(p.position.x,.017,p.position.z);m.scale.set(1.25,.84,1)})
  seeds.forEach(([x,y,z,v],i)=>{let k=i*6,Y=(y+1600-filmTime*(13+v*5))%16;drop.set([x+Y*.14,Y,z,x+Y*.14+.032,Y+.215,z],k)})
  geo.attributes.position.needsUpdate=true
  let follow=E(56,83)
  cam.position.set(-.83+.83*E(0,46)+follow*3.63,2.19+1.5*follow,21.7-2.12*E(0,46)+follow*3.8)
  focus.set(.16+follow*3.91,2.52+.34*follow,.17)
  if(f>=80){cam.position.set(-.45+E(80,120)*2,3.26,24.55);focus.set(2.91,2.81,0)}
  cam.fov=45;cam.lookAt(focus);cam.updateProjectionMatrix();dome.position.copy(cam.position)
  return {flashPower}
 }
 function composite({flashPower}){ctx.drawImage(renderer.domElement,0,0);ctx.fillStyle='rgba(255,224,157,'+flashPower*.38+')';ctx.fillRect(0,0,w,h)}
 // Signed shoulder rotation opens alternating lines of attack.
 const fist=(side,extend=true)=>({...guard,lean:extend?16:6,twist:(side==='L'?1:-1)*(extend?32:-27),
  head:[-10,(side==='L'?-1:1)*19,0],['arm'+side]:extend?[87,4,7]:[-39,34,94]})
 const tuck={...guard,lean:43,twist:18,head:[-30,-8,9],legR:[54,0,109],legL:[84,0,102],armL:[7,25,130]}
 const hurt={...hit,lean:-24,roll:12,head:[-26,25,-9],twist:-14}
 const high={...brace,lean:-13,armR:[142,18,26],armL:[67,21,66],head:[9,15,0]}
 const cut={...brace,lean:29,twist:-18,armR:[65,8,17],head:[-17,20,0]}
 const block={...guard,armL:[67,11,82],armR:[60,12,71],lean:2}
 const hop={...load,legR:[84,12,129],armR:[-31,27,54]}
 const down={...tuck,lean:62,head:[25,7,0],armL:[12,4,18],armR:[-24,18,25]}
 const orange=[[0,guard],[13,block],[19,block],[27,hit],[42,tuck],[55,fist('L',false)],[63,fist('L')],[72,guard],[80,fist('R',false)],[86,fist('R')],[91,block],[96,guard],[103,tuck],[116,guard],[124,tuck],[137,hop],[148,guard],[153,tuck],[161,guard],[168,hurt],[181,down],[190,tuck],[198,guard],[208,fist('L',false)],[216,fist('L')],[224,guard],[234,fist('R',false)],[240,block],[250,fist('L')],[264,{...fist('L'),lean:-12}],[276,cut],[286,{...hit,armL:[53,22,35]}],[302,hurt],[315,guard],[396,guard],[418,block],[432,guard]]
 const green=[[0,high],[10,{...high,twist:32}],[19,cut],[30,cut],[47,brace],[59,brace],[66,{...hit,roll:-19}],[79,brace],[86,block],[91,fist('L',false)],[96,fist('L')],[107,cut],[117,brace],[125,tuck],[135,{...tuck,twist:-43,armR:[41,5,11]}],[146,{...tuck,twist:32}],[154,brace],[162,cut],[170,brace],[182,high],[191,{...tuck,armR:[48,5,3]}],[200,cut],[212,brace],[220,hit],[233,brace],[240,block],[253,cut],[270,{...brace,lean:-21}],[284,brace],[292,hurt],[315,brace],[396,down],[406,tuck],[419,hop],[431,fist('R',false)]]
 const clashes=[[438,1,'R'],[459,0,'L'],[478,1,'L'],[498,0,'R'],[515,1,'R']]
 for(let [n,b,s] of clashes){
  let atk=b?green:orange,def=b?orange:green
  atk.push([n-6,fist(s,false)],[n,fist(s)],[n+3,fist(s)],[n+9,guard])
  def.push([n-5,guard],[n,block],[n+6,s==='L'?tuck:hurt],[n+10,guard])
 }
 for(let arr of [orange,green]){
  let s='L'
  arr.push([528,tuck],[546,fist(s,false)],[557,{...fist(s,false),lean:-18}],[565,fist(s)],[575,fist(s)],[585,hurt],[599,down])
  arr.sort((a,b)=>a[0]-b[0])
 }
 function tween(keys,f,blend=lerp){
  let i=keys.findIndex(k=>k[0]>f)
  if(i<0)return keys.at(-1)[1]
  if(!i)return keys[0][1]
  let [a,x]=keys[i-1],[b,y]=keys[i]
  return blend(x,y,smooth((f-a)/(b-a)))
 }
 const endPoint=(p,s)=>get(p,'hand'+s).getWorldPosition(new V())
 const rods=[1,-1].map(s=>{
  let r=new T.Group();scene.add(r)
  box(r,alloy,0,s*1.24,0,.155,2.48,.155)
  box(r,acid,0,s*1.23,.08,.06,2.42,.026)
  for(let j=0;j<7;j++)box(r,j===5?white:deck,0,s*(.34+j*.33),0,.21,.118,.21)
  box(r,acid,0,s*2.45,0,.245,.27,.245)
  return r
 })
 const caps=[A,B].map((p,i)=>{
  let g=new T.Group();scene.add(g)
  box(g,i?0x4f6976:0xca390d,0,0,0,1.04,.5,1.18)
  for(let j of [-1,1])box(g,i?acid:ember,j*.32,.26,0,.081,.05,1.1)
  return g
 })
 const events=[[19,0,3.33],[86,0,3.25],[96,-.54,2.49],[162,-.6,3],[191,-.39,.14],[250,0,2.9],[286,0,3],[386,4.7,2.2],...clashes.map(([n,b])=>[n,b?-.62:.62,3.35]),[565,0,3.42]]
 const spray=Array.from({length:65},()=>[gem(scene,rnd()<.45?white:ember,0,0,0,.06),rnd()*PI*2,3+rnd()*12,rnd()-.5])
 const impactLight=lamp(0xff9a48,0,8)
 const pos=(p,key)=>get(p,key).getWorldPosition(new V())
 const arcs=[0,1,2].map(i=>{
  const arc=new T.Mesh(new T.RingGeometry(1.92+i*.15,1.96+i*.14,48,1,0,1.7),new T.MeshBasicMaterial({color:i?0x8dff52:0xf5ffbd,transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}))
  scene.add(arc);return arc
 })
 const rimLight=lamp(0xb3deff,0,9)
 let filmTime=0;function pose(f){filmTime=f/30
  let E=(a,b)=>smooth((f-a)/(b-a)),kick=f>=316&&f<396
  let swing=[19,134,162,191].find(n=>f>n-10&&f<n+3)
  arcs.forEach((o,j)=>{
   o.visible=!!swing
   if(!swing)return
   let k=(f-swing+10)/13
   o.position.set(swing===134?.4:.94,swing===134?.72:2.62,1.5)
   o.rotation.set(swing===134?1.39:.18,.24,1.18+k*2.63-.17*j)
   o.material.opacity=(.83-.21*j)*sin(k*PI)
  })
  rimLight.position.set(0,5.4,3.7);rimLight.intensity=6+E(396,416)*10+E(565,585)*15
  let state=finisher(kick?f-316:f<316?0:112+(f-396)*.36)
  const val=keys=>tween(keys,f)
  if(!kick){
   let gap=val([[0,2.26],[18,1.73],[39,2],[63,1.52],[72,1.77],[86,1.47],[96,1.44],[112,2.13],[141,1.97],[162,1.76],[175,2.19],[191,2.38],[216,1.52],[230,1.83],[248,1.55],[271,1.86],[285,1.73],[304,2.54],[315,2.68],[396,2.96],[410,2.8],[435,1.4],[526,1.56],[545,2.24],[555,2.04],[565,1.42],[575,1.42],[588,2.1],[599,1.94]])
   let mid=val([[0,0],[99,0],[120,-.55],[177,-.54],[210,0],[315,.75],[396,1.88],[410,1.68],[438,-.35],[461,0],[478,-.24],[500,.31],[519,-.34],[544,0]])
   for(let [p,s,keys] of [[A,1,orange],[B,-1,green]]){
    let q=tween(keys,f,mix)
    q={...q,lean:q.lean+1.8*sin(f*.26+s),head:[q.head[0]+3*sin(f*.26),q.head[1],q.head[2]]}
    if(p===B&&f<316)q={...q,armL:q.armR,armR:q.armL,twist:-q.twist,head:[q.head[0],-q.head[1],q.head[2]]}
    rig(p,q);p.rotation.set(0,s*1.34,0)
    let jump=p===A?1.27*sin(PI*clamp((f-124)/29)):1.12*sin(PI*clamp((f-406)/30))
    let crouch=1.56*(1-cos((q.legR[2]+q.legL[2])*.25*D))
    p.position.set(mid-gap*s,jump-crouch,-s*.19)
    // Solve feet in the hip plane, stagger each step and lift the traveling foot.
    if(jump<.01)for(let k of ['L','R']){
     let side=k==='L'?1:-1,phase=f*.34+s,step=abs(tween([[0,0],[32,0],[52,1],[89,0],[110,1],[122,0],[192,0],[205,1],[217,0],[285,0],[302,1],[315,.75],[396,0],[433,1],[540,0],[558,1],[565,0]],f))
     let reach=side*(.32+.43*step*sin(phase)),height=1.54-crouch-.25*step*max(0,side*cos(phase))
     let bend=Math.acos(min(1,Math.hypot(reach,height)/1.56)),lift=Math.atan2(reach,height)+bend
     get(p,'leg'+k).rotation.set(-lift,0,0);get(p,'knee'+k).rotation.x=2*bend;get(p,'ankle'+k).rotation.x=lift-2*bend
    }
   }
   let angle=val([[0,-28],[10,16],[19,92],[31,98],[48,15],[65,-12],[86,6],[100,-40],[116,15],[134,99],[144,236],[162,274],[172,360],[183,388],[191,498],[199,455],[216,360],[239,367],[249,430],[268,457],[286,441]])
   let hand=endPoint(B,'L'),grab=endPoint(A,'L'),lock=E(238,250)
   let center=hand.clone().lerp(grab,.5*lock)
   let axis=new V(-sin(angle*D),cos(angle*D),0)
   if(lock)axis.lerp(grab.clone().sub(hand).normalize(),lock).normalize()
   rods.forEach((r,i)=>{
    let age=max(0,(f-286)/30),dir=i?-1:1
    r.visible=f<316;r.position.copy(center);r.quaternion.setFromUnitVectors(new V(0,1,0),axis)
    if(age){r.position.set(-dir*age*4.7,3+age*3-age*6*age,1+age*2);r.rotation.set(.3,0,1.55+dir*age*9)}
   })
   let distance=gap*3.96+6.1,az=.19*sin(f*.035),height=2.55,aim=2.65
   if(f<47){distance=15.8-4*E(0,19)+3*E(21,47);height=5-3*E(0,40);aim=3.08}
   if(f>=115&&f<170){height=.57;aim=2.2}
   if(f>=170&&f<206){height=13;distance=10;aim=1.8}
   if(f>=245&&f<286){distance=10.4;aim=3;az=-.24+.42*E(245,286)}
   if(f>=396&&f<433){distance=18;az=.29;height=1.05}
   if(f>=433&&f<518){distance=13.3;az=.31-.6*E(433,518);aim=3.05}
   if(f>=518&&f<558){distance=14.6; height=.8}
   if(f>=558){distance=11.6+4*E(575,599);aim=3.28-1.31*E(575,599);height=3.1+4*E(575,599)}
   cam.position.set(mid+sin(az)*distance,height,cos(az)*distance);focus.set(mid,aim,0)
  }else rods.forEach(r=>r.visible=false)
  caps.forEach((g,i)=>{
   let p=i?B:A,l=get(p,'arm'+(i?'R':'L')),age=max(0,(f-(i?459:438))/30)
   g.position.copy(l.localToWorld(new V(0,.2,0)));l.getWorldQuaternion(g.quaternion)
   if(age){let s=i?1:-1;g.position.set(s*(1.54+age*3),max(.34,3.34+age*5-10*age*age),1+age);g.rotation.set(age*7,age*3,s*age*8);g.visible=age<1.15}else g.visible=true
  })
  shadow.forEach((m,i)=>{let p=i?B:A;m.position.set(p.position.x,.017,p.position.z)})
  let [n,x,y]=events.filter(e=>f>=e[0]).at(-1)||[-100,0,0],age=(f-n)/30
  let power=Math.exp(-age*14)*(n===565?1.12:.7)
  impactLight.position.set(x,y,1.55);impactLight.intensity=power*85
  spray.forEach(([p,a,v,z])=>{p.visible=age<.52;p.position.set(x+age*v*cos(a),y+age*v*sin(a)-8*age*age,1+age*v*z);p.rotation.z=a-PI/2;p.scale.set(.022,.23*(1-clamp(age/.52)),.023)})
  cam.position.y+=power*.32*sin(f*2);focus.x+=power*.21*cos(f*3);cam.lookAt(focus);dome.position.copy(cam.position)
  return {flashPower:state.flashPower+power}
 }
