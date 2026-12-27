import {chromium} from '../atlas/node_modules/playwright-core/index.mjs'
import {writeFileSync} from 'node:fs'
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-angle=gl','--ignore-gpu-blocklist','--enable-gpu']})
try{
const p=await b.newPage()
p.on('pageerror',e=>console.log(e.message))
await p.goto(new URL('./hf/index.html?quick',import.meta.url).href)
await p.evaluate(()=>window.ready)
const frames=process.argv.length>2?process.argv.slice(2).map(Number):[.4,3.3,5.8,7.4,9.5,10.7,12.6,15,17,19,21,23,25,27,29,31,33,35.4,37.8,40,42,46,49,51.4,52,53,54.4,56,58.3,59.9]
for(const [i,t] of frames.entries()){
 let url=await p.evaluate(t=>{draw(t);return document.querySelector('canvas').toDataURL('image/jpeg',.92)},t)
 writeFileSync('review/p'+i+'.jpg',Buffer.from(url.split(',')[1],'base64'))
}
}finally{await b.close()}
