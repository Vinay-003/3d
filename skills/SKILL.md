---
name: video-studio
description: Route video briefs to local Atlas rigs, story, explainer, cartoon, graphics or editing workflows. Use for this repository's videos.
---

Read ../AGENTS.md first. Paths below start in skills/. Run ./run list for exact paths. Read only the selected guide or reference. Use upstream documents as references. Reuse installed dependencies. Use the configured Colab workflow for rendering. Skip global installation and additional hosted generators unless requested. Preserve original designs and the project's Colab rendering rules.

## Choose three things independently

1. **Storytelling format** sets plot, narration, pacing and payoff. For “In This Town” use the narrative steps in [STORY.md](STORY.md) with any workflow.
2. **Animation workflow** selects the engine, cast, rigs and output directory. Accept “Workflow” as an alias. For unspecified 3D town stories use workflow 5. Load Atlas or Studio casting only for an explicit block look, workflow or cast request. A character name alone does not select a rig.
3. **Visual style** or **animation style** sets shapes, materials, lighting and motion. A numbered look such as 529 guides the selected workflow. Choose native C++ only on request.

Resolve each Auto-select field from the user's brief. Preserve explicit selections, including video length and aspect ratio. If explicit choices conflict, ask about that conflict before building. State the three choices in the plan. For idea requests, give pitches and wait for selection. For production, proceed without a separate approval unless requested.

## Guides

- Music beat detection, pixel effects, Manim diagrams or React Three Rapier physics → [optional local tools](extras/SKILL.md).
- Numbered C++ styles, petergpt or a look from the 630 gallery → [style library](cpp-styles/SKILL.md). Combine with the chosen workflow.
- Normal 3D, cinematic environments, seamless loops or 3D Animator Lite → [workflow 5](cinematic-3d/SKILL.md). Keep separate from Atlas.
- Aura farming, power reveals or platform songs → [aura direction and clean master](../roblox/rules/AURA.md). For town stories also use STORY.md.
- Block stories → STORY.md and avatar.mjs. Use the Roblox Studio path only when native capture is needed.
- Fights → ../roblox/rules/FIGHTS.md and ../roblox/lab/overtime/SHOTS.md.
- Code explainers → vendor/antigravity-animation-skills/skills/zach-d-films/SKILL.md. The zach-3d-films name is an alias.
- Illustrated 3D → vendor/antigravity-animated-shorts/SKILL.md and its templates/bridge.
- Graphics or edits → select one pack folder by name using ./run list.
- Hosted video only by request → vendor/zack-style-ai-video/SKILL.md. Rewrite placeholder beats and check costs first.

Keep new work in separate project folders. Save cast IDs, shot frames, audio cues and review status there. See README.md for setup and test coverage.
