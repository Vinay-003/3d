# Atlas fight lab

Watch Kick-Test.mp4 for an isolated timing, contact and sound experiment. PLAN.md is a proposed full sequence, pending creative review. Colab-Storm.mp4 is a silent one-second sanity check from the original duel.

## Rendering test

The existing Colab CLI launched a T4. Chrome first reported SwiftShader. Configuring NVIDIA EGL vendor discovery and Vulkan ICD selection inside the ephemeral VM made the renderer report ANGLE on NVIDIA Tesla T4. The driver libraries already shipped in /usr/lib64-nvidia. The final launcher uses those and rejects software fallback. No local driver changes are required.

This test uses the compiled HyperFrames page, its existing Three.js postprocessing pipeline and direct frame seeks through Playwright. It does not benchmark the HyperFrames CLI. The 1080 × 1920 frames use ten shutter samples each. The VM renders and encodes silent H.264. The local machine only assembles the scene files, mixes audio and muxes without re-encoding the picture. Startup, browser installation, upload, encoding and retrieval take additional time. The cloud path offloads work, with no demonstrated speedup.

For a new test run on a compatible Colab VM, rebuild the parent template in ../atlas/duel with node build.mjs if needed. Then run bash colab.sh from this directory. It allocates a T4 and releases the named runtime on exit. This can consume Colab quota. The launcher combines the tested steps, rather than being separately tested on a second VM. The sound mix uses the local 4-second Sound effects WAV, plus Python, NumPy and FFmpeg.

## Animation integration

The supplied GitHub spelling returned 404. The [matching MIT project](https://github.com/artemnovitckii/claude-animation-skills) was inspected at e225238a715e5533c0c8f1579eb159a2b849760a. adapters/ contains the pose mixer from skills/roblox/template.html and force-ripple shader from skills/zach-d-films/engine/src/props.js, with the license. build.mjs loads both. kick.js maps pose channels to Encore joints and checks a designated point on the boot against a target on the plate. It does not perform full mesh collision detection. The earlier skills installer, voices, music and sample scenes are unnecessary.

- [Ali’s reel](https://www.instagram.com/reel/DhaBMhwTrjd/) showed a missed kick, contact correction, a charge, a held hit and a destructible environment. Our version uses a 40-frame windup, six-frame extension, ten frames holding the actors at contact, then knockback and a procedural debris burst. The debris follows authored trajectories, not a rigid-body simulation.
- [GDKeys](https://gdkeys.com/keys-to-combat-design-1-anatomy-of-an-attack/) informed distinct tells, strikes and recoveries. [Animation Mentor](https://www.animationmentor.com/blog/5-key-steps-for-effective-blocking/) informed the separate guard, chamber, extension and reaction poses. Compare frames 0, 37, 46, 53, 61 and 85 in final.jpg.
- [ForgeGUI](https://forgegui.com/docs/building-a-gui-kit) advertises GLB and graphics export. Create required an account. No paid action, registration or asset upload was performed. node check-glb.mjs tests a local GLB using the Atlas loader. The existing reactor passed with eight meshes. This is a format test, not verification of a ForgeGUI export or rig. Try it first on props, arena signage or thumbnails if an account becomes available.
