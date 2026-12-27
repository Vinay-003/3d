function setup({width:w,height:h,fps}){
 const {sin,cos,PI,abs,max,min}=Math,V=T.Vector3,scene=new T.Scene(),cam=new T.PerspectiveCamera(42,w/h,.08,145)
 const renderer=new T.WebGLRenderer({preserveDrawingBuffer:true,powerPreference:'high-performance'});renderer.setSize(w,h)
 const screen=document.createElement('canvas');screen.width=w;screen.height=h;document.querySelector('#root').append(screen)
 const ctx=screen.getContext('2d'),focus=new V()
 let seed=317,rnd=()=> (seed=seed*16807%2147483647)/2147483647
 const clamp=x=>max(0,min(x,1)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
 const hot=(color,gain=2)=>new T.MeshBasicMaterial({color:new T.Color(color).multiplyScalar(gain)})
 const ice=hot(0x4be5ff),ember=hot(0xff5b21),acid=hot(0x99ff33),white=hot(0xfff5bf,4),rose=hot(0xff2477)
 const deck=0x151b34,alloy=0x373c58
 scene.fog=new T.FogExp2(0x252653,.023)
 const sun=new T.DirectionalLight(0xffe6da,2.13);scene.add(sun,new T.HemisphereLight(0xcadfff,0x9472d4,1.22))
 for(let [x,y,z,c]of [[-5,5,-4,0x31caff],[5,4,-3,0xff61aa]]){
  let light=new T.DirectionalLight(c,3.84);light.position.set(x,y,z);scene.add(light)}
 function lamp(c,intensity,reach){let l=new T.PointLight(c,intensity,reach);scene.add(l);return l}
 const flash=lamp(0xffcc6c,0,14),heat=lamp(0xff6116,0,7)
 const dome=new T.Mesh(new T.SphereGeometry(116,40,24),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 v;void main(){vec3 d=normalize(v);float k=clamp(d.y*.98+.085,0.,1.);vec3 c=mix(vec3(.234,.105,.395),vec3(.004,.008,.058),pow(k,.49));c+=vec3(.11,.053,.105)*exp(-abs(d.y-.085)*12.);gl_FragColor=vec4(c,1.);}`}))
 scene.add(dome)
 const moon=group(scene,'eclipse',-6,16,-51)
 let disc=obj(moon,new T.CircleGeometry(10.5,96),new T.MeshBasicMaterial({color:0x301737,fog:false}),0,0,0)
 for(let [rad,th] of [[10.5,.2],[10.93,.04],[12.65,.034]])ring(moon,Object.assign(hot(0xff6576,1.94),{fog:false}),0,0,.08,rad,th)
 function facade(i){
  let c=document.createElement('canvas');c.width=128;c.height=512;let x=c.getContext('2d')
  x.fillStyle='#0b0e24';x.fillRect(0,0,128,512)
  for(let y=0;y<64;y++)for(let j=0;j<9;j++){x.fillStyle=rnd()<.28?['#75dfff','#a496ff','#ffc377','#ff93c0'][i]:'#202345';x.globalAlpha=rnd()*.84+.15;x.fillRect(3+j*14,y*8+2,10,4)}
  let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  return new T.MeshBasicMaterial({map})
 }
 const mats=[0,1,2,3].map(facade)
 for(let i=0;i<88;i++){
  let theta=i*2.4,radius=18+35*rnd(),x=sin(theta)*radius,z=cos(theta)*radius
  let y=3+rnd()*17-13*Math.exp(-x*x/49),size=1.6+rnd()*3.6
  let tower=group(scene,'tower',x,y,z);tower.rotation.y=theta
  box(tower,mats[i%4],0,-14,0,size,28,size,0)
  box(tower,deck,0,.25,0,size*.78,.5,size*.78,0)
  let neon=[ice,rose,acid,ember][i%4]
  box(tower,neon,-size*.46,-3,-size*.504,.072,5.99,.081,0)
  if(i%2){rod(tower,alloy,[0,0,0],[0,2.6,0],.055,.026);gem(tower,rose,0,2.601,0,.118)}
  if(i%3===0)for(let j=0;j<4;j++)box(tower,neon,0,-.27-j*.39,0,size+.028,.075,size+.028,0)
 }
 const floor=new T.MeshStandardMaterial({color:0x22253e,roughness:.25,metalness:.49})
 rod(scene,floor,[0,-1.35,0],[0,0,0],10,10,64)
 for(let r of [2.2,2.3,5.8,6,8.5,9.9])ring(scene,r===6||r===9.9?ice:alloy,0,.006,0,r,r===6?.025:.014).rotation.x=PI/2
 for(let j=0;j<48;j++){
  let g=group(scene,'radial');g.rotation.y=j*PI/24
  box(g,j%4?alloy:ice,0,.015,6.41,.084,.024,j%4?.31:.66,0)
  box(g,deck,0,.002,3.98,.014,.011,3.28,0)
  if(j%2===0){box(g,deck,0,-.31,9.61,2.26,.91,.65)
   box(g,j%4?rose:ice,0,.17,9.61,1.81,.061,.47)}
 }
 // Raised perimeter beacons and cable rails on the far side of the deck.
 for(let s of [-1,1])for(let j=0;j<3;j++){
  let x=s*(4.7+j*2.1),z=-7+j*1.43,H=3.9+j*1.3
  box(scene,deck,x,H/2,z,.53,H,.72);box(scene,s<0?ember:ice,x,H/2,z+.37,.136,H-.28,.047)
  for(let k=0;k<4;k++)box(scene,alloy,x,.29+k*.345,z,.68,.11,.81)
  gem(scene,rose,x,H+.14,z,.177)
 }
 // Rain and fine surface spray, one draw call per layer.
 const rainCount=1600,drop=new Float32Array(6*rainCount),seeds=Array.from({length:rainCount},()=>[rnd()*24-12,rnd()*16,rnd()*16-10,rnd()])
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(drop,3))
 const rain=new T.LineSegments(geo,new T.LineBasicMaterial({color:0x91c2ff,transparent:true,opacity:.23,depthWrite:false}));rain.frustumCulled=false;scene.add(rain)
 const A=make('Kestrel'),B=make('Helix');scene.add(A,B)
 const get=(p,k)=>p.getObjectByName(k)
 function fighter(actor,s){
  let color=s===1?ember:acid,arm=s===1?'L':'R'
  let sword=group(scene,'saber'),blade=group(sword,'energy')
  box(sword,0x131421,0,-.033,0,.188,.94,.187)
  for(let i=-3;i<4;i++)box(sword,gold,0,i*.127,0,.2,.032,.203)
  box(sword,alloy,0,.49,0,.859,.168,.327);box(sword,color,0,.502,.168,.662,.064,.027)
  for(let n of [-1,1])gem(sword,gold,n*.415,.545,0,.098,.192,.124)
  box(blade,color,0,1.948,0,.211,2.92,.141)
  box(blade,white,0,1.96,.074,.066,2.858,.031)
  gem(blade,color,0,3.379,0,.114,.327,.073)
  const flares=[]
  const runners=[]
  for(let k of ['L','R']){
   let n=group(get(actor,'ankle'+k),'jet',0,.069,-.394)
   rod(n,color,[0,0,0],[0,0,-1.96],.144,.001)
   rod(n,white,[0,0,0],[0,0,-1.03],.155,.001)
   runners.push(n)
  }
  for(let j of [-1,1]){
   let p=group(get(actor,'chest'),'thruster',j*.66,1.11,-.72)
   rod(p,alloy,[0,0,.3],[0,0,-.415],.241,.309)
   rod(p,color,[0,0,-.416],[0,0,-.531],.268)
   let flame=group(p,'exhaust',0,0,-.531)
   rod(flame,color,[0,0,0],[0,0,-1.42],.229,.005)
   rod(flame,white,[0,0,0],[0,0,-.661],.241,.005);flares.push(flame)
  }
  let li=lamp(s===1?0xff500c:0x97ff23,7,5)
  const ghosts=[]
  for(let j=1;j<=6;j++){
   let m=new T.MeshBasicMaterial({color:s===1?0xff6314:0x9dfb35,transparent:true,blending:T.AdditiveBlending,opacity:.21*(1-j/7),depthWrite:false})
   let g=group(scene,'afterimage');box(g,m,0,2,0,.22,2.91,.09,0);ghosts.push(g)
  }
  let mat=new T.MeshBasicMaterial({color:s===1?0xff5021:0xbcff24,transparent:true,opacity:.23,depthWrite:false,blending:T.AdditiveBlending})
  const reflection=box(scene,mat,0,.024,0,1,.002,1,0)
  const shadow=new T.Mesh(new T.CircleGeometry(1,36),new T.MeshBasicMaterial({color:0x030517,transparent:true,opacity:.75,depthWrite:false}));shadow.rotation.x=-PI/2;scene.add(shadow)
  return {actor,s,arm,sword,blade,li,flares,runners,ghosts,reflection,shadow}
 }
 const red=fighter(A,1),green=fighter(B,-1)

 const sparks=Array.from({length:136},(_,i)=>[gem(scene,i%5?i%2?white:ember:ice,0,0,0,.04),rnd()*PI*2,rnd()*15+2,rnd()*9-4,rnd()*.032+.013])
 const waves=[0,1].map(i=>ring(scene,i?ice:white,0,0,0,1,.014))
 const puddles=[]
 for(let j=0;j<72;j++){
  let x=rnd()*14-7,z=rnd()*12-6
  let m=ring(scene,new T.MeshBasicMaterial({color:0x83caff,transparent:true,depthWrite:false}),x,.027,z,1,.023)
  m.rotation.x=PI/2;puddles.push([m,rnd()])
 }
 const field=group(scene,'pulse')
 for(let n=0;n<3;n++){let tor=ring(field,acid,0,0,0,1+n*.117,.025);tor.rotation.y=1.24}
 for(let j=0;j<16;j++){let ray=group(field,'radar');ray.rotation.x=j*PI/8;box(ray,acid,0,1.272,0,.05,.19,.054)}
 const arcs=Array.from({length:6},()=>{let g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(54),3));let m=new T.Line(g,white);scene.add(m);m.frustumCulled=false;return m})
 const columns=Array.from({length:35},()=>[gem(scene,rnd()<.44?ember:white,0,0,0,.061),rnd()*PI*2,rnd(),rnd()*4])
 function pose(f){
  let t=f/30,E=(a,b)=>smooth((f-a)/(b-a)),hold=(a,b,c,d)=>E(a,b)-E(c,d),bell=(c,w)=>Math.exp(-(((f-c)/w)**2))
  function keys(...v){let n=0;while(n+2<v.length&&f>=v[n+2])n+=2;return n+2===v.length?v[n+1]:v[n+1]+(v[n+3]-v[n+1])*E(v[n],v[n+2])}
  let contact=f<42?3:f<110?91:f<156?121:f<193?174:f<264?203:f<366?334:f<395?382:402
  let dt=(f-contact)/30,power=dt<0?0:Math.exp(-dt*10)
  let boost=hold(54,69,91,99)+hold(240,260,334,342),counter=hold(130,165,179,192)
  let launch=clamp((f-270)/104),height=4*launch*(1-launch)*4.19
  let attack=hold(68,86,93,104)+hold(107,120,124,133)+hold(311,334,347,369)
  let lock=hold(-10,-1,17,36)+hold(75,90,94,107)+hold(109,120,124,131)+hold(321,333,344,360)
  let pivot=new V(0,keys(0,3.29,24,3.63,91,4.06,121,2.36,173,2.88,310,4.3,345,3.72),1.4)
  let disarm=clamp((f-335)/53)
  let xA=keys(0,-2.18,16,-2.18,40,-4.18,66,-4.18,91,-2.28,108,-2.78,121,-2.19,163,-2.27,174,-2.28,203,-5.71,216,-6.07,267,-6.07,309,-3.95,334,-2.01,376,-1.19,449,-1.19)
  let xB=keys(0,2.18,15,2.18,42,3.56,76,3.56,91,2.27,109,2.67,121,2.24,150,2.31,174,1.53,201,2.51,313,2.51,334,1.98,380,4.51,402,4.85)
  for(let who of [red,green]){
   const {s,actor:p,arm,sword,blade,li,flares,runners,ghosts,reflection,shadow}=who,hero=s===1
   const x=hero?xA:xB,jump=hero?height+1.17*4*clamp((f-174)/29)*(1-clamp((f-174)/29)):1.42*4*disarm*(1-disarm)
   const stagger=hero?hold(174,188,203,218):hold(334,349,366,394)
   const fall=hero?0:E(370,402),squat=hero?keys(0,.32,41,.14,65,.72,83,.16,135,.25,180,.09,203,1,217,.81,252,.62,268,1,280,.12,374,.14,382,1,417,.17):.23+.39*counter+.42*fall
   const lean=.121+.298*squat+.163*lock-.63*stagger+(hero?.28*boost-.36*height/4:0)
   p.position.set(x,jump+fall*.64,hero?0:-.07)
   p.rotation.order='YXZ';p.rotation.set(-1.53*fall,s*(1.112+.113*lock),0,'YXZ')
   let hips=get(p,'hips'),ch=get(p,'chest'),hd=get(p,'head')
   let dip=.056+.458*squat
   hips.position.y=1.68-dip
   ch.rotation.set(lean,s*(.124*sin(t*5)-.19*lock+.172*stagger),s*.083*sin(t*4))
   hd.rotation.set(-lean*.72+(hero?.37*hold(202,212,228,256):-.44*height/4)+.17*fall,s*.278,.075*cos(4*t))
   for(let side of [-1,1]){
    const k=side===1?'R':'L',front=k===arm
    const leg=get(p,'leg'+k),knee=get(p,'knee'+k),ankle=get(p,'ankle'+k)
    let stride=(front?.29:-.29),bend=Math.acos(clamp(Math.hypot(1.56-dip,stride)/1.56)),gait=Math.atan2(stride,1.56-dip)
    leg.rotation.x=-bend-gait+(front?-.91:.36)*jump/4+.62*fall
    knee.rotation.x=2*bend+.65*jump/4
    ankle.rotation.x=-bend+gait
    const upper=get(p,'arm'+k),el=get(p,'elbow'+k)
    let pull=hero?hold(34,65,74,88)+hold(249,292,308,329):counter
    upper.rotation.set(front?-.57-.88*lock-.33*attack+.71*pull+.73*fall-.45*stagger:-.21-.72*counter+.51*boost,0,side*(.18+.143*stagger+.31*jump/4))
    el.rotation.set(front?-.746+.561*lock-.44*pull:-.63-.53*lock,front?-side*.24:0,front?-side*.16:0)
   }
   const hand=get(p,'hand'+arm).getWorldPosition(new V())
   let angle=hero?keys(0,.65,25,.76,54,-1.24,70,-1.7,91,1,105,2.32,121,.96,145,.1,175,.6,199,2.25,223,1.99,263,-.84,298,-1.58,319,-.49,334,1.78,355,2.61,384,2.16,426,1.19):keys(0,.87,34,-.571,73,-.32,91,.95,104,-.74,121,1.91,146,2.27,184,1.95,218,.43,292,.28,315,1.06,334,.49)
   let dir=new V(s*sin(angle),cos(angle),-.03).lerp(pivot.clone().sub(hand).normalize(),lock).normalize()
   // Keep the tip above the deck for low cuts.
   if(hand.y+dir.y*3.71<.09){
    dir.y=(.09-hand.y)/3.71
    dir.x=Math.sign(dir.x)*Math.sqrt(max(0,1-dir.y**2-dir.z**2))
   }
   sword.position.copy(hand)
   if(!hero&&f>335){
    sword.position.set(.92+5.76*disarm,2.8+3.9*4*disarm*(1-disarm)-2.61*disarm,1.58+1.26*disarm)
    dir.lerp(new V(cos(disarm*PI*4),sin(disarm*PI*4),0),E(335,340)).normalize();sword.position.lerp(hand,1-E(335,340));sword.position.y=max(sword.position.y,.51)
   }
   sword.quaternion.setFromUnitVectors(new V(0,1,0),dir)
   blade.scale.y=hero?1-E(426,445):1-E(367,390)
   blade.visible=blade.scale.y>.018
   li.position.copy(sword.position).addScaledVector(dir,1.61);li.intensity=blade.scale.y*9
   let trail=hero?bell(82,7)*1.05+bell(115,4)*-.91+bell(327,6)*1.6+bell(353,7)*.78:-bell(86,6)-bell(114,4)-bell(355,22)
   ghosts.forEach((g,j)=>{g.visible=abs(trail)>.09&&dir.y>-.48;g.position.copy(sword.position);g.quaternion.copy(sword.quaternion);g.rotateZ(trail*(j+1)*.124)})
   const thrust=hero?hold(16,22,36,42)+hold(65,73,90,98)+hold(176,185,204,216)+hold(264,271,305,327):hold(16,22,36,42)+hold(70,81,92,99)+hold(150,161,171,181)
   runners.forEach((g,j)=>{g.visible=thrust>.03;g.scale.z=thrust*(.813+.173*sin(t*64+j))})
   flares.forEach((g,j)=>{g.scale.z=.05+(hero?boost:counter)*(.78+.33*sin(52*t+j));g.visible=g.scale.z>.1})
   reflection.position.set(x,.021,1.57);reflection.scale.set(.19+.19*sin(8*t)**2,1,2.45+sin(21*t)*.31)
   shadow.position.set(x,.013,0);shadow.scale.set(1.23+jump*.158,.71+jump*.182,1);shadow.material.opacity=.71/(1+jump)
  }
  const origin=contact===174?new V(-1.69,2.68,.61):contact===203?new V(-5.6,.18,0):contact===382?new V(-1.11,.11,.21):contact===402?new V(5,.21,0):pivot.clone()
  flash.position.copy(origin).add(new V(0,.42,.54));flash.intensity=power*(contact===334?220:112)
  flash.color.set(contact===174?0x93ff43:0xffb556)
  heat.position.copy(get(A,'chest').localToWorld(new V(0,1.01,1.263)));heat.intensity=(2+sin(28*t))*boost*4
  sparks.forEach(([o,a,v,z,size],j)=>{
   let u=dt+.006
   o.visible=u>0&&u<.62
   if(!o.visible)return
   let d=new V(cos(a)*v,sin(a)*v+3,z)
   o.position.copy(origin).addScaledVector(d,u);o.position.y-=11*u*u
   if(o.position.y<0)o.visible=false
   o.scale.set(size,size*(3+v*.41)*(1-u),size)
   o.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize())
  })
  waves.forEach((o,j)=>{
   const k=dt-j*.042;o.visible=k>0&&k<.41;o.position.copy(origin)
   o.rotation.x=origin.y<1?PI/2:0;o.rotation.y=origin.y<1?0:.32
   o.scale.setScalar(.16+max(k,0)*16);o.scale.z=.25
  })
  field.visible=f>=139&&f<185;field.position.set(xB-1.58-2.16*E(165,174),2.84,1)
  field.scale.setScalar(.035+counter*1.68+E(174,185)*3.4);field.rotation.x=f*.064
  arcs.forEach((line,j)=>{
   line.visible=(counter>.32||boost>.2)&&f<312
   const a=line.geometry.attributes.position,start=counter>.32?field.position:heat.position
   let end=counter>.32?field.localToWorld(new V(0,cos(j*PI/3)*1.2,sin(j*PI/3)*1.2)):red.sword.localToWorld(new V(0,.64+j*.49,0))
   for(let i=0;i<18;i++){
    let k=i/17,v=start.clone().lerp(end,k),d=sin(k*PI)*.176
    a.setXYZ(i,v.x+sin(i*28+j*154+f*1.81)*d,v.y+sin(i*81+j*38+f*2.4)*d,v.z)
   }a.needsUpdate=true
  })
  columns.forEach(([g,a,r,y])=>{g.visible=boost>.07;g.position.set(xA+cos(a)*(1+r),((y+f*.133)%5),sin(a)*1.33);g.scale.set(.026,boost*(r+.16),.026)})
  puddles.forEach(([m,u])=>{let k=(t*1.59+u)%1;m.scale.setScalar(.013+.38*k);m.material.opacity=.53*(1-k)**2})
  seeds.forEach(([x,y,z,v],i)=>{
   const k=i*6,Y=(y+1600-t*(13+v*5))%16
   drop[k]=x+Y*.136;drop[k+1]=Y;drop[k+2]=z;drop[k+3]=drop[k]+.041;drop[k+4]=Y+.24+v*.236;drop[k+5]=z
  });geo.attributes.position.needsUpdate=true
  function shot(x,y,z,tx,ty,tz,lens,tilt=0){
   cam.position.set(x,y,z);focus.set(tx,ty,tz)
   cam.fov=lens;cam.updateProjectionMatrix()
   cam.up.set(sin(tilt),cos(tilt),0)
  }
  if(f<42)shot(-2.5+f*.09,1.133,13.53+E(13,41)*8.39,0,3.15,.45,48,.084)
  else if(f<81)shot(xA+5.42,3.517-1.42*boost,6.228-1.084*boost,xA+.43,3.22-.48*boost,.24,41,-.085)
  else if(f<132)shot(-3.6+(f-81)*.159,3.86+1.9*E(82,132),19.5-2.85*E(82,120),0,2.811,.44,46,.059*sin(f*.1))
  else if(f<165)shot(xB-5.224,2.234,7.776-1.631*counter,xB-.32,3.203,.39,44,.112)
  else if(f<216)shot(1.44-5.11*E(171,204),3.16+2.14*E(174,203),18.1+5*E(174,204),-.37-3.82*E(175,211),2.54,.2,49,-.075)
  else if(f<264)shot(xA+5.24,2.311,7.207-2.176*E(216,264),xA+.46,2.787,.32,44,-.066)
  else if(f<318)shot(xA+4.7-5.163*E(264,318),.967+3.65*E(266,316),12.33+10.8*E(269,310),xA+.712+2.971*E(277,311),2.94+height*.596,.09,48,.146)
  else if(f<363)shot(2.61-5.2*E(318,363),3.62,18.56-3.1*bell(334,11),.065,4.15+.715*E(334,356),1,46,-.078)
  else if(f<415)shot(-2.72+4*E(363,414),2.624,22.22,1.64,2.673,0,46,.024)
  else shot(xA+5.83,1.435,9.81-3.061*E(415,450),xA+.38,3.123,.05,43,-.045)
  cam.position.x+=power*.179*sin(f*2);cam.position.y+=power*.233*cos(f*2.11)
  cam.lookAt(focus);dome.position.copy(cam.position)
  return {power,contact,f}
 }
 function composite({power,contact,f}){
  ctx.drawImage(renderer.domElement,0,0)
  if(power>.03){ctx.fillStyle='rgba(255,242,204,'+power*(contact===334?.58:.22)+')';ctx.fillRect(0,0,w,h)}
 }
