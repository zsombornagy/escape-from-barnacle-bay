"use strict";

/* ---------- choosing the music, and the sound buttons ---------- */
function currentTrack(){
  if(!S)return 'title';
  if(ended||S.f.launched)return 'ending';
  return dueling?'battle':S.room;
}
function renderSound(){
  const p=Sound.prefs,b=$('mute');
  b.textContent=p.muted?'Sound: off':'Sound: on';b.setAttribute('aria-pressed',String(!p.muted));
  $('volume').value=p.volume*100;
}
$('mute').onclick=()=>{Sound.toggle();renderSound();};
$('volume').oninput=e=>{Sound.setVolume(e.target.value/100);renderSound();};
document.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='m'){Sound.toggle();renderSound();}});
document.addEventListener('click',e=>{if(e.target.closest('button'))Sound.sfx(e.target.closest('.opt')?'talk':'click');});
renderSound();
