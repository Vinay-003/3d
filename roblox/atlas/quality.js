renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFShadowMap
const key=scene.children.find(x=>x.isDirectionalLight)
key.castShadow=true
scene.add(key.target)
key.shadow.mapSize.set(1536,1536)
key.shadow.bias=-.00025
key.shadow.normalBias=.012
Object.assign(key.shadow.camera,{left:-10,right:10,bottom:-10,top:10,near:1,far:65})
key.shadow.camera.updateProjectionMatrix()
scene.traverse(m=>{
 if(m.isMesh && m.material.isMeshStandardMaterial){
  m.receiveShadow=true
  m.castShadow=!!(m.parent!==scene && !m.material.emissive.getHex())
 }
})
shade.visible=false
const samples=10
let last=-1
return function draw(time){
 const i=Math.min(449,Math.max(0,Math.round(time*fps)))
 if(i===last)return
 renderer.setRenderTarget(acc);renderer.setClearColor(0,0);renderer.clear()
 let state
 const start=[345,285,210,135,75,0].find(x=>x<=i)
 for(let j=1;j<=samples;j++){
  state=pose(Math.max(start,i+((j-.5)/samples-.5)*.55))
  const x=hal(j,2),y=hal(j,3),z=hal(j,5),radius=Math.sqrt(x)*Math.min(.045,cam.position.distanceTo(focus)*.004)
  key.target.position.copy(focus)
  key.position.set(.59+(y-.5)*.044,.74,.31+(z-.5)*.044).normalize().multiplyScalar(32).add(focus)
  cam.translateX(Math.cos(y*2*PI)*radius);cam.translateY(Math.sin(y*2*PI)*radius)
  cam.lookAt(focus);cam.setViewOffset(w,h,x-.5,y-.5,w,h);cam.updateMatrixWorld(true)
  ap.w=1/samples;comp.render(1/fps)
 }
 cam.clearViewOffset();fin.render(1/fps);composite(state)
 last=i
}
}
const draw=setup({width:1080,height:1920,fps:30})
window.__hf=window.__hf||{};window.__hf.buildReady=window.__hf.buildReady||{}
window.__hf.buildReady.film=Promise.resolve().then(()=>draw(0))
window.addEventListener('hf-seek',e=>draw(e.detail.time))
