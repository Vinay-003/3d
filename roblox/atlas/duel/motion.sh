set -eu
node build.mjs
node preview.mjs motion
ffmpeg -v error -y -framerate 10 -i review/p%d.jpg -pix_fmt yuv420p -c:v libx264 review/motion.mp4
ffmpeg -v error -y -i review/motion.mp4 -vf "select='eq(mod(n,6),1)',scale=162:288,tile=5x5" -frames:v 1 review/moves.jpg
