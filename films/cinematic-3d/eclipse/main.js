import * as T from 'three'
import build from './shot.js'
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
const preview=location.search.includes('quick')
r.setSize(preview?640:1920,preview?360:1080)
document.body.appendChild(r.domElement)
const scene=new T.Scene(),cam=new T.PerspectiveCamera(39,16/9,.04,300)
window.ready=Promise.resolve(build({scene})).then(shot=>{
 window.draw=t=>{
 t=t%shot.seconds
 const c=shot.camera(t);cam.position.copy(c.eye);cam.lookAt(c.look);cam.fov=c.fov;cam.updateProjectionMatrix()
 shot.at(t);r.render(scene,cam)
 }
 window.draw(0)
})
