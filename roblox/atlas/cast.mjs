import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
export const names=['Kavi','Lumen','Rook','Mira','Bastion','Caldera','Boreal','Mangrove','Kestrel','Bunker','Siren','Helix','Solstice','Rime','Briar','Abyss','Vesper','Censer','Veil','Omen','Anubis','Athena','Thor','Shiva']
export const kinds=['Couriers','Giants','Mechs','Dragons','Demons','Deities']
const colors=['197a89 ffa32e','cd4059 76faff','374171 9ef975','783da7 ffd879','657389 ffb953','462d40 ff4b16','498eb5 b0ffff','477863 b1fa50','c6442a ffde72','b7832b 63f3ff','e5e8e1 ff4c86','453387 a9ff55','993734 ffd165','287ab2 9cffff','167565 ceff65','382858 ff66c2','39194f f37fff','622030 ff8031','14455b 48fff0','2e294b ff3355','17253c 54ffe5','b33241 fff0b9','27558b bbfaff','26345c ffa135']
const gold=0xf4b649,shine=0xffe28a,ink=0x16172a,black=0x0c0c19,bone=0xffedce,iron=0x455471
const cache=new Map(), mats=new Map(),sides=[-1,1],pi=Math.PI
function geom(k,fn){if(!cache.has(k))cache.set(k,fn());return cache.get(k)}
function material(c){if(c?.isMaterial)return c
 if(!mats.has(c)){let lit=typeof c==='string'&&c.startsWith('!'),color=lit?parseInt(c.slice(1),16):c
 mats.set(c,new T.MeshStandardMaterial({color,metalness:[gold,shine,iron].includes(c)?.44:.08,roughness:.54,emissive:lit?color:0,emissiveIntensity:lit?.92:0}))}return mats.get(c)}
export function group(p,name,x=0,y=0,z=0){let g=new T.Group();g.name=name;g.position.set(x,y,z);p?.add(g);return g}
function obj(p,g,c,x,y,z){let m=new T.Mesh(g,material(c));p.add(m);m.position.set(x,y,z);return m}
export function box(p,c,x,y,z,w,h,d,r=.035){return obj(p,geom([w,h,d,r].join(),()=>r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d)),c,x,y,z)}
export function gem(p,c,x,y,z,w,h=w,d=w){let m=obj(p,geom('j',()=>new T.OctahedronGeometry()),c,x,y,z);m.scale.set(w,h,d);return m}
export function poly(p,c,pts,z=.0,d=.1){let shape=new T.Shape(pts.map(([x,y])=>new T.Vector2(x,y)));return obj(p,new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false}),c,0,0,z)}
export function ring(p,c,x,y,z,r,t=.028){return obj(p,geom('r'+r+','+t,()=>new T.TorusGeometry(r,t,6,40)),c,x,y,z)}
export function rod(p,c,a,b,r=.08,t=r,n=8){let v=new T.Vector3(...a),u=new T.Vector3(...b).sub(v),m=obj(p,geom('c'+[r,t,n],()=>new T.CylinderGeometry(t,r,1,n)),c,...v.addScaledVector(u,.5).toArray());m.scale.y=u.length();m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),u.normalize());return m}
function horn(p,c,points,r){points.slice(1).forEach((b,i)=>rod(p,i===0?gold:c,points[i],b,r*(1-i/(points.length-1)),r*(1-(i+1)/(points.length-1)),6))}
function studs(p,c,x,y,z,n,dx){for(let j=0;j<n;j++)gem(p,c,x+dx*j,y,z,.046)}
function halo(p,a,l,y,z,r){ring(p,gold,0,y,z,r,.045);ring(p,l,0,y,z,r*.91,.012)
 for(let j=0;j<16;j++){let q=group(p,'ray',0,y,z);q.rotation.z=pi*j/8;gem(q,j%2?a:gold,0,r+.08,0,.06,j%2?.115:.24,.048)}}
function eyes(p,i,l,y,z){
 for(let s of sides){let e=group(p,s<0?'eyeL':'eyeR',s*.34,y,z)
 if(i<4||i>=21){box(e,bone,0,0,0,.29,.265,.046,.02);box(e,ink,-s*.022,0,.03,.18,.26,.045);box(e,i===23?gold:0x81452c,-s*.022,-.056,.055,.112,.09,.02);box(e,0xffffff,-.046,.058,.075,.06,.064,.02);box(e,black,0,.14,.04,.34,.047,.05)}
 else{box(e,black,0,0,0,.47,.23,.06);box(e,l,0,0,.04,.32,.104,.06);box(e,'!fffad0',0,0,.072,.14,.056,.025)}
 box(e,i===22?0x804024:black,0,.215,.042,.37,.083,.085).rotation.z=s*(i===1?-.18:.21)}
}
export function make(id,lifeSize=false){
 const i=typeof id==='number'?id:names.indexOf(id);if(!names[i])throw Error('Unknown actor')
 const [a,b]=colors[i].split(' ').map(c=>parseInt(c,16)),l='!'+colors[i].split(' ')[1],v=i%4,gi=i>=4&&i<8,me=i>=8&&i<12,de=i>=16&&i<20,god=i>=20
 const skin=[0xae613d,0xffbc8b,0x70402e,0xe3a073][i]??(god?[ink,0xc17c50,0xf3af7e,0x508ac8][v]:gi?a:ink)
 const root=group(null,names[i]);root.userData={family:kinds[Math.floor(i/4)],scaleFactor:[1,3.1,4,2.8,1.3,1.6][Math.floor(i/4)]}
 if(lifeSize)root.scale.setScalar(root.userData.scaleFactor)
 if(i>=12&&i<16){dragon(root,v,a,b,l);return root}
 const hips=group(root,'hips',0,1.68),ch=group(hips,'chest'),hd=group(ch,'head',0,2.04)
 const w=gi||me?1.96:1.43,off=w/2+.35
 box(ch,gi?skin:a,0,.79,0,w,1.58,.91,.095)
 box(ch,ink,0,.16,0,w+.09,.32,1);box(ch,gold,0,.16,.53,.39,.29,.1);gem(ch,l,0,.16,.61,.12)
 box(hd,skin,0,.17,0,1.59,1.46,1.36,.17)
 for(let s of sides){
 let k=s<0?'L':'R',arm=group(ch,'arm'+k,s*off,1.33),el=group(arm,'elbow'+k,0,-.78),hand=group(el,'hand'+k,0,-.68)
 arm.rotation.z=s*.13;el.rotation.x=-.19
 box(arm,gi||god?skin:a,0,-.29,0,.66,.94,.77,.095)
 box(el,me||de?iron:skin,0,-.26,0,.625,.7,.68,.075)
 box(hand,me?ink:skin,0,-.03,0,.57,.48,.625,.095)
 box(hand,me?iron:skin,-s*.236,0,.25,.2,.29,.25)
 box(el,me?a:ink,0,-.31,0,.68,.43,.75)
 for(let j of [-1,1])box(el,me?l:gold,0,-.31+j*.19,0,.71,.062,.765)
 gem(el,b,0,-.31,.39,.1,.15,.04)
 let leg=group(hips,'leg'+k,s*(gi||me?.5:.38),0),knee=group(leg,'knee'+k,0,-.78)
 let u=gi||me?.87:.665
 box(leg,gi?skin:ink,0,-.4,0,u,.85,.785,.07);box(knee,me||gi?a:iron,0,-.375,0,u,.8,.77)
 box(knee,ink,0,-.68,.08,u+.065,.43,1,.07);box(knee,me?iron:0x302436,0,-.84,.08,u+.11,.12,1.04)
 box(knee,god?gold:b,0,-.37,0,u+.05,.09,.83)
 box(knee,a,0,-.075,.404,u*.82,.33,.144);studs(knee,gold,-.13,-.08,.49,2,.26)
 if(!me&&!gi){box(ch,ink,s*.49,.16,.54,.285,.37,.16);box(ch,gold,s*.49,.21,.635,.088,.091,.03)}
 if(de||god||i===2){let cape=poly(ch,de?0x171329:a,[[0,1.54],[s*.79,1.58],[s*1.25,-1.49],[s*.66,-1.22],[s*.48,-1.43],[0,-1.29]],-.67,.14);cape.rotation.x=.17
 rod(ch,gold,[s*.695,1.4,-.36],[s*1.14,-1.34,-.85],.035)}
 if(de||god){poly(ch,ink,[[0,.1],[s*.66,.09],[s*.89,-1.28],[0,-1.47]],.48,.09);rod(ch,gold,[s*.53,.06,.59],[s*.32,-1.26,.59],.033)}
 }
 if(!me)eyes(hd,i,l,.135,.685)
 if(!de&&!me&&i!==20){box(hd,0x482431,0,-.24,.683,.265,.046,.035);for(let s of sides)box(hd,skin,s*.79,.07,0,.22,.36,.35)}
 const hair=[0x23192c,0x953721,0x171325,0x242038][i]??(i===22?0xc27a33:0x201b30)
 if(i<4||i>=21){
 box(hd,hair,0,.835,-.04,1.76,.48,1.54,.115)
 for(let j=0;j<7;j++){let x=(j-3)*.239;box(hd,hair,x,.8+.082*Math.sin(j*2+i),.68,.31,.44+.14*Math.cos(i+j),.295,.06).rotation.z=(v-1.4)*.2}
 for(let s of sides){box(hd,hair,s*.756,.495,0,.23,.69,1.41);box(hd,gold,s*.855,-.14,.22,.09,.23,.1)}
 if([1,3,21,23].includes(i))for(let j=-3;j<=3;j++)box(hd,hair,j*.23,.06,-.687,.29,1.97+.34*Math.cos(j),.38)
 if(i<4){box(ch,b,0,1.49,0,1.65,.33,1.16,.084);box(ch,b,-.47,1.023,.55,.32,.84,.13).rotation.z=-.22
 for(let j=0;j<3;j++)box(ch,gold,.235,.6+.25*j,.48,.08,.08,.06)
 box(ch,0x512e28,.05,.848,.52,.17,1.61,.085).rotation.z=-.79;box(ch,0x783f24,0,.85,-.67,1.2,1.36,.55,.15)}
 if(i===0){box(hd,0x60302a,0,.91,.0,1.87,.21,1.66)
 for(let s of sides){ring(hd,gold,.406*s,.922,.874,.287,.072);rod(hd,0x175067,[s*.406,.922,.8],[s*.406,.922,.894],.257);box(hd,0x98fcff,s*.406-.07,1.016,.91,.16,.046,.04).rotation.z=.59}}
 if(i===1){for(let s of sides){box(hd,hair,s*.93,.91,-.33,.61,.664,.76,.2);ring(hd,gold,s*.84,.89,.082,.224)}}
 if(i===2){box(hd,a,0,.947,0,1.97,.42,1.69,.09);box(hd,a,0,.806,.77,1.88,.1,.77);box(hd,ink,0,-.335,.595,1.55,.45,.37);for(let j=-2;j<=2;j++)box(hd,l,j*.132,-.33,.79,.046,.178,.039)}
 if(i===3){rod(hd,a,[0,.847,0],[0,.94,0],1.37,1.37,12);rod(hd,a,[0,.92,0],[-.28,1.96,-.13],.91,.04);ring(hd,gold,0,1.09,0,.765,.067).rotation.x=pi/2;gem(hd,l,0,1.13,.81,.163,.251,.095)}
 }
 if(gi||me){
 for(let s of sides){let p=ch.getObjectByName(s<0?'armL':'armR')
 box(p,iron,0,.071,0,1.03,.69,1.1,.11);box(p,a,s*.05,.31,0,1.13,.28,1.19)
 for(let j=0;j<3;j++){box(p,me?ink:b,(j-1)*.235,.061,.565,.127,.26,.06).rotation.z=.29
 if(gi)gem(p,j===1?l:a,s*(.07+j*.18),.53,-.25+j*.23,.205,.41+.32*Math.sin(i+j),.172).rotation.z=-s*.44}
 box(ch,me?iron:ink,s*.52,1.115,.49,.956,.69,.23,.074).rotation.z=s*.15
 for(let j=0;j<3;j++)box(ch,me?a:iron,s*.61,.47+j*.149,.495,.67,.09,.13)
 if(gi){box(hd,iron,s*.51,-.38,.675,.595,.37,.276)
 rod(hd,bone,[s*.54,-.45,.82],[s*.492,-.019,.929],.131,.015)
 horn(hd,v===1?ink:b,[[s*.701,.631,0],[s*1.14,.84,0],[s*(1.44-v*.11),1.21,.092],[s*(1.17-v*.14),1.43+v*.112,.195]],.237)}
 }
 ring(ch,gold,0,.97,.7,.374,.068);rod(ch,ink,[0,.97,.51],[0,.97,.7],.35)
 gem(ch,l,0,.97,.74,.224,.32,.097)
 if(gi){for(let j=-2;j<=2;j++){box(hd,v===3?0x354a31:iron,.298*j,.871,0,.322,.31+.125*Math.sin(j+i),1.51);gem(hd,l,j*.164,-.493,.787,.111,.237+.12*Math.cos(j),.083)}
 if(v===0)box(hd,iron,0,.23,.76,.16,.67,.17)
 if(v===1)for(let j=-2;j<=2;j++)gem(hd,l,.28*j,1,0,.171,.356+.28*Math.cos(j),.19)
 if(v===2)for(let j=-3;j<=3;j++)gem(hd,b,j*.185,-.5,.71,.125,.584-.11*Math.abs(j),.148)
 if(v===3)for(let s of sides){rod(hd,0x503729,[s*.98,1,0],[s*1.55,1.93,-.2],.095,.04);for(let j=0;j<4;j++)box(hd,[0x69972c,0x305934][j%2],s*(1.14+.15*j),1.68+.224*Math.sin(j),-.23,.484,.477,.6,.075)}
 }else{
 box(hd,a,0,.363,0,1.78,1.32,1.51,.134)
 box(hd,black,0,.274,.74,1.64,.553,.259,.097)
 for(let s of sides){box(hd,iron,s*.875,.19,0,.283,1.028,.88);box(hd,b,s*.89,.23,.45,.149,.591,.135)
 if(v!==1)rod(hd,a,[s*.684,.759,.193],[s*(1.15+.22*v),1.67-v*.19,0],.17,.016,4)
 if(v===1||v===3){let x=s*1.24;box(ch,ink,x,1.91,-.89,.737,2.051,.81)
 for(let j=0;j<3;j++)box(ch,a,x,2.26+.246*j,-.451,.645,.136,.197)
 rod(ch,iron,[x,2.87,-.9],[x,3.67,-.9],.278);rod(ch,ink,[x,3.665,-.9],[x,3.698,-.9],.197)}
 if(v===2)for(let j=0;j<3;j++)gem(ch,a,s*(1.61+j*.339),1.78,-.68,.287,1.91-.29*j,.169).rotation.z=-s*.56}
 if(v%2){ring(hd,iron,0,.29,.92,.251,.055);rod(hd,l,[0,.29,.87],[0,.29,.94],.18)}
 else for(let s of sides)box(hd,l,s*.35,.257,.889,.595,.126,.082).rotation.z=s*.19
 for(let j=-2;j<=2;j++)box(hd,iron,j*.142,-.261,.741,.09,.312,.156)}
 }
 if(de||god){
 for(let s of sides){
 let p=ch.getObjectByName(s<0?'armL':'armR')
 box(p,gold,0,.064,0,.868,.33,.989)
 box(p,a,s*.029,.194,0,.896,.281,1.026);gem(p,l,0,.15,.548,.115,.142,.057)
 for(let j=0;j<3;j++)rod(ch,j===1?b:gold,[s*.726,1.56-j*.131,.522],[0,1.082-j*.131,.566],.039)
 for(let j=0;j<5;j++)gem(ch,gold,s*(.15+j*.117),-.142-j*.18,.608,.044,.083,.034)}
 gem(ch,l,0,.91,.655,.154,.279,.073)
 if(de){box(hd,a,0,.914,-.049,1.917,.446,1.809,.165);box(hd,black,0,.121,.47,1.635,1.091,.414)
 for(let s of sides){
 let edge=[[s*.03,.846],[s*.64,.435],[s*.755,-.131],[s*.512,-.855],[s*1.084,-.546],[s*.934,.813],[s*.471,1.119]]
 poly(hd,a,edge,.755,.193)
 for(let j=0;j<3;j++)rod(hd,gold,[...edge[j],.953],[...edge[j+1],.953],.031)
 let h=[[[.64,.822,0],[1.15,1.17,0],[1.195,1.725,0],[.87,2.04,.21]],[[.676,.67,0],[1.53,.87,0],[1.63,.234,.157],[1.24,-.12,.489],[1.16,.426,.634]],[[.46,.916,0],[.64,1.43,.144],[.42,1.989,0]],[[.56,.761,0],[1.34,.804,0],[1.81,1.48,-.3]]][v]
 horn(hd,v===1?bone:ink,h.map(([x,y,z])=>[s*x,y,z]),.228)
 if(v===3)horn(hd,iron,[[s*.52,.81,.4],[s*.91,1.29,.499],[s*.77,1.9,0]],.169)
 for(let j=0;j<4;j++)gem(hd,j===3?l:gold,s*.93,-.17-j*.175,.86,.057,j===3?.156:.093,.058)}
 poly(hd,v===2?iron:a,[[-.718,-.023],[0,-.224],[.718,-.023],[.58,-.58],[0,-.915],[-.58,-.58]],.772,.083)
 for(let j=-2;j<=2;j++)gem(hd,j===0?l:gold,j*.142,-.47+.05*Math.abs(j),.865,.043,.182-.028*Math.abs(j),.032)
 gem(hd,l,0,.818,.984,.151,.257,.065)
 if(v===2)halo(ch,a,l,2.41,-1,1.53)
 }else{
 halo(ch,b,shine,2.4,-.978,1.44)
 box(hd,gold,0,.729,0,1.824,.187,1.604)
 gem(hd,l,0,.714,.846,.145,.195,.108)
 if(v===0){for(let s of sides){poly(hd,ink,[[s*.29,.74],[s*.905,2.09],[s*.93,.632]],-.249,.46)
 poly(hd,gold,[[s*.49,.927],[s*.839,1.784],[s*.836,.848]],.229,.05)
 for(let j=0;j<8;j++)box(hd,j%2?gold:a,s*.818,.477-j*.145,0,.345,.147,1.089)}
 box(hd,ink,0,-.156,.938,.691,.56,.813,.107);box(hd,black,0,.043,1.32,.489,.213,.187);box(hd,gold,0,-.365,1.342,.605,.049,.05)}
 if(v===1){box(hd,gold,0,.993,0,1.912,.513,1.741,.204)
 for(let j=-5;j<=5;j++){let t=j*.264;box(hd,a,0,1.01+.563*Math.cos(t),.995*Math.sin(t),.35,.617,.276).rotation.x=t}
 for(let s of sides)box(hd,gold,s*.719,.016,.68,.235,.888,.208).rotation.z=-s*.204
 box(hd,gold,0,.353,.828,.12,.71,.13)}
 if(v===2){for(let s of sides)for(let j=0;j<3;j++)gem(hd,bone,s*(.911+.173*j),.744,.057,.183,.796-j*.145,.31).rotation.z=-s*.77
 for(let j=-3;j<=3;j++)box(hd,hair,j*.18,-.456,.637,.21,.75-.133*Math.abs(j),.34)
 box(hd,hair,0,-.149,.798,.873,.119,.161)}
 if(v===3){box(hd,hair,0,1.29,-.115,1.056,.746,1.166,.316);ring(hd,gold,0,1.18,-.115,.598,.054).rotation.x=pi/2
 for(let j=0;j<3;j++)box(hd,bone,0,.486+j*.069,.749,.56,.038,.044)
 gem(hd,0xeb4824,0,.556,.813,.055,.139,.042);ring(hd,bone,.405,1.524,.444,.261,.056);box(hd,hair,.405,1.669,.449,.587,.311,.1)
 for(let j=0;j<13;j++)gem(ch,0x7e3420,.719*Math.sin(j*.245-1.47),1.314-.688*Math.cos(j*.245-1.47),.681,.085)}
 let hand=ch.getObjectByName('handR'),p=group(hand,'relic',.11,0,.366);p.rotation.x=.19;p.rotation.z=-.197
 rod(p,gold,[0,-.96,0],[0,v===2?.844:2.627,0],.061)
 if(v===0){ring(p,gold,0,2.85,0,.264,.064);box(p,gold,0,2.495,0,.72,.112,.108)}
 if(v===1)gem(p,shine,0,2.798,0,.175,.522,.117)
 if(v===2){box(p,iron,0,.94,0,1.311,.782,.792,.076);for(let s of sides)box(p,gold,s*.526,.94,0,.118,.806,.816);gem(p,l,0,.94,.434,.19,.267,.054)}
 if(v===3)for(let s of [-1,0,1]){rod(p,gold,[0,2.297,0],[s*.31,2.577,0],.071);gem(p,shine,s*.31,2.798,0,.102,s?.366:.617,.071)}
 }}
 if(i===0){for(let s of sides){rod(ch,0x604232,[s*.729,1.4,-.717],[s*.729,1.4,-.175],.19);box(ch,0xa5683b,s*.752,.933,-.625,.304,.87,.626)}}
 if(i===1){for(let s of sides){for(let j=0;j<5;j++)box(hd,hair,s*(.88+.116*Math.sin(j)),.676-j*.283,-.459,.316,.366,.338,.103);gem(hd,l,s*.89,-.717,-.433,.165,.236,.143)}
 for(let j=-3;j<=3;j++){let skirt=box(ch,a,j*.205,-.243,.37,.202,.822,.345);skirt.rotation.z=j*.071;box(skirt,b,0,-.296,.166,.2,.078,.048)}}
 if(i===2){for(let s of sides){let p=ch.getObjectByName(s<0?'armL':'armR');box(p,iron,0,.079,0,.826,.487,.915);for(let j=0;j<3;j++)box(p,b,0,.19-j*.11,.469,.4,.041,.024)}}
 if(i===3){let staff=group(ch.getObjectByName('handR'),'wand',0,0,.33);rod(staff,0x673a2f,[0,-1.47,0],[0,1.68,0],.067);ring(staff,gold,0,2,0,.364,.063);gem(staff,l,0,2,0,.134,.284,.092)}
 if(i===4||i===8){let gauntlet=ch.getObjectByName('elbowL');box(gauntlet,a,-.184,-.6,.063,1.09,1.042,1.1,.116);for(let j=-1;j<2;j++)box(gauntlet,iron,-.2+j*.3,-.87,.601,.24,.544,.244);box(gauntlet,l,-.231,-.385,.638,.775,.115,.071)}
 if(i===5||i===11){for(let s of sides)for(let j=0;j<4;j++)gem(ch,i===5?0xff6723:iron,s*(1.02+j*.271),1.75,-.472,.265,1.634-.175*j,.33).rotation.z=-s*(.22+j*.231)}
 if(i===6){for(let s of sides)for(let j=0;j<4;j++)gem(ch,0xacefff,s*(.933+j*.326),1.4,.34,.292,.467+.214*j,.306).rotation.z=-s*.551}
 if(i===16||i===19){for(let s of sides)for(let j=0;j<4;j++)gem(ch,i===16?0x442058:iron,s*(1.11+j*.317),1.1,-.652,.451,1.801-j*.15,.274).rotation.z=-s*(.116+.14*j)}
 if(i===17){let p=ch.getObjectByName('handL');for(let j=0;j<6;j++)ring(p,gold,0,-.217-j*.139,.234,.091,.021);gem(p,l,0,-1.219,.234,.296,.387,.26);for(let j of [-1,1])ring(p,gold,0,-1.214+j*.177,.234,.219,.037).rotation.x=pi/2}
 return root
}
function dragon(root,v,a,b,l){
 const dark=[0x40192b,0x173963,0x113e43,0x211633][v],tip=[bone,0xadfaff,0xffcc74,0xf499ff][v]
 let ch=group(root,'chest',0,1.47),neck=group(ch,'neck',0,.48,.5),hd=group(neck,'head',0,.99,.524)
 box(ch,a,0,.092,0,1.88,1.923,2.46,.319)
 for(let j=0;j<5;j++)box(ch,j%2?b:tip,0,-.516+j*.307,1.189,1.153-.052*j,.306,.164,.057)
 box(neck,a,0,.525,.21,1.23,1.396,1.387,.244).rotation.x=.39
 for(let j=0;j<4;j++)gem(neck,dark,0,.175+j*.298,-.573+j*.129,.175,.456,.34).rotation.x=-.467
 box(hd,a,0,.241,0,2.176,1.624,1.864,.23)
 box(hd,a,0,-.108,1.086,1.598,.774,1.237,.189)
 let jaw=group(hd,'jaw',0,-.434,.353)
 box(jaw,dark,0,-.027,.644,1.448,.176,1.263)
 box(jaw,b,0,-.173,.649,1.495,.28,1.287,.111);jaw.rotation.x=.124
 for(let s of sides){
 box(hd,dark,s*.447,.19,1.521,.296,.113,.28,.055)
 for(let j=0;j<3;j++)rod(hd,bone,[s*.678,-.423,1.477-j*.29],[s*.681,-.722+.063*j,1.477-j*.29],.114,.007)
 let eye=group(hd,s<0?'eyeL':'eyeR',s*.765,.369,.895);eye.rotation.y=s*.428
 box(eye,dark,0,0,0,.647,.559,.206,.11)
 box(eye,l,0,.016,.089,.457,.395,.112,.068)
 box(eye,black,-s*.061,0,.157,.095,.369,.045)
 box(eye,0xffffff,-.089,.122,.188,.094,.094,.038)
 box(eye,a,.046*s,.25,.092,.762,.194,.233).rotation.z=s*.32
 for(let j=0;j<3;j++)gem(hd,j===1?b:a,s*(1.047+j*.045),.412-j*.336,.089,.685-.08*j,.23,.425).rotation.z=s*(.545-.292*j)
 horn(hd,tip,[[s*.649,.879,-.25],[s*.848,1.243,-.423],[s*(1.123+.166*v),1.583,-.827],[s*(.988+.208*v),1.967-.22*v,-1.447]],.31)
 if(v===1)for(let j=0;j<3;j++)gem(hd,l,s*(.44+.314*j),1.028,-.362,.18,.909-.163*j,.214).rotation.z=-s*.491
 if(v===2){horn(hd,tip,[[s*.956,1.475,-.632],[s*1.049,2.062,-.69],[s*.88,2.301,-.58]],.139)
 rod(hd,b,[s*.61,-.061,1.639],[s*1.88,-.735,1.904],.061,.01)}
 if(v===3)for(let j=0;j<3;j++)gem(hd,b,s*(1.134+.206*j),.461,-.183,.244,1.316-.189*j,.167).rotation.z=-s*1.14
 let wing=group(ch,s<0?'wingL':'wingR',s*.769,.699,-.491);wing.rotation.y=s*.365
 const pts=[[0,0],[s*1.37,1.836],[s*3.294,2.419],[s*4.171,1.392],[s*3.404,1.242],[s*3.294,.216],[s*2.446,.564],[s*2.005,-.336],[s*1.26,.033],[s*.844,-.763]]
 poly(wing,v===0?0xed783c:v===1?0x60b5db:v===2?0x6ab553:0xa3459f,pts,0,.066)
 for(let j=0;j<3;j++)rod(wing,dark,[...pts[j],.03],[...pts[j+1],.03],.184-j*.036,.146-j*.037)
 for(let j of [3,5,7,9]){rod(wing,a,[...pts[1],.088],[...pts[j],.088],.108,.041);gem(wing,tip,...pts[j],.07,.11,.273,.093)}
 gem(wing,tip,...pts[1],.038,.212,.464,.172)
 for(let j=0;j<4;j++)gem(wing,b,s*(1.428+.288*j),1.623-.18*j,.125,.049,.121,.037)
 for(let j=0;j<2;j++){
 let leg=group(ch,(j?'fore':'hind')+(s<0?'L':'R'),s*.791,-.246,j?.798:-.798)
 box(leg,a,0,-.324,0,.756,1.289,.837,.131);box(leg,dark,0,-.994,.137,.834,.46,.995,.118)
 for(let k=-1;k<=1;k++)rod(leg,tip,[.25*k,-1.026,.492],[.254*k,-1.152,.936],.132,.011)}
 }
 for(let j=0;j<3;j++)gem(hd,j===0?l:dark,0,.864+j*.186,.964-j*.46,.181,.228+j*.122,.151+j*.073)
 let tail=group(ch,'tail',0,-.139,-1.053)
 for(let j=0;j<7;j++){let r=.582-j*.062;box(tail,a,0,0,-.32,r*2,r*1.65,.798,.095);gem(tail,b,0,r*.864,-.34,r*.366,r*.714,.219)
 tail=group(tail,'tail'+j,0,0,-.596);tail.rotation.y=-.281;tail.rotation.x=.083}
 gem(tail,l,0,0,-.289,.285,.29,.653)
}
export function studio(scene){
 scene.add(new T.HemisphereLight(0xffeeff,0x9b99e6,1.59))
 for(let [c,k,x,y,z] of [[0xffe0b7,2.46,5,7,5],[0x66dfff,3.3,-4,4,-4],[0xff9653,2.4,2,1,-4]]){let d=new T.DirectionalLight(c,k);d.position.set(x,y,z);scene.add(d)}
}
