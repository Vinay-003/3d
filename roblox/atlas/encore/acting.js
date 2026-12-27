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
