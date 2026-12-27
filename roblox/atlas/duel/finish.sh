set -eu
python3 sound.py
ffmpeg -v error -y -i review/picture.mp4 -i review/foley.wav -map 0:v -map 1:a -af 'loudnorm=I=-14:TP=-3.4:LRA=10,aresample=48000' -c:v copy -c:a aac -b:a 256k -movflags +faststart Storm-Circuit.mp4
ffmpeg -v error -y -ss 0.33 -i Storm-Circuit.mp4 -frames:v 1 -vf scale=540:960 cover.jpg
