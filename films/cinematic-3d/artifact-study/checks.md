# Technical Preflight — `artifact-study` (Draft Only)

Status: **DRAFT / NO RENDER**. Technical checks only for a 30 s, 1080×1920, 30 fps (`900` frames: `0..899`) anime battle using 3D Animator Lite, React Three Rapier, PixelFX, ManimGL, Librosa, local Aura track, and style `529`.

## 1. Spec & Boundary Gates

- [ ] Format locked: `1080×1920`, `30 fps`, `900` frames, audio `48 kHz` (`1,600` samples/frame).
- [ ] Repo boundaries respected:
  - Keep project isolated under `films/cinematic-3d/artifact-study/`.
  - Reuse existing `skills/extras/` dependencies; do not install global copies.
  - Keep `local/3d-animator-lite/` private and excluded from Git and Colab uploads.
  - Do **not** start full/comparison GPU renders locally; use Colab T4 with verified NVIDIA EGL/Vulkan renderer when approved.
- [ ] Output separation: keep editable audio stems and a clean master (no platform song baked into the clean master).

## 2. Fixed-Step Physics Replay (Rapier → Lite / Three.js)

- [ ] **No React injection**: do not wrap a vanilla Three.js / Lite scene in React solely for physics. Run React Three Rapier headlessly/separately for props and debris.
- [ ] **Deterministic fixed step**: step Rapier with a constant `dt` (fixed substeps per `1/30 s` frame, e.g., `60 Hz` or `120 Hz` accumulator with zero variable wall-clock delta).
- [ ] **Baked replay cache**: export per-frame transforms (`position`, `quaternion`, `scale`, `active/visible`) indexed by integer frame `0..899` (e.g., JSON or typed binary buffer) and commit/lock the bake hash alongside the cue sheet.
- [ ] **Handoff continuity**: at every release/break event, initialize detached rigid bodies from the **last attached world-space transform** and carry inherited linear/angular velocity forward.
- [ ] **Frame-seek parity**: local Lite stills and the Colab Three.js scene adapter must read the exact same frame index `f` directly from the bake—no accumulated runtime state, so random/out-of-order frame seeking produces identical poses.
- [ ] **Cut clamping**: disable motion interpolation / clamp jittered shutter accumulation across hard cuts so baked transforms never bleed across cut boundaries.

## 3. Hit Sync & Audio–Visual Lock

- [ ] **Single frame clock**: drive animation, Rapier replay, PixelFX sampling, ManimGL overlays, and audio placement from one canonical frame sheet at `30 fps`.
- [ ] **Librosa cue lock**: existing [cues.json](file:///home/mylappy/Projects/video/films/cinematic-3d/artifact-study/cues.json) (`fps: 30`, `bpm: 83.35`) provides beat/onset **candidates** only.
  - Manually audition the drop/peaks on the supplied local Aura track.
  - Record source-track offset → edit-frame mapping and version identifier; lock approved cues before blocking.
  - Confirm analysis did not alter gain or embed audio.
- [ ] **Sample-accurate offset formula**: convert every locked hit frame with `sample = round(frame * 48000 / 30)`.
- [ ] **Transient trimming**: strip leading silence from impact/foley WAVs so audible transients land on the exact contact frame (not container start).
- [ ] **Contact verification (world space)**:
  - Check both marker pairs and **actual meshes** across every contact frame (profile and overhead views).
  - Verify supporting ankle world-space anchor (no foot slide/penetration) and weapon grip alignment.
- [ ] **Pre/post hit separation**:
  - Start air movement / whoosh SFX **before** the contact frame.
  - Duck the ambience/music bed before major impacts.
  - Separate initial crack, descending low thump/bass release, environmental crash, and staggered debris impacts with room for tail decay.
  - Leave feints without punch impacts (small grip/cloth click only).
- [ ] **Local Aura track rules**:
  - Align reveal music start to the first visible impact frame before the pose.
  - Verify silence on the music track outside approved reveal windows; keep equal cue strength across repeats.
  - For non-final cues, exit at the end of a full rhythmic phrase with a short decay before the next attack.
  - Avoid early fade on the final reveal through the last frame.
- [ ] **Loudness & encode guardrails**: target `-15 LUFS`, `-2 dBTP` ceiling before AAC encoding. Audition stereo and mono for sync, harshness, repeated whooshes, clipping, and end decay.

## 4. Tool & Style `529` Preflight

- [ ] **3D Animator Lite ↔ Colab adapter**: flag any Lite-only helpers (water, grading, post) because the cloud adapter supplies `scene` only. Verify adapter preview parity before full render.
- [ ] **PixelFX**:
  - Load PNG sprite sheet and matching JSON metadata **together**.
  - Sample deterministically by shot time / integer frame; disable interpolation (`nearest` filtering) and verify alpha premultiplication/edges.
  - Check `skills/extras/pixelfx/NOTICE.md` before distribution; do not bundle the gallery font.
- [ ] **ManimGL**:
  - Use original `manimlib` API only.
  - Verify TeX dependencies locally before any equation assets (plain text requires no LaTeX).
  - Lock overlay frame rate to `30 fps` and verify alpha/compositing alignment.
- [ ] **Style `529` bridge**:
  - Export and save `./skills/run style brief 529` JSON inside `films/cinematic-3d/artifact-study/`.
  - Treat the brief as look/timing direction, not an automatic shader.
  - Use exact 24→30 fps duration mapping (rounded half up): frames `26 → 33`, `34 → 43`, `62–83 → 78–104`.
  - If using staggered splash impacts (`0.25 s`), quantize explicitly to `30 fps` (`7.5` frames → locked integer frame delta documented in the cue sheet).
  - Keep the native C++ extraction path separate from Lite unless explicitly requested.

## 5. Final Pre-Render Sign-Off (Do Not Execute Yet)

- [ ] Silent motion pass passes contact/anchor/clipping checks with effects off.
- [ ] Fixed-step Rapier bake produces identical transforms across repeated seeks (`frame A → B → A`).
- [ ] Every locked hit frame matches audio transient sample offset (`±0` frames).
- [ ] Colab session quota checked and isolated named runtime ready; post-render `ffmpeg -xerror` full decode + `ffprobe` dimension/fps/duration/stream check planned.
