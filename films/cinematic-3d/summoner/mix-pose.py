"""Run from the cinematic episode. All times are in seconds."""
from pathlib import Path
import numpy as np, subprocess as sp, os, sys
os.chdir(Path(__file__).resolve().parent)
F=48000
def decode(path):
 return np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',path,'-ar','48000','-ac','2','-f','f32le','-']),'<f4').reshape(-1,2)
def filter_audio(x,chain):
 return np.frombuffer(sp.check_output(['ffmpeg','-v','error','-f','f32le','-ar','48000','-ac','2','-i','-','-af',chain,'-f','f32le','-'],input=x.astype('<f4').tobytes()),'<f4').reshape(-1,2).copy()
orig=decode('../../summoner/out/mix.wav')
fx=decode('../../summoner/private/fx.wav')
def idx(t):return round(F*t)
def place(x,start,clip,fadein,fadeout):
 y=clip.copy()
 y[:idx(fadein)]*=np.linspace(0,1,idx(fadein))[:,None]
 y[-idx(fadeout):]*=np.linspace(1,0,idx(fadeout))[:,None]
 x[idx(start):idx(start)+len(y)]+=y
base=np.zeros((54*F,2),np.float32)
for a,b,delay in [(0,7.8,0),(7.8,15.6,3),(15.6,48,6)]:
 place(base,a+delay,orig[idx(a):idx(b)],.035,.055)
for start,offset in [(7.8,.24),(18.6,3.32)]:
 place(base,start,fx[idx(offset):idx(offset+2.91)]*.23,.08,.8)
song=decode('../../../audio/aura-eyes-remastered-SnapYT.App.mp3')
# First rendered flash frames. Four 1.42857 s cycles for the first two.
hits=(169/30,491/30,39)
n=idx(40/7)
dry=filter_audio(song[idx(4.41):idx(4.41)+15*F],'equalizer=f=2200:t=q:w=0.7:g=-4')
dry[:96]*=np.linspace(0,1,96)[:,None]
cue=dry[:n].copy()
# Keep the last beat intact and release into filtered room reflections.
cue[-idx(.105):]*=np.cos(np.linspace(0,np.pi/2,idx(.105)))[:,None]**2
wet=filter_audio(cue,'highpass=f=105,lowpass=f=5000')
reflections=np.zeros_like(dry)
cue=np.pad(cue,((0,idx(.40)),(0,0)))
for i in range(21):
 lag=idx(.042+.021*i+.002*np.sin(i))
 end=min(len(cue),lag+n)
 reflections[lag:end]+=.073*np.exp(-i/10)*wet[:end-lag,::(-1)**i]
cue+=reflections[:len(cue)]
cue[-idx(.18):]*=np.linspace(1,0,idx(.18))[:,None]
music=np.zeros_like(base)
for t in hits[:2]:
 music[idx(t):idx(t)+len(cue)]=cue
music[idx(39):]=dry+reflections
music*=.33
assert not any(music[a:b].any() for a,b in [(0,idx(hits[0])),(idx(hits[0])+len(cue),idx(hits[1])),(idx(hits[1])+len(cue),idx(39))])
print("Cue dBFS", [20*np.log10(music[idx(t):idx(t)+F].std()) for t in hits])
print("Final second music RMS",music[-F:].std())
effects_gain=np.interp(np.arange(len(base))/F,[38.92,39,41.5,42.2,45.5,45.7,54],[1,.44,.44,.86,1,1.27,1.27])
track=base*1.55*effects_gain[:,None]+music
audio=filter_audio(track,'volume=0.75,alimiter=limit=0.82:level=false:latency=true')
sp.run(['ffmpeg','-y','-v','error','-i','Summoner-Holds-Clean.mp4','-f','f32le','-ar','48000','-ac','2','-i','-','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','256k','-movflags','+faststart','Summoner-Reveal-Sync.mp4'],input=audio.tobytes(),check=True)
