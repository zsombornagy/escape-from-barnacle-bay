"use strict";

/* ---------- the first island: what can be done there ---------- */
{
  /* ---------- the quay ---------- */
  async function pumpIt(){
    const f=flags();
    if(f.odoWet||f.noon){trying=null;await animate('pumping',1500);return heroSays(inTurn('pump',["The pump works. The water runs away between the stones.","Splash. That's a good pump."]));}
    Sound.sfx('creak');animate('pumping',1900);await wait(700);Sound.sfx('splash');await wait(900);
    f.odoWet=true;
    await tell('odo',"RAIN! It's RAINING! At FIVE TO TWELVE!",'fennimore',"Oh! I'm so sorry! That was...",'odo',"The rain comes at FOUR! This is all WRONG! I'm going IN!");
    fade=0.5;await wait(300);await tell("He left his umbrella outside. In the rain. He really isn't used to this.");
  }
  async function fillPail(){
    drop('bucket');trying='pail';Sound.sfx('creak');animate('pumping',1700);await wait(700);Sound.sfx('splash');await wait(1000);trying=null;take('water');await tell("One bucket of water. Now it's got some weight to it.");
  }
  async function leave(){
    if(!flags().noon)return tell("The gate's shut. I'd only row round in a circle and come back here.");
    await tell("Right, crab. Home.",'odo',"Good journey! And don't try to come back! It only goes one way!",'fennimore',"NOW you tell me.");
    await nextChapter();
  }
  defineRoom('quay',{
    music:()=>flags().noon?'noon':'almost',
    floor:[113,145],
    solid:[{box:[100,119,16,4],when:()=>!flags().anchor},{box:[160,118,20,5]},{box:[192,115,24,6],when:()=>!flags().odoWet},{box:[212,113,10,5],when:()=>!flags().umbrella}],
    entrances:{default:[72,124],square:[298,120,-1]},
    hotspots:[
      {name:'sea',box:[0,70,134,24],stand:[60,118],look:["It's blue. I'd forgotten that the sea is blue. At home it's mostly grey, and wet.","No fog at all. It feels a bit rude, not having any fog."],talk:"'Which way is home?' It just waves."},
      {name:'harbour gate',box:[134,42,72,46],stand:[140,116],look:()=>heroSays(flags().noon?"The gate's open! There's the sea, and it's going somewhere.":"Big iron bars, right down into the water. That's the only way out, and it's shut."),
        open:()=>flags().noon?heroSays("It's open already."):tell('odo',"At TWELVE, sir!",'fennimore',"It was worth a try."),push:"It's iron, and it's over there."},
      {name:'my boat',main:'use',box:[24,88,96,22],stand:[74,115],reach:false,useAlone:leave,walk:leave,
        look:()=>heroSays(flags().anchor?"My boat. It hasn't got an anchor now. I hope it stays.":"My boat. It's tired. So am I."),
        push:leave,pick:"I came here in it. I'm not carrying it."},
      {name:'crab',box:[50,78,24,16],stand:[62,115],look:["The crab from Barnacle Bay. It's sitting in my boat as if it had paid for it.","It's watching the gate. It doesn't like gates."],
        talk:async()=>{await tell(inTurn('crab-one',["'Any ideas?'","'Do you miss home?'","'It's my boat, you know.'"]));await wait(700);await tell(inTurn('crab-two',["It claps its claws once. I think that's a no.","It looks at the sea. Then it looks at me. That's not fair.","It claps twice. We've agreed to disagree."]));},
        pick:"I've done that once. I counted my fingers afterwards.",give:{crumbs:"It holds one crumb up to the light. It gives it back.",bell:"It would never give it back.",water:"It lives next to the sea. It isn't impressed."}},
      {name:'anchor',main:'pick',box:[98,102,20,24],stand:[108,128],when:()=>!flags().anchor,look:"The anchor from my boat. It's very good at being heavy.",
        pick:async()=>{flags().anchor=true;take('anchor');await tell("Up you come. Oof. My back says hello.");}},
      {name:'pump',main:'use',box:[146,82,40,42],stand:[152,128],look:["A water pump. The pipe points straight across the quay.","Somebody painted the handle red. That's the bit you pull, then."],useAlone:pumpIt,push:pumpIt,pick:"It's screwed to the island.",open:pumpIt,
        use:{bucket:()=>fillPail(),water:"It's already full.",jar:"Water in the salt jar? Then I'd have less than nothing."}},
      {name:'Odo',box:[192,56,24,66],stand:[182,128],person:'odo',face:1,when:()=>!flags().odoWet,look:["A man in a very clean uniform. He's looking at the clock. He doesn't blink.","He's standing so straight that I feel crooked."],
        give:{crumbs:()=>tell('odo',"I eat at one minute past twelve. Not before."),anchor:()=>tell('odo',"That's an anchor, sir. I'm already standing still."),water:()=>tell('odo',"I drink at three."),hat:()=>tell('odo',"I have a hat, sir. It has a badge."),jar:()=>tell('odo',"I don't open jars, sir. I open gates.")}},
      {name:'Odo',box:[220,62,18,50],stand:[204,122],person:'odo',face:1,when:()=>!!flags().odoWet,look:()=>heroSays(flags().noon?"He's smiling. I don't think his face is used to it.":"He's in his box, looking at the sky. He's angry with it."),
        give:{umbrella:()=>tell('odo',"Keep it! It let me down!"),crumbs:()=>tell('odo',"I eat at one minute past twelve. Not before."),water:()=>tell('odo',"MORE water? No, thank you!"),hat:()=>tell('odo',"I have a hat, sir. It has a badge. It's wet.")}},
      {name:'umbrella',main:'pick',box:[210,86,12,34],stand:[204,126],when:()=>!flags().umbrella,look:()=>heroSays(flags().odoWet?"He forgot his umbrella. It's the only dry thing here.":"A red and white umbrella, folded up very neatly."),
        pick:async()=>{if(!flags().odoWet)return tell('odo',"Hands OFF, please! That's for FOUR O'CLOCK!");flags().umbrella=true;take('umbrella');await tell('odo',"Take it! What good is it? It never even rained on it!");}},
      {name:'arch to the town',box:[284,64,36,52],stand:[302,118],exit:'square',look:"There's a town behind it. It smells of fresh bread."},
    ],
  });

  /* ---------- the square ---------- */
  async function honk(){await say('goose','HONK!');Sound.sfx('skraw');await hop(hero.x-24,Math.min(145,hero.y+6),10,360);await tell(inTurn('honk',["All right! All right! It's your door!","It bit my apron. I felt it in my knees.","I've been shouted at by cooks. That was worse."]));}
  defineRoom('square',{
    music:()=>flags().noon?'noon':'almost',
    floor:[113,145],
    solid:[{box:[140,119,24,5],when:()=>!flags().gooseFed||flags().noon},{box:[94,120,30,5],when:()=>flags().gooseFed&&!flags().noon},{box:[190,114,68,12]},{box:[260,121,22,5]},
      {box:[44,126,70,13],when:()=>!!flags().noon},{box:[30,128,58,5],when:()=>!!flags().noon}],
    entrances:{quay:[16,128],bakery:[66,117,1],workshop:[296,117,-1],tower:[150,116,1],default:[16,128]},
    onEnter:async()=>{const f=flags();if(f.seenSquare)return;f.seenSquare=true;await tell("It's a whole town. And nobody's moving.");},
    hotspots:[
      {name:'big clock',box:[130,14,42,38],stand:[150,130],look:()=>heroSays(flags().noon?"Twelve o'clock. It's never looked better.":inTurn('bigclock',["Five to twelve. Almost lunch time.","Still five to twelve. I've been here longer than that.","The hands aren't moving. Not even a little."])),talk:"'What time is it?' It's a clock. It only knows one answer, and it's stuck on it."},
      {name:'houses',box:[184,34,136,40],stand:[180,130],look:["All the shutters are open. There's a face in one window. It's looking at the clock.","Clean houses, clean streets, and no lunch."]},
      {name:'bakery',box:[14,66,62,46],stand:[66,117],exit:'bakery',look:"A bakery! I can smell it from here. My stomach has just sat up."},
      {name:'workshop',box:[268,70,40,42],stand:[296,117],exit:'workshop',look:"There's a big cog over the door. Somebody mends things in there."},
      {name:'tower door',box:[136,72,28,40],stand:[150,116],when:()=>!flags().towerOpen,look:"The door of the clock tower. It's locked, and it's got a goose.",
        open:()=>flags().gooseFed?heroSays("It's locked."):honk(),push:()=>flags().gooseFed?heroSays("It's locked."):honk(),
        use:{towerkey:async()=>{drop('towerkey');Sound.sfx('padlock');await wait(300);flags().towerOpen=true;Sound.sfx('door');await tell("It's open. There are a lot of stairs in there. There are always a lot of stairs.");},anchor:"I want to open the door, not sink it."}},
      {name:'clock tower',box:[136,72,28,40],stand:[150,114],exit:'tower',when:()=>!!flags().towerOpen,look:"The stairs go up and up."},
      {name:'fountain',box:[190,62,68,62],stand:[182,128],look:()=>heroSays(flags().noon?"The fish is spitting water all over the Mayor. Everybody's very proud.":"A brand new fountain, with a ribbon round it. There's no water in it yet."),
        open:()=>flags().noon?heroSays("It's open. SNIP."):tell('mayor',"Not before TWELVE!"),use:{water:()=>flags().noon?heroSays("It's got its own now."):tell('mayor',"No, no! The water has to come OUT of it!"),bucket:"It's as dry as a biscuit in there."}},
      {name:'the Mayor',box:[258,64,28,60],stand:[246,132],person:'mayor',face:1,look:()=>heroSays(flags().hatGiven?"The Mayor, in the shade at last.":"The Mayor. He's holding scissors, he's wearing a tall black hat, and he's melting."),
        give:{umbrella:async()=>{const f=flags();drop('umbrella');f.hatGiven=true;await tell('mayor',"SHADE! My very own SHADE! Oh, that's lovely. Oh, that's so much better.","Here, take my hat. I can't wear it under this. It's hot, it's heavy, and it's dark in there.");take('hat');},
          hat:()=>tell('mayor',"Keep it, keep it! My head is on holiday!"),water:()=>tell('mayor',"Not on the ribbon! It's silk!"),crumbs:()=>tell('mayor',"At TWELVE, my good man. We all eat at twelve."),towerkey:()=>tell('mayor',"You got it from the GOOSE? How many of you were there?"),
          cogM:()=>tell('mayor',"Very nice. Is it art?"),anchor:()=>tell('mayor',"Lovely. We'll put it in the museum. We'll need a museum.")}},
      {name:'goose',box:[134,92,36,34],stand:[122,130],face:1,when:()=>!flags().gooseFed,look:["A goose, right in front of the door. There's a big key round its neck, on a red ribbon.","It's thin, for a goose. I don't think it's had its lunch either."],
        talk:async()=>{await tell("Good morning.");await say('goose','HONK.');await tell("It isn't, then.");},pick:honk,push:honk,
        give:{crumbs:async()=>{const f=flags();drop('crumbs');await say('goose','HONK?');f.gooseFed=true;fade=0.4;Sound.sfx('padlock');await wait(500);await tell("It's eating like a horse. The ribbon slipped right over its head.");},
          jar:"It looks in the jar. It looks at me. I feel bad.",water:"It has a drink. It's still angry, but now it's wet.",anchor:"I don't want to hurt it. And I think the goose would win.",hat:"It would look better in it than me."}},
      {name:'goose',box:[92,92,34,34],stand:[136,132],face:-1,when:()=>!!flags().gooseFed&&!flags().noon,look:"It's eating every crumb twice.",talk:async()=>{await tell("Is it good?");await say('goose','HONK.');},pick:"Not while it's eating. Not ever."},
      {name:'goose',box:[134,92,36,34],stand:[122,132],face:1,when:()=>!!flags().noon,look:"It's back at its door. It looks happier. It's hard to tell, with a goose.",talk:async()=>{await say('goose','HONK!');await tell("Good afternoon to you too.");}},
      {name:'key',main:'pick',box:[133,117,14,12],stand:[140,131],when:()=>!!flags().gooseFed&&!flags().towerKey,look:"The key from the goose. It's just lying there.",pick:async()=>{flags().towerKey=true;take('towerkey');await tell("Quietly. Quietly.");}},
      {name:'Madame Brioche',box:[26,78,28,46],stand:[24,140],person:'brioche',face:1,when:()=>!!flags().noon,look:"She's cutting bread as fast as she can, and she's crying a bit."},
      {name:'Tilda',box:[68,88,20,36],stand:[126,134],person:'tilda',face:-1,when:()=>!!flags().noon,look:"Tilda. She's got bread in both hands."},
      {name:'street to the harbour',box:[0,0,12,150],stand:[4,130],exit:'quay',look:"Back to the harbour."},
    ],
  });

  /* ---------- the bakery ---------- */
  defineRoom('bakery',{
    music:()=>flags().noon?'noon':'almost',
    floor:[115,145],
    solid:[{box:[68,117,58,5]},{box:[176,119,26,5],when:()=>!flags().noon}],
    entrances:{default:[34,122]},
    hotspots:[
      {name:'door',box:[14,38,36,74],stand:[34,118],exit:'square',look:"Back out into the sun."},
      {name:'shelves',box:[60,20,80,32],stand:[132,126],look:["Empty shelves, all washed and ready. They've been ready for a long time.","Four plates, four jars, no bread."]},
      {name:'blackboard',box:[154,22,28,24],stand:[164,126],look:"'BREAD. 12:00.' It doesn't say which day."},
      {name:'cooling rack',box:[68,70,58,42],stand:[132,126],look:()=>heroSays(flags().noon?"Bread! Real bread! On every shelf!":"A rack for the bread to cool down on. There are only crumbs under it.")},
      {name:'crumbs',main:'pick',box:[70,111,54,11],stand:[98,126],when:()=>!flags().crumbs,look:"A tray full of old bread crumbs. Somebody would be happy with those.",
        pick:async()=>{flags().crumbs=true;take('crumbs');await tell("I'll put them in a bag. You never know who's hungry.");}},
      {name:'oven',box:[208,28,82,66],stand:[222,126],look:()=>heroSays(flags().noon?"The oven's open and empty. It looks proud.":"The bread is in there. I can see it through the little holes. It's gold."),
        open:()=>flags().noon?heroSays("It's open."):tell('brioche',"DON'T you DARE!"),push:()=>flags().noon?heroSays("It's still warm."):tell('brioche',"Gently! It's THINKING!"),
        use:{anchor:()=>swap()}},
      {name:'bucket',box:[238,76,20,20],stand:[230,127],when:()=>!flags().bucket,look:"An empty bucket, in front of the oven door. It's trying its best to hold it shut.",
        pick:()=>tell('brioche',"NO! If you take that away, the door will open, and the bread will be FLAT!","It needs something in front of it. Something heavier would be even better."),
        use:{anchor:()=>swap()}},
      {name:'anchor',box:[238,74,20,22],stand:[230,127],when:()=>!!flags().ovenAnchor,look:"My anchor. It's got a proper job now. It's more than I can say.",pick:()=>tell('brioche',"Leave it, my dear! It's perfect there!")},
      {name:'Madame Brioche',box:[174,68,30,54],stand:[160,128],person:'brioche',face:1,when:()=>!flags().noon,look:["The baker. She's watching the oven like a cat watching a mouse.","She's got flour everywhere. Even on her flour."],
        give:{anchor:()=>swap(),crumbs:()=>tell('brioche',"I gave them to you, my dear! Never give crumbs back to a baker."),bucket:()=>tell('brioche',"Keep it! I've got something better now."),water:()=>tell('brioche',"The bread has had its water. It doesn't want any more."),jar:()=>tell('brioche',"Empty! Oh, you poor man! It's like a house with no people."),hat:()=>tell('brioche',"You could bake a very tall bread in that.")}},
    ],
  });
  async function swap(){
    const f=flags();if(f.ovenAnchor)return;
    drop('anchor');f.ovenAnchor=true;f.bucket=true;Sound.sfx('coconut');await tell("How about this?",'brioche',"Look at THAT! That door won't move for a hundred years! Take the bucket, my dear. I don't need it now.");take('bucket');
  }

  /* ---------- the workshop ---------- */
  const NAILS={cogS:[153,46],cogM:[179,50],cogL:[207,53]};
  async function borrow(id){
    const old=Object.keys(COGS).find(has);
    if(old){drop(old);take(id);return tell(inTurn('swapcog',["I'll hang this one back, and take that one.","One back, one out."]));}
    take(id);if(!state.seen.cogs){state.seen.cogs=1;await tell("May I?",'tilda',"Yes! One at a time, though! Grandpa's rule.");}else await tell("I'll try this one.");
  }
  defineRoom('workshop',{
    music:()=>flags().noon?'noon':'almost',
    floor:[115,145],
    solid:[{box:[60,116,42,6]},{box:[132,114,118,6]},{box:[218,120,20,5],when:()=>!flags().noon}],
    entrances:{default:[34,124]},
    hotspots:[
      {name:'door',box:[12,38,36,74],stand:[32,120],exit:'square',look:"Back to the square."},
      {name:'clocks',box:[56,12,66,64],stand:[112,126],look:()=>heroSays(flags().noon?"They all say twelve. And they're all ticking. It sounds like rain.":inTurn('clocks',["Five to twelve. Five to twelve. Five to twelve. ...Five to twelve.","They all follow the big clock. If it stops, they stop."]))},
      {name:'window',box:[268,32,38,38],stand:[286,126],look:"There's a good view of the tower from here. She must look at that clock all day."},
      {name:'workbench',box:[132,78,118,34],stand:[180,126],look:["Screws, springs, hammers, and half a clock. Everything is in the right place.","She's drawn a chicken on the bench. It's got wheels."]},
      {name:'board',box:[134,28,92,42],stand:[180,126],look:()=>{flags().seenBoard=true;return heroSays("A board with three nails, for three cogs. A small one, a middle one and a big one.");},
        use:Object.fromEntries(Object.keys(COGS).map(id=>[id,async()=>{drop(id);await tell("Back on its nail.");}]))},
      ...Object.entries(NAILS).map(([id,[x,y]])=>({name:COGS[id][0],main:'pick',box:[x-COGS[id][1]-1,y-COGS[id][1]-2,COGS[id][1]*2+2,COGS[id][1]*2+4],stand:[x,126],when:()=>!has(id)&&!(id==='cogM'&&flags().cog),
        look:{cogS:"A small cog. It would fit in a big pocket watch.",cogM:"A middle cog. Not too big, not too small.",cogL:"A big cog. It weighs as much as a good ham."}[id],
        pick:()=>flags().cog?tell('tilda',"You don't need another one. You did it!"):borrow(id)})),
      {name:'grandfather',box:[62,74,38,46],stand:[112,128],face:-1,look:()=>heroSays(flags().noon?"He's awake. He's looking at all the clocks, one after the other.":"Tilda's grandfather. He's fast asleep. His moustache goes up and down."),
        talk:()=>flags().noon?heroSays("He nods at me. He's busy listening."):tell("Hello? Sir?",'tilda',"Don't bother. Only twelve o'clock can wake him up."),push:"He's warm, he's soft, and he isn't going to wake up.",pick:"He's somebody else's grandfather.",
        use:{water:()=>tell('tilda',"I tried that. He just swam.")}},
      {name:'Tilda',box:[216,82,24,42],stand:[204,128],person:'tilda',face:1,when:()=>!flags().noon,look:["A girl with a hammer. She looks as if she knows what to do with it.","She's got oil on her nose, and she doesn't care."],
        give:{bell:()=>tell('tilda',"It's yours! I made it for you!"),hat:()=>tell('tilda',"That's a lot of hat. What lives in it?"),crumbs:()=>tell('tilda',"I'm hungry, but I'm not THAT hungry."),anchor:()=>tell('tilda',"Ooh! Does it do anything?",'fennimore',"It stops things.",'tilda',"We've got enough of that."),
          ...Object.fromEntries(Object.keys(COGS).map(id=>[id,async()=>{drop(id);await tell('tilda',"Thanks! I'll hang it up again.");}]))}},
    ],
  });

  /* ---------- up in the tower ---------- */
  async function tryCog(id){
    const f=flags();if(f.cog)return heroSays("There's one on it already, and it fits.");
    drop(id);trying=id;Sound.sfx('padlock');await wait(700);
    if(id==='cogM'){trying=null;f.cog=true;await tell("It fits! It touches on both sides!");return ready();}
    await tell(id==='cogS'?"Too small. It doesn't touch anything. It just sits there.":"Too big. It hits the other wheels, and nothing can turn.");trying=null;take(id);
  }
  async function hang(id){
    const f=flags();if(f.weight)return heroSays("There's a weight on it already.");
    drop(id);
    if(id==='water'){f.weight=true;Sound.sfx('creak');await wait(500);await tell("It's going down. Slowly. That's just right.");return ready();}
    trying=id;await wait(60);Sound.sfx(id==='anchor'?'coconut':'creak');await animate('weighing',1700);trying=null;take(id);
    await tell(id==='anchor'?"Too heavy! It went down like a stone. I'd better take it off before it goes through the floor.":"Too light. The hook just goes up. It needs to go down, nice and slowly.");
  }
  async function moveOwls(){
    const f=flags();if(f.owls)return;
    drop('hat');f.owls=true;await say('owl','HOO?');await animate('owls move',2600);await say('owl','HOO!');
    await tell("They like it. It's dark, it's soft, and it's got a view.");await ready();
  }
  const done=f=>f.cog&&f.weight&&f.owls;
  async function ready(){if(done(flags())&&!flags().noon)await tell("I think that's everything. It only needs a little push.");}
  async function pushPendulum(){
    const f=flags();if(f.noon)return heroSays("It's doing very well by itself.");
    if(!done(f)){Sound.sfx('creak');await animate('half a swing',1500);return tell(f.weight?inTurn('swing2',["Tick. ...And no tock.","It stops again. The clock isn't ready."]):inTurn('swing',["It swings a bit. Then it stops. Nothing's pulling it along.","Tick. ...And no tock."]));}
    await strikeNoon();
  }
  async function strikeNoon(){
    const f=flags();tune='hush';Sound.sfx('creak');const p=animate('it strikes',7000);
    await wait(3600);for(let i=0;i<4;i++){Sound.sfx('buoy');await wait(700);}await p;f.noon=true;tune='';
    await lookIn('square');await animate('ribbon cut',1100);Sound.sfx('splash');await wait(700);
    await tell('mayor',"TWELVE! It's TWELVE! I declare this fountain... OPEN!",'brioche',"BREAD! It's READY! Bread for EVERYBODY!",'tilda',"GRANDPA'S AWAKE! He said HELLO!");
    await lookIn('quay');animate('gate opens',1800);Sound.sfx('creak');await tell('odo',"The GATE! I'm opening the GATE! Oh, I'd forgotten how it goes!");
    putHero('square',140,142,-1);await wait(700);
    await tell('tilda',"You did it! You mended TIME!",'fennimore',"It was mostly a bucket.",'tilda',"I made you something. It's a bell. It was meant for my bicycle.","If you're ever lost, ring it. Then at least people know where to look.");
    take('bell');await tell("Thank you, Tilda. I'll look after it.",'brioche',"And now you SIT, and you EAT!");
    fade=1;await wait(900);await tell("That was the best lunch I've ever had. And the longest wait.","Now. The harbour gate.");
  }
  defineRoom('tower',{
    music:()=>flags().noon?'noon':'almost',
    floor:[117,145],
    entrances:{default:[62,130]},
    onEnter:async()=>{const f=flags();if(f.seenClock)return;f.seenClock=true;await tell("So this is what time looks like from the inside.");},
    hotspots:[
      {name:'stairs',box:[10,104,46,30],stand:[56,132],exit:'square',look:"The stairs down. All of them."},
      {name:'back of the clock',box:[214,20,44,44],stand:[232,126],look:"The big clock, from behind. The hands are stuck here, too."},
      {name:'wheels',box:[84,34,112,56],stand:[120,126],look:["Big brass wheels. They're beautiful. And they aren't moving.","This wheel should turn that wheel. But they don't touch each other."],push:"It turns a tiny bit by itself. The next wheel doesn't care."},
      {name:'empty axle',box:[139,54,16,16],stand:[147,126],reach:'up',when:()=>!flags().cog,look:"There's an axle between the two big wheels, with nothing on it. There's a gap.",use:Object.fromEntries(Object.keys(COGS).map(id=>[id,()=>tryCog(id)]))},
      {name:'hook',box:[52,28,20,34],stand:[72,126],reach:'up',when:()=>!flags().weight,look:"A hook on a long rope. The rope goes over the wheel and into the clock. Something should hang here, and pull.",pick:"It goes up again when I let go.",push:"I pull it down. The wheels move! I let go. They stop. I can't stand here for ever.",
        use:{bucket:()=>hang('bucket'),anchor:()=>hang('anchor'),water:()=>hang('water'),hat:"That weighs nothing.",crumbs:"The goose could pull this. The crumbs can't."}},
      {name:'bucket of water',box:[50,84,24,28],stand:[80,126],when:()=>!!flags().weight,look:"The bucket is hanging on the hook. It's pulling, slowly and calmly.",pick:"No, no. That's just right where it is."},
      {name:'pendulum',main:'push',box:[164,72,24,44],stand:[196,128],reach:'reach',look:()=>heroSays(flags().noon?"Tick. Tock. Tick. Tock. Lovely.":"The pendulum. It should swing from side to side. It's hanging still."),push:pushPendulum,useAlone:pushPendulum},
      {name:'owls',box:[256,12,24,20],stand:[262,126],reach:'up',when:()=>!flags().owls,look:["Two owls, in a nest, right between the hammer and the bell. If that hammer moves, they're in trouble.","The nest is made of straw and old bus tickets. We don't even have buses."],
        talk:async()=>{await tell("You can't live there.");await say('owl','HOO.');await tell("YOU. That's who.");},pick:"They'd need somewhere else to go. Somewhere high up, dark and soft.",push:"I can't just throw them out. It's their home.",
        give:{crumbs:"They're not that sort of bird.",water:"They've had a bath. It was in March.",hat:()=>moveOwls()},use:{hat:()=>moveOwls(),umbrella:"They don't need a roof. They've got one. They need a bedroom."}},
      {name:'bell',box:[270,6,40,38],stand:[288,126],look:"The big bell. It hasn't rung for years. It looks as if it wants to say something.",push:"I can't reach it. That's what the hammer's for."},
      {name:'window',box:[268,54,40,38],stand:[288,126],reach:'up',look:()=>heroSays(flags().owls?"Two owls in a top hat, looking at the view.":"I can see the whole island from here. It's nice and high, and there's a wide ledge."),open:"It's always open.",use:{hat:()=>moveOwls(),anchor:"It's a long way down, and the Mayor's right under it."}},
    ],
  });
  defineChapter({before:outToSea,card:'THE ISLAND OF BELLS',room:'quay',at:[72,124,1],keeps:['jar','bow','bell'],
    opening:async()=>{Sound.sfx('padlock');await wait(700);await tell("Land! Lovely, dry land!","And something just went 'clang' behind me.",'odo',"Welcome! It's five to twelve!");}});
}
