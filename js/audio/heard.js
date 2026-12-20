"use strict";

/* ---------- what was just heard: a list for finding a clip or a sound that's wrong ----------
   The Debug button shows the latest voice clips and sounds, newest first, to play again or to
   copy the name of, which is what tools/voice.py redo and tools/sfx.py take. */
const Heard=(()=>{
  const KEEP=40,list=[],el=new Audio(),panel=$('heard'),rows=$('heardList');
  let waiting=false,inside=false;   // the list keeps still while the pointer is on it
  // who: the speaker of a voice clip, or '' for a sound. A sound heard again moves to the top.
  function add(name,who='',text=''){
    const i=list.findIndex(h=>h.name===name);if(i>=0)list.splice(i,1);
    list.unshift({name,who,text});list.length=Math.min(list.length,KEEP);
    if(inside)waiting=true;else show();
  }
  const label=h=>h.who?`voice ${h.name} ${h.who}: ${h.text}`:`sound ${h.name}`;
  function play(h){
    el.src=h.who?'assets/voice/'+h.name+'.mp3':'data:audio/mpeg;base64,'+SFX_DATA[h.name];
    el.volume=Math.min(1,Sound.prefs.volume*1.5);el.play().catch(()=>{});
  }
  async function copy(h,b){
    const t=label(h);
    try{await navigator.clipboard.writeText(t);}
    catch(e){const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();document.execCommand('copy');a.remove();}
    b.textContent='Copied';setTimeout(()=>{b.textContent='Copy';},1200);
  }
  function button(t,does){const b=document.createElement('button');b.textContent=t;b.onclick=()=>does(b);return b;}
  function show(){
    waiting=false;if(panel.hidden)return;
    rows.replaceChildren(...list.map(h=>{
      const r=document.createElement('div'),s=document.createElement('span');s.textContent=label(h);
      r.append(button('Play',()=>play(h)),button('Copy',b=>copy(h,b)),s);return r;
    }));
    if(!list.length)rows.textContent='Nothing yet.';
  }
  function toggle(){panel.hidden=!panel.hidden;inside=false;document.documentElement.classList.remove('menu');if(panel.hidden)el.pause();show();}
  $('debug').onclick=toggle;$('heardClose').onclick=toggle;
  panel.addEventListener('pointerenter',()=>{inside=true;});
  panel.addEventListener('pointerleave',()=>{inside=false;if(waiting)show();});
  return {add,list};
})();
