import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',chromiumSandbox:true,args:['--use-angle=gl','--ignore-gpu-blocklist','--enable-gpu']})
try{
await import("node:fs").then(fs=>fs.mkdirSync("review",{recursive:true}))
let p=await b.newPage({viewport:{width:1080,height:1920}})
p.on('pageerror',console.error);p.on('console',m=>console.log(m.text().slice(0,450)))
await p.goto(pathToFileURL(process.cwd()+'/hf/index.html').href)
for(let i of [301,320,343,403,422,449]){
 let start=Date.now()
 await p.evaluate(i=>draw(i/30),i)
 await p.screenshot({path:'review/quality'+i+'.png'})
 console.log(i,Date.now()-start)
}
}finally{await b.close()}
