from pathlib import Path
import numpy as np,wave
F=48000
N=48*F
rng=np.random.default_rng(20)
def read(k):
 with wave.open('private/'+k+'.wav') as w:
  assert w.getframerate()==F and w.getnchannels()==2
  return np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768
raw=read('fx')
vo=read('vo')
a=np.zeros_like(vo)
def put(t,y,g=1,p=0):
 if y.ndim==1:y=y[:,None]
 i=round(t*F);n=min(N-i,len(y));a[i:i+n]+=y[:n]*g*np.array([1-p*.67,1+p*.67])
def fx(t,x,y,g,rate=1,p=0):
 z=raw[int(x*F):int(y*F)]
 u=np.arange(0,len(z)-1,abs(rate))
 v=np.stack([np.interp(u,np.arange(len(z)),c) for c in z.T],1)
 if rate<0:v=v[::-1]
 put(t,v*np.clip(np.minimum(np.arange(len(u)),np.arange(len(u))[::-1])/480,0,1)[:,None],g,p)
def hit(t,d,lo,hi,g,p=0,noise=False,rise=.008):
 x=np.arange(int(d*F))/F
 if noise:
  h=np.fft.rfftfreq(len(x),1/F)
  v=np.fft.irfft(np.fft.rfft(rng.normal(size=len(x)))*np.exp(-(h/hi)**2)*(1-np.exp(-(h/lo)**2)),len(x))
  v/=v.std()
 else:v=np.sin(2*np.pi*(lo*x+(hi-lo)*x*x/(2*d)))
 put(t,v*np.minimum(1,x/rise)*(1-x/d)**1.7,g,p)
def ring(t,g,base,p=0):
 for h,v in [(1,1),(2.07,.53),(3.13,.24),(5.2,.11)]:
  hit(t,2.3/h**.42,base*h,base*h*.997,g*v,p)
def thud(t,g,p=0):
 hit(t,.4,112,33,g,p);hit(t,.17,98,860,g*.35,p,True)
def swish(t,d,g,p=0):
 hit(t-d*.74,d*1.48,80,1650,g,p,True,d*.61)
for p in [-1,1]:
 for i in range(0,48,4):hit(i,7,80,920,.013,p,True,1.9)
ring(.08,.044,282)
swish(4.9,.9,.18)
fx(5.24,.3,3.07,.67,1.14)
thud(5.69,.29);thud(6.53,.21,.32)
ring(9.47,.058,1246,-.31)
swish(11.8,.52,.12,.34)
fx(11.92,.29,2.07,.52,-.95)
fx(13.26,3.04,7.1,1.11,.86)
thud(13.36,.41)
for i in range(5):
 hit(14.63,.94,113+26*i,43+12*i,.077)
hit(14.6,1.27,128,553,.112,.24,True,.15)
for i,t in enumerate([16.5,17,19.5,19.97,20.47,20.97,21.39,30.9,31.4,31.88]):
 thud(t,.091,(-1)**i*.31);fx(t,8.23,8.48,.35,.79+i*.028)
swish(23.49,.85,.17)
fx(23.91,7.77,8.57,1.95);thud(24.33,.16)
fx(25.34,8.57,10.72,.76,1.02,-.49);fx(25.55,8.54,10.9,.57,.85,.62)
fx(27.99,3.36,6.5,.34,1.17)
fx(32,7.79,8.34,1.21,.81)
hit(31.13,1.46,112,578,.087,0,False,1.04)
a[round(F*32.46):33*F]*=np.linspace(1,0,33*F-round(F*32.46))[:,None]**10
thud(33,.65);hit(33,2.65,61,27,.27);ring(33,.121,315)
fx(33.07,.48,3,.81,.75)
for j in range(34):
 ring(33+rng.random()**2*2.26,.011,804+rng.random()*1487,rng.uniform(-1,1))
swish(34.43,.84,.25,.62);fx(34.99,3.08,5.88,.63,1,.55)
thud(35.6,.33,.5);thud(37.91,.46,-.54)
fx(37.33,.27,2.98,.67,1.23,-.57)
ring(41.58,.036,1017,.36)
swish(42.71,.43,.078)
thud(44,.132)
ring(45.11,.035,428)
for t,g in [(.063,.14),(.17,.1),(.236,.052)]:
 n=int(t*F);a[n:]+=a[:-n,::-1]*g
level=np.sqrt(np.mean(vo.reshape(-1,4800,2)**2,axis=(1,2)))
level=np.maximum.reduce([np.roll(level,i) for i in range(-3,4)])
gain=np.interp(np.arange(N)/4800,np.arange(len(level)),np.minimum(.13/np.maximum(.001,level),39))
voice=vo*gain[:,None]
a[-16800:]*=np.linspace(1,0,16800)[:,None]
mix=np.tanh(voice*1.42+a*.84)
with wave.open('out/mix.wav','wb') as w:
 w.setparams((2,2,F,0,'NONE','NONE'));w.writeframes((mix*30000).astype('<i2').tobytes())
