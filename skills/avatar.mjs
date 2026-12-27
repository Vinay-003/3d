import {make} from '../roblox/atlas/encore/cast.mjs'
export function avatar(name='Kavi'){
 const actor=make(name)
 actor.getObjectByName('armR').rotation.x=-1
 actor.getObjectByName('head').rotation.y=.3
 return actor
}
