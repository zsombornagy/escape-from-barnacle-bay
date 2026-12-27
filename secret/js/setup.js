"use strict";

/* ---------- The Secret of Barnacle Bay: how it starts, and which music plays when ----------
   SPOILERS from here on: every file in this folder gives the story away.

   This is a second game on the same engine (../js/engine). It borrows the first one's rooms, people
   and music, and changes what's different now.

   One rule for these files, because the voice tool reads the lines straight from them
   (tools/secret.py): whatever is spoken is in "double quotes", and everything else in 'single' ones. */
GAME={
  saveKey:'barnacle_bay_secret_save_v1',
  hero:'fennimore',
  start:{room:'beach',x:126,y:138},
  titleRoom:'island',
  intro:()=>opening(),
  // the first game's paintings look at its flags: this is how things stand after it. And everybody he knows by now.
  onStart(){
    Object.assign(flags(),{crabGone:true,bottle:true,stick:true,cocoDown:true,coco:true,plugged:true,unchained:true,rod:true,happy:true,hardUp:false});
    for(const who of ['pruitt','molly','hardtack','barnaby','sailor'])state.seen['name/'+who]=1;
    voyage='ashore';tune='';dawn=false;
  },
  music(){return tune||SONG_OF[state.room]||state.room;},
};
const SONG_OF={island:'title',lighthouse:'lamp',graveyard:'crypt',crypt:'crypt',wreck:'beach',ledge:'jungle',kitchen:'kitchen'};
let voyage='ashore',crabBack=false,alongside=false,tune='';   // the first game's beach asks for these (js/game/ending.js there)
let dueling=false;
let closing=false;     // Molly is on her way to bed
let dawn=false;        // the sun is coming up, at the end

// Several lines in a row: whoever is named says what follows, until the next name.
async function tell(...parts){
  let who=GAME.hero;
  for(const p of parts)if(CAST[p])who=p;else await say(who,p);
}
// Marks a line, or a list of them, as this character's, where nothing else says so.
const of=(who,line)=>line;
// Change what the first game says about one of its characters.
function recast(id,parts){Object.assign(CAST[id],parts);}
// Look at another room for a while, without him in it.
async function lookIn(id){state.room=id;hero.hidden=true;fade=1;await wait(700);}
// Put him somewhere, in a scene.
function putHero(id,x,y,face=1){state.room=id;fade=1;Object.assign(hero,{x,y,tx:x,ty:y,face,walking:false,route:[],arrive:null,hidden:false});}

/* Who isn't where the first game's paintings put them: a function that gives null (not here), or
   where they are instead, [x,y,what else drawPerson takes]. */
const STAGE={
  molly:()=>state?.room==='tavern'&&flags().closed&&!closing?null:undefined,
  hardtack:()=>state?.room==='tavern'&&hardtackNow(0).he!==undefined||flags().closed&&state?.room==='tavern'?null:undefined,   // js/rooms/hardtack.js draws him, unless he's at his table
  quibble:()=>state?.room==='shop'&&flags().audit&&!flags().reunited?null:undefined,
  pruitt:()=>state?.room==='dock'&&flags().showdown?null:undefined,
};
drawPerson=(draw=>function(who,x,y,o){
  const now=STAGE[who]?.();
  if(now===null&&!o?.placed)return;
  if(now&&!o?.placed){[x,y]=now;o={...o,...now[2]};}
  const f=o?.face<0?-1:1,along=who===GAME.hero&&state;
  if(along&&has('percy'))CAST.percy.at=[x+12*f,y-46-(o?.lift||0)];
  if(along&&has('polly'))paintPolly(x-8*f,y-41-(o?.lift||0),f);   // on his shoulder, behind his head
  draw(who,x,y,o);
  if(along&&has('percy')&&speech?.who==='percy')Screen.unlit(()=>{paintPercy(x+12*f,y-30-(o?.lift||0),f);R(x+9*f-(f<0?1:0),y-22-(o?.lift||0),4,4,'#c47a54');});   // held up, to have his say
})(drawPerson);
drawSpritePart=(draw=>function(id,...rest){if(id==='parrot'&&state&&flags().pollyOut)return;draw(id,...rest);})(drawSpritePart);
