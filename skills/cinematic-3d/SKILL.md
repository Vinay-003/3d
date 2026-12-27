---
name: cinematic-3d
description: Workflow 5 for non-block cinematic Three.js animation, physical objects, landscapes, atmospheric shots and seamless loops using 3D Animator Lite.
---

Use this workflow when the brief names 3D Animator Lite, normal 3D or cinematic environments. Keep Atlas, town storytelling and vertical captions opt-in here. Use the shared [Colab rules](../../roblox/rules/COLAB.md) and the user's explicit format. For fights load the shared fight guide separately.

1. Check local/3d-animator-lite/SKILL.md. If absent run `skills/run cinematic` from the repository root. Read the installed guide for this workflow only. Keep that directory private and ignored. The [upstream license](https://github.com/codesiddhant/3d-animator-lite/blob/main/LICENSE) permits sharing rendered work and restricts redistributing skill files. Never bundle the private skill in Git or Colab uploads.
2. Make a new directory in films/cinematic-3d/. Start from [Eclipse](../../films/cinematic-3d/eclipse/README.md) for an original dual-renderer shot. Default to one 8-second 1920 × 1080 loop at 30 fps. Plan the subject, lighting, camera, change and sound before writing code. For longer films plan separate shots.
3. Use native Lite for small local stills. For Colab, write independent scene code using Three.js and the shared shot interface. The cloud adapter supplies scene only. Engine-specific helpers such as Lite water and grading do not transfer automatically. Check the actual cloud adapter preview separately.
4. Review first, peak and return poses. Keep movement periodic for loops. Render on Colab with verified GPU, mix sound locally, check the encoded file and release the runtime. Keep the source, cue notes and final MP4 together. Avoid overwriting a previous film.
