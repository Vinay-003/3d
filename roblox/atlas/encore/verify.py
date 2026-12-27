import subprocess as sp, json, hashlib
def read(*args):
    return sp.check_output(args)
def check(file,width,height):
    v,a=json.loads(read('ffprobe','-v','error','-show_streams','-of','json',file))['streams']
    assert (v['width'],v['height'],v['nb_frames'],v['avg_frame_rate'])==(width,height,'450','30/1')
    assert abs(float(v['duration'])-15)<.001 and abs(float(a['duration'])-15)<.001
    audio=read('ffmpeg','-v','error','-i',file,'-map','0:a','-c','copy','-f','adts','-')
    frames=read('ffmpeg','-xerror','-v','error','-i',file,'-vf','scale=90:80,format=gray','-f','rawvideo','-')
    assert len(frames)==7200*450
    thumbs=[frames[i:i+7200] for i in range(0,len(frames),7200)]
    assert min(max(t) for t in thumbs)>48
    assert len(set(thumbs))==450
    delta=[sum(abs(x-y) for x,y in zip(a,b))/7200 for a,b in zip(thumbs,thumbs[1:])]
    print(file,width,height,'450 distinct frames. Cut deltas', [round(delta[i-1],1) for i in (75,135,210,285,345)])
    return hashlib.sha256(audio).hexdigest()
assert len({check('../First-Light-1080p.mp4',1080,1920),check('First-Light-Encore.mp4',1080,1920),check('Encore-Compare.mp4',2160,1920)})==1
print('All AAC streams match.')
