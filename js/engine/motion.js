"use strict";

/* ---------- motion: things that move once, when a script says so ----------
   A script starts a motion by name and can wait for it: await animate('coconut',900). The room's
   art asks how far along it is, and draws it there: const p=during('coconut'), from 0 to 1, or
   null when it isn't happening. Motions aren't saved: the flags say how things are before and
   after, and a script sets them once the motion is over (or as it starts). */
let motions={};
async function animate(name,ms){
  const m=motions[name]={start:performance.now(),ms};
  await wait(ms);
  if(motions[name]===m)delete motions[name];
}
function during(name){const m=motions[name];return m?Math.min(1,(performance.now()-m.start)/m.ms):null;}
// Part of a motion as a motion of its own: how far p is from a to b, 0 to 1.
const part=(p,a,b)=>Math.max(0,Math.min(1,(p-a)/(b-a)));

// The hero takes a pose (see his poses in js/game/cast/fennimore.js), by way of the one halfway to it.
const HALFWAY={reach:'half',up:'half',bend:'half',kneel:'bend'};
async function pose(way){hero.pose=HALFWAY[way];await wait(110);hero.pose=way;}
async function unpose(){if(HALFWAY[hero.pose]){hero.pose=HALFWAY[hero.pose];await wait(110);}hero.pose='';hero.holding=null;}
// He reaches out, and deed() is done when his hand is there; he straightens up while it goes on.
async function gesture(way,deed){
  await pose(way);await wait(170);
  await Promise.all([deed(),wait(way==='kneel'?260:200).then(unpose)]);
}
// He hops to x,y, this many pixels high.
async function hop(x,y,height,ms){
  hero.hop={x:hero.x,y:hero.y,dx:x-hero.x,dy:y-hero.y,height};
  await animate('hop',ms);
  hero.x=hero.tx=x;hero.y=hero.ty=y;
}
// Everything as it is when nobody moves, for the start of a game.
function stopMotion(){motions={};hero.pose='';hero.holding=null;}

// Draw the hero, with what he's holding: hero.holding(x,y,face) paints it at his hand.
function drawHero(){
  if(room().paths){layer(hero.y,()=>drawTiny(hero.x,hero.y));return;}
  const p=during('hop'),h=hero.hop;
  const x=p===null?hero.x:h.x+h.dx*p,y=p===null?hero.y:h.y+h.dy*p,lift=p===null?0:Math.round(4*h.height*p*(1-p));
  layer(y,()=>{
    drawPerson(GAME.hero,x,y,{frame:hero.walking?walkFrame(hero.walked):0,face:hero.face,pose:hero.pose,lift,unlit:true});
    if(hero.holding&&hero.pose)Screen.unlit(()=>hero.holding(...handOf(GAME.hero,hero.pose,x,y-lift,hero.face),hero.face));
  });
}
