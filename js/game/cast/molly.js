"use strict";

/* ---------- Molly: runs the Rusty Anchor ---------- */
defineCharacter('molly',{
  name:'Molly',stranger:'bartender',colour:'#f4a8f4',
  eye:[14,8],mouth:[13,11,2,'#3c0806',2],
  again:["You weren't listening, were you, love?","Same answer as last time, sweetheart.","One more time, then.","Didn't stick the first time, love?","I'll go slow. Grog does that to people.","You're worse than the regulars, sweetheart."],
  talk(){const f=flags();return conversation(()=>[
    ["Who are you?",async()=>{await say('molly',"Molly. I pour the grog, I break up the fights, and I start the good ones.");}],
    ["What's good here?",async()=>{await say('molly',"Grog. That's the menu. Grog.");}],
    !f.mollyHard?["What's the story with the big fellow in the hat?",async()=>{f.mollyHard=f.heardBattle=true;await say('molly',"Captain Hardtack. Undefeated Boast Battle champion of Barnacle Bay.");await say('molly',"Well. ALMOST undefeated. Don't tell him I said that.");}]:null,
    f.mollyHard?["Almost undefeated?",async()=>{await say('molly',"Only one person ever beat him: old Barnaby, the hermit up in the jungle.");await say('molly',"Mind you, Barnaby's been in a foul mood ever since he lost his boot in the big storm.");},"One more time, then."]:null,
    ["Does your parrot talk?",async()=>{await say('molly',"Polly? Picked up every word ever said in this bar. But she won't say a thing on an empty stomach.");}],
    ["I'm trying to get off this island.",async()=>{await say('molly',"Then you want Pruitt, out on the dock. Loves a bit of paperwork, that one. Loves it a bit too much.");}],
    ["Goodbye.",null]],
    ()=>greet('molly','hi-molly',["Evening, love. You look like something the tide dragged in.","Back again? Grog's still terrible, if that's what you're after.","What is it this time, sweetheart?","Pull up a stool. Mind the sticky bit. It's all the sticky bit."]));},
});
