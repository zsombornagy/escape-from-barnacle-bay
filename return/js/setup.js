"use strict";

/* ---------- Return to Barnacle Bay: how it starts, and which music plays when ----------
   SPOILERS from here on: every file in this folder gives the story away.

   A third game on the same engine (../js/engine), in chapters (chapters.js). As in the second one,
   the voice tool reads the lines straight from these files (tools/secret.py --game return): whatever
   is spoken is in "double quotes", and everything else in 'single' ones. */
GAME={
  saveKey:'barnacle_bay_return_save_v1',
  hero:'fennimore',
  start:{room:'card',x:160,y:130},
  titleRoom:'card',
  intro:()=>opening(),
  onStart(){tune='';voyage='ashore';trying=null;turnsWas=turnsNow();stageNow();inTheFog();resumeChapter();},
  music(){const m=room().music;return tune||(typeof m==='function'?m():m)||'title';},   // a room names its own tune, or says which
};
let tune='';   // what plays instead, during a scene
let voyage='ashore',crabBack=false,alongside=false,dawn=false;   // the first game's beach asks for these
let trying=null;   // what's being tried out in a machine just now, for its picture
const opening=()=>nextChapter();

// Several lines in a row: whoever is named says what follows, until the next name.
async function tell(...parts){
  let who=GAME.hero;
  for(const p of parts)if(CAST[p])who=p;else await say(who,p);
}
// Marks a line, or a list of them, as this character's, where nothing else says so.
const of=(who,line)=>line;
// A thing that's in more than one place, or not a plain box: the same hotspot, once for each box.
const spots=(h,...boxes)=>boxes.map(box=>({...h,box}));
// Look at another room for a while, without him in it.
async function lookIn(id){state.room=id;hero.hidden=true;fade=1;await wait(700);}
// Put him somewhere, in a scene.
function putHero(id,x,y,face=1){state.room=id;fade=1;Object.assign(hero,{x,y,tx:x,ty:y,face,walking:false,route:[],arrive:null,hidden:false});}
