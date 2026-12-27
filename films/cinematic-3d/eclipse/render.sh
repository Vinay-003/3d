#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
bash build.sh
runner=../../../skills/cinematic-3d/runner
if [[ -z ${SESSION:-} ]]; then
 SESSION="eclipse-$$"
 colab new -s "$SESSION" --gpu T4
 trap 'colab stop -s "$SESSION"' EXIT
 colab exec -s "$SESSION" --timeout 300 -f "$runner/setup.py"
fi
tar czf out/eclipse.tgz -C out/web index.html app.js
colab upload -s "$SESSION" out/eclipse.tgz /content/eclipse.tgz
colab exec -s "$SESSION" -f "$runner/cloud.py"
colab exec -s "$SESSION" --timeout 450 <<'PY'
sp.run(['tar','xzf','eclipse.tgz'],check=True)
render(240)
PY
colab download -s "$SESSION" /content/test.mp4 out/master.mp4
ffprobe -v error -show_entries stream=nb_frames,duration,width,height -of csv out/master.mp4
