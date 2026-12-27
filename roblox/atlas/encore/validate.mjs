import{readFileSync,writeFileSync}from'node:fs'
import{GLTFLoader}from'three/addons/loaders/GLTFLoader.js'
import{Box3,Vector3}from'three'
import{names,make}from'./cast.mjs'
let records=[]
for(let [i,name]of names.entries()){
let buf=readFileSync('models/'+name+'.glb'),{scene}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'')
let sculta=0,parts=0,rig=[],tris=0
scene.traverse(m=>{if(m.isMesh){if(m.name.startsWith('Sculta_'))sculta++;parts++;tris+=(m.geometry.index?.count??m.geometry.attributes.position.count)/3}else if(m.name)rig.push(m.name)})
let extent=new Box3().setFromObject(scene).getSize(new Vector3())
if(!sculta||!parts||!extent.toArray().every(x=>isFinite(x)&&x>0)||!(i>=12&&i<=15?['head','jaw','wingR','tail']:['hips','chest','head','handL','kneeR']).every(n=>rig.includes(n)))throw Error(name)
records.push({name,...make(i).userData,file:'models/'+name+'.glb',parts,sculta,triangles:Math.round(tris),extent:extent.toArray(),rig:[...new Set(rig)]})
}
writeFileSync('catalog.json',JSON.stringify(records,null,2))
console.log(records.length,'models passed',records.map(m=>m.parts))
