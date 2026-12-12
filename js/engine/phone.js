"use strict";

/* ---------- on a phone, upright or on its side: the layout, and touch ----------
   A finger works like the mouse: a tap walks, or does the chosen verb; a double tap does what a
   right-click does (talks to people, looks at things). There's no hovering, so instead a finger
   slid over the scene names what's under it, and the tap counts where it lifts. Speech is drawn
   larger than the game's own pixels, or it would be too small to read.
   Nothing here runs on a larger screen. */
let phone=false;
const UPRIGHT=matchMedia('(orientation: portrait) and (max-width: 600px)');
const SIDEWAYS=matchMedia('(orientation: landscape) and (max-height: 500px) and (pointer: coarse)');
const LETTER=1.8;      // the size of a pixel of the speech's letters, in CSS pixels
const FINGER=15;       // how far off a tap may land and still count, in CSS pixels
const TWICE=350;       // two taps within this many ms are a double tap

// Size the canvas to the screen: the css lays it out, and it gets at least a whole screen pixel
// for every part of a game pixel, so shrinking it to fit stays even.
function layout(){
  phone=UPRIGHT.matches||SIDEWAYS.matches;
  document.documentElement.classList.toggle('phone',phone);
  document.documentElement.classList.toggle('sideways',phone&&!UPRIGHT.matches);
  let scale=K,text=K;
  if(phone){
    const width=cv.clientWidth;
    scale=Math.ceil(width*(devicePixelRatio||1)/W);
    text=Math.max(scale,Math.round(LETTER*W*scale/width));
  }
  if(cv.width!==W*scale){cv.width=W*scale;cv.height=H*scale;}
  view.scale=scale;view.text=text;
}
addEventListener('resize',layout);
layout();
// An iPhone can report its old size while it's being turned, and say nothing once the new one is
// right: so look again now and then.
setInterval(layout,250);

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
let tap=null;          // the tap before this one: {h,v,t,x,y}
let handled=false;     // the scene has dealt with this touch, so the browser's click for it is dropped
function point(e){const h=touched(...scenePoint(e));hovered=h?h.name:'';updateSentence();}
function tapped(e){
  if(speech){skipSpeech();tap=null;return;}
  if(busy||ended||!state)return;
  const before=tap;tap=null;
  if(before&&e.timeStamp-before.t<TWICE&&Math.hypot(e.clientX-before.x,e.clientY-before.y)<FINGER*2){
    // the first tap has already set off, or done the chosen verb
    if(before.v==='walk'&&before.h&&!before.h.exit)lookOrTalk(before.h,...scenePoint(e));
    return;
  }
  const [x,y]=scenePoint(e),h=touched(x,y);
  tap={h,v:verb,t:e.timeStamp,x:e.clientX,y:e.clientY};
  hovered=h?h.name:'';act(h,x,y,verb);
}
const choosing=()=>$('dialog').style.display==='block';   // then a tap on the scene leaves the conversation (see choose)
addEventListener('pointerdown',e=>{
  handled=false;if(e.target!==cv)tap=null;   // a verb or an item in between: no longer a double tap
  finger=phone&&e.isPrimary&&e.target===cv&&!choosing();
  if(finger&&state&&!busy&&!speech)point(e);
},true);
addEventListener('pointermove',e=>{if(finger&&e.isPrimary&&state&&!busy&&!speech)point(e);},true);
addEventListener('pointerup',e=>{
  if(!finger||!e.isPrimary)return;
  finger=false;handled=true;
  const b=cv.getBoundingClientRect();   // sliding off the picture is never mind
  if(e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom)tapped(e);
  else{hovered='';updateSentence();}
},true);
addEventListener('pointercancel',()=>{finger=false;hovered='';updateSentence();},true);
addEventListener('click',e=>{if(handled){handled=false;e.stopImmediatePropagation();e.preventDefault();}},true);

// the settings, behind a button
$('menu').onclick=()=>document.documentElement.classList.toggle('menu');
addEventListener('click',e=>{if(!e.target.closest('#bar,#menu'))document.documentElement.classList.remove('menu');});
