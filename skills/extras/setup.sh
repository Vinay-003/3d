#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
checkout() {
  if [[ ! -e $1 ]]; then
    git init -q "$1"
    git -C "$1" remote add origin "https://github.com/$2.git"
    git -C "$1" fetch --depth 1 origin "$3"
    git -C "$1" checkout -q --detach FETCH_HEAD
  fi
  test "$(git -C "$1" rev-parse HEAD)" = "$3"
}
checkout manim 3b1b/manim fafa083a4fb274bba9cabde0b6e2f50ba6da0622
checkout pixelfx patch-gg/pixelfx 5294518ce7c72e48b6100a744596e0acf57f2826
mkdir -p .test
[[ -x .venv/bin/python ]] || uv venv --python 3.12 .venv
if ! .venv/bin/python -c 'import manimpango' 2>/dev/null && ! pkg-config --exists pangocairo; then
  # Ubuntu amd64 fallback with installed shared libraries. No system installs.
  (
    mkdir -p .test/debs
    cd .test/debs
    apt-get download libpango1.0-dev libcairo2-dev libglib2.0-dev libharfbuzz-dev libfribidi-dev libgraphite2-dev libpixman-1-dev libfreetype-dev libfontconfig-dev libpng-dev
    if apt-cache show libgio-2.0-dev >/dev/null 2>&1; then apt-get download libgio-2.0-dev; fi
    for f in *.deb; do dpkg-deb -x "$f" .; done
  )
lib=$PWD/.test/debs/usr/lib/x86_64-linux-gnu
export CFLAGS="-I$PWD/.test/debs/usr/include -I$PWD/.test/debs/usr/include/pango-1.0 -I$PWD/.test/debs/usr/include/glib-2.0 -I$lib/glib-2.0/include -I$PWD/.test/debs/usr/include/harfbuzz -I$PWD/.test/debs/usr/include/cairo -I$PWD/.test/debs/usr/include/freetype2"
export LDFLAGS="-L$lib"
export PKG_CONFIG_PATH="$lib/pkgconfig"
export LDFLAGS="$LDFLAGS -Wl,--no-as-needed -l:libfontconfig.so.1 -l:libpangocairo-1.0.so.0 -l:libpango-1.0.so.0 -l:libcairo.so.2 -l:libglib-2.0.so.0 -l:libgobject-2.0.so.0 -l:libpangoft2-1.0.so.0"
  uv pip install --python .venv/bin/python --no-cache manimpango==0.7.1
fi
uv pip install --python .venv/bin/python -r requirements.lock ./manim
.venv/bin/python -c 'import manimlib, librosa'
npm ls --depth=0 >/dev/null 2>&1 || npm ci --ignore-scripts --no-audit --no-fund
(cd pixelfx && { npm ls --depth=0 >/dev/null 2>&1 || npm ci --ignore-scripts --no-audit --no-fund; })
