set -eu
cd "$(dirname "$0")"
: "${SESSION:?}"
for mode in "$@"; do
 tar -czf out/$mode.tgz -C out/$mode app.js index.html type.woff2
 colab upload -s "$SESSION" out/$mode.tgz /content/$mode.tgz
 colab exec -s "$SESSION" -f ../../skills/cinematic-3d/runner/cloud.py
 colab exec -s "$SESSION" --timeout 850 <<PY
sp.run(['tar','-xzf','$mode.tgz'],check=True)
render(1440)
sp.run(['mv','test.mp4','$mode.mp4'],check=True)
print(sp.getoutput('ffprobe -v error -show_entries stream=width,height,nb_frames,duration -of csv $mode.mp4'))
PY
 colab download -s "$SESSION" /content/$mode.mp4 out/$mode.mp4
done
