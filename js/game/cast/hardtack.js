"use strict";

/* ---------- Captain Hardtack: Boast Battle champion, owner of the compass ---------- */
defineCharacter('hardtack',{
  name:'Captain Hardtack',colour:'#ff8a6a',speechHeight:61,
  look:{skin:'#de9a70',hair:'#18141f',shirt:'#e4e2e8',coat:'#ae2818',sleeve:'#ae2818',pants:'#26222e',beard:'#18141f',beardLen:11,patch:true,hat:'tricorn',girth:5},
  talk(){const f=flags();
    if(f.won)return (async()=>{await say('hardtack',"Leave me alone, cook. I'm composing new boasts.");await say('hardtack',"...What rhymes with 'humiliated'?");})();
    return conversation(()=>[
    ["Who are you?",async()=>{await say('hardtack',"Captain Horatio Hardtack! Terror of the tides! Undefeated champion of the Boast Battle! HAR!");}],
    ["What's a Boast Battle?",async()=>{f.knowBattle=true;await say('hardtack',"I make a boast. You answer with a comeback that cuts me down to size.");await say('hardtack',"Answer all three of my boasts and you win. Fumble even one and you lose. Simple!");}],
    ["What do I get if I win?",async()=>{await say('hardtack',"IF you win? HAR! Then you get my enchanted compass. Cuts through any fog like a knife through butter.");await say('hardtack',"But you won't.");}],
    f.knowBattle?["I challenge you to a Boast Battle!",async()=>{if(flags().won)return say('hardtack',"You already beat me once! Once was humiliating enough!");await battle();}]:null,
    ["Goodbye.",null]],
    ()=>greet('hardtack','hi-hardtack',["Come to admire me up close, cook? Understandable.","Back for more, landlubber? HAR!","Speak up, cook! A legend hasn't got all day.","Ah, my number one admirer returns!"]));},
});
