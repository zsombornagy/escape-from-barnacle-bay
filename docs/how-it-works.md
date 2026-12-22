# How Escape from Barnacle Bay works

A tour of the code: how a room is drawn, how a click becomes a line of dialogue, where the music
and the voices come from, and how to add a room or a character. Every picture here is made from
the game itself by `python tools/screenshots.py`, so they stay true as the game changes.
Everything the game draws, each piece named, is in [art.md](art.md).

![The dock, with the verb bar and the pockets](images/interface.png)

**Contents:** [The big picture](#the-big-picture) · [Drawing a frame](#drawing-a-frame) ·
[Rooms, characters and items](#rooms-characters-and-items) · [From a click to a line of dialogue](#from-a-click-to-a-line-of-dialogue) ·
[Sound and music](#sound-and-music) · [The voice-over](#the-voice-over) · [Saving](#saving) ·
[Tests](#tests) · [Adding to the game](#adding-to-the-game)

## The big picture

The game is plain HTML, CSS and JavaScript, with no build step and no libraries. The scripts are
classic `<script>` tags rather than ES modules, because browsers refuse to load modules from a
`file://` page, and the game should work when you double-click `index.html`.

The code is split into a small **engine**, which knows nothing about pirates, and the **game**,
which registers its rooms, characters and items with the engine:

```mermaid
flowchart LR
  subgraph engine["js/engine — the adventure engine"]
    world["world.js<br/>registries: ROOMS, CAST, ITEMS"]
    state["state.js<br/>the saved game, the hero"]
    actions["actions.js<br/>scripts, walking, verbs"]
    speech["speech.js<br/>say, choose, conversation"]
    motion["motion.js<br/>things that move once, poses"]
    map["map.js<br/>the island: paths"]
    floor["floor.js<br/>walking round things"]
    iface["interface.js<br/>verbs, pockets, mouse, keys"]
    window["window.js<br/>fitting the window, full screen"]
    phone["phone.js<br/>touch on a phone"]
    loop["game.js<br/>start, finish, main loop"]
  end
  subgraph gfx["js/gfx — drawing"]
    screen["screen.js<br/>palette, light, grade"]
    draw["draw.js · brushes.js · fog.js<br/>shapes, textures and fog"]
    people["people.js<br/>characters"]
    font["font.js<br/>pixel font"]
  end
  subgraph audio["js/audio — sound"]
    sound["sound.js<br/>songs, ambience, recorded sounds"]
    synth["synth.js<br/>instruments"]
    voice["voice.js<br/>voice clips"]
    heard["heard.js<br/>the list of what was just heard"]
  end
  subgraph game["js/game — Barnacle Bay"]
    setup["setup.js · replies.js · music.js"]
    rooms["rooms/&lt;room&gt;/art.js + room.js"]
    cast["cast/&lt;character&gt;.js"]
    items["items.js · boast-battle.js"]
  end
  game -- "defineRoom · defineCharacter · defineItem" --> world
  loop --> screen
  actions --> speech --> voice
  actions --> motion
  actions --> map
  actions --> floor
  loop --> sound --> synth
```

`index.html` loads the engine first, then the drawing and sound code, then the game's files
(which only *register* things), and last the interface and the main loop, which starts the game.

<!-- chart:code -->
```mermaid
xychart-beta
  title "Code by part (KB)"
  x-axis ["engine", "graphics", "audio", "rooms", "cast", "other game"]
  y-axis "KB"
  bar [39, 45, 20, 109, 13, 57]
```
<!-- /chart:code -->

## Drawing a frame

Everything is drawn at **320×150** pixels and shown larger to suit the window, with
hard pixel edges (see [fitting the window](#fitting-the-window)).
Each frame (`drawRoom` in `js/engine/game.js`) goes through the same steps:

```mermaid
flowchart LR
  A["room.draw(now)<br/>sky, buildings, props"] --> B["layers, back to front<br/>(people and props by where<br/>they touch the ground)"]
  B --> C["room.atmosphere(now)<br/>lamps, fireflies, dust"]
  C --> D["Screen.present<br/>snap to the palette,<br/>light by ramp steps,<br/>colour grade"]
  D --> E["scale up<br/>onto the page"]
  E --> F["speech text<br/>at full resolution"]
```

Each of these steps is small on its own. The palette snap changes a few percent of the pixels,
a lamp brightens its corner of the room, and the grade shifts every colour slightly. They add up to
the look of the game. Close-ups of each step, before and after, follow in the sections below.

### Shapes

The scenes are painted in code, with a few helpers (`js/gfx/draw.js`):

- `R` fills a rectangle snapped to whole pixels, so no edge is ever half-covered and blurred.
- `poly`, `line`, `circ`, `oval` and `grad` draw polygons, pixel lines, circles, ellipses and
  banded gradients.
- `layer(y, paint)` queues something that can stand in front of or behind the hero. Everything in
  a layer is painted in order of where it touches the ground, so the hero walks behind the palm
  tree but in front of the boat.
- `still(key, paint)` paints scenery that never moves once into its own canvas and reuses it on
  every frame. The textured cliffs and walls are drawn only once.

A room's `draw` is a list of its parts, back to front: the dock's begins `paintMoonlitSky`, `paintOpenSea`,
`paintHillside`, `paintAnchor`. To change something in a picture, find its part in the room's `art.js`.

Textures come from **brushes** (`js/gfx/brushes.js`): foliage, ferns, broad leaves, toadstools,
boulders, masonry, floorboards, wall planks, shingle roofs and mottled plaster. Each brush takes a few colours and a
*seed*, so no two clumps or stones come out alike, but the same seed paints the same clump on
every frame. The noise behind them (`noise(i)` in `effects.js`) is a hash, not `Math.random`.

Fog is the reason he needs the compass, so it's always in sight: past the reef on the beach,
off the dock, and all round the island on the map (`js/gfx/fog.js`). `fogRow` paints a row of billows, lit on top, and
`paintFog` long soft wisps that thin out through a dither; each is painted once, and `driftFog` moves it
along. On the beach three rows drift at different speeds, the nearest fastest.

### The palette

`Screen` (`js/gfx/screen.js`) keeps the picture to a fixed palette of 94 colours in 11 **ramps**:
runs of one hue from dark to light. Every pixel is snapped to its nearest palette colour through a
32,768-entry lookup table, so snapping a whole frame is one table read per pixel.

Dithering (the checkerboard blend of two colours) is not applied to the whole picture. It's only
used where a scene asks for a smooth blend, like the skies (`grad(..., true)`), as a pixel artist
would.

Each room then shows the palette through its own **colour grade** (its `mood`). Dark colours lean
towards the room's shadow hue and bright ones towards its highlight hue: purple dusk on the beach,
deep blue night on the dock, candlelight in the tavern. The scenes and the lighting all work on
the shared palette; only the colours finally shown change.

Snapping to the palette, close up on the beach's sand: the drawn gradient (left) becomes clean
bands of palette colours (right).

![Sand on the beach, before and after snapping to the palette](images/step-palette.png)

The grade is subtle by design. Here is the dock with the left half ungraded and the right half as
the game shows it: the shadows lean towards deep blue, the lit wood stays warm.

![The dock, ungraded on the left and graded on the right](images/grade-split.png)

The whole palette, as the scenes paint with it: 11 ramps, 94 colours.

![The palette's ramps](images/palette.png)

Each room's grade, shown on the grey ramp, where a tint is easiest to see. The top row is the grey
ramp as painted; below it, the same greys as each room shows them, then the hues the room's
shadows and highlights lean towards. Darker greys take on more of the shadow hue, brighter ones
more of the highlight.

![Each room's grade on the grey ramp](images/grades.png)

### Light

A lamp doesn't paint a glow over the picture. It moves each colour it reaches **up its own ramp**
by a few steps, fewer the further away it is (`Screen.light`). Wood gets lighter wood, stone
lighter stone. Only a narrow band where one step meets the next is dithered, like a hand-drawn
pool of light. A light can also carry a tint, which warms or cools the fairly neutral colours it
falls on. Lamps flicker in **held steps** (`flicker` in `effects.js`): the brightness jumps a few
times a second and holds, the way old games cycled their palettes, rather than crawling every frame.

The lamps are scenery, behind the hero, so **their light doesn't reach him** (`Screen.unlit`): he's
drawn on his own first, to know exactly which pixels are his, and those keep their own colours.
Otherwise a lamp's rings would be painted across him, and where his trousers are the very brown of
the path, the path's pattern would light up on them. His shadow is still lit, as part of the ground.

Below, a lamp and the candle-lit wall in the tavern, before and after the light. The wall and the
beams step up their ramps, with a dithered band at the edge of each step.

![A tavern lamp, before and after its light](images/step-light.png)

### People

Characters, unlike the rooms, are pixel sprites. They began as the concept sheet in
`art/concept/characters.png`; each figure was scaled down to game size, reduced to a few palette
colours and touched up by hand into `art/sprites/<id>.png`, at one pixel per game pixel. Those
pictures are the source: edit them in any pixel editor, then run `python tools/sprites.py`, which
writes them into `js/game/sprites.js` (a script rather than image files, so the game still runs
from disk, where a canvas that has drawn an image file can't be read back for the palette).

`drawPerson` (`js/gfx/people.js`) draws a sprite facing right, or mirrored, and paints what moves
over it: the eye closes now and then, and the mouth opens while they speak, following the
speech (see the voice-over, below). Where the eye and mouth are is given in each character's file, in the sprite's own pixels. Fennimore, who walks,
does it in six frames, three a step (contact, passing, reaching), with the arms swinging against
the legs. Each frame is drawn by hand in two sprites, side by side: the legs, whole from the hip
(`art/sprites/fennimore-legs.png`), and over them the body, apron and all
(`art/sprites/fennimore-walk.png`), a pixel lower as each foot lands. The frame follows the distance walked rather than the clock, and
in each frame the foot on the ground moves back as far as the body moves on, so it never slides.
Every frame is in [art.md](art.md#the-walk-cycle).

He also has five **poses** (`art/sprites/fennimore-poses.png`, described in
`js/game/cast/fennimore.js`): reaching ahead, reaching up, bending, kneeling, and one halfway there
that he passes through. When he picks something up, or uses or gives an item, `reachFor`
(`js/engine/actions.js`) picks one by how high the thing is, and the script runs when his hand gets
there. A hotspot can name another with `reach`. Each pose says where his hand is, so that he can be
drawn holding something (`hero.holding`): the stick, or the fishing rod.

### Things that happen once

The sea, the lamps and the fireflies move by the clock. What a script sets off, like the coconut
falling, is a **motion** (`js/engine/motion.js`). The script starts it by name and waits for it:

```js
animate('palm shakes',900);          // goes on by itself
await animate('coconut falls',1000);
flags().cocoDown=true;               // from now on it lies in the sand
```

and the room's art asks each frame how far it has got, from 0 to 1, or `null` when it isn't going on:

```js
const falling=during('coconut falls');
if(falling!==null)coconutFalls(falling);
else if(f.cocoDown&&!f.coco)layer(137,()=>coconut(241,134));
```

`part(p,a,b)` picks out a stretch of a motion, such as the drop and then each bounce. Motions are
never saved. The flags hold how things are before and after. The hero's hops (`hop`) are motions too.

![The cast: Fennimore, Pruitt, Molly, Hardtack, Polly, Quibble and Barnaby](images/cast.png)

Items in the pockets are 14×14 icons, written as lists of boxes in `js/game/items.js`:

![The item icons](images/items.png)

Speech is drawn last, at full resolution in the pixel font (`js/gfx/font.js`), over the head of
whoever speaks. The same font is built into a web font for the interface by `tools/make_font.py`.

### Fitting the window

On a computer the picture takes 70% of the largest size that fits the window (but 960 pixels if there's room), above the 176
CSS pixels of verbs and pockets, so there's some air around it. What's left of the window
takes a dark tint of the room's shadows (`tintWindow`). F, or the button, is full screen, where the
picture takes all the room there is. The css does the layout, and `js/engine/window.js` the rest.

The picture is rarely a whole number of times 320 pixels wide, and then some of the game's pixels
would come out wider than others. So the canvas is made larger than it's shown, at a whole number of
canvas pixels to each of the game's, and the browser shrinks it smoothly to fit (`layout`). A phone
works the same way, with a layout of its own for each way it's held.

`layout` also settles the size of the letters people speak in, and hands it to the css as `--letter`, so
the lines to pick from, the sentence and the pockets are in letters of the same size. Sound, voice, full
screen and starting over are behind the small button at the right.

## Rooms, characters and items

The game describes itself to the engine with three calls (the full field list is at the top of
`js/engine/world.js`):

```js
defineRoom('dock',{               // in js/game/rooms/dock/room.js
  floor:[104,126],                // where the hero can walk (top and bottom)
  entrances:{beach:[14,116],tavern:[57,106],default:[60,116]},
  hotspots:[
    {name:'Dockmaster Pruitt',box:[228,52,62,50],stand:[236,112],person:'pruitt',
     look:["Dockmaster Pruitt. ...","He's lining up his rubber stamps by size. ..."],
     give:{sform:async()=>{/* a script */},
           coin:()=>say('pruitt',"Is that a BRIBE? Sir, this is a regulated dock!")}},
    ...
  ],
});
defineCharacter('pruitt',{name:'Dockmaster Pruitt',colour:'#fff290',look:{/* body */},talk(){/* conversation */}});
defineItem('key',{name:'brass key',icon:[[2,4,5,6,'#d9b43a'],...],look:["A brass key. ..."]});
```

A room's **art** (`art.js`: `draw`, `atmosphere` and `mood`) and its **hotspots** (`room.js`) are
two halves of the same room, kept in separate files. A hotspot answers each verb with:

- a **string**: the hero says it;
- a **list**: the hero says the next one each time, round and round, so looking twice doesn't repeat;
- a **function**: a script, usually `async`, that can speak, wait, give and take items, set flags
  and change rooms.

What stands on the floor is in the room's `solid`, the patch of ground each thing takes up, such as the
boat, the crab (until it's gone) or the foot of the palm. A walk goes round them by the shortest way
(`routeRound` in `js/engine/floor.js`). `tests/test_floor.py` checks that he can still reach everything.

Anything not covered falls back to the replies in `js/game/replies.js` ("That doesn't open.").
Story progress is kept in **flags** (`flags().won`, `flags().plugged`, …), which scripts set and
art reads: the coconut is drawn on the sand only while `flags().cocoDown && !flags().coco`.

### The map

The beach, the docks and the jungle lie on an **island** seen from above, a room like the others
(`js/game/rooms/island/`) except that it has `paths` instead of a floor. Every way out of doors
leads to it. A click on a place, or anywhere else, sends him there along the paths by the shortest
way (`routeAlong` in `js/engine/map.js`). He's drawn tiny, and up there he only walks, so the verbs
step aside. No names are written on it: the places are known by how they look, and pointing at one
names it on the sentence line. When he
goes into a place, he comes in from the side of the one he was at before; if it's the same one,
he's back where he left it.

![The island](images/room-island.png)

The land is painted once, pixel by pixel, from two made-up measures of each spot: how far inside
the coast it is (`inland`), and how high it lies (`height`). They decide whether it's shoal, sand, cliff,
rock or trees, and which side of it the moon lights. The surf, the smoke, the lamps and whatever swims past are
drawn over it on every frame.

## From a click to a line of dialogue

```mermaid
sequenceDiagram
  actor Player
  participant UI as interface.js
  participant A as actions.js
  participant S as speech.js
  participant V as voice.js
  Player->>UI: clicks "Give", the signed form, then Pruitt
  UI->>A: act(hotspot, verb, picked item)
  A->>A: walkTo(hotspot.stand) — the main loop moves the hero
  A->>A: runScript(perform('give', Pruitt, 'sform'))
  Note over A: the interface is locked while a script runs
  A->>S: say('pruitt', "Approved!")
  S->>V: play the clip for this line
  V-->>S: clip ended (or the player clicked to skip)
  S-->>A: the line is over
  A->>A: take('key'), take('oars'), save()
```

Scripts run one at a time, queued by `runScript`. While one runs, the verbs and pockets step aside,
a click skips the current line, and when it ends the game is saved. Conversations
(`conversation(options, greeting)` in `speech.js`) offer the player lines to pick until one without
a follow-up, usually "Goodbye.", ends the talk. With a keyboard the lines are numbered, and the
number keys pick them. The options are rebuilt after every answer, so they
can change as the talk goes on. A question already asked isn't offered again in the same
conversation, and when only the goodbye is left the hero says it himself. Ask it again in a later conversation and, if
the answer is the same, the character first remarks on it with one of their `again` lines.

Speech is drawn in the scene's own pixel letters, each with a black edge two of their pixels wide
and a see-through third (`Pixel.halo`), so it reads over the brightest mist.

![Talking to Pruitt](images/conversation.png)

## Sound and music

The music is synthesised live with the Web Audio API: `js/audio/synth.js` holds the instruments,
and `js/audio/sound.js` plays the songs on them. The sounds of the
world are short recordings, and the voice-over is clips. The audio starts on the first click,
because browsers don't allow sound before one.

```mermaid
flowchart LR
  subgraph track["the current song (js/game/music.js)"]
    I["instruments: drone, choir, squeeze-box,<br/>whistle, lute, bass, bell, marimba, frame drum"]
    N["ambience (recorded): surf, wind and crickets looping,<br/>gulls, creaks, buoy bell, birds now and then"]
  end
  I --> T[track gain] --> MB["music bus<br/>(dips while someone speaks)"]
  N --> T
  T --> RV["reverb<br/>(2.8 s of decaying noise)"] --> MB
  MB --> M[master volume] --> L[limiter] --> OUT((speakers))
  FX["effects (recorded): door, the seagull's scream,<br/>coconut, fishing, padlock, stamp, the boat leaving"] --> M
  VO["voice clips<br/>(an audio element)"] --> OUT
```

The sounds of the world are recordings rather than synthesised: surf, wind, crickets, gulls,
creaks, the buoy bell, jungle birds, the door, the seagull's scream, and the sounds of the
puzzles: the coconut falling, the fishing line, the padlock, Pruitt's stamp and the boat
pushing off. They're made with
[ElevenLabs](https://elevenlabs.io) sound effects from a description in `tools/sounds.json`:
`tools/sfx.py takes NAME --go` makes a few takes to listen to, and `tools/sfx.py keep NAME N`
trims, fades and evens out the chosen one into `assets/sfx/NAME.mp3` and writes them all, as
base64, into `js/audio/sfx-data.js`, so the game can decode them while running from disk. A looping sound has its end crossfaded into its start,
so it repeats without a seam. Sounds heard often play a little faster or slower each time. A
sound without a recording is synthesised instead, as they all once were (the puzzle sounds have
no stand-in: without their recording they're silent).

A song is a few voices written as text, one token per step: a note (`a4`), a chord (`d3+f3+a3`),
`.` to hold or `-` to rest. A scheduler looks a fifth of a second ahead and books each note on the
audio clock, so timing stays exact even when the page is busy. Each room has its own theme, and
`GAME.music()` switches to the battle theme during a Boast Battle and to the ending theme as the
boat leaves. Songs fade into each other.

## The voice-over

Every line, about 28 minutes of speech in total, is voiced with [ElevenLabs](https://elevenlabs.io)
text-to-speech, in voices designed for each character from a written description, so no real
person's voice is used.

```mermaid
flowchart LR
  G["the game's code"] -->|"tools/voice.py lines:<br/>play every reachable state"| L["voice-work/lines.json<br/>(speaker, line) pairs"]
  L -->|"speak: only new or<br/>changed lines"| E["ElevenLabs"] --> W["voice-work/*.wav<br/>takes"]
  W -->|"build: trim rumble, even out,<br/>one loudness (−18 LUFS), limit"| C["assets/voice/*.mp3"]
  C --> M["js/audio/voice-manifest.js<br/>clip id → length"]
  C -->|"mouths: loudness<br/>every 40 ms"| O["js/audio/voice-mouths.js<br/>clip id → mouth track"]
  M --> P["voice.js plays a line's clip<br/>by its id"]
  O --> P
```

A clip is named after its line: a hash of the speaker and the exact text (`lineId` in `voice.js`,
`line_id` in `tools/voicelib/lines.py`). Change a word and the line's id changes, so an edited line
never plays stale audio. It just goes unvoiced until the next `tools/voice.py update --go`. To
find every line, the collector plays the game in a headless browser: every verb on everything in
every reachable state, every branch of every conversation.

All lines play through one audio element, unlocked on the first click, because Safari only starts
sound from inside a click and lines start later than that. A line stays on screen until its clip
has finished playing, so a slow-loading clip isn't cut short.

The speaker's mouth follows the clip. `tools/voice.py mouths` (which `build` also runs) measures
every clip in steps of 40 ms and compares each step's loudness with the loudest step nearby, so
the mouth opens on each syllable, shuts in the dips between them and stays shut through pauses:
0 shut, 1 open, 2 wide, one digit a step, in `js/audio/voice-mouths.js`. While a clip plays,
`mouthOpen` (`js/engine/speech.js`) reads the digit for the point the clip has reached. A line
without a clip (voices off, or a line not voiced yet) follows its text as it's read instead:
open on vowels, wide on a and o, shut on m, b and p, between words and at punctuation.

<!-- chart:voice -->
```mermaid
xychart-beta
  title "Voice-over per speaker (minutes)"
  x-axis ["fennimore", "barnaby", "pruitt", "hardtack", "quibble", "molly", "parrot"]
  y-axis "minutes"
  bar [19.2, 2.7, 2.5, 2.3, 1.9, 1.4, 0.3]
```
<!-- /chart:voice -->

<!-- chart:lines -->
```mermaid
xychart-beta
  title "Lines per speaker"
  x-axis ["fennimore", "barnaby", "pruitt", "hardtack", "quibble", "molly", "parrot"]
  y-axis "lines"
  bar [323, 37, 33, 35, 23, 22, 5]
```
<!-- /chart:lines -->

## Saving

After every script the game saves `state` to the browser's `localStorage`: the room, the items
carried, the flags, how often each repeatable line has been said, and where the hero stands.
Nothing else needs saving, because everything on screen is drawn from that state. Saves from
older versions of the game are converted when they're loaded.

## Tests

The tests play the real game in headless Chromium, through one helper file (`tests/harness.js`)
that knows the engine's internals:

| Test | What it checks |
| --- | --- |
| `test_explore.py` | The whole game played through: every action in every reachable state (about 13,000 of them), with every conversation explored. No action fails, none says or does nothing, and from every state the game can still be won. |
| `test_story.py` | The whole game can be won; the puzzles need what they should; a lost battle; saves load, including old ones. |
| `test_actions.py` | Every verb on every hotspot and item in every room, early and late in the story, gets an answer and no errors. |
| `test_render.py` | Each room, early and late, still looks exactly like its picture in `tests/golden/`; no lamp lights the hero. |
| `test_interface.py` | Playing with the mouse and keyboard: the title, the sentence line, right-click, the pockets, clicking away from a conversation, and filling windows of many sizes. |
| `test_phone.py` | The same on a phone, with real touches, upright and on its side: everything fits and is large enough for a finger. |
| `test_motion.py` | Things that move once: they finish, and the flags agree with what's drawn. |
| `test_map.py` | The island: the ways along its paths, where he comes in, and no verbs or names up there. |
| `test_floor.py` | In every room he gets everywhere without walking through anything. |
| `test_heard.py` | The F2 list plays and copies what was heard. |
| `test_sound.py` | Every recorded sound decodes, and every sound plays, both recorded and synthesised. |
| `test_voice.py` | Clip ids agree between Python and the game; the manifest matches the files; every line the explorer heard has a clip. |

```sh
pip install -r tests/requirements.txt && playwright install chromium
pytest                  # about a minute, eight at a time (pytest -n 0: one at a time)
pytest --update-golden  # after a deliberate change to the art: rewrite the pictures, then look at them
```

The two longest tests, which play through a lot of the game in real time (the whole game by touch,
and walking the island), are marked `fast`: the game's clock runs four times as fast for them, with
its walks, motions and the pauses in its scripts quicker, while the taps and clicks stay real (`FAST`
in `tests/conftest.py`). The rest of the suite then finishes around the same time as they do.

The explorer (`tools/explore.js`) is also how `tools/voice.py` finds the lines to voice. It
starts from a new game and tries every verb on every hotspot and item, every item on every
other, following each conversation four choices deep; each new combination of room, items and
flags is a new state to try everything in again. Thousands of states are reachable, but an
action does the same thing in every state where the few flags and items it looks at are the
same: so each run records what it read and what it changed, and where those match, the
explorer reuses the outcome instead of running it again. Seventy thousand runs cover what would
otherwise be nearly seven million, in about ten seconds.

## Adding to the game

**A room:** make `js/game/rooms/<id>/art.js` (`defineRoom` with `mood`, `draw` and `atmosphere`)
and `room.js` (`floor`, `entrances` and `hotspots`), add both to `index.html`, add a way in from
another room (a hotspot with `exit:'<id>'`; out of doors, a place on the island and a path to it), and give it a song in `js/game/music.js`.

**A character:** draw them into `art/sprites/<id>.png` and run `python tools/sprites.py`;
make `js/game/cast/<id>.js` with `defineCharacter`: speech `colour`, where their `eye` and `mouth`
are in the sprite, and `talk()`. Draw them in a room with `drawPerson('<id>',x,y)`, and give them a hotspot with
`person:'<id>'`. For their voice, add an entry to `tools/voices.json` (`tools/voice.py design` and
`keep` cast one).

**An item:** add a `defineItem` to `js/game/items.js`, and something that `take`s it.

**A sound:** describe it in `tools/sounds.json` (`"loop": true` for one that repeats), make takes
with `python tools/sfx.py takes <name> --go`, listen to them in `sfx-work/` and keep one with
`python tools/sfx.py keep <name> <take>`. Give it a volume in `RECORDED` in `js/audio/sound.js`,
and a synthesised stand-in in `js/audio/synth.js`: `PLACE` (now and then in a room's `ambience`) or
`EVENTS` (`Sound.sfx('<name>')`).

**If something sounds wrong,** F2 lists the voice clips and sounds just
heard, to play again or copy the name of (`js/audio/heard.js`). `python tools/voice.py redo <name>`
speaks a clip again, and `tools/sfx.py takes <name>` makes new takes of a sound.

**After changing any text,** run `python tools/voice.py update` to see what voicing it costs, then
`update --go`. Run `pytest` before publishing, then `python tools/screenshots.py` and
`python tools/catalogue.py` to refresh the pictures here and in [the art catalogue](art.md).
