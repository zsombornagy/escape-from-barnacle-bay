"use strict";

/* ---------- on a phone held upright: a bigger scene with a camera, and touch ----------
   The scene shows about half the room, twice as large; the camera follows the hero and whoever
   speaks, and a finger drags it. Pointing and right-clicking need a mouse, so here:
   - tapping a thing walks to it and aims at it: its name shows, and the next verb is done to it;
   - tapping a verb first, then a thing, works as with a mouse;
   - holding a thing (or an item) talks to people and looks at everything else.
   Nothing here runs on a wider screen. */
let phone=false;
let aimed=null;    // what the next verb will be done to: {h: hotspot} or {id: item}, or null
const UPRIGHT=matchMedia('(orientation: portrait) and (max-width: 600px)');
const COLUMNS=165;     // about how much of the room to show, in game pixels
const CONTROLS=250;    // the height the controls need below the scene, in CSS pixels
const FINGER=18;       // how far off a tap may land and still count, in CSS pixels

// Size the canvas to the screen. A game pixel is always a whole number of screen pixels, or
// the pixel art would come out uneven.
function layout(){
  const was=phone;phone=UPRIGHT.matches;
  document.documentElement.classList.toggle('phone',phone);
  let width=W*K,scale=K;
  if(phone){
    const dpr=devicePixelRatio||1;
    width=Math.floor(document.documentElement.clientWidth*dpr);
    scale=Math.max(Math.ceil(width/W),Math.min(Math.round(width/COLUMNS),Math.floor((innerHeight-CONTROLS)*dpr/H)));
    cv.style.width=width/dpr+'px';cv.style.height=H*scale/dpr+'px';
  }else cv.style.width=cv.style.height='';
  if(cv.width!==width||cv.height!==H*scale){cv.width=width;cv.height=H*scale;}
  view.scale=scale;view.w=width/scale;
  if(!phone)view.x=0;
  if(was!==phone){aim(null);itemsChanged();if(state)camera.enter();}
}

/* ---------- the camera ---------- */
const camera=(()=>{
  const PAN=2600;        // how long the first look across a room takes, in ms
  const EDGE=34;         // how near the edge someone may speak before the camera moves to them
  let place='',spoke=null,walked=false,held=false,pan=null,goal=0;
  const keep=x=>Math.max(0,Math.min(W-view.w,x));
  const show=x=>{view.x=Math.round(x*view.scale)/view.scale;};   // whole screen pixels
  let at=0;              // where the camera is, before rounding
  return {
    get resting(){return !pan&&at===goal;},
    // Into a room: straight to the hero, or, the first time, across the room to them.
    enter(){
      place=state.room;held=false;spoke=null;
      goal=at=keep(hero.x-view.w/2);pan=null;
      const key='view/'+place;
      if(!state.seen[key]){state.seen[key]=1;pan={from:goal>(W-view.w)/2?0:keep(W),t:0};at=pan.from;}
      show(at);
    },
    // Hold still under a finger, and stay there until he walks or someone speaks.
    stop(){held=true;pan=null;goal=at;},
    drag(dx){goal=at=keep(at-dx);show(at);},
    move(now,dt){
      if(!phone||!state)return;
      if(place!==state.room){this.enter();return;}
      const r=room(),focus=r.camera&&r.camera(now);
      if(hero.walking&&!walked)held=false;
      walked=hero.walking;
      if(speech&&speech!==spoke)held=false;
      spoke=speech;
      if(focus!=null)goal=keep(focus-view.w/2);
      else if(!held){
        if(hero.walking)goal=keep(hero.x-view.w/2);
        else if(speech){
          const x=(CAST[speech.who].at||[hero.x])[0];
          if(x<goal+EDGE)goal=keep(x-EDGE);else if(x>goal+view.w-EDGE)goal=keep(x+EDGE-view.w);
        }
      }
      if(pan){
        pan.t=Math.min(1,pan.t+dt/PAN);
        const u=pan.t*pan.t*(3-2*pan.t);at=pan.from+(goal-pan.from)*u;
        if(pan.t===1)pan=null;
      }else at+=(goal-at)*(1-Math.exp(-dt/220));
      if(Math.abs(goal-at)<0.2)at=goal;
      show(at);
    },
  };
})();

/* ---------- touch ---------- */
// Aim at a thing or an item, or at nothing; the sentence line says which.
function aim(t){
  if(!t&&!aimed)return;
  aimed=t;hovered=t?(t.h?t.h.name:ITEMS[t.id].name):'';
  itemsChanged();
}
// What was aimed at may have been taken, used up, or left behind in another room.
function aimCheck(){if(aimed&&!(aimed.h?room().hotspots.includes(aimed.h)&&visible(aimed.h):has(aimed.id)))aim(null);}
const takesItem=v=>v==='use'||v==='give';

// The hotspot under a fingertip: the one touched, unless that's a big one with something much
// smaller right beside the finger; or, if none was, the nearest within reach.
function touched(x,y){
  const reach=FINGER*view.w/cv.clientWidth,hit=hotspotAt(x,y);
  const area=h=>h.box[2]*h.box[3];
  let best=hit,near=hit?reach/2:reach;
  for(const h of room().hotspots){
    if(h===hit||!visible(h)||hit&&area(h)>area(hit)/4)continue;
    const [a,b,c,d]=h.box,off=Math.hypot(Math.max(a-x,0,x-a-c),Math.max(b-y,0,y-b-d));
    if(off<=near){near=off;best=h;}
  }
  return best;
}
const middle=h=>[h.box[0]+h.box[2]/2,h.box[1]+h.box[3]/2];

function sceneTapped(){
  if(speech){skipSpeech();return;}
  if(busy||ended||!state)return;
  const [x,y]=touchedAt,h=touched(x,y),v=verb;   // where the finger came down, not where the picture has got to
  aimed=null;hovered=h?h.name:'';
  act(h,x,y,v);
  if(v==='walk'&&h&&!h.exit)aim({h});
}
function verbTapped(v){
  const t=aimed;
  if(!t||v==='walk'||verb!=='walk'){chooseVerb(v===verb?'walk':v);return;}   // the same verb again: never mind
  if(t.id){
    chooseVerb(v);
    if(takesItem(v)){picked=t.id;itemsChanged();}else actOnItem(t.id);
  }else if(takesItem(v)&&state.items.length&&!(v==='use'&&t.h.useAlone)){
    chooseVerb(v);aim(t);   // use or give what? an item comes next
  }else{
    chooseVerb(v);hovered=t.h.name;act(t.h,...middle(t.h),v);
  }
}
function itemTapped(id){
  if(speech){skipSpeech();return;}
  if(busy||ended)return;
  if(takesItem(verb)&&aimed&&aimed.h){const h=aimed.h;picked=id;act(h,...middle(h),verb);}
  else if(verb==='use'&&picked===id)useItem(id);   // use it twice: on its own
  else if(verb!=='walk')actOnItem(id);
  else aim({id});
}

// Tapping, dragging and holding. A tap on the scene counts as the finger lifts, since browsers may
// drop the click of a tap that quickly follows a drag. When the click does come, it's swallowed if
// the touch has been dealt with. While choices are showing it isn't: a tap beside them leaves
// the conversation (see choose).
const HOLD=450,SLOP=8;   // ms, and CSS pixels
let press=null,spent=false,touchedAt=null;
addEventListener('pointerdown',e=>{
  spent=false;clearTimeout(press&&press.timer);press=touchedAt=null;
  if(!phone||!e.isPrimary)return;
  const item=e.target.closest('.item'),scene=e.target===cv;
  if(!item&&!scene)return;
  if(scene&&state){touchedAt=scenePoint(e);if(!hero.walking)camera.stop();}
  press={x:e.clientX,y:e.clientY,last:e.clientX,scene,moved:false};
  press.timer=setTimeout(()=>{
    if(speech||busy||ended||!state)return;
    spent=true;
    if(item){resetVerb();actOnItem(item.dataset.id);return;}
    const [x,y]=touchedAt,h=touched(x,y);if(h)lookOrTalk(h,x,y);
  },HOLD);
},true);
addEventListener('pointermove',e=>{
  if(!press||!e.isPrimary)return;
  if(!press.moved&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>SLOP){press.moved=true;clearTimeout(press.timer);if(press.scene&&state)camera.stop();}
  if(press.moved&&press.scene&&!spent&&state){
    camera.drag((e.clientX-press.last)/cv.clientWidth*view.w);press.last=e.clientX;
  }
},true);
function release(e){
  if(!press||!e.isPrimary)return;
  const p=press;press=null;clearTimeout(p.timer);
  if(p.moved)spent=true;
  if(e.type==='pointerup'&&p.scene&&!spent&&$('dialog').style.display!=='block'){spent=true;sceneTapped();}
}
addEventListener('pointerup',release,true);addEventListener('pointercancel',release,true);
addEventListener('click',e=>{if(spent&&phone){spent=false;e.stopImmediatePropagation();e.preventDefault();}},true);

$('menu').onclick=()=>document.documentElement.classList.toggle('menu');
addEventListener('click',e=>{if(!e.target.closest('#bar,#menu'))document.documentElement.classList.remove('menu');});

addEventListener('resize',layout);
layout();
