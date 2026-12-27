import {chromium} from './vendor/antigravity-animation-skills/kit/node_modules/playwright/index.mjs'
const dir=new URL('./.runtime/platform/',import.meta.url)
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--use-angle=gl','--ignore-gpu-blocklist','--enable-gpu','--allow-file-access-from-files']})
try{
 const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:.25})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(new URL('index.html',dir).href)
 await p.evaluate(async()=>{await document.fonts.ready;window.dispatchEvent(new CustomEvent('hf-seek',{detail:{time:4.2}}))})
 if(errors.length)throw Error(errors.join('; '))
 await p.screenshot({path:'platform.png'})
}finally{await b.close()}
