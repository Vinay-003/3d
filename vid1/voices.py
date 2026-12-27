from piper import PiperVoice
import wave
for c,v in zip('rdm',['rohan','priyamvada','pratham']):
 p=PiperVoice.load(v+'.onnx')
 for i,l in enumerate(open('lines')):
  a,b,k,s,_=l.split('|')
  if k!=c:continue
  for j,q in enumerate(s.split('...')):
   with wave.open(f'v{i}-{j}.wav','wb') as w:
    p.synthesize_wav(q.strip(),w)
    print(i,j,w.getnframes()/w.getframerate(),flush=True)
