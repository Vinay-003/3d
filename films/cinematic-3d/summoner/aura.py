"""Local music edit only. Run with python3 aura.py."""
from pathlib import Path
import numpy as np, subprocess as sp, os
os.chdir(Path(__file__).resolve().parent)
rate=48000
def decode(path):
 return np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',path,'-ar','48000','-ac','2','-f','f32le','-']),'<f4').reshape(-1,2)
song=decode('../../../audio/aura-eyes-remastered-SnapYT.App.mp3')
mix=decode('../../summoner/out/mix.wav').copy()
attack=round(4.41*rate)
gain=.33
hits=(6.5,14,33)
cue=song[attack:attack+3*rate].copy()
# Leave room in the speech band without changing the music gain between cues.
cue=np.frombuffer(sp.check_output(['ffmpeg','-v','error','-f','f32le','-ar','48000','-ac','2','-i','-','-af','equalizer=f=2200:t=q:w=0.7:g=-4','-f','f32le','-'],input=cue.tobytes()),'<f4').reshape(-1,2).copy()
cue[:96]*=np.linspace(0,1,96)[:,None]
cue[-9600:]*=np.linspace(1,0,9600)[:,None]
music=np.zeros_like(mix)
inside=np.zeros(len(mix),dtype=bool)
for hit in hits:
 i=round(hit*rate)
 music[i:i+len(cue)]=cue
 inside[i:i+len(cue)]=True
assert not music[~inside].any() and inside.sum()==9*rate
print("Music-free seconds", (~inside).sum()/rate)
mix=mix*1.55+music*gain
print('Music RMS for first second of each cue (dBFS)',[round(float(20*np.log10(np.std(music[int(t*rate):int(t*rate)+rate]*gain))),2) for t in hits])
sp.run(['ffmpeg','-y','-v','error','-i','The-Weakest-Summoner.mp4','-f','f32le','-ar','48000','-ac','2','-i','-','-map','0:v','-map','1:a','-c:v','copy','-af','volume=0.75,alimiter=limit=0.82:level=false:latency=true','-c:a','aac','-b:a','256k','-movflags','+faststart','Summoner-Aura-Checkpoints.mp4'],input=mix.tobytes(),check=True)
