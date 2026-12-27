import {chromium} from '../../roblox/atlas/node_modules/playwright-core/index.mjs'
import {writeFileSync} from 'node:fs'
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-angle=gl','--ignore-gpu-blocklist','--enable-gpu']})
try{
const p=await b.newPage()
p.on('pageerror',e=>console.log(e.message))
p.on("console",m=>{if(m.type()==="error")console.error(m.text().slice(-300))})
await p.goto(new URL('./out/'+process.argv[2]+'/index.html?quick',import.meta.url).href)
await p.evaluate(()=>window.ready)
const frames=process.argv.length>3?process.argv.slice(3).map(Number):[1,3,4.9,7,9.7,12,15,17.4,20,22.5,24.9,26.6,29,31.6,32.8,33.5,35.1,37,38.9,40.8,42,44,45.9,47.8]
for(const [i,t] of frames.entries()){
 let url=await p.evaluate(t=>{draw(t);return document.querySelector('canvas').toDataURL('image/jpeg',.92)},t)
 writeFileSync('review/'+process.argv[2]+i+'.jpg',Buffer.from(url.split(',')[1],'base64'))
}
}finally{await b.close()}
