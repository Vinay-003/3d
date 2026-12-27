# The Weakest Summoner

Compare.mp4 puts Roblox Atlas on the left and Cinematic 3D on the right. Each source film is 1080 × 1920, 30 fps, 48 seconds. The comparison shares a single stereo mix.

- [Atlas cast and master](../../roblox/summoner/)
- [Cinematic cast and master](../cinematic-3d/summoner/)
- [Shot and sound cues](SHOTS.md)

Edit court.js for shared staging and camera moves, main.js for the output canvas and captions, script.json for speech cues and mix.py for sound design. The cinematic version uses the Lite shot interface with original character rigs. The native Lite runner checks poses locally. The shared Three.js Colab adapter renders both films with matched captions and timing.

## Rebuild from this folder

1. Run `bash build.sh atlas lite`. Check poses with `node preview.mjs atlas` and `node preview.mjs lite`. For the native cinematic check run `node ../../skills/cinematic-3d/local/3d-animator-lite/render.mjs --size=270x480 --stills=7,14,35 --n=1 out/lite-stage`.
2. Follow [Colab rules](../../roblox/rules/COLAB.md). Export SESSION with the active session name and run the cinematic runner setup.py on Colab. Run `bash launch.sh` once and monitor with `bash status.sh`.
3. After each .done marker download the corresponding /content/atlas.mp4 or /content/lite.mp4 into out/. Run `bash finish.sh` to mix, assemble, decode and generate proof.jpg. It requires the local private/vo.wav and private/fx.wav stereo 48 kHz 16-bit sources. Stop the dedicated session after verification.

The crown flash at 00:33.000 is the sync target. Select the original BRUTAL, MOG recording in each platform editor and adjust the excerpt to match. Audition the final whisper before posting.
