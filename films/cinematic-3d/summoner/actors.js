import {human as actor} from './hero.js'
import {giant} from './stone.js'
export {dragon} from './drake.js'
export const block=false
export function human(role){
 if(role==='giant')return giant()
 let p=actor(role==='sister'?'hero':role)
 if(role==='sister')p.traverse(m=>{if(m.material?.color&&m.material.color.b>m.material.color.r*1.1){m.material=m.material.clone();m.material.color.set(0xbc4ca1)}})
 const h=p.getObjectByName('head')
 h.position.y=1.85;h.scale.setScalar(1.32)
 for(const n of ['heroHairCrown','rivalHairBase']){const m=h.getObjectByName(n);if(m){m.position.y+=.09;m.position.z-=.082}}
 h.traverse(m=>{
 if(m.name==='heroHood'){m.rotation.set(-.25,2.38,0);m.position.z=-.174}
 if(m.name==='heroHoodRim')m.visible=false
 if(/^(eye|lash|brow)[LR]$/.test(m.name))m.position.z=.287
 if(m.name==='mouth')m.position.z=.29
 if(role==='rival'&&m.name.toLowerCase().includes('hair'))m.position.z-=.115
 })
 return p
}
