"use strict";

/* ---------- fitting the window, on a computer or a phone ----------
   The css lays the page out: on a computer the picture takes most of the window, or all that
   fits when it's full screen, with the verbs, pockets and settings under it; a phone has layouts of its own, upright and on its side.
   What's here does the parts css can't. */
let phone=false;
const UPRIGHT=matchMedia('(orientation: portrait) and (max-width: 600px)');
const SIDEWAYS=matchMedia('(orientation: landscape) and (max-height: 500px) and (pointer: coarse)');
const LETTER=1.8;      // on a phone, the size of a pixel of the speech's letters, in CSS pixels

// Choose the layout, and give the canvas at least a whole screen pixel for every part of a game
// pixel, so shrinking it to fit stays even.
function layout(){
  phone=UPRIGHT.matches||SIDEWAYS.matches;
  document.documentElement.classList.toggle('phone',phone);
  document.documentElement.classList.toggle('sideways',phone&&!UPRIGHT.matches);
  const width=cv.clientWidth,fit=width*(devicePixelRatio||1)/W;   // screen pixels to a pixel of the game
  let scale=Math.max(1,Math.ceil(fit-0.01));
  if(!phone&&scale-fit>0.01&&scale<=4)scale*=2;   // not a whole number: twice as fine, or its edges blur as it's fitted
  if(cv.width!==W*scale){cv.width=W*scale;cv.height=H*scale;}
  view.scale=scale;
  view.text=phone?Math.max(scale,Math.round(LETTER*W*scale/width)):scale;   // larger on a phone, or it'd be too small to read
}
// The title card sits in the middle of the picture: the overlay is padded down to the picture's
// box, unless the card doesn't fit there (a phone held upright), when it takes the middle of the screen.
function placeTitle(){
  const t=$('title');if(t.style.display==='none')return;
  t.style.padding='';
  const r=cv.getBoundingClientRect(),p=t.firstElementChild;
  if(p.offsetHeight+8>r.height||p.offsetWidth+8>r.width)return;
  t.style.padding=`${r.top}px ${innerWidth-r.right}px ${innerHeight-r.bottom}px ${r.left}px`;
}
// An iPhone can report its old size while it's being turned, and say nothing once the new one is
// right: so look again now and then.
function fitWindow(){layout();placeTitle();}
addEventListener('resize',fitWindow);setInterval(fitWindow,250);
layout();

// What's left of the window beside the picture takes a very dark tint of the room's shadows.
let tinted=null;
function tintWindow(r){
  if(r===tinted)return;tinted=r;
  document.body.style.backgroundColor=phone?'':`rgb(${r.mood.shadow.map(v=>Math.round(v*0.22))})`;
}

// Full screen, without the browser's own bars: the F key, or the button.
function fullScreen(){
  if(document.fullscreenElement)document.exitFullscreen();
  else document.documentElement.requestFullscreen?.().catch(()=>{});
}
$('full').onclick=fullScreen;
$('full').hidden=!document.fullscreenEnabled;
addEventListener('fullscreenchange',()=>{$('full').textContent=document.fullscreenElement?'Leave full screen':'Full screen';});
