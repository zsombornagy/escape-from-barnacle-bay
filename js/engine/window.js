"use strict";

/* ---------- fitting the window, on a computer or a phone ----------
   The css lays the page out: on a computer the picture takes most of the window, or all that
   fits when it's full screen, with the verbs, pockets and settings under it; a phone has layouts of
   its own, upright and on its side.
   What's here does the parts css can't. */
let phone=false;
const UPRIGHT=matchMedia('(orientation: portrait) and (max-width: 600px)');
const SIDEWAYS=matchMedia('(orientation: landscape) and (max-height: 500px) and (pointer: coarse)');
// About the size of a pixel of the letters, in CSS pixels. On a computer they're all one size: what
// people say over their heads, the sentence, the pockets and the lines to pick from. On a phone this
// is only what people say (larger than the game's own pixels, or it would be too small to read).
const LETTER=3,PHONE_SPEECH=1.8;

// Choose the layout, and give the canvas at least a whole screen pixel for every part of a game
// pixel, so shrinking it to fit stays even.
function layout(){
  phone=UPRIGHT.matches||SIDEWAYS.matches;
  document.documentElement.classList.toggle('phone',phone);
  document.documentElement.classList.toggle('sideways',phone&&!UPRIGHT.matches);
  const width=cv.clientWidth,fit=width*(devicePixelRatio||1)/W;   // screen pixels to a pixel of the game
  let scale=Math.max(1,Math.ceil(fit-0.01));
  if(!phone&&scale<=4)scale*=2;   // twice as fine, or edges blur as it's fitted, and letters have few sizes to choose from
  if(cv.width!==W*scale){cv.width=W*scale;cv.height=H*scale;}
  view.scale=scale;
  const sharp=W*scale/width;   // canvas pixels to a CSS pixel
  view.text=phone?Math.max(scale,Math.round(PHONE_SPEECH*sharp)):Math.round(LETTER*sharp);
  document.documentElement.style.setProperty('--letter',(view.text/sharp).toFixed(3)+'px');
}
const titleShown=()=>$('title').style.display!=='none';
// The title card sits in the middle of the picture, and the one at the end in the middle of its top left
// part, where the last scene leaves room for it: the overlay is padded down to that box (how much of the
// picture's width and height it takes), unless the card doesn't fit there (a phone held upright), when it
// takes the middle of the screen.
function placeCard(id,wide,high){
  const t=$(id);if(t.style.display==='none')return;
  t.style.padding='';
  const r=cv.getBoundingClientRect(),p=t.firstElementChild,right=r.left+r.width*wide,bottom=r.top+r.height*high;
  if(p.offsetHeight+8>r.height*high||p.offsetWidth+8>r.width*wide)return;
  t.style.padding=`${r.top}px ${innerWidth-right}px ${innerHeight-bottom}px ${r.left}px`;
}
function placeTitle(){placeCard('title',1,1);}
function placeEnd(){placeCard('end',0.56,0.47);}
// An iPhone can report its old size while it's being turned, and say nothing once the new one is
// right: so look again now and then.
function fitWindow(){layout();placeTitle();placeEnd();}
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
function nameFullScreen(){$('full').textContent=word(document.fullscreenElement?'Leave full screen':'Full screen');}
addEventListener('fullscreenchange',nameFullScreen);
