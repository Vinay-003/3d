set -eu
: "${SESSION:?}"
bash build.sh
tar -czf /tmp/town.tgz -C hf app.js index.html type.woff2
colab upload -s "$SESSION" /tmp/town.tgz /content/town.tgz
colab exec -s "$SESSION" -f cloud.py
colab exec -s "$SESSION" --timeout 1000 <<'PY'
sp.run(['tar','-xzf','town.tgz'],check=True)
render(1800)
print(sp.getoutput('ffprobe -v error -show_entries stream=width,height,nb_frames,duration -of csv test.mp4'))
PY
colab download -s "$SESSION" /content/test.mp4 silent.mp4
