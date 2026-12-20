"use strict";

/* ---------- touch, on a phone (window.js decides what's a phone, and its layout) ----------
   A finger works like the mouse: a tap walks, looks, or does the chosen verb; a double tap does
   what a right-click does (see press in interface.js). There's no hovering, so instead a finger
   slid over the scene names what's under it, and the tap counts where it lifts. */
const FINGER=15;       // how far off a tap may land and still count, in CSS pixels
const TWICE=350;       // two taps within this many ms are a double tap; a second click so soon is ignored

// The hotspot under a fingertip: the one touched, unless that's a big one with something much
// smaller right beside the finger; or, if none was, the nearest within reach. A way out has to be
// touched more exactly, so that walking near it doesn't leave the room.
function touched(x,y){
  const reach=FINGER*W/cv.clientWidth,hit=hotspotAt(x,y);
  const area=h=>h.box[2]*h.box[3];
  let best=hit,near=hit?reach/2:reach;
  for(const h of room().hotspots){
    if(h===hit||!visible(h)||hit&&area(h)>area(hit)/4)continue;
    const [a,b,c,d]=h.box,off=Math.hypot(Math.max(a-x,0,x-a-c),Math.max(b-y,0,y-b-d))*(h.exit?2:1);
    if(off<=near){near=off;best=h;}
  }
  return best;
}

let finger=false;      // a finger is on the scene
function point(e){over=touched(...scenePoint(e));updateSentence();}
const choosing=()=>$('dialog').style.display==='block';   // then a tap on the scene leaves the conversation (see choose)
addEventListener('pointerdown',e=>{
  if(e.target!==cv)pressed=null;   // a verb or an item in between: no longer a double tap
  finger=phone&&e.isPrimary&&e.target===cv&&!choosing();
  if(finger&&state&&!busy&&!speech)point(e);
},true);
addEventListener('pointermove',e=>{if(finger&&e.isPrimary&&state&&!busy&&!speech)point(e);},true);
addEventListener('pointerup',e=>{
  if(!finger||!e.isPrimary)return;
  finger=false;handled=true;
  const b=cv.getBoundingClientRect();   // sliding off the picture is never mind
  if(e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom)press(e,touched(...scenePoint(e)));
  else{over=null;updateSentence();}
},true);
addEventListener('pointercancel',()=>{finger=false;over=null;updateSentence();},true);

// the settings, behind a button
$('menu').onclick=()=>document.documentElement.classList.toggle('menu');
addEventListener('pointerup',e=>{if(!e.target.closest('#bar,#menu'))document.documentElement.classList.remove('menu');});
