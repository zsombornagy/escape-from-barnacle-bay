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
  const v=$('voice');v.textContent=Voice.on?'Voice: on':'Voice: off';v.setAttribute('aria-pressed',String(Voice.on));
  Voice.refresh();
}
$('voice').onclick=()=>{Voice.toggle();renderSound();
$('version').textContent='v'+VERSION;};
// The story cards, read by the narrator. The title card is read on request (browsers won't play
// sound before a click); the ending reads itself when it appears.
const narrationText=card=>[...document.querySelectorAll('#'+card+' .panel p:not(.how)')].map(p=>p.textContent.trim()).join(' ')+(card==='end'?' The end... or is it?':'');
$('narrate').onclick=()=>Voice.play('narrator',narrationText('title'));
$('mute').onclick=()=>{Sound.toggle();renderSound();
$('version').textContent='v'+VERSION;};
$('volume').oninput=e=>{Sound.setVolume(e.target.value/100);renderSound();
$('version').textContent='v'+VERSION;};
document.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='m'){Sound.toggle();renderSound();
$('version').textContent='v'+VERSION;}
});
document.addEventListener('click',e=>{if(e.target.closest('button'))Sound.sfx(e.target.closest('.opt')?'talk':'click');});
renderSound();
$('version').textContent='v'+VERSION;
