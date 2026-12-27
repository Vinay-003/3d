# Make a vertical block-style lyric reel

[Original Drive folder](https://drive.google.com/drive/folders/12uy1_k-rNsyOjf5kk7i8jFuFL7Q7mrWe) · [Creator’s guide and prompts](kit/START%20HERE.pdf) · [Technical notes](voxel-song-video/SKILL.md)

The six shared items are in `kit/`. The Google Doc is saved as both PDF and searchable text. The extracted ZIP is in `voxel-song-video/`. Work on a copy so you can reuse both originals.

| Look | Watch | Plan | Source |
|---|---|---|---|
| Pastel streets, metro, night skyline, Hindi lettering | [City, 47s](kit/Reference%201%20-%20City.mp4) | [City board](kit/Storyboard%201%20-%20City.jpg) | [City](voxel-song-video/templates/city/) |
| Clouds, moon, glowing stars, Roman lettering | [Sky, 74.4s](kit/Reference%202%20-%20Sky.mp4) | [Sky board](kit/Storyboard%202%20-%20Sky.jpg) | [Sky](voxel-song-video/templates/sky/) |

## What makes it work

The animation is coded in Three.js. In Sky the first four seconds introduce the pair against the moon. From 4–8 seconds a character floats along a luminous path. The next four seconds give the couple a quiet moment together without text. City uses a different trick around 20–25 seconds. The couple stays in place as the crescent moon gives way to sunrise. A change of lighting can tell the story without adding more characters or props.

## First project

1. Choose 15–20 seconds of your own audio for a first test. Supply exact words, one phrase per line, and choose Hindi or Roman lettering. Both template MP3s are silent. The finished examples have sound.
2. Copy the Sky folder to a new project. Replace assets/song.mp3. Set both durations in index.html and update the end times in film.js. Rewrite the scene and word schedules for the new clip, removing unused scenes. For manual timing, mark each word onset by ear. For longer tracks the bundled scripts/transcribe.py uses Demucs and faster-whisper to estimate timings. Check against the recording.
3. Design one action per phrase. In Sky, edit film.js (SC for scenes, PH for timed words, AC for acting, CM and WD for camera moves), cast.js for faces and clothes, and sky.js for scenery. City uses SHOTS in film.js and world.js for scenery. Check the font in index.html for the chosen script.
4. Review one frame per scene before rendering. Put words in the upper third, use two lines at most and keep faces unobstructed. Check contrast against the brightest part of the sky.
5. The kit specifies Node 22+, FFmpeg and HyperFrames. From the copied project, the creator’s render command is `npx hyperframes render --fps 30 --quality high -o ../video.mp4`. Review the 1080×1920 output on a phone with sound. Check the first and last words, transitions and any lettering near the app controls. The reference MP4s are 720×1280.
6. For a Roblox-like look, give the original characters wider torsos, chunky jointed limbs and simple expressive faces in cast.js. Adjust hand positions and camera framing after changing proportions. Keep the timing system.

## Starter brief to paste with your audio

Use a copy of the Sky template. Make a 16-second vertical reel with two original block avatars in a floating train station at sunset. Use my supplied words and audio. At 0–4s a paper plane lands beside the first avatar. At 4–8s they unfold it and recognize a drawing. At 8–12s follow their gaze across the tracks as a train clears the platform. At 12–16s reveal the second avatar waving, then send a plane toward camera to loop the opening. Adjust these beats to match the recording. Show a timed storyboard and flag uncertain words before rendering.

The phone section of the creator’s guide describes a separate Muse workflow using a reference clip and prompts. The desktop templates give direct control of each word and pose.

## Style rules

See [project guidance](AGENTS.md) and the [ARC LAB Style Bible v1.4](rules/ARC_LAB_STYLE_BIBLE.md) for camera moves, pacing and storytelling.

## Atlas cast and film

[Rotate the 24 models](atlas/Studio.html) · [Watch First Light](atlas/First-Light.mp4) · [Reuse guide](atlas/README.md)
