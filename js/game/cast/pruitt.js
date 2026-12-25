"use strict";

/* ---------- Dockmaster Pruitt: keeps the harbour, and its paperwork ---------- */
defineCharacter('pruitt',{
  name:'Dockmaster Pruitt',stranger:'dockmaster',colour:'#fff290',speechHeight:66,
  eye:[13,7],mouth:[13,11,2,'#3c0806',1], // one row: his chin is short
  again:["I refer you to my previous answer.","Asked and answered. But very well.","I shall say this once. Again.","That was answered in triplicate. Here is a fourth copy.","For the record, and for the record's record...","Repetitions are normally a separate form. I'll waive it."],
  talk(){const f=flags();return conversation(()=>[
    ["Who are you?",async()=>{await say('pruitt',"Augustus Pruitt, Dockmaster of Barnacle Bay. Nothing leaves this harbour without the proper paperwork.");}],
    ["I need to leave this island.",async()=>{
      if(f.keyGiven)return say('pruitt',"You have your key and your oars. Off you go. Shoo.");
      if(!f.gotForm){await say('pruitt',"Leaving? Then you'll need Form 7-B: Application for Departure.");f.gotForm=true;take('form');
        await say('pruitt',"Here. It must be countersigned by the island's most senior resident. Bring it back to me and I'll stamp it.");return;}
      await say('pruitt',"Bring me Form 7-B, signed by the senior resident. Regulations are regulations.");}],
    f.gotForm&&!f.keyGiven?["Who's the most senior resident?",async()=>{await say('pruitt',"Old Barnaby. Lives in the jungle up past the beach. He's ninety-seven. I have ninety-seven overdue birthday forms to prove it.");}]:null,
    ["That's my dinghy on the beach! I want it back.",async()=>{if(f.keyGiven)return say('pruitt',"It's all yours. Please leave.");
      await say('pruitt',"Unregistered vessel. Landed without a permit at three in the morning. Impounded.");f.heardImpound=true;
      await heroSays("I was ASLEEP at three in the morning!");
      await say('pruitt',"Sleeping at the oars. That's a separate form.");
      await say('pruitt',"The padlock key and the oars stay with me until I see a properly signed Form 7-B.");},"I refer you to my previous answer."],
    !f.rod?["Is that your fishing rod?",async()=>{f.offeredRod=true;await say('pruitt',"It is. Thirty years, never caught a fish. Only junk. Help yourself.");}]:null,
    ["Goodbye.",null]],
    ()=>f.keyGiven?greet('pruitt','hi-pruitt-after',["You have your key. You have your oars. Why do you still have me?","Is this a complaint? Complaints need Form 12-C. We're out of 12-C.","Still here? The tide waits for no one. Neither do I, ideally."]):greet('pruitt','hi-pruitt',["Pruitt, dockmaster. State your business. Clearly, and in order.","You again. Have you filled anything in since last time?","Back already? The queue starts here. You are the queue.","Dockmaster's office. Please keep your hands where my stamps can see them."]));},
});
