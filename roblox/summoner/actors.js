import {make} from '../atlas/encore/cast.mjs'
export const block=true
export const human=role=>make(({hero:'Kavi',sister:'Lumen',teacher:'Thor',rival:'Rook',giant:'Bastion'})[role])
export function dragon(){
 const o=make('Abyss'),get=n=>o.getObjectByName(n)
 o.userData.animate=(t,bow,roar)=>{
 get('chest').rotation.x=.32*bow-.13*roar+.026*Math.sin(t*3)
 get('chest').position.y=1.47-.8*bow
 get('neck').rotation.x=.71*bow-.3*roar
 get('head').rotation.x=.11+.34*bow
 get('jaw').rotation.x=.085+.62*roar
 for(let [s,k] of [[-1,'L'],[1,'R']]){
 get('wing'+k).rotation.set(.12+.1*Math.sin(t*3),s*(.33+.87*bow),s*(.12*Math.sin(t*3.6)-.46*bow+.21*roar))
 }
 }
 return o
}
