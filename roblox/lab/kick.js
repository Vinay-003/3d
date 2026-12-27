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
 function pose(f){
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
  seeds.forEach(([x,y,z,v],i)=>{let k=i*6,Y=(y+1600-t*(13+v*5))%16;drop.set([x+Y*.14,Y,z,x+Y*.14+.032,Y+.215,z],k)})
  geo.attributes.position.needsUpdate=true
  let follow=E(56,83)
  cam.position.set(-.83+.83*E(0,46)+follow*3.63,2.19+1.5*follow,21.7-2.12*E(0,46)+follow*3.8)
  focus.set(.16+follow*3.91,2.52+.34*follow,.17)
  if(f>=80){cam.position.set(-.45+E(80,120)*2,3.26,24.55);focus.set(2.91,2.81,0)}
  cam.fov=45;cam.lookAt(focus);cam.updateProjectionMatrix();dome.position.copy(cam.position)
  return {flashPower}
 }
 function composite({flashPower}){ctx.drawImage(renderer.domElement,0,0);ctx.fillStyle='rgba(255,224,157,'+flashPower*.38+')';ctx.fillRect(0,0,w,h)}
