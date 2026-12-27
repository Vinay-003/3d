from pathlib import Path
import subprocess as sp,os
def execute(cmd):
 print(sp.run(cmd,shell=True,stdout=sp.PIPE,stderr=sp.STDOUT,text=True).stdout[-1300:],flush=True)
execute('ls /usr/lib64-nvidia/*json; ls /usr/lib64-nvidia/*vulkan*; ldconfig -p|grep vulkan; ls /content|head')
Path('/tmp/nv.json').write_text('{"file_format_version":"1.0.0","ICD":{"library_path":"/usr/lib64-nvidia/libGLX_nvidia.so.0","api_version":"1.3.0"}}')
os.environ['VK_ICD_FILENAMES']='/tmp/nv.json'
os.environ['LD_LIBRARY_PATH']='/usr/lib64-nvidia:'+os.getenv('LD_LIBRARY_PATH','')
execute('which vulkaninfo || (apt-get install -y -qq vulkan-tools >/tmp/apt.log 2>&1); vulkaninfo --summary 2>&1 |tail -14')
execute("""node --input-type=module <<'JS'
import {chromium} from 'playwright'
for(let angle of ['vulkan','gl','swiftshader']){
const b=await chromium.launch({args:['--use-angle='+angle,'--enable-gpu','--ignore-gpu-blocklist','--enable-unsafe-swiftshader',...(angle==='vulkan'?['--enable-features=Vulkan','--disable-vulkan-surface']:[])]})
let p=await b.newPage()
console.log(angle,await p.evaluate(()=>{let g=document.createElement('canvas').getContext('webgl2');return g&&g.getParameter(g.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)}))
await b.close()
}
JS""")
