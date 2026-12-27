#!/bin/bash
set -eu
cd "$(dirname "$0")"
export HYPERFRAMES_NO_TELEMETRY=1 HYPERFRAMES_RENDER_DETACHED=1
node build.mjs
hyperframes lint hf
hyperframes render hf --browser-gpu --workers 2 --fps 30 --quality high -o review/picture.mp4
bash finish.sh
