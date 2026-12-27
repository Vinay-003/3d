import {readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs'
const read=f=>readFileSync(f,'utf8'),sky='../../voxel-song-video/templates/sky/'
mkdirSync('hf',{recursive:true});mkdirSync('review',{recursive:true})
copyFileSync(sky+'assets/vox.js','hf/vox.js')
const round=read('../node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js').replace(/^import[^;]+;/,'const {BoxGeometry,Vector3}=T;').split('export {')[0]
const actors=read('../encore/cast.mjs').replace(/^import .*$/gm,'').replaceAll('export ','')
const source=read(sky+'film.js')
const passes=source.slice(source.indexOf('const acc=new THREE.WebGLRenderTarget'),source.indexOf('const NS=+')).replace('aoRadius:1.4','aoRadius:.62').replace('intensity:1.5,mipmapBlur','intensity:.78,mipmapBlur')
const engine=read('../quality.js').replace('[345,285,210,135,75,0]','[415,363,318,264,216,165,132,81,42,0]').replace('shade.visible=false','').replace('const samples=10','const samples=location.search.includes("quick")?2:10')
writeFileSync('hf/app.js',`const {THREE:T,PP,N8AOPostPass}=VOX, THREE=T;
${round}
${actors}
${read('storm.js')}
${passes}
${engine}`)
writeFileSync('hf/index.html',read('../composition.html').replace('First Light','Storm Circuit'))
