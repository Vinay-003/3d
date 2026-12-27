// Insert two reaction shots, preserving the shared Atlas timeline.
function clock(q){
 return q<7.8?q:q<10.8?7.8+.06*(q-7.8):q<18.6?q-3:q<21.6?15.6+.09*(q-18.6):q-6
}
const down=V(0,-1,0)
function reach(p,k,end,pole,w){
 const a=get(p,'arm'+k),e=get(p,'elbow'+k),d=end.sub(a.position),l=min(1.337,d.length())
 d.normalize();pole.addScaledVector(d,-pole.dot(d)).normalize()
 const x=(.78**2-.56**2+l*l)/(2*l)
 const upper=d.clone().multiplyScalar(x).addScaledVector(pole,Math.sqrt(max(0,.78**2-x*x)))
 const lower=d.clone().multiplyScalar(l).sub(upper).normalize()
 const r=new T.Quaternion().setFromUnitVectors(down,upper.normalize())
 a.quaternion.slerp(r,w)
 e.quaternion.slerp(new T.Quaternion().setFromUnitVectors(down,lower.applyQuaternion(r.clone().invert())),w)
}
function pose(q){
 let t=clock(q);at(t)
 let first=q>=7.8&&q<10.8,second=q>=18.6&&q<21.6,king=q>=39&&q<45.7||q>=51
 if(!first&&!second&&!king)return
 let u=q-(first?7.8:second?18.6:39),w=sm(u/.85),p=first?sis:second?rival:hero
 let wind=sin(q*4.5)
 const cape=get(p,second?'rivalCape':'heroCloak')
 cape.rotation.x=.15+.09*wind;cape.rotation.z=.09*sin(q*3)
 get(p,'head').traverse(m=>{if(/rivalSpike|heroHairLock/.test(m.name))m.rotation.z=.055*sin(q*5+m.id)})
 if(first||second){
  let s=first?1:-1
  p.rotation.y=s*(.29-.39*sm(u/2.8))
  rot(p,'head',-.1+.24*sm(u/2.4),-s*.24+s*.43*sm(u/2.3),s*.08)
  rot(p,'chest',-.035+.012*wind,s*.13,s*.035)
  for(let j of [-1,1]){
   let k=j<0?'L':'R'
   reach(p,k,first?V(-j*.18,.94+j*.105,.45):V(j*.325,.09,.19),V(j,first?-1:0,first?.5:-1),sm((u-(j+1)*.09)/.8))
   get(p,'eye'+k).scale.y=1-.31*w
  }
  get(p,'mouth').rotation.z=s*.19*w
  if(first){rot(giant,'head',.4,-.26*w);rot(giant,'armR',-.58+.4*w,0,.45-.2*w)}
  else{drake.userData.animate(15+u*.36,.12*w,.95-.2*cos(u*2));get(drake,'headPivot').scale.setScalar(1.42)}
  act(teacher,first?2.62:-2.38,-2.23-.65*w,first?-.7:.7,0,0,.4*w,0,q)
  rot(teacher,'head',-.52*w,-s*.4)
 }else{
  crown.position.x=.38*w;crown.position.y-=.08*w;crown.rotation.z=-.17*w
  rot(hero,'chest',.11*w,0,-.19*w)
  rot(hero,'head',.12*w,-.16*w,-.14*w)
  reach(hero,'R',V(.38,1.52,.32),V(.4,-1,1),w)
  reach(hero,'L',V(-.31,.24,.62),V(-1,0,.3),w)
  rot(hero,'legR',-1.51-.26*w,-.15-.43*w,-.1*w)
  rot(hero,'kneeR',1.51-.44*w,0,-.84*w)
  for(let k of ['L','R'])get(hero,'eye'+k).scale.y=1-.38*w
 }
}
function lens(q){
 let u
 if(q>=7.8&&q<10.8){u=sm((q-7.8)/3);return {eye:V(-2.6+4*u,.94,15-5*u),look:V(-.42,3.85-.64*u,0),fov:39}}
 if(q>=18.6&&q<21.6){u=sm((q-18.6)/3);return {eye:V(2.3-4*u,1,16-5*u),look:V(0,4.3-.98*u,0),fov:40}}
 if(q>=39&&q<42){u=sm((q-39)/3);return {eye:V(-1.55+3*u,1.25,10.6-2.7*u),look:V(.1,2.54,.5),fov:39}}
 if(q>=42&&q<45.7)return camera(36.3+(q-42)*3.4/3.7)
 return camera(clock(q))
}
return {seconds:54,camera:lens,at:pose,clock}
