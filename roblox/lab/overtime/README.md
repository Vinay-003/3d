# Overtime
Kestrel vs Helix • 600 frames • 1080 × 1920 • stereo

Open Overtime.mp4 for the finished reel. SHOTS.md maps the choreography. See [rendering instructions](../../rules/COLAB.md) and [fight direction](../../rules/FIGHTS.md).

Run commands in this folder. The compiled Storm Circuit template in ../../atlas/duel/hf must exist first. Run node build.mjs in that folder to recreate it. This composition reuses its rigs and pipeline, the parent adapters and an extended version of the kick experiment.

- Edit fight.js to change poses, cameras, contact cues, the staff, armor or debris. Run node build.mjs here and node preview.mjs 19 86 191 250 286 362 438 565 to write small previews to review/. Preview uses the local code-3d-film Playwright installation and Chrome.
- bash colab.sh provisions a T4, uses the installed Colab CLI, and releases the runtime on exit. This consumes quota. Only the bundled WebGL scene is uploaded. cloud.py checks for NVIDIA hardware and renders ten time samples per frame. The silent H.264 master is downloaded to silent.mp4.
- bash finish.sh rebuilds the soundtrack and MP4 locally from silent.mp4 with Python, NumPy and FFmpeg. mix.py uses Sound-generated metal recordings, the original kick mix and its source in the parent folder, and synthesized effects. No music. The source recordings must stay alongside the project.
