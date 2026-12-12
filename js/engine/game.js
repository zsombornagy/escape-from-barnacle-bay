"use strict";

/* ---------- starting, ending, and the main loop ---------- */
function start(saved,isNew){
  state=saved;ended=false;
  Object.assign(hero,{x:state.x,y:state.y,tx:state.x,ty:state.y,face:1,walking:false,arrive:null,hidden:false});
  $('title').style.display='none';$('end').style.display='none';
  $('dialog').style.display='none';$('ui').style.display='flex';
  speech=null;Voice.stop();fade=1;doing='';hovered='';resetVerb();
  if(GAME.onStart)GAME.onStart();
  if(phone)camera.enter();
  if(isNew)runScript(GAME.intro);
}
function showTitle(){
  const b=$('titleBtns');b.innerHTML='';const saved=load();
  if(saved){const c=document.createElement('button');c.textContent='Continue';c.onclick=()=>start(saved,false);b.appendChild(c);}
  const n=document.createElement('button');n.textContent='New Game';n.onclick=()=>start(newState(),true);b.appendChild(n);
  $('title').style.display='flex';
}
// The story is over: forget the save and show the ending card, read aloud.
function finish(){
  ended=true;forgetSave();
  $('end').style.display='flex';Voice.play('narrator',narrationText('end'));
}
function restart(){scripts=Promise.resolve();busy=false;forgetSave();start(newState(),true);}
$('restart').onclick=()=>{if(confirm('Start over from the beginning? Your progress will be lost.'))restart();};
$('again').onclick=restart;

// The title and ending cards, read by the narrator: the paragraphs of the card, then its
// data-narration-end, if it has one. The title card is read on request (browsers won't play
// sound before a click); the ending reads itself when it appears.
function narrationText(card){
  const el=$(card),tail=el.dataset.narrationEnd;
  return [...el.querySelectorAll('.panel p:not(.how)')].map(p=>p.textContent.trim()).join(' ')+(tail?' '+tail:'');
}
$('narrate').onclick=()=>Voice.play('narrator',narrationText('title'));

// One frame: move the hero, time the speech, then draw the room, the people in it (back to
// front), the atmosphere, and the speech on top.
function drawRoom(r,now){
  ctx.clearRect(0,0,W,H);
  r.draw(now);
  if(state&&!hero.hidden)layer(hero.y,()=>drawPerson(GAME.hero,hero.x,hero.y,{frame:hero.walking?walkFrame(hero.walked):0,face:hero.face}));
  paintLayers();
  r.atmosphere(now);
  Screen.grade(r.mood);Screen.present(state?fade:0);
}
let last=performance.now();
function frame(now){
  const dt=Math.min(50,now-last);last=now;
  Sound.music(state?GAME.music():'title');
  if(state){
    if(hero.walking){
      const dx=hero.tx-hero.x,dy=hero.ty-hero.y,d=Math.hypot(dx,dy),step=WALK_SPEED*dt;
      if(d<=step){hero.x=hero.tx;hero.y=hero.ty;hero.walking=false;const a=hero.arrive;hero.arrive=null;if(a)a();}
      else{hero.x+=dx/d*step;hero.y+=dy/d*step;hero.walked+=step;if(Math.abs(dx)>0.3)hero.face=dx>0?1:-1;}
    }
    if(speech&&now>speech.until)skipSpeech();
    if(fade>0)fade=Math.max(0,fade-dt/350);
    camera.move(now,dt);
    drawRoom(room(),now);
    drawSpeech(); // on top, so lettering stays sharp
  }else{ // title screen: a live view of a room behind the panel
    drawRoom(ROOMS[GAME.titleRoom],now);
  }
  requestAnimationFrame(frame);
}
showTitle();
requestAnimationFrame(frame);
