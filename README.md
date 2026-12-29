# Escape from Barnacle Bay

A short point-and-click pirate adventure that you play in the browser, in the style of the classic adventure games of around 1990.

You are Fennimore Pike, ship's cook. You wake up next to a dinghy on the beach of a foggy little island, with a sore head and no idea how you got there. Your ship is gone, and so is everyone on it. Now you have to talk, trade and boast your way off Barnacle Bay.

![A few moments of the game: Fennimore talks to a crab on the beach, crosses the island to the docks, and meets Captain Hardtack in the tavern](docs/images/trailer.gif)

## Play

**[Play it in your browser](https://zsombornagy.github.io/escape-from-barnacle-bay/)**, on a computer or a phone.

You can also download this repository and open `index.html`. There is nothing to install.

The game saves your progress in the browser as you go, so you can close it and carry on later. Every line is spoken, so turn the sound on if you can.

There is also a **[Commodore 64 version](https://github.com/zsombornagy/escape-from-barnacle-bay-c64)**, a cartridge that you can [play in the browser](https://zsombornagy.github.io/escape-from-barnacle-bay-c64/) too.

## The island

| ![The beach, where Fennimore looks up at a coconut](docs/images/room-beach.png) | ![The docks at night, with the dockmaster in his booth](docs/images/room-dock.png) |
| --- | --- |
| ![The Rusty Anchor tavern, with Molly behind the bar](docs/images/room-tavern.png) | ![Quibble's shop, full of curiosities](docs/images/room-shop.png) |
| ![Old Barnaby in front of his hut in the jungle](docs/images/room-jungle.png) | ![The map of the island, with a tiny Fennimore on the path](docs/images/room-island.png) |

And the people (and parrot) you'll meet there:

![Fennimore, Dockmaster Pruitt, Molly, Captain Hardtack, Polly the parrot, Mr Quibble and Old Barnaby](docs/images/cast.png)

## How to play

Click something to look at it, or click the ground to walk there. To do anything else, pick one of the nine verbs first: click "Open", then the door. To use one thing with another, click "Use", then the item in your pockets, then the thing to use it on.

A right-click is a shortcut. It does the most obvious thing, such as talking to a person or picking something up. The verb it will use lights up as you point.

![The verbs and the pockets under the picture, with the sentence "Use fishing rod with water"](docs/images/interface.png)

On a phone, tap instead of clicking, and double-tap instead of right-clicking.

These keys work too:

| Key | What it does |
| --- | --- |
| `Q` `W` `E`, `A` `S` `D`, `Z` `X` `C` | Pick a verb. The keys are laid out like the verbs on the screen. |
| `1` to `9` | Pick a line to say in a conversation |
| `Esc` | Skip the line being spoken (clicking does this too) |
| `M` | Sound on or off |
| `F` | Full screen |

The small button to the right of the sentence opens the settings: voices, sound, volume, full screen and starting over.

## How it's made

The game is plain HTML, CSS and JavaScript. It uses no game engine and no libraries, and there's no build step: the files you see here are the files the browser runs.

- **The pictures** are painted by code while you play, on a small canvas of 320×150 pixels that is then enlarged. Only the characters are ready-made pixel drawings.
- **The music** is written as text and played live by a small synthesiser.
- **The voices and the sounds**, like the surf and the creaking boards, were generated with [ElevenLabs](https://elevenlabs.io) from written descriptions. No real person's voice was copied.

**[How it works](docs/how-it-works.md)** explains all of this step by step, with pictures. **[The art catalogue](docs/art.md)** shows everything the game draws. Both give away some of the puzzles, so you may want to play first.

## Working on the game

Add `?debug` to the end of the game's address, and two more keys work:

| Key | What it does |
| --- | --- |
| `F2` | List the voices and sounds you just heard |
| `F4` | Jump to another point in the story. The list gives things away! Your saved game stays as it was. |

### Where things are

```
index.html           the page, which loads everything below
css/                 how the page looks, and its pixel font
js/engine/           the adventure engine: rooms, walking, verbs, conversations, saving
js/gfx/              drawing: the palette, light, brushes, fog, characters, letters
js/audio/            the synthesiser, the recorded sounds and the voices
js/game/             the game itself (spoilers!): the puzzles, items, music and replies
  cast/              one file per character, with their conversation
  rooms/<room>/      art.js (how the room looks) and room.js (what you can do there)
art/sprites/         the characters, as pixel pictures you can edit
art/concept/         the drawings they were based on
assets/              the voice clips and the recorded sounds
music/               a page to listen to every tune and take it apart (spoilers!)
tools/               scripts that build and check things
tests/               automatic tests, which play the real game in a browser
docs/                how it works, and the art catalogue
```

### Running the tests

You need Python. The first line installs what the tests and tools use, and is only needed once:

```sh
pip install -r tests/requirements.txt && playwright install chromium
pytest
```

The tests take about a minute. They try every action in every situation the game can get into, and check the pictures, the sound and the controls.

### The tools

Run each one with `python tools/<name>`. The comment at the top of each file explains its options.

| Tool | When to use it |
| --- | --- |
| `voice.py update` | After changing any spoken text. It shows what recording the new lines would cost. Add `--go` to record them. |
| `voicecheck.py` | After recording. It lists new clips that sound unlike their speaker, so you know which to listen to. |
| `sfx.py takes NAME` | To make a new sound effect. It shows the cost first. Add `--go` to make it. |
| `sprites.py` | After editing a picture in `art/sprites/`, to put it into the game |
| `make_font.py` | After changing a letter in `js/gfx/font.js`, to rebuild the page's font |
| `compare.py` | After reorganising the code, to check that every picture is still exactly the same |
| `windows.py OUT.png` | After changing the layout, to see the page at six window sizes |
| `floors.py OUT.png` | To see where Fennimore can walk in each room |
| `serve.py` | To try the game on a phone that's on the same Wi-Fi |
| `screenshots.py`, `trailer.py`, `catalogue.py` | After changing how the game looks, to refresh the pictures in these pages |

The voice and sound tools need an ElevenLabs API key in a file called `.elevenlabs-key`, which git ignores. They also need `ffmpeg`, and so does `trailer.py`.

Before publishing a change, raise the version number in `js/version.js`. It's shown in the settings, so you can tell which version you are playing.

## Made with AI

This is a personal project, built with AI assistance. The first version was a single HTML file written by an AI. Since then it has been reworked step by step with Claude Code: the code was split into parts, and the game got new pictures, music, voices and tests. The commit history shows each step.

## License

[MIT](LICENSE) © 2026 Zsombor Nagy
