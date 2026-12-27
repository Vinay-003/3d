import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
export default function({width,height,fps}){
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),C=new T.PerspectiveCamera(48,width/height,.025,65)
R.setSize(width,height);document.body.append(R.domElement)
let seed=321,S,t,u,F
const rand=()=> (seed=seed*16807%2147483647)/2147483647,{sin,cos,PI:P}=Math,V=(...v)=>new T.Vector3(...v),ease=x=>(x=Math.min(1,Math.max(0,x)),x*x*(3-2*x))
function texture(kind){
 let c=document.createElement('canvas');c.width=c.height=512;let g=c.getContext('2d')
 if(kind==3){let a=g.createRadialGradient(256,256,0,256,256,256);[1,.45,.14,.04,0].forEach((v,i)=>a.addColorStop(i/4,'rgba(255,255,255,'+v+')'));g.fillStyle=a;g.fillRect(0,0,512,512)}
 else{
 let a=g.createImageData(512,512)
 for(let i=0;i<512*512;i++){let x=i%512,y=i>>9,b=170+75*rand()+14*sin(x*.14+sin(y*.07))*cos(y*.09)+(kind==1?24*(sin(x*1.57)+cos(y*1.57)):0);a.data.set([b,b,b,255],4*i)}g.putImageData(a,0,0)
 for(let i=0;i<140;i++){let x=rand()*512,y=rand()*512;g.strokeStyle='rgba(46,25,18,.22)';g.lineWidth=rand()*4;g.beginPath();g.arc(x,y,rand()*65,0,rand());g.stroke()}
 if(kind==1)for(let x=32;x<512;x+=64)for(let y=32;y<512;y+=64)for(let i=0;i<6;i++){g.fillStyle='#755944';g.beginPath();g.ellipse(x+10*sin(i*P/3),y+10*cos(i*P/3),3,7,-i*P/3,0,7);g.fill()}
 if(kind==2)for(let i=0;i<52;i++){let x=rand()*512,y=rand()*512;g.beginPath();g.moveTo(x,y);for(let j=0;j<7;j++)g.lineTo(x+=rand()*22-8,y+=rand()*15);g.strokeStyle='#372727';g.lineWidth=1.7;g.stroke()}
 }
 let m=new T.CanvasTexture(c);m.wrapS=m.wrapT=T.RepeatWrapping;m.repeat.setScalar([2,1,8,1][kind]);return m
}
let maps=[0,1,2,3].map(texture),mats={},ball=new T.SphereGeometry(1,32,22),small=new T.SphereGeometry(1,10,8),box=new RoundedBoxGeometry(1,1,1,1,.08),tube=new T.CylinderGeometry(.86,1,1,20),rings={}
const skin=0xc48a65,old=0xb97b57,dark=0x25191b,ink=0x100e15,red=0x922f33,orange=0xeb762b,grey=0x343442,gold=0xd58b38,rock=0x646373,ash=0xa5a5aa
function mat(c,k=0){return mats[c+'_'+k]??=k==3?new T.MeshBasicMaterial({color:c}):new T.MeshPhongMaterial({color:c,map:maps[k],bumpMap:maps[k],bumpScale:k==2?.15:.048,specular:c==gold?0xffcc88:0x241f21,shininess:c==gold?20:7})}
function add(p,o,x,y,z){o.position.set(x,y,z);p.add(o);return o}
const G=(p,x=0,y=0,z=0)=>add(p,new T.Group(),x,y,z)
function M(p,g,c,x,y,z,a,b,d,k){let o=add(p,new T.Mesh(g,mat(c,k)),x,y,z);o.scale.set(a,b,d);return o}
const B=(p,c,x,y,z,a,b,d,k)=>M(p,a<.065?small:ball,c,x,y,z,a,b,d,k),D=(p,c,x,y,z,a,b,d,k)=>M(p,box,c,x,y,z,a,b,d,k),Y=(p,c,x,y,z,a,b,k)=>M(p,tube,c,x,y,z,a,b,a,k)
function ring(p,c,x,y,z,a,b,r,k){return M(p,rings[r]??=new T.TorusGeometry(1,r,9,48),c,x,y,z,a,b,(a+b)/2,k)}
function line(p,c,a,b,r,k){let d=V(...b).sub(V(...a)),o=Y(p,c,...V(...a).lerp(V(...b),.5).toArray(),r,d.length()+r*.55,k);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o}
function light(p,x,y,z,n,c=0xff862e){add(p,new T.PointLight(c,n,12,1.65),x,y,z)}
let sprites={}
function glow(p,x,y,z,c,r,v=.65){let m=sprites[c+v]??=new T.SpriteMaterial({map:maps[3],color:c,opacity:v,transparent:true,depthWrite:false,blending:T.AdditiveBlending});add(p,new T.Sprite(m),x,y,z).scale.setScalar(r)}
function fire(p,x,y,z,s){let f=G(p,x,y,z);f.scale.setScalar(s);f.rotation.z=.21*sin(t*14+x*51+y*7)
 B(f,0xff7411,0,.14,0,.063,.156*F,.055,3);B(f,0xffef95,0,.098,.025,.047,.105,.045,3);glow(f,0,.14,.07,0xff7015,t>=3&&t<8?.49:1.25)}
function lamp(p,x,y,z,on=true){let f=G(p,x,y,z);B(f,0xb34720,0,0,0,.23,.108,.19);B(f,dark,0,.07,0,.18,.022,.15);ring(f,0xda6130,0,.069,0,.183,.16,.12).rotation.x=P/2;fire(f,.13,.085,0,1);if(on)light(f,.1,.32,.06,2.3*F);return f}
function plate(p,y,z){let f=G(p,0,y,z);B(f,gold,0,0,0,.8,.068,.8);for(let a of [.55,.7,.78])ring(f,gold,0,a*.18-.06,0,a,a,a>.75?.05:.013).rotation.x=P/2
 for(let i=0;i<85;i++){let a=i*1.72,r=.22+rand()*.48;B(f,i%4?0x503933:0x211c23,sin(a)*r,.066-r*r*.055,cos(a)*r,.008+rand()**4*.105,.005,.01+rand()*.029).rotation.y=a}return f}
function hand(p,x,y,z,c,up=false){let f=G(p,x,y,z);if(up)f.rotation.x=-1.36
 B(f,c,0,0,0,.112,.067,.12)
 for(let i=-2;i<=1;i++){let a=i*.05+.025,b=.26-.025*Math.abs(i);line(f,c,[a,0,.055],[a*1.2,.035,b],.027);B(f,c,a*1.2,.035,b,.026,.027,.034)}
 B(f,c,-.104,.038,.055,.046,.04,.093).rotation.y=-.55;return f}
function head(p,type,lit=false,smile=0){
 let f=G(p),d=type==1,h=type==2,c=d?old:h?ash:skin
 B(f,c,0,0,0,.485,.61,.44);B(f,c,0,-.255,.044,.373,.351,.355)
 if(d||h){let cloth=d?orange:grey
 B(f,cloth,0,.045,-.21,.67,.785,.56,1)
 for(let j=0;j<4;j++)ring(f,cloth,0,.04-j*.015,.13-j*.085,.51+j*.045,.67+j*.028,.112,1).rotation.z=.034*sin(j*4)
 if(h&&t>=23&&t<27){
 for(let s of [-1,1]){
 B(f,0x25212a,s*.205,.04,.49,.148,.092,.042)
 for(let j=0;j<4;j++)line(f,dark,[s*(.19+.021*j),-.12-j*.052,.506-j*.012],[s*(.211+.021*j),-.17-j*.052,.498-j*.012],.007)
 }
 B(f,0x807779,0,-.1,.517,.048,.13,.048)
 B(f,dark,0,-.265,.48,.134,.015,.018)
 }
 if(h)B(f,t>=23&&t<27?0x66616a:0x090810,0,0,.3,.49,.62,.225)
 }else{B(f,ink,0,.382,-.07,.542,.361,.492)
 for(let i=0;i<20;i++){let x=.49*sin(i*4);B(f,i%3?0x251e21:ink,x,.56-.62*x*x+.04*cos(i),.32-.65*x*x,.088,.219,.095).rotation.z=-.82+.4*sin(i)}}
 for(let s of [-1,1]){
 let x=s*.21
 B(f,c,s*.466,-.04,0,.106,.173,.087)
 if(d)ring(f,gold,s*.48,-.235,.15,.044,.078,.18)
 if(!h){B(f,0x59362f,x,.005,.355,.204,.188,.092)
 ring(f,c,x,.025,.407,.164,.147,.126)
 B(f,d?0x887367:dark,x,.235,.411,.18,.046,.048).rotation.z=-s*.28
 for(let j=0;j<(d?5:2);j++)B(f,0x9b6449,x+s*j*.011,-.146-j*.024,.389-j*.008,.105,.009,.015).rotation.z=s*.19
 if(d)for(let j=0;j<4;j++)B(f,0x995f43,s*(.188+j*.027),-.304,.36-j*.016,.009,.127,.013).rotation.z=s*.38
 }
 let z=h?.503:.44
 if(lit){B(f,0xe8f542,x,.035,z,.149,.16,.108,3);glow(f,x,.035,z+.124,0xe6ff20,.99,.85)}
 else if(!h&&t<56){B(f,0xe7cfaa,x,.033,z,.139,.137,.116);B(f,0x563723,x,.039,.538,.084,.092,.036);B(f,ink,x,.04,.567,.059,.066,.02);B(f,0xffeac2,x-.023,.074,.588,.018,.018,.009,3)}
 else if(!h)B(f,c,x,.035,z,.159,.115,.059)
 }
 if(!h){
 B(f,c,0,-.05,.438,.074,.179,.084);B(f,c,0,-.17,.493,.099,.076,.086)
 for(let s of [-1,1])B(f,dark,s*.054,-.207,.54,.025,.014,.013)
 if(d){
 for(let s of [-1,1])for(let i=0;i<14;i++){
 let a=.22+i*.073
 B(f,i%2?0x998477:0xb5aaa0,s*.441*sin(a),.604*cos(a),.286,.038,.105,.045).rotation.z=-s*a
 }
 B(f,0x9e2517,0,.266,.4,.033,.039,.017)
 for(let j=0;j<4;j++)B(f,0x965e43,0,.315+j*.039,.38-j*.028,.227-j*.019,.009,.014)
 ring(f,gold,.094,-.2,.531,.033,.04,.16)}
 let talk=(d?t>=11&&t<14.5||t>=56:t>=20&&t<24||t>=35&&t<40)
 B(f,0x743c32,0,-.361,.374,.133,.037,.031)
 B(f,ink,0,-.345,.4,.125,.011+(talk?.034*Math.abs(sin(t*12)):d?0:.026),.014)
 for(let s of [-1,1])line(f,dark,[s*.09,-.348,.401],[s*.18,-.379+smile*.125,.378],.013)
 }
 return f
}
function actor(x,y,z,type=0,turn=0,mode=''){
 let p=G(S,x,y,z),d=type==1,h=type==2,cloth=d?orange:h?grey:red,c=d?old:h?ash:skin,run=mode=='run',a=sin(t*14),fall=mode=='kneel'?ease(u*1.75):0,drop=h&&t>=30?ease((t-30-Math.abs(x)*.27)*1.55):0
 p.rotation.y=turn
 let b=G(p,0,1.12+(run?.095*Math.abs(a):0)-fall*.69-drop*.5,0)
 b.rotation.x=drop*1.12+(run?.32:0)+fall*.24
 Y(b,d?0x81412d:h?grey:0x676033,0,.43,0,.415,1.23,1).scale.z=.32
 B(b,cloth,0,.965,-.066,.551,.222,.359,1)
 for(let s of [-1,1]){
 let k=[s*.21,.59+fall*.016+(run?.26*Math.max(0,s*a):0),fall*.5+drop*.47+(run?.48*a*s:.095)],foot=[s*.21,.09+(run?.47*Math.max(0,s*cos(t*14)):0),-fall*.46-drop*.32+(run?.56*sin(t*14+1)*s:0)]
 line(p,h?ash:dark,[s*.21,b.position.y,0],k,h?.092:.154);line(p,h?ash:dark,k,foot,h?.069:.121);B(p,h?ash:0x4e3022,...foot,.147,.085,.237)
 D(b,cloth,s*.347,.43,.271,.214,1.39,.14,1).rotation.z=s*.08
 if(run)D(b,red,s*.31,.735,-.791,.26,.09,1.65,1).rotation.x=-.31+.19*sin(t*14+s)
 let shoulder=[s*.442,.917,0],elbow=[s*.57,.39,.158],end=[s*.531,-.07,.29]
 if(mode=='lamp'&&s<0||mode=='grab'&&s==(d?1:-1)){end=[s*(mode=="grab"?.438:.282),.58+.027*sin(t*19)+(mode=='grab'&&d?.09:0),.705];elbow=[s*.562,.31,.35]}
 if(mode=='plate'){end=[s*.61,.242,.918];elbow=[s*.59,.16,.426]}
 if(run){end=[s*.56,.55,.27-.47*s*a];elbow=[s*.54,.418,-.4*s*a]}
 if(h){let stride=sin(t*13+s*1.57);elbow=[s*.764,.74+.25*stride,.564];end=[s*.66,.027+drop*.46*stride,.38+drop*(.534+.17*stride)];if(drop){let q=b.worldToLocal(p.localToWorld(V(s*.68,.068+.21*Math.max(0,s*cos(t*13)),1.29+.412*stride)));end=q.toArray()}}
 line(b,h?ash:d?0x824525:0x625a33,shoulder,elbow,h?.085:.141,1);line(b,c,elbow,end,h?.054:.099);if(mode=='grab'&&s==1&&d){
 let g=G(b,end[0]+.033,end[1]+.078,end[2]-.022)
 g.rotation.y=-.29
 B(g,c,-.038,0,0,.125,.077,.101)
 for(let j=0;j<4;j++){
 let x=j*.048-.113
 line(g,c,[x,.05,0],[x,.062,.119],.026)
 line(g,c,[x,.062,.119],[x,-.039,.17],.024)
 B(g,c,x,-.039,.169,.024,.027,.027)
 }
 }else hand(b,...end,c)
 if(mode=='lamp'&&s<0||run&&s==1)lamp(b,end[0],end[1]+.123,end[2]+.052)
 }
 if(mode=='plate')plate(b,.335,.935)
 if(d||h)for(let j=0;j<4;j++)ring(b,cloth,0,1.09-j*.072,.021,.46+j*.027,.411+j*.027,.16,1).rotation.x=1.1
 else{for(let s of [-1,1])line(b,ink,[s*.239,1.145,.285],[0,.613,.409],.016);Y(b,0xcad0d3,0,.583,.42,.063,.251).rotation.z=1.57;for(let s of [-1,1])ring(b,gold,s*.083,.583,.42,.066,.066,.183).rotation.y=1.57}
 let f=head(b,type,h&&t>=27.5||d&&t>=56.2,ease((t-57)/2))
 f.position.set(0,1.641+.017*sin(t*3),.107);f.rotation.x=-drop*.94+fall*.28+.05*sin(t*3);f.rotation.z=h?-.28*ease((t-20)/2):d?.072:-.04
 if(mode=='grab')f.rotation.y=d?.265:-.265
 return p
}
function village(){
 for(let s of [-1,1])for(let i=0;i<3;i++){let z=-i*5+(t<8?2:0),x=s*(t<8?2.44:2.03),p=G(S,x,0,z);p.rotation.y=-s*1.57
 D(p,0x996345,0,1.92,-.61,5,3.84,1)
 D(p,ink,-.81,1.37,0,1.34,2.74,.18)
 for(let a of [-1,1])D(p,0x513328,-.81+a*.749,1.47,.074,.159,2.94,.21)
 D(p,dark,-.82,2.88,.1,1.78,.22,.29)
 D(p,ink,1.16,1.99,0,1.3,1.28,.14)
 for(let j=0;j<6;j++)D(p,0x553627,.59+j*.223,1.99,.08,.083,1.35,.115)
 for(let j=0;j<14;j++)D(p,dark,-2.4+j*.37,3.95,0,.408,.179,1.83).rotation.x=.41
 for(let j=0;j<6;j++)D(p,0x895137,1.9+.134*(j%2),.182+j*.358,.005,.866,.341,.185)
 lamp(p,-.82,.117,.46,false)}
}
function forest(offset=0){
 for(let s of [-1,1])for(let i=0;i<10;i++){let z=5-(i*2.4+24-offset)%24,x=s*(2.13+rand()*2),w=rand()*1.6-.8
 line(S,0x322830,[x,0,z],[x+w,3,z],.389);line(S,0x322830,[x+w,3,z],[x-w,8,z],.31)
 for(let j=0;j<4;j++){line(S,dark,[x,.67,z],[x-s*rand()*1.77,0,z+rand()*2-1],.147);let e=[x-s*(j+.5)*rand(),3.56+j*.42+rand()*1.8,z+j*.45];line(S,dark,[x+w,3,z],e,.113);line(S,dark,e,[e[0]-s*2,e[1]+1.7,e[2]],.058)}
 }}
function bell(x,y,z){
 let p=G(S,x,y,z),a=Math.max(0,t-43.5)
 p.rotation.z=.55*sin(a*6)*Math.exp(-a*.65)
 for(let i=0;i<6;i++)ring(p,gold,0,.134*i,0,.061,.095,.25).rotation.y=i%2*1.57
 B(p,gold,0,-.376,0,.369,.359,.369);Y(p,gold,0,-.596,0,.435,.47)
 for(let [r,h] of [[.237,.13],[.371,.39],[.399,.49],[.446,.782],[.48,.844]])ring(p,gold,0,-h,0,r,r,.081).rotation.x=1.57
 B(p,0x472512,0,-.852,0,.43,.022,.43);B(p,gold,.128*sin(a*7),-.928,0,.106,.148,.106)
}
function temple(){
 D(S,rock,0,0,-3,10,.15,12)
 for(let s of [-1,1]){
 for(let i=0;i<3;i++){let x=s*1.76,z=-i*3.4
 D(S,rock,x,2.5,z,.85,5,.848)
 for(let j of [0,.32,.54,3.94,4.28,4.56])D(S,rock,x,j,z,1.21,.239,1.21)
 for(let j=0;j<5;j++)D(S,0x878088,x,1.018+j*.611,z+.435,.39,.39,.104).rotation.z=.785
 lamp(S,x-s*.69,.179,z+.39,i==0)}
 for(let i=0;i<6;i++){D(S,rock,0,-.16-i*.276,3.22+i*.57,6.6,.32,.661);lamp(S,s*(1.42+i*.125),.093-i*.276,3.28+i*.57,i%3==0)}
 line(S,rock,[s*1.68,3.37,0],[0,4.77,0],.331)}
 D(S,rock,0,5,0,7,.759,1.52);D(S,rock,0,2.5,-8,9,5,1);if(t<45)bell(0,4.084,0);light(S,0,1,-2,9*F)
}
return i=>{
 seed=322;t=i/fps;F=.96+.15*sin(t*22)+.07*cos(t*35)
 S=new T.Scene();S.background=new T.Color(0x10192e);S.fog=new T.FogExp2(t>=30&&t<38?0x1e2d4c:0x111a31,.084)
 S.add(new T.HemisphereLight(0x95adff,0x604559,.87));add(S,new T.DirectionalLight(0x92baff,2.3),-3,5,-4)
 let cam=(x,y,z,a,b,c)=>{C.position.set(x,y,z);C.lookAt(a,b,c)}
 if(!(t>=12&&t<15||t>=27&&t<30||t>=56))D(S,0x523e39,0,t>=38&&t<45?-1.91:-.129,0,41,.25,47,2)
 if(t>=8&&t<12||t>=15&&t<23||t>=30&&t<38||t>=45&&t<53){
 for(let x of (t<12?[-.66,.66]:[0]))B(S,0x241c22,x,t>=45?.084:.002,t>=45?-1:0,.681,.02,.431)
 }
 if(t<3||t>=53&&t<56){
 let last=t>50;u=last?(t-53)/3:t/3
 plate(S,.092,0);lamp(S,.716,.112,-.827);light(S,-1,1,0,1.7)
 if(last)for(let s of [-1,1]){line(S,orange,[s*.4,.1,-1.41],[s*.793,.107,-.23],.172,1);hand(S,s*.767,.139,-.13,old).rotation.y=-s*.36}
 cam(.01,(last?4.69:6.21)-(last?.81:2.52)*Math.pow(u,.56),1.54-u*.67,0,0,.2)
 }else if(t<8){
 u=(t-3)/5;village();cam(1.42-2.51*u,1.82,12-u*2.6,0,1.65,0)
 for(let j=0;j<24;j++){let a=j*2.4;line(S,0x4e291b,[cos(a),.09,sin(a)],[.14*cos(a),1.22,.14*sin(a)],.114);fire(S,.49*cos(a),.23+rand()*.53,.49*sin(a),1.21+rand()*3.28*F)}
 for(let j=0;j<88;j++){
 let y=(j*.671+t*1.81)%3.6
 B(S,0xffa847,.73*sin(j*7+y*.5),y,.79*cos(j),.012,.032,.012,3)
 }
 light(S,0,1.42,0,42*F);glow(S,0,1,.65,0xff6511,5)
 }else if(t<12){
 u=(t-8)/4;village();
 for(let s of [-1,1]){
 D(S,0x976347,s*2.22,2,-.939,2,4,.77)
 D(S,0x583024,s*1.18,1.855,-.394,.23,3.71,.31)
 for(let j=0;j<13;j++)D(S,0x905435,s*(1.57+.132*(j%2)),.152+j*.303,-.498,.61,.297,.186)
 }
 D(S,0x4a2720,0,3.762,-.393,2.6,.318,.34)
 Y(S,0x795043,0,.566,1.46,.327,1.15)
 light(S,1.37,3.54,.71,2.12)
 light(S,-1,3,1,2);actor(-.66,0,0,1,.29,'grab');actor(.66,.11,0,0,-.29,'grab');lamp(S,0,1.24,1.46);cam(.41-u*.48,2.46,6.08-u*1.05,0,2.137,.24)
 }else if(t<15||t>=56){
 u=t<15?(t-12)/3:(t-56)/3.5;let f=head(S,1,t>=56.2,ease((t-56.8)/2));f.rotation.z=.035;light(S,-.81,-.34,.928,(t<15?3.3-2.75*u:1.6-u)*F);cam(0,0,(t<15?2.57:2.73)-.44*u,0,-.059,0)
 if(t<15){let l=G(S,-.284,-.62,.681);l.scale.y=1+ease((t-14.5)*2);fire(l,0,0,0,.72)}
 }else if(t<19){u=(t-15)/4;village();actor(0,0,0,0,.107,'lamp');cam(.57-u*.45,2.49,4.63-u*1.22,0,2.206,.32)
 }else if(t<23){u=(t-19)/4;village();actor(.18,0,-4,2);actor(-.465,0,.53,0,2.92);light(S,-1,2,1,2);cam(.343,2.78,3.06-u*.51,0,2,-4)
 }else if(t<27){u=ease((t-23)/4);actor(0,0,0,2);let z=1.77-u*.96;line(S,skin,[-1,1.32,2.77],[.02,2.06,z],.115);hand(S,.02,2.06,z,skin);lamp(S,.034,2.19,z);cam(.724,2.58,3.74-u*.89,0,2.54,.62)
 }else if(t<30){u=(t-27)/3;head(S,2,t>=27.5);cam(0,.034,2.9-.4*u-.792*ease((t-29.5)*2),0,.035,0)
 }else if(t<38){
 u=t-30;let chase=t>=34,cut=t>=35.25&&t<35.92||t>=37.166
 forest(chase?(t-34)*5:0)
 if(!chase||cut){for(let j=-1;j<=1;j++)actor(j*1.48,0,-Math.abs(j)*1.72+(chase?0:u*.49),2,-j*.25);cam(.1*sin(7*t),cut?.49:1.46,cut?4.49:10.7-u*.78,0,cut?.67:1.39,1);light(S,-2,3,3,7,0x859fff)}
 else{actor(0,0,0,0,P,'run');cam(.375*sin(t*4),1.57+.117*sin(t*15),4.75+.16*cos(t*13),0,1.67,0);light(S,1,2,2,3)}
 }else if(t<42){u=(t-38)/4;temple();cam(.84-u,0+u*1.33,13-5*u,0,1.71,1);light(S,0,2,3,14*F)
 }else if(t<43){
 u=t-42;temple()
 let z=4.45-u*3.85
 actor(-.37+.24*u,.067-.276*Math.max(0,Math.ceil((z-3.51)/.57))+.19*Math.abs(sin(u*P*2)),z,0,P,'run')
 light(S,.57,2.81,1.36,7*F)
 cam(.65+.061*sin(t*14),1.27+u,8.8-3.28*u,-.18,2.01+u*.47,1)
 }else if(t<45){
 u=ease((t-42)/1.5);temple();light(S,1,3,1,4*F)
 let a=[-1.28,1.84+u*.54,1.2],b=[-.92,2.48+u*.54,.76],e=[-.88+.49*ease((t-43)/.5)-Math.max(0,t-43.5)*.52,2.51+u*.93-Math.max(0,t-43.55)*1.91,.25]
 line(S,0x666030,a,b,.144,1);line(S,skin,b,e,.107);hand(S,...e,skin,true);cam(.21,2.52,3.76-u*.97,0,3.28+.18*u,0)
 }else{
 let d=t>=49;u=d?(t-49)/4:(t-45)/4;temple();actor(0,0,-1,+d,0,d?'plate':'kneel');light(S,-1.11,1.61,.61,(d?5-4*u:4)*F)
 cam(.91-.86*u,d?2.67:1.36,d?4.37-u*1.74:5-u,0,d?2.44-1.06*ease(u):1.67-.59*ease(u*1.75),-.42)
 }
 for(let j=0;j<88;j++){let x=rand()*4-2,y=(rand()*5+t*(t<8?.68:.12))%5,z=rand()*3-1.5;B(S,j%4?0xa58972:0xffb456,x+.16*sin(y+t),y,z,.005,.009,.005,3)}
 R.render(S,C)
}
}
