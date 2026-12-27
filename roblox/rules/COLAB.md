# Rendering on Colab

Use a named Colab GPU runtime for production renders. Author scenes locally and keep assets editable. Use the installed, authenticated Colab CLI. Check available quota and current sessions before creating a runtime. Never reuse or stop another job's session.

## Rebuild Overtime from the repository root

Requires Node, Python with NumPy, FFmpeg and ffprobe. The CLI must have access to a T4. Run these commands in a fresh checkout to avoid replacing a previous export.

```bash
(cd roblox/atlas && npm ci && cd duel && node build.mjs)
(cd roblox/lab/overtime && bash colab.sh)
colab sessions
```

The [launcher](../lab/overtime/colab.sh) creates its own session and sets an exit trap. Inspect the session list after interruptions. If a session remains, stop only the named runtime created by that run. A T4 consumes Colab quota. Save outputs before termination.

## Adapt the runner

1. Copy the Overtime runner into the new scene directory. Update the bundle, canvas selector, seek method, dimensions, frame count, fps, file names and timeout together. Overtime uses 600 frames at 30 fps. For long scenes, render numbered frame ranges and validate each range before assembling.
2. Upload only the self-contained scene bundle and required assets. Keep credentials, private generation state and unused materials local. The example renders a compiled HyperFrames page by seeking Three.js through Playwright.
3. Use [setup.py](../lab/overtime/setup.py) for Chromium and [cloud.py](../lab/overtime/cloud.py) for NVIDIA EGL and Vulkan discovery. Check the WebGL renderer string. Require NVIDIA on the T4. SwiftShader means software rendering. Diagnose driver selection before continuing.
4. Check staging at low sample counts. For final output, accumulate ten jittered samples, clamp the shutter at cuts and keep animation deterministic. Encode H.264 yuv420p on the VM. Download and probe the silent master before removing the runtime. Mix locally and copy the video stream during muxing.
5. Decode the complete MP4 with FFmpeg using -xerror. Verify dimensions, audio, duration and frame count with ffprobe. Inspect both sides of every cut, contacts, and the ending. Listen to the final encoded mix. Record GPU and render time separately from provisioning, encoding and transfer.

Overtime rendered 600 portrait frames at 1080 × 1920 on a T4 in 132 seconds before encoding and transfer. This is one measured run.
