set -e
node run.mjs proof 360
ls review/[0-9]*jpg | sort -V | sed "s|review/|file |" > review/list.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i review/list.txt -vf 'scale=205:-2,tile=5x4' -frames:v 1 review/proof.jpg
