# Hero film: "Opportunities Begin Here" (35 s, 16:9)

Video generators make short clips (5–8 s each), so the film is generated as six clips and joined.
Paste one scene at a time. Attach `public/logo.png` as the logo reference for scenes 4, 5 and 6.
After scene 1, attach a still frame of the boy from scene 1 to every later scene as the character
reference, so his face and clothes stay the same.

## Paste at the start of every scene

> Ultra-realistic live-action corporate film, 16:9, 24 fps, golden-hour sunlight, premium cinematic
> colour grading, shallow depth of field, smooth camera movement. Authentic Tamil Nadu setting.
> Main character: a 22-year-old South Indian village graduate, slim, short black hair, innocent and
> ambitious look, wearing a blue-and-white checked shirt and dark trousers, carrying a black backpack.
> Same face and clothes as the reference image. No cartoon look, no distorted hands, no random text.

## Scenes

**1. A village boy with a dream (5 s)**
> Early morning in a green Tamil Nadu village: small tiled houses, paddy fields, a quiet village road.
> Cut inside a modest home: the graduate sits at a wooden table, opens an ordinary laptop and types.
> Close-up of the laptop screen showing a search box with the text "IT Companies in Rasipuram".
> He studies the results with a hopeful face. Soft window light.

**2. Discovering the company (5 s)**
> Close-up of the laptop screen showing a search result that reads "Yaa Creations – Software
> Development Company, Rasipuram". Cut to an extreme close-up of his eyes focusing on the screen,
> then his face changing from curiosity to a natural, happy smile. He clicks the result.

**3. The location (6 s)**
> Over-the-shoulder shot: the laptop shows a map with a red location pin labelled "Yaa Creations –
> Rasipuram". He realises the company is in his own town, stands up quickly, picks up his backpack
> and laptop bag and walks out of the door with determination. Handheld camera follows him.

**4. The company reveal (7 s)**
> Drone shot over the streets of Rasipuram town at golden hour, then a tracking shot behind the
> graduate walking along the street. He stops and looks up at a modern glass office building. The
> building sign shows the supplied Yaa Creations logo exactly as in the reference image, nothing else.
> Close-up: his eyes widen, he smiles with pride.

**5. Entering the office (7 s)**
> He walks to the glass entrance door, opens it and steps inside smiling. The reception wall carries
> the supplied Yaa Creations logo. Camera glides past him into a premium modern IT workspace:
> developers at dual monitors with code, a small team talking at a whiteboard. He looks around in
> admiration, imagining himself on the team.

**6. Brand reveal (5 s)**
> Slow cinematic push-in on the supplied Yaa Creations logo on the office wall, dissolving to a dark
> premium navy background with the same logo centred. Text appears below it: "Opportunities Begin
> Here." then "We Make IT Happen."

## Join the clips and add them to the site

```bash
# clips.txt lists: file 's1.mp4' ... file 's6.mp4' (one per line)
ffmpeg -f concat -safe 0 -i clips.txt -vf "scale=1920:-2,fps=24" -c:v libx264 -crf 27 -preset slow -an -movflags +faststart public/media/hero.mp4
ffmpeg -i public/media/hero.mp4 -vframes 1 -q:v 3 public/media/hero-poster.jpg
```

Once `public/media/hero.mp4` exists, the hero plays it instead of the 3D village (muted, looping,
with a pause button). Aim for under 8 MB.

## Two ways to use the film

- **Full film with sound (recommended):** keep the audio and save it as `public/media/story.mp4`
  (drop `-an` from the command above, add `-c:a aac -b:a 128k`), plus an optional
  `public/media/story-poster.jpg`. A "Watch our story" button then appears in the hero and plays it
  full screen. The 3D village stays as the background.
- **Silent background:** save it as `public/media/hero.mp4` as described above. For this version skip
  scene 6 and the laptop close-ups, because the headline covers on-screen text.
