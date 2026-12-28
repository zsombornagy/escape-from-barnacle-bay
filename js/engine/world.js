"use strict";

/* ---------- the world: every room, character and item, by id ----------
   The game's own files (js/game/) fill these in. A room is usually defined in two parts, its art
   and its hotspots, from two files; defineRoom merges them.

   A room:      {floor:[top,bottom] (where the hero may walk), solid:[{box:[x,y,w,h], when()}] (what
                 stands on it, for him to walk round: see js/engine/floor.js), entrances:{fromRoom:[x,y,face?],
                 default:[x,y]}, paths (instead of floor, which makes it a map:
                 see js/engine/map.js), mood (colour grade, see Screen.grade), draw(now), atmosphere(now)
                 (drawn over the characters), onEnter(),
                 hotspots:[...]}
   A hotspot:   {name, box:[x,y,w,h], stand:[x,y] (where the hero walks to), face (1 right, -1 left),
                 when() (shown only while it returns true), exit (room id), person (their character's id),
                 standFor:{item:[x,y]} (where he stands to use that item on it, if not at stand),
                 reach (how he reaches for it: up, reach, bend or kneel, if where it is doesn't say;
                 false if he doesn't),
                 main (the verb a right-click or double tap does, or a function that gives it; without
                 it that's talk for a person and look for a thing. Leave it out where it would give a
                 puzzle away),
                 and what each verb does: look, pick, open, close, push, talk, useAlone, use:{item:...}
                 and give:{item:...} (which Use does too, for items not under use)}.
                 A verb's answer is a line for the hero to say, a list of lines said in turn on each
                 try, or a function (usually async) that runs a script.
   A character: {name, stranger (what they're called until the hero has heard their name),
                 colour (of their speech), sprite (its id, if not theirs), eye, mouth, walk and
                 poses (where these are in the sprite, see js/gfx/people.js), breath (the row they breathe down to), speechHeight (how far above
                 the feet their speech is shown, if not just over their head), talk() (what talking
                 to them does), again (what they say, in turn, before giving an answer the
                 hero has heard in an earlier conversation)}.
                 Their id is also their voice's name in tools/voices.json.
   An item:     {name, icon:[[x,y,w,h,colour],...] on 14x14, main and verbs as for a hotspot (main is
                 use, with something, if left out); use:{otherItem:...}} */
const ROOMS={},CAST={},ITEMS={};
function defineRoom(id,parts){ROOMS[id]=Object.assign(ROOMS[id]||{id,hotspots:[]},parts);}
function defineCharacter(id,def){CAST[id]=Object.assign({id,colour:'#ffffff'},def);}
function defineItem(id,def){ITEMS[id]=Object.assign({id},def);}

/* The game itself (js/game/setup.js) sets GAME: {saveKey, hero (character id), start:{room,x,y},
   titleRoom (shown behind the title), intro() (script for a new game), music() (song to play now)}. */
let GAME=null;
