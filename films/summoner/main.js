import * as T from 'three'
import build from './court.js'
const quick=location.search.includes('quick'),w=quick?324:1080,h=w*16/9
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
r.setSize(w,h);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap
const scene=new T.Scene(),cam=new T.PerspectiveCamera(37,9/16,.07,180)
const canvas=document.querySelector('canvas');canvas.width=w;canvas.height=h
const c=canvas.getContext('2d');c.scale(w/1080,w/1080)
let seed=129;Math.random=()=> (seed=seed*16807%2147483647)/2147483647
const shot=build({scene})
const lines=[[0,'In this town,'],[1.23,'your summon'],[2.55,'decides your rank.'],[4.2,'My sister'],[5.1,'called up a'],[5.9,'stone giant.'],[7.9,'They gave her'],[8.91,'a silver badge.'],[10.75,''],[11.08,'Then the head boy'],[12.8,'summoned the last'],[14.15,'black dragon.'],[15.97,'Even the teachers'],[17.25,'stepped back.'],[19.17,'I stepped into'],[20.57,'the circle.'],[22,'And I summoned…'],[23.92,'a chair.'],[25.52,'The whole academy'],[26.9,'laughed.'],[28.1,'Until the dragon'],[29.46,'asked me to sit.'],[31.12,''],[39.65,'Our teacher'],[40.58,'took off his badge.'],[43,'And whispered…'],[44.78,''],[45.1,'“Your Majesty.”'],[47.55,'']]
window.draw=t=>{
 shot.at(t);const v=shot.camera(t);cam.position.copy(v.eye);cam.lookAt(v.look);cam.fov=v.fov;cam.updateProjectionMatrix();r.render(scene,cam)
 c.drawImage(r.domElement,0,0,1080,1920)
 const g=c.createRadialGradient(540,856,385,540,856,1150)
 g.addColorStop(0,'#100c2900');g.addColorStop(1,'#07051ca6');c.fillStyle=g;c.fillRect(0,0,1080,1920)
 let [n,s]=lines.filter(e=>t>=e[0]).at(-1)
 c.textAlign='center';c.font='80px Hall';c.strokeStyle='#11091d';c.lineWidth=15;c.lineJoin='round'
 let y=1420+15*Math.exp(-30*(t-n))
 c.strokeText(s,525,y,920);c.fillStyle=/dragon|chair|rank|giant|Majesty|silver/.test(s)?'#ffdb69':'#fff9ee';c.fillText(s,525,y,920)
 for(let a of [5.63,13.35,23.92,33])if(t>=a&&t<a+.5){c.fillStyle='rgba(255,230,155,'+Math.exp(-14*(t-a))*(a===33?.85:.48)+')';c.fillRect(0,0,1080,1920)}
}
window.ready=document.fonts.load('80px Hall').then(()=>window.draw(0))
