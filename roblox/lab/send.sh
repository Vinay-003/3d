set -eu
node build.mjs
: "${SESSION:?Set SESSION to a running Colab name}"
tar -czf /tmp/kick-test.tgz -C hf app.js index.html vox.js
colab upload -s "$SESSION" /tmp/kick-test.tgz /content/kick-test.tgz
colab exec -s "$SESSION" -f cloud.py
colab exec -s "$SESSION" --timeout 180 <<'PY'
print(sp.getoutput('tar -xzf kick-test.tgz'))
render(120)
print(sp.getoutput('ffprobe -v error -show_entries stream=width,height,nb_frames,duration -of csv test.mp4'))
PY
colab download -s "$SESSION" /content/test.mp4 kick-video.mp4
