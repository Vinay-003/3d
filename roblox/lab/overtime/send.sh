set -eu
node build.mjs
: "${SESSION:?Set SESSION to a running Colab name}"
tar -czf /tmp/overtime.tgz -C hf app.js index.html vox.js
colab upload -s "$SESSION" /tmp/overtime.tgz /content/overtime.tgz
colab exec -s "$SESSION" -f cloud.py
colab exec -s "$SESSION" --timeout 520 <<'PY'
print(sp.getoutput('tar -xzf overtime.tgz'))
render(600)
print(sp.getoutput('ffprobe -v error -show_entries stream=width,height,nb_frames,duration -of csv test.mp4'))
PY
colab download -s "$SESSION" /content/test.mp4 silent.mp4
