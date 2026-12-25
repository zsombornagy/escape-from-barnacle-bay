"use strict";

/* ---------- dock: what's here, and what happens ---------- */
defineRoom('dock',{
  floor:[104,126],
  solid:[{box:[195,100,21,6]},{box:[195,100,29,8],when:()=>!flags().rod}],   // the barrel, and the rod leaning on it
  entrances:{beach:[14,116],tavern:[57,106],shop:[170,106],default:[60,116]},
  hotspots:[
    {name:'water',reach:false,box:[0,128,320,22],stand:[150,126],look:["Deep, dark harbour water. People have been dropping things in there for centuries.","Something glints down there. Probably a fish. Possibly a fork.","Murky as my old head chef's soup. Slightly better smell."],
      pick:"It slips through my fingers.",talk:"'Hello down there!' Nothing. Not even a mermaid.",
      use:{rod:fish,seaweed:"Back where it came from? No. We've bonded.",fork:"I'm not throwing it back. The harbour's had its turn.",tin:"The harbour's a bit cleaner without it.",bones:"I think it's had enough of the sea."}},
    {name:'Rusty Anchor tavern',box:[42,43,30,59],stand:[57,106],exit:'tavern',look:["The Rusty Anchor. It smells of grog, fish and bad decisions.","Someone inside is laughing very loudly at their own joke.","A tavern. Where a cook goes to see how not to do it."]},
    {name:"Quibble's Curios",box:[158,68,24,34],stand:[170,106],exit:'shop',look:["Quibble's Curios. 'Oddities, Necessities, Absolutely No Refunds.'","Through the window I can see a lot of clutter and one very shiny thing.","A shop! For a cook, shopping is basically sightseeing."]},
    {name:'Dockmaster Pruitt',box:[228,52,62,50],stand:[226,114],person:'pruitt',face:1,
      look:["The dockmaster. He has the look of a man who has stamped ten thousand forms and loved every single one.","He's lining up his rubber stamps by size. Then by colour. Then by size again.","He just stamped his own sandwich. Approved, apparently."],
      pick:"He's bolted into that booth, I think. Spiritually.",close:()=>say('pruitt',"A closing request? That needs Form 12-C. We are out of Form 12-C."),
      give:{sform:async()=>{drop('sform');await say('pruitt',"Form 7-B... signed by the senior resident... let me see...");await stamp();await say('pruitt',"Approved!");flags().keyGiven=true;take('key');take('oars');await say('pruitt',"Here's the key to the padlock, and the boat's oars. Regulation 14 says they travel together.");await say('pruitt',"Bon voyage. Please do not come back.");},
        form:()=>say('pruitt',"It isn't signed. Senior resident. Old Barnaby. In the jungle. Chop chop."),
        coin:()=>say('pruitt',"Is that a BRIBE? Sir, this is a regulated dock!"),
        oars:()=>say('pruitt',"No take-backs. Regulation 9."),
        seaweed:()=>say('pruitt',"Perishable goods. That requires a customs declaration. In duplicate. Dry."),
        fork:()=>say('pruitt',"An unlicensed utensil. I shall pretend I didn't see it."),
        tin:()=>say('pruitt',"That is litter. Litter requires a permit."),
        bones:()=>say('pruitt',"Is that... a FISH? Thirty years! ...No. No, that doesn't count.")}},
    {name:'fishing rod',main:'pick',box:[201,66,22,42],stand:[205,112],when:()=>!flags().rod,look:["A fishing rod, leaning against the barrel.","It's seen better days. And worse fish.","Thirty years of trying, by the look of it. Patience is a virtue. So is bait."],
      pick:async()=>{const f=flags(),offered=f.offeredRod;f.rod=true;f.offeredRod=false;take('rod');
        if(offered)await say('pruitt',"At last. I've been trying to lose that thing for thirty years.");
        else await say('pruitt',"Take it if you like. Thirty years, never caught a single fish. Only junk.");}},
    {name:'barrel',box:[196,88,16,20],stand:[195,112],look:["A barrel of salted fish. As a professional cook, I disapprove of the salting.","The fish are staring at me. Professionally, I find that hurtful.","Salt, fish, more salt. Not a complicated recipe."],open:"The smell alone could knock out a seagull.",close:"I press the lid down. The smell gets out anyway. It's very determined.",pick:"Too heavy, too smelly.",
      use:{seaweed:"Salted fish with a side of seaweed. That's nearly a menu.",fork:"I'd rather not. Those fish have suffered enough.",
        tin:"Fish in a tin? No. A cook has limits.",bones:"I show it to the fish in the barrel. They go very quiet."}},
    {name:'seagull',box:[300,52,20,22],stand:[286,116],look:["A seagull. It's looking at me like I owe it money.","It hasn't blinked once. I think it's planning something.","If I look away, I just know it'll steal something. Possibly my shoe."],talk:async()=>{await heroSays("Hello, gull.");Sound.sfx('skraw');await say('seagull',"SKRAW!");await heroSays("...Charming.");},pick:"It's not that kind of bird.",push:"I'm not picking a fight with a seagull. They hold grudges.",close:"Close its beak? It would close it on me first.",
      give:{seaweed:"It looks at the seaweed. It looks at me. I don't think it's ever been so insulted.",fork:"A seagull with a fork? That's how it starts.",
        tin:"It taps the tin with its beak. Empty. Now it's hungry AND angry.",bones:"It looks at the bones, then at me. As if I ate the rest."}},
    {name:'path to the beach',box:[0,0,14,150],stand:[3,114],exit:'island',look:["Back to the beach where I was so rudely abandoned.","Sand, a boat and a crab. All waiting for me back there.","The beach. My first home on this island. I don't miss it."]},
  ],
});

// Pruitt brings his stamp down on the form, with feeling.
async function stamp(){const done=animate('stamp',900);await wait(400);Sound.sfx('stamp');await done;}
