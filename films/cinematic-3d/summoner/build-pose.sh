set -eu
cd "$(dirname "$0")"
src=$PWD
cd ../../summoner
mkdir -p out/pose
cp out/lite/{type.woff2,index.html} out/pose/
sed '/^return {seconds:48/,$d' court.js >out/pose/shot.js
cat "$src/poses.js" >>out/pose/shot.js
echo '}' >>out/pose/shot.js
sed -e 's/court.js/shot.js/' -e '/ c.drawImage/i\ const q=t;t=shot.clock(t)' -e '/ let \[n,s\]/a\ if(q>=7.8\&\&q<10.8||q>=18.6\&\&q<21.6)s=""' main.js >out/pose/main.js
NODE_PATH=$PWD/../../skills/cinematic-3d/local/3d-animator-lite/node_modules ../../skills/vendor/antigravity-animated-shorts/node_modules/.bin/esbuild out/pose/main.js --bundle --alias:actors="$src/actors.js" --outfile=out/pose/app.js
