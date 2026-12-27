set -eu
colab exec -s "${SESSION:?}" --timeout 35 <<'PY'
import subprocess as sp
print(sp.getoutput('tail -c 340 progress.log; for m in atlas lite; do echo $m; ls $m/out 2>/dev/null|wc -l; ls -lh $m.mp4 $m.done 2>/dev/null; done'))
PY
