set -eu
cd "$(dirname "$0")"
mkdir -p out/web
echo '<!doctype html><style>body{margin:0}</style><body><script src="app.js"></script>' > out/web/index.html
NODE_PATH=../../../skills/cinematic-3d/local/3d-animator-lite/node_modules ../../../skills/vendor/antigravity-animated-shorts/node_modules/.bin/esbuild main.js --bundle --outfile=out/web/app.js
