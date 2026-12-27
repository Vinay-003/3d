import {createRequire} from 'node:module'
import {homedir} from 'node:os'
import {resolve,dirname,extname,join,basename} from 'node:path'
import {readFileSync,writeFileSync,mkdtempSync,rmSync,existsSync,renameSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
const home=join(homedir(),'.local/share/code-3d-film')
const {chromium}=createRequire(home+'/package.json')('playwright-core')
const [src,out,w='1280',h='720',f='24',d='6',mode='film']=process.argv.slice(2)
const [width,height,fps,duration]=[w,h,f,d].map(Number), n=Math.round(fps*duration)
if(!src||!out||![width,height,fps].every(x=>Number.isInteger(x)&&x>0)||width%2||height%2||!Number.isFinite(n)||n<1||!['film','proof'].includes(mode)||existsSync(out)) throw Error('Use scene.mjs NEW_OUTPUT width height fps seconds [film|proof]')
const tmp=mkdtempSync(join(dirname(resolve(out)),'.frames-'))
const scene=readFileSync(src,'utf8')
let browser
try {
 browser=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--enable-unsafe-swiftshader'],chromiumSandbox:true})
 const page=await browser.newPage({viewport:{width,height},serviceWorkers:'block'})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error') errors.push(m.text())})
 await page.route('**/*',async route=>{
   const u=new URL(route.request().url()), p=u.pathname
   if(u.origin!=='http://film.local')return route.abort()
   if(p==='/')return route.fulfill({contentType:'text/html',body:'<style>body{margin:0;overflow:hidden}</style><script type="importmap">{"imports":{"three":"/build/three.module.js","three/addons/":"/examples/jsm/"}}</script>'})
   if(p==='/scene.mjs')return route.fulfill({contentType:'text/javascript',body:scene})
   if(/^\/(build|examples\/jsm)\/[\w./-]+\.js$/.test(p)&&!p.includes('..'))return route.fulfill({path:home+'/node_modules/three'+p})
   if(/^\/[\w-]+\.glb$/.test(p))return route.fulfill({path:dirname(resolve(src))+p})
   return route.abort()
 })
 await page.goto('http://film.local/')
 await page.evaluate(async meta=>{window.draw=await (await import('/scene.mjs')).default(meta)}, {width,height,fps,duration})
 const capture=i=>page.evaluate(async i=>{await window.draw(i)},i)
 const proof=mode==='proof'
 const indices=proof?[0,2.9,5,10,13,17,21,25,28,33,34.6,35.5,40,43.5,47,49,52,54,56,59].map(x=>Math.floor(x*fps)):Array.from({length:n},(_,i)=>i)
 for(const [j,i] of indices.entries()){
   if(j%36===0)console.log(j,Date.now());await capture(i+504)
   if(errors.length)throw Error(errors.join('\n'))
   await page.screenshot({path:join(tmp,j+'.png')})
 }
 if(proof){
   await capture(0)
   if(!(await page.screenshot()).equals(readFileSync(join(tmp,'0.png'))))throw Error('Frame zero changed after seeking')
 }
 const result=join(tmp,proof?'sheet.png':'film.mp4')
 execFileSync('ffmpeg',['-v','error','-framerate',f,'-i',tmp+'/%d.png',...proof?['-vf','scale=180:320,tile=5x4','-frames:v','1']:['-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-movflags','+faststart'],result])
 if(!proof){
   const info=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-of','json',result])).streams[0]
   if(+info.nb_frames!==n||info.width!==width||info.height!==height||Math.abs(+info.duration-n/fps)>.001)throw Error('Video metadata mismatch')
   console.log(info.width,info.height,info.avg_frame_rate,info.nb_frames,info.duration)
 }
 renameSync(result,out)
}finally{await browser?.close();rmSync(tmp,{recursive:true,force:true})}
