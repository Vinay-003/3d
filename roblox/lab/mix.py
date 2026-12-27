import wave,numpy as np,glob
F=48000
rng=np.random.default_rng(68)
N=4*F
a=np.zeros((N,2))
with wave.open(glob.glob('music-4s-*.wav')[0]) as f:
 assert f.getframerate()==F
 raw=np.frombuffer(f.readframes(f.getnframes()),'<i2').astype(float).reshape(-1,2)/32768
def put(t,y,vol=1,pan=0):
 i=round(t*F);n=min(len(y),N-i)
 if y.ndim==1:y=np.column_stack([y,y])
 a[i:i+n]+=y[:n]*vol*np.array([1-pan*.55,1+pan*.55])
def sample(start,end,t,vol,rate=1,pan=0):
 x=raw[round(start*F):round(end*F)]
 u=np.arange(0,len(x)-1,abs(rate))
 y=np.stack([np.interp(u,np.arange(len(x)),s) for s in x.T],axis=1)
 if rate<0:y=y[::-1]
 y*=np.clip(np.minimum(np.arange(len(y)),np.arange(len(y))[::-1])/340,0,1)[:,None]
 put(t,y,vol,pan)
def rumble(t,d,f1,f2,amp,pan=0,noise=0,atk=.007):
 x=np.arange(round(F*d))/F
 if noise:
  y=np.fft.rfftfreq(len(x),1/F)
  v=np.fft.irfft(np.fft.rfft(rng.normal(size=len(x)))*np.exp(-(y/f2)**2)*(1-np.exp(-(y/f1)**2)),len(x))
  v/=np.std(v)
 else:v=np.sin(2*np.pi*(x*f1+(f2-f1)*x*x/(2*d)))
 put(t,v*np.minimum(x/atk,1)*(1-x/d)**2,amp,pan)
# Rain and servos
rumble(0,6,230,4100,.016,noise=1)
sample(1.13,2.66,0,1.1,.94,-.5)
for j in range(6):
 sample(.56,.76,.125+.163*j,.149,1.22+.052*j,-.47)
rumble(.12,1.55,64,569,.117,-.34,atk=.95)
sample(.24,.61,1.143,.71,-1.37,-.12)
a[int(1.442*F):int(46/30*F)]*=.035
sample(.096,.53,46/30,1.11,.95)
rumble(46/30,.233,143,32,.82)
rumble(46/30,.097,751,8222,.223,noise=1)
for j in [447,811,1372,2692]:rumble(46/30,.31,j,j*.864,.058)
a[int(1.71*F):int(56/30*F)]*=np.linspace(1,.055,int(56/30*F)-int(1.71*F))[:,None]
sample(.1,.624,56/30,.93,.68,.41)
rumble(56/30,.75,84,23,.469,.23)
sample(.54,2.61,70/30,1.42,1.04,.61)
rumble(70/30,1.01,76,851,.123,.54,1)
for i in range(21):
 t=rng.uniform(2.44,3.79)
 sample(.589,.734,t,rng.uniform(.034,.186),rng.uniform(.59,1.92),rng.uniform(-.39,.97))
a[-4200:]*=np.linspace(1,0,4200)[:,None]
with wave.open('impact.wav','wb') as f:
 f.setparams((2,2,F,0,'NONE','NONE'));f.writeframes((np.tanh(a*1.38)*28000).astype('<i2').tobytes())
