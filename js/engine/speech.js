"use strict";

/* ---------- speech & choices ---------- */
const SPK={P:()=>[P.x,P.y-48,'#ffffff'],pru:()=>[259,52,'#ffe066'],molly:()=>[265,62,'#ff9ecf'],hard:()=>[70,72,'#ff7a6a'],parrot:()=>[176,36,'#7dff7d'],quib:()=>[225,62,'#c9a0ff'],barn:()=>[180,70,'#8fd3ff']};
function say(who,t){return new Promise(res=>{if(!t){res();return;}const spoken=Voice.play(who,t);speech={who,t,res,until:performance.now()+(spoken?spoken+350:Math.max(1500,t.length*58))};});}
function skipSpeech(){if(speech){Voice.stop();const r=speech.res;speech=null;r();}}
function wrap(t,n){const w=t.split(' '),out=[];let l='';for(const x of w){if((l+' '+x).trim().length>n){out.push(l);l=x;}else l=(l+' '+x).trim();}if(l)out.push(l);return out;}
function drawSpeech(){
  if(!speech)return;const [x,y,c]=SPK[speech.who]();
  ctx.setTransform(1,0,0,1,0,0);ctx.font='bold 22px "Courier New",monospace';ctx.textAlign='left';
  const lines=wrap(speech.t,30),lh=25;let top=y*K-lines.length*lh;if(top<4)top=4;
  lines.forEach((ln,i)=>{const w=ctx.measureText(ln).width;const cx=Math.min(Math.max(x*K-w/2,8),960-w-8);const cy=top+(i+1)*lh;
    ctx.lineWidth=5;ctx.strokeStyle='#000';ctx.lineJoin='round';ctx.strokeText(ln,cx,cy);ctx.fillStyle=c;ctx.fillText(ln,cx,cy);});
  ctx.setTransform(K,0,0,K,0,0);
}
function choose(list){return new Promise(res=>{
  const d=$('dialog');d.innerHTML='';
  list.forEach((t,i)=>{const b=document.createElement('button');b.className='opt';b.textContent='• '+t;b.onclick=()=>{d.style.display='none';$('ui').style.display='flex';res(i);};d.appendChild(b);});
  $('ui').style.display='none';d.style.display='block';
});}
