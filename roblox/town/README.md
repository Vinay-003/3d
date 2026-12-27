# The Biggest Lie

An original one-minute vertical story about Kavi, his older sister Lumen and a town that rewards the first lie of each day. Mira appears as the baker.

- The-Biggest-Lie.mp4 is the finished 30 fps portrait film. SHOTS.md is the original timing plan. film.js contains the final camera moves, animation, caption cues and props.
- Run bash build.sh then node preview.mjs for local storyboard thumbnails in review/. Pass times in seconds for selected shots. Uses the shared skills installation and Atlas Encore.
- Run bash render.sh for the full 1800-frame Colab render. This consumes GPU quota and writes silent.mp4. Only the bundled visual scene and font are sent. Each run uses its own session with a cleanup trap.
- Run bash finish.sh locally with FFmpeg, Python and NumPy. It uses the two original Sound recordings in private/vo.wav and private/score.wav. The narration follows script.json with a minor spoken expansion of “gonna” reflected in the captions. mix.py adds procedural coin, clock, movement and weather effects. Keep the private folder outside Git.
- The reusable model comes from ../atlas/encore/cast.mjs. Browser font is Inter ExtraBold, distributed with its license in the shared animation kit.
