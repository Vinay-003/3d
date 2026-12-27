import os,subprocess as sp,pathlib
P=pathlib.Path
P('/tmp/10_nvidia.json').write_text('{"file_format_version":"1.0.0","ICD":{"library_path":"libEGL_nvidia.so.0"}}')
P('/tmp/atlas_icd.json').write_text('{"file_format_version":"1.0.0","ICD":{"library_path":"libGLX_nvidia.so.0","api_version":"1.3.0"}}')
os.environ.update(__EGL_VENDOR_LIBRARY_FILENAMES='/tmp/10_nvidia.json',__GLX_VENDOR_LIBRARY_NAME='nvidia',VK_ICD_FILENAMES='/tmp/atlas_icd.json',LD_LIBRARY_PATH='/usr/lib64-nvidia:/usr/local/lib:/usr/lib/x86_64-linux-gnu')
script="""
import {chromium} from 'playwright'
import {writeFileSync,mkdirSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
const b=await chromium.launch({args:['--use-angle=vulkan','--enable-features=Vulkan','--disable-vulkan-surface','--enable-gpu','--ignore-gpu-blocklist']})
try{
let p=await b.newPage()
let errors=[];p.on("pageerror",e=>errors.push(e.message))
p.on('pageerror',e=>console.log(e.message))
let gpu=await p.evaluate(()=>{let g=document.createElement('canvas').getContext('webgl2');return g&&g.getParameter(g.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)})
console.log('RENDERER',gpu)
if(!gpu||!gpu.includes('NVIDIA'))throw Error('hardware GPU required')
await p.goto(pathToFileURL(process.cwd()+'/index.html').href)
await p.evaluate(()=>window.ready)
mkdirSync('out',{recursive:true})
let start=Date.now()
for(let i=0;i<COUNT;i++){
 let img=await p.evaluate(i=>{draw(i/30);return document.querySelector('canvas').toDataURL('image/jpeg',.965)},i)
 if(errors.length)throw Error(errors.join(", "))
 writeFileSync('out/'+i+'.jpg',Buffer.from(img.split(',')[1],'base64'))
}
console.log('frames',COUNT,'ms',Date.now()-start)
}finally{await b.close()}
"""
def render(n):
 print(sp.run(['node','--input-type=module'],input=script.replace('COUNT',str(n)),text=True,check=True,stdout=sp.PIPE).stdout,flush=True)
 sp.run(['ffmpeg','-v','error','-y','-framerate','30','-i','out/%d.jpg','-frames:v',str(n),'-pix_fmt','yuv420p','-c:v','libx264','-preset','veryfast','-crf','17','-threads','4','test.mp4'],check=True)
