# In This Town storytelling

Apply the following narrative beats across workflows. Keep the selected visual style and cast. For Cinematic 3D, skip the Atlas and Studio sections and use the cinematic rigs.

1. State one surprising rule, demonstrate it with a small consequence, then show its biggest cost. Give one recurring character an exception. Plant a recognizable object. Let a failed attempt reveal the rule's loophole and pay off the object in the last shot.
2. Keep the cast and places small. Store cast IDs, palette, prop owner, room anchors and result of each scene in the episode folder. Use player-height establishing shots, inserts for proof, and reaction closeups. Keep the skyline and travel direction consistent.
3. Plan each beat as frame range, location, speaker, action, lens, visible proof and audio cue. Screen a silent blocking pass, then align reactions and captions to the recorded words. Check the crop on a phone.
4. Read vendor/roblox-in-this-town/references/story.md for plot, camera_and_shots.md for staging or characters_and_faces.md for native casting as needed.

## Atlas quick call

Import avatar from skills/avatar.mjs as a named export. Pass Kavi, Mira, Lumen or Rook as a string. The test pose raises the right arm and turns the head. Reset those rotations for a neutral start. The cast supports elbow, knee and ankle controls. Rook lacks the mouth node, so prefer Mira, Kavi or Lumen for lip cues. Browse ../roblox/atlas/encore/Atlas.png before opening the large generator. Save the name and any changes once per role.

## Optional native R6

Use a Studio baseplate, enable Studio MCP for agent control and check classic joints with AvatarJointUpgrade disabled where available. Insert avatar.luau as a ModuleScript named Avatar under ServerScriptService. In a test scene run local actor = require(game.ServerScriptService.Avatar)("Kavi") and place it with PivotTo. This creates a plain color-block example. The name does not reproduce the Atlas design. Set clothing and accessories only from authorized assets, inspect actual attachment counts and save the verified configuration. Test the shoulders and neck in Studio before recording. Native Studio capture needs its own host. Use Colab for compatible WebGL shots and finishing work.
