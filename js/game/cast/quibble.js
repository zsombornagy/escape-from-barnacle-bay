"use strict";

/* ---------- Mr Quibble: sells curios on the dock ---------- */
defineCharacter('quibble',{
  name:'Mr Quibble',colour:'#d8a0ff',
  mouth:[17,9,2], // eyes behind his spectacles
  again:["As I told you before, my good man...","Repeating myself is free. Today.","Ah, that question again. A classic.","A repeat performance! Normally I charge for those.","A second-hand answer, then. Slightly used. No refunds.","Once more, with feeling. No discount."],
  talk(){const f=flags();return conversation(()=>[
    ["What do you sell?",async()=>{f.seenBiscuits=f.seenCompass=true;await say('quibble',"Curios! Oddities! Necessities! Ship's biscuits, one doubloon each. And that magnificent compass: five hundred.");}],
    f.seenCompass?["Five hundred doubloons for a compass?!",async()=>{f.heardBattle=true;await say('quibble',"It's a very good compass. If you're short, Captain Hardtack wagers his own compass on his Boast Battles.");await say('quibble',"He's never lost, of course. Just ask him. Ha!");},"As I told you before, my good man..."]:null,   // once he has seen it, or heard of it
    f.seenBiscuits&&!f.bought?["Can I have a biscuit?",async()=>{if(has('coin')){await say('fennimore',"Here's a doubloon.");return buyBiscuit();}await say('quibble',"Free biscuits? Ha! One doubloon.");await say('quibble',"People are always dropping valuables off that dock. Maybe the sea will make you rich.");}]:null,
    ["Do you buy things?",async()=>{await say('quibble',"Only treasure. And nothing you're carrying is treasure. I can tell by the smell.");}],
    ["Goodbye.",null]],
    ()=>{const just=state.seen['at-the-door'];state.seen['at-the-door']=0;if(!just)return welcome();});},
});

const welcome=()=>greet('quibble','hi-quibble',["A customer! Welcome to Quibble's Curios. Everything's for sale, except what isn't.","Back so soon? I knew you couldn't resist.","Ah, my favourite browser. Buying anything today?","Welcome back! Prices have gone up. Only slightly. Out of habit."]);
// The first time, he calls it out as the hero comes in, so talking to him on that visit needs no
// greeting. That's kept with the save (at-the-door), for whoever stops playing in between.
async function quibbleSeesCustomer(){
  const first=!state.seen['hi-quibble'];state.seen['at-the-door']=first?1:0;
  if(first)await welcome();
}

async function buyBiscuit(){
  if(!has('coin'))return say('quibble',"No doubloon, no biscuit.");
  drop('coin');take('biscuit');flags().bought=true;
  await say('quibble',"A doubloon! Splendid. One ship's biscuit, freshly baked in... let me see... 1712.");
}
