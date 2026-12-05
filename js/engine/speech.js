"use strict";

/* ---------- speech & choices ---------- */
const SPK={P:()=>[P.x,P.y-48,'#ffffff'],pru:()=>[259,52,'#ffe066'],molly:()=>[265,62,'#ff9ecf'],hard:()=>[70,72,'#ff7a6a'],parrot:()=>[176,36,'#7dff7d'],quib:()=>[225,62,'#c9a0ff'],barn:()=>[180,70,'#8fd3ff']};
function say(who,t){return new Promise(res=>{if(!t){res();return;}const spoken=Voice.play(who,t);speech={who,t,res,until:performance.now()+(spoken?spoken+350:Math.max(1500,t.length*58))};});}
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
