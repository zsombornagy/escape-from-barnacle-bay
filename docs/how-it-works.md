# How Escape from Barnacle Bay works

This page explains how the game is made: how a room gets onto the screen, what happens when you
click something, where the music and the voices come from, and how to add a room or a character of
your own. You don't need to know the code to follow it. It helps to know a little JavaScript for the
examples, and the names of files are there for when you want to look something up.

It does give away some of the puzzles, so [play the
game](https://zsombornagy.github.io/escape-from-barnacle-bay/) first if you'd like to be surprised.

All the pictures here are made by the game itself, with `python tools/screenshots.py`. If you want
to see every single thing the game draws, look at [the art catalogue](art.md).

![The docks, with the verbs and the pockets below the picture](images/interface.png)

**Contents:** [The big picture](#the-big-picture) · [Drawing a room](#drawing-a-room) ·
[People](#people) · [Fitting the window](#fitting-the-window) ·
[Rooms, characters and items](#rooms-characters-and-items) · [Walking](#walking) ·
[From a click to a line of dialogue](#from-a-click-to-a-line-of-dialogue) ·
[Sound and music](#sound-and-music) · [The voices](#the-voices) · [Saving](#saving) ·
[Tests](#tests) · [Adding to the game](#adding-to-the-game)

## The big picture

The game is plain HTML, CSS and JavaScript. It uses no libraries, and there's no build step: the
browser runs the files just as they are in this repository.

The code has two halves. The **engine** knows how adventure games work in general: that there are
rooms to walk around in, things to click, items to carry and people to talk to. It knows nothing
about pirates. The **game** is everything that makes this particular story: the rooms, the
characters, the items and what happens with them. The game tells the engine about each of these when
the page loads, and the engine does the rest.

```mermaid
flowchart LR
  subgraph game["js/game: Barnacle Bay"]
    rooms["rooms/<br/>how each room looks,<br/>and what you can do there"]
    cast["cast/<br/>the characters<br/>and their conversations"]
    other["items, replies,<br/>music, the Boast Battle"]
  end
  subgraph engine["js/engine: the adventure engine"]
    world["world.js<br/>the list of all rooms,<br/>characters and items"]
    actions["actions.js<br/>what the verbs do"]
    walking["walking.js, floor.js, map.js<br/>finding the way"]
    speech["speech.js<br/>lines and conversations"]
    motion["motion.js<br/>poses, and things that<br/>move once"]
    iface["interface.js, phone.js<br/>mouse, keys and touch"]
    loop["game.js<br/>starting, ending,<br/>and drawing each frame"]
  end
  subgraph gfx["js/gfx: drawing"]
    screen["screen.js<br/>the palette and the light"]
    draw["draw.js, brushes.js, fog.js<br/>shapes, textures and fog"]
    people["people.js<br/>the characters"]
  end
  subgraph audio["js/audio: sound"]
    sound["sound.js, synth.js<br/>music and sounds"]
    voice["voice.js<br/>the voices"]
  end
  rooms --> world
  cast --> world
  other --> world
  iface --> actions
  actions --> walking
  actions --> speech --> voice
  actions --> motion
  loop --> draw --> screen
  loop --> people --> screen
  loop --> sound
```

`index.html` loads the engine first, then the game's own files, and last the ones that listen to the
mouse and keys and start it all.

The scripts are loaded in the old-fashioned way, one after another, rather than as JavaScript
modules. That's because browsers refuse to load modules from a file on your own disk, and you should
be able to play by double-clicking `index.html`.

This is how much code each part takes. The rooms are the largest, because all of their scenery is
painted by code:

<!-- chart:code -->
```mermaid
xychart-beta
  title "Code by part (KB)"
  x-axis ["engine", "graphics", "audio", "rooms", "cast", "other game"]
  y-axis "KB"
  bar [42, 45, 20, 121, 14, 77]
```
<!-- /chart:code -->

## Drawing a room

The whole game is drawn on a small picture of **320×150 pixels**, which is then enlarged to fill the
space it has on your screen. You're meant to see the pixels, so they need to have hard edges and
clean colours, as if someone had placed each one by hand. Much of what follows is about that.

The picture is drawn again for every frame, usually 60 times a second. Each time, it goes through
the same steps:

```mermaid
flowchart LR
  A["paint the room<br/>sky, buildings, things"] --> B["paint the people,<br/>and what they can walk<br/>behind, back to front"]
  B --> C["add what floats<br/>in the air: birds,<br/>dust, lamplight"]
  C --> D["tidy the colours,<br/>light up what's near<br/>a lamp, tint the room"]
  D --> E["enlarge it"]
  E --> F["write the speech<br/>on top"]
```

The sections below go through them one by one.

### Shapes

There are no picture files for the rooms. Each room is a piece of code that paints it, from the back
to the front. The docks, for example, start with `paintMoonlitSky`, then `paintOpenSea`, then
`paintHillside`, and so on until the posts at the front. If you want to change something in a room,
look for its part in the room's `art.js`.

The parts are painted with a few simple helpers from `js/gfx/draw.js`:

- `R` paints a rectangle. It always covers whole pixels, so its edges are never blurred.
- `line`, `poly`, `circ` and `oval` paint lines, polygons, circles and ovals, also with hard edges.
- `grad` paints a gradual change from one colour to another, like an evening sky.
- `layer` is for things Fennimore can walk behind, such as the palm tree. They're kept aside and
  painted together with him in the right order, which depends on where each one touches the ground.
  Whatever stands lower in the picture is closer to us, so it's painted later.
- `still` is for scenery that never changes. It's painted once, kept, and copied into every frame
  after that, which saves a lot of work.

Leaves, stones and floorboards would take forever to paint one by one, so there are **brushes** for
them in `js/gfx/brushes.js`. There's a brush for bushes, for ferns, for boulders, for stone walls,
for wooden planks, for shingled roofs, and so on. You give a brush a place, a few colours and a
number called the *seed*. A different seed gives a different bush, so no two look alike, and the
same seed always gives the same bush, so it doesn't change from one frame to the next.

The fog has a file of its own, `js/gfx/fog.js`, because it matters to the story. It's the reason
Fennimore can't just row away, so you can see it from the beach, from the docks and on the map. Each
bank of fog is painted once and then drifts slowly sideways. On the beach there are three of them,
and the nearest one moves the fastest, which gives a feeling of depth.

### The palette

Old games could only show a limited set of colours, and artists chose that set, the **palette**,
with great care. This game does the same: every pixel you see is one of 94 colours. They're arranged
in 11 rows called **ramps**, and each ramp goes from dark to light: a ramp of blues, one of greens,
one of wood browns, and so on.

![The palette: 11 ramps, 94 colours in all](images/palette.png)

The rooms are painted without worrying about this. Afterwards, `js/gfx/screen.js` replaces each
pixel with the closest colour in the palette. Here is some sand on the beach, close up, before
(left) and after (right). A smooth blend has turned into clean bands of colour:

![Sand on the beach, before and after each pixel is replaced by its closest palette colour](images/step-palette.png)

Finding the closest of 94 colours for 48,000 pixels, 60 times a second, would be slow. So the
answers are worked out in advance, when the game starts, and kept in a table. After that, each pixel
only needs to be looked up.

Sometimes bands aren't what you want. In the evening sky, for example, the colours should melt into
each other. There the game uses **dithering**, an old trick: pixels of two colours are mixed in a
checkerboard pattern, and from a distance they look like a colour in between. It's only used where a
room asks for it.

Finally, each room has a tint of its own, called its **mood**. The dark colours lean towards one
colour, and the bright ones towards another. The beach has purple shadows and warm light, and the
tavern looks as if it's lit by candles. The effect is gentle. Here are the docks, without their mood
on the left and with it on the right:

![The docks, without their mood on the left and with it on the right](images/grade-split.png)

A tint is easiest to see on grey. The top row below is the palette's grey ramp as it is, and the
rows under it show the same greys in each room. The two squares at the end of a row are the colours
that the room's shadows and highlights lean towards.

![The grey ramp in each room, and the colours its shadows and highlights lean towards](images/grades.png)

### Light

The simplest way to draw lamplight would be to paint a see-through yellow circle over the picture.
That would mix new, muddy colours that aren't in the palette. So a lamp here works differently: it
moves each colour near it a few steps **up its own ramp**. Dark wood becomes lighter wood, and dark
stone becomes lighter stone. Close to the lamp a colour moves up several steps, and further away
only one, or none.

Here is one of the tavern's lamps, before (left) and after (right). Where one step meets the next, a
narrow band is dithered, so that the edge isn't too hard:

![A lamp in the tavern, before and after its light](images/step-light.png)

Lamps also flicker. Their brightness jumps a few times a second and stays put in between, as it did
in old games.

There's one exception to all this: the lamps don't light up Fennimore. They hang behind him, so
their light shouldn't draw circles across his apron. The game remembers which pixels are his, and
leaves those alone.

### Things that move

Waves, fog, fireflies and flickering lamps never stop, so the game simply works out from the clock
where each of them should be.

Other things happen once, when the story says so: a coconut falls, or a crab runs away. The engine
calls such a thing a **motion** (`js/engine/motion.js`). A script gives the motion a name, says how
many milliseconds it takes, and can wait for it to finish:

```js
animate('palm shakes',900);            // this one starts, and the script goes straight on
await animate('coconut falls',1000);   // this one is waited for
flags().cocoDown=true;                 // from now on, the coconut lies in the sand
```

The code that paints the room asks how far the motion has got. The answer is a number from 0 (it has
just begun) to 1 (it's done), or `null` if it isn't happening at all:

```js
const falling=during('coconut falls');
if(falling!==null)coconutFalls(falling);                                       // on its way down
else if(flags().cocoDown&&!flags().coco)layer(135,()=>coconut(241,134));       // lying in the sand
```

The ending is one long script of these, in `js/game/ending.js`. It moves from room to room by itself,
and each part waits for the lines and the motions of the one before.

## People

The characters are the one thing that isn't painted by code. Each is a small picture, called a
**sprite**, drawn pixel by pixel.

![Fennimore, Pruitt, Molly, Hardtack, Polly the parrot, Quibble and Barnaby](images/cast.png)

They began as a sheet of concept art, `art/concept/characters.png`. Each figure was made as small as
it is in the game, reduced to a few colours, and then touched up by hand. The results are in
`art/sprites/`, and you can edit them in any program for pixel art. Run `python tools/sprites.py`
afterwards. It copies the pictures into a script, `js/game/sprites.js`, because of another rule
browsers have: a game that runs from your own disk isn't allowed to read the pixels of a picture
file, and this game needs to, for the palette.

`js/gfx/people.js` draws the sprites, facing right or mirrored to face left. It also adds two small
things that make them look alive. They blink every few seconds, and their mouth moves while they
speak.

Fennimore is the only one who walks. His walk has six pictures, three for each step, with his arms
swinging the opposite way to his legs:

![Fennimore walking](art/walk-moving.gif)

Which picture is shown depends on how far he has walked, not on how much time has passed, so his
legs always keep up with him. From one picture to the next, the foot on the ground moves back almost
as far as he moves forward. That's why his feet hardly seem to slide.

He also has a few poses for using his hands: reaching forward, reaching up, bending and kneeling.
When he picks something up, the engine chooses a pose by how high the thing is (`reachFor` in
`js/engine/actions.js`). Whatever is supposed to happen, happens when his hand gets there.

The items in his pockets are tiny pictures too, of 14×14 pixels. They're so simple that each one is
just a list of coloured boxes in `js/game/items.js`:

![The items](images/items.png)

## Fitting the window

The browser window can be any size, and the game has to look right in all of them. Most of the
layout is done by `css/style.css`. On a computer, the picture takes up a good part of the window,
with the verbs and the pockets under it and some empty space around it. The space takes a dark tint
of the room you're in. In full screen, the picture gets as large as it can. A phone has two layouts
of its own, one for each way you can hold it.

One problem needs more than CSS. Say the window has room for a picture 1,000 pixels wide. The game
is 320 pixels wide, so each of its pixels should be 3⅛ screen pixels wide. That isn't possible, so
some would become 3 wide and others 4, and you'd notice. To avoid that, `js/engine/window.js` first
enlarges the picture by a whole number, to a size a bit larger than needed, and then lets the
browser shrink it smoothly to fit.

The letters are part of this too. The speech in the picture, the lines you can pick and the names of
the items all use the same pixel font (`js/gfx/font.js`). They're all one size, which stays easy to
read whatever the size of the window.

## Rooms, characters and items

The game describes everything in it with three functions. This is a shortened version of what the
docks, the dockmaster and a key look like:

```js
defineRoom('dock',{
  floor:[104,126],                                        // he can walk between these two heights
  entrances:{tavern:[57,106],shop:[170,106],default:[60,116]},   // where he appears, by where he came from
  hotspots:[
    {name:'barrel',box:[196,88,16,20],stand:[195,112],
     look:["A barrel of salted fish. As a professional cook, I disapprove of the salting.",
           "The fish are staring at me. Professionally, I find that hurtful."],
     pick:"Too heavy, too smelly."},
    {name:'Dockmaster Pruitt',box:[228,52,62,50],stand:[226,114],person:'pruitt',
     give:{coin:()=>say('pruitt',"Is that a BRIBE? Sir, this is a regulated dock!")}},
  ],
});
defineCharacter('pruitt',{name:'Dockmaster Pruitt',stranger:'dockmaster',colour:'#fff290',talk(){/* his conversation */}});
defineItem('key',{name:'brass key',icon:[[2,4,5,6,'#d9b43a'],/* more boxes */],look:["A brass key."]});
```

A **hotspot** is a part of the picture you can click. It has a `name`, a `box` that says where it
is, and a place for Fennimore to `stand` when he uses it. These are all the hotspots at the docks:

![The hotspots at the docks, each in a box with its name](art/map-dock.png)

A hotspot also says what each verb does. There are three kinds of answers:

- **A sentence.** Fennimore says it.
- **A list of sentences.** He says the next one each time, so looking at something twice gives you
  something new.
- **A function**, which we call a **script**. This is where the story happens. A script can make
  people speak, wait for things, and give or take items.

Nobody wants to write an answer for every verb on every hotspot. If one is missing, he says
something general from `js/game/replies.js`, such as "That doesn't open."

The game also has to remember what has happened so far. It keeps a list of **flags**, which are
simple notes like `won` (the Boast Battle) or `cocoDown` (the coconut has fallen). Scripts set them,
and everything else can look at them. The code that paints the beach, for instance, checks
`cocoDown` to know whether the coconut is still up in the tree.

Each room is split over two files in `js/game/rooms/`. `art.js` says how it looks, and `room.js`
says what's in it and what happens there. All the fields you can use are listed at the top of
`js/engine/world.js`.

## Walking

When you click somewhere, Fennimore has to find his way there without walking through the furniture.
Each room lists the patches of ground that are taken, such as the boat, the crab or the foot of the
palm tree (`solid` in `room.js`).

If nothing is in the way, he walks straight there. If something is, the shortest way round always
bends at the corners of those patches. (Think of a string pulled tight around a table.) So the game
only needs to try walks from corner to corner, and picks the shortest one. The search is in
`js/engine/walking.js`.

Between the beach, the docks and the jungle he walks across the **map** of the island. To the
engine, the map is a room like any other, except that it has paths instead of a floor. He follows
them by the shortest way, found by the same search. Walking is all he can do up there, so the verbs
disappear.

![The map of the island](images/room-island.png)

The island is painted once, pixel by pixel. For each pixel the code works out two things: how far it
is from the coast, and how high the land is there. From those it decides whether the pixel is
shallow water, sand, rock or trees, and whether the moon shines on it. The waves, the smoke and the
lamps are then drawn on top in every frame. If you wait long enough, something swims past.

## From a click to a line of dialogue

Let's follow one action from beginning to end. You've found the signed form, and you want to give it
to Pruitt. You click "Give", then the form, then Pruitt:

```mermaid
sequenceDiagram
  actor You
  participant I as interface.js
  participant A as actions.js
  participant S as speech.js
  participant V as voice.js
  You->>I: click "Give", the form, and Pruitt
  I->>A: do "give" to Pruitt, with the form
  A->>A: walk Fennimore over to him
  A->>A: start the script for giving him the form
  Note over I,A: until the script ends, the verbs are hidden
  A->>S: Pruitt says "Approved!"
  S->>V: play the recording of that line
  V-->>S: it's finished (or you clicked to skip it)
  S-->>A: go on with the script
  A->>A: put the key and the oars in his pockets
  A->>A: save the game
```

Only one script runs at a time. While it does, you can't start anything else, but a click skips the
line being spoken. When it ends, the game is saved and it's your turn again.

In a **conversation** you choose what Fennimore says:

![Talking to Pruitt, with four lines to choose from](images/conversation.png)

The list of choices is put together again after every answer, so new questions can appear once
you've learned something. A question you've just asked isn't offered again. When only "Goodbye." is
left, he says it by himself. A Boast Battle ends the conversation too. If you come back later and ask the same thing, people notice. They
first say something like "I refer you to my previous answer.", and then answer all the same.

The lines appear above the head of whoever is speaking. They need to be readable over a dark forest
and over bright fog, so the letters have a black outline with a soft shadow around it.

## Sound and music

There are three kinds of sound in the game: music, the sounds of the world, and voices.

The **music** isn't recorded. It's written as text in `js/game/music.js`, and a synthesiser
(`js/audio/synth.js`) plays it while you listen. A song has a few instruments, and each has a line
of notes. `a4` is a note, `d3+f3+a3` is three notes at once, `.` holds the note before it, and `-`
is silence. Each place has its own tune, and there are a few more, for the Boast Battle and for the
ending. When the tune changes, the old one fades out as the new one fades in. They all go round and
round, except the very last one: it's marked `once`, so it's played to its final chord and stops.

The page in `music/` plays every tune of the first two games from these same files. It shows the notes
as a picture, says when each tune plays, and lets you switch the instruments off one by one.

Every note has to start at exactly the right moment, but a browser is often busy with something
else. So the game always plans about a fifth of a second ahead, and hands the notes to the browser's
audio system early. That has a very precise clock of its own.

The **sounds of the world** are short recordings, made with [ElevenLabs](https://elevenlabs.io) from
descriptions in `tools/sounds.json`. Some go on all the time, like the surf and the wind. Others
come now and then, like a gull or a creaking board, and some belong to a moment in the story, like
the click of a padlock. The ones you hear often are played a little faster or slower each time, so
that they don't get tiring.

This is how it all comes together:

```mermaid
flowchart LR
  I["the music"] --> T["this room's sound"]
  N["surf, wind, gulls<br/>and creaks"] --> T
  T --> MB["quieter while<br/>someone speaks"]
  T --> RV["an echo"] --> MB
  MB --> M["the volume<br/>you've set"]
  FX["sounds of things<br/>happening"] --> M
  VO["the voices"] --> M
  M --> OUT(("your<br/>speakers"))
```

Browsers don't let a page make any sound until you've clicked something, so the music starts with
your first click.

## The voices

Every line in the game is spoken, which comes to about 39 minutes of speech. The voices come from
[ElevenLabs](https://elevenlabs.io). Each was designed for its character from a written description,
so no real person's voice was copied.

<!-- chart:voice -->
```mermaid
xychart-beta
  title "Voice-over per speaker (minutes)"
  x-axis ["fennimore", "barnaby", "hardtack", "pruitt", "quibble", "molly", "parrot", "sailor"]
  y-axis "minutes"
  bar [25.2, 3.1, 2.8, 2.8, 2.4, 1.9, 0.4, 0.1]
```
<!-- /chart:voice -->

<!-- chart:lines -->
```mermaid
xychart-beta
  title "Lines per speaker"
  x-axis ["fennimore", "barnaby", "hardtack", "pruitt", "quibble", "molly", "parrot", "sailor"]
  y-axis "lines"
  bar [432, 42, 42, 40, 27, 28, 9, 4]
```
<!-- /chart:lines -->

Recording is done by `tools/voice.py`, in four steps:

```mermaid
flowchart LR
  G["find every line<br/>by playing the game"] --> E["have the new<br/>ones spoken"]
  E --> C["clean them up and<br/>make them equally loud"]
  C --> O["measure when the<br/>mouth should open"]
  O --> P["ready to play<br/>in the game"]
```

1. **Finding the lines.** The script starts the game in a browser nobody sees, and tries everything
   in every situation. It writes down each line that's spoken.
2. **Speaking them.** Only lines that are new or have changed are sent to ElevenLabs, since each one
   costs money.
3. **Cleaning up.** Rumble, clicks and stray noises are removed, and all clips are brought to the same loudness.
   Long pauses are shortened, because the voices like to stop for a whole second after a full stop.
   Every line gets a very short fade on its last sound, because the voices stop dead where a person would trail off.
4. **Measuring the mouth.** Every clip is measured 25 times a second. Where it's loud the mouth is
   open, and where it's quiet the mouth is shut. The game follows those measurements as it plays the
   clip.

The name of a clip is calculated from who speaks and what they say. If you change a single word, the
name changes too, and the game no longer finds a clip for that line. So you'll never hear an old
recording with a new text. Until the new line is recorded, it's only shown as text, and the mouth
follows the letters instead: open for vowels, and shut for m, b and p.

## Saving

The game saves by itself after every script. It keeps the save in the browser, in a place called
`localStorage`. A save is small: the room, the items in your pockets, the flags, which lines you've
already heard, and where Fennimore stands. That's enough, because everything on the screen follows
from it.

It also makes it easy to jump ahead, which is handy when you've changed something late in the story.
Open the game with `?debug` at the end of its address and press `F4` for a list of moments, then
click one or press its number. The list is in `js/game/moments.js`. After a jump nothing is saved
until you load the page again, so your own game is safe.

## Tests

It's easy to break an adventure game without noticing. One wrong flag, and the player can get stuck
an hour later. So there are automatic tests that play the real game in a browser and check that all
is well.

The most thorough one plays through the entire game. It tries every action, with every item, in
every situation that you could get into. There are about 175,000 such situations. In each of them, it
checks that nothing fails, that every action gets some answer, and that you can still finish the
game from there.

That would take very long if it really tried everything. But most actions only depend on a flag or
two. Looking at the barrel, for example, is the same whether or not you've met Barnaby. So the test
keeps track of what each action looked at. If none of that has changed, it already knows the result.
That leaves about 10,000 tries, which take about half a minute. (This is also how `tools/voice.py`
finds all the lines.)

The other tests are simpler:

| Test | What it checks |
| --- | --- |
| `test_explore.py` | The one described above |
| `test_story.py` | The game can be won, the puzzles can't be skipped, and saved games load, even old ones |
| `test_actions.py` | Every verb gives an answer on everything, early and late in the story |
| `test_render.py` | Every room still looks like the picture of it in `tests/golden/`, and the hero is drawn as he should be |
| `test_interface.py` | Playing with a mouse and a keyboard, in windows of many sizes |
| `test_phone.py` | Playing on a phone, held upright or sideways, with everything large enough for a finger |
| `test_motion.py` | Things that move once come to an end, and leave the room as they should |
| `test_floor.py` | Fennimore can get everywhere in each room, and never walks through anything |
| `test_map.py` | He finds his way on the map, and arrives on the right side of each place |
| `test_sound.py` | Every sound plays |
| `test_voice.py` | Every line has a recording |
| `test_tails.py` | Clicks and stray noises at the start or end of a recording are removed, and nothing else is; the last sound of a line dies away |
| `test_ending.py` | The ending plays through to its last chord, and the next game starts afresh |
| `test_heard.py` | The list of what you just heard (`F2`) works |
| `test_moments.py` | Each moment you can jump to (`F4`) is one you can really get to by playing, and a jump leaves the saved game alone |

To run them:

```sh
pip install -r tests/requirements.txt && playwright install chromium   # only the first time
pytest
```

This takes about a minute, with eight tests running at once. (`pytest -n 0` runs them one by one.)
If you've changed how a room looks on purpose, `test_render.py` will complain. Run `pytest -n 0
--update-golden` to replace its pictures, and then look at the new ones to see that they're right.

## Adding to the game

### A room

1. Make a folder for it in `js/game/rooms/`, with an `art.js` that paints the room and a `room.js`
   with its floor, entrances and hotspots. The easiest way is to start from an existing room.
2. Add both files to `index.html`, next to the other rooms.
3. Make a way in. That's a hotspot in another room with `exit:'<the new room>'`. If the new place is
   outdoors, put it on the map, with a path to it.
4. Give it a tune in `js/game/music.js`.

### A character

1. Draw them, facing right, in `art/sprites/<id>.png`, and run `python tools/sprites.py`.
2. Make `js/game/cast/<id>.js`. It says what colour their speech is, where their eye and mouth are
   in the sprite, and what happens when you talk to them. Add it to `index.html`.
3. Draw them in a room with `drawPerson('<id>',x,y)`, and give them a hotspot with `person:'<id>'`.
4. For their voice, describe it in `tools/voices.json`. `python tools/voice.py design <id>` then
   makes three to choose from, and `keep` keeps the one you like.

### An item

Add a `defineItem` to `js/game/items.js`, and call `take('<id>')` in the script where Fennimore gets
it.

### A sound

1. Describe it in `tools/sounds.json`.
2. Run `python tools/sfx.py takes <name> --go` to make a few versions, and listen to them in
   `sfx-work/`.
3. Run `python tools/sfx.py keep <name> <number>` to keep the best one.
4. Set its volume in the `RECORDED` list in `js/audio/sound.js`, and play it from a script with
   `Sound.sfx('<name>')`.

### After any change

- If you've changed what people say, run `python tools/voice.py update`. It tells you what recording
  the new lines would cost, and `--go` records them.
- If a voice or a sound comes out wrong, open the game with `?debug` at the end of its address
  and press `F2`. You'll see the names of the last ones you heard. `python tools/voice.py redo <name>` makes a new recording of a line.
- Run `pytest`.
- If the game looks different, run `python tools/screenshots.py`, `python tools/trailer.py` and
  `python tools/catalogue.py` to refresh the pictures in these pages.