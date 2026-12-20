"use strict";

/* ---------- the screen, and small helpers used everywhere ---------- */
const W=320,H=150; // the game's own resolution; everything is drawn at this size
const K=3;         // and shown K times larger
// How many canvas pixels a pixel of the game, and of the speech's letters, takes. A phone has its
// own (phone.js).
const view={scale:K,text:K};
const $=id=>document.getElementById(id);
const cv=$('c');   // the canvas on the page
let ctx=null;      // where drawing goes: the low-resolution screen (gfx/screen.js), or a sprite being painted

function oneOf(list){return list[Math.floor(Math.random()*list.length)];}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
// A pause in a script. If the player starts over meanwhile it never ends, and so neither does the old script.
function wait(ms){const game=state;return new Promise(r=>setTimeout(()=>{if(state===game)r();},ms));}
