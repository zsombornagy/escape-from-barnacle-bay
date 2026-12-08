"use strict";

/* ---------- voice-over: plays the pre-generated clip for a line, if there is one ---------- */
const Voice=(()=>{
  const PREF='barnacle_bay_voice_v1';
  let on=true,clip=null;
  try{on=localStorage.getItem(PREF)!=='off';}catch(e){}

  // 32-bit FNV-1a; must match line_id() in tools/generate_voices.py.
  function lineId(who,text){
    const s=who+'|'+text;let h=0x811c9dc5;
    for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),0x01000193)>>>0;
    return h.toString(16).padStart(8,'0');
  }
  const level=()=>Sound.prefs.muted?0:Math.min(1,Sound.prefs.volume*1.5);
  function stop(){if(clip){clip.pause();clip=null;Sound.duck(false);}}
  // Returns how long the clip lasts in milliseconds, or 0 if the line should be timed as text.
  // ended(played) is called when the clip has really finished, which can be later than its length
  // if it was slow to load; played is false if it couldn't play at all.
  function play(who,text,ended){
    stop();
    const id=lineId(who,text),seconds=VOICE_CLIPS[id];
    if(!on||!seconds||!level())return 0;
    const a=clip=new Audio('assets/voice/'+id+'.mp3');
    a.volume=level();Sound.duck(true);
    const done=played=>{if(clip!==a)return;stop();if(ended)ended(played);};
    a.onended=()=>done(true);a.onerror=()=>done(false);
    a.play().catch(()=>done(false));
    return seconds*1000;
  }
  return {
    play,stop,lineId,
    get on(){return on;},
    toggle(){on=!on;if(!on)stop();try{localStorage.setItem(PREF,on?'on':'off');}catch(e){}},
    refresh(){if(clip)clip.volume=level();},
  };
})();
