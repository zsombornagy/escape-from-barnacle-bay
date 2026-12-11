"use strict";

/* ---------- the game in progress: what is saved, and the hero ----------
   state is everything that is saved: {room, items (carried, in order), flags (story progress,
   set by the game's scripts), seen (how often repeatable lines have been said), x, y}.        */
let state=null;
let ended=false; // the story is over and the ending is showing
const hero={x:0,y:0,tx:0,ty:0,face:1,walking:false,arrive:null,hidden:false,walked:0};   // walked: how far, for the legs
const flags=()=>state?state.flags:{}; // the title screen draws a room before any game has started
const room=()=>ROOMS[state.room];

const has=id=>state.items.includes(id);
// quiet: no jingle, for items handed over in the middle of a conversation
function take(id,quiet){if(!has(id)){state.items.push(id);if(!quiet)Sound.sfx('pickup');}itemsChanged();}
function drop(id){state.items=state.items.filter(i=>i!==id);itemsChanged();}

// Lines for repeat visits: each call gives the next line, then they start over.
function inTurn(key,lines){const n=state.seen[key]||0;state.seen[key]=n+1;return lines[n%lines.length];}

function newState(){const s=GAME.start;return {room:s.room,items:[],flags:{},seen:{},x:s.x,y:s.y};}
function save(){
  if(!state||ended)return;
  state.x=hero.x;state.y=hero.y;
  try{localStorage.setItem(GAME.saveKey,JSON.stringify(state));}catch(e){}
}
function load(){
  try{
    const s=JSON.parse(localStorage.getItem(GAME.saveKey));
    if(s&&s.f)return {room:s.room,items:s.inv,flags:s.f,seen:s.seen||{},x:s.px,y:s.py}; // saved before 2026-12-09
    return s&&s.room&&s.flags?s:null;
  }catch(e){return null;}
}
function forgetSave(){try{localStorage.removeItem(GAME.saveKey);}catch(e){}}
