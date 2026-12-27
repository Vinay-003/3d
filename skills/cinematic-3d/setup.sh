#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
rev=c52a31839e733f06da6d4c24b84145ac9e1ed3f3
dir=local/3d-animator-lite
node -e 'const [a,b]=process.versions.node.split(".").map(Number);if(a<22||a===22&&b<12)throw Error("Requires Node 22.12+")'
if [[ ! -f "$dir/SKILL.md" ]]; then
 tmp=$(mktemp -d)
 trap 'rm -rf "$tmp"' EXIT
 git -C "$tmp" init -q
 git -C "$tmp" fetch -q --depth=1 https://github.com/codesiddhant/3d-animator-lite.git "$rev"
 mkdir -p local
 git -C "$tmp" archive "$rev" skills/3d-animator-lite CREDITS.md | tar -xf - -C "$tmp"
 cp "$tmp/CREDITS.md" local/
 mv -T "$tmp/skills/3d-animator-lite" "$dir"
fi
cd "$dir"
test -s LICENSE && test -s engine/engine.js && test -s render.mjs
if ! npm ls --depth=0 >/dev/null 2>&1; then npm install --ignore-scripts --no-audit --no-fund; fi
node -e 'Promise.all([import("three"),import("puppeteer-core")]).then(([t])=>console.log("Lite dependencies ready, Three.js r"+t.REVISION))'
