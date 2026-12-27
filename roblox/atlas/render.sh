set -eu
mkdir -p review frames
node run.mjs film 720
ffmpeg -v error -framerate 30 -i frames/%d.jpg -vf 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p' -c:v libx264 -preset fast -crf 15 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -y review/picture.mp4
bash finish.sh
