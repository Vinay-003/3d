import {Vector3} from 'three'
import {hall} from './hall.js'
export default function build({scene}){
 hall(scene)
 return {seconds:2,at(){},camera(t){return {eye:t<1?new Vector3(3,1.55,7):new Vector3(-3,.52,4),look:new Vector3(0,1.8,-2),fov:50,blur:0}}}
}
