# The art of Escape from Barnacle Bay

Everything the game draws, named: rooms, the objects in them, characters, the walk, animals and items. Made from the game itself by `python tools/catalogue.py`, so run that again after changing the art. How the drawing works is in [how-it-works.md](how-it-works.md).

- [Rooms](#rooms)
- [Objects](#objects)
- [Characters](#characters)
- [The walk cycle](#the-walk-cycle)
- [Animals](#animals)
- [Items](#items)
- [Sprite sources](#sprite-sources)

## Rooms

Each room drawn without Fennimore, as it is at the start of the game; below it, close-ups of whatever looks different near the end. On the map, each box is a hotspot: something with a name that can be looked at or used. Dashed boxes are ways out of the room. A box shows on the map if the hotspot is there at the start or near the end.

### The beach (`beach`)

Drawn in `js/game/rooms/beach/art.js`; its hotspots are in `js/game/rooms/beach/room.js`.

![The beach at the start](art/room-beach.png)

What looks different near the end:

| | At the start | Near the end |
|---|---|---|
| sea | ![sea at the start](art/change-beach-1.png) | ![sea near the end](art/change-beach-1-late.png) |
| padlock | ![padlock at the start](art/change-beach-2.png) | ![padlock near the end](art/change-beach-2-late.png) |
| elsewhere | ![elsewhere at the start](art/change-beach-3.png) | ![elsewhere near the end](art/change-beach-3-late.png) |
| sea | ![sea at the start](art/change-beach-4.png) | ![sea near the end](art/change-beach-4-late.png) |
| elsewhere | ![elsewhere at the start](art/change-beach-5.png) | ![elsewhere near the end](art/change-beach-5-late.png) |
| sea | ![sea at the start](art/change-beach-6.png) | ![sea near the end](art/change-beach-6-late.png) |
| rowboat | ![rowboat at the start](art/change-beach-7.png) | ![rowboat near the end](art/change-beach-7-late.png) |
| elsewhere | ![elsewhere at the start](art/change-beach-8.png) | ![elsewhere near the end](art/change-beach-8-late.png) |
| crab, bottle | ![crab, bottle at the start](art/change-beach-9.png) | ![crab, bottle near the end](art/change-beach-9-late.png) |
| elsewhere | ![elsewhere at the start](art/change-beach-10.png) | ![elsewhere near the end](art/change-beach-10-late.png) |
| driftwood stick | ![driftwood stick at the start](art/change-beach-11.png) | ![driftwood stick near the end](art/change-beach-11-late.png) |
| palm tree | ![palm tree at the start](art/change-beach-12.png) | ![palm tree near the end](art/change-beach-12-late.png) |

![The hotspots: The beach](art/map-beach.png)

### The dock (`dock`)

Drawn in `js/game/rooms/dock/art.js`; its hotspots are in `js/game/rooms/dock/room.js`.

![The dock at the start](art/room-dock.png)

What looks different near the end:

| | At the start | Near the end |
|---|---|---|
| water | ![water at the start](art/change-dock-1.png) | ![water near the end](art/change-dock-1-late.png) |
| water | ![water at the start](art/change-dock-2.png) | ![water near the end](art/change-dock-2-late.png) |
| water | ![water at the start](art/change-dock-3.png) | ![water near the end](art/change-dock-3-late.png) |
| water | ![water at the start](art/change-dock-4.png) | ![water near the end](art/change-dock-4-late.png) |
| fishing rod | ![fishing rod at the start](art/change-dock-5.png) | ![fishing rod near the end](art/change-dock-5-late.png) |
| water | ![water at the start](art/change-dock-6.png) | ![water near the end](art/change-dock-6-late.png) |
| water | ![water at the start](art/change-dock-7.png) | ![water near the end](art/change-dock-7-late.png) |
| seagull | ![seagull at the start](art/change-dock-8.png) | ![seagull near the end](art/change-dock-8-late.png) |
| elsewhere | ![elsewhere at the start](art/change-dock-9.png) | ![elsewhere near the end](art/change-dock-9-late.png) |

![The hotspots: The dock](art/map-dock.png)

### The tavern (`tavern`)

Drawn in `js/game/rooms/tavern/art.js`; its hotspots are in `js/game/rooms/tavern/room.js`.

![The tavern at the start](art/room-tavern.png)

Nothing here looks different near the end.

![The hotspots: The tavern](art/map-tavern.png)

### Quibble's shop (`shop`)

Drawn in `js/game/rooms/shop/art.js`; its hotspots are in `js/game/rooms/shop/room.js`.

![Quibble's shop at the start](art/room-shop.png)

Nothing here looks different near the end.

![The hotspots: Quibble's shop](art/map-shop.png)

### Barnaby's clearing in the jungle (`jungle`)

Drawn in `js/game/rooms/jungle/art.js`; its hotspots are in `js/game/rooms/jungle/room.js`.

![Barnaby's clearing in the jungle at the start](art/room-jungle.png)

What looks different near the end:

| | At the start | Near the end |
|---|---|---|
| old hermit | ![old hermit at the start](art/change-jungle-1.png) | ![old hermit near the end](art/change-jungle-1-late.png) |

![The hotspots: Barnaby's clearing in the jungle](art/map-jungle.png)

### The map of the island (`island`)

Drawn in `js/game/rooms/island/art.js`; its hotspots are in `js/game/rooms/island/room.js`.

![The map of the island at the start](art/room-island.png)

What looks different near the end:

| | At the start | Near the end |
|---|---|---|
| elsewhere | ![elsewhere at the start](art/change-island-1.png) | ![elsewhere near the end](art/change-island-1-late.png) |
| elsewhere | ![elsewhere at the start](art/change-island-2.png) | ![elsewhere near the end](art/change-island-2-late.png) |
| elsewhere | ![elsewhere at the start](art/change-island-3.png) | ![elsewhere near the end](art/change-island-3-late.png) |
| elsewhere | ![elsewhere at the start](art/change-island-4.png) | ![elsewhere near the end](art/change-island-4-late.png) |
| elsewhere | ![elsewhere at the start](art/change-island-5.png) | ![elsewhere near the end](art/change-island-5-late.png) |
| elsewhere | ![elsewhere at the start](art/change-island-6.png) | ![elsewhere near the end](art/change-island-6-late.png) |
| elsewhere | ![elsewhere at the start](art/change-island-7.png) | ![elsewhere near the end](art/change-island-7-late.png) |
| elsewhere | ![elsewhere at the start](art/change-island-8.png) | ![elsewhere near the end](art/change-island-8-late.png) |
| elsewhere | ![elsewhere at the start](art/change-island-9.png) | ![elsewhere near the end](art/change-island-9-late.png) |
| elsewhere | ![elsewhere at the start](art/change-island-10.png) | ![elsewhere near the end](art/change-island-10-late.png) |
| elsewhere | ![elsewhere at the start](art/change-island-11.png) | ![elsewhere near the end](art/change-island-11-late.png) |
| elsewhere | ![elsewhere at the start](art/change-island-12.png) | ![elsewhere near the end](art/change-island-12-late.png) |
| elsewhere | ![elsewhere at the start](art/change-island-13.png) | ![elsewhere near the end](art/change-island-13-late.png) |
| elsewhere | ![elsewhere at the start](art/change-island-14.png) | ![elsewhere near the end](art/change-island-14-late.png) |
| elsewhere | ![elsewhere at the start](art/change-island-15.png) | ![elsewhere near the end](art/change-island-15-late.png) |
| elsewhere | ![elsewhere at the start](art/change-island-16.png) | ![elsewhere near the end](art/change-island-16-late.png) |
| elsewhere | ![elsewhere at the start](art/change-island-17.png) | ![elsewhere near the end](art/change-island-17-late.png) |

![The hotspots: The map of the island](art/map-island.png)

## Objects

Every hotspot, cut out of its room. A few only appear partway through the game; they are shown at a moment when they're there.

### The beach

| Name | Picture | Kind |
|---|---|---|
| sea | ![sea](art/object-beach-sea.png) | object |
| jungle path | ![jungle path](art/object-beach-jungle-path.png) | way to the map of the island |
| palm tree | ![palm tree](art/object-beach-palm-tree.png) | object |
| rowboat | ![rowboat](art/object-beach-rowboat.png) | object |
| padlock | ![padlock](art/object-beach-padlock.png) | object |
| crab | ![crab](art/object-beach-crab.png) | object |
| bottle | ![bottle](art/object-beach-bottle.png) | object |
| driftwood stick | ![driftwood stick](art/object-beach-driftwood-stick.png) | object |
| coconut | ![coconut](art/object-beach-coconut.png) | object |
| path to the docks | ![path to the docks](art/object-beach-path-to-the-docks.png) | way to the map of the island |

### The dock

| Name | Picture | Kind |
|---|---|---|
| water | ![water](art/object-dock-water.png) | object |
| Rusty Anchor tavern | ![Rusty Anchor tavern](art/object-dock-Rusty-Anchor-tavern.png) | way to the tavern |
| Quibble's Curios | ![Quibble's Curios](art/object-dock-Quibbles-Curios.png) | way to Quibble's shop |
| Dockmaster Pruitt | ![Dockmaster Pruitt](art/object-dock-Dockmaster-Pruitt.png) | object |
| barrel | ![barrel](art/object-dock-barrel.png) | object |
| fishing rod | ![fishing rod](art/object-dock-fishing-rod.png) | object |
| seagull | ![seagull](art/object-dock-seagull.png) | object |
| path to the beach | ![path to the beach](art/object-dock-path-to-the-beach.png) | way to the map of the island |

### The tavern

| Name | Picture | Kind |
|---|---|---|
| door | ![door](art/object-tavern-door.png) | way to the dock |
| dartboard | ![dartboard](art/object-tavern-dartboard.png) | object |
| shelf of bottles | ![shelf of bottles](art/object-tavern-shelf-of-bottles.png) | object |
| bar counter | ![bar counter](art/object-tavern-bar-counter.png) | object |
| Molly | ![Molly](art/object-tavern-Molly.png) | object |
| parrot | ![parrot](art/object-tavern-parrot.png) | object |
| Captain Hardtack | ![Captain Hardtack](art/object-tavern-Captain-Hardtack.png) | object |
| table | ![table](art/object-tavern-table.png) | object |

### Quibble's shop

| Name | Picture | Kind |
|---|---|---|
| door | ![door](art/object-shop-door.png) | way to the dock |
| shelves | ![shelves](art/object-shop-shelves.png) | object |
| stuffed swordfish | ![stuffed swordfish](art/object-shop-stuffed-swordfish.png) | object |
| Mr Quibble | ![Mr Quibble](art/object-shop-Mr-Quibble.png) | object |
| biscuit jar | ![biscuit jar](art/object-shop-biscuit-jar.png) | object |
| glass case | ![glass case](art/object-shop-glass-case.png) | object |

### Barnaby's clearing in the jungle

| Name | Picture | Kind |
|---|---|---|
| hut | ![hut](art/object-jungle-hut.png) | object |
| sign | ![sign](art/object-jungle-sign.png) | object |
| old hermit | ![old hermit](art/object-jungle-old-hermit.png) | object |
| path to the beach | ![path to the beach](art/object-jungle-path-to-the-beach.png) | way to the map of the island |

### The map of the island

| Name | Picture | Kind |
|---|---|---|
| the beach | ![the beach](art/object-island-the-beach.png) | way to the beach |
| the docks | ![the docks](art/object-island-the-docks.png) | way to the dock |
| the jungle | ![the jungle](art/object-island-the-jungle.png) | way to Barnaby's clearing in the jungle |

## Characters

Each character is a sprite: a small picture drawn by hand in `art/sprites/<id>.png`, turned into code by `tools/sprites.py`. The game draws the blink and the talking mouth on top. Characters face right and are mirrored to face left. Their designs come from the concept art in `art/concept/characters.png`.

| Character | Facing right | Facing left | Blinking | Talking |
|---|---|---|---|---|
| **Fennimore Pike** (`fennimore`) | ![Fennimore Pike](art/char-fennimore.png) | ![Fennimore Pike facing left](art/char-fennimore-left.png) | ![Fennimore Pike blinking](art/char-fennimore-blink.png) | ![Fennimore Pike talking](art/talk-fennimore.gif) |
| **Dockmaster Pruitt** (`pruitt`) | ![Dockmaster Pruitt](art/char-pruitt.png) | ![Dockmaster Pruitt facing left](art/char-pruitt-left.png) | ![Dockmaster Pruitt blinking](art/char-pruitt-blink.png) | ![Dockmaster Pruitt talking](art/talk-pruitt.gif) |
| **Molly** (`molly`) | ![Molly](art/char-molly.png) | ![Molly facing left](art/char-molly-left.png) | ![Molly blinking](art/char-molly-blink.png) | ![Molly talking](art/talk-molly.gif) |
| **Captain Hardtack** (`hardtack`) | ![Captain Hardtack](art/char-hardtack.png) | ![Captain Hardtack facing left](art/char-hardtack-left.png) | ![Captain Hardtack blinking](art/char-hardtack-blink.png) | ![Captain Hardtack talking](art/talk-hardtack.gif) |
| **Polly** (`parrot`) | ![Polly](art/char-parrot.png) | ![Polly facing left](art/char-parrot-left.png) | ![Polly blinking](art/char-parrot-blink.png) | ![Polly talking](art/talk-parrot.gif) |
| **the seagull** (`seagull`) | ![the seagull](art/char-seagull.png) | | | |
| **Mr Quibble** (`quibble`) | ![Mr Quibble](art/char-quibble.png) | ![Mr Quibble facing left](art/char-quibble-left.png) | ![Mr Quibble blinking](art/char-quibble-blink.png) | ![Mr Quibble talking](art/talk-quibble.gif) |
| **Old Barnaby** (`barnaby`) | ![Old Barnaby](art/char-barnaby.png) | ![Old Barnaby facing left](art/char-barnaby-left.png) | ![Old Barnaby blinking](art/char-barnaby-blink.png) | ![Old Barnaby talking](art/talk-barnaby.gif) |
| **Old Barnaby, with the boot** (`barnaby-booted`) | ![Barnaby with the boot](art/char-barnaby-booted.png) | | | |

## The walk cycle

Only Fennimore walks. The walk has 6 frames, three a step: contact (the front heel lands, the back heel lifts), passing (the back leg swings by, knee forward) and reaching (its toe up, about to land), first for one leg and then the other. The arms swing against the legs. Each frame is drawn in two sprites: the legs, whole from the hip, in `art/sprites/fennimore-legs.png`, and over them the body, apron and arms, in `art/sprites/fennimore-walk.png`; the body is a pixel lower as each foot lands. The frame follows the distance walked: a new one every 4.66667 pixels, which at his speed of 50 pixels a second is every 93 ms. In each frame the foot on the ground moves back exactly as far as the body moves on, so it stays put. The red line is the point the game moves along.

![Standing and the walking frames](art/walk-frames.png)

The two sprites, all 6 frames side by side: the body, and below it the legs (which start at the hip, behind the apron):

![The walking sprites](art/walk-legs.png)

| In place | Moving, at the game's speed |
|---|---|
| ![The walk in place](art/walk.gif) | ![The walk moving](art/walk-moving.gif) |

One cycle frame by frame (the ticks on the ground are 2 pixels apart, the bright ones 10). A foot on the ground stays at the same tick while it's down:

![The walk, frame by frame](art/walk-film.png)

## Animals

The animals are sprites too, moved by the room's code. Shown in their rooms, at the game's speed.

| Animal | Sprite | In the room |
|---|---|---|
| Polly, the parrot (`parrot`) | ![Polly, the parrot sprite](art/sprite-parrot.png) | ![Polly, the parrot moving](art/animal-parrot.gif) |
| The crab (`crab`) | ![The crab sprite](art/sprite-crab.png) | ![The crab moving](art/animal-crab.gif) |
| The seagull (`seagull`) | ![The seagull sprite](art/sprite-seagull.png) | ![The seagull moving](art/animal-seagull.gif) |

## Items

The things Fennimore can carry, as they appear in his pockets. Each icon is a few rectangles in `js/game/items.js`.

| Item | Icon |
|---|---|
| driftwood stick (`stick`) | ![driftwood stick](art/item-stick.png) |
| coconut (`coconut`) | ![coconut](art/item-coconut.png) |
| bottle (`bottle`) | ![bottle](art/item-bottle.png) |
| cork (`cork`) | ![cork](art/item-cork.png) |
| soggy note (`note`) | ![soggy note](art/item-note.png) |
| fishing rod (`rod`) | ![fishing rod](art/item-rod.png) |
| soggy boot (`boot`) | ![soggy boot](art/item-boot.png) |
| gold doubloon (`coin`) | ![gold doubloon](art/item-coin.png) |
| ship's biscuit (`biscuit`) | ![ship's biscuit](art/item-biscuit.png) |
| Form 7-B (`form`) | ![Form 7-B](art/item-form.png) |
| signed Form 7-B (`sform`) | ![signed Form 7-B](art/item-sform.png) |
| brass key (`key`) | ![brass key](art/item-key.png) |
| oars (`oars`) | ![oars](art/item-oars.png) |
| compass (`compass`) | ![compass](art/item-compass.png) |

## Sprite sources

The hand-drawn sources in `art/sprites/`, at five times their size. Edit these, then run `python tools/sprites.py`.

![Every sprite source](art/sprites.png)

The concept art they were drawn from is `art/concept/characters.png`.
