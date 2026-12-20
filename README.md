# Escape from Barnacle Bay

A short point-and-click pirate adventure that runs in the browser, in the style of the classic verb-menu adventure games.

Fennimore Pike, ship's cook, dozes off in the dinghy his ship is towing, and wakes up washed ashore: the rope came loose in the night, and his crew has sailed on without him. Help him get off the island.

![The dock](docs/images/interface.png)

## Play

**[Play it in your browser](https://zsombornagy.github.io/escape-from-barnacle-bay/)**

Or open `index.html` from a copy of this repository. There is nothing to install or build.

| Action | Control |
| --- | --- |
| Choose a verb | Click it, or press the key in its place: `Q` `W` `E` / `A` `S` `D` / `Z` `X` `C` |
| Walk, or leave the room | Click the floor, or the way out |
| Look at a person, a thing or an item | Click it |
| Do the obvious thing: talk, pick up, start using an item (the verb that lights up) | Right-click it, or double-tap on a phone |
| Skip a line of speech | Click the scene, or press `Esc` |
| Toggle sound | `M` |
| Toggle voice-over | "Voice", behind the small button at the right |
| Full screen | `F`, or behind the same button |
| Pick what to say, by its number | `1` to `9` |
| List what was just heard, to find a clip by name | `F2` |

Progress is saved automatically in the browser.

## Under the hood

Plain HTML, CSS and JavaScript with no runtime dependencies. **[How it works](docs/how-it-works.md)** explains it all with pictures; in short:

- All art is drawn in code at 320×150 with hard pixel edges, snapped to a fixed palette of 94 colours and scaled up. Each room shows the palette through its own colour grade; lamps light the scene by moving colours up their palette ramps and flicker in held steps.
- Room textures come from seeded brushes (foliage, ferns, toadstools, boulders, masonry, planks, roofs). Characters are hand-finished pixel sprites made from concept art, with blinking, talking and walking painted over them.
- Music is synthesised live with the Web Audio API. The sounds of the world (surf, wind, gulls, creaks, the door) are made with [ElevenLabs](https://elevenlabs.io) sound effects from written descriptions.
- Every line is voiced, with [ElevenLabs](https://elevenlabs.io) voices designed for each character from a written description, so no real person's voice is used. Clips are named after their text, so an edited line never plays stale audio.
- Classic scripts rather than ES modules, so the game also works straight from disk.

```
index.html
css/                 page style and the pixel web font
js/engine/           the adventure engine: rooms, items and characters, verbs and scripts,
                     speech and conversations, motions, the map, the interface, fitting the
                     window, touch, saving, the main loop
js/gfx/              screen and palette, lighting, shapes, brushes, fog, characters, font
js/audio/            instruments, songs and ambience, recorded sounds (sfx-data.js, built), voice clip player,
                     manifest and mouth tracks
js/game/             the game itself (spoilers!): setup, items, replies, music, Boast Battle,
  cast/              one file per character: speech colour, face, conversation
  sprites.js         the sprites, made by tools/sprites.py (don't edit)
  rooms/<room>/      art.js (how it looks) and room.js (hotspots and puzzles)
art/sprites/         the character sprites, one pixel per game pixel (the source to edit)
art/concept/         concept art
assets/voice/        the voice clips
assets/sfx/          the recorded sounds
tools/voice.py       voice-over: collect the lines, speak new ones, build the clips
tools/sfx.py         sound effects: make takes from tools/sounds.json, keep one, build
tools/sprites.py     turns art/sprites/*.png into js/game/sprites.js
tools/screenshots.py the pictures and charts in docs/
tools/catalogue.py   the art catalogue, docs/art.md
tools/serve.py       serves the game on the local network, to try it on a phone
tools/make_font.py   builds the web font from js/gfx/font.js
tests/               the game played in a headless browser
```

## Development

```sh
pip install -r tests/requirements.txt && playwright install chromium
pytest                              # every action in every state, story, room pictures, interface, sound, voice clips
python tools/voice.py update        # after changing text: what voicing it costs (--go to do it)
python tools/sprites.py             # after editing art/sprites/: rebuild the sprites
python tools/voicecheck.py          # after voicing: which new clips sound unlike their speaker
python tools/compare.py [REV]       # after a refactor: are the frames the same as before it?
python tools/windows.py OUT.png     # after a layout change: the page at six window sizes
python tools/floors.py OUT.png      # where he can walk in each room, and what he walks round
python tools/sfx.py takes NAME      # a new sound effect: what takes cost (--go to make them)
python tools/screenshots.py         # refresh the pictures in docs/
python tools/catalogue.py           # refresh the art catalogue
python tools/serve.py               # try it on a phone on the same Wi-Fi
```

The voice and sound tools need an ElevenLabs API key in `.elevenlabs-key` (git-ignored) and `ffmpeg`. Before publishing, bump `VERSION` in `js/version.js`; it shows under the game.

## Made with AI

This is a personal project built with AI assistance. The first version was an AI-generated single HTML file; it was then split into modules, given a visual pass, music, an AI-generated voice-over, tests and a reusable engine with Claude Code. The commit history shows each step.

## License

[MIT](LICENSE) © 2026 Zsombor Nagy
