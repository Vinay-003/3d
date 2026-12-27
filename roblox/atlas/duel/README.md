# Storm Circuit

A 15-second, 30 fps portrait action scene starring Kestrel and Helix. The original fight was staged on a rooftop with luminous blades, a shock field, jet-assisted movement and rain. Character assets come from the Atlas Encore cast. The sound is synthesized locally from oscillators, filtered noise and impulse envelopes. No music or dialogue.

## Build

Keep this folder inside roblox/atlas beside encore/. Use the Atlas dependencies, HyperFrames 0.10.69, FFmpeg, Python 3 and NumPy. Run all commands in this directory.

- Read SHOTS.md for the timed beats.
- Edit storm.js for staging, lights, character posing and cameras. Change sound.py for the impact cues.
- Run bash draft.sh for a contact sheet or bash motion.sh for a 10 fps draft. The preview requires local Chrome.
- Run setsid -w bash render.sh for the full film. The 10-sample exposure is reset at each camera cut. Generated intermediate files live under hf/ and review/. Move any existing review/picture.mp4 before rerendering.
- Run bash finish.sh to remix the audio while retaining the rendered picture. Run python3 verify.py to check decoding, frame count, timing and frame variation.

Storm-Circuit.mp4 is the finished film. The fight choreography is defined in storm.js and does not change the underlying GLB files.
