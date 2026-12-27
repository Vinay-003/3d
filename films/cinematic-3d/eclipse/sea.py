from pathlib import Path
import numpy as np,wave
F=48000
n=8*F
t=np.arange(n)/F
p=t*np.pi/4
rng=np.random.default_rng(501)
hz=np.fft.rfftfreq(n,1/F)
def band(lo,hi):
 y=np.fft.irfft(np.fft.rfft(rng.normal(size=n))*np.exp(-(hz/hi)**2)*(1-np.exp(-(hz/lo)**2)))
 return y/y.std()
wind=band(52,270)*(.022+.03*(.5-.5*np.cos(p))**6)
def shore(s):
 y=wind+band(380,3800)*(.007+.009*(1+np.sin(3*p+s))**2)
 y+=.014*band(96,840)*(.6+.4*np.sin(2*p+.4*s))
 for j in range(36):
  dt=(t-rng.uniform(0,8))%8
  y+=np.sin(2*np.pi*rng.uniform(470,1380)*dt*(1+dt*3))*dt*np.exp(-dt*84)*2.2
 return y
with wave.open(str(Path(__file__).parent/'out/shore.wav'),'wb') as w:
 w.setparams((2,2,F,0,'NONE','NONE'))
 w.writeframes((np.tanh(np.stack([shore(-.6),shore(.6)],axis=1)*1.85)*31600).astype('<i2').tobytes())
