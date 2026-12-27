#!/bin/bash
set -eu
cd "$(dirname "$0")"
export HYPERFRAMES_NO_TELEMETRY=1 HYPERFRAMES_RENDER_DETACHED=1
mkdir -p review
node build.mjs
node prepare.mjs
hyperframes lint hf
hyperframes render hf --browser-gpu --workers 2 --fps 30 --quality high -o review/hq.mp4
ffmpeg -y -v error -i review/hq.mp4 -i ../First-Light-1080p.mp4 -map 0:v -map 1:a -c copy -movflags +faststart First-Light-Encore.mp4
bash compare.sh
python3 verify.py
