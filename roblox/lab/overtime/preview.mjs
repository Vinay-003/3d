import {homedir} from 'node:os'
import {mkdirSync} from 'node:fs'
const {chromium}=await import(homedir()+'/.local/share/code-3d-film/node_modules/playwright-core/index.mjs')
mkdirSync('review',{recursive:true})
import {pathToFileURL} from 'node:url'
import {writeFileSync} from 'node:fs'
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',chromiumSandbox:false,args:['--use-angle=gl','--ignore-gpu-blocklist','--enable-gpu']})
try{
const p=await b.newPage()
p.on('pageerror',console.error);p.on('console',m=>console.log(m.text().slice(0,350)))
await p.goto(pathToFileURL(process.cwd()+'/hf/index.html').href+'?quick')
let frames=process.argv.length>2?process.argv.slice(2).map(Number):[0,19,63,86,96,135,162,191,216,250,275,286,322,362,389,396,420,438,459,498,546,565,581,599]
for(const [j,i] of frames.entries()){
 let url=await p.evaluate(i=>{draw(i/30);let c=document.createElement('canvas');c.width=360;c.height=640;c.getContext('2d').drawImage(document.querySelector('canvas'),0,0,360,640);return c.toDataURL('image/jpeg',.93)},i)
 writeFileSync('review/p'+j+'.jpg',Buffer.from(url.split(',')[1],'base64'))
}
}finally{await b.close()}
