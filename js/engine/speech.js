"use strict";

/* ---------- speech, choices and conversations ---------- */
let speech=null; // the line being said: {who, t (text), res (resolves say's promise), until (time it ends), start, voiced}

const textTime=t=>Math.max(1500,t.length*58);
// Reading along in another language than the voice's takes longer than listening.
const readTime=(who,t)=>Language?Math.max(1800,900+shown(who,t).length*72):0;
// Show a line over the speaker's head, play its voice clip, and resolve when it's over (or skipped).
// A voiced line stays up until its clip ends (plus a beat), however late the clip started; the
// generous deadline only matters if the clip stalls. Unvoiced lines are timed by their length.
function speak(who,t){return new Promise(res=>{
  if(!t){res();return;}
  const s={who,t,res,until:Infinity,start:performance.now()};speech=s;
  const spoken=Voice.play(who,t,played=>{if(speech!==s)return;s.until=Math.min(s.until,played?Math.max(performance.now()+350,s.start+readTime(who,t)):performance.now()+Math.max(textTime(t),readTime(who,t)));if(!played){s.voiced=false;s.start=performance.now();}});
  s.voiced=spoken>0;s.until=Math.min(s.until,performance.now()+Math.max(spoken?spoken+5000:textTime(t),readTime(who,t)));
});}
// Say a line. The first one of an answer that was heard in an earlier conversation too gets a
// word about it first: one of the speaker's own again lines, in turn.
let asking=null;   // the question now being answered, until the answer starts: {line, again}
async function say(who,t){
  if(who!==GAME.hero)for(const id in CAST)if(CAST[id].stranger&&t.includes(CAST[id].name.split(' ').pop()))state.seen['name/'+id]=1;
  if(asking&&t&&who!==GAME.hero){
    const key='asked/'+who+'/'+asking.line,again=asking.again??CAST[who].again;asking=null;
    if(again&&state.seen[key]===t)await speak(who,typeof again==='string'?again:inTurn('again/'+who,again));
    state.seen[key]=t;
  }
  return speak(who,t);
}
const heroSays=t=>say(GAME.hero,t);
function skipSpeech(){if(speech){Voice.stop();const r=speech.res;speech=null;r();}}

// How open who's mouth is now: 0 shut, 1 open, 2 wide. A voiced line follows its clip; an
// unvoiced one follows its text as it's read, a letter every so often: open on vowels, wide
// on a and o, shut on m, b and p (the lips meet), between words and at punctuation.
function mouthOpen(who){
  if(!speech||speech.who!==who)return 0;
  if(speech.voiced)return Voice.mouth();
  const t=speech.t,step=80,at=Math.floor((performance.now()-speech.start)/step)*step,i=Math.floor(at/textTime(t)*t.length);
  if(!(i>=0&&i<t.length))return 0;
  const ch=t[i].toLowerCase();
  return 'ao'.includes(ch)?2:'eiuy'.includes(ch)?1:'mbp'.includes(ch)||!/[a-z]/.test(ch)?0:1;
}

// Where a character's speech goes: above where they were last drawn (see drawPerson), or where
// the scene says they are (speaksAt), for characters drawn some other way.
function speaksAt(who,x,y){CAST[who].at=[x,y];}
function drawSpeech(){
  if(!speech)return;
  // everything here is measured in pixels of the letters, which have a size of their own (see layout in window.js)
  const s=view.text,r=view.scale/s,wide=W*r;
  const c=CAST[speech.who];let [x,y]=(c.at||[W/2,40]).map(v=>v*r);
  const lines=Pixel.wrap(shown(speech.who,speech.t),phone?Math.min(200,wide-8):170),lh=11;
  if(phone){const half=Math.max(...lines.map(Pixel.width))/2+5;x=clamp(x,half,wide-half);} // near an edge, move them together
  let top=Math.round(y)-lines.length*lh;if(top<4)top=4;
  const placed=lines.map((ln,i)=>{
    const w=Pixel.width(ln),left=Math.round(clamp(x-w/2,5,wide-w-5));
    return [ln,left*s,(top+i*lh)*s,s];
  });
  Pixel.halo(Screen.out,placed);   // all of it first, so that no line's black covers another's letters
  for(const line of placed)Pixel.draw(Screen.out,...line,c.colour);
}

// Offer the player a list of things to say; resolves with the index of the one picked. If leave
// is given, clicking away from the lines (on the scene, or beside them) picks that one.
let leaving=null;   // the listener for clicks away from them
let offered=[];     // what they are, in English
function renderChoices(){[...$('dialog').children].forEach((b,i)=>{b.textContent=shown(GAME.hero,offered[i]);});}
const choosing=()=>$('dialog').style.display==='block';
function stopChoosing(){removeEventListener('click',leaving,true);$('dialog').style.display='none';$('ui').style.display='flex';}
function choose(list,leave){return new Promise(res=>{
  const d=$('dialog');
  const pick=i=>{stopChoosing();res(i);};
  leaving=e=>{if((e.target===cv||e.target.closest('#dialog'))&&!e.target.closest('.opt')){e.stopPropagation();pick(leave);}};
  offered=list;d.replaceChildren(...list.map((t,i)=>newButton(shown(GAME.hero,t),()=>pick(i),'opt')));
  if(leave>=0)addEventListener('click',leaving,true);
  d.classList.toggle('many',list.length>7);
  $('ui').style.display='none';d.style.display='block';
});}

// A greeting: the first line on meeting someone, then the others in turn on later visits.
function greet(who,key,lines){partner=who;const n=state.seen[key]||0;state.seen[key]=n+1;return say(who,n?lines[1+(n-1)%(lines.length-1)]:lines[0]);}

// A conversation: after the greeting, if there is one, the player picks from options() until
// one without a script (usually "Goodbye.") ends it; clicking away from the lines picks that one.
// options() is asked again each time, so the choices can change as the talk goes on: each is
// [what the hero says, async script], and null entries are left out. What has been said isn't
// offered again until the next conversation (see say for what happens then), which
// a third entry can change: the one again line that fits this question, or false for none. And once
// only the goodbye is left it says itself. A script that returns 'over' ends the conversation too.
async function conversation(options,greeting){
  const said=new Set();
  if(greeting)await greeting();
  while(true){
    const opts=options().filter(o=>o&&!said.has(o[0]));
    const i=opts.length>1?await choose(opts.map(o=>o[0]),opts.findIndex(o=>!o[1])):0;
    said.add(opts[i][0]);await heroSays(opts[i][0]);
    if(!opts[i][1])return;
    asking={line:opts[i][0],again:opts[i][2]};
    try{if(await opts[i][1]()==='over')return;}finally{asking=null;}
  }
}
