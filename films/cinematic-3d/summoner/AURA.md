# The Weakest Summoner • cinematic pose edit

Use Summoner-Reveal-Sync.mp4 for the checkpoint edit and Summoner-Holds-Clean.mp4 for the matching music-free cut. Earlier 48-second exports use the original staging.

| 30 fps frame | Pose window | Staging |
|---|---|---|
| 234 | 7.80–10.80 s | Sister folds her arms as the stone giant settles. |
| 558 | 18.60–21.60 s | Rival lowers his hands to his hips under the dragon. |
| 1170 | 39.00–42.00 s | King leans on one hand and crosses his legs. Cut wide to the kneeling court. |

The first two shots add three seconds each. The throne uses the existing break in the narration. Music begins on the summoning flashes, before the pose. Frames 169 and 491 start at 5.633 and 16.367 seconds. Each plays four measured rhythmic cycles (5.714 seconds) from the supplied MP3's 4.41-second attack, then releases into a short tail. Frame 1170 starts the crown cue at 39 seconds. The song runs uninterrupted to 54 seconds through the bow and final whisper. Use the same gain for all three.

## Rebuild

Run bash build-pose.sh from this folder with the existing shared Summoner checkout and generated out/lite HTML and font. Check poses with node preview.mjs pose 9 20 41 from films/summoner. Follow the repository Colab instructions and initialize a fresh named GPU session with the cinematic runner setup.py. Export SESSION and run bash cloud-pose.sh here. Once /content/pose.done appears, download /content/pose.mp4 to films/summoner/out/pose.mp4. Keep the matching Summoner-Holds-Clean.mp4 as the picture source. Run python3 mix-pose.py here with the local stereo mix, FX and supplied song available. Check both exports and stop the dedicated session.
