"use strict";

/* ---------- music, ambience and effects, with the Web Audio API ----------
   The music is synthesised (js/audio/synth.js). The sounds of the world are recordings made with
   ElevenLabs (js/audio/sfx-data.js, built by tools/sfx.py); one without a recording is synthesised too. */
const Sound=(()=>{
  const PREFS='barnacle_bay_audio_v1';
  const prefs={muted:false,volume:0.6};
  try{Object.assign(prefs,JSON.parse(localStorage.getItem(PREFS)));}catch(e){}
  let ac=null,master,musicBus,hall,track=null,wanted=null;
  const SAMPLES={}; // recorded sounds, decoded once audio starts

  // How loud each recording plays, and how much faster or slower it may play each time, so one
  // heard often doesn't sound the same every time.
  const RECORDED={gull:[0.3,0.2],creak:[0.22,0.3],buoy:[0.25,0.1],bird:[0.2,0.2],door:[0.45,0],skraw:[0.9,0],
    coconut:[0.7,0],cast:[0.45,0],plop:[0.5,0],splash:[0.6,0],padlock:[0.6,0],launch:[0.6,0],stamp:[0.8,0]};
  // Play sound name into out at time t: its recording if there is one, otherwise synth(out,t),
  // if it has a synthesised stand-in.
  function play(out,name,t,synth){
    const b=SAMPLES[name],[vol,vary]=RECORDED[name];if(!b){if(synth)synth(out,t);return;}
    Heard.add(name);
    const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=1+(Math.random()-0.5)*vary;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+0.015);   // never a click as it starts
    s.connect(g);g.connect(out);s.start(t);
  }
  // Loop recorded sound name for track tr (see SFX_LOOPS), from a random point in it. False if
  // there's no such recording.
  function loopSample(tr,out,name,vol){
    const b=SAMPLES[name],[a,z]=(typeof SFX_LOOPS!=='undefined'&&SFX_LOOPS[name])||[0,0];if(!b||!z)return false;
    Heard.add(name);
    const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.loop=true;s.loopStart=a;s.loopEnd=z;g.gain.value=vol;
    s.connect(g);g.connect(out);s.start(ac.currentTime,a+Math.random()*(z-a));tr.loops.push(s);return true;
  }

  function startTrack(name){
    const song=SONGS[name],t=ac.currentTime;
    const out=ac.createGain(),wet=ac.createGain();
    out.gain.setValueAtTime(0,t);out.gain.linearRampToValueAtTime(1,t+(song.once?0.02:1.4));   // one that's played once starts right on its first note
    out.connect(musicBus);out.connect(wet);wet.gain.value=song.reverb;wet.connect(hall);
    const tr={name,out,wet,step:song.step,voices:song.voices.map(v=>({inst:v.inst,vol:v.vol,events:Synth.parse(v.notes)})),i:0,next:t+0.15,once:song.once,loops:[],sounds:[]};
    // the song's ambience: surf and wind loop (their volume), the rest come now and then (the
    // average seconds between them); each is its recording, or synthesised if it has none
    const amb=song.ambience||{};
    if(amb.surf&&!loopSample(tr,out,'surf',amb.surf*1.3))tr.loops.push(...Synth.loopNoise(out,'lowpass',520,amb.surf,0.11));
    if(amb.wind&&!loopSample(tr,out,'wind',amb.wind*3))tr.loops.push(...Synth.loopNoise(out,'bandpass',340,amb.wind,0.047));
    const chirping=amb.cricket&&loopSample(tr,out,'crickets',0.07);   // recorded crickets loop, never stopping
    for(const k in Synth.PLACE)if(amb[k]&&!(k==='cricket'&&chirping))
      tr.sounds.push({play:(o,at)=>RECORDED[k]?play(o,k,at,Synth.PLACE[k]):Synth.PLACE[k](o,at),every:amb[k],at:t+amb[k]*(0.3+Math.random())});
    return tr;
  }
  function stopTrack(tr){
    const t=ac.currentTime;
    tr.out.gain.cancelScheduledValues(t);tr.out.gain.setValueAtTime(tr.out.gain.value,t);tr.out.gain.linearRampToValueAtTime(0,t+0.5);
    tr.loops.forEach(n=>n.stop(t+0.6));
    setTimeout(()=>{tr.out.disconnect();tr.wet.disconnect();},900);
  }
  function schedule(){
    if(!ac||ac.state!=='running')return;
    if((track&&track.name)!==wanted){if(track)stopTrack(track);track=wanted?startTrack(wanted):null;}
    if(!track)return;
    const now=ac.currentTime;
    if(track.next<now)track.next=now+0.05; // the tab was throttled: skip ahead rather than burst
    while(track.next<now+0.2&&!(track.once&&track.i>=track.voices[0].events.length)){
      for(const v of track.voices){
        const e=v.events[track.i%v.events.length];if(!e)continue;
        if(v.inst==='drum')Synth.drum(track.out,e.n,track.next,v.vol);
        else for(const n of e.n.split('+'))Synth.INSTRUMENTS[v.inst](track.out,Synth.freq(n),track.next,e.len*track.step,v.vol);
      }
      track.i++;track.next+=track.step;
    }
    for(const a of track.sounds)if(a.at<now+0.2){
      a.play(track.out,Math.max(a.at,now+0.05));
      a.at=Math.max(a.at,now)+a.every*(0.6+Math.random()*0.8);
    }
  }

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
      // a stone-cellar echo, made from decaying noise
      hall=ac.createConvolver();
      const tail=ac.createBuffer(2,Math.floor(ac.sampleRate*2.8),ac.sampleRate);
      for(let c=0;c<2;c++){const d=tail.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3.2);}
      hall.buffer=tail;const level=ac.createGain();level.gain.value=0.55;hall.connect(level);level.connect(musicBus);
      // decode the recordings first, so the first room's sounds aren't synthesised stand-ins
      const decoding=typeof SFX_DATA==='undefined'?[]:Object.entries(SFX_DATA).map(([k,data])=>{
        const bin=atob(data),bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
        return ac.decodeAudioData(bytes.buffer).then(b=>{SAMPLES[k]=b;},()=>{});
      });
      apply();Promise.all(decoding).then(()=>setInterval(schedule,40));
    }
    if(ac.state==='suspended'&&!document.hidden)ac.resume();
  }
  document.addEventListener('pointerdown',unlock,true);
  document.addEventListener('click',unlock,true); // a finger's press isn't enough, its tap is
  document.addEventListener('keydown',unlock,true);
  document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume();});

  return {
    prefs,
    music(name){wanted=name;},
    duck(quiet){if(ac)musicBus.gain.setTargetAtTime(quiet?0.3:1,ac.currentTime,0.12);}, // make room for speech
    sfx(name){if(ac&&ac.state==='running')play(master,name,ac.currentTime+0.01,Synth.EVENTS[name]);},
    toggle(){prefs.muted=!prefs.muted;apply();},
    setVolume(v){prefs.volume=v;prefs.muted=false;apply();},
    debug:{samples:SAMPLES,get context(){return ac;},get output(){return master;},get track(){return track;}},
  };
})();
