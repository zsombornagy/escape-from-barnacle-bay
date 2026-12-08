"use strict";

const $=id=>document.getElementById(id);
const cv=$('c');
let ctx=null; // the low-resolution screen (see gfx/screen.js); swapped while characters are drawn
const W=320,H=150,K=3,SAVE='barnacle_bay_save_v1';
let S=null,verb='walk',item1=null,busy=false,hover='',speech=null,fade=0,ended=false;
const P={x:112,y:134,tx:112,ty:134,face:1,frame:0,walking:false,arrive:null,hidden:false};
function rnd(a){return a[Math.floor(Math.random()*a.length)];}
const F=()=>S.f;
// Lines for repeat visits: each call gives the next line, then they start over. Counts live in the save.
function nth(key,lines){S.seen=S.seen||{};const n=S.seen[key]||0;S.seen[key]=n+1;return lines[n%lines.length];}
const has=id=>S.inv.includes(id);
function add(id){if(!has(id)){S.inv.push(id);Sound.sfx('pickup');}renderInv();}
function del(id){S.inv=S.inv.filter(i=>i!==id);if(item1===id)item1=null;renderInv();}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
