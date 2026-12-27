set -eu
cd "$(dirname "$0")"
s=../../../skills
"$s/vendor/antigravity-animated-shorts/node_modules/.bin/esbuild" stage.js --bundle --external:three --format=esm --outfile=study/shot.js
node "$s/cinematic-3d/local/3d-animator-lite/render.mjs" --size=540x960 --stills=0,1 --n=2 study
