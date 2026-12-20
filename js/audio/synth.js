"use strict";

/* ---------- the synthesiser: instruments for the music, and sounds made without a recording ----------
   Everything here plays into an audio node, out, at a time t on its clock. When, and how loud the
   whole is, is up to sound.js. */
const Synth=(()=>{
  const SEMITONE={c:0,d:2,e:4,f:5,g:7,a:9,b:11};

  // The pitch of a note, like a4 or f#3, in hertz.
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

  // Three seconds of white noise, made once.
  let noiseBuf=null;
  function noiseBuffer(ac){
    if(noiseBuf)return noiseBuf;
    noiseBuf=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);
    const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    return noiseBuf;
  }
  // The building blocks. Each plays into out, starting at time t: a swell and fade of volume, a
  // single tone, which may slide to another pitch, and filtered noise.
  function envelope(out,t,vol,dur){
    const g=out.context.createGain();
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+0.012);
    g.gain.exponentialRampToValueAtTime(vol*0.45,t+dur*0.75);g.gain.linearRampToValueAtTime(0,t+dur);
    g.connect(out);return g;
  }
  function tone(out,wave,f,t,dur,vol,slideTo){
    const o=out.context.createOscillator();o.type=wave;o.frequency.setValueAtTime(f,t);
    if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,t+dur);
    o.connect(envelope(out,t,vol,dur));o.start(t);o.stop(t+dur+0.02);
  }
  function hiss(out,t,dur,vol,type,f){
    const ac=out.context,s=ac.createBufferSource(),flt=ac.createBiquadFilter();
    s.buffer=noiseBuffer(ac);flt.type=type;flt.frequency.value=f;
    s.connect(flt);flt.connect(envelope(out,t,vol,dur));s.start(t,Math.random());s.stop(t+dur+0.02);
  }
  // An oscillator bank through a low-pass filter, shaped by attack and release.
  function voice(out,f,t,dur,vol,o){
    const ac=out.context,g=ac.createGain(),flt=ac.createBiquadFilter(),end=t+dur+o.release;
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
  // The frame drum: d deep, t higher, w on the wood, anything else a rattle.
  function drum(out,k,t,vol){
    if(k==='d'){tone(out,'sine',105,t,0.45,vol*1.8,42);hiss(out,t,0.09,vol*0.7,'lowpass',420);}
    else if(k==='t'){tone(out,'sine',185,t,0.22,vol,95);hiss(out,t,0.05,vol*0.5,'bandpass',900);}
    else if(k==='w'){tone(out,'triangle',820,t,0.05,vol*0.6,600);}
    else hiss(out,t,0.09,vol*0.35,'highpass',5200);
  }

  // Sounds of the place, scattered at random: the synthesised stand-ins for their recordings.
  const PLACE={
    cricket:(o,t)=>{for(let i=0;i<4;i++)tone(o,'sine',4300,t+i*0.06,0.035,0.02);},
    gull:(o,t)=>{for(let i=0;i<3;i++){const s=t+i*0.34;tone(o,'sawtooth',1500-i*90,s,0.1,0.008);tone(o,'triangle',1750-i*90,s+0.05,0.22,0.022,950);}},
    // timber or rope taking the strain: wood sticks and slips, so a run of small dry ticks,
    // closer together in the middle, rising a little as it goes; not a low tone, which hums
    creak:(o,t)=>{const f=520+Math.random()*380,n=7+Math.floor(Math.random()*5);let s=t;
      for(let i=0;i<n;i++){hiss(o,s,0.016,0.045,'bandpass',f+i*30);tone(o,'triangle',f*0.55+i*10,s,0.025,0.008);s+=0.07-0.035*Math.sin(Math.PI*i/(n-1));}},
    buoy:(o,t)=>{INSTRUMENTS.bell(o,392,t,1,0.022);INSTRUMENTS.bell(o,370,t+0.9,1,0.014);},
    bird:(o,t)=>{tone(o,'sine',900,t,0.18,0.03,1500);tone(o,'sine',1500,t+0.22,0.3,0.025,700);},
  };
  // Noise without end, swelling and falling: surf or wind. Returns what has to be stopped to stop it.
  function loopNoise(out,type,f,level,rate){
    const ac=out.context,s=ac.createBufferSource(),flt=ac.createBiquadFilter(),g=ac.createGain(),lfo=ac.createOscillator(),depth=ac.createGain();
    s.buffer=noiseBuffer(ac);s.loop=true;flt.type=type;flt.frequency.value=f;
    g.gain.value=level;lfo.frequency.value=rate;depth.gain.value=level*0.85;
    lfo.connect(depth);depth.connect(g.gain);s.connect(flt);flt.connect(g);g.connect(out);s.start();lfo.start();
    return [s,lfo];
  }

  // Sounds of things happening, played straight to the speakers: synthesised stand-ins again, for
  // those that have one (the rest are recordings only: coconut, cast, plop, splash, padlock, launch, stamp).
  const EVENTS={
    door:(o,t)=>{hiss(o,t,0.18,0.2,'lowpass',700);tone(o,'sine',110,t,0.16,0.2,60);},
    skraw:(o,t)=>{tone(o,'sawtooth',1350,t,0.12,0.05);tone(o,'triangle',1700,t+0.04,0.4,0.13,780);tone(o,'square',950,t+0.06,0.3,0.03,560);}, // a gull, right in your face
  };

  return {freq,parse,drum,loopNoise,INSTRUMENTS,PLACE,EVENTS};
})();
