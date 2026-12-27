import numpy as np,wave
F=48000
rng=np.random.default_rng(146)
audio=np.zeros((15*F,2))
def fx(t,d,g,low,high,mode='wind',pan=0,attack=.06):
 n=int(d*F)
 x=np.arange(n)/F
 u=x/d
 env=np.minimum(x/attack,1)*(1-u)**2*np.minimum((d-x)*80,1)
 if mode=='wind':
  q=np.fft.rfftfreq(n,1/F)
  a=np.fft.irfft(np.fft.rfft(rng.normal(size=n))*np.exp(-(q/high)**2)*(1-np.exp(-(q/low)**2)),n)
  a/=max(np.std(a),.00001)
 elif mode=='voice':
  phase=2*np.pi*np.cumsum(low*(1-u)+high*u+low*.054*np.sin(x*49))/F
  a=sum(np.sin(phase*j+.27*np.sin(x*155))*j**(-.88) for j in range(1,11))
 else:
  phase=2*np.pi*(low*x+(high-low)*x*u*.5)
  a=np.sin(phase)
 a=a*env*g
 for ch in range(2):
  start=round(t*F)+int(abs(pan)*19)*(ch==int(pan<0))
  m=min(len(audio)-start,n)
  if m>0:audio[start:start+m,ch]+=a[:m]*(1+(ch*2-1)*pan*.63)
# Rain bed, scattered drops, electrical hum
for i in range(12):
 t=i*1.25
 fx(t,2.84,.026,168,517,pan=np.sin(i),attack=.52)
 fx(t,2.97,.013,1456,7911,pan=-np.sin(i),attack=.67)
for t in rng.uniform(0,14.94,640):
 fx(t,.046,.019,2641,8422,pan=rng.uniform(-1,1),attack=.001)
for f,pan in [(3,0),(91,-.22),(121,.32),(174,-.45),(203,-.67),(334,.12),(382,-.2),(402,.72)]:
 t=f/30
 fx(t,1.12,.57,132,29,'impact',attack=.002)
 fx(t,.366,.221,87,2577,attack=.002)
 fx(t,.09,.267,1201,9700,pan=pan,attack=.001)
 if f in [3,91,121,334]:
  for a,q in enumerate([792,1614,2796,4332,5517]):
   q*=rng.uniform(.91,1.12)
   fx(t,.96/(a*.37+1),.132/(a*.59+1),q,q*.97,'ring',pan,.001)
 for j in range(26):
  f0=rng.uniform(1233,6200)
  fx(t+.023+rng.exponential(.113),rng.uniform(.026,.149),.044,f0,f0*.45,'tick',rng.uniform(-1,1),.001)
for f,pan in [(17,-.6),(67,-.82),(81,-.42),(99,.26),(111,.72),(169,.28),(181,-.53),(236,-.38),(268,-.67),(317,-.42),(342,.48),(356,.79),(366,-.45),(422,-.07)]:
 t=f/30
 fx(t,.487,.115,133,1260,pan=pan,attack=.171)
 fx(t,.421,.139,388,62,'air',pan,.145)
 fx(t+.112,.47,.072,309,3736,pan=-pan,attack=.083)
for t,d,pan in [(4.43,1.36,.43),(7.46,1.37,-.34)]:
 for j in range(7):
  fx(t+j*.152,.36,.067,127+j*69,417+j*117,'charge',pan,.082)
 fx(t,d+.32,.38,43,182,'motor',pan,.76)
 fx(t,d+.37,.157,244,2700,pan=pan,attack=.97)
for f in [60,77,193,257,279,379,401]:
 t=f/30
 fx(t,.817,.155,44,317,attack=.089)
 fx(t,.39,.18,88,33,'jet',attack=.077)
fx(9,1.83,.201,54,656,pan=-.58,attack=.207)
fx(13.97,.85,.221,561,29,'off',attack=.092)
fx(14.56,.261,.17,135,3000,attack=.004)
for dt,v in [(.066,.122),(.151,.086),(.297,.052)]:
 i=int(F*dt);audio[i:]+=audio[:-i,::-1]*v
audio[int(F*10.75):int(F*334/30)]*=.036
audio[-7200:]*=np.linspace(1,0,7200)[:,None]
with wave.open('review/foley.wav','wb')as f:
 f.setparams((2,2,F,0,'NONE','NONE'))
 f.writeframes((np.tanh(audio*1.59)*26900).astype('<i2').tobytes())
