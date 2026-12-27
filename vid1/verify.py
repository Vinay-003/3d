import subprocess as sp, json, numpy as np, os
from PIL import Image
from io import BytesIO
def run(*args):return sp.check_output(args)
for i,file in enumerate(['Kaliyagaon.mp4']+[f'Clip-{x}.mp4' for x in range(1,5)]):
 v,a=json.loads(run('ffprobe','-v','error','-show_streams','-of','json',file))['streams']
 dur=15 if i else 60
 print(file,v['width'],v['height'],v['avg_frame_rate'],v['nb_frames'],v['duration'],a['duration'])
 assert int(v['nb_frames'])==dur*24 and abs(float(a['duration'])-dur)<.01
 if i:continue
 audio=np.frombuffer(run('ffmpeg','-v','error','-i',file,'-vn','-f','f32le','-'),dtype='f')
 for x,y in [(26.55,26.95),(54.08,55.47),(59.52,60)]:
  print('quiet',x,y,np.std(audio[int(48000*x):int(48000*y)]))
 cuts=[3,8,12,15,19,23,27,27.5,30,34,35.25,35.92,37.166,38,42,43.5,45,49,53,56,56.25,59.5]
 ids=[int(round(c*24))+d for c in cuts for d in (-1,0)]
 hero=[23,131,240,319,409,512,622,680,761,830,964,1046,1138,1204,1293,1411]
 sheets=[(ids,8,126,'cuts.jpg'),(hero,4,270,'proof.jpg')]
 data=run('ffmpeg','-v','error','-i',file,'-vf','scale=270:480','-pix_fmt','rgb24','-f','rawvideo','-')
 arr=np.frombuffer(data,dtype='uint8').reshape(-1,480,270,3)
 print('black max',arr[-12:].max())
 assert arr[-12:].max()<6
 for ids,columns,w,out in sheets:
  h=w*16//9
  sheet=Image.new('RGB',(w*columns,h*((len(ids)+columns-1)//columns)))
  for n,j in enumerate(ids):
   sheet.paste(Image.fromarray(arr[j]).resize((w,h)),(n%columns*w,n//columns*h))
  sheet.save(out,quality=92)
