set -eu
cd "$(dirname "$0")"
name="town-$$"
colab new -s "$name" --gpu T4
trap 'colab stop -s "$name"' EXIT
colab exec -s "$name" --timeout 260 -f setup.py
SESSION="$name" bash send.sh
