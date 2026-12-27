# ARC LAB STYLE BIBLE

Version 1.4 · built from three reference videos · now connected to a 3D animation engine (section 13)

| Ref | File | Length | What it is |
|---|---|---|---|
| **A** | 8334 | 106.2 s | Narrated story. Bright day, then colour drains, then night. Sans captions. |
| **B** | 8335 | 40.1 s | Dialogue story. Night, neon rim light. Metallic serif captions. |
| **C** | 8402 | 33.0 s | Dialogue story, "III" in a series. Darkest and fastest. Same metallic serif, plus one graphic counter. |

**How to read the tags**

- **[M]** Measured from the frames or the audio.
- **[O]** Observed by eye, frame by frame.
- **[R]** My recommendation. It is not in the references. Change it freely.

**Three facts that shape everything below**

1. All three references are **fully 3D-animated**. There is no talking head, no real skin and no physical camera in any of them. Section 9 translates the style to live footage, and that whole section is [R].
2. A and B/C are **two different looks**. ARC LAB needs one default, so this guide uses **B/C as the house look** and keeps A as the "narrated" variant. [R]
3. The audio was measured (level, timing, spectrum) but not listened to. Names of instruments, genres or sound types are therefore marked as inferred.

---

## 1. The identity in one page

**One sentence:** a calm subject in a loud world. Pressure builds around a character who barely reacts, sound drops out, and one precisely timed hit releases it.

The ten rules that make a video feel like ARC LAB:

1. **The subject stays calm; everything else moves.** Small face changes, big environment.
2. **Hook on frame 0.** Text, subject and threat are all visible in the first frame. No logo, no fade-in, no greeting.
3. **Average shot is 1.4 to 1.9 s**, cut on meaning and not on the beat.
4. **The camera is nearly always moving, and always for a reason.** Push in = importance. Pull out = scale or consequence.
5. **Hard cuts only.** Energy comes from what is inside the shot, not from transition effects.
6. **Silence before the biggest moments.** 0.1 to 1.1 s of near-nothing, then the hit.
7. **Hits land on the exact frame** of the contact, flash or cut. Error allowed: 1 frame.
8. **Colour tells the story.** Dark blue-violet world, warm subject, one accent colour with a meaning.
9. **Two or three words at a time.** One key word is larger or gold.
10. **End on a button.** Last line or last image, then stop. No outro.

---

## 2. Colour grading

### 2.1 Measured values

Luma is 0 to 255. "Black / mid / bright" are the 5th, 50th and 95th percentiles, typical per shot. Lab lightness is 0 to 100. [M]

| Section | Lightness black / mid / bright | Average chroma | Character |
|---|---|---|---|
| A, day | 7 / 45 / 84 | 24 | Bright, blue sky, warm stone |
| A, drained | 13 / 56 / 81 | 17 | World turns blue-grey, subject keeps colour |
| A, night | 1 / 32 / 73 | 23 | Deep navy with silver light |
| B, opening | 1 / 27 / 63 | 23 | Navy, violet, orange |
| B, power section | 1 / 22 / 69 | 27 | Blue-violet dominant |
| B, monochrome | 0 / 17 / 71 | 14 | Almost black and white, cold |
| B, finale | 2 / 26 / 77 | 33 | Violet-blue, strongest colour |
| C, whole video | 0 / 14 / 71 | 25 | Black-heavy, neon edges |

**What this says for the house look (B and C):** blacks sit at true black, the mid-tones are low, and highlights mostly stop around 63 to 77, so only light sources and flashes reach white. Contrast comes from dark mids, not from blown highlights.

### 2.2 Palette

Dominant tones sampled from the frames [M]:

| Role | Hex |
|---|---|
| Base black-violet | `#0A0416` `#0D0720` |
| Deep blue-violet | `#180B52` `#1E1764` `#141652` |
| Mid blue-violet | `#443A97` `#4E3A96` `#595EA1` |
| Cool light | `#9CA0C6` `#B8BFDD` `#C8D1E1` |
| Warm ember (small areas only, C) | `#A74133` |
| Daylight blue (A only) | `#3F70AA` `#19378C` |
| Neutral stone (A only) | `#A09C93` |

Accent hues seen on light sources: **amber/gold, red, magenta, white-blue**. [O]

### 2.3 Colour has fixed meanings [O]

| Colour | Meaning | Use |
|---|---|---|
| Gold / amber | Status, authority, the "big" claim | Key words, halos, rival power |
| White / silver-blue | The subject's own power | Eye glint, cracks, light trails |
| Red | Active threat | Only while the threat is live |
| Deep violet-blue | The world | Backgrounds and shadows |
| No colour | The world loses control | One section per video at most |

**Signature move: selective drain.** In A, the environment loses its colour in roughly half a second to one second while the subject stays fully saturated. In B, the world goes nearly monochrome for 5 s and then returns. Use it **once** per video, at the turning point.

### 2.4 Rules

- Set blacks at 0 to 2 IRE in night scenes. Do not lift or fade them.
- Keep the average image dark (mid-tone lightness 14 to 30) for the house look.
- Shadows lean blue-violet. Subject stays warm. Separation comes from hue first, brightness second.
- Rim light or a glow edge separates subject from a dark background in nearly every wide shot in B and C.
- Bloom is allowed only on real light sources: eyes, cracks, neon lines, halos.
- Vignette: soft and barely visible (A shows a light one). No film grain, dust, light leaks or VHS looks appear anywhere. [O]
- Match every shot in a scene to one chosen hero frame. Colour may change **between story beats**, never randomly between neighbouring shots.

---

## 3. Camera movement and motion

Every move in the references is a **3D virtual camera**: parallax is real, and foreground objects cross the lens. It is not a flat digital zoom. [O] Text pops, the flash frames and the counter are 2D layers added on top. [O]

### 3.1 How often the camera moves [M]

| Ref | Push in | Pull out | Nearly fixed framing size | Shots |
|---|---|---|---|---|
| A | 29 | 10 | 17 | 56 |
| B | 12 | 4 | 6 | 22 |
| C | 12 | 11 | 1 | 24 |

"Nearly fixed" means the subject size changes less than 5%. Many of those shots still drift, pan or orbit.

### 3.2 Move library

Sizes are the change in subject scale over the shot. [M]

| Move | Measured size and time | Easing | When |
|---|---|---|---|
| **Creep** | +5 to 17% over 1.5 to 2.8 s | Linear | Quiet lines, listening, dread |
| **Standard push** | +25 to 55% over 1.3 to 2.3 s | Soft ease in and out | A line that matters, a reaction |
| **Accelerating push** | 1.0 to 4.3× over 2.7 s; the first 0.4 s barely moves | Slow start, soft landing | Introducing the main character |
| **Crash push** | 1.0 to 3.7× over 1.1 s, then hold | Fast middle, dead stop | Authority enters, shouted line |
| **Snap push / pull** | Full reframe in 3 to 4 frames, then hold | Almost instant | Punchline or comic scale change |
| **Reveal pull** | 1.0 to 0.16× over 1.5 s, most of it in the first 0.8 s | Fast start, long soft tail | Straight after an impact |
| **Crane-out** | 1.0 to 0.2× over 2.2 s | Continuous ease | Showing how big the consequence is |
| **Whip-tilt** | Face to object in about 10 frames | Fast middle | Following something dropped |

### 3.3 Easing

- Default curve: ease in 30%, ease out 70%. Moves **settle**; they do not stop at full speed unless it is a crash push.
- After an impact, reverse it: maximum speed at frame 1, long slow tail.
- Start the move at or before the cut. Most shots are already moving on their first frame.

### 3.4 Shake

- Only on physical impacts. [O]
- Size: **1.5 to 2.8% of the frame** on the first 1 to 3 frames, for most hits. [M]
- Decay: almost gone within **about 6 frames** (0.2 s). [M]
- No handheld wobble, no looping shake, no shake on text-only moments.

### 3.5 Motion blur and speed

- Fast moves in A and B are almost blur-free; frames stay crisp even in 4-frame snaps. C shows light blur on its heaviest impact. [O]
- No speed ramps on footage were found. The feeling of ramping comes from camera easing. [O]
- [R] For live footage use a natural 180° shutter look. Add no blur to digital zooms under 30%, and a light amount on snaps.

---

## 4. Cutting and pacing

### 4.1 Measured pacing [M]

| | A | B | C |
|---|---|---|---|
| Shots | 56 | 22 | 24 |
| Average shot | 1.90 s | 1.82 s | 1.37 s |
| Median shot | 1.73 s | 1.42 s | 1.40 s |
| Shortest / longest | 1.03 / 4.67 s | 0.13 / 5.80 s | 0.27 / 2.83 s |
| Shots under 1 s | 0 | 5 | 8 |
| Cuts per minute | 31 | 31 | 42 |
| Average shot, first / middle / last third | 1.79 / 1.76 / 2.24 s | 2.34 / 1.82 / 1.42 s | 1.02 / 1.55 / 1.82 s |

**Reading it:** pace is not constant. B accelerates into its climax. A and C open fast and then give the ending room to breathe.

### 4.2 Transition inventory

| Type | Count | Where |
|---|---|---|
| Hard cut | 98 of 99 | Everywhere |
| Dissolve through white haze, about 5 frames plus a short haze tail | 1 | A, 4.3 s: leaving the flash-forward hook and starting the story |

White **flash frames** (1 frame each) appear three times in A, at 3.57, 43.47 and 83.50 s. They mark a hit. They are not used as a transition device. [M]

**Not found anywhere:** spin, glitch, slide, zoom-blur, page, ink or light-leak transitions. [O]

### 4.3 Where to cut

- **On meaning.** In A, 43 of 55 cuts land together with a new caption phrase. [M]
- **Not on the beat.** Cut positions against the beat grid are random in A and only loosely aligned in B and C. [M] Story comes first; put **impacts** on the beat when you can.
- **Voice may lead the picture.** In B and C the next line's text often appears 1 to 7 frames *before* the cut (a J-cut). [M] This is the main reason fast cutting feels smooth.
- **Change size clearly.** Wide to close, or low angle to top-down. Avoid two similar framings in a row. [O]
- **Escalate reactions fast.** In B, the climax uses shots of 0.13, 0.73, 0.20 and 0.50 s: face, impact, wide, face. [M]
- **Then hold.** Follow a burst with a shot of 2.5 s or more. In B, a 3.6 s crane-out follows. [M]

### 4.4 Holding attention

Something new happens every **1 to 1.5 s**: a cut, a move, a new word, a light change or a sound. When a shot runs longer than 2.5 s, it carries a continuous camera move *and* an internal event. [O]

### 4.5 Removing gaps without harshness

- A is narrated with about 3 captions every 2.5 s and almost no dead air; only 3% of its audio is near-silent. In B it is 7% and in C 8%, and the longer silences are placed on purpose. [M]
- Remove breaths and accidental pauses. **Keep** dramatic pauses, and mark them so nobody trims them later.
- [R] Trim to 2 to 4 frames before the first consonant and 4 to 6 frames after the last sound, with a 1 to 2 frame audio crossfade on each join and continuous room tone or music underneath.

---

## 5. Typography

### 5.1 Two systems. Never mix them in one video.

**System 1: METALLIC SERIF (house default, from B and C)**

| Property | Value |
|---|---|
| Typeface | **Palatino Bold**. Best match of 293 fonts tested, near-identical shapes. [M] Free equivalent: TeX Gyre Pagella Bold. |
| Support words | Lowercase or sentence case, **silver** |
| Key word | Capitals or larger size, **gold** |
| Silver gradient, top to bottom | `#F9FDFF` → `#D7E3F4` → `#CBD7E7`, dark edge |
| Gold gradient, top to bottom | `#FFFAEC` → `#FDF4E4` → `#F1CD94` → `#FFECBD`, dark edge |
| Finish | Hard horizon line through the letters, thin bevel, soft dark shadow. No thick stroke, no box. |

**System 2: CLEAN SANS (narrated variant, from A)**

| Property | Value |
|---|---|
| Typeface | **Poppins ExtraBold**, capitals. Matched by letter shape. [O] |
| Fill / edge | White, with a black outline of about 6 to 7 px at 1080p and a soft shadow |
| Key word | One word coloured to match its meaning |
| Accent colours | gold `#F8CC49`, orange `#F5973F`, green `#9ED25A`, violet `#615BD2`, grey `#797779` for "nothing" words [M] |

### 5.2 Sizes on a 1080 × 1920 canvas [M, scaled from 720p]

| Level | Serif | Sans |
|---|---|---|
| Normal line | 100 to 115 px | 56 px |
| Emphasis line | 125 to 150 px | same size, coloured |
| Peak word (1 or 2 per video) | 205 to 215 px | not used |
| Hook title | not used | 84 px |
| Small label | 47 px, letter-spaced | not used |

The peak word is about **twice** the size of a normal line.

### 5.3 Position

- Centred horizontally in most shots, and moved sideways only to clear a face or action. [O]
- A: caption centre at **67%** of frame height, dropping to about 81% when a close-up would be covered. [M]
- B and C: usually **68 to 85%**, moving to the **top 11 to 19%** when the lower frame is busy. [O]
- Never over eyes or mouth.
- [R] On Reels, stay above 80% and keep 60 px side margins so the interface does not cover the text.

### 5.4 Rhythm

- A: about 330 words, about 117 caption cards, **2 to 4 words per card, 0.8 s median**. [M]
- B: about 25 words in 40 s. C: about 52 words in 33 s. [O] Let action play without text.
- In B and C, lines **build word by word** with the voice, and the last word is the big one.
- One idea per card. At most two lines.

### 5.5 Text animation recipes [M]

At 30 fps:

| Name | Scale | Frames | Use |
|---|---|---|---|
| **Pop** | 93 → 97 → 100% | 2 | Every normal sans caption |
| **Rise** | 96 → 100%, ease out | 8 | Normal serif lines |
| **Slam** | 119 to 121 → 100%, ease out | 4 to 5 | Key numbers and power words |
| **Soft slam** | 108 → 100% | 6 | Final word of a line |
| **Title settle** | 110 → 100% | 4 | Hook title at frame 0 |

- **Exit:** normal captions simply switch off or are replaced. Only the hook title fades out, over about 7 frames.
- **Light sweep:** in A, a white highlight crosses one gold line left to right in about 10 frames. Used once.
- **Physical joke:** in A, the second line lands and knocks the first one loose; it tilts, dims and drops over about 10 frames. Used once, on the best line.
- No bouncing, typewriter, wave, glitch or 3D-spin text.

### 5.6 Your own standing rules

Words such as *save*, *share* and *follow* go on screen in **Helvetica** with a highlight colour, as you asked earlier. None of the references contain a call to action. [R] Place it after the button line, for 1 s or less, so it does not weaken the ending.

---

## 6. Motion graphics

The references use very few graphics. That restraint is part of the style.

- **One graphic system per video.** C has a single counter: a thin gold arc with small diamond marks, a large percentage, a letter-spaced label and a hairline bar. It appears early, is explained once, and returns as the final punchline. [O]
- **Build it in layers:** frame fades in over about 8 to 10 frames, then the number slams, then the label. [O]
- **Graphics carry story information.** If the video still makes sense without the graphic, remove it.
- **Physical light instead of decoration:** cracks, shockwave rings, light trails, floating debris and four-point star glints belong to the scene and have a cause. [O]
- **Glint rule:** a white four-point star on the eyes, on for about 8 to 14 frames, only when the character decides something. At most 3 per video. [R on the limit]
- **Icons:** none are used. [R] If needed: thin gold or silver line, 2 to 3 px, no fills, no emoji, no stock icon packs.
- Standard easing: ease out over 6 to 10 frames in, 5 to 7 frames out.

---

## 7. Sound design

### 7.1 Measured mix [M]

| | A | B | C |
|---|---|---|---|
| Integrated loudness | −14.2 LUFS | −14.1 LUFS | −14.2 LUFS |
| True peak | −1.6 dBTP | −2.4 dBTP | −2.0 dBTP |
| Pulse | about 84 / 168 BPM | about 84 / 168 BPM | about 84 / 169 BPM |
| Stereo | Almost mono | Almost mono | Almost mono |

The stereo result may be partly caused by the compressed copies you sent.

### 7.2 Music

- Heavy sub-bass with a fast high-frequency pulse at 84 BPM half-time. Inferred mood: dark, modern, cinematic-trap or phonk-like. [M for tempo and spectrum, inferred for genre]
- **Music and voice take turns.** In B, sub-bass drops about **9 to 11 dB** while someone speaks and returns the moment they stop. In C, it drops about **6 dB** in the second half. [M]
- In A, narration runs almost throughout, so the music stays a background bed. [M]
- Music stops completely for the most important line. In B, the villain's order and the hero's reply have practically **no bass under them**. [M]

**ARC LAB theme track (default from version 1.2).** The series now uses the owner's own choice, a dreamlike ambient track (61 s, titled "Backrooms: Dreamcore" in the source video). It is calm and slightly wrong, which suits a calm subject in a strange world. It has no beat and almost no bass, so it works differently from the beat-driven music in the references: [M]

- **Impacts carry all the weight.** Nothing else in the mix is low, so each hit sounds bigger. Do not add a drum loop under it.
- **Cut to phrases, not to a beat.** Let a new musical phrase start on a story turn.
- **Keep it far under the voice.** It sits in the same range as speech, so it must be at least 15 dB lower while someone talks.

| Track time | What happens | Use for |
|---|---|---|
| 1.7 to 13 s | Steady melody | Hook and normal world |
| 14.3 to 20 s | Thins out, sinks to near-silence | Pressure, unease |
| 20.8 s | Strong re-entry after the quiet | A turn |
| 25.6 to 33 s | Widest and brightest part, the only one with low end | Release, straight after the big hit |
| 35.4, 38.5, 41.6, 44.6 s | Four swells, about 3.1 s apart | Escalation, crane-out |
| 49.6 to 56.8 s | Steady closing phrase | Button |
| 57 to 61 s | Fade | Do not use; end on a hard cut |

### 7.3 The signature: silence, then hit

Every major beat uses this shape. [M]

| Ref | Silence | Length | Then |
|---|---|---|---|
| A | 39.01 to 40.14 s | 1.13 s | Story turns |
| A | 80.33 to 81.06 s | 0.73 s | The key line |
| A | 97.89 to 98.53 s | 0.64 s | Final reveal begins |
| B | 25.34 to 25.68 s | 0.34 s | The villain's order |
| B | 27.03 to 28.71 s | 1.68 s, tiny sounds only | The hero's reply |
| B | 29.44 to 29.99 s | 0.55 s | Biggest hit, +28 dB |
| C | 9.66 to 9.79 s | 0.13 s | First power hit |
| C | 18.30 to 19.11 s | 0.81 s | The twist line |
| C | 20.62 to 21.12 s | 0.50 s | Second big hit |
| C | 30.95 to 31.05 s | 0.10 s | Final slam |
| C | 32.30 to 32.45 s | 0.15 s | Last graphic |

**Choosing the length:** 0.1 to 0.15 s for a physical hit, 0.3 to 0.55 s before a climax, 0.6 to 1.1 s before a line that must be heard.

**With a voiceover:** say the peak word alone in the silence, then land the hit 2 to 3 frames after the word ends. If both start together, the hit covers the word. [R]

### 7.4 Sync accuracy [M]

| Moment | Sound starts | Picture event |
|---|---|---|
| A, flash 1 | frame 107.1 | frame 107 |
| A, boom | frame 1303.6 | frame 1304 |
| A, key line hit | frame 2505.1 | frame 2505 |
| B, first step | frame 127.8 | frame 128 |
| C, power hit | frame 293.9 | frame 294 |
| C, last graphic | frame 973.9 | frame 974 |

Rule: the sound starts on the frame or a fraction before it. Never after.

### 7.5 Effects library

| Sound | Attach to | Not for |
|---|---|---|
| Sub impact | Contact, landing, power word | Ordinary cuts |
| Short riser or reverse swell | The 0.5 to 1.5 s before a silence | Every scene change |
| Soft whoosh | A snap push, whip-tilt or object passing the lens | Slow pushes |
| Material sound (stone, cloth, glass, step) | Something visible | Empty frames |
| Light UI tick | Counter changes | Normal captions |

Most cuts carry **no** dedicated effect: only about 4 in 10 cuts sit on a clearly stronger-than-usual sound onset. [M]

### 7.6 Levels [R, fitted to the measurements]

| Layer | Target |
|---|---|
| Voice | −16 to −14 LUFS short-term, peaks near −3 dBFS |
| Music under voice | 14 to 18 dB below the voice |
| Music alone | −12 to −10 LUFS short-term |
| Whoosh, tick, foley | At or below 30% volume, your existing rule |
| Story impacts, 3 to 5 per video | As loud as the music at full level |

**Conflict to settle:** your 30% effects limit does not match the references, where the big impacts are as loud as the music. This guide keeps 30% for all support effects and exempts only the 3 to 5 story impacts.

**Voice chain [R]:** high-pass 80 Hz → gentle cut at 250 to 400 Hz → +2 dB at 3 to 5 kHz → 3:1 compression, 3 to 5 dB reduction → de-esser → limiter at −1.5 dBTP. Sidechain music from the voice: 10 ms attack, 200 ms release.

---

## 8. Storytelling

### 8.1 Structure that all three share [O]

| Phase | Share of runtime | What happens |
|---|---|---|
| Hook | First 1.5 to 4 s | State the claim. Show the outcome or the threat immediately. |
| Normal world | to about 15 to 35% | Rules of the world, shown through others |
| Pressure | to about 60 to 70% | The threat grows; the subject stays calm |
| Hush | 0.5 to 1.7 s | Sound leaves, camera slows |
| Release | next 5 to 15% | One line, one hit, wide consequence |
| Button | Last 2 to 3 s | A second, smaller surprise. Cut. |

### 8.2 Principles

- **Show scale by contrast:** tiny subject against a huge threat, low camera, wide lens.
- **Detail, then body, then world.** A foot lands, the camera pulls to the person, then to the environment.
- **Reaction shots prove power.** Cut to who is affected.
- **Repeat one image with a change.** The first and last images rhyme.
- **B-roll must add evidence.** Show the thing being named, its consequence or its size. If it only repeats the words, cut it.

### 8.3 Do not copy

The characters, village, giants, dragon, "Aura" title, series numbering, dialogue and the counter design belong to those videos. Use the **language**: timing, colour logic, silence, type hierarchy and camera behaviour. Create ARC LAB's own characters, symbols and lines.

---

## 9. Applying it to live footage and talking head

Everything here is [R]. The references contain no live action.

**Footage first**
- Edit at native resolution. Shoot 4K when possible so punch-ins stay sharp on a 1080p timeline.
- Never upscale past 100% of the source. Limit: 200% on 4K source in a 1080p timeline, and 110% on 1080p source.
- No AI relighting, face smoothing or generated backgrounds.

**Skin**
- Keep skin on the vectorscope's skin-tone line. Apply the blue-violet look to shadows and background only, using a skin or subject mask.
- Skin highlights 60 to 70 IRE, shadow side 25 to 40 IRE. Do not crush the face with the background.
- Skin saturation stays natural. The palette lives behind the person, never on them.

**Lumetri starting point** (adjust by scopes, not by numbers)

| Control | Start |
|---|---|
| Contrast | +10 to +20, or a soft S-curve |
| Shadows / Blacks | −10 / −10 |
| Highlights | −15 to −25 |
| Shadow wheel | Slightly towards blue-violet |
| Midtone wheel | Neutral on skin |
| Saturation | 95 to 105 |
| Vignette | −0.3 to −0.6, high feather |
| Sharpening | 0 to 15 |

**Talking head**

| Moment | Treatment |
|---|---|
| Default line | Creep: Scale 100 → 106% across the clip |
| Important line | Standard push: 100 → 120%, ease 30 / 70 |
| Jump cut | Change scale by 15 to 25%, or cover it with B-roll |
| Key claim | Cut the music, hold the face, 0.4 to 0.8 s of silence, then the line |
| B-roll | 1 to 2 s each, starting 2 to 6 frames before the word it proves |
| On screen without a change | Never more than about 3 s |

**Lighting on set:** dark background, one cool or violet edge light behind, warm soft key at about 45°, and one small practical light in shot.

---

## 10. Do's and Don'ts

| Do | Don't |
|---|---|
| Put text, subject and tension on frame 0 | Open with a logo, greeting or fade |
| Cut hard and cut on meaning | Use template transitions |
| Give each move a reason and a settle | Zoom on every sentence |
| Protect 2 to 4 silences | Fill every gap with sound |
| Align hits to the exact frame | Let an effect land late |
| Keep one key word per line | Colour three words at once |
| Use one type system per video | Mix Poppins and Palatino |
| Let light come from something | Add glow, leaks or particles as decoration |
| Keep faces natural and readable | Tint skin blue or violet |
| Use one drain or monochrome moment | Change the grade at random |
| End on the button | Add a long outro |

---

## 11. Technical settings

### 11.1 What the references are [M]

720 × 1280, 30 fps, H.264 High, 8-bit 4:2:0, 1.8 to 3.3 Mbps video, HE-AAC audio at 60 to 73 kbps. These are compressed social copies. **Match their style, not their quality.**

### 11.2 ARC LAB sequence and export [R]

| Setting | Delivery (Reels) | Master |
|---|---|---|
| Frame | 1080 × 1920 | Source resolution, 9:16 |
| Frame rate | 30 fps constant | Same as sequence |
| Codec | H.264 High, level 4.2 | ProRes 422 HQ |
| Bitrate | VBR 2-pass, 20 target / 25 max Mbps | n/a |
| Colour | Rec.709, 8-bit 4:2:0 | Rec.709, 10-bit |
| Scaling | Maximum Render Quality on, Maximum Bit Depth on | Same |
| Audio | AAC-LC 48 kHz, 320 kbps stereo | PCM 48 kHz 24-bit |
| Loudness | −14 LUFS ±0.5, true peak ≤ −1.5 dBTP | Same |

Do not convert 24 or 25 fps source to 30 with frame blending or optical flow. If most of the source is 24 or 25 fps, cut at that rate.

---

## 12. Reusable editing workflow

**Step 0. Brief.** Write in one line each: the claim, the threat, the turning point, the button. Choose type system 1 or 2. Choose one accent colour and its meaning.

**Step 1. Ingest.** Copy the originals to `RAW` and never edit them. Check resolution, frame rate and audio. Note anything below 1080p.

**Step 2. Voice cut.** Pick the best takes. Remove mistakes and accidental pauses. Mark planned silences with a marker named `HUSH`. The story must work with your eyes closed before any picture work begins.

**Step 3. Beat map.** Add markers for `HOOK`, `TURN`, `HIT 1–5`, `HUSH`, `BUTTON`. Lay the music so the main hit falls on a strong beat, moving the music rather than the performance.

**Step 4. Picture cut.** Hard cuts only. Target an average shot of 1.4 to 1.9 s. Lead with audio by 1 to 7 frames at speaker or scene changes. Hold at least 2.5 s after the biggest burst.

**Step 5. Camera.** Assign one move from section 3.2 to each shot, or deliberately none. Add shake only to hits.

**Step 6. Grade.** Balance → match shots to a hero frame → look → protect skin → drain or monochrome moment.

**Step 7. Type.** Captions in 2 to 4 word cards. One key word each. One or two peak words in the whole video.

**Step 8. Graphics.** At most one system. Delete anything that carries no information.

**Step 9. Sound.** Voice → music with ducking → silences → 3 to 5 impacts → material sounds → soft movement sounds. Check the sync of every hit frame by frame.

**Step 10. Checks, in this order**

- [ ] Frame 0 works as a still image with the sound off
- [ ] Nothing stays unchanged for more than 3 s unless planned
- [ ] Every hit is within 1 frame
- [ ] All `HUSH` markers survived the edit
- [ ] No text on eyes, mouth or the app interface area
- [ ] One type system, one accent meaning, at most one drain moment
- [ ] Skin looks natural on a phone at 50% brightness
- [ ] Voice is clear on a phone speaker at low volume
- [ ] −14 LUFS, true peak ≤ −1.5 dBTP
- [ ] Every effect, move and graphic can be justified in one sentence
- [ ] Nothing was scaled beyond its source resolution

**Using this file with an AI editor.** The `arc-lab` skill already contains it. Without the skill: keep it in the root of the project folder and start with: *"Read ARC_LAB_STYLE_BIBLE.md completely. Follow it. Show me the beat map from Step 3 before you edit anything."*

---

## 13. Animated production: the ARC LAB engine

The `arc-lab` skill renders blocky 3D story videos in code. It is built on the "In This Town" engine, which keeps its own bright look as an option. This table shows where each rule of this guide lives in the engine.

| Style rule | In the engine |
|---|---|
| 2.1 True blacks, blue-violet shadows | `arcWorld()` and the `ARC_NIGHT` render look |
| 2.3 Colour drain, subject keeps colour | `worldDrain(scene, [hero])` |
| 3.2 Move library | `MOVE.creep, push, accel, crash, snap, reveal, crane` |
| 3.4 Shake, 1.5 to 2.8%, about 6 frames | `shake()` |
| 4.2 One-frame flash on a hit | `flash()` |
| 4.3 Voice leads the cut | `jcut(time, frames)` |
| 5.1 System 1, metallic serif | `"style": "arc-serif"` |
| 5.1 System 2, clean sans | `"style": "arc-sans"` |
| 5.5 Rise, slam, soft slam, pop, title settle | Applied automatically from `key` and `peak` |
| 6 Eye glint, impact light, cracks, debris | `glint()`, `Impact` |
| 7.2 Theme track, phrase on the hit | `musicStart`, `musicLoop`, cue `music` with `from` |
| 7.2 Bass leaves under speech | Automatic; `nobass` removes it completely |
| 7.3 Silence, then hit | Cues `riser` → `hush` → `hit` |
| 7.6 Support effects low, story hits loud | Set in the mixer; it warns above 5 hits |
| 11.2 −14 LUFS, true peak ≤ −1.5 dBTP | Mastered automatically |

**Tested on a 12.8 s captions-only demo:** the brightest frame was 230 and the hit sound started at frame 229.9. With the theme track, loudness was −14.0 LUFS. In a separate test with a voice track, the voice sat 15 dB above the music.

### 13.1 Surface and light quality (from version 1.4)

Each technique has a job in the story. If it does not help the shot, turn it down.

| Technique | Job in ARC LAB |
|---|---|
| Displacement mapping | Puddles sink into the road; on the hit, the ground lifts and a wave rolls out |
| Procedural and turbulence textures | Knit, brick, bark, asphalt, cloud and uneven mist |
| Texture splatting | Asphalt, worn paint, gravel and moss mixed on one road |
| Alpha mask, fractal tree | Natural tree shapes and leaves that frame the street |
| Planar reflection, flow-map distortion | Wet road that doubles the light; ripples grow after the hit |
| Poisson-disk sampling | Evenly random leaves and grit; also smooth shadows and blur |
| Particle system | Dust in lamp light; sparks only on the hit |
| Soft shadows, ambient occlusion | People feel heavy and stand on the ground |
| Volumetric lighting | Lamp cones, and the darkness when they die |
| Edge wear | Boots, lamps and kerbs look used, not plastic |
| Subsurface scattering | Warm skin and leaves; keeps the hero alive in a cold world |
| Global illumination (one bounce, screen space) | Colour from nearby objects spills onto others |

Rules: skin stays smooth, texture belongs to cloth and stone. Mist never hides a face. One hero reflection per video is enough.

**Two rules of the original engine are switched off for ARC LAB:** a whoosh on every cut, and the fade from and to black.

---

## Appendix A. Cut lists

Frame numbers at 30 fps. Divide by 30 for seconds. [M]

**A, 55 cuts:** 48, 95, 129 (dissolve), 176, 242, 281, 345, 414, 457, 535, 580, 650, 731, 802, 857, 889, 931, 978, 1041, 1072, 1126, 1170, 1204, 1250, 1304, 1358, 1419, 1483, 1530, 1577, 1615, 1691, 1740, 1811, 1889, 1938, 1993, 2042, 2079, 2112, 2180, 2262, 2328, 2371, 2511, 2542, 2587, 2651, 2701, 2744, 2828, 2886, 2955, 3039, 3087

**B, 21 cuts:** 27, 66, 240, 300, 342, 385, 492, 556, 632, 706, 738, 770, 819, 889, 893, 915, 921, 936, 967, 1005, 1114

**C, 23 cuts:** 39, 82, 124, 167, 185, 227, 256, 294, 302, 315, 337, 348, 415, 464, 533, 575, 622, 662, 676, 700, 762, 847, 906

## Appendix B. Moments worth re-watching

| Ref | Time | Study this |
|---|---|---|
| A | 0.0 to 4.3 s | Outcome shown first, then a haze dissolve back to the start |
| A | 7.3 s | Snap pull in 3 to 4 frames as a visual punchline |
| A | 15.2 to 16.3 s | Crash push on an authority figure |
| A | 21.7 to 24.4 s | Accelerating push to introduce the main character |
| A | 47.3 to 49.4 s | Selective colour drain during a push |
| A | 80.3 to 83.7 s | Silence, line, second line knocks the first loose, flash |
| B | 4.2 to 5.1 s | Contact, light burst, shake, reveal pull |
| B | 25.3 to 30.0 s | Order, hush, reply, hush, hit: the whole style in 5 s |
| B | 29.6 to 31.2 s | Fast reaction cluster |
| B | 33.5 to 37.1 s | Long crane-out after the burst |
| C | 9.6 to 11.6 s | Micro-silence, hit, four quick proof shots |
| C | 18.3 to 21.1 s | Twist line in silence, then the second hit |
| C | 25.4 to 28.2 s | Graphic counter built in layers |
| C | 30.2 to 33.0 s | Slam, consequence, returning graphic as the button |

## Appendix C. Method and limits

- Cuts were found by frame difference and motion tracking, then confirmed by eye on frame strips.
- Camera scale was estimated by tracking image points. Values are approximate when people fill the frame.
- Font sizes were calculated by matching rendered text width, and are accurate to a few percent.
- Dialogue timing comes from the on-screen captions, because speech recognition was not available.
- Colour values come from compressed 720p copies. Use them as targets, not exact brand colours.
