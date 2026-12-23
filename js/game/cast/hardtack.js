"use strict";

/* ---------- Captain Hardtack: Boast Battle champion, owner of the compass ---------- */
defineCharacter('hardtack',{
  name:'Captain Hardtack',stranger:'loud pirate',colour:'#ff8a6a',
  mouth:[20,14,3,'#c4c2ca'], // teeth, to show in his black beard; one eye, under the patch
  again:["HAR! Can't get enough of me, can you?","I never tire of telling this!","Listen properly this time, cook!","Again? A man of fine taste in stories!","HAR! An encore! I'll allow it.","I'll tell it slower, for the slow."],
  talk(){const f=flags();
    if(f.won)return (async()=>{await say('hardtack',"Leave me alone, cook. I'm composing new boasts.");await say('hardtack',"...What rhymes with 'humiliated'?");})();
    return conversation(()=>[
    ["Who are you?",async()=>{f.heardBattle=true;await say('hardtack',"Captain Horatio Hardtack! Terror of the tides! Undefeated champion of the Boast Battle! HAR!");}],
    f.heardBattle?["What's a Boast Battle?",async()=>{f.knowBattle=true;await say('hardtack',"I make a boast. You answer with a comeback that cuts me down to size.");await say('hardtack',"Answer all three of my boasts and you win. Fumble even one and you lose. Simple!");},"Listen properly this time, cook!"]:null,
    f.knowBattle&&!f.won?["What do I get if I win?",async()=>{await say('hardtack',"IF you win? HAR! Then you get my enchanted compass. Cuts through any fog like a knife through butter.");await say('hardtack',"But you won't.");},false]:null,
    f.knowBattle?["I challenge you to a Boast Battle!",battle,false]:null,
    ["Goodbye.",null]],
    ()=>greet('hardtack','hi-hardtack',["Come to admire me up close, cook? Understandable.","Back for more, landlubber? HAR!","Speak up, cook! A legend hasn't got all day.","Ah, my number one admirer returns!"]));},
});
