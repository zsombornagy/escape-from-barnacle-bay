"use strict";

/* ---------- music, ambience and effects, all synthesised with the Web Audio API ---------- */
const Sound=(()=>{
  const PREFS='barnacle_bay_audio_v1';
  const prefs={muted:false,volume:0.6};
  try{Object.assign(prefs,JSON.parse(localStorage.getItem(PREFS)));}catch(e){}
  const SEMITONE={c:0,d:2,e:4,f:5,g:7,a:9,b:11};
  const AMBIENCE={title:{surf:0.10},beach:{surf:0.12},dock:{surf:0.07},jungle:{crickets:true},ending:{surf:0.10}};
  let ac=null,master,musicBus,noiseBuf,track=null,wanted=null;

  function freq(n){
    const m=/^([a-g])(#?)(\d)$/.exec(n);
    const midi=12*(+m[3]+1)+SEMITONE[m[1]]+(m[2]?1:0);
    return 440*Math.pow(2,(midi-69)/12);
  }
  // Turn a note string into one event (or nothing) per step.
  function parse(str){
    const t=str.split(/\s+/).filter(x=>x&&x!=='|');
    return t.map((n,i)=>{if(n==='.'||n==='-')return null;let len=1;while(t[i+len]==='.')len++;return {n,len};});
  }

  function envelope(out,t,vol,dur){
    const g=ac.createGain();
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+0.012);
    g.gain.exponentialRampToValueAtTime(vol*0.45,t+dur*0.75);g.gain.linearRampToValueAtTime(0,t+dur);
    g.connect(out);return g;
  }
  function tone(out,wave,f,t,dur,vol,slideTo){
    const o=ac.createOscillator();o.type=wave;o.frequency.setValueAtTime(f,t);
    if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,t+dur);
    o.connect(envelope(out,t,vol,dur));o.start(t);o.stop(t+dur+0.02);
  }
  function hiss(out,t,dur,vol,type,f){
    const s=ac.createBufferSource(),flt=ac.createBiquadFilter();
    s.buffer=noiseBuf;flt.type=type;flt.frequency.value=f;
    s.connect(flt);flt.connect(envelope(out,t,vol,dur));s.start(t,Math.random());s.stop(t+dur+0.02);
  }
  function drum(out,k,t,vol){
    if(k==='k')tone(out,'sine',130,t,0.13,vol*2.2,45);
    else if(k==='s')hiss(out,t,0.11,vol,'bandpass',1800);
    else hiss(out,t,0.04,vol*0.6,'highpass',7000);
  }

  function startTrack(name){
    const song=SONGS[name],t=ac.currentTime;
    const out=ac.createGain();out.gain.setValueAtTime(0,t);out.gain.linearRampToValueAtTime(1,t+0.8);out.connect(musicBus);
    const tr={name,out,step:song.step,voices:song.voices.map(v=>({wave:v.wave,vol:v.vol,events:parse(v.notes)})),i:0,next:t+0.1,loops:[],cricket:t+1};
    const amb=AMBIENCE[name]||{};
    if(amb.surf){ // looping filtered noise whose volume swells like waves
      const s=ac.createBufferSource(),flt=ac.createBiquadFilter(),g=ac.createGain(),lfo=ac.createOscillator(),depth=ac.createGain();
      s.buffer=noiseBuf;s.loop=true;flt.type='lowpass';flt.frequency.value=520;
      g.gain.value=amb.surf;lfo.frequency.value=0.13;depth.gain.value=amb.surf*0.8;
      lfo.connect(depth);depth.connect(g.gain);s.connect(flt);flt.connect(g);g.connect(out);s.start();lfo.start();
      tr.loops.push(s,lfo);
    }
    tr.crickets=!!amb.crickets;
    return tr;
  }
  function stopTrack(tr){
    const t=ac.currentTime;
    tr.out.gain.cancelScheduledValues(t);tr.out.gain.setValueAtTime(tr.out.gain.value,t);tr.out.gain.linearRampToValueAtTime(0,t+0.5);
    tr.loops.forEach(n=>n.stop(t+0.6));
    setTimeout(()=>tr.out.disconnect(),900);
  }
  function schedule(){
    if(!ac||ac.state!=='running')return;
    if((track&&track.name)!==wanted){if(track)stopTrack(track);track=wanted?startTrack(wanted):null;}
    if(!track)return;
    const now=ac.currentTime;
    if(track.next<now)track.next=now+0.05; // the tab was throttled: skip ahead rather than burst
    while(track.next<now+0.2){
      for(const v of track.voices){
        const e=v.events[track.i%v.events.length];if(!e)continue;
        if(v.wave==='noise')drum(track.out,e.n,track.next,v.vol);
        else tone(track.out,v.wave,freq(e.n),track.next,e.len*track.step*0.95,v.vol);
      }
      track.i++;track.next+=track.step;
    }
    if(track.crickets&&track.cricket<now+0.2){
      const t=Math.max(track.cricket,now+0.05);
      for(let i=0;i<4;i++)tone(track.out,'sine',4300,t+i*0.06,0.035,0.025);
      track.cricket=t+0.7+Math.random()*1.4;
    }
  }

  const EFFECTS={
    click:t=>tone(master,'square',520,t,0.04,0.05),
    talk:t=>tone(master,'triangle',300,t,0.05,0.06),
    door:t=>{hiss(master,t,0.18,0.2,'lowpass',700);tone(master,'sine',110,t,0.16,0.2,60);},
    pickup:t=>['e5','a5','c#6'].forEach((n,i)=>tone(master,'square',freq(n),t+i*0.07,0.12,0.08)),
    fanfare:t=>['c5','e5','g5','c6'].forEach((n,i)=>tone(master,'square',freq(n),t+i*0.13,i===3?0.5:0.14,0.1)),
  };

  function apply(){
    if(master)master.gain.value=prefs.muted?0:prefs.volume;
    try{localStorage.setItem(PREFS,JSON.stringify(prefs));}catch(e){}
  }
  // Browsers only allow audio to start from a user gesture.
  function unlock(){
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
    if(!ac){
      ac=new AC();master=ac.createGain();
      const limiter=ac.createDynamicsCompressor();master.connect(limiter);limiter.connect(ac.destination);
      musicBus=ac.createGain();musicBus.connect(master);
      noiseBuf=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);
      const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
      apply();setInterval(schedule,40);
    }
    if(ac.state==='suspended'&&!document.hidden)ac.resume();
  }
  document.addEventListener('pointerdown',unlock,true);
  document.addEventListener('keydown',unlock,true);
  document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume();});

  return {
    prefs,
    music(name){wanted=name;},
    duck(quiet){if(ac)musicBus.gain.setTargetAtTime(quiet?0.3:1,ac.currentTime,0.12);}, // make room for speech
    sfx(name){if(ac&&ac.state==='running')EFFECTS[name](ac.currentTime+0.01);},
    toggle(){prefs.muted=!prefs.muted;apply();},
    setVolume(v){prefs.volume=v;prefs.muted=false;apply();},
    debug:{parse,freq,get context(){return ac;},get output(){return master;}},
  };
})();
