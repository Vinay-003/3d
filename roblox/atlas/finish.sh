set -eu
python3 effects.py
ffmpeg -y -loglevel error -i review/picture.mp4 -i review/cues.wav -af 'volume=2.1dB,alimiter=limit=0.804:level=false:latency=true' -c:v copy -c:a aac -b:a 256k -ar 48000 -movflags +faststart First-Light.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames,duration,sample_rate -of csv First-Light.mp4
ffmpeg -v error -xerror -i First-Light.mp4 -f null -
ffmpeg -v error -y -i First-Light.mp4 -vf 'fps=1,scale=180:320,tile=5x3' -frames:v 1 review/final.jpg
