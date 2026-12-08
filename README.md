# Escape from Barnacle Bay

A short point-and-click pirate adventure that runs in the browser, in the style of the classic verb-menu adventure games.

Fennimore Pike, ship's cook, wakes from a nap in a flour barrel to find his crew has sailed off with his secret chowder recipe. Help him get off the island.

## Play

**[Play it in your browser](https://zsombornagy.github.io/escape-from-barnacle-bay/)**

Or open `index.html` from a copy of this repository. There is nothing to install or build.

| Action | Control |
| --- | --- |
| Choose a verb | Click it, or press `G` `P` `U` `O` `L` `S` `C` `T` `W` |
| Talk to a person, or look at a thing | Right-click it |
| Skip a line of speech | Click the scene, or press `Esc` |
| Toggle sound | `M` |
| Toggle voice-over | "Voice" button |

Progress is saved automatically in the browser.

## Under the hood

Plain HTML, CSS and JavaScript with no runtime dependencies:

- All art is drawn in code on a 320×150 `<canvas>` with hard pixel edges, snapped to a fixed palette (dithered only where a scene asks for a smooth blend, like the skies) and scaled up.
- Each room shows that palette through its own colour grade, so shadows and highlights lean towards the room's mood (sunset purple on the beach, candlelight in the tavern).
- Lamps and windows light the scene by moving colours up their palette ramps rather than blending glows; lamps flicker in held steps, as old games cycled their palettes.
- Textures come from small brushes (`js/gfx/paint.js`): foliage, ferns, boulders, masonry, floorboards, wall planking and weathered plaster. Each takes a seed, so no two clumps or stones are alike, and still scenery is painted once and reused every frame.
- The pixel font is original; `tools/make_font.py` rebuilds the web font from `js/gfx/font.js`.
- Music, ambience and sound effects are synthesised live with the Web Audio API: original modal themes with drones, concertina, lute and frame drum, in a generated reverb.
- The voice-over is pre-generated with [ElevenLabs](https://elevenlabs.io) text-to-speech, in voices designed for each character from a written description, so no real person's voice is used. `tools/elevenlabs.py` speaks only lines that are new or changed, and the clips are named after their text, so an edited line never plays stale audio. The older generator for the open Chatterbox model is still in `tools/generate_voices.py`, which also builds the clips and manifest.
- Classic scripts rather than ES modules, so the game also works straight from disk.

```
index.html
css/style.css
js/core.js          shared state and helpers
js/gfx/             screen, font, brushes, characters, lighting, inventory icons
js/scenes/          one file per location
js/story/           items, puzzles, dialogue, hotspots (spoilers!)
js/engine/          speech, actions, interface, saving
js/audio/           songs, synthesiser, sound controls
js/main.js          game loop
assets/voice/       generated speech clips
tools/              voice-over generator (spoils nothing when run)
```

## Made with AI

This is a personal project built with AI assistance. The first version was an AI-generated single HTML file; it was then split into modules, given a visual pass and given music and an AI-generated voice-over with Claude Code. The commit history shows each step.

## License

[MIT](LICENSE) © 2026 Zsombor Nagy
