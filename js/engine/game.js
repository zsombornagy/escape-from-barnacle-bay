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
  const saved=load(),buttons=[newButton(word('New Game'),()=>start(newState(),true))];
  if(saved)buttons.unshift(newButton(word('Continue'),()=>start(saved,false)));
  if(typeof otherLanguage==='function')buttons.push(newButton(otherLanguage().name,changeLanguage));   // only in a game that has another
  $('titleBtns').replaceChildren(...buttons);
  $('title').style.display='flex';placeTitle();
}
// The story is over: forget the save and show the ending card.
function finish(){
  ended=true;forgetSave();
  $('end').style.display='flex';placeEnd();
}
function restart(){
  if(jumped){location.reload();return;}   // back to the title, and to the player's own save
  scripts=Promise.resolve();busy=false;forgetSave();start(newState(),true);
}
$('restart').onclick=()=>{if(jumped||confirm(word('Start over from the beginning? Your progress will be lost.')))restart();};
$('again').onclick=restart;

// Draw a room: the scene, the people and props in it (back to front), and the atmosphere over them.
function drawRoom(r,now){
  ctx.clearRect(0,0,W,H);
  r.draw(now);
  if(state&&!hero.hidden)drawHero();
  paintLayers();
  r.atmosphere(now);
  Screen.grade(r.mood);Screen.present(state?fade:0);
}
// One frame: move the hero, time the speech, and draw it all, with the speech on top.
let last=performance.now();
function frame(now){
  const dt=Math.min(50,now-last);last=now;
  Sound.music(state?GAME.music():'title');
  if(state){
    if(hero.walking)moveHero(WALK_SPEED*dt);
    if(speech&&now>speech.until)skipSpeech();
    if(fade>0)fade=Math.max(0,fade-dt/350);
    drawRoom(room(),now);
    drawSpeech(); // on top, so lettering stays sharp
  }else{ // title screen: a live view of a room behind the panel
    drawRoom(ROOMS[GAME.titleRoom],now);
  }
  tintWindow(state?room():ROOMS[GAME.titleRoom]);
  const onMap=!!(state&&room().paths);   // up there he only walks: no verbs, no pockets
  if(onMap!==document.documentElement.classList.contains('map'))document.documentElement.classList.toggle('map',onMap);
  requestAnimationFrame(frame);
}
showTitle();
requestAnimationFrame(frame);
