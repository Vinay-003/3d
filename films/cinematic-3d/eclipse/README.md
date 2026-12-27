# Eclipse

An original eight-second loop. A lantern-lit sailboat rocks between layered mountains. At four seconds the eclipse reaches totality, the wind swells and amber light washes across the water. The camera returns to its starting position by eight seconds. Stereo wind, shore and bubble effects are generated locally.

Run from this folder after shared setup and `skills/run cinematic` at the repository root. The test used Chrome and Node 24.

- Native stills — `node ../../../skills/cinematic-3d/local/3d-animator-lite/render.mjs --stills=0,4 --size=480x270 --n=1 .`
- Production preview — `bash build.sh && node preview.mjs`. See out/0.png through out/8.png. This adapter uses an independent color pipeline.
- Render — `bash render.sh` provisions a Colab T4, uploads only the compiled original scene and Three.js, downloads the silent master and releases its own session. If SESSION is provided it uses that prepared runtime and leaves cleanup to its owner.
- Finish — `bash finish.sh` adds the procedural ambience, decodes the result and writes the poster. The editable sources are shot.js and sea.py. The final deliverable is Eclipse.mp4.

For another design copy the source files into a sibling directory. Update duration, frame count, output names, camera aspect and sound together. This test used 240 frames at 30 fps. Native stills and the independent production preview were checked separately. Colab reported NVIDIA T4 and the downloaded file decoded at 1920 × 1080.
