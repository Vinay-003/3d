import {readFileSync,writeFileSync,copyFileSync,mkdirSync} from 'node:fs'
const read=f=>readFileSync(f,'utf8'), sky='../../voxel-song-video/templates/sky/'
mkdirSync('hf',{recursive:true})
copyFileSync(sky+'assets/vox.js','hf/vox.js')
const round=read('../node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js').replace(/^import[^;]+;/,'const {BoxGeometry,Vector3}=T;').split('export {')[0]
const actors=read('cast.mjs').replace(/^import .*$/gm,'').replaceAll('export ','')
const film=read('film.mjs').replace(/^import .*$/gm,'').replace('export default function','function setup')
 .replace('antialias:true','antialias:false').replace('document.body.append(r.domElement)','')
 .replace("let ctx=canvas.getContext('2d')","document.querySelector('#root').append(canvas);let ctx=canvas.getContext('2d')")
 .replace('gl_FragColor=vec4(c,1.)','gl_FragColor=vec4(pow(c,vec3(2.2)),1.)')
 .replace('return frame=>{','let focus=new V();function pose(frame){')
 .replace('cam.lookAt(a,b,c)','focus.set(a,b,c);cam.lookAt(focus)')
 .replace('r.render(scene,cam);ctx.globalCompositeOperation', 'return {burst,frame}}\nfunction composite({burst,frame}){ctx.globalCompositeOperation')
 .split("return canvas.toDataURL")[0]
// Reuse the supplied floating point accumulation passes, N8AO and lens finishing chain.
const source=read(sky+'film.js')
if (!film.includes("function composite") || !film.includes("function pose") || !source.includes("const NS=+") || !source.includes("const acc=new THREE.WebGLRenderTarget")) throw Error("Atlas or Sky renderer changed. Check the adapter before rendering.")
const passes=source.slice(source.indexOf('const acc=new THREE.WebGLRenderTarget'),source.indexOf('const NS=+'))
 .replace('aoRadius:1.4','aoRadius:.73').replace('intensity:1.5,mipmapBlur','intensity:.82,mipmapBlur')
writeFileSync('hf/app.js',`const {THREE:T,PP,N8AOPostPass}=VOX, THREE=T;
${round}
${actors}
${film}
}
const renderer=r
${passes}
${read('../quality.js')}
`)
writeFileSync('hf/index.html',read('../composition.html'))
