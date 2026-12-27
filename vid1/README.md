# कालियागाँव

The master Kaliyagaon.mp4 runs 60 seconds at 720 × 1280, 24 fps. Clip-1.mp4 through Clip-4.mp4 contain consecutive 15-second sections. Use the master for continuous playback. The scenes use 12 animated poses a second. The final 12 output frames are black. See shots.md for timing.

## Picture

stock1.png, stock2.png and stock3.png guided the sets, costumes and props. The animation itself is procedural Three.js. scene.mjs contains the rigs, materials, blocking, lights and cameras. The stylization is simplified, especially the clothing folds, hands, faces and walk cycles.

Use Node 22+, Google Chrome, FFmpeg with libass, libx264 and rubberband, Noto Sans Devanagari Bold, and the code-3d-film runtime. The local renderer imports playwright-core 1.66.1 and three 0.188.0 from ~/.local/share/code-3d-film. To install in a fresh environment, copy package.json and package-lock.json to that directory and run npm ci there. Run the following in the film folder with fresh render paths.

```bash
node run.mjs scene.mjs review.png 270 480 12 60 proof
node run.mjs scene.mjs rebuilt.mp4 720 1280 12 60
bash finish.sh rebuilt.mp4
env/bin/python verify.py
```

finish.sh replaces master and clips. It burns captions, adds grain and vignette, holds the black ending and doubles frames. The first export uses raw.mp4 plus a revised 8–12 second shot in wrist.mp4 and a 42–45 second approach and bell strike in steps.mp4. scene.mjs already includes that revision.

## Sound and captions

The workspace includes mix.wav and each unprocessed voice segment vN-M.wav. No online service is needed to render. Edit lines (start, end, role, spoken Hindi, display text) and run env/bin/python mix.py to rebuild mix.wav and captions.ass. In display text, slash inserts a line break and brackets highlight words. Python dependencies are scipy, numpy, soundfile and pillow. verify.py checks durations, audio gaps and the last half-second and exports proof.jpg and cuts.jpg.

For changed spoken lines, voices.py uses local Piper models from rhasspy/piper-voices, hi/hi_IN, medium quality. Rohan narrates, Priyamvada plays Dadi and Pratham plays the young man. Install piper-tts and place each model and config here as rohan.onnx and rohan.onnx.json, etc. Run voices.py before mix.py. For changes to the phrase count also retire obsolete vN-M.wav files for that line. Synthesis can vary by take. The mix uses filtered noise, oscillators and resonances for sound effects. The first reveal has a speech pause from 24 seconds, with ambience cutting at 26.5. The second retains only narration from 50 to 54 seconds, followed by silence until the scrape.
