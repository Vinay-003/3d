#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
python3 mix.py
a=../../roblox/summoner/The-Weakest-Summoner.mp4
b=../cinematic-3d/summoner/The-Weakest-Summoner.mp4
mux(){
 ffmpeg -y -v error -i "out/$1.mp4" -i out/mix.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-15:TP=-2:LRA=8,aresample=48000 -c:a aac -b:a 256k -movflags +faststart "$2"
}
mux atlas "$a"
mux lite "$b"
ffmpeg -y -v error -i "$a" -i "$b" -filter_complex '[0:v]scale=608:1080:flags=lanczos,setsar=1[a];[1:v]scale=608:1080:flags=lanczos,setsar=1[b];[a][b]hstack=inputs=2[v]' -map '[v]' -map 0:a -c:v libx264 -threads 4 -preset veryfast -crf 18 -pix_fmt yuv420p -c:a copy -movflags +faststart Compare.mp4
for f in "$a" "$b" Compare.mp4; do
 ffprobe -v error -show_entries stream=codec_name,width,height,duration,nb_frames -of csv "$f"
 ffmpeg -v error -xerror -i "$f" -f null -
done
ffmpeg -v error -y -i Compare.mp4 -vf "select='eq(n,90)+eq(n,207)+eq(n,460)+eq(n,737)+eq(n,1008)+eq(n,1140)+eq(n,1309)+eq(n,1410)',scale=320:284,tile=4x2" -frames:v 1 proof.jpg
