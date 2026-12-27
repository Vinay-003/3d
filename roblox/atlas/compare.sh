#!/bin/bash
set -eu
cd "$(dirname "$0")"
font=/usr/share/fonts/truetype/lato/Lato-Bold.ttf
style="fontfile=$font:fontcolor=white:fontsize=37:box=1:boxcolor=0x091224@0.82:boxborderw=18:x=(w-tw)/2:y=60"
ffmpeg -y -v error -i First-Light.mp4 -i First-Light-1080p.mp4 -filter_complex "
 [0:v]scale=1080:1920:flags=lanczos:in_color_matrix=bt709:out_color_matrix=bt709,setsar=1,drawtext=$style:text='ORIGINAL    /    720p'[old];
 [1:v]setsar=1,drawtext=$style:text='HYPERFRAMES    /    1080p'[new];
 [old][new]hstack=inputs=2:shortest=1,drawbox=x=1079:y=0:w=2:h=ih:color=white@0.55:t=fill[out]"  -map '[out]' -map 0:a -c:a copy -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -movflags +faststart First-Light-Compare.mp4
ffmpeg -y -v error -ss 3.4 -i First-Light-Compare.mp4 -frames:v 1 -vf scale=900:800 Compare.jpg
