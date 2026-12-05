"use strict";

/* ---------- speech & choices ---------- */
const SPK={P:()=>[P.x,P.y-48,'#ffffff'],pru:()=>[259,52,'#ffe066'],molly:()=>[265,62,'#ff9ecf'],hard:()=>[70,72,'#ff7a6a'],parrot:()=>[176,36,'#7dff7d'],quib:()=>[225,62,'#c9a0ff'],barn:()=>[180,70,'#8fd3ff']};
function say(who,t){return new Promise(res=>{if(!t){res();return;}speech={who,t,res,until:performance.now()+Math.max(1500,t.length*58)};});}
function skipSpeech(){if(speech){const r=speech.res;speech=null;r();}}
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

/* ---------- engine ---------- */
let chain=Promise.resolve();
function run(fn){chain=chain.then(async()=>{busy=true;updUI();try{await fn();}catch(e){console.error(e);}busy=false;save();updUI();});return chain;}
function walkTo(x,y,cb){
  const r=ROOMS[S.room];y=Math.max(r.floor[0],Math.min(r.floor[1],y));x=Math.max(4,Math.min(316,x));
  P.tx=x;P.ty=y;P.arrive=cb||null;P.walking=true;
}
async function go(room){
  const from=S.room;S.room=room;const e=ENTRY[room][from]||ENTRY[room].def;
  P.x=P.tx=e[0];P.y=P.ty=e[1];P.walking=false;P.arrive=null;fade=1;hover='';save();
  if(ROOMS[room].onEnter){await wait(250);await ROOMS[room].onEnter();}
}
function hotAt(x,y){const hs=ROOMS[S.room].hot;for(let i=hs.length-1;i>=0;i--){const h=hs[i];if(h.show&&!h.show())continue;const [a,b,c,d]=h.r;if(x>=a&&x<a+c&&y>=b&&y<b+d)return h;}return null;}
async function perform(v,h,it){
  if(h.exit&&(v==='walk'||v==='open'||v==='use')&&!it)return go(h.exit);
  if(v==='walk')return;
  if(v==='use'&&it){const f=h.use&&h.use[it];if(!f)return say('P',rnd(NO_USE));return typeof f==='string'?say('P',f):f();}
  if(v==='give'){if(!it)return say('P',"Give what? I should pick something from my pockets first.");const f=h.give&&h.give[it];if(!f)return say('P',h.person?rnd(NO_GIVE_P):"I'd rather keep it.");return typeof f==='string'?say('P',f):f();}
  if(v==='use'){const f=h.use1;if(!f)return say('P',rnd(NO_USE1));return typeof f==='string'?say('P',f):f();}
  const f=h[v];if(typeof f==='function')return f();if(typeof f==='string')return say('P',f);
  return say('P',rnd(DEF[v]));
}
function act(h,x,y,v){
  const it=item1;resetVerb();
  if(!h){walkTo(x,y);return;}
  const cx=h.r[0]+h.r[2]/2;
  if(v==='look'){if(Math.abs(cx-P.x)>2)P.face=cx>P.x?1:-1;run(()=>perform(v,h,it));return;}
  walkTo(h.at[0],h.at[1],()=>{P.face=h.face||(cx>P.x?1:-1);run(()=>perform(v,h,it));});
}
function invClick(id){
  if(busy||speech||ended)return;
  const d=INV[id];
  if((verb==='use'||verb==='give')&&item1&&item1!==id){
    const a=item1,v=verb;resetVerb();
    if(v==='give')return run(()=>say('P',"Give it to my own pocket? I'm generous, but not that generous."));
    const f=(INV[a].with&&INV[a].with[id])||(d.with&&d.with[a]);
    return run(()=>f?f():say('P',rnd(NO_USE)));
  }
  if(verb==='use'||verb==='give'){
    if(item1===id){item1=null;renderInv();updSentence();return;}
    item1=id;renderInv();updSentence();return;
  }
  const v=verb==='walk'?'look':verb;resetVerb();
  run(()=>{const f=d[v];if(typeof f==='function')return f();if(typeof f==='string')return say('P',f);return say('P',rnd(INVDEF[v]||DEF[v]));});
}
// "Use X" on an item alone happens if you pick Use, then the item, then click the same item again? Simpler: double-click.
function invDbl(id){if(busy||speech||ended)return;const d=INV[id];resetVerb();run(()=>d.use1?(typeof d.use1==='string'?say('P',d.use1):d.use1()):(d.open?(typeof d.open==='string'?say('P',d.open):d.open()):say('P',rnd(NO_USE1))));}

/* ---------- UI ---------- */
const VERBS=[['give','Give'],['pick','Pick up'],['use','Use'],['open','Open'],['look','Look at'],['push','Push'],['close','Close'],['talk','Talk to'],['walk','Walk to']];
const VL=Object.fromEntries(VERBS);
function renderVerbs(){const v=$('verbs');v.innerHTML='';for(const [id,l] of VERBS){const b=document.createElement('button');b.className='verb'+(verb===id&&id!=='walk'?' sel':'');b.textContent=l;b.onclick=()=>{if(busy||ended)return;verb=id;item1=null;renderVerbs();renderInv();updSentence();};v.appendChild(b);}}
function renderInv(){const v=$('inv');v.innerHTML='';for(const id of S.inv){const b=document.createElement('button');b.className='item'+(item1===id?' sel':'');b.textContent=ITEMS[id];b.onclick=()=>invClick(id);b.ondblclick=()=>invDbl(id);b.onmouseenter=()=>{hover=ITEMS[id];updSentence();};b.onmouseleave=()=>{hover='';updSentence();};v.appendChild(b);}}
function resetVerb(){verb='walk';item1=null;renderVerbs();renderInv();updSentence();}
function updSentence(){
  if(busy||ended){$('sentence').textContent='';return;}
  let s=VL[verb];if(item1)s+=' '+ITEMS[item1]+(verb==='give'?' to':' with');if(hover&&hover!==ITEMS[item1])s+=' '+hover;
  $('sentence').textContent=s;
}
function updUI(){$('ui').classList.toggle('busy',busy);updSentence();}
function evPos(e){const b=cv.getBoundingClientRect();return [(e.clientX-b.left)/b.width*W,(e.clientY-b.top)/b.height*H];}
cv.addEventListener('click',e=>{if(speech){skipSpeech();return;}if(busy||ended||!S)return;const [x,y]=evPos(e);act(hotAt(x,y),x,y,verb);});
cv.addEventListener('contextmenu',e=>{e.preventDefault();if(speech){skipSpeech();return;}if(busy||ended||!S)return;const [x,y]=evPos(e);const h=hotAt(x,y);if(h){verb='look';item1=null;act(h,x,y,'look');}});
cv.addEventListener('mousemove',e=>{if(!S)return;const [x,y]=evPos(e);const h=hotAt(x,y);const n=h?h.name:'';if(n!==hover){hover=n;updSentence();}});
cv.addEventListener('mouseleave',()=>{hover='';updSentence();});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'||e.key==='.'){skipSpeech();return;}
  if(busy||ended||!S||$('title').style.display!=='none')return;
  const m={g:'give',p:'pick',u:'use',o:'open',l:'look',s:'push',c:'close',t:'talk',w:'walk'}[e.key.toLowerCase()];
  if(m){verb=m;item1=null;renderVerbs();renderInv();updSentence();}
});

/* ---------- save / start ---------- */
function newState(){return {room:'beach',inv:[],f:{},px:140,py:128};}
function save(){if(!S||ended)return;try{S.px=P.x;S.py=P.y;localStorage.setItem(SAVE,JSON.stringify(S));}catch(e){}}
function load(){try{const s=JSON.parse(localStorage.getItem(SAVE));return s&&s.room&&s.f?s:null;}catch(e){return null;}}
function start(state,intro){
  S=state;S.f.launched=false;ended=false;P.hidden=false;
  P.x=P.tx=S.px||140;P.y=P.ty=S.py||128;P.walking=false;P.arrive=null;P.face=1;
  $('title').style.display='none';$('end').style.display='none';
  $('dialog').style.display='none';$('ui').style.display='flex';
  speech=null;fade=1;resetVerb();renderInv();
  if(intro)run(async()=>{await wait(700);await say('P',"Ugh... my head... where is everyone?");await say('P',"The Gilded Gull is GONE! They sailed off while I was napping in the flour barrel!");await say('P',"With my secret chowder recipe!");await say('P',"Right. I need to get off this island.");});
}
function showTitle(){
  const b=$('titleBtns');b.innerHTML='';const sv=load();
  if(sv){const c=document.createElement('button');c.textContent='Continue';c.onclick=()=>start(sv,false);b.appendChild(c);}
  const n=document.createElement('button');n.textContent='New Game';n.onclick=()=>start(newState(),true);b.appendChild(n);
  $('title').style.display='flex';
}
$('restart').onclick=()=>{if(confirm('Start over from the beginning? Your progress will be lost.')){try{localStorage.removeItem(SAVE);}catch(e){}chain=Promise.resolve();busy=false;start(newState(),true);}};
$('again').onclick=()=>{chain=Promise.resolve();busy=false;start(newState(),true);};

/* ---------- loop ---------- */
let last=performance.now();
function loop(now){
  const dt=Math.min(50,now-last);last=now;
  if(S){
    if(P.walking){const dx=P.tx-P.x,dy=P.ty-P.y,d=Math.hypot(dx,dy),sp=0.075*dt;
      if(d<=sp){P.x=P.tx;P.y=P.ty;P.walking=false;const a=P.arrive;P.arrive=null;if(a)a();}
      else{P.x+=dx/d*sp;P.y+=dy/d*sp;if(Math.abs(dx)>0.3)P.face=dx>0?1:-1;}}
    if(speech&&now>speech.until)skipSpeech();
    if(fade>0)fade=Math.max(0,fade-dt/350);
    ctx.setTransform(K,0,0,K,0,0);ctx.clearRect(0,0,W,H);
    ROOMS[S.room].draw(now);
    if(!P.hidden)drawPerson(P.x,P.y,FENN,P.walking?Math.floor(now/130)%4+1:0,P.face);
    drawSpeech();
    if(fade>0){ctx.fillStyle='rgba(0,0,0,'+fade+')';ctx.fillRect(0,0,W,H);}
  }else{ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#000';ctx.fillRect(0,0,960,450);}
  requestAnimationFrame(loop);
}
showTitle();
requestAnimationFrame(loop);
