set -eu
cd "$(dirname "$0")"
tool=../../skills/vendor/antigravity-animated-shorts/node_modules/.bin/esbuild
mkdir -p review
for mode in "$@"; do
 case "$mode" in
  atlas) src=../../roblox/summoner; libs=../../roblox/atlas/node_modules ;;
  lite) src=../cinematic-3d/summoner; libs=../../skills/cinematic-3d/local/3d-animator-lite/node_modules ;;
  *) exit 1;;
 esac
 mkdir -p out/$mode
 cp ../../skills/vendor/antigravity-animation-skills/kit/fonts/inter-800-normal.woff2 out/$mode/type.woff2
 echo '<!doctype html><style>@font-face{font-family:Hall;src:url(type.woff2)}body{margin:0}</style><canvas></canvas><script src="app.js"></script>' >out/$mode/index.html
 NODE_PATH="$libs" "$tool" main.js --bundle --alias:actors="$src/actors.js" --outfile=out/$mode/app.js
 if [ "$mode" = lite ];then
  NODE_PATH="$libs" "$tool" court.js --alias:actors="$src/actors.js" --bundle --external:three --format=esm --outfile=out/lite-stage/shot.js
 fi
done
