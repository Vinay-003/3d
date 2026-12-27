import * as T from 'three'
export default function({width,height,fps,duration}){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(36,width/height,.1,100)
 const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
 r.setSize(width,height); document.body.append(r.domElement)
 scene.background=new T.Color(0x080e22)
 const tau=2*Math.PI
 function mesh(parent,g,c,lit=true){
   const m=new T.Mesh(g,lit?new T.MeshStandardMaterial({color:c,roughness:.45,metalness:.22}):new T.MeshBasicMaterial({color:c}))
   parent.add(m);return m
 }
 const sphere=(parent,s,c,lit)=>mesh(parent,new T.SphereGeometry(s,48,32),c,lit)
 const ring=(parent,s,t,c)=>mesh(parent,new T.TorusGeometry(s,t,12,128),c)
 let seed=12
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const stars=new T.BufferGeometry()
 stars.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:6000},()=>60*rand()-30),3))
 scene.add(new T.Points(stars,new T.PointsMaterial({size:.045,color:0xdbeaff})))
 scene.add(new T.HemisphereLight(0xfffaff,0x5369af,1.6))
 const key=new T.DirectionalLight(0xffdfbb,3);key.position.set(-4,7,4);scene.add(key)
 const light=new T.PointLight(0xffb553,22);scene.add(light)
 sphere(scene,.64,0xffda76,false)
 for(let i=1;i<=12;i++){
   const m=sphere(scene,.64+i*.03,0xff931e,false)
   m.material.transparent=true;m.material.opacity=.055;m.material.depthWrite=false
 }
 const system=new T.Group();scene.add(system)
 const planets=[0xf16450,0x26bfc4,0xf0ae63].map((c,i)=>{
   const a=1.25+i*.97
   ring(system,a,.012,0xc68a48).rotation.x=Math.PI/2
   const p=sphere(system,[.16,.29,.44][i],c)
   if(i===2)for(let j=0;j<4;j++)ring(p,.57+j*.055,.021,0xffce86).rotation.x=1.2
   return p
 })
 const moon=sphere(planets[1],.085,0xfef8dc)
 return frame=>{
   const u=frame/fps/duration
   planets.forEach((p,i)=>{
     const a=tau*(i===0?2:i===1?1:.5)*u+i*2.4, radius=1.25+i*.97
     p.position.set(radius*Math.cos(a),0,radius*Math.sin(a))
   })
   moon.position.set(.47*Math.cos(20*u),.18*Math.sin(20*u),.46*Math.sin(20*u))
   const s=Math.min(1,u*2),dist=(12-2*s)*Math.max(1,1.26/cam.aspect)
   if(u<.5){
     cam.position.set(Math.sin(u)*dist,dist*(.76-u*.7),Math.cos(u)*dist);cam.lookAt(0,0,0)
   }else{
     const p=planets[2].position
     cam.position.copy(p).add(new T.Vector3(1.6-u,1.5,4.8-u))
     cam.lookAt(p)
   }
   r.render(scene,cam)
 }
}
