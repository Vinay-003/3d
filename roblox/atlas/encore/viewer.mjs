import {readFileSync as read,writeFileSync} from 'node:fs'
const text=f=>read(f,'utf8'),three='../node_modules/three/'
let url=f=>'data:text/javascript;base64,'+Buffer.from(f).toString('base64'),lib=url(text(three+'build/three.module.js').replaceAll('./three.core.js','three-core')),core=url(text(three+'build/three.core.js')),round=text(three+'examples/jsm/geometries/RoundedBoxGeometry.js').replace(/^import[^;]+;/,'const {BoxGeometry,Vector3}=T;').split('export {')[0],src=text('cast.mjs').replace(/^import .*$/gm,'').replaceAll('export ','')
writeFileSync('Studio.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Atlas · Encore</title>
<style>
*{box-sizing:border-box} body{margin:0;background:#0c1222;color:white;font:16px system-ui}main{display:grid;grid-template-columns:310px 1fr;height:100dvh}aside{overflow:auto;background:#131e32;padding:1.3rem}h1{font-size:22px;letter-spacing:.14em;margin:0 0 24px}h3{font-size:12px;color:#aec3d7;letter-spacing:.14em;text-transform:uppercase}button,a{font:inherit;color:white;cursor:pointer;padding:9px 13px;background:#202f48;border:none;border-radius:5px;text-decoration:none}button:hover,a:hover{background:#3c5170}.active{background:#f6c67e;color:#14192a}nav{display:grid;gap:6px;grid-template-columns:1fr 1fr}section{position:relative;overflow:hidden;background:radial-gradient(ellipse at 50% 43%,#384862,#121b30 73%)}canvas{cursor:grab;touch-action:none;display:block}footer,header{position:absolute;left:5%;right:5%;display:flex;flex-wrap:wrap;gap:9px;align-items:center}footer{bottom:4%}header{top:4%;justify-content:space-between}b{font-size:26px}small{color:#c2d3ea}a{margin-left:auto} @media(max-width:700px){main{grid-template-columns:1fr;grid-template-rows:72dvh 28dvh}aside{grid-row:2;padding:10px 15px}h1{display:none}nav{grid-template-columns:repeat(4,1fr)}button,a{font-size:14px;padding:8px}small{font-size:12px}}
</style>
<main><aside><h1>ENCORE / 24</h1></aside><section><header><b></b><small>Drag to rotate · Scroll to zoom</small></header><footer><button id="spin">Pause</button><button id="reset">Front</button><a download>Save GLB ↓</a></footer></section></main>
<script type="importmap">{"imports":{"three-core":"${core}","three":"${lib}"}}</script><script type="module">import * as T from "three";
(()=>{
${round}
${src}
let scene=new T.Scene(),renderer=new T.WebGLRenderer({antialias:true,alpha:true}),camera=new T.PerspectiveCamera(31,1,.1,120),actor,zoom=1,dist=1,spin=true,grip
let $=q=>document.querySelector(q),stage=$('section'),buttons=[]
stage.append(renderer.domElement);renderer.setPixelRatio(Math.min(devicePixelRatio,2));studio(scene)
function choose(i){
 if(actor)scene.remove(actor)
 actor=make(i);scene.add(actor)
 let bounds=new T.Box3().setFromObject(actor),size=bounds.getSize(new T.Vector3())
 actor.position.y=-bounds.getCenter(new T.Vector3()).y;actor.rotation.y=.32;zoom=1
 dist=Math.max(size.y*2.52,Math.hypot(size.x,size.z)*2.03/camera.aspect)
 $('b').textContent=names[i];$('a').href='models/'+names[i]+'.glb'
 buttons.forEach((el,k)=>el.classList.toggle('active',k===i))
}
let nav
names.forEach((name,i)=>{if(i%4===0){let h=document.createElement('h3');h.textContent=kinds[i>>2];nav=document.createElement('nav');$('aside').append(h,nav)}
 let el=document.createElement('button');el.textContent=name;el.onclick=()=>choose(i);nav.append(el);buttons.push(el)})
function resize(){renderer.setSize(stage.clientWidth,stage.clientHeight);camera.aspect=stage.clientWidth/stage.clientHeight;camera.updateProjectionMatrix();choose(Math.max(0,names.indexOf(actor?.name)))}
resize();window.onresize=resize
function play(b){spin=b;$('#spin').textContent=spin?'Pause':'Spin'}
$('#spin').onclick=()=>play(!spin);$('#reset').onclick=()=>{play(false);actor.rotation.set(0,0,0);zoom=1}
let cv=renderer.domElement
cv.onpointerdown=e=>{grip=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId);play(false)}
cv.onpointermove=e=>{if(grip){actor.rotation.y+=(e.clientX-grip[0])*.012;actor.rotation.x=Math.max(-.65,Math.min(.65,actor.rotation.x+(e.clientY-grip[1])*.007));grip=[e.clientX,e.clientY]}}
cv.onlostpointercapture=()=>grip=null
cv.onwheel=e=>{e.preventDefault();zoom=Math.min(2.3,Math.max(.6,zoom*Math.exp(-e.deltaY*.001)))}
let prev=0;renderer.setAnimationLoop(t=>{if(spin)actor.rotation.y+=Math.min(65,t-prev)*.00045;prev=t;camera.position.set(0,dist*.084/zoom,dist/zoom);camera.lookAt(0,0,0);renderer.render(scene,camera)})
})()
</script><!-- ${text(three+'LICENSE')} --></html>`)
