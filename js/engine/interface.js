"use strict";

/* ---------- the interface: verbs, pockets, the sentence line, mouse and keys, sound buttons ---------- */
const VERBS=[['give','Give'],['pick','Pick up'],['use','Use'],['open','Open'],['look','Look at'],['push','Push'],['close','Close'],['talk','Talk to'],['walk','Walk to']];
const VERB_NAME=Object.fromEntries(VERBS);
// The keys laid out like the verbs: QWE, ASD, ZXC. By position (e.code), so other keyboard layouts get the same grid.
const VERB_KEYS={KeyQ:'give',KeyW:'pick',KeyE:'use',KeyA:'open',KeyS:'look',KeyD:'push',KeyZ:'close',KeyX:'talk',KeyC:'walk'};
let verb='walk';   // the chosen verb; 'walk' when none is
let chosen=false;  // the player chose it, which tells a chosen Walk to from no verb at all
let picked=null;   // the item picked for Use or Give
let lookTimer=0,lookAt=null;   // on a phone, a look that waits in case a second tap follows, and the item it's at
let over=null;     // what the pointer is over: a hotspot, or an item in the pockets
let doing='';      // while walking over to do something, the sentence of what will be done there

function chooseVerb(v,byPlayer=false){verb=v;chosen=byPlayer;picked=null;clearTimeout(lookTimer);lookAt=null;renderVerbs();itemsChanged();}
function resetVerb(){chooseVerb('walk');}
function renderVerbs(){
  $('verbs').replaceChildren(...VERBS.map(([id,label])=>
    newButton(word(label),()=>{if(canAct())chooseVerb(id,true);},'verb'+(verb===id&&(chosen||id!=='walk')?' sel':''))));
}

// An item's 14x14 pixel icon.
function icon(id){
  const c=newCanvas(14,14),g=c.getContext('2d');c.className='icon';
  for(const [x,y,w,h,col] of ITEMS[id].icon||[]){g.fillStyle=col;g.fillRect(x,y,w,h);}
  return c;
}
function itemsChanged(){
  if(picked&&!has(picked))picked=null;
  const box=$('inv'),scrolled=box.scrollTop,before=box.children.length;box.innerHTML='';
  for(const id of state?state.items:[]){
    const b=newButton(word(ITEMS[id].name),()=>itemClicked(id),'item'+(picked===id?' sel':''));b.dataset.id=id;b.prepend(icon(id));
    b.oncontextmenu=e=>itemRightClicked(e,id);
    b.onmouseenter=()=>{if(phone)return;over=ITEMS[id];updateSentence();};b.onmouseleave=()=>{if(phone)return;over=null;updateSentence();};
    box.appendChild(b);
  }
  box.scrollTop=box.children.length>before?box.scrollHeight:scrolled; // they may scroll on a phone: show what's new
  updateSentence();
}
// With no verb chosen a tap on an item means "look", so wait a moment in case it's the start of a double tap.
// A mouse has a right button for that, so its clicks count at once.
function itemClicked(id){
  clearTimeout(lookTimer);
  if(!phone||verb!=='walk'){lookAt=null;actOnItem(id);}
  else if(lookAt===id){lookAt=null;doMainItem(id);} // not every phone reports a double tap
  else{lookAt=id;lookTimer=setTimeout(()=>{lookAt=null;actOnItem(id);},280);}
}
// Right-clicking an item does its main verb, as a double tap does.
function itemRightClicked(e,id){e.preventDefault();if(phone)return;clearTimeout(lookTimer);if(speech){skipSpeech();return;}doMainItem(id);}

// What a click does to what the pointer is over, and what a right-click or a double tap does.
const isItem=t=>ITEMS[t.id]===t;
const clickVerb=()=>chosen||verb!=='walk'||!over||over.exit?verb:'look';
function mainVerb(t){
  const main=typeof t.main==='function'?t.main():t.main;
  return main||(isItem(t)?'use':t.exit?'walk':t.person?'talk':'look');
}

// What to call something: a person by name only once the hero has heard it (say notes that, in speech.js).
function nameOf(t){
  const c=CAST[t.person];
  return c&&c.stranger?(state.seen['name/'+c.id]?c.name:c.stranger):t.name;
}
// The sentence the verb, item and hovered thing make, e.g. "Use brass key with padlock".
function sentence(){
  if(phone&&verb==='walk'&&!chosen&&!over)return '';
  if(Language){
    const forms=n=>Language.names[state.room+'/'+n]||Language.names[n]||[n,n,n,n,n];
    return Language.sentence(clickVerb(),picked&&forms(ITEMS[picked].name),over&&over!==ITEMS[picked]?forms(nameOf(over)):null);
  }
  let s=VERB_NAME[clickVerb()];
  if(picked)s+=' '+ITEMS[picked].name+(verb==='give'?' to':' with');
  if(over&&over!==ITEMS[picked])s+=' '+nameOf(over);
  return s;
}
function updateSentence(){
  if(over&&!(isItem(over)?has(over.id):room().hotspots.includes(over)&&visible(over)))over=null; // it's gone
  $('sentence').textContent=busy||ended?'':doing||sentence();
  const main=over&&!chosen&&verb==='walk'&&!busy?mainVerb(over):''; // light up what a right-click would do
  [...$('verbs').children].forEach((b,i)=>b.classList.toggle('main',VERBS[i][0]===main));
}
function interfaceChanged(){if(phone)over=null;$('ui').classList.toggle('busy',busy||ended);updateSentence();}

// the scene: a click does the chosen verb, or else walks, or looks at what it's on; a right-click
// or a double tap does the main verb of what it's on
function scenePoint(e){const b=cv.getBoundingClientRect();return [(e.clientX-b.left)/b.width*W,(e.clientY-b.top)/b.height*H];}
function doMain(h,x,y){const v=mainVerb(h);chooseVerb(v);over=h;act(h,x,y,v);}
let pressed=null;      // the click or tap before this one, if it did something: {h,waits,t,x,y}
function press(e,h){
  const before=pressed,[x,y]=scenePoint(e);pressed=null;
  if(before&&e.timeStamp-before.t<TWICE&&Math.hypot(e.clientX-before.x,e.clientY-before.y)<FINGER*2){
    // the first has already done its part, unless it was a tap that waited to see if this one came
    if(before.waits&&canAct())doMain(before.h,x,y);
    return;
  }
  if(speech){skipSpeech();return;}
  if(!canAct())return;
  over=h;
  const v=clickVerb(),waits=phone&&!!h&&!chosen&&verb==='walk'&&v==='look'&&mainVerb(h)!=='look';
  pressed={h,waits,t:e.timeStamp,x:e.clientX,y:e.clientY};
  if(!waits){act(h,x,y,v);return;}
  clearTimeout(lookTimer);updateSentence();
  lookTimer=setTimeout(()=>{if(canAct()&&room().hotspots.includes(h)&&visible(h))act(h,x,y,'look');},TWICE);
}
cv.addEventListener('click',e=>{if(!phone)press(e,hotspotAt(...scenePoint(e)));});
cv.addEventListener('contextmenu',e=>{
  e.preventDefault();if(phone)return;if(speech){skipSpeech();return;}if(!canAct())return;
  const [x,y]=scenePoint(e),h=hotspotAt(x,y);
  pressed=null;if(h)doMain(h,x,y);
});
cv.addEventListener('mousemove',e=>{if(!state||phone)return;const [x,y]=scenePoint(e),h=hotspotAt(x,y);if(h!==over){over=h;updateSentence();}});
cv.addEventListener('mouseleave',()=>{if(phone)return;over=null;updateSentence();});
// Clicking anywhere else skips what's being said too, and does nothing more.
let handled=false;     // this press has been dealt with, so the browser's click for it is dropped
addEventListener('pointerdown',()=>{handled=false;},true);
addEventListener('pointerup',e=>{
  if(speech&&e.isPrimary&&!e.button&&e.target!==cv&&!e.target.closest('#bar,#menu,#heard,.overlay')){skipSpeech();handled=true;}
},true);
addEventListener('click',e=>{if(handled){handled=false;e.stopImmediatePropagation();e.preventDefault();}},true);
$('ui').addEventListener('contextmenu',e=>e.preventDefault()); // no browser menu over the verbs either
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'||e.key==='.'){skipSpeech();return;}
  if(e.key.toLowerCase()==='m'){Sound.toggle();renderSound();return;}
  if(e.key.toLowerCase()==='f'&&!e.ctrlKey&&!e.metaKey){fullScreen();return;}
  const n=/^(?:Digit|Numpad)([1-9])$/.exec(e.code),choice=n&&choosing()&&$('dialog').children[n[1]-1];
  if(choice&&!titleShown()&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey){choice.click();return;}
  const v=VERB_KEYS[e.code];if(v&&canAct()&&!titleShown()&&!room().paths)chooseVerb(v,true);
});

// sound and voice buttons, and a click for every button
function renderSound(){
  const p=Sound.prefs,b=$('mute');
  b.textContent=word(p.muted?'Sound: off':'Sound: on');b.setAttribute('aria-pressed',String(!p.muted));
  $('volume').value=p.volume*100;
  const v=$('voice');v.textContent=word(Voice.on?'Voice: on':'Voice: off');v.setAttribute('aria-pressed',String(Voice.on));
  Voice.refresh();
}
$('voice').onclick=()=>{Voice.toggle();renderSound();};
$('mute').onclick=()=>{Sound.toggle();renderSound();};
$('volume').oninput=e=>{Sound.setVolume(e.target.value/100);renderSound();};
renderSound();
$('version').textContent='v'+VERSION;

// the settings, behind a button
$('menu').onclick=()=>document.documentElement.classList.toggle('menu');
addEventListener('pointerup',e=>{if(!e.target.closest('#bar,#menu'))document.documentElement.classList.remove('menu');});
