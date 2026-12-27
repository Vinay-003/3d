set -eu
cd "$(dirname "$0")"
../../../skills/run python ../films/cinematic-3d/eclipse/sea.py
ffmpeg -v error -y -i out/master.mp4 -i out/shore.wav -c:v copy -c:a aac -b:a 192k -movflags +faststart Eclipse.mp4
ffmpeg -v error -xerror -i Eclipse.mp4 -f null -
ffprobe -v error -show_entries stream=width,height,codec_name,duration,nb_frames -of csv Eclipse.mp4
ffmpeg -v error -y -ss 4 -i Eclipse.mp4 -frames:v 1 -vf scale=960:-1 -q:v 2 poster.jpg
