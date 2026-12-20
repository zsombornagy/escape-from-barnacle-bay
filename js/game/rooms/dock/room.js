"use strict";

/* ---------- dock: what's here, and what happens ---------- */
defineRoom('dock',{
  floor:[104,126],
  entrances:{beach:[14,116],tavern:[57,106],shop:[170,106],default:[60,116]},
  hotspots:[
    {name:'water',reach:'reach',box:[0,128,320,22],stand:[150,126],look:["Deep, dark harbour water. People have been dropping things in there for centuries.","Something glints down there. Probably a fish. Possibly a fork.","Murky as my old head chef's soup. Slightly better smell."],
      pick:"It slips through my fingers.",talk:"'Hello down there!' Nothing. Not even a mermaid.",
      use:{rod:fish}},
    {name:'Rusty Anchor tavern',box:[42,43,30,59],stand:[57,106],exit:'tavern',look:["The Rusty Anchor. It smells of grog, fish and bad decisions.","Someone inside is laughing very loudly at their own joke.","A tavern. Where a cook goes to see how not to do it."]},
    {name:"Quibble's Curios",box:[158,68,24,34],stand:[170,106],exit:'shop',look:["Quibble's Curios. 'Oddities, Necessities, Absolutely No Refunds.'","Through the window I can see a lot of clutter and one very shiny thing.","A shop! For a cook, shopping is basically sightseeing."]},
    {name:'Dockmaster Pruitt',box:[228,52,62,50],stand:[226,114],person:'pruitt',face:1,
      look:["Dockmaster Pruitt. He has the look of a man who has stamped ten thousand forms and loved every single one.","He's lining up his rubber stamps by size. Then by colour. Then by size again.","He just stamped his own sandwich. Approved, apparently."],
      pick:"He's bolted into that booth, I think. Spiritually.",close:()=>say('pruitt',"A closing request? That needs Form 12-C. We are out of Form 12-C."),
      give:{sform:async()=>{drop('sform');await say('pruitt',"Form 7-B... signed by the senior resident... let me see...");Sound.sfx('stamp');await wait(400);await say('pruitt',"*KA-CHUNK* Approved!");flags().keyGiven=true;take('key');take('oars');await say('pruitt',"Here's the key to the padlock, and the boat's oars. Regulation 14 says they travel together.");await say('pruitt',"Bon voyage. Please do not come back.");},
        form:()=>say('pruitt',"It isn't signed. Senior resident. Old Barnaby. In the jungle. Chop chop."),
        coin:()=>say('pruitt',"Is that a BRIBE? Sir, this is a regulated dock!"),
        oars:()=>say('pruitt',"No take-backs. Regulation 9.")}},
    {name:'barrel',box:[196,88,16,20],stand:[195,112],look:["A barrel of salted fish. As a professional cook, I disapprove of the salting.","The fish are staring at me. Professionally, I find that hurtful.","Salt, fish, more salt. Not a complicated recipe."],open:"The smell alone could knock out a seagull.",close:"I press the lid down. The smell gets out anyway. It's very determined.",pick:"Too heavy, too smelly."},
    {name:'fishing rod',main:'pick',box:[209,66,18,42],stand:[205,112],when:()=>!flags().rod,look:["A fishing rod, leaning against the barrel.","It's seen better days. And worse fish.","Thirty years of trying, by the look of it. Patience is a virtue. So is bait."],
      pick:async()=>{flags().rod=true;take('rod');await say('pruitt',"Take it if you like. Thirty years, never caught a single fish. Only junk.");}},
    {name:'seagull',box:[300,52,20,22],stand:[286,116],look:["A seagull. It's looking at me like I owe it money.","It hasn't blinked once. I think it's planning something.","If I look away, I just know it'll steal something. Possibly my shoe."],talk:async()=>{await heroSays("Hello, gull.");Sound.sfx('skraw');await say('seagull',"SKRAW!");await heroSays("...Charming.");},pick:"It's not that kind of bird.",push:"I'm not picking a fight with a seagull. They hold grudges.",close:"Close its beak? It would close it on me first."},
    {name:'path to the beach',box:[0,92,12,36],stand:[3,114],exit:'beach',look:["Back to the beach where I was so rudely abandoned.","Sand, a boat and a crab. All waiting for me back there.","The beach. My first home on this island. I don't miss it."]},
  ],
});

// Junk first: the boot is the third thing on the hook.
async function fish(){
  const f=flags();
  if(f.boot)return say('fennimore',"I cast again... seaweed. More seaweed. I think the harbour's run out of junk.");
  Sound.sfx('cast');await say('fennimore',"I cast the line into the harbour...");await wait(900);
  if(!f.seaweed){f.seaweed=true;Sound.sfx('splash');return say('fennimore',"Seaweed. The harbour's idea of a salad. There must be something better down there.");}
  if(!f.fork){f.fork=true;Sound.sfx('splash');return say('fennimore',"A bent fork. Pruitt was right: only junk. One more try.");}
  await say('fennimore',"Something's biting! It's heavy! It's...");Sound.sfx('splash');
  f.boot=true;take('boot');await say('fennimore',"...a boot. A soggy old left boot. Thrilling.");
}
