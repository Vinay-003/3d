set -eu
mkdir -p hf review
cp ../../skills/vendor/antigravity-animation-skills/kit/fonts/inter-800-normal.woff2 hf/type.woff2
echo '<!doctype html><style>@font-face{font-family:Town;src:url(type.woff2)}body{margin:0;background:#281d31}</style><canvas></canvas><script src="app.js"></script>' >hf/index.html
NODE_PATH=../atlas/node_modules ../../skills/vendor/antigravity-animated-shorts/node_modules/.bin/esbuild film.js --bundle --outfile=hf/app.js
