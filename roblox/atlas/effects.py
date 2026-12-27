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
for t in np.arange(0,15,1.53):
 fx(t,3,.032,125,930,pan=np.sin(t),attack=.77)
for t in [.19,1.86,4.49,6.36]:
 fx(t,.93,.136,57,430,attack=.32)
 fx(t+.174,.765,.288,91,23,'drop',attack=.125)
for t in [2.81,3.65,4.37,7.18,7.88]:
 fx(t,.281,.344,87,38,'drop',attack=.016)
 fx(t+.155,.205,.232,69,31,'drop',attack=.018)
fx(2.54,.88,.047,853,3748,attack=.21)
fx(4.874,2.275,.299,69,34,'voice',attack=.422)
fx(5.32,1.87,.123,102,612,attack=.345)
for j in [221,243,265]:
 t=j/30
 fx(t,.113,.287,789,6127,attack=.001)
 fx(t,.207,.233,1629,187,'drop',attack=.001)
 for k in range(5):fx(t+rng.uniform(.02,.19),.068,.115,1624,8234,pan=rng.uniform(-1,1),attack=.002)
audio[432000:456000]*=np.linspace(1,0,24000)[:,None]**4
fx(9.5,1.82,.672,114,24,'drop',attack=.008)
fx(9.5,.384,.375,250,6577,attack=.002)
for j in range(32):
 f=rng.uniform(1643,8911)
 fx(9.5+rng.uniform(0,.718),rng.uniform(.12,.72),.062,f,f*.973,'ping',rng.uniform(-1,1),.002)
for t in [10.314,10.637,11.233,13.458,14.33]:
 fx(t,.25,.103,589,1184,'voice',-.42,.063)
 fx(t+.116,.279,.079,897,442,'voice',-.4,.026)
for t in [11.585,12.324,13.84]:
 fx(t,1.293,.142,115,62,'voice',.42,.241)
 fx(t,1.187,.036,146,637,pan=.36,attack=.35)
audio[-15800:]*=np.linspace(1,0,15800)[:,None]
for dt,v in [(.083,.115),(.144,.062),(.284,.052)]:
 i=int(F*dt);audio[i:]+=audio[:-i,::-1]*v
with wave.open('review/cues.wav','wb')as f:
 f.setparams((2,2,F,0,'NONE','NONE'))
 f.writeframes((np.tanh(audio*1.42)*27600).astype('<i2').tobytes())
