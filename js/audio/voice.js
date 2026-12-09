"use strict";

/* ---------- voice-over: plays the pre-generated clip for a line, if there is one ---------- */
const Voice=(()=>{
  const PREF='barnacle_bay_voice_v1';
  let on=true,playing=0; // playing: the number of the clip now playing, 0 if none
  try{on=localStorage.getItem(PREF)!=='off';}catch(e){}

  // One audio element for every line. Some browsers (Safari) only let a page start sound inside a
  // click, while lines start later, after a walk or a pause: so the element is unlocked by playing
  // silence during the first click or key press, and is then reused.
  const el=new Audio();
  const SILENCE='data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YSADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==';
  function unlock(){
    removeEventListener('pointerdown',unlock,true);removeEventListener('keydown',unlock,true);
    if(!playing){el.src=SILENCE;el.play().catch(()=>{});}
  }
  addEventListener('pointerdown',unlock,true);addEventListener('keydown',unlock,true);

  // 32-bit FNV-1a; must match line_id() in tools/generate_voices.py.
  function lineId(who,text){
    const s=who+'|'+text;let h=0x811c9dc5;
    for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),0x01000193)>>>0;
    return h.toString(16).padStart(8,'0');
  }
  const level=()=>Sound.prefs.muted?0:Math.min(1,Sound.prefs.volume*1.5);
  let count=0,finish=null;
  function stop(){if(playing){playing=0;finish=null;el.pause();Sound.duck(false);}}
  el.onended=()=>{const f=finish;stop();if(f)f(true);};
  el.onerror=()=>{const f=finish;if(!playing)return;stop();if(f)f(false);};
  // Returns how long the clip lasts in milliseconds, or 0 if the line should be timed as text.
  // ended(played) is called when the clip has really finished, which can be later than its length
  // if it was slow to load; played is false if it couldn't play at all.
  function play(who,text,ended){
    stop();
    const id=lineId(who,text),seconds=VOICE_CLIPS[id];
    if(!on||!seconds||!level())return 0;
    const n=playing=++count;finish=ended||null;
    el.src='assets/voice/'+id+'.mp3';el.volume=level();Sound.duck(true);
    el.play().catch(()=>{if(playing!==n)return;const f=finish;stop();if(f)f(false);});
    return seconds*1000;
  }
  return {
    play,stop,lineId,
    get on(){return on;},
    toggle(){on=!on;if(!on)stop();try{localStorage.setItem(PREF,on?'on':'off');}catch(e){}},
    refresh(){el.volume=level();},
  };
})();
