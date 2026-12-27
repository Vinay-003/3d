"""Print suggested beat and transient markers for local media."""
import argparse,json,librosa
p=argparse.ArgumentParser()
p.add_argument("audio")
p.add_argument("--fps",type=float,default=30)
a=p.parse_args()
y,sr=librosa.load(a.audio,sr=22050)
hop=256
env=librosa.onset.onset_strength(y=y,sr=sr,hop_length=hop)
tempo,beats=librosa.beat.beat_track(onset_envelope=env,sr=sr,hop_length=hop)
onsets=librosa.onset.onset_detect(onset_envelope=env,sr=sr,hop_length=hop)
def markers(indices):
 return [dict(seconds=round(float(t),4),frame=round(float(t)*a.fps)) for t in librosa.frames_to_time(indices,sr=sr,hop_length=hop)]
print(json.dumps(dict(fps=a.fps,bpm=float(tempo.item() if hasattr(tempo,'item') else tempo),beats=markers(beats),onsets=markers(onsets)),indent=2))
