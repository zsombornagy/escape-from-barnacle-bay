"use strict";

/* ---------- the music page: every tune of the first two games, to listen to and take apart ----------
   It plays through the games' own Sound and Synth, from their own SONGS, so what's heard here is
   what the games play. Nothing here is loaded by the games. */
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
const barsOf=notes=>notes.split('|').map(b=>b.trim());
const stepsOf=song=>song.voices.length?Synth.parse(song.voices[0].notes).length:0;
const secondsOf=song=>stepsOf(song)*song.step;
const WINDOW=Math.max(...Object.keys(TUNES).map(id=>secondsOf(SONGS[id])));   // every picture shows this many seconds
const NAMES=Object.keys(SONGS);   // before any are made up below

/* ---------- playing ---------- */
const muted={};            // for each tune, the voices switched off
let ideas=false,places=true,now=null,turn=0;   // now: {id, clip, song, of (each voice's place in the original), passes, view}

/* Ideas 1 and 2, made only by writing the song out longer: first as it is, then without its melody,
   then with the melody on another instrument and no drum, and then a rest with only the place's sounds. */
function varied(id){
  const song=SONGS[id],{lead,swap,scene}=TUNES[id],n=stepsOf(song),none=Array(n).fill('-').join(' ');
  const rest=scene?'':' '+Array(Math.round(12/song.step)).fill('-').join(' ');
  const line=(...passes)=>passes.join(' ')+rest;
  const voices=song.voices.map((v,i)=>({...v,notes:line(v.notes,i===lead?none:v.notes,i===lead||v.inst==='drum'?none:v.notes)}));
  voices.push({inst:swap[0],vol:swap[1],notes:line(none,none,song.voices[lead].notes)});
  return {song:{...song,voices},of:[...song.voices.keys(),lead],passes:['as it is','without the melody','the melody on '+INSTRUMENT[swap[0]][0].toLowerCase(),...(scene?[]:['a rest'])]};
}
function start(next){
  now={...next,started:false};
  if(Sound.prefs.muted)Sound.setVolume(Sound.prefs.volume);   // muted in the game: pressing play here means it should be heard
  const key='@'+(turn^=1);SONGS[key]=now.song;now.key=key;Sound.music(key);show();
}
function playTune(id,view){
  const song=SONGS[id],made=ideas&&TUNES[id].swap?varied(id):{song,of:[...song.voices.keys()],passes:null};
  start({id,view,...made,song:{...made.song,ambience:places||!song.voices.length?song.ambience:{}}});
}
function playClip(clip,view){start({id:clip.id,clip:true,view,song:clip.song,of:[0],passes:null});}
function stop(){now=null;Sound.music(null);show();}
const again=()=>{if(now&&!now.clip)playTune(now.id,now.view);};

// Switch off the voices that shouldn't be heard, in the track that's playing now.
function applyMutes(track){
  track.voices.forEach((v,i)=>{
    v.all??=v.events;const off=!now.clip&&muted[now.id]?.has(now.of[i]);
    v.events=off?v.all.map(()=>null):v.all;
  });
}

/* ---------- pictures of the notes ---------- */
const midi=n=>Math.round(69+12*Math.log2(Synth.freq(n)/440));
function picture(song,seconds,tall){
  const box=el('div','roll'),canvas=el('canvas'),head=el('i','head');box.append(canvas,head);box.style.height=tall+'px';
  const notes=[],drums=[],n=stepsOf(song);
  song.voices.forEach((v,voice)=>Synth.parse(v.notes).forEach((e,at)=>{
    if(!e)return;
    if(v.inst==='drum')drums.push({at,voice,deep:e.n==='d'});
    else for(const x of e.n.split('+'))notes.push({at,len:e.len,voice,pitch:midi(x)});
  }));
  const low=Math.min(...notes.map(x=>x.pitch)),high=Math.max(...notes.map(x=>x.pitch));
  const draw=off=>{
    const w=box.clientWidth,k=devicePixelRatio||1;if(!w)return;
    canvas.width=w*k;canvas.height=tall*k;const c=canvas.getContext('2d');c.scale(k,k);
    const px=w/seconds*song.step,floor=tall-(drums.length?12:5),row=(floor-8)/(high-low+1);
    for(let pass=0;pass*n*px<w-1;pass++){
      const x0=pass*n*px;c.globalAlpha=pass?0.3:1;
      if(pass){c.fillStyle='#8089ff';c.fillRect(Math.round(x0),0,1,tall);}
      for(const x of notes){
        c.fillStyle=off?.has(x.voice)?'#2c2a44':INSTRUMENT[song.voices[x.voice].inst][1];
        c.fillRect(x0+x.at*px,5+(high-x.pitch)*row,Math.max(2,x.len*px-1.5),Math.max(2,row-0.5));
      }
      for(const x of drums){c.fillStyle=off?.has(x.voice)?'#2c2a44':INSTRUMENT.drum[1];const h=x.deep?6:3;c.fillRect(x0+x.at*px,tall-3-h,2,h);}
    }
  };
  new ResizeObserver(()=>draw(box.off)).observe(box);
  return {box,head,n,draw:off=>{box.off=off;draw(off);},copies:Math.max(1,Math.floor(seconds/(n*song.step)+0.001)),part:n*song.step/seconds};
}

/* ---------- the page ---------- */
const buttons=[];   // every play button, with whether it's the one playing
function playButton(name,go,isOn){
  const b=el('button','play');b.type='button';
  b.onclick=()=>isOn()?stop():go();
  buttons.push(()=>{const on=isOn();b.classList.toggle('on',on);b.textContent=on?'Stop':'Play';b.setAttribute('aria-label',(on?'Stop ':'Play ')+name);});
  return b;
}
const round=s=>s<10?s.toFixed(1):Math.round(s);
function tuneCard(id){
  const t=TUNES[id],song=SONGS[id],card=el('article','tune'),view={};card.id='tune-'+id;
  const top=el('div','top'),words=el('div');
  top.append(playButton(t.name,()=>playTune(id,view),()=>now&&!now.clip&&now.id===id),words);
  words.append(el('h3','',t.name));
  const secs=secondsOf(song);
  words.append(el('p','facts',!secs?'No notes, only the surf':t.once?`${t.home}. ${round(secs)} seconds, played once`:`${t.home}. Starts again after ${round(secs)} seconds`));
  card.append(top);
  if(secs){
    view.pic=picture(song,WINDOW,84);card.append(view.pic.box);
    const row=el('div','voices');muted[id]=new Set();
    song.voices.forEach((v,i)=>{
      const [name,colour]=INSTRUMENT[v.inst],b=el('button','voice',name);b.type='button';b.style.setProperty('--c',colour);b.setAttribute('aria-pressed','true');
      b.onclick=()=>{
        const off=muted[id];off.has(i)?off.delete(i):off.add(i);b.setAttribute('aria-pressed',String(!off.has(i)));view.pic.draw(off);
        if(now&&!now.clip&&now.id===id&&Sound.debug.track?.name===now.key)applyMutes(Sound.debug.track);
      };
      row.append(b);
    });
    card.append(row);
  }
  const when=el('p');when.append(el('b','','When: '),t.when+(t.also?' '+t.also:''));
  card.append(when,el('p','',t.about));
  const around=Object.keys(song.ambience).map(k=>AROUND[k]);
  if(secs&&around.length)card.append(el('p','around','Around it: '+around.join(', ')+'.'));
  return card;
}
function clipCard([id,voice,from,to,name,about]){
  const song=SONGS[id],v=song.voices[voice],view={};
  const clip={id,song:{step:song.step,reverb:song.reverb,once:true,ambience:{},voices:[{inst:v.inst,vol:Math.max(v.vol,0.08),notes:barsOf(v.notes).slice(from-1,to).join(' | ')}]}};
  const card=el('div','clip'),words=el('div');
  view.pic=picture(clip.song,secondsOf(clip.song),56);
  words.append(el('h4','',name),el('p','',about));
  card.append(playButton(name,()=>playClip(clip,view),()=>now?.view===view),words,view.pic.box);return card;
}
for(const id in TUNES)document.getElementById('part'+TUNES[id].part).append(tuneCard(id));
for(const k in PHRASES)document.getElementById('clips-'+k).append(...PHRASES[k].map(clipCard));
document.getElementById('lengths').append(...Object.keys(TUNES).filter(id=>TUNES[id].home&&!TUNES[id].once)
  .sort((a,b)=>secondsOf(SONGS[a])-secondsOf(SONGS[b])).map(id=>{
    const r=el('tr'),s=secondsOf(SONGS[id]),name=el('td'),a=el('a','',TUNES[id].name);a.href='#tune-'+id;name.append(a);
    r.append(name,el('td','',TUNES[id].part===1?'one':'two'),el('td','num',s.toFixed(1)+' s'),el('td','num',Math.round(600/s)+' times'));return r;
  }));

/* ---------- the bar at the bottom ---------- */
const $id=id=>document.getElementById(id),status=$id('status');
function show(){buttons.forEach(f=>f());if(!now)status.textContent='Nothing is playing';document.querySelectorAll('.head').forEach(h=>{h.style.opacity=0;});}
$id('stop').onclick=stop;
$id('places').onchange=e=>{places=e.target.checked;again();};
document.querySelectorAll('[name=ideas]').forEach(r=>{r.onchange=()=>{ideas=r.value==='try'&&r.checked;again();};r.checked=r.value==='now';});
$id('places').checked=true;
$id('volume').value=Sound.prefs.volume*100;$id('volume').oninput=e=>Sound.setVolume(e.target.value/100);

function frame(){
  requestAnimationFrame(frame);
  const track=Sound.debug.track;if(!now||track?.name!==now.key)return;
  if(!now.started){now.started=true;applyMutes(track);}
  const name=TUNES[now.id].name,pic=now.view.pic;
  if(!pic){status.textContent=name;return;}
  const at=Math.max(0,track.i-(track.next-Sound.debug.context.currentTime)/track.step),total=track.voices[0].events.length;
  if(track.once&&at>=total+2){stop();return;}
  const loop=at%total,pass=Math.floor(loop/pic.n),times=Math.floor(at/total)*(now.passes?Math.min(3,now.passes.length):1)+Math.min(pass,2)+1;
  const resting=now.passes?.[pass]==='a rest',shown=now.passes?pass%pic.copies:Math.floor(at/pic.n)%pic.copies;
  pic.head.style.opacity=resting||at>=total&&track.once?0:1;
  pic.head.style.left=((shown+loop%pic.n/pic.n)*pic.part*100)+'%';
  const text=now.clip||track.once?name:now.passes?`${name}: ${now.passes[pass]}`:`${name}: ${times===1?'first time round':'time round number '+times}`;
  if(status.textContent!==text)status.textContent=text;
}
show();frame();
