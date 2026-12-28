"use strict";

/* ---------- the screen, and small helpers used everywhere ---------- */
const W=320,H=150; // the game's own resolution; everything is drawn at this size
// How many canvas pixels a pixel of the game, and of the speech's letters, takes (see layout in window.js).
const view={scale:3,text:3};
// Whether the keys for working on the game are on, F2 (js/audio/heard.js) and F4 (moments.js): with ?debug at the end of the page's address.
const DEBUG=new URLSearchParams(location.search).has('debug');
const $=id=>document.getElementById(id);
const cv=$('c');   // the canvas on the page
let ctx=null;      // where drawing goes: the low-resolution screen (gfx/screen.js), or a sprite being painted

// v, but no less than low and no more than high.
const clamp=(v,low,high)=>Math.max(low,Math.min(high,v));
const rgbOf=hex=>[1,3,5].map(i=>parseInt(hex.substr(i,2),16));   // '#ff8a28' as [255,138,40]
// What's shown can be in another language than what's spoken, in a game that has one (language.js): Language
// is the one that's on, null for English. shown: a line that who says; word: a button, a sign, a name.
let Language=null;
// partner: who the hero is talking to, as another language may have a different word for each.
let partner=null;
const shown=(who,t)=>(who===GAME.hero?Language?.to?.[partner]?.[t]:null)??Language?.lines[who]?.[t]??t;
const word=t=>Language?.words[t]??Language?.names[t]?.[0]??t;
function newCanvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function newButton(label,pressed,kind=''){const b=document.createElement('button');b.className=kind;b.textContent=label;b.onclick=pressed;return b;}
function oneOf(list){return list[Math.floor(Math.random()*list.length)];}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
// A pause in a script. If the player starts over meanwhile it never ends, and so neither does the old script.
function wait(ms){const game=state;return new Promise(r=>setTimeout(()=>{if(state===game)r();},ms));}
