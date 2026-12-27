import {avatar} from './avatar.mjs'
import {names} from '../roblox/atlas/encore/cast.mjs'
import {readFileSync} from 'node:fs'
import {LuauState} from './vendor/antigravity-animated-shorts/node_modules/luau-web/src/index.js'
import assert from 'node:assert/strict'
for(const name of names.slice(0,4)){
 let p=avatar(name), meshes=0
 p.traverse(x=>{if(x.isMesh)meshes++})
 assert.equal(p.getObjectByName('armR').rotation.x,-1)
 assert.equal(p.getObjectByName('head').rotation.y,.3)
 for(let j of ['elbowL','kneeR','ankleL'])assert(p.getObjectByName(j))
 console.log(name,meshes,'meshes, mouth control',!!p.getObjectByName('mouth'))
}
const L=await LuauState.createAsync()
try{
const test=L.loadstring(`
local game, Instance, Color3, CFrame, workspace={},{},{},{},{}
local Enum={HumanoidRigType={R6="R6"}}
function Instance.new(t) assert(t=="HumanoidDescription") return {} end
function Color3.fromRGB(r,g,b) return {r,g,b} end
function CFrame.Angles(x,y,z) return x+y end
function game:GetService(s) assert(s=="Players") return self end
function game:CreateHumanoidModelFromDescriptionAsync(d,rig)
 assert(rig=="R6" and d.TorsoColor[2]==122 and d.RightArmColor==d.HeadColor)
 local joint={Rotation=1,Position=0}
 local t={["Right Shoulder"]={C0=joint},Neck={C0=joint}}
 return {FindFirstChild=function() return nil end,WaitForChild=function() return t end}
end
local create=(function()
${readFileSync(new URL('./avatar.luau',import.meta.url),'utf8')}
end)()
for i=1,4 do
 local a=create("Actor"..i)
 local t=a:WaitForChild("Torso")
 assert(a.Parent==workspace and t.Neck.C0==.3 and t["Right Shoulder"].C0==-1)
end
`,'mock',true)
await test()
console.log('R6 Luau mock passed. Studio services, model appearance and transforms unverified.')
}finally{L.destroy()}
