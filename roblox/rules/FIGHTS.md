# Fight animation and sound

Use [Overtime's shot list](../lab/overtime/SHOTS.md), [pose code](../lab/overtime/fight.js) and [sound mixer](../lab/overtime/mix.py) as working examples. Frame numbers below assume 30 fps. Scale durations when the frame rate changes.

## Plan the exchange

Give each fighter a preferred range, a recognizable attack and a vulnerability. For each beat, write the frame range, tell, attack, defense, contact point, consequence, recovery, camera and sound. Track who has the advantage. A missed attack should leave an opening. An injury should affect the next move.

Show a pattern, then exploit it. In Overtime the first jab at frame 63 precedes a cross at 86 and a counter at 96. Repeat the framing and jab at 216. Show the shoulder loading again, hold back the cross, catch the exposed staff at 250 and break it at 286. Separate the charge, kick, crash, comeback, lost armor and final exchange. Let the last pose show the cost to both fighters.

## Block and refine

- Start with a silent wide pass. Draw a clear silhouette for guard, anticipation, extension, contact, recoil and recovery. Angle the shoulders and hips independently. Lead with the gaze, shift weight to the support foot, rotate through the chest, then extend the elbow or knee. Offset the head, hands and trailing foot during recovery.
- Anchor the supporting ankle in world space. Solve the knee from hip height and foot reach. Lift the traveling heel, then compress on landing. Check sliding and penetration in profile and from above.
- Give weapons grip markers. Keep the shaft aligned between the hands during a grab. Put the weapon on the camera-facing side if the torso hides it. At release start detached parts at the last attached transform and carry their momentum through the cut.
- Measure contact in world space. The kick checks a boot marker against the chest plate during the hold. Inspect the actual meshes too. For punches, test fist and guard markers, head clearance and reach through every contact frame.
- Reserve long holds for exceptional force. The kick uses a 40-frame charge, six-frame extension, contact at 362, release at 372 and tower breakup at 386. Try shorter holds for quick blows. Compress on contact, then accelerate the recoil. Vary timing between exchanges.
- Keep screen direction stable. Use a low angle for a sweep, an overhead view for a dodge, a close shot for the feint and a wider view for knockback. Check foreground buildings, clipping, rain continuity and the destination of a launched fighter.
- Apply trails during the swing, a brief flash, sparks and a localized ripple at impact, then a decaying camera impulse. Let debris travel in arcs and settle. Carry damage forward. Check the action without effects before grading.

## Build the sound from the same frame sheet

1. Convert frames to sample offsets with round(frame × sampleRate / fps). At 48 kHz and 30 fps each frame spans 1,600 samples. Align the audible transient, trimming leading silence from each source.
2. Lay a quiet stereo environment under the scene. Give the staff a metallic ring, the gauntlet a shorter crunch and the jets a rising mechanical texture. Place footfalls on plants and servo ticks on loading joints.
3. Start the air movement before contact. Change pitch, length, level and pan with speed, mass and direction. Leave the feint without a punch impact. Use a small grip click instead.
4. Layer a short crack, resonant metal and a descending low thump. Duck the bed before major hits. Separate initial contact, bass release and environmental crash. Scatter smaller debris impacts after the main transient. Preserve room for the tail.
5. Vary repeated samples and control loudness. Overtime uses short asymmetric reflections, a -15 LUFS normalization target and -2 dBTP ceiling before AAC encoding. Listen in stereo and mono. Check sync, repeated whooshes, harshness, clipping and the final decay on the exported MP4.

## References

[Ali's kick breakdown](https://www.instagram.com/reel/DhaBMhwTrjd/) informed the contact hold and destruction. [GDKeys](https://gdkeys.com/keys-to-combat-design-1-anatomy-of-an-attack/) covers attack phases. [Animation Mentor](https://www.animationmentor.com/blog/5-key-steps-for-effective-blocking/) covers pose blocking. The [MIT adapters](../lab/adapters/) preserve the license for pose blending and ripple effects.
