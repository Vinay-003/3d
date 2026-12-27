set -eu
cd "$(dirname "$0")/../../summoner"
tar czf out/pose.tgz -C out/pose app.js type.woff2 index.html
colab upload -s "$SESSION" out/pose.tgz /content/pose.tgz
colab exec -s "$SESSION" -f ../../skills/cinematic-3d/runner/cloud.py
colab exec -s "$SESSION" --timeout 60 <<'PY'
sp.run(['tar','xzf','pose.tgz'],check=True)
P('run.mjs').write_text(script.replace("COUNT","1620"))
print(sp.Popen(['bash','-c','node run.mjs && ffmpeg -y -v error -framerate 30 -i out/%d.jpg -frames:v 1620 -c:v libx264 -crf 17 -preset veryfast -threads 4 -pix_fmt yuv420p pose.mp4 && touch pose.done'],stdout=open('pose.log','w'),stderr=sp.STDOUT,start_new_session=True).pid)
PY
