# Media prompts: village IT company theme

The home hero shows a live 3D scene of our development centre in a Tamil Nadu village
(Rasipuram, Namakkal) at dusk. If you'd rather use real footage, generate a clip in Google Flow,
save it as `public/media/hero.mp4`, and it replaces the 3D scene automatically. The 3D scene stays
as the fallback.

## Hero video: `public/media/hero.mp4` (16:9, 8–10 s, seamless loop, no text, no people's faces)

> Cinematic slow aerial drone shot at golden hour over a small Tamil Nadu village near the Kolli Hills.
> Emerald paddy fields with standing water reflect an orange-pink sky, and tall coconut palms sway in a
> light breeze. Red Mangalore-tile roofs, lime-washed houses, a small temple gopuram and a village water
> tank sit in the middle distance. At the centre, a modern three-storey glass office building with warm
> lit windows and a thin blue light band on its roof, a red dirt road leading to its glowing entrance.
> Faint glowing data lines rise from the office roof and arc toward the horizon. Birds circle slowly.
> Photorealistic, soft haze, long shadows, shallow parallax, smooth forward dolly, 24 fps, film grain,
> calm and premium mood. Leave the left third of the frame darker and less busy for headline text.

## Closing band video: `public/media/cta.mp4` (16:9, 6–8 s, loop)

> Night time-lapse of the same village IT office: the glass building glows warmly among dark coconut
> palms, fireflies drift over the paddy fields, stars appear above the Kolli Hills, and soft blue light
> pulses travel from the office roof into the sky. Photorealistic, slow push-in, deep blue and warm
> amber palette, no text.

## Compress before adding

```bash
ffmpeg -i hero-raw.mp4 -vf "scale=1920:-2,fps=24" -c:v libx264 -crf 26 -preset slow -an -movflags +faststart public/media/hero.mp4
ffmpeg -i public/media/hero.mp4 -vframes 1 -q:v 3 public/media/hero-poster.jpg
```

Keep each file under about 4 MB.

## Concept images: "village people working in IT" (for Comfy Cloud or any image generator)

Save with exactly these names in `public/media/`. They appear in the story section under the hero.

| File | Size | Prompt |
| --- | --- | --- |
| `village-office.jpg` | 4:5, 1600 px wide | Photorealistic golden-hour photo of a modern three-storey glass IT office standing among green paddy fields and coconut palms in a small Tamil Nadu town, red dirt road, a few young employees in neat casual clothes walking in with laptop bags, Kolli Hills in the haze behind, warm lit windows, 35mm lens, natural colours, no text or logos |
| `village-people.jpg` | 6:5, 1400 px wide | Photorealistic candid photo inside a bright modern office in rural Tamil Nadu: young South Indian men and women from village families, some women in salwar or saree, working on laptops and dual monitors with code on screen, paddy fields and palms visible through large windows, soft daylight, shallow depth of field, proud and focused mood, no text |
| `village-training.jpg` | 4:3, 1000 px wide | Photorealistic photo of a senior South Indian developer teaching four young trainees at a whiteboard with a simple flow diagram, small-town office, laptop open on the table, warm evening window light, documentary style, no readable text |

## Concept video (optional replacement for the hero): village to office

> One continuous cinematic shot at sunrise in a Tamil Nadu village: young men and women leave tiled-roof
> houses, walk and cycle along a red dirt road between paddy fields and coconut palms, and enter a modern
> glass IT office with warm lights. The camera rises above the roof as soft blue data lines arc from the
> building toward the horizon. Photorealistic, golden light, gentle haze, smooth drone movement, 24 fps,
> no text, left third of the frame kept darker for a headline.
