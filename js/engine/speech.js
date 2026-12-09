"use strict";

/* ---------- speech & choices ---------- */
const SPK={fennimore:()=>[P.x,P.y-62,'#ffffff'],pruitt:()=>[259,44,'#fff290'],molly:()=>[265,48,'#f4a8f4'],hardtack:()=>[70,58,'#ff8a6a'],parrot:()=>[176,36,'#a4ff8c'],quibble:()=>[225,48,'#d8a0ff'],barnaby:()=>[180,60,'#8fd3ff']};
const textTime=t=>Math.max(1500,t.length*58);
// A voiced line stays up until its clip ends (plus a beat), however late the clip started; the
// generous deadline only matters if the clip stalls. Unvoiced lines are timed by their length.
function say(who,t){return new Promise(res=>{if(!t){res();return;}
  const s={who,t,res,until:Infinity};speech=s;
  const spoken=Voice.play(who,t,played=>{if(speech===s)s.until=Math.min(s.until,performance.now()+(played?350:textTime(t)));});
  s.until=Math.min(s.until,performance.now()+(spoken?spoken+5000:textTime(t)));});}
function skipSpeech(){if(speech){Voice.stop();const r=speech.res;speech=null;r();}}
function drawSpeech(){
  if(!speech)return;const [x,y,c]=SPK[speech.who]();
  const lines=Pixel.wrap(speech.t,170),lh=10;
  let top=Math.round(y)-lines.length*lh;if(top<3)top=3;
  lines.forEach((ln,i)=>{
    const w=Pixel.width(ln),left=Math.round(Math.min(Math.max(x-w/2,3),W-w-3));
    Pixel.outlined(Screen.out,ln,left*K,(top+i*lh)*K,K,c);
  });
}
function choose(list){return new Promise(res=>{
  const d=$('dialog');d.innerHTML='';
  list.forEach((t,i)=>{const b=document.createElement('button');b.className='opt';b.textContent=t;b.onclick=()=>{d.style.display='none';$('ui').style.display='flex';res(i);};d.appendChild(b);});
  $('ui').style.display='none';d.style.display='block';
});}
