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
