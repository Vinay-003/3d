#!/usr/bin/env bash
set -eu
source_video=${1:-raw.mp4}
options=()
filter="[0:v]null[staged]"
if [[ -n "${2:-}" ]]; then
 options=(-i "$2" -i "$3")
 filter="[2:v]setpts=PTS+8/TB[insert];[0:v][insert]overlay=enable='gte(t,8)*lt(t,12)':eof_action=pass[door];[3:v]setpts=PTS+42/TB[step];[door][step]overlay=enable='gte(t,42)*lt(t,45)':eof_action=pass[staged]"
fi
ffmpeg -y -v error -i "$source_video" -i mix.wav "${options[@]}" -filter_complex "$filter;[staged]vignette=PI/4.4,noise=alls=5:allf=t+u,ass=captions.ass,drawbox=color=black:t=fill:enable='gte(t,59.5)',fps=24[master]" -map '[master]' -map 1:a -c:v libx264 -crf 16 -preset fast -force_key_frames 15,30,45 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart Kaliyagaon.mp4
for i in 0 1 2 3;do
ffmpeg -v error -y -ss $((i*15)) -i Kaliyagaon.mp4 -ss $((i*15)) -i mix.wav -map 0:v -map 1:a -t 15 -c:v libx264 -crf 15 -preset veryfast -c:a aac -b:a 192k -movflags +faststart "Clip-$((i+1)).mp4"
done
ffmpeg -v error -i Kaliyagaon.mp4 -f null -
