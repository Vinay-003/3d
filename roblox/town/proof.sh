set -eu
ffmpeg -v error -y -i The-Biggest-Lie.mp4 -vf "select='eq(n,36)+eq(n,150)+eq(n,241)+eq(n,364)+eq(n,519)+eq(n,674)+eq(n,761)+eq(n,820)+eq(n,942)+eq(n,1052)+eq(n,1136)+eq(n,1276)+eq(n,1455)+eq(n,1575)+eq(n,1661)+eq(n,1796)',scale=216:384,tile=4x4" -frames:v 1 proof.jpg
ffmpeg -v error -y -ss 5.1 -i The-Biggest-Lie.mp4 -frames:v 1 -q:v 2 cover.jpg
