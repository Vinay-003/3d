import {chromium} from 'playwright-core'
import {readFileSync,writeFileSync} from 'node:fs'
import {names} from './cast.mjs'
const mode=process.argv[2]||'cast',browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',chromiumSandbox:true,args:['--enable-unsafe-swiftshader']})
try{
const p=await browser.newPage();p.on('console',m=>console.log(m.text()));p.on('pageerror',console.error)
await p.route('**/*',r=>{
let u=new URL(r.request().url()),f=u.pathname.slice(1)
if(u.origin!=='http://film.local'||f.includes('..'))return r.abort()
if(!f)return r.fulfill({contentType:'text/html',body:'<script type="importmap">{"imports":{"three":"/build/three.module.js","three/addons/":"/examples/jsm/"}}</script>'})
if(/^(build|examples)\//.test(f))f='../node_modules/three/'+f
return r.fulfill({body:readFileSync(f),contentType:'text/javascript'})})
await p.goto('http://film.local')
const save=async (f,b)=>writeFileSync(f,Buffer.from(b.split(',')[1],'base64'))
if(mode==='cast'){
await p.evaluate(async()=>{const T=await import('three'),{make,studio}=await import('/cast.mjs'),{GLTFExporter}=await import('three/addons/exporters/GLTFExporter.js')
let scene=new T.Scene(),r=new T.WebGLRenderer({antialias:true}),cam=new T.PerspectiveCamera(26,1,.1,100)
r.setSize(840,840);studio(scene)
window.take=async i=>{
 let actor=make(i);scene.add(actor);actor.rotation.y=i>=20?-.36:.35
 let bounds=new T.Box3().setFromObject(actor),mid=bounds.getCenter(new T.Vector3()),size=bounds.getSize(new T.Vector3())
 let h=Math.max(size.y,size.x*.97)
 cam.position.set(0,mid.y+h*.301,h*(i>=12&&i<16?2.94:2.73));cam.lookAt(0,mid.y,0)
 scene.background=new T.Color(0x192538)
 let plane=new T.Mesh(new T.PlaneGeometry(60,60),new T.MeshStandardMaterial({color:0x24344f}));plane.rotation.x=-Math.PI/2;plane.position.y=-.03;scene.add(plane)
 let shadow=new T.Mesh(new T.CircleGeometry(1,48),new T.MeshBasicMaterial({color:0x182136}));shadow.rotation.x=-Math.PI/2;shadow.scale.set(h*.307,h*.186,1);shadow.position.y=-.02;scene.add(shadow)
 r.render(scene,cam);let png=r.domElement.toDataURL();scene.remove(actor,plane,shadow);actor.rotation.y=0
 let glb=await new GLTFExporter().parseAsync(actor,{binary:true})
 return [png,await new Promise(res=>{let reader=new FileReader;reader.onload=()=>res(reader.result);reader.readAsDataURL(new Blob([glb]))})]
}
})
for(let i=0;i<24;i++){let [a,b]=await p.evaluate(i=>take(i),i);await save('portraits/'+names[i]+'.png',a);await save('models/'+names[i]+'.glb',b);console.log(names[i])}
}else{
let w=+(process.argv[3]||360)
await p.evaluate(async w=>{window.draw=await(await import('/film.mjs')).default({width:w,height:w*16/9,fps:30,duration:15})},w)
let frames=mode==='proof'?[0,44,74,75,102,134,135,169,209,210,251,284,285,296,320,344,345,386,423,449,0]:Array.from({length:450},(_,i)=>i)
let first
for(let i of frames){let uri=await p.evaluate(i=>draw(i),i);if(i===0){if(first&&first!==uri)throw Error('frame drift');first=uri}
 await save((mode==='proof'?'review/':'frames/')+i+'.jpg',uri);if(i%30===0)console.log(i,new Date().toISOString())}
}
}finally{await browser.close()}
