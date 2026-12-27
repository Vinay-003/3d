set -eu
python3 mix.py
ffmpeg -y -v error -i silent.mp4 -i mix.wav -c:v copy -af 'loudnorm=I=-15:TP=-2:LRA=9,aresample=48000' -c:a aac -b:a 256k -movflags +faststart The-Biggest-Lie.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,avg_frame_rate,nb_frames,duration -of csv The-Biggest-Lie.mp4
ffmpeg -v error -xerror -i The-Biggest-Lie.mp4 -f null -
