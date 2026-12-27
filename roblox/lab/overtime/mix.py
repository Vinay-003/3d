import wave,numpy as np,glob
F=48000
rng=np.random.default_rng(68)
N=20*F
a=np.zeros((N,2))
with wave.open(glob.glob('music-10s-*.wav')[0]) as f:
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
def read(path):
 with wave.open(path) as f:return np.frombuffer(f.readframes(f.getnframes()),'<i2').reshape(-1,2)/32768
metal=raw
old=read(glob.glob('../music-4s-*.wav')[0])
put(316/30,read('../impact.wav'),.99)
# Wide rain, distant rolling industrial atmosphere
for pan in [-1,1]:
 rumble(0,48,460,7900,.007,pan,1)
 for i in range(7):rumble(i*3,4.4,31,109,.065,pan,1,1.55)
def air(frame,pan,d=.28,strength=.14):
 x=np.arange(round(F*d))/F
 n=rng.normal(size=len(x))
 env=np.sin(np.pi*x/d)**3
 v=np.convolve(n,np.hanning(rng.integers(12,48))/7,'same')+.14*n
 v+=np.sin(6.28*(rng.uniform(182,567)*x-135*x*x/d))*.29
 put(frame/30-d*.72,v*env,strength,pan)
for j,n in enumerate([7,19,40,63,86,96,119,134,146,162,191,205,216,236,249,275,286,303,359,419,438,459,478,498,515,532,565]):
 air(n,(-1)**j*.6,.41 if n in [19,134,191,419,565] else rng.uniform(.12,.27),rng.uniform(.055,.135) if n!=236 else .042)
for j,n in enumerate([19,86,96,162,191,250,286,386,438,459,478,498,515,565]):
 t=n/30
 pan=[-.24,.1,-.4,-.38,-.35,0,.1,.65,-.45,.49,-.44,.38,-.42,0][j]
 rate=[1.06,1.38,.76,1.12,.65,1.27,.69,.76,.85,1.22,.97,1.13,.82,.6][j]
 gain=.51 if n==250 else 1.21 if n in [286,565] else .94
 raw=metal
 if n in [19,86,162,250,286,459,565]:sample(.15,1.28,t-.022,gain*.8,rate,pan)
 if n in [96,191,286,386,438,478,498,515,565]:sample(3.49,4.18,t-.016,gain,rate,pan)
 if n in [191,286,438,459,515,565]:sample(7.08,9.01,t+.018,.76,rate*1.09,-pan)
 rumble(t,.33/rate,128*rate,26,.49*gain,pan)
 rumble(t,.121,165,2700,.126*gain,pan,1,.002)
 if n in [19,86,250,286,565]:
  for hz in (667,1281,2173,4220):rumble(t,.41/rate,hz*rate,hz*rate*.99,.037,pan)
 if n in [191,286,386,438,459,565]:
  raw=old
  for i in range(9):sample(.58,.79,t+rng.uniform(.09,.77),rng.uniform(.09,.34),rng.uniform(.63,1.92),rng.uniform(-1,1))
raw=old
for j,n in enumerate([12,37,54,73,110,122,150,170,185,209,227,240,265,278,302,404,433,451,473,491,509,528,548,588,597]):
 t=n/30;pan=(-1)**j*.58
 sample(.09,.48,t,.48,rng.uniform(.86,1.66),pan)
 rumble(t,.18,91,32,.19,pan)
for n,d in [(0,.41),(112,.55),(171,.52),(254,.95),(301,.4),(403,.78),(530,.81)]:
 t=n/30;rumble(t,d,104,726,.08,.21,0,d*.55)
 sample(1.13,1.13+d,t,.56,1,-.32)
for j in range(9):sample(.56,.74,8.53+j*.102,.32,1.12+j*.062,.12)
rumble(405/30,1.14,74,840,.22,.64,1,.47)
rumble(565/30,1.15,73,24,.51)
# Ducked gaps before break and final blow. Short asymmetric arena reflections.
for n,length in [(286,3),(362,2),(565,6)]:
 a[(n-length)*1600:n*1600]*=np.linspace(1,.022,length*1600)[:,None]**2
dry=a.copy()
for delay,amp in [(.046,.14),(.086,.096),(.144,.078),(.21,.05),(.27,.03)]:
 i=int(F*delay);a[i:]+=dry[:-i,::-1]*amp
a[-10240:]*=np.linspace(1,0,10240)[:,None]
with wave.open('fx.wav','wb') as f:
 f.setparams((2,2,F,0,'NONE','NONE'));f.writeframes((np.tanh(a*1.49)*28800).astype('<i2').tobytes())
