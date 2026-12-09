"use strict";

/* ---------- save / start ---------- */
function newState(){return {room:'beach',inv:[],f:{},px:112,py:134};}
function save(){if(!S||ended)return;try{S.px=P.x;S.py=P.y;localStorage.setItem(SAVE,JSON.stringify(S));}catch(e){}}
function load(){try{const s=JSON.parse(localStorage.getItem(SAVE));return s&&s.room&&s.f?s:null;}catch(e){return null;}}
function start(state,intro){
  dueling=false;S=state;S.f.launched=false;ended=false;P.hidden=false;
  P.x=P.tx=S.px||112;P.y=P.ty=S.py||134;P.walking=false;P.arrive=null;P.face=1;
  $('title').style.display='none';$('end').style.display='none';
  $('dialog').style.display='none';$('ui').style.display='flex';
  speech=null;Voice.stop();fade=1;doing='';resetVerb();renderInv();
  if(intro)run(async()=>{await wait(700);await say('fennimore',"Ugh... my head... where is everyone?");await say('fennimore',"The Gilded Gull is GONE! They sailed off while I was napping in the flour barrel!");await say('fennimore',"With my secret chowder recipe!");await say('fennimore',"Right. I need to get off this island.");});
}
function showTitle(){
  const b=$('titleBtns');b.innerHTML='';const sv=load();
  if(sv){const c=document.createElement('button');c.textContent='Continue';c.onclick=()=>start(sv,false);b.appendChild(c);}
  const n=document.createElement('button');n.textContent='New Game';n.onclick=()=>start(newState(),true);b.appendChild(n);
  $('title').style.display='flex';
}
$('restart').onclick=()=>{if(confirm('Start over from the beginning? Your progress will be lost.')){try{localStorage.removeItem(SAVE);}catch(e){}chain=Promise.resolve();busy=false;start(newState(),true);}};
$('again').onclick=()=>{chain=Promise.resolve();busy=false;start(newState(),true);};
