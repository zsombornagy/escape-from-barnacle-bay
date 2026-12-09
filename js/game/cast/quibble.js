"use strict";

/* ---------- Mr Quibble: sells curios on the dock ---------- */
defineCharacter('quibble',{
  name:'Mr Quibble',colour:'#d8a0ff',
  look:{skin:'#fcd8b4',shirt:'#e4e2e8',vest:'#642a8c',sleeve:'#e4e2e8',pants:'#36323e',stockings:'#8a3a98',specs:true,hat:'bald',mous:'#807d88'},
  talk(){const f=flags();return conversation(()=>[
    ["What do you sell?",async()=>{await say('quibble',"Curios! Oddities! Necessities! Ship's biscuits, one doubloon each. And that magnificent compass: five hundred.");}],
    ["Five hundred doubloons for a compass?!",async()=>{await say('quibble',"It's a very good compass. If you're short, Captain Hardtack wagers his own compass on his Boast Battles.");await say('quibble',"Nobody's ever won it, of course. Ha!");}],
    !f.bought?["Can I have a biscuit?",async()=>{if(has('coin')){await say('fennimore',"Here's a doubloon.");return buyBiscuit();}await say('quibble',"Free biscuits? Ha! One doubloon.");await say('quibble',"People are always dropping valuables off that dock. Maybe the sea will make you rich.");}]:null,
    ["Do you buy things?",async()=>{await say('quibble',"Only treasure. And nothing you're carrying is treasure. I can tell by the smell.");}],
    ["Goodbye.",null]],
    ()=>greet('quibble','hi-quibble',["A customer! Welcome to Quibble's Curios. Everything's for sale, except what isn't.","Back so soon? I knew you couldn't resist.","Ah, my favourite browser. Buying anything today?","Welcome back! Prices have gone up. Only slightly. Out of habit."]));},
});

async function buyBiscuit(){
  if(!has('coin'))return say('quibble',"No doubloon, no biscuit.");
  drop('coin');take('biscuit');flags().bought=true;
  await say('quibble',"A doubloon! Splendid. One ship's biscuit, freshly baked in... let me see... 1712.");
}
