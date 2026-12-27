# First Light • Encore

Open Studio.html for a turntable or index.html for the portrait gallery. Keep the models folder next to both pages. Each GLB includes Sculta geometry on named articulated parts. These are rigid, poseable models. Film acting is in code and is not baked into the GLBs.

## Comparison

Encore-Compare.mp4 puts the previous 1080p HyperFrames render on the left and Encore on the right. First-Light-Encore.mp4 is the clean vertical film. Both use the camera and cues in ../SHOTS.md, with no new musical or dialogue layer.

- 0–75. Kavi bends his knees, the scarf catches the air and the satchel turns with the torso.
- 75–135. The gaze rises, brows lift and the mouth opens in surprise.
- 135–210. The adult's neck follows the head and the pupils track the egg.
- 210–285. Kavi lowers his gaze and flinches at the hatch.
- 285–345. A smaller hatchling opens its jaw on the chirps and folds its wings.
- 345–450. The adult closes the distance using both snouts' world coordinates.

## Studio and assets

The eight local Sculta designs in parts/ are used across 24 characters. The optic, pack, buckle, perforated crest, slotted grille, horn band, scale and shoulder plume use the OBJ coordinate plane as a front face. detail.js places them and defines facial controls. In cast.mjs, call make('Kavi') or make('Solstice') and adjust named nodes such as lidL, irisL or browR. The character catalog includes mesh counts, Sculta mesh instances and joint names. Motion for the short is specific to Kavi and the two versions of Solstice.

## Rebuild in the Atlas project

Use the parent Atlas dependencies plus Sculta 0.5.1 and HyperFrames 0.10.69. Keep the baseline source, Sky kit and previous 1080p video in their original locations. From this directory run the following.

- Run mkdir -p review portraits models then node build.mjs to compile the parts, cast and film. Edit detail.js and acting.js before building. The generated cast.mjs and film.mjs are overwritten.
- Run node export.mjs cast, node validate.mjs, node sheet.mjs, node viewer.mjs and node check.mjs for the GLBs, manifest, gallery and viewer.
- Run node prepare.mjs and node test.mjs for sample frames. Run setsid -w bash render.sh for the full 10-sample render, comparison and verification. To rerender, move any old review/hq.mp4 aside first.
