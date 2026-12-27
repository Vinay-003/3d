# Shared video workspace

Copy the [starter prompt](START.txt) into any agent with this checkout open and append your idea.
For Antigravity, copy the [master prompt](ANTIGRAVITY-MASTER.txt) for automatic workflow selection or the [short prompt](ANTIGRAVITY-SHORT.txt) for a customizable cinematic brief.

### Mix story and visuals

| Storytelling format | Animation workflow | Visual style |
|---|---|---|
| In This Town | Cinematic 3D / 3D Animator Lite | Stylized, non-blocky fantasy |
| In This Town | Roblox Atlas | Blocky fantasy |
| In This Town | Cinematic 3D / 3D Animator Lite | 529 kinetic anime |

Change any column independently. The short prompt starts with the first row. The master prompt lets the agent choose each field from your idea.

## One checkout, many agents

Use a file-capable agent with shell access. No global skills registration is needed. From the repository root run `skills/run list` for paths or `skills/run check` for a local smoke test. A new chat in this checkout reuses the installed dependencies. On a fresh Linux checkout run `skills/run setup` once. Tested with Python 3.14, Node 24, npm, curl, FFmpeg and ffprobe. Setup downloads packages and GSAP. Python dependencies and temporary output stay in skills/.runtime, Node dependencies stay beside the corresponding packages. The runner sets REMOTION_TMP and TMPDIR for its children. Allow several GB of free space. Account logins, Chrome, Colab CLI and optional Studio are machine dependencies. Credentials and installed packages stay outside version control.

- `skills/run preview` checks the setup and saves [a low-poly still](platform.png) using Chrome. Override the executable via CHROME.
- `skills/run tokens` counts text locally with o200k_base. The tokenizer may download its vocabulary on first use.
- `skills/run python script.py` runs from skills/ with the project virtual environment.
- [Production rules](../roblox/rules/COLAB.md) apply to all compatible renders. Adapt the scene bundle and time seek for each format before a final job. The Overtime launcher renders Overtime only.

## What the tests established

| Source | Use | Coverage |
|---|---|---|
| [Town](https://github.com/29Sandesh/roblox-in-this-town) | [Story recipe](STORY.md), casting, player-height cameras | All 11 references present. Luau compiled and ran against mocks. Studio MCP unavailable. |
| [Animation pack](https://github.com/29Sandesh/antigravity-animation-skills) | Code explainers, maps, exploded views, low-poly and editor templates | 23 entries including an alias. Local kit, GSAP and a low-poly WebGL still tested. Other engines, voice models and optional editor dependencies untested. |
| [Illustrated shorts](https://github.com/29Sandesh/antigravity-animated-shorts) | Flat actors in a shaded world, ink, camera and depth effects | Bridge TSX bundled. Full Remotion export and optional scenery assets untested. |
| [Hosted explainer](https://github.com/29Sandesh/zack-style-ai-video) | Shot planning and optional MuAPI generation | Five scripts parsed. Offline hinge prompt returned anatomy placeholders. Rewrite before use. No API call or charge. |

The project includes selected MIT source snapshots at [these commits](versions.txt) with upstream licenses. Excluded showcase media, demo recordings, example score, images and upstream agent configuration are unnecessary for the checks. Some original references point to omitted examples or global paths. Use this runner instead of upstream installers. Optional model downloads, hosted APIs and platform capture require separate setup.

## Avatar benchmark

Run `skills/run check` and `skills/run tokens`. Atlas builds Kavi, Lumen, Rook and Mira with 171, 183, 163 and 160 meshes. The Luau test exercises four calls with mocked services and scalar stand-ins for rotations. It verifies the requested rig and assignments only. It cannot compare native visuals, latency, rig physics or Studio tool calls.

| Text counted | Atlas | R6 |
|---|---:|---:|
| Helper definition | 63 | 238 |
| One prepared call | 5 | 5 |
| Four prepared calls counted separately | 20 | 20 |

The two wrappers have the same call spelling. Atlas reuses fully designed characters. R6 creates one plain design with different names. Neither measurement covers creating new artwork. Loading the entire Atlas generator takes 42,368 tokens versus 4,185 for the Town guide plus its character reference, very different scopes. Avoid both when calling a prepared helper. Run `skills/run tokens` for the current router size and compare it with 31,747 for reading every upstream skill. Actual plan usage depends on model, history, caching, output and tool responses. For a live comparison use fresh sessions with the same model and brief, log uncached input and output separately and compare equal-quality approved frames.

The illustrated template’s audio/mix.py expects an omitted example music module. Use the project audio workflow or supply an original score module before using that example mixer.

## Five production workflows

| Brief | Entry |
|---|---|
| 1. Atlas and native block stories | [Story guide](STORY.md) |
| 2. Hosted explainer | [Zack director](vendor/zack-style-ai-video/SKILL.md) |
| 3. Illustrated 2D-in-3D | [Cartoon short](vendor/antigravity-animated-shorts/SKILL.md) |
| 4. Animation and editing pack | [23 entries](vendor/antigravity-animation-skills/skills/) |
| 5. Normal cinematic 3D | [3D Animator Lite integration](cinematic-3d/SKILL.md) |

The original four sources retain their paths. The fifth uses a private local installation under skills/cinematic-3d/local. Run `skills/run cinematic` once on a fresh checkout after shared setup. The four-source checks and token benchmark remain scoped to vendor/. Use the same starter prompt and specify “cinematic 3D” for the fifth workflow.
