"use strict";

/* ---------- Old Barnaby: the hermit in the jungle, senior resident ---------- */
defineCharacter('barnaby',{
  name:'Old Barnaby',stranger:'old hermit',colour:'#8fd3ff',
  eye:[17,4,2],mouth:[18,9,2], // sprite barnaby-booted once he has his boot back
  again:["Didn't I tell ye this already? Or was that the beetles?","Clean yer ears out, lad.","Again? And they say MY memory's bad.","Ye've a head like a sieve, lad. I'd know. I've got one too.","Fine. Sit. Not on me log.","Once more, then I'm chargin' ye a beetle."],
  talk(){const f=flags();return conversation(()=>[
    ["Who are you?",async()=>{await say('barnaby',"Barnaby. Hermit. Senior resident of this island, ninety-seven years and countin'.");if(!f.happy)await say('barnaby',"Now go away.");}],
    ["Why so glum?",async()=>{if(f.happy)return say('barnaby',"Glum? Me? Not since I got me boot back!");await say('barnaby',"Lost me left boot, didn't I. Blew clean off me foot into the harbour during the great storm.");await say('barnaby',"Best boot I ever had. Me foot's been cold for three years.");}],
    has('form')?["Would you sign this form for me?",signForm,false]:null,
    f.heardBattle?["Do you know the captain with the Boast Battles?",async()=>{ // once he has heard of them
      if(!f.happy)return say('barnaby',"Hardtack? Bah. Can't talk. I'm in mourning. For me boot.");
      await say('barnaby',"Know him? I'm the only man who ever beat him!");
      await say('barnaby',"Is he still tellin' everyone he wrestled a sea serpent with his bare hands?");
      await say('barnaby',"I was there, lad. It was a garden hose. Next time he brags about it, you tell him:");
      await say('barnaby',"'I heard about that. It was a garden hose, and the hose won.'");f.know_c1=true;
      await say('barnaby',"Hee hee! He hates that one.");},f.happy?undefined:false]:null,
    ["Goodbye.",null]],
    ()=>f.happy?greet('barnaby','hi-barnaby-after',["Ah, the boot finder! Come closer, lad. Mind the beetles.","Me feet have never been warmer! What can I do for you, lad?","Hello again, lad! Have I told you about me boots? Both of 'em?"]):greet('barnaby','hi-barnaby',["What now? Can't a man mourn his boot in peace?","You again? Me boot's still gone, if that's what you're wonderin'.","Go away. Or stay. But be quiet about it.","Who's that? Oh. You. The noisy one."]));},
});

async function giveBoot(){
  const f=flags();drop('boot');
  await say('barnaby',"Me BOOT! Me beautiful left boot!");
  f.happy=true;await animate('barnaby jigs',1500);   // on it goes
  await say('fennimore',"I fished it out of the harbour.");
  if(!f.bootEmpty){f.bootEmpty=true;take('coin');await say('barnaby',"Eh? There's a doubloon rattlin' around in here. Not mine. Here, take it.");}
  await say('barnaby',"Ahhh. Warm toes for the first time in three years. Thank ye, lad. Ye've warmed old Barnaby's heart. Well. Mainly his foot.");
}

async function signForm(){
  if(!flags().happy){await say('barnaby',"Sign? Paperwork? With me left foot freezin'? Not a chance.");return say('barnaby',"Bring me a bit of comfort first, then we'll talk.");}
  await say('barnaby',"Senior resident's signature, is it? Gimme that.");
  drop('form');take('sform');await say('barnaby',"*scribble* *smudge* *lick* There. That's me mark.");
}
