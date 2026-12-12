"use strict";

/* ---------- the screen, and small helpers used everywhere ---------- */
const W=320,H=150; // the game's own resolution; everything is drawn at this size
const K=3;         // and shown K times larger
// The part of the room on the canvas: from column x, w columns wide, each pixel scale times larger.
// All of it, except on a phone (phone.js).
const view={x:0,w:W,scale:K};
const $=id=>document.getElementById(id);
const cv=$('c');   // the canvas on the page
let ctx=null;      // where drawing goes: the low-resolution screen (gfx/screen.js), or a sprite being painted

function oneOf(list){return list[Math.floor(Math.random()*list.length)];}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function wait(ms){return new Promise(r=>setTimeout(r,ms));}
