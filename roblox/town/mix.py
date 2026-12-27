import wave,numpy as np
F=48000
n=F*60
random=np.random.default_rng(312)
def read(name):
 with wave.open('private/'+name+'.wav') as f:
  assert f.getframerate()==F and f.getnchannels()==2
  return np.frombuffer(f.readframes(n),'<i2').reshape(-1,2)/32768
voice=read('vo')
music=read('score')
def gain(points):
 t,v=zip(*points)
 return np.interp(np.arange(n)/F,t,v)[:,None]
voice*=gain([(0,4.4),(5,5.4),(12,6.2),(19,6),(22,8.2),(25,4.2),(29,5.3),(33,6.6),(39,5.4),(43,7.2),(48,8.6),(51.4,13),(52.3,16),(56,17),(59.75,18),(60,0)])
music*=gain([(0,2.9),(13,2.75),(16,.88),(18,.52),(24,.59),(25,.68),(30,.59),(32,.4),(37,.62),(40,.73),(42,.66),(46,.53),(48.68,.03),(51.6,.03),(52,1.73),(53.29,.76),(56,.8),(58,.83),(59.92,0)])
fx=np.zeros_like(voice)
def add(start,y,pan=0):
 i=int(start*F);q=min(n-i,len(y))
 fx[i:i+q]+=y[:q,None]*np.array([1-pan*.6,1+pan*.6])
def ping(start,hz,amp,d,pan=0):
 t=np.arange(int(F*d))/F
 y=sum(np.sin(2*np.pi*hz*j*t)*v*np.exp(-t*(4+j)/d) for j,v in [(1,1),(1.48,.51),(2.67,.33),(3.3,.25)])
 add(start,amp*np.minimum(1,t*1300)*y,pan)
def air(at,d,hz,amp,p=0):
 t=np.arange(round(d*F))/F
 kernel=np.hanning(round(F/hz))
 m=np.convolve(random.normal(size=len(t)),kernel,mode='same')
 add(at,m/m.std()*amp*np.sin(np.pi*t/d)**2,p)
def coin(at,vol,p=0):
 h=random.uniform(1270,1860)
 ping(at,h,vol,.42,p);ping(at+.042,h*.71,vol*.6,.24,p)
 air(at,.052,14000,vol*.37,p)
for at in [1.28,3.24,5.45,10.1,10.42,10.63]:
 coin(at,.056 if at in [3.24,10.1] else .025)
for i in range(8):
 air(7.83+i*.038,.063,9700,.019)
for i in range(6):
 air(11.47+i*.57,.15,470,.023,.56-i*.1)
air(17,.97,1390,.007)
ping(18.19,748,.043,.44)
air(23.5,4.66,343,.014)
ping(28.22,1350,.046,.84)
for j in range(32):
 coin(33.14+j*.038+random.uniform(0,.033),.015,random.uniform(-.65,.65))
for j in range(5):
 at=36.35+.5*j
 ping(at,592 if j%2 else 841,.035,.095)
 air(at,.045,3900,.02)
for hz in [232,460,554,688,1012]:ping(38.43,hz,.039,2.63)
air(51.46,.56,563,.065)
ping(51.77,65,.19,1.67)
for j in range(193):
 at=random.uniform(51.77,54.52)
 coin(at,.023*min(1,np.exp(-(at-52.43)*2)),random.uniform(-1,1))
for j in range(10):coin(54.6+j*.29,.008,random.uniform(-1,1))
coin(59.32,.066,.1)
for delay,vol in [(.08,.12),(.17,.065),(.24,.03)]:
 i=int(delay*F);fx[i:]+=fx[:-i,::-1]*vol
mix=np.tanh(voice+music+fx)
mix[-5700:]*=np.linspace(1,0,5700)[:,None]
with wave.open('mix.wav','wb') as f:
 f.setparams((2,2,F,0,'NONE','NONE'))
 f.writeframes((mix*30400).astype('<i2').tobytes())
