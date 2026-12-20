"use strict";

/* ---------- starting, ending, and the main loop ---------- */
function start(saved,isNew){
  state=saved;ended=false;
  Object.assign(hero,{x:state.x,y:state.y,tx:state.x,ty:state.y,face:1,walking:false,arrive:null,hidden:false,route:[]});
  $('title').style.display='none';$('end').style.display='none';
  stopChoosing();speech=null;Voice.stop();fade=1;doing='';over=null;stopMotion();resetVerb();
  if(GAME.onStart)GAME.onStart();
  if(isNew)runScript(GAME.intro);
}
function showTitle(){
  const b=$('titleBtns');b.innerHTML='';const saved=load();
  if(saved){const c=document.createElement('button');c.textContent='Continue';c.onclick=()=>start(saved,false);b.appendChild(c);}
  const n=document.createElement('button');n.textContent='New Game';n.onclick=()=>start(newState(),true);b.appendChild(n);
  $('title').style.display='flex';placeTitle();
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
addEventListener('resize',placeTitle);setInterval(placeTitle,250);
// The story is over: forget the save and show the ending card.
function finish(){
  ended=true;forgetSave();
  $('end').style.display='flex';
}
function restart(){scripts=Promise.resolve();busy=false;forgetSave();start(newState(),true);}
$('restart').onclick=()=>{if(confirm('Start over from the beginning? Your progress will be lost.'))restart();};
$('again').onclick=restart;

// One frame: move the hero, time the speech, then draw the room, the people in it (back to
// front), the atmosphere, and the speech on top.
function drawRoom(r,now){
  ctx.clearRect(0,0,W,H);
  r.draw(now);
  if(state&&!hero.hidden)drawHero();
  paintLayers();
  r.atmosphere(now);
  Screen.grade(r.mood);Screen.present(state?fade:0);
}
// What's left of the window beside the picture takes a very dark tint of the room's shadows.
let tinted=null;
function tintWindow(r){
  if(r===tinted)return;tinted=r;
  document.body.style.backgroundColor=phone?'':`rgb(${r.mood.shadow.map(v=>Math.round(v*0.22))})`;
}
let last=performance.now();
function frame(now){
  const dt=Math.min(50,now-last);last=now;
  Sound.music(state?GAME.music():'title');
  if(state){
    if(hero.walking){
      const dx=hero.tx-hero.x,dy=hero.ty-hero.y,d=Math.hypot(dx,dy),step=WALK_SPEED*dt;
      if(d<=step){
        hero.x=hero.tx;hero.y=hero.ty;
        if(hero.route.length)[hero.tx,hero.ty]=hero.route.shift();
        else{hero.walking=false;const a=hero.arrive;hero.arrive=null;if(a)a();}
      }
      else{hero.x+=dx/d*step;hero.y+=dy/d*step;hero.walked+=step;if(Math.abs(dx)>0.3)hero.face=dx>0?1:-1;}
    }
    if(speech&&now>speech.until)skipSpeech();
    if(fade>0)fade=Math.max(0,fade-dt/350);
    drawRoom(room(),now);
    if(room().paths&&!speech)drawLabels();
    drawSpeech(); // on top, so lettering stays sharp
  }else{ // title screen: a live view of a room behind the panel
    drawRoom(ROOMS[GAME.titleRoom],now);
  }
  tintWindow(state?room():ROOMS[GAME.titleRoom]);
  requestAnimationFrame(frame);
}
showTitle();
requestAnimationFrame(frame);
