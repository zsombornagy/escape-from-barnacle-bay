"use strict";

/* ---------- UI ---------- */
const VERBS=[['give','Give'],['pick','Pick up'],['use','Use'],['open','Open'],['look','Look at'],['push','Push'],['close','Close'],['talk','Talk to'],['walk','Walk to']];
const VL=Object.fromEntries(VERBS);
function renderVerbs(){const v=$('verbs');v.innerHTML='';for(const [id,l] of VERBS){const b=document.createElement('button');b.className='verb'+(verb===id&&id!=='walk'?' sel':'');b.textContent=l;b.onclick=()=>{if(busy||ended)return;verb=id;item1=null;renderVerbs();renderInv();updSentence();};v.appendChild(b);}}
function renderInv(){const v=$('inv');v.innerHTML='';for(const id of S.inv){const b=document.createElement('button');b.className='item'+(item1===id?' sel':'');b.append(icon(id),ITEMS[id]);b.onclick=e=>itemClicked(e,id);b.ondblclick=()=>invDbl(id);b.oncontextmenu=e=>invRight(e,id);b.onmouseenter=()=>{hover=ITEMS[id];updSentence();};b.onmouseleave=()=>{hover='';updSentence();};v.appendChild(b);}}
// Right-clicking an item looks at it, as right-clicking a thing in the scene does.
function invRight(e,id){e.preventDefault();clearTimeout(lookTimer);if(speech){skipSpeech();return;}if(busy||ended)return;verb='walk';item1=null;invClick(id);}
$('ui').addEventListener('contextmenu',e=>e.preventDefault()); // no browser menu over the verbs either
// With no verb chosen a click means "look", so wait a moment in case it's the start of a double-click ("use").
let lookTimer=0;
function itemClicked(e,id){
  clearTimeout(lookTimer);
  if(verb!=='walk')invClick(id);
  else if(e.detail<2)lookTimer=setTimeout(()=>invClick(id),280);
}
function resetVerb(){verb='walk';item1=null;renderVerbs();renderInv();updSentence();}
// The sentence the verb, item and hovered thing make, e.g. "Use Key with Padlock".
function sentence(){let s=VL[verb];if(item1)s+=' '+ITEMS[item1]+(verb==='give'?' to':' with');if(hover&&hover!==ITEMS[item1])s+=' '+hover;return s;}
// While walking over to do something, the line shows what will be done there.
let doing='';
function updSentence(){$('sentence').textContent=busy||ended?'':doing||sentence();}
function updUI(){$('ui').classList.toggle('busy',busy);updSentence();}
function evPos(e){const b=cv.getBoundingClientRect();return [(e.clientX-b.left)/b.width*W,(e.clientY-b.top)/b.height*H];}
cv.addEventListener('click',e=>{if(speech){skipSpeech();return;}if(busy||ended||!S)return;const [x,y]=evPos(e);act(hotAt(x,y),x,y,verb);});
cv.addEventListener('contextmenu',e=>{e.preventDefault();if(speech){skipSpeech();return;}if(busy||ended||!S)return;const [x,y]=evPos(e);const h=hotAt(x,y);if(h){const v=h.person?'talk':'look';verb=v;item1=null;hover=h.name;act(h,x,y,v);}});
cv.addEventListener('mousemove',e=>{if(!S)return;const [x,y]=evPos(e);const h=hotAt(x,y);const n=h?h.name:'';cv.classList.toggle('hot',!!h);if(n!==hover){hover=n;updSentence();}});
cv.addEventListener('mouseleave',()=>{hover='';updSentence();});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'||e.key==='.'){skipSpeech();return;}
  if(busy||ended||!S||$('title').style.display!=='none')return;
  const m={g:'give',p:'pick',u:'use',o:'open',l:'look',s:'push',c:'close',t:'talk',w:'walk'}[e.key.toLowerCase()];
  if(m){verb=m;item1=null;renderVerbs();renderInv();updSentence();}
});
