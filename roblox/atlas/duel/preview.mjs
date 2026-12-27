import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import {writeFileSync} from 'node:fs'
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',chromiumSandbox:true,args:['--use-angle=gl','--ignore-gpu-blocklist','--enable-gpu']})
try{
const p=await b.newPage()
p.on('pageerror',console.error);p.on('console',m=>console.log(m.text().slice(0,350)))
await p.goto(pathToFileURL(process.cwd()+'/hf/index.html').href+'?quick')
let frames=process.argv[2]==='motion'?Array.from({length:150},(_,i)=>3*i):[0,21,40,55,78,85,91,108,121,143,164,174,188,210,226,253,275,304,321,334,347,370,403,441]
for(const [j,i] of frames.entries()){
 let url=await p.evaluate(i=>{draw(i/30);let c=document.createElement('canvas');c.width=360;c.height=640;c.getContext('2d').drawImage(document.querySelector('canvas'),0,0,360,640);return c.toDataURL('image/jpeg',.93)},i)
 writeFileSync('review/p'+j+'.jpg',Buffer.from(url.split(',')[1],'base64'))
}
}finally{await b.close()}
