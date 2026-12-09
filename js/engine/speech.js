"use strict";

/* ---------- speech, choices and conversations ---------- */
let speech=null; // the line being said: {who, t (text), res (resolves say's promise), until (time it ends)}

const textTime=t=>Math.max(1500,t.length*58);
// Show a line over the speaker's head, play its voice clip, and resolve when it's over (or skipped).
// A voiced line stays up until its clip ends (plus a beat), however late the clip started; the
// generous deadline only matters if the clip stalls. Unvoiced lines are timed by their length.
function say(who,t){return new Promise(res=>{
  if(!t){res();return;}
  const s={who,t,res,until:Infinity};speech=s;
  const spoken=Voice.play(who,t,played=>{if(speech===s)s.until=Math.min(s.until,performance.now()+(played?350:textTime(t)));});
  s.until=Math.min(s.until,performance.now()+(spoken?spoken+5000:textTime(t)));
});}
const heroSays=t=>say(GAME.hero,t);
function skipSpeech(){if(speech){Voice.stop();const r=speech.res;speech=null;r();}}

// Where a character's speech goes: above where they were last drawn (see drawPerson), or where
// the scene says they are (speaksAt), for characters drawn some other way.
function speaksAt(who,x,y){CAST[who].at=[x,y];}
function drawSpeech(){
  if(!speech)return;
  const c=CAST[speech.who],[x,y]=c.at||[W/2,40];
  const lines=Pixel.wrap(speech.t,170),lh=10;
  let top=Math.round(y)-lines.length*lh;if(top<3)top=3;
  lines.forEach((ln,i)=>{
    const w=Pixel.width(ln),left=Math.round(Math.min(Math.max(x-w/2,3),W-w-3));
    Pixel.outlined(Screen.out,ln,left*K,(top+i*lh)*K,K,c.colour);
  });
}

// Offer the player a list of things to say; resolves with the index of the one picked.
function choose(list){return new Promise(res=>{
  const d=$('dialog');d.innerHTML='';
  list.forEach((t,i)=>{const b=document.createElement('button');b.className='opt';b.textContent=t;b.onclick=()=>{d.style.display='none';$('ui').style.display='flex';res(i);};d.appendChild(b);});
  $('ui').style.display='none';d.style.display='block';
});}

// A greeting: the first line on meeting someone, then the others in turn on later visits.
function greet(who,key,lines){const n=state.seen[key]||0;state.seen[key]=n+1;return say(who,n?lines[1+(n-1)%(lines.length-1)]:lines[0]);}

// A conversation: the player picks from options() until one without a script (usually
// "Goodbye.") ends it, after the greeting, if there is one. options() is asked again each time,
// so the choices can change as the talk goes on: each is [what the hero says, async script],
// and null entries are left out.
async function conversation(options,greeting){
  if(greeting)await greeting();
  while(true){
    const opts=options().filter(Boolean);
    const i=await choose(opts.map(o=>o[0]));
    await heroSays(opts[i][0]);
    if(!opts[i][1])return;
    await opts[i][1]();
  }
}
