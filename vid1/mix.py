import numpy as np, soundfile as sf, subprocess as sp
from scipy import signal as sig
from glob import glob
rng=np.random.default_rng(28)
R=48000
def time(d):return np.arange(round(R*d))/R
def wave(t,f):return np.sin(2*np.pi*f*t)
def noise(t,lo,hi):
 x=sig.sosfilt(sig.butter(2,[lo,hi],fs=R,btype='band',output='sos'),rng.normal(size=len(t)))
 return x/x.std()
fx=np.zeros(R*60);vo=fx.copy()
def put(a,x,bus=fx):
 n=round(a*R);l=min(len(x),len(bus)-n)
 bus[n:n+l]+=x[:l]
def trim(x):
 i=np.where(abs(x)>.007)[0];return x[max(i[0]-800,0):i[-1]+1300]
def stretch(x,sr,rate,pitch):
 f=f'rubberband=tempo={rate}:pitch={pitch}:formant=shifted,aresample=48000'
 return np.frombuffer(sp.check_output(['ffmpeg','-loglevel','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-af',f,'-f','f32le','-'],input=x.astype('f').tobytes()),dtype='f').astype(float)
def stamp(t):return '0:00:%05.2f'%t
ass=open('captions.ass','w')
print('''[Script Info]
ScriptType: v4.00+
PlayResX: 720
PlayResY: 1280
WrapStyle: 2
ScaledBorderAndShadow: yes
[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Main,Noto Sans Devanagari,52,&H00FFFFFF,&H00FFFFFF,&H00110A0B,&H99000000,-1,0,0,0,100,100,0,0,1,2.8,3,2,15,15,204,1
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text''',file=ass)
for i,l in enumerate(open('lines')):
 a,b,c,words,cap=l.strip().split('|');a,b=float(a),float(b)
 cap=cap.replace('[',r'{\1c&H42F5E8&}').replace(']',r'{\1c&HFFFFFF&}').replace('/',r'\N')
 print(f'Dialogue: 0,{stamp(a)},{stamp(b)},Main,,0,0,0,,{cap}',file=ass)
 parts=[]
 for file in sorted(glob(f'v{i}-*.wav')):
  x,s=sf.read(file);parts.append(trim(x))
 gap=[.16,1.03,.52,.17,1.02,.21,.33,.68,0,.58,.57,.51][i]
 rate=max([1,.79,.86,1,.73,1,1.04,.86,.88,.88,.83,.82][i],sum(map(len,parts))/s/(b-a-gap-.12))
 pos=a+.055;pitch=.825 if c=='r' else .91 if c=='d' else .99
 for x in parts:
  z=stretch(x,s,rate,pitch)
  z=sig.sosfilt(sig.butter(2,[68,7900],fs=R,btype='band',output='sos'),z)
  z=.48*np.tanh(.28*z/np.std(z))
  if c=='d' or i==4:
   q=time(len(z)/R);z*=.91+.087*wave(q,6.5);z+=noise(q,2150,7300)*abs(z)*.17
  put(pos,z,vo)
  for delay,level in [(.049,.085),(.093,.059),(.152,.038)]:put(pos+delay,z*level,vo)
  if i==11:put(pos+.057,stretch(z,R,1,.74)*.54,vo)
  pos+=len(z)/R+gap
 print(i,round(pos-gap,3),b)
ass.close()
for start,end in [(0,26.5),(27.5,50),(56.2,59.5)]:
 t=time(end-start);env=np.minimum(1,t*2)*np.minimum(1,(end-start-t)*16)
 put(start,env*(.079*wave(t,42)+.039*wave(t,43.13)+.032*wave(t,84.24)+.013*noise(t,85,212)))
for a,b,bpm in [(8,15,60),(15,26.4,85),(30,43.45,130)]:
 for pos in np.arange(a,b,60/bpm):
  for off,vol in [(0,.203),(.151,.115)]:
   t=time(.32);put(pos+off,vol*wave(t,78-83*t)*np.exp(-17*t))
for pos in [0,27.5,56.2,43.5]:
 bell=pos==43.5;t=time(6.5 if bell else 3.3);x=0
 for j,f in enumerate([148,224,302,397,610,834,1228,1705,2490,3302] if bell else [52,72,136,201,622,927,1311,1423,2563,3617]):
  x+=.18/(1+j*.19)*np.exp(-t*(.47+j*.109 if bell else 1.5+.1*j))*(wave(t,f)+.57*wave(t,f*1.005))
 x+=.15*noise(t,700,8800)*np.exp(-t*19)+.27*wave(t,113-86*t)*np.exp(-t*6)
 put(pos,x)
 for off in [.182,.368,.552]:put(pos+off,x*.34*np.exp(-off*2))
for a,b in [(3,14.8),(15,26.5),(38,50)]:
 t=time(b-a);put(a,.018*noise(t,140,940)*(.7+.24*wave(t,.46)))
 for at in rng.uniform(a,b,int((b-a)*23)):
  t=time(.066);put(at,rng.uniform(.007,.097)*noise(t,850,8750)*np.exp(-t*rng.uniform(70,401)))
for pos in np.arange(33,43.37,.126):
 t=time(.111);put(pos+rng.uniform(0,.018),(.09*noise(t,94,299)+.061*noise(t,2200,7900)*np.exp(-110*t))*np.exp(-29*t))
for pos in [14.51,15.52,17.3,19.5,23.3,35.84,36.56,37.24,38,40.3,42,45.14,46.5]:
 t=time(.449);put(pos,(.057*noise(t,480,1980)+.015*noise(t,2100,5700))*np.sin(7*t)**2)
t=time(1.44);put(22,.05*wave(t,285-69*t+2*wave(t,5))*np.sin(t*2.18)**2)
put(23.35,.024*wave(t,611-88*t+5*wave(t,3))*np.sin(t*2.18)**2)
t=time(.51);put(55.5,(.056*noise(t,1510,5700)+.055*wave(t,1297-33*t))*np.sin(t*6.16)**2)
fx[round(26.5*R):round(27.5*R)]=0
fx[50*R:round(55.5*R)]=0
mix=.93*np.tanh(1.23*(fx+vo));mix[round(59.5*R):]=0
sf.write('mix.wav',mix,R);sf.write('dialogue.wav',vo,R)
