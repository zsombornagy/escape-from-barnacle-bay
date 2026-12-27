"use strict";

/* ---------- chapters: a story in parts, with no way back ----------
   Each chapter is a set of rooms of its own. Nothing leads from one to the next but the story: a
   script calls nextChapter(), and everything he carries is left behind, except what the chapter
   he's leaving says he keeps. So a chapter never has more to look for than what's in it, and
   whatever a later one needs has to be in keeps, or can be found there.

   defineChapter({before() (a scene before the dark screen, if there is one), card (what's written on the dark screen before it), room, at:[x,y,face?],
   keeps:[items] (what he takes along when he leaves it), opening() (its first scene)})

   flags().chapter is which one he's in, from 0; flags().opened the last one whose opening was seen
   to its end. The game is saved before the opening, so if the page is closed during it (the end of a
   chapter is a good moment to stop) it's shown again next time. */
const CHAPTERS=[];
const defineChapter=def=>CHAPTERS.push(def);
const chapterNow=()=>CHAPTERS[flags().chapter];

async function startChapter(n){
  const c=CHAPTERS[n];
  flags().chapter=n;
  Object.assign(state,{room:c.room,x:c.at[0],y:c.at[1]});Object.assign(hero,{x:c.at[0],y:c.at[1]});save();
  await openChapter();
}
async function openChapter(){
  const c=chapterNow(),[x,y,face=1]=c.at;
  if(c.before)await c.before();
  state.room='card';hero.hidden=true;fade=1;await wait(2600);
  Object.assign(hero,{x,y,tx:x,ty:y,face,walking:false,route:[],arrive:null,hidden:false});state.room=c.room;fade=1;
  if(c.opening)await c.opening();
  flags().opened=flags().chapter;
}
async function nextChapter(){
  const keeps=chapterNow()?.keeps||[];
  state.items=state.items.filter(i=>keeps.includes(i));itemsChanged();
  await startChapter((flags().chapter??-1)+1);
}
// A saved game goes on where it was; if that was in the middle of an opening, from its beginning.
function resumeChapter(){const f=flags();if(f.chapter!==undefined&&f.opened!==f.chapter)runScript(openChapter);}

// The dark screen between two chapters, with the next one's name on it, twice as large as a sign's letters.
defineRoom('card',{
  mood:{shadow:[20,20,60],dark:0.3,light:[255,230,190],bright:0.1},
  floor:[112,145],entrances:{default:[160,130]},hotspots:[],
  draw(){R(0,0,W,H,'#000000');const t=chapterNow()?.card||'';ctx.save();ctx.scale(2,2);text(t,W/4,38,'#ffcc40');ctx.restore();},
  atmosphere(){},
});
