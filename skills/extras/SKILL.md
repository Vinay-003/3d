---
name: video-extras
description: Project-local audio timing, pixel effects, explanatory diagrams and React Three Fiber physics.
---

Use only the requested tool. Reuse this directory. Restore absent dependencies with `./skills/run extras` from the project root (uv, Node, Git and Pango/Cairo required). The Ubuntu amd64 fallback extracts headers locally. Commands below run from skills/extras. Keep production renders on Colab and preserve clean masters.

- [Librosa](https://github.com/librosa/librosa) · For music-led edits run `.venv/bin/python cues.py ../../audio/your-file.mp3 --fps 30 > .test/cues.json` on supplied audio. Use onsets as candidates for impacts and beats for spacing. Audition the drop, map source offsets to the edit and keep approved cues locked. Analysis does not change gain or embed music.
- [PixelFX](https://github.com/patch-gg/pixelfx) · Run `(cd pixelfx && node tools/render.mjs ice/frost-nova --sheet)`. Use records/ice/frost-nova PNG and JSON together. For stylized overlays, sample by shot time, set nearest filtering and verify alpha. Read pixelfx/NOTICE.md before distribution and avoid bundling the gallery font.
- [ManimGL](https://github.com/3b1b/manim) · For diagrams and motion paths try `.venv/bin/manimgl diagram.py Flight -ws -r 640x360 --video_dir .test`. This uses the original manimlib API. Text works without LaTeX. Check TeX dependencies before equation work.
- [React Three Rapier](https://github.com/pmndrs/react-three-rapier) · Run `node physics.mjs` for the headless drop test. Use in R3F scenes. For Atlas or Lite, simulate props separately with fixed steps, save transforms and replay by frame. Do not introduce React into an existing vanilla Three.js cast just for physics.
