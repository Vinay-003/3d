set -eu
python3 mix.py
ffmpeg -v error -y -i silent.mp4 -i fx.wav -c:v copy -af 'loudnorm=I=-15:TP=-2:LRA=9,aresample=48000' -c:a aac -b:a 256k -movflags +faststart Overtime.mp4
ffmpeg -v error -xerror -i Overtime.mp4 -f null -
ffprobe -v error -show_entries stream=codec_name,nb_frames,duration,width,height -of csv Overtime.mp4
ffmpeg -v error -y -i Overtime.mp4 -vf "select='eq(n,16)+eq(n,86)+eq(n,134)+eq(n,269)+eq(n,291)+eq(n,364)+eq(n,390)+eq(n,419)+eq(n,460)+eq(n,501)+eq(n,573)+eq(n,599)',scale=222:394,tile=4x3" -frames:v 1 proof.jpg
