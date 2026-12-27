import {GLTFLoader} from '../atlas/node_modules/three/examples/jsm/loaders/GLTFLoader.js'
import {readFileSync} from 'node:fs'
const src=process.argv[2]||'../atlas/props/reactor.glb'
const buf=readFileSync(src)
let gltf=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'')
let meshes=0,skinned=0,triangles=0
gltf.scene.traverse(m=>{if(m.isMesh){meshes++;skinned+=+!!m.isSkinnedMesh;triangles+=(m.geometry.index?.count??m.geometry.attributes.position.count)/3}})
console.log({src,meshes,skinned,triangles,clips:gltf.animations.length})
if(!triangles)throw Error('Missing mesh')
