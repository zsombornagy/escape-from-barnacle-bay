"use strict";

/* ---------- the interface: verbs, pockets, the sentence line, mouse and keys, sound buttons ---------- */
const VERBS=[['give','Give'],['pick','Pick up'],['use','Use'],['open','Open'],['look','Look at'],['push','Push'],['close','Close'],['talk','Talk to'],['walk','Walk to']];
const VERB_NAME=Object.fromEntries(VERBS);
// The keys laid out like the verbs: QWE, ASD, ZXC. By position (e.code), so other keyboard layouts get the same grid.
const VERB_KEYS={KeyQ:'give',KeyW:'pick',KeyE:'use',KeyA:'open',KeyS:'look',KeyD:'push',KeyZ:'close',KeyX:'talk',KeyC:'walk'};
let verb='walk';   // the chosen verb; 'walk' when none is
let picked=null;   // the item picked for Use or Give
let hovered='';    // the name of what the pointer is over
let doing='';      // while walking over to do something, the sentence of what will be done there

function chooseVerb(v){verb=v;picked=null;renderVerbs();itemsChanged();}
function resetVerb(){chooseVerb('walk');}
function renderVerbs(){
  const bar=$('verbs');bar.innerHTML='';
  for(const [id,label] of VERBS){
    const b=document.createElement('button');b.className='verb'+(verb===id&&id!=='walk'?' sel':'');b.textContent=label;
    b.onclick=()=>{if(!busy&&!ended)chooseVerb(id);};
    bar.appendChild(b);
  }
}

// An item's 14x14 pixel icon.
function icon(id){
  const c=document.createElement('canvas');c.width=c.height=14;c.className='icon';
  const g=c.getContext('2d');
  for(const [x,y,w,h,col] of ITEMS[id].icon||[]){g.fillStyle=col;g.fillRect(x,y,w,h);}
  return c;
}
function itemsChanged(){
  if(picked&&!has(picked))picked=null;
  const box=$('inv'),scrolled=box.scrollTop,before=box.children.length;box.innerHTML='';
  for(const id of state?state.items:[]){
    const b=document.createElement('button');b.className='item'+(picked===id?' sel':'');b.dataset.id=id;b.append(icon(id),ITEMS[id].name);
    b.onclick=e=>itemClicked(e,id);b.ondblclick=()=>{if(!phone)useItem(id);};b.oncontextmenu=e=>itemRightClicked(e,id);
    b.onmouseenter=()=>{if(phone)return;hovered=ITEMS[id].name;updateSentence();};b.onmouseleave=()=>{if(phone)return;hovered='';updateSentence();};
    box.appendChild(b);
  }
  box.scrollTop=box.children.length>before?box.scrollHeight:scrolled; // they may scroll on a phone: show what's new
  updateSentence();
}
// With no verb chosen a click on an item means "look", so wait a moment in case it's the start of a double-click ("use").
let lookTimer=0,lookAt=null;
function itemClicked(e,id){
  clearTimeout(lookTimer);
  if(verb!=='walk'){lookAt=null;actOnItem(id);}
  else if(phone&&lookAt===id){lookAt=null;useItem(id);} // not every phone reports a double tap
  else if(e.detail<2||phone){lookAt=id;lookTimer=setTimeout(()=>{lookAt=null;actOnItem(id);},280);}
}
// Right-clicking an item looks at it, as right-clicking a thing in the scene does.
function itemRightClicked(e,id){e.preventDefault();if(phone)return;clearTimeout(lookTimer);if(speech){skipSpeech();return;}if(busy||ended)return;resetVerb();actOnItem(id);}

// The sentence the verb, item and hovered thing make, e.g. "Use brass key with padlock".
function sentence(){
  if(phone&&verb==='walk'&&!hovered)return '';
  let s=VERB_NAME[verb];
  if(picked)s+=' '+ITEMS[picked].name+(verb==='give'?' to':' with');
  if(hovered&&hovered!==ITEMS[picked]?.name)s+=' '+hovered;
  return s;
}
function updateSentence(){$('sentence').textContent=busy||ended?'':doing||sentence();}
function interfaceChanged(){if(phone)hovered='';$('ui').classList.toggle('busy',busy);updateSentence();}

// the scene: a click does the chosen verb; a right-click talks to people and looks at things
function scenePoint(e){const b=cv.getBoundingClientRect();return [(e.clientX-b.left)/b.width*W,(e.clientY-b.top)/b.height*H];}
function lookOrTalk(h,x,y){const v=h.person?'talk':'look';chooseVerb(v);hovered=h.name;act(h,x,y,v);}
cv.addEventListener('click',e=>{if(phone)return;if(speech){skipSpeech();return;}if(busy||ended||!state)return;const [x,y]=scenePoint(e);act(hotspotAt(x,y),x,y,verb);});
cv.addEventListener('contextmenu',e=>{
  e.preventDefault();if(phone)return;if(speech){skipSpeech();return;}if(busy||ended||!state)return;
  const [x,y]=scenePoint(e),h=hotspotAt(x,y);
  if(h)lookOrTalk(h,x,y);
});
cv.addEventListener('mousemove',e=>{if(!state||phone)return;const [x,y]=scenePoint(e),h=hotspotAt(x,y),n=h?h.name:'';cv.classList.toggle('hot',!!h);if(n!==hovered){hovered=n;updateSentence();}});
cv.addEventListener('mouseleave',()=>{if(phone)return;hovered='';updateSentence();});
// Clicking anywhere else skips what's being said too, and does nothing more.
let handled=false;     // this press has been dealt with, so the browser's click for it is dropped
addEventListener('pointerdown',()=>{handled=false;},true);
addEventListener('pointerup',e=>{
  if(speech&&e.isPrimary&&!e.button&&e.target!==cv&&!e.target.closest('#bar,#menu,.overlay')){skipSpeech();handled=true;}
},true);
addEventListener('click',e=>{if(handled){handled=false;e.stopImmediatePropagation();e.preventDefault();}},true);
$('ui').addEventListener('contextmenu',e=>e.preventDefault()); // no browser menu over the verbs either
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'||e.key==='.'){skipSpeech();return;}
  if(e.key.toLowerCase()==='m'){Sound.toggle();renderSound();return;}
  if(busy||ended||!state||$('title').style.display!=='none')return;
  const v=VERB_KEYS[e.code];if(v)chooseVerb(v);
});

// sound and voice buttons, and a click for every button
function renderSound(){
  const p=Sound.prefs,b=$('mute');
  b.textContent=p.muted?'Sound: off':'Sound: on';b.setAttribute('aria-pressed',String(!p.muted));
  $('volume').value=p.volume*100;
  const v=$('voice');v.textContent=Voice.on?'Voice: on':'Voice: off';v.setAttribute('aria-pressed',String(Voice.on));
  Voice.refresh();
}
$('voice').onclick=()=>{Voice.toggle();renderSound();};
$('mute').onclick=()=>{Sound.toggle();renderSound();};
$('volume').oninput=e=>{Sound.setVolume(e.target.value/100);renderSound();};
renderSound();
$('version').textContent='v'+VERSION;
