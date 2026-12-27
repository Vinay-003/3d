# Atlas • First Light

Open Studio.html in a WebGL2 browser. Choose an actor, drag to rotate or use the wheel to zoom. Keep models/ beside the page for downloads. Open index.html for the still gallery or watch First-Light.mp4 for a 15-second story with original sound effects. The story uses Kavi and two sizes of Solstice.

## Cast

| Family | Actors in display order |
|---|---|
| Human couriers | Kavi the sky pilot, Lumen the messenger, Rook the scout, Mira the spellcaster |
| Giants | Bastion of stone, Caldera of flame, Boreal of frost, Mangrove of the forest |
| Giant robots | Kestrel with a power fist, Bunker with twin cannons, Siren with wing blades, Helix with a violet crown |
| Dragons | Solstice, Rime, Briar, Abyss |
| Hooded demons | Vesper the winged, Censer the lantern keeper, Veil the oracle, Omen the four-horned |
| Mythological interpretations | Anubis (Egyptian), Athena (Greek), Thor (Norse), Shiva (Hindu) |

## Reuse

The original models are assembled from rigid parts. Import a GLB from models/ into a glTF-compatible 3D editor and rotate named parent nodes. The figures use Y up and face +Z. They have no skinned skeleton, baked animations or Roblox Studio avatar configuration. The GLBs use display scale. Apply the scaleFactor from catalog.json to stage giants and robots alongside humans. The catalog lists extents, part counts and node names.

In a Three.js project with the same dependencies, load the character factory directly.

```js
import {make} from './cast.mjs'
const giant = make('Boreal', true)
scene.add(giant)
giant.getObjectByName('head').rotation.y = -0.35
giant.getObjectByName('elbowR').rotation.x = -1.2
```

Use make('Solstice') for the dragon. Animate wingL and wingR with opposite rotations around Z. The jaw pivots around X. See film.mjs for a full shot sequence and SHOTS.md for timing.

## Rebuild from a fresh copy

The offline gallery works without installing packages. For source builds on Linux use Node 24, Chrome at /usr/bin/google-chrome, FFmpeg with libx264 and drawtext, Lato Bold and Python 3 with NumPy. Run npm ci in a fresh extracted copy. The workspace already links to the local Three.js runtime.

- Run mkdir -p review then node run.mjs cast to export portraits and GLBs.
- Run node validate.mjs to reload the exports and generate catalog.json.
- Run node sheet.mjs and node viewer.mjs to build both galleries. Run node check.mjs to test the viewer in Chrome.
- Run bash proof.sh for a camera proof and frame-zero repeatability check.
- Run bash render.sh for picture, audio, muxing and verification. Outputs with the same names are replaced.

## First Light • HyperFrames edition

The original 720 × 1280 film is the control. The 1080 × 1920 edition uses the same 450 frames of animation at 30 fps and copies the original AAC bitstream. In the comparison the left side is enlarged with Lanczos to match the right side's native size. Inspect the wing edges, facial shadows, glow around the egg and ground under Kavi.

### Local reproduction

From this directory after npm ci in a fresh checkout, use Node 24, HyperFrames CLI 0.10.69, FFmpeg with libx264 and Lato Bold, Python 3 and a WebGL2-capable browser. The current workstation already has these dependencies. The scripts write into review/ and overwrite the new deliverables only.

1. Run `node prepare.mjs` to assemble the composition in hf/. This build reads the checked-in Atlas scene and cast, the Three.js rounded box helper and the Sky template. Keep the relative folders intact.
2. Optionally run `node test-quality.mjs` with local Chrome to inspect six moments.
3. Run `setsid -w bash quality.sh` on Linux to build, lint, render with two browser GPU workers, then mux the original sound. Edit the worker count in quality.sh to use one worker if memory is limited.
4. Run `bash compare.sh` and `python3 verify.py` to assemble and check the comparison, including decoded frame variation and identical compressed audio.

### What changes

The Sky template contributes its Three.js bundle, postprocessing, N8AO and floating-point accumulation passes. quality.js takes ten stratified shutter samples per frame over 55% of one frame interval. It jitters the lens, key light and pixel sample positions using Halton offsets. Exposure is clipped at shot boundaries. Shadow maps use PCF. The second compositor applies mipmapped bloom, neutral tone mapping, saturation and a vignette. The AO radius and bloom intensity were tuned for this scene. The original painted floor shadow is disabled and the custom sky is converted to linear light. The original flare overlays stay in the final composite. The comparison measures all of these changes together.

### Sculta modeling test

Sculta 0.5.1 can inspect the existing Kestrel GLB and build a reusable hard-surface prop. The separate eight-part assembly below stays out of the matched render. It demonstrates booleans, bevels, repeated vents and fasteners and named materials. For a future shot parent the GLB to a mech chest or arm and animate in Three.js.

```sh
sculta inspect models/Kestrel.glb
sculta eval props/reactor.pipe --scene -o props/reactor.glb --render props/reactor.png --size 480 --view iso --aa
sculta inspect props/reactor.glb
```
