"use strict";

/* ---------- dialogues ---------- */
async function dialog(build,hello){
  if(hello)await hello();
  while(true){
    const opts=build().filter(Boolean);
    const i=await choose(opts.map(o=>o[0]));
    await say('fennimore',opts[i][0]);
    if(!opts[i][1])return;
    await opts[i][1]();
  }
}
function talkPruitt(){const f=F();return dialog(()=>[
  ["Who are you?",async()=>{await say('pruitt',"Augustus Pruitt, Dockmaster of Barnacle Bay. Nothing leaves this harbour without the proper paperwork.");}],
  ["I need to leave this island.",async()=>{
    if(f.keyGiven)return say('pruitt',"You have your key and your oars. Off you go. Shoo.");
    if(!f.gotForm){await say('pruitt',"Leaving? Then you'll need Form 7-B: Application for Departure.");f.gotForm=true;add('form',true);
      await say('pruitt',"Here. It must be countersigned by the island's most senior resident. Bring it back to me and I'll stamp it.");return;}
    await say('pruitt',"Bring me Form 7-B, signed by the senior resident. Regulations are regulations.");}],
  f.gotForm&&!f.keyGiven?["Who's the most senior resident?",async()=>{await say('pruitt',"Old Barnaby. Lives in the jungle up past the beach. He's ninety-seven. Or possibly a very old goat. Records are unclear.");}]:null,
  ["Can I take that rowboat on the beach?",async()=>{if(f.keyGiven)return say('pruitt',"It's all yours. Please leave.");await say('pruitt',"That boat is impounded. The padlock key and the oars stay with me until I see a properly signed Form 7-B.");}],
  !f.rod?["Is that your fishing rod?",async()=>{await say('pruitt',"It is. Thirty years, never caught a fish. Only junk. Help yourself.");}]:null,
  ["Goodbye.",null]],
  ()=>f.keyGiven?greet('pruitt','hi-pruitt-after',["You have your key. You have your oars. Why do you still have me?","Is this a complaint? Complaints need Form 12-C. We're out of 12-C.","Still here? The tide waits for no one. Neither do I, ideally."]):greet('pruitt','hi-pruitt',["Dockmaster's office. State your business. Clearly, and in order.","You again. Have you filled anything in since last time?","Back already? The queue starts here. You are the queue.","Dockmaster's office. Please keep your hands where my stamps can see them."]));}
function talkMolly(){const f=F();return dialog(()=>[
  ["What's good here?",async()=>{await say('molly',"Grog. That's the menu. Grog.");}],
  ["Who's the big fellow in the hat?",async()=>{f.mollyHard=true;await say('molly',"Captain Hardtack. Undefeated Boast Battle champion of Barnacle Bay.");await say('molly',"Well. ALMOST undefeated. Don't tell him I said that.");}],
  f.mollyHard?["Almost undefeated?",async()=>{await say('molly',"Only one person ever beat him: old Barnaby, the hermit up in the jungle.");await say('molly',"Mind you, Barnaby's been in a foul mood ever since he lost his boot in the big storm.");}]:null,
  ["Does your parrot talk?",async()=>{await say('molly',"Polly? Picked up every word ever said in this bar. But she won't say a thing on an empty stomach.");}],
  ["I'm trying to get off this island.",async()=>{await say('molly',"Then you want Pruitt, out on the dock. Loves a bit of paperwork, that one. Loves it a bit too much.");}],
  ["Goodbye.",null]],
  ()=>greet('molly','hi-molly',["Evening, love. You look like something the tide dragged in.","Back again? Grog's still terrible, if that's what you're after.","What is it this time, sweetheart?","Pull up a stool. Mind the sticky bit. It's all the sticky bit."]));}
function talkQuibble(){const f=F();return dialog(()=>[
  ["What do you sell?",async()=>{await say('quibble',"Curios! Oddities! Necessities! Ship's biscuits, one doubloon each. And that magnificent compass: five hundred.");}],
  ["Five hundred doubloons for a compass?!",async()=>{await say('quibble',"It's a very good compass. If you're short, Captain Hardtack wagers his own compass on his Boast Battles.");await say('quibble',"Nobody's ever won it, of course. Ha!");}],
  !f.bought?["Can I have a biscuit?",async()=>{if(has('coin')){await say('fennimore',"Here's a doubloon.");return buyBiscuit();}await say('quibble',"Free biscuits? Ha! One doubloon.");await say('quibble',"People are always dropping valuables off that dock. Maybe the sea will make you rich.");}]:null,
  ["Do you buy things?",async()=>{await say('quibble',"Only treasure. And nothing you're carrying is treasure. I can tell by the smell.");}],
  ["Goodbye.",null]],
  ()=>greet('quibble','hi-quibble',["A customer! Welcome to Quibble's Curios. Everything's for sale, except what isn't.","Back so soon? I knew you couldn't resist.","Ah, my favourite browser. Buying anything today?","Welcome back! Prices have gone up. Only slightly. Out of habit."]));}
function talkHardtack(){const f=F();
  if(f.won)return (async()=>{await say('hardtack',"Leave me alone, cook. I'm composing new boasts.");await say('hardtack',"...What rhymes with 'humiliated'?");})();
  return dialog(()=>[
  ["Who are you?",async()=>{await say('hardtack',"Captain Horatio Hardtack! Terror of the tides! Undefeated champion of the Boast Battle! HAR!");}],
  ["What's a Boast Battle?",async()=>{f.knowBattle=true;await say('hardtack',"I make a boast. You answer with a comeback that cuts me down to size.");await say('hardtack',"Answer all three of my boasts and you win. Fumble even one and you lose. Simple!");}],
  ["What do I get if I win?",async()=>{await say('hardtack',"IF you win? HAR! Then you get my enchanted compass. Cuts through any fog like a knife through butter.");await say('hardtack',"But you won't.");}],
  f.knowBattle?["I challenge you to a Boast Battle!",async()=>{if(F().won)return say('hardtack',"You already beat me once! Once was humiliating enough!");await battle();}]:null,
  ["Goodbye.",null]],
  ()=>greet('hardtack','hi-hardtack',["Come to admire me up close, cook? Understandable.","Back for more, landlubber? HAR!","Speak up, cook! A legend hasn't got all day.","Ah, my number one admirer returns!"]));}
function talkBarnaby(){const f=F();return dialog(()=>[
  ["Who are you?",async()=>{await say('barnaby',"Barnaby. Hermit. Senior resident of this island, ninety-seven years and countin'.");if(!f.happy)await say('barnaby',"Now go away.");}],
  ["Why so glum?",async()=>{if(f.happy)return say('barnaby',"Glum? Me? Not since I got me boot back!");await say('barnaby',"Lost me left boot, didn't I. Blew clean off me foot into the harbour during the great storm.");await say('barnaby',"Best boot I ever had. Me foot's been cold for three years.");}],
  has('form')?["Would you sign this form for me?",signForm]:null,
  ["Do you know Captain Hardtack?",async()=>{
    if(!f.happy)return say('barnaby',"Hardtack? Bah. Can't talk. I'm in mourning. For me boot.");
    await say('barnaby',"Know him? I'm the only man who ever beat him!");
    await say('barnaby',"Is he still tellin' everyone he wrestled a sea serpent with his bare hands?");
    await say('barnaby',"I was there, lad. It was a garden hose. Next time he brags about it, you tell him:");
    await say('barnaby',"'I heard about that. It was a garden hose, and the hose won.'");f.know_c1=true;
    await say('barnaby',"Hee hee! He hates that one.");}],
  ["Goodbye.",null]],
  ()=>f.happy?greet('barnaby','hi-barnaby-after',["Ah, the boot finder! Come closer, lad. Mind the beetles.","Me feet have never been warmer! What can I do for you, lad?","Hello again, lad! Have I told you about me boots? Both of 'em?"]):greet('barnaby','hi-barnaby',["What now? Can't a man mourn his boot in peace?","You again? Me boot's still gone, if that's what you're wonderin'.","Go away. Or stay. But be quiet about it.","Who's that? Oh. You. The noisy one."]));}

const BOASTS=[
  {b:"I once wrestled a sea serpent with my bare hands!",c:'c1',r:"WHAT?! Who told you about the hose?!"},
  {b:"Grown men tremble at the very sound of my name!",c:'c2',r:"Grrr... they're NOT laughing. Are they laughing?"},
  {b:"My ship is the fastest vessel on the seven seas!",c:'c3',r:"It's not running away! It's... strategically retreating!"},
];
const COMEBACK={c1:"I heard about that. It was a garden hose, and the hose won.",c2:"That's because they're trying so hard not to laugh.",c3:"Pity it spends all its time running away."};
const LAME=["Oh yeah? Well... so's your face!","I'm rubber, you're glue!","...Nice hat, though.","I know you are, but what am I?","My mum says I'm very brave."];
let dueling=false; // true during a Boast Battle, so the music can change
async function battle(){dueling=true;try{await duel();}finally{dueling=false;}}
async function duel(){
  await say('hardtack',"HAR! A challenger! Prepare to be out-bragged, cook!");
  for(const b of BOASTS){
    await say('hardtack',b.b);
    const known=['c1','c2','c3'].filter(k=>F()['know_'+k]).map(k=>({t:COMEBACK[k],k}));
    const lame=shuffle(LAME.slice()).slice(0,3).map(t=>({t,k:null}));
    const opts=shuffle(known.concat(lame));
    const i=await choose(opts.map(o=>o.t));
    await say('fennimore',opts[i].t);
    if(opts[i].k!==b.c){
      if(opts[i].k)await say('hardtack',"HA! That doesn't even answer my boast! Were you even listening?");
      else await say('hardtack',rnd(["HAR HAR HAR! Pathetic!","Is that the best you've got? HA!","My grandmother has better comebacks. And she's a ship's figurehead."]));
      await say('hardtack',"Come back when you've got some REAL comebacks, cook.");
      return;
    }
    await say('hardtack',b.r);
  }
  F().won=true;dueling=false;
  await say('hardtack',"Impossible... beaten... by a COOK?!");
  await say('molly',"Ha! About time someone took you down a peg, Horatio.");
  await say('hardtack',"Bah! A deal's a deal. Take the compass. May it point you far, FAR away from me.");
  add('compass',true);
  await say('fennimore',"Got the compass!");
}
