set -eu
python3 mix.py
ffmpeg -v error -y -i kick-video.mp4 -i impact.wav -c:v copy -af 'loudnorm=I=-15:TP=-2.7:LRA=9,aresample=48000' -c:a aac -b:a 256k -movflags +faststart Kick-Test.mp4
ffmpeg -y -v error -i Kick-Test.mp4 -vf "select='eq(n,0)+eq(n,37)+eq(n,46)+eq(n,53)+eq(n,61)+eq(n,71)+eq(n,85)+eq(n,119)',scale=210:374,tile=4x2" -frames:v 1 final.jpg
ffprobe -v error -show_entries stream=codec_name,nb_frames,duration,width,height -of csv Kick-Test.mp4
