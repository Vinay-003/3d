from pathlib import Path
import ast,sys,os,shutil,subprocess,hashlib, json
from PIL import Image
import requests,numpy,scipy
os.chdir(Path(__file__).resolve().parent)
v=Path('vendor')
kit=v/'antigravity-animation-skills/kit'
town=v/'roblox-in-this-town'
bridge=v/'antigravity-animated-shorts'
ai=v/'zack-style-ai-video'
skills=sorted(v.glob('*/SKILL.md'))+sorted(v.glob('*/skills/*/SKILL.md'))
if sys.argv[1:]==['list']:
 for p in skills: print(p)
 sys.exit()
assert len(skills)==26 and all(p.stat().st_size for p in skills)
assert len(list((town/'references').glob('*.md')))==11
for name in ('ffmpeg','ffprobe','node'): assert shutil.which(name),name
assert hashlib.sha256((kit/'vendor/gsap.min.js').read_bytes()).hexdigest()=='28033e449a31ebcc396e5be8b13b63152bf03094288fb5867034321927bce087'
for f in ('bridge','audio','scripts'):assert (bridge/'templates'/f).is_dir()
assert (bridge/'references/STYLE_BIBLE.md').exists()
for name in ('script_generator','keyframes','clips','audio','assemble'):
 p=ai/'scripts'/f'{name}.py'
 ast.parse(p.read_text())
def run(*a): subprocess.run(a,check=True)
Path('.runtime').mkdir(exist_ok=True)
run(sys.executable,ai/'scripts/script_generator.py','.runtime/demo','--topic','How does a hinge move?')
assert json.loads(Path('.runtime/demo/beats.json').read_text())['beats']
run(bridge/'node_modules/.bin/esbuild',bridge/'templates/bridge/Bridge.tsx','--bundle','--outfile=.runtime/bridge.js')
sys.path.insert(0,str(kit.resolve()))
import anim
anim.check_setup(True)
anim.prepare(kit.parent/'skills/low-poly/template.html',dict(lines=['Last train','Still waiting'],sign='NORTH',prev='PARK',next='LAKE',snow=True),4.8,Path('.runtime/platform'),three=True)
run('node','test.mjs')
print('26 skill entries including aliases. Local checks passed. Studio connection untested.')
print('MUAPI_API_KEY present:',bool(os.getenv('MUAPI_API_KEY')),'Colab CLI present:',bool(shutil.which('colab')))
