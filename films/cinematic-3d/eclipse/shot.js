import * as T from 'three'
const V=(...v)=>new T.Vector3(...v),tau=2*Math.PI
export default function build({scene}){
const phase={value:0},fire={value:0}
const env=new T.Mesh(new T.SphereGeometry(170,64,48),new T.ShaderMaterial({
 side:T.BackSide,uniforms:{u:phase,f:fire},
 vertexShader:`varying vec3 ray;void main(){ray=position-cameraPosition;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 ray;uniform float u,f;
 float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float noise(vec2 p){vec2 i=floor(p),r=fract(p);r=r*r*(3.-2.*r);return mix(mix(hash(i),hash(i+vec2(1,0)),r.x),mix(hash(i+vec2(0,1)),hash(i+1.),r.x),r.y);}
 float fog(vec2 p){float a=.5,v=0.;for(int i=0;i<6;i++){v+=a*noise(p);p=mat2(1.8,1.1,-1.1,1.8)*p+3.;a*=.5;}return v;}
 float waves(vec2 p){float v=0.;for(int i=1;i<=5;i++){float j=float(i);v+=sin(p.y*j*2.+u*j+noise(p*vec2(.43,1.6)*j+vec2(sin(u),cos(u)))*5.)/j;p.x+=p.y*.11;}return v;}
 void main(){
 vec3 d=normalize(ray);vec2 a=d.xy/max(.1,-d.z);bool sea=d.y<0.;
 float rip=0.,z=0.,shadow=0.,sail=0.;
 if(sea){
 z=(-cameraPosition.y/d.y);
 vec2 p=cameraPosition.xz+d.xz*z;
 rip=waves(p);
 a.y=abs(a.y)+rip*.027;
 a.x+=rip*.019+.08*noise(p*3.)-.04;
 float y=clamp(((p.y*cameraPosition.y)/max(.03,cameraPosition.z-p.y)-.47)/2.96,0.,1.);
 float x=p.x+(-1.32+.36*sin(u)-cameraPosition.x)*p.y/cameraPosition.z+1.32-.36*sin(u)+rip*.26;
 sail=(1.-smoothstep(.89,1.,abs(x)/(1.46-y*1.41)))*step(.03,y)*step(p.y,cameraPosition.z);
 shadow=exp(-length((p-vec2(-1.5,0.))*vec2(.72,2.8)));
 }
 vec2 m=a-vec2(.163,.201);float R=length(m);
 float h=clamp(a.y*2.,0.,1.);
 vec3 gold=vec3(1.,.36,.064),pale=vec3(1.,.78,.39);
 vec3 col=mix(mix(vec3(.34,.18,.24),gold,f*.55),vec3(.005,.013,.05),pow(h,.54));
 float c=fog(a*vec2(5.,19.)+.28*vec2(sin(u),cos(u)));
 col=mix(col,vec3(.009,.023,.061),smoothstep(.43,.78,c)*.72);
 vec2 grid=a*234.;col+=step(.994,hash(floor(grid)))*exp(-70.*dot(fract(grid)-.5,fract(grid)-.5))*h;
 float q=atan(m.y,m.x);
 float g=exp(-abs(R-.131)*12.);
 col+=gold*(.27+.95*f)*g*(.47+.64*c);
 col+=gold*f*pow(g,4.)*(.8+.45*sin(q*61.+u*4.)+.22*sin(q*131.-u*3.));
 col+=pale*(.51+f*2.)*(1.-smoothstep(.13,.132,R));
 float moon=length(m-vec2(.104*(1.-f),.002));
 col=mix(col,vec3(.004,.009,.024)+vec3(.048,.014,.01)*g,(1.-smoothstep(.124,.125,moon))*(1.-smoothstep(.129,.134,R)));
 col+=pale*exp(-abs(R-.13)*320.)*(.008+f);
 col+=gold*exp(-length(m-vec2(-.129,.01))*65.)*(.45+f);
 for(int i=0;i<4;i++){
 float j=float(i);float ridge=(.22+abs(a.x)*1.53)*(.049+fog(vec2(a.x*6.+39.*j,12.2))* .245)*(1.-j*.15)-.018*j;
 ridge*=smoothstep(.02,.35,abs(a.x-.15));
 col=mix(col,mix(vec3(.12,.082,.15)+f*gold*.12,vec3(.003,.013,.037),j/3.),1.-smoothstep(ridge,ridge+.001,a.y));}
 if(sea){
 float v=clamp(-d.y*3.,0.,1.);
 col=mix(col,vec3(.002,.027,.048),.29+v*.53);
 col+=vec3(.009,.053,.092)*max(0.,rip);
 col+=gold*(.33+f)*smoothstep(.7,1.7,rip)*exp(-abs(a.x-.163)*13.);
 col=mix(col,vec3(.3,.034,.008)*(.56+.28*rip),sail*.58);
 col*=1.-shadow*.92;
 }
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`}))
scene.add(env)
const boat=new T.Group();scene.add(boat)
function mesh(parent,geo,color,x,y,z,lit=false){
 const obj=new T.Mesh(geo,lit?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,roughness:.69,side:T.DoubleSide}))
 obj.position.set(x,y,z);parent.add(obj);return obj
}
function pole(a,b,w,c){let p=V(...a),q=V(...b),v=q.clone().sub(p),o=mesh(boat,new T.CylinderGeometry(w,w,v.length(),10),c,...p.lerp(q,.5).toArray());o.quaternion.setFromUnitVectors(V(0,1,0),v.normalize())}
const dark=0x281929
for(let j=0;j<8;j++){
 let y=j*.053
 const shape=new T.Shape()
 shape.moveTo(-1.47-y*.62,0);shape.quadraticCurveTo(0,.68+y,1.47+y*.62,0);shape.quadraticCurveTo(0,-.68-y,-1.47-y*.62,0)
 const plank=mesh(boat,new T.ExtrudeGeometry(shape,{depth:.051,bevelEnabled:false}),j===7||j===4?0xdc7837:0x441827,0,y+.035,0)
 plank.rotation.x=Math.PI/2
}
pole([.19,.37,0],[.19,3.71,0],.037,dark)
for(let i of [-1,1])pole([1.53*i,.41,0],[.19,3.52,0],.009,dark)
const sails=[]
for(let s of [-1,1]){
 const geom=new T.PlaneGeometry(1,1,28,40)
 let o=mesh(boat,geom,s===-1?0xb32212:0xff9f45,0,0,0)
 o.frustumCulled=false;sails.push([s,geom,o.material])
}
for(let j=0;j<6;j++)pole([-.94,.42+j*.088,-.18],[-.38,.42+j*.088,-.18],.046,dark)
const bulb=mesh(boat,new T.SphereGeometry(.103,16,16),0xffedab,-1,.97,.14,true)
pole([-1,.42,.14],[-1,1,.14],.022,dark)
const lamp=new T.PointLight(0xff7121,3,3);lamp.position.copy(bulb.position);boat.add(lamp)
const light=new T.DirectionalLight(0xffdf9f,2);light.position.set(4,2,1);scene.add(light,new T.HemisphereLight(0xcadfff,0x441724,1.18))
return {seconds:8,camera(t){let p=t*tau/8;return {eye:V(.86*Math.sin(p),1.52+.21*Math.cos(p),10.5+.68*Math.cos(p)),look:V(0,1.75,0),fov:39}},at(t){
 let p=phase.value=t*tau/8,heat=fire.value=Math.pow(.5-.5*Math.cos(p),5)
 boat.position.set(-1.49+.36*Math.sin(p),-.04+.071*Math.sin(3*p),0)
 boat.rotation.set(.062*Math.sin(2*p),.26+.15*Math.sin(p),.047*Math.cos(3*p))
 light.intensity=1.55+heat*2.1
 for(let [s,g,m] of sails){
 const attr=g.attributes.position
 for(let i=0;i<attr.count;i++){
 let x=i%29/28,y=Math.floor(i/29)/40,b=Math.sin(x*Math.PI)*y
 attr.setXYZ(i,.19+s*(.057+x*y*(s<0?1.59:1.19)),3.41-y*2.83+x*y*.13,.27*b+.045*b*Math.sin(21*y+p*3)+.04*Math.sin(y*4+p*2)*y)
 }
 attr.needsUpdate=true;g.computeVertexNormals();m.emissive.setRGB(.18+heat*.43,.022+heat*.062,.004)
 }
}}
}
