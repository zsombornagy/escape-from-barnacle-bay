"use strict";

/* ---------- jumping to a moment of the story: a list for trying things out ----------
   In debug mode (?debug, see core.js) F4 shows the moments the game lists in GAME.moments; a click on one, or its number, starts the
   game there. From then on nothing is saved until the page is loaded again (see jumped in state.js),
   so the player's own game is still there afterwards. */
{
  const panel=$('moments'),rows=$('momentList');
  // The game as it is at moment n: everything that has changed up to and including it.
  function gameAt(n){
    const s=newState(),now=GAME.moments[n];
    for(const m of GAME.moments.slice(0,n+1)){
      s.items=[...s.items,...m.gets||[]].filter(i=>!(m.loses||[]).includes(i));
      for(const f of m.flags||[])s.flags[f]=true;
      for(const k of m.seen||[])s.seen[k]=1;
    }
    s.room=now.room;[s.x,s.y]=now.at;return s;
  }
  function jumpTo(n){
    jumped=true;toggle(false);
    scripts=Promise.resolve();busy=false;start(gameAt(n),false);
    runScript(GAME.moments[n].play||(()=>{}));
  }
  function toggle(open=panel.hidden){panel.hidden=!open;$('jumpedNote').hidden=!jumped;}
  rows.replaceChildren(...GAME.moments.map((m,i)=>newButton(i+1+'. '+m.name,()=>jumpTo(i))));
  $('momentsClose').onclick=()=>toggle(false);
  $('ownGame').onclick=()=>location.reload();
  if(DEBUG)addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    const n=/^(?:Digit|Numpad)([1-9])$/.exec(e.code);
    if(e.key==='F4')toggle();
    else if(panel.hidden)return;
    else if(e.key==='Escape')toggle(false);
    else if(n&&GAME.moments[n[1]-1])jumpTo(n[1]-1);
    else return;
    e.preventDefault();e.stopImmediatePropagation();   // while the list is open its keys are its own
  },true);
}
