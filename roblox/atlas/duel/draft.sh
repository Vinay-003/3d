set -eu
node build.mjs
node preview.mjs
ffmpeg -loglevel error -y -i review/p%d.jpg -vf 'scale=192:342,tile=6x4' -frames:v 1 review/proof.jpg
