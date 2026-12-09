"use strict";

/* ---------- the world: every room, character and item, by id ----------
   The game's own files (js/game/) fill these in. A room is usually defined in two parts, its art
   and its hotspots, from two files; defineRoom merges them.

   A room:      {floor:[top,bottom] (where the hero may walk), entrances:{fromRoom:[x,y,face?],
                 default:[x,y]}, mood (colour grade, see Screen.grade), draw(now), atmosphere(now)
                 (drawn over the characters), onEnter(), music (song name, default the room id),
                 hotspots:[...]}
   A hotspot:   {name, box:[x,y,w,h], stand:[x,y] (where the hero walks to), face (1 right, -1 left),
                 when() (shown only while it returns true), exit (room id), person (true: right-click
                 talks), and what each verb does: look, pick, open, close, push, talk, useAlone, and
                 use:{item:...}, give:{item:...}}. A verb's answer is a line for the hero to say, a
                 list of lines said in turn on each try, or a function (usually async) that runs a script.
   A character: {name, colour (speech text), look (body, see paintPerson), speechHeight (how far above
                 the feet speech is shown), voice (key in tools/voices.json, default the id)}
   An item:     {name, icon:[[x,y,w,h,colour],...] on 14x14, and verbs as for a hotspot; use:{otherItem:...}} */
const ROOMS={};
function defineRoom(id,parts){ROOMS[id]=Object.assign(ROOMS[id]||{id,hotspots:[]},parts);}
