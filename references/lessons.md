# Lessons: mistakes already made with this pipeline

## Colour
- Judge colour first. A storm is deep teal and indigo with warm window light, never plain grey. Give every part of
  the story its own palette (morning turquoise, peach evening, violet storm, rose dawn, gold finish) so a change
  of mood is seen before it is heard.
- Brown floors can fill a third of a vertical frame: add a foreground prop or move the camera up.
- Grain above about 0.35 opacity turns skin muddy. Rim light wider than about 10 units looks like a stripe.

## Characters
- Never leave a figure standing: give it a walk, a gesture change on a word, eye direction, a head tilt.
- Short legs with long reach look bow-legged; keep the two leg segments longer than half the hip height.
- Hands resting too close to the hips bend the elbows outward like a bodybuilder (rest x = 70).
- A held child must not cover the adult's face.

## Framing
- A box that fills 9:16 leaves no spare height in 16:9 and cuts feet: the Scene adds room in landscape. Still
  render `Long` stills and read them; Big numbers often need `x` to one side.
- A big wave off the edge is invisible. The thing the voice names fills at least a third of the frame.
- Count-up numbers: start the count early enough that the right number shows while it is spoken.
- A stamp must not cover the words it comments on.

## Words and timing
- Name cards and stamps are HTML over the picture (`Component.hud = true` in text.tsx); a new card type needs it too.
- Whisper writes names its own way; voice.py keeps the script's spelling, so cues still work.
- `cue(n, 'word', 1)` is the second time that word is said in part n. Run checkcues.py after every edit.
- A shot under 1.2 s reads as a glitch.

## Render
- Ramp lightning (fast up, slower down); a one-frame white flash is flagged by flicker.py, and is unkind to eyes.
- render.mjs renders in segments and flash-checks each; `RESUME=1` continues a stopped run.
- On a 16 GB computer keep CONC at 3 or lower.
- ffmpeg builds often lack drawtext: draw labels in the film, not in ffmpeg.
