import React, {createElement as h, Suspense} from 'react'
import {create, act} from '@react-three/test-renderer'
import {Physics,RigidBody,BallCollider,CuboidCollider,useRapier} from '@react-three/rapier'
import assert from 'node:assert/strict'
globalThis.IS_REACT_ACT_ENVIRONMENT=true
let api, hits=0
const ball=React.createRef()
function Test(){
 api=useRapier()
 return h(React.Fragment,null,
   h(RigidBody,{type:'fixed',colliders:false,position:[0,-.1,0]},h(CuboidCollider,{args:[4,.1,4]})),
   h(RigidBody,{ref:ball,colliders:false,position:[0,3,0],onCollisionEnter:()=>hits++},h(BallCollider,{args:[.5]})))
}
const root=await create(h(Suspense,{fallback:null},h(Physics,{timeStep:1/60},h(Test))))
for(let i=0;i<100&&!ball.current;i++)await act(async()=>new Promise(r=>setTimeout(r,30)))
assert(ball.current)
for(let i=0;i<180;i++)api.step(1/60)
const height=ball.current.translation().y
console.log({height,hits})
await root.unmount()
assert(hits>0 && Math.abs(height-.5)<.02)
