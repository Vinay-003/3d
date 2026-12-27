#!/bin/bash
set -eu
cd "$(dirname "$0")"
: "${SESSION:?}"
tar czf out/dual.tgz -C out atlas lite
colab upload -s "$SESSION" out/dual.tgz /content/dual.tgz
colab exec -s "$SESSION" -f ../../skills/cinematic-3d/runner/cloud.py
colab exec -s "$SESSION" --timeout 60 <<'PY'
sp.run(['tar','xzf','dual.tgz'],check=True)
src=script.replace("COUNT","1440")
for mode in ['atlas','lite']:
 P(mode,'run.mjs').write_text(src)
P("both.sh").write_text("""set -e
for mode in atlas lite; do
 (cd "$mode"
 node run.mjs
 ffmpeg -v error -y -framerate 30 -i out/%d.jpg -frames:v 1440 -pix_fmt yuv420p -c:v libx264 -preset veryfast -crf 17 -threads 4 ../$mode.mp4
 touch ../$mode.done)
done""")
proc=sp.Popen(['bash','both.sh'],stdout=open('progress.log','w'),stderr=sp.STDOUT,start_new_session=True)
print(proc.pid)
PY
