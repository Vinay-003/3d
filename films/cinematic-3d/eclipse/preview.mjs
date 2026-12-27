import {chromium} from '../../../roblox/atlas/node_modules/playwright-core/index.mjs'
import {writeFileSync} from 'node:fs'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--use-angle=gl','--ignore-gpu-blocklist','--enable-gpu']})
try{
const p=await browser.newPage()
p.on('pageerror',console.error)
await p.goto(new URL('out/web/index.html?quick',import.meta.url).href)
await p.evaluate(()=>window.ready)
for(const i of [0,2,4,6,8]){
const url=await p.evaluate(t=>{window.draw(t);return document.querySelector('canvas').toDataURL()},i)
writeFileSync('out/'+i+'.png',Buffer.from(url.split(',')[1],'base64'))
}
}finally{await browser.close()}
