"use strict";

/* ---------- music, ambience and effects, synthesised with the Web Audio API ----------
   Some sounds of the world are recordings made with ElevenLabs (js/audio/sfx-data.js, built by
   tools/sfx.py); any not made yet are synthesised instead. */
const Sound=(()=>{
  const PREFS='barnacle_bay_audio_v1';
  const prefs={muted:false,volume:0.6};
  try{Object.assign(prefs,JSON.parse(localStorage.getItem(PREFS)));}catch(e){}
  const SEMITONE={c:0,d:2,e:4,f:5,g:7,a:9,b:11};
  let ac=null,master,musicBus,hall,noiseBuf,track=null,wanted=null;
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
  // An oscillator bank through a low-pass filter, shaped by attack and release.
  function voice(out,f,t,dur,vol,o){
    const g=ac.createGain(),flt=ac.createBiquadFilter(),end=t+dur+o.release;
    flt.type='lowpass';flt.frequency.setValueAtTime(o.bright,t);flt.Q.value=o.q||0.7;
    if(o.darken)flt.frequency.exponentialRampToValueAtTime(o.darken,t+Math.min(dur,0.5));
    g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(vol,t+o.attack);
    if(o.decay)g.gain.exponentialRampToValueAtTime(0.0008,end);
    else{g.gain.linearRampToValueAtTime(vol*0.8,t+Math.max(o.attack+0.01,dur));g.gain.linearRampToValueAtTime(0.0001,end);}
    flt.connect(g);g.connect(out);
    let wobble=null;
    if(o.vibrato){
      wobble=ac.createGain();const lfo=ac.createOscillator();lfo.frequency.value=5.2;
      wobble.gain.setValueAtTime(0,t);wobble.gain.linearRampToValueAtTime(o.vibrato,t+Math.min(0.5,dur));
      lfo.connect(wobble);lfo.start(t);lfo.stop(end);
    }
    for(const [wave,ratio,cents,level] of o.parts){
      const osc=ac.createOscillator(),mix=ac.createGain();
      osc.type=wave;osc.frequency.value=f*ratio;osc.detune.value=cents;mix.gain.value=level;
      if(wobble)wobble.connect(osc.detune);
      osc.connect(mix);mix.connect(flt);osc.start(t);osc.stop(end+0.05);
    }
  }
  const INSTRUMENTS={
    drone:(o,f,t,d,v)=>voice(o,f,t,d,v,{attack:1.2,release:1.6,bright:340,parts:[['sawtooth',1,-7,0.5],['sawtooth',1,8,0.5],['sine',2,0,0.7],['triangle',3,4,0.15]]}),
    choir:(o,f,t,d,v)=>voice(o,f,t,d,v,{attack:0.9,release:1.4,bright:1100,vibrato:9,parts:[['sawtooth',1,-11,0.4],['triangle',1,9,0.8],['sine',2,3,0.2]]}),
    squeeze:(o,f,t,d,v)=>voice(o,f,t,d*0.92,v,{attack:0.07,release:0.12,bright:1900,vibrato:11,parts:[['square',1,-8,0.45],['sawtooth',1,9,0.4],['square',2,5,0.12]]}),
    whistle:(o,f,t,d,v)=>{voice(o,f,t,d*0.95,v,{attack:0.09,release:0.25,bright:5000,vibrato:22,parts:[['sine',1,0,1],['triangle',2,0,0.06]]});hiss(o,t,Math.min(d,0.5),v*0.22,'bandpass',f*2);},
    lute:(o,f,t,d,v)=>voice(o,f,t,0.9,v,{attack:0.006,release:0.5,decay:true,bright:3200,darken:420,parts:[['triangle',1,0,1],['sawtooth',1,5,0.35]]}),
    bass:(o,f,t,d,v)=>voice(o,f,t,d*0.85,v,{attack:0.02,release:0.2,bright:600,parts:[['triangle',1,0,1],['sine',1,6,0.6]]}),
    bell:(o,f,t,d,v)=>voice(o,f,t,1.2,v,{attack:0.004,release:1.8,decay:true,bright:9000,parts:[['sine',1,0,1],['sine',2.76,0,0.35],['sine',5.4,0,0.12],['sine',1,7,0.4]]}),
    marimba:(o,f,t,d,v)=>voice(o,f,t,0.35,v,{attack:0.004,release:0.35,decay:true,bright:2400,parts:[['sine',1,0,1],['sine',3.9,0,0.25]]}),
  };
  function drum(out,k,t,vol){
    if(k==='d'){tone(out,'sine',105,t,0.45,vol*1.8,42);hiss(out,t,0.09,vol*0.7,'lowpass',420);}
    else if(k==='t'){tone(out,'sine',185,t,0.22,vol,95);hiss(out,t,0.05,vol*0.5,'bandpass',900);}
    else if(k==='w'){tone(out,'triangle',820,t,0.05,vol*0.6,600);}
    else hiss(out,t,0.09,vol*0.35,'highpass',5200);
  }

  // Sounds of the place, scattered at random: the synthesised stand-ins for their recordings.
  const SOUNDS={
    cricket:(o,t)=>{for(let i=0;i<4;i++)tone(o,'sine',4300,t+i*0.06,0.035,0.02);},
    gull:(o,t)=>{for(let i=0;i<3;i++){const s=t+i*0.34;tone(o,'sawtooth',1500-i*90,s,0.1,0.008);tone(o,'triangle',1750-i*90,s+0.05,0.22,0.022,950);}},
    // timber or rope taking the strain: wood sticks and slips, so a run of small dry ticks,
    // closer together in the middle, rising a little as it goes; not a low tone, which hums
    creak:(o,t)=>{const f=520+Math.random()*380,n=7+Math.floor(Math.random()*5);let s=t;
      for(let i=0;i<n;i++){hiss(o,s,0.016,0.045,'bandpass',f+i*30);tone(o,'triangle',f*0.55+i*10,s,0.025,0.008);s+=0.07-0.035*Math.sin(Math.PI*i/(n-1));}},
    buoy:(o,t)=>{INSTRUMENTS.bell(o,392,t,1,0.022);INSTRUMENTS.bell(o,370,t+0.9,1,0.014);},
    bird:(o,t)=>{tone(o,'sine',900,t,0.18,0.03,1500);tone(o,'sine',1500,t+0.22,0.3,0.025,700);},
  };
  function loopNoise(tr,out,type,f,level,rate){
    const s=ac.createBufferSource(),flt=ac.createBiquadFilter(),g=ac.createGain(),lfo=ac.createOscillator(),depth=ac.createGain();
    s.buffer=noiseBuf;s.loop=true;flt.type=type;flt.frequency.value=f;
    g.gain.value=level;lfo.frequency.value=rate;depth.gain.value=level*0.85;
    lfo.connect(depth);depth.connect(g.gain);s.connect(flt);flt.connect(g);g.connect(out);s.start();lfo.start();
    tr.loops.push(s,lfo);
  }

  function startTrack(name){
    const song=SONGS[name],t=ac.currentTime;
    const out=ac.createGain(),wet=ac.createGain();
    out.gain.setValueAtTime(0,t);out.gain.linearRampToValueAtTime(1,t+1.4);
    out.connect(musicBus);out.connect(wet);wet.gain.value=song.reverb;wet.connect(hall);
    const tr={name,out,wet,step:song.step,voices:song.voices.map(v=>({inst:v.inst,vol:v.vol,events:parse(v.notes)})),i:0,next:t+0.15,loops:[],sounds:[]};
    // the song's ambience: surf and wind loop (their volume), the rest come now and then (the
    // average seconds between them); each is its recording, or synthesised if it has none
    const amb=song.ambience||{};
    if(amb.surf&&!loopSample(tr,out,'surf',amb.surf*1.3))loopNoise(tr,out,'lowpass',520,amb.surf,0.11);
    if(amb.wind&&!loopSample(tr,out,'wind',amb.wind*3))loopNoise(tr,out,'bandpass',340,amb.wind,0.047);
    const chirping=amb.cricket&&loopSample(tr,out,'crickets',0.07);   // recorded crickets loop, never stopping
    for(const k in SOUNDS)if(amb[k]&&!(k==='cricket'&&chirping))
      tr.sounds.push({play:(o,at)=>RECORDED[k]?play(o,k,at,SOUNDS[k]):SOUNDS[k](o,at),every:amb[k],at:t+amb[k]*(0.3+Math.random())});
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
    while(track.next<now+0.2){
      for(const v of track.voices){
        const e=v.events[track.i%v.events.length];if(!e)continue;
        if(v.inst==='drum')drum(track.out,e.n,track.next,v.vol);
        else for(const n of e.n.split('+'))INSTRUMENTS[v.inst](track.out,freq(n),track.next,e.len*track.step,v.vol);
      }
      track.i++;track.next+=track.step;
    }
    for(const a of track.sounds)if(a.at<now+0.2){
      a.play(track.out,Math.max(a.at,now+0.05));
      a.at=Math.max(a.at,now)+a.every*(0.6+Math.random()*0.8);
    }
  }

  // Sounds of things happening, played straight to the speakers: synthesised stand-ins again, for
  // those that have one (the rest are recordings only: coconut, cast, plop, splash, padlock, launch, stamp).
  const EFFECTS={
    door:(o,t)=>{hiss(o,t,0.18,0.2,'lowpass',700);tone(o,'sine',110,t,0.16,0.2,60);},
    skraw:(o,t)=>{tone(o,'sawtooth',1350,t,0.12,0.05);tone(o,'triangle',1700,t+0.04,0.4,0.13,780);tone(o,'square',950,t+0.06,0.3,0.03,560);}, // a gull, right in your face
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
      // a stone-cellar echo, made from decaying noise
      hall=ac.createConvolver();
      const tail=ac.createBuffer(2,Math.floor(ac.sampleRate*2.8),ac.sampleRate);
      for(let c=0;c<2;c++){const d=tail.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3.2);}
      hall.buffer=tail;const level=ac.createGain();level.gain.value=0.55;hall.connect(level);level.connect(musicBus);
      noiseBuf=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);
      const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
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
    sfx(name){if(ac&&ac.state==='running')play(master,name,ac.currentTime+0.01,EFFECTS[name]);},
    toggle(){prefs.muted=!prefs.muted;apply();},
    setVolume(v){prefs.volume=v;prefs.muted=false;apply();},
    debug:{parse,freq,samples:SAMPLES,get context(){return ac;},get output(){return master;}},
  };
})();
