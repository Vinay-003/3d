---
name: cpp-styles
description: Apply a numbered animation recipe to Atlas or Lite, or extract an isolated native C++ scene.
---

# Style library

Use the [gallery](https://cpp-3d-styles.petergostev.chatgpt.site/) and [MIT source](https://github.com/petergpt/cpp-3d-styles) as references. The first command downloads the checksum-pinned v1.0.0 skill into this folder's ignored cache. Reuse it offline. The compact package omits most movies.

From the project root run `./skills/run style find "rain soaked neon reflections"` if no ID is given. Read only the chosen recipe with `./skills/run style brief 529`. Save that JSON in the episode folder. Use `./skills/run style code 529` for source locations.

## Default path for existing shows

Keep the requested workflow, cast, story, soundtrack cues, aspect and Colab pipeline. Apply selected palette colors to materials and lights, translate the camera and pose notes into the scene code, and use the risk and check fields for shot review. A brief is direction for the agent, never an automatic shader. Map reference frames to seconds at the study's own fps before fitting them to the project's shot. Preserve locked soundtrack hits. Compare a representative pose and motion against the intended look.

For 529 the 24 fps study loads through frame 26, extends at 34 and sweeps at 62–83. At 30 fps with unchanged duration those are frames 33, 43 and 78–104 rounded half up. Use actual weapon transforms for the arc, delay cloth and check foot contact. Stagger splash impacts by 0.25 s. Use a new subject and original staging.

## Native path for a specific rendering technique

For explicit C++ requests or looks that depend on the original rasterizer, run `./skills/run style extract 529 films/cpp-styles/study-529` into a fresh directory. Read its README and inspect source and tools before executing. Retain LICENSE.upstream with adapted source. For this study run `bash run.sh --preview 76` inside the extracted directory. Its reference is silent 1024 × 576 at 24 fps. Adapt framing and timing before production. Keep this path separate from Atlas and Lite. It requires a compiler and does not inherit WebGL acceleration. Follow the shared Colab rules for full renders using the reviewed native build on the runtime, then mix and verify locally. No dedicated native Colab launcher is included.
