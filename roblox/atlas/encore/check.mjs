import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
let browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',chromiumSandbox:true,args:['--enable-unsafe-swiftshader']})
try{
let p=await browser.newPage({viewport:{width:860,height:740}});p.on('pageerror',e=>console.error(e))
await p.goto(pathToFileURL(process.cwd()+'/Studio.html').href)
await p.getByText('Solstice',{exact:true}).click({timeout:3000});await p.locator('#spin').click()
await p.screenshot({path:'review/studio.png'})
console.log(await p.locator('b').innerText(),await p.locator('a').getAttribute('href'))
}finally{await browser.close()}
