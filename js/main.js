"use strict";

/* ---------- loop ---------- */
let last=performance.now();
function loop(now){
  const dt=Math.min(50,now-last);last=now;
  Sound.music(currentTrack());
  if(S){
    if(P.walking){const dx=P.tx-P.x,dy=P.ty-P.y,d=Math.hypot(dx,dy),sp=0.075*dt;
      if(d<=sp){P.x=P.tx;P.y=P.ty;P.walking=false;const a=P.arrive;P.arrive=null;if(a)a();}
      else{P.x+=dx/d*sp;P.y+=dy/d*sp;if(Math.abs(dx)>0.3)P.face=dx>0?1:-1;}}
    if(speech&&now>speech.until)skipSpeech();
    if(fade>0)fade=Math.max(0,fade-dt/350);
    ctx.clearRect(0,0,W,H);
    ROOMS[S.room].draw(now);
    if(!P.hidden)layer(P.y,()=>drawPerson(P.x,P.y,FENN,P.walking?Math.floor(now/130)%4+1:0,P.face));
    paintLayers();
    ROOMS[S.room].atmosphere(now);
    Screen.grade(ROOMS[S.room].mood);Screen.present(fade);
    drawSpeech(); // on top, so lettering stays sharp
  }else{ // title screen: a live view of the beach behind the panel
    S={f:{}};ROOMS.beach.draw(now);paintLayers();ROOMS.beach.atmosphere(now);Screen.grade(ROOMS.beach.mood);Screen.present();S=null;
  }
  requestAnimationFrame(loop);
}
showTitle();
requestAnimationFrame(loop);
