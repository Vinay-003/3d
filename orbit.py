import json, math, subprocess, tempfile, os
from pathlib import Path
os.chdir(Path(__file__).resolve().parent)
def run(*args):
    subprocess.run(args,check=True,stdout=subprocess.DEVNULL)
run('sculta','eval','plate.pipe','-o','plate.glb')
with tempfile.TemporaryDirectory() as d:
    cam=Path(d)/'camera.json'
    for i in range(144):
        a=math.tau*i/144
        cam.write_text(json.dumps(dict(eye=[7*math.cos(a),7*math.sin(a),6+2*math.sin(a)],target=[0,0,0],up=[0,0,1],width=1280,height=720,ortho_height=5.5)))
        run('sculta','render','plate.pipe','--camera',cam,'-o',f'{d}/{i:03}.png')
    run('ffmpeg','-loglevel','error','-y','-framerate','24','-i',d+'/%03d.png','-c:v','libx264','-pix_fmt','yuv420p','-movflags','+faststart','orbit.mp4')
