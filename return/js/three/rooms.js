"use strict";

/* ---------- the third island: what can be done there ---------- */
{
  const tune3=()=>flags().sisters?'gardens':'twogardens',tuneBelow=()=>flags().sisters?'gardens':'below';
  /* ---------- the tree ---------- */
  async function away(){
    if(!flags().boatFree)return tell(inTurn('treeboat',["My boat's up there, and I'm down here. We've had this problem before, but never this way round.","I can't climb that. I've tried climbing. It's mostly falling."]));
    await tell("Off we go, crab. Again.",'may',"Goodbye! Come back soon!",'june',"He can't. The water only runs the one way.",'may',"Then goodbye, very much!");
    Sound.sfx('launch');await nextChapter();
  }
  async function pour(){
    const f=flags();drop('canfull');Sound.sfx('splash');f.tubFull=true;await tell("There. That's a very small sea.");await wait(500);
    f.crabDown=true;Sound.sfx('plop');await animate('the crab falls',900);Sound.sfx('splash');await tell("It jumped! It saw the water, and it just jumped!","Come on. I may need you. Don't tell anybody I said that.");
  }
  defineRoom('tree',{
    music:tune3,floor:[121,145],
    solid:[{box:[130,118,42,7]},{box:[191,126,31,7]},{box:[92,122,24,5],when:()=>!flags().dogHelps}],
    entrances:{garden:[304,132,-1],default:[60,134]},
    hotspots:[
      {name:'sea',box:[0,90,84,33],stand:[60,128],look:"The sea, on the left. That's where a boat should be."},
      ...spots({name:'tree',reach:'reach',stand:[176,130],look:()=>heroSays(flags().boatFree?"The tree. It looks relieved.":"An apple tree. It's leaning to the right, as if it was tired. It's got apples, leaves, and a boat."),push:"I push the tree. It creaks. It's the roots that hold it, not me.",pick:"They're very red. They're also very high up."},[88,26,146,46],[128,72,50,52]),
      {name:'my boat',main:'use',reach:false,box:[108,0,106,28],stand:[176,130],when:()=>!flags().boatFree,look:()=>heroSays(flags().crabDown?"My boat, on top of a tree. The crab's left it. It's just me now.":"My boat, on top of a tree. The crab's looking down at me. It thinks this is my fault."),useAlone:away,walk:away,pick:away},
      {name:'my boat',main:'use',reach:false,box:[0,82,94,23],stand:[60,126],when:()=>!!flags().boatFree,look:"My boat, in the water, the right way up. I'd forgotten how good that looks.",useAlone:away,walk:away,push:away},
      {name:'tub',box:[190,114,32,20],stand:[206,138],when:()=>!0,look:()=>heroSays(flags().tubFull?"A tub full of water. It's empty of crab.":"A wooden tub, right under the boat. There's nothing in it. Not even a puddle."),
        use:{canfull:pour,can:"There's nothing in the can to pour.",jar:"There's nothing in the jar to pour, either."}},
      {name:'dog',box:[90,100,30,28],stand:[74,132],face:1,when:()=>!flags().dogHelps,look:["A dog. It's barking at my boat. It's got a red ring in its mouth, so it sounds more like 'wuff'.","The ring is red, and as big as a plate, and it's got spokes. That's no toy. That's a wheel from something."],
        talk:async()=>{await tell("Good dog.");await say('dog','WUFF.');await tell("It's looking at my pockets. It wants something better than a ring.");},pick:"It thinks that's a game. It's better at it than me.",push:"It leans against me. We both fall a little.",
        give:{bone:async()=>{const f=flags();drop('bone');f.dogHelps=true;await say('dog','WUFF!');await tell("It dropped the ring! It's got a bone, and now it's got a friend.");take('ring');await tell("Come along, then. You look strong.");},
          trowel:"It sniffs at it. It's not a bone, but it knows about bones.",pumpkin:"It rolls it away. It rolls it back. It's bored.",jar:"It licks the jar. Even the smell of salt's gone now."}},
      {name:'path to the garden',box:[306,60,14,90],stand:[314,132],exit:'garden',look:"The path goes round a hedge. I can smell carrots."},
    ],
  });

  /* ---------- the garden ---------- */
  async function pullTurnip(){
    const f=flags();const may=f.pumpkinOn,dog=f.dogHelps,crab=f.crabDown,n=[may,dog,crab].filter(Boolean).length;
    Object.assign(hero,{x:184,y:132,tx:184,ty:132,face:-1,pose:'reach'});trying='pull';
    animate('they pull',1500);Sound.sfx('creak');await wait(1500);
    if(n<3){trying=null;await unpose();
      return tell(n===0?inTurn('pull0',["I pull, and I pull, and I pull. It doesn't move.","My arms are longer now. The turnip's still there. I can't do this alone."]):
        !may?"The turnip laughs at us. We need more hands. May's got hands.":!dog?"It moved! A tiny bit! We need somebody else. Somebody with four legs.":"It's ALMOST out! It only needs a tiny, tiny bit more. The smallest helper would do.");}
    await tell("I pull the turnip. May pulls me. The dog pulls May.","And the crab... pulls the dog.");
    animate('they pull',1200);await wait(1200);Sound.sfx('plop');f.turnipOut=true;trying=null;hero.pose='';await animate('out it comes',1300);Sound.sfx('coconut');
    await tell('may',"It's OUT! It's as big as a cow!",'fennimore',"It was the crab. The crab did it.");await wait(400);await tell("There's a hole. With a ladder in it. And there's light down there.");
  }
  defineRoom('garden',{
    music:tune3,floor:[114,145],
    solid:[{box:[104,121,28,5]},{box:[133,120,54,8]},{box:[228,116,18,5]},{box:[24,117,66,7]},{box:[276,128,22,5],when:()=>!flags().pumpkinOn},{box:[26,142,24,4],when:()=>flags().dogHelps&&!flags().sisters},{box:[76,124,46,11],when:()=>!!flags().turnipOut}],
    entrances:{tree:[16,128],well:[304,140,-1],under:[196,132,1],default:[16,128]},
    hotspots:[
      {name:'greenhouse',box:[244,40,62,64],stand:[262,124],look:"A little glass house, full of tomatoes. They're very red, and very proud."},
      {name:'flowers',box:[24,100,66,20],stand:[44,130],look:"Flowers, in a very straight row. Well. Most of them."},
      {name:'crooked flowers',box:[50,103,26,22],stand:[64,130],reach:'kneel',look:()=>heroSays(flags().boneDug?"There's a hole here now. The flowers don't mind. They were on their way out.":"Two flowers are standing crooked here. The earth is loose. Somebody's been digging."),
        pick:"The flowers are fine. It's what's under them.",use:{trowel:async()=>{const f=flags();if(f.boneDug)return heroSays("There's only one bone. I looked.");f.boneDug=true;Sound.sfx('plop');take('bone');await tell("There's something hard down here. It's... a bone! Somebody's hidden a bone!");}}},
      {name:'turnip',box:[132,82,58,46],stand:[184,132],reach:false,when:()=>!flags().turnipOut,main:'pick',look:["A turnip. An ENORMOUS turnip. It's as big as a table. And that's only the top.","I've cooked a lot of turnips. This one could cook me."],pick:pullTurnip,push:"I push it down. That's the wrong way.",useAlone:pullTurnip,use:{trowel:"I dig a bit. There's turnip. I dig a bit more. There's more turnip."}},
      {name:'way down',box:[134,106,52,22],stand:[186,131],exit:'under',when:()=>!!flags().turnipOut,look:"A hole as big as a turnip, with a ladder in it."},
      {name:'turnip',box:[84,112,40,26],stand:[104,140],when:()=>!!flags().turnipOut,look:"The biggest turnip in the world. I'm going to need a bigger pot.",pick:"Even with the crab, no."},
      {name:'trowel',main:'pick',box:[83,113,20,26],stand:[106,140],when:()=>!flags().trowelT,look:"A small garden trowel. It's stuck in the ground.",pick:async()=>{flags().trowelT=true;take('trowel');await tell('may',"Take it! I've got eleven. I keep losing them, and then I keep finding them.");}},
      {name:'scarecrow',box:[210,64,54,56],stand:[222,128],reach:'up',look:()=>heroSays(flags().pumpkinOn?"He's got a head, and he's got a face. I'm a bit afraid of him myself.":"A scarecrow. He's got a coat, two arms and no head. The crows are sitting next to him."),
        use:{pumpkin:async()=>{const f=flags();drop('pumpkin');f.pumpkinOn=true;Sound.sfx('plop');await wait(300);Sound.sfx('skraw');await animate('the crows go',1700);await tell("The head fits! And there go the crows!",'may',"He's BACK! Oh, he looks just like my uncle!");}},give:{jar:"He hasn't got a mouth. Or a head."}},
      {name:'pumpkin',main:'pick',box:[274,112,24,22],stand:[268,136],when:()=>!flags().pumpkinOn&&!has('pumpkin'),look:"A round, orange pumpkin. It's as big as a head.",pick:async()=>{take('pumpkin');await tell("Hello, handsome.");}},
      {name:'crows',box:[208,114,62,16],stand:[236,134],when:()=>!flags().pumpkinOn,look:"Three crows, eating the seeds. They look at the scarecrow. They look at me. They go on eating.",push:async()=>{await tell("Shoo!");await say('crow','Kra.');await tell("They're not afraid of a man in an apron.");},talk:async()=>{await say('crow','Kra?');await tell("I think that's 'who's that funny man'.");}},
      {name:'May',box:[104,66,28,60],stand:[92,142],person:'may',face:1,look:["A woman in a straw hat. There's more earth on her than under her.","She's talking to her carrots. They listen better than most people."],
        give:{trowel:()=>tell('may',"Keep it, I'll find another one."),glasses:()=>tell('may',"My glasses! No, no, keep them. I'm happy like this. Give them to somebody who needs to see something."),lettersJ:()=>giveLetters('may'),lettersM:()=>tell('may',"That's MY writing! 'Dear June.' She never even opened them? Where did you find those? They belong to HER."),
          pumpkin:()=>tell('may',"Very nice. Put it somewhere useful."),canfull:()=>tell('may',"The carrots have had theirs, thank you."),bone:()=>tell('may',"That's not mine! I know who'd like it, though."),ring:()=>tell('may',"Not mine. It smells of dog."),jar:()=>tell('may',"Empty? You could plant something in it.")}},
      {name:'dog',box:[24,118,30,28],stand:[66,142],face:-1,when:()=>flags().dogHelps&&!flags().sisters,look:"The dog. It's smiling at me with a bone in its mouth.",talk:async()=>{await say('dog','Wuff!');}},
      {name:'path to the tree',box:[0,40,14,110],stand:[4,130],exit:'tree',look:"Back to the tree with the boat in it."},
      {name:'path to the well',box:[306,40,14,110],stand:[316,140],exit:'well',look:"There's a well over there."},
    ],
  });

  /* ---------- the well ---------- */
  defineRoom('well',{
    music:tune3,floor:[121,145],
    solid:[{box:[130,120,62,7]},{box:[216,128,24,5],when:()=>!flags().canT},{box:[34,118,46,5]}],
    entrances:{default:[16,134]},
    hotspots:[
      {name:'windmill',box:[34,20,50,62],stand:[60,128],look:"A little windmill, going round and round. It's got nothing to do. It just likes it."},
      {name:'bench',box:[34,96,48,26],stand:[88,128],look:"A bench for two. Only one side of it is worn. The other side is as good as new."},
      {name:'well',box:[134,56,54,70],stand:[160,133],reach:'reach',look:()=>heroSays(flags().tapOpen?"The well's empty now. I can see a light at the bottom. Somebody's got a lamp down there.":flags().glassesT?"A well, full of water.":"A deep well, full to the top. There's something shiny at the bottom. It's much too deep for my arm."),
        pick:"My arm isn't that long.",use:{can:async()=>{if(flags().tapOpen)return heroSays("There's no water in it now.");drop('can');Sound.sfx('splash');take('canfull');await tell("One can of good, cold water.");},jar:"Water in the salt jar? Never. It's waiting for salt.",canfull:"It's full already."}},
      {name:'watering can',main:'pick',box:[216,114,28,20],stand:[230,138],when:()=>!flags().canT,look:"A blue watering can. It's empty.",pick:async()=>{flags().canT=true;take('can');await tell("May won't mind. She's got eleven of everything.");}},
      {name:'path back',box:[0,40,14,110],stand:[4,134],exit:'garden',look:"Back to the garden."},
    ],
  });

  /* ---------- June's kitchen ---------- */
  async function giveLetters(to){
    const f=flags();
    if(to==='june'){drop('lettersM');f.juneRead=true;await tell('june',"Letters? For me? 'Dear June. I miss you. The beans are good this year. Love, May.'","'Dear June. Why don't you answer?' There are HUNDREDS of them! She... she DID write!");}
    else{drop('lettersJ');f.mayRead=true;await tell('may',"What's this? 'Dear May. My lamp broke, and I thought of you.' That's June's writing!","'Dear May. Are you angry with me?' Oh, June! No! I never got one of these!");}
    if(f.juneRead&&f.mayRead)await reunion();
    else await heroSays(to==='june'?"I think there's somebody upstairs who should read hers, too.":"There's somebody downstairs who has to read hers, too.");
  }
  async function reunion(){
    const f=flags();trying='reunion';tune='hush';f.sisters=true;putHero('garden',214,134,-1);await wait(900);
    await tell('may',"June? JUNE! Are you there?",'june',"I'm here! I'm right under you! I've ALWAYS been right under you!");
    await wait(500);tune='';
    await tell('may',"I thought you'd forgotten me!",'june',"I thought YOU'D forgotten ME!",'may',"All these years, we've been standing foot to foot.",'june',"Yours are cold. I could feel it through the carpet.");
    await tell("I'll look at that tree for a while. There's something in my eye. Both of them.");
    await tell('june',"You! Man with the hat! You wanted my wheels. Go on, use them. I'll wait for you there.");trying=null;fade=0.5;
  }
  defineRoom('under',{
    music:tuneBelow,floor:[114,145],
    solid:[{box:[52,120,16,5]},{box:[254,120,16,5]}],
    entrances:{garden:[178,128,1],roots:[16,130],tunnel:[304,130,-1],default:[178,128]},
    onEnter:async()=>{const f=flags();if(f.seenUnder)return;f.seenUnder=true;await tell("Everything's hanging from the ceiling. Tables, chairs, plates...","...and a woman.");},
    hotspots:[
      {name:'table',box:[212,24,82,36],stand:[250,132],look:"A table for two, on the ceiling. One of the cups has never been used.",pick:"It would fall up. Or down. I'm not sure any more."},
      {name:'plates',box:[18,28,50,46],stand:[44,132],look:"Plates on a shelf, upside down. They don't fall. I'm watching them, and they don't fall."},
      ...spots({name:'carrots',stand:[100,132],look:"Carrots, from underneath. So that's May's garden, up there. This is the bottom half of it.",pick:async()=>{await tell('june',"Leave my carrots alone! She can have the green bits, and that's all!");}},[82,36,16,38],[125,36,16,38],[180,36,16,38]),
      ...spots({name:'lamp',stand:[78,132],look:"A lamp, standing on the floor. For her, it's hanging from the ceiling.",push:"It swings. In the wrong direction."},[51,95,18,31],[253,95,18,31]),
      {name:'June',box:[98,34,28,58],stand:[142,130],person:'june',face:-1,when:()=>!flags().sisters,look:["She looks just like May. But the other way up.","Her hat should fall off. I keep waiting for it."],
        give:{lettersM:()=>giveLetters('june'),lettersJ:()=>tell('june',"That's MY writing! 'Dear May.' She never read them? Where were they? They're for HER!"),ring:()=>tell('june',"That's not one of mine. Mine are bigger."),glasses:()=>tell('june',"Those are hers. She never could find them."),trowel:()=>tell('june',"One of May's. They fall through my ceiling. I mean floor."),jar:()=>tell('june',"An empty jar. Is that what you eat, up there?"),mint:()=>tell('june',"That's yours now.")}},
      {name:'ladder',box:[146,0,30,122],stand:[166,126],exit:'garden',look:"The ladder. Up to the garden. Or down to it, if you ask June."},
      {name:'tunnel to the roots',box:[0,30,14,120],stand:[4,130],exit:'roots',look:"A tunnel. There are thick roots along the walls. I must be under the tree there."},
      {name:'tunnel to the well',box:[306,30,14,120],stand:[316,130],exit:'tunnel',look:"A dark tunnel. I can hear dripping. The well must be that way."},
    ],
  });

  /* ---------- the roots ---------- */
  async function turnWheel(side){
    const f=flags();if(!f.sisters)return tell('june',"HANDS OFF my wheels! I can hear you! You'll pull her whole tree over!",'fennimore',"She's got good ears, for somebody who's upside down.");
    if(f.boatFree)return heroSays("The boat's down. I'd better leave the tree alone now.");
    turnsWas=turnsNow();const now=[...turnsWas];now[side]=(now[side]+1)%3;
    Sound.sfx('creak');[f.left,f.right]=now;await animate('the tree leans',900);
    await lookIn('tree');animate('the tree leans',1400);Sound.sfx('creak');await wait(1500);
    const [l,r]=now;
    if(r-l>=2){await tell('may',"NO! NOT on my TOMATOES! Turn it back! Turn it BACK!");turnsWas=now;[f.left,f.right]=[0,1];Sound.sfx('creak');await animate('the tree leans',1000);putHero('roots',160,132,1);return tell('june',"Oops. She's very loud. I've put it back the way it was.");}
    if(l-r>=2){f.boatFree=true;Sound.sfx('launch');await animate('the boat slides',1500);Sound.sfx('splash');await wait(700);return supper3();}
    if(!f.mayShouts){f.mayShouts=true;await tell('may',"It MOVED! The tree MOVED! Do it again!");}
    putHero('roots',side?204:116,130,side?1:-1);await tell(l>r?"It's leaning to the left now. It needs a bit more.":l<r?"It's leaning to the right. That's the wrong side.":"Now it's standing straight. The boat's still up there.");
  }
  async function supper3(){
    const f=flags();await tell('may',"SPLASH! Right in the sea! Well done!");trying='reunion';
    putHero('garden',206,136,-1);await wait(500);fade=1;await wait(500);
    await tell('may',"And now we eat! Turnip soup!",'june',"With carrots! The WHOLE carrots!",'fennimore',"It's good. It only needs...",'may',"Salt? We haven't got any. We've got everything else.");
    await tell('june',"Take this, for the journey. It's mint. It grows on both sides. She's got the leaves, and I've got the roots.",'may',"If you put it in the ground, it never stops growing. You'd smell it a mile away.");take('mint');
    await tell("Thank you. It smells of... home, a bit. I don't know why.");trying=null;fade=0.5;
  }
  defineRoom('roots',{
    music:tuneBelow,floor:[118,145],
    solid:[{box:[76,117,32,8]},{box:[212,117,32,8]},{box:[22,120,16,5]},{box:[282,120,16,5]}],
    entrances:{default:[304,132,-1]},
    hotspots:[
      {name:'foot of the tree',box:[138,0,46,36],stand:[160,130],look:"That's the bottom of the apple tree. So my boat's up there, straight above me."},
      ...spots({name:'left root',stand:[120,130],look:"A root as thick as my leg. When the wheel turns, it gets pulled tight."},[120,30,28,24],[96,48,34,36]),
      ...spots({name:'right root',stand:[204,130],look:"Another root, just as thick."},[172,30,28,24],[190,48,34,36]),
      {name:'red wheel',main:'push',box:[74,72,36,50],stand:[92,130],reach:'reach',look:["A red wheel. The left root is tied to it.","There are two little lamps under the wheel. They show how far it's been turned."],push:()=>turnWheel(0),useAlone:()=>turnWheel(0),open:()=>turnWheel(0)},
      {name:'blue wheel',main:'push',box:[210,72,36,50],stand:[228,130],reach:'reach',look:["A blue wheel. The right root is tied to it. It's already pulling a bit.","Two little lamps. One of them is on."],push:()=>turnWheel(1),useAlone:()=>turnWheel(1),open:()=>turnWheel(1)},
      {name:'June',box:[174,2,26,54],stand:[186,132],person:'june',face:1,when:()=>flags().sisters&&!flags().boatFree,look:"June. She's standing on the ceiling, and she's humming."},
      {name:'tunnel back',box:[306,30,14,120],stand:[316,132],exit:'under',look:"Back to June's kitchen."},
    ],
  });

  /* ---------- the mole's tunnel ---------- */
  async function turnTap(){
    const f=flags();if(!f.ringOn)return heroSays("There's no wheel on it. There's only a square pin. I can't turn that with my fingers.");
    if(f.tapOpen)return heroSays("It's open, and the well's empty.");
    f.tapOpen=true;Sound.sfx('creak');animate('the tap runs',2600);await wait(700);Sound.sfx('splash');await wait(1900);await tell("That was the whole well! And something came out with it.");
  }
  defineRoom('tunnel',{
    music:tuneBelow,floor:[118,145],
    solid:[{box:[222,116,30,5]},{box:[284,120,16,5]}],
    entrances:{default:[16,132]},
    hotspots:[
      {name:'well',box:[60,0,66,64],stand:[96,130],look:()=>heroSays(flags().tapOpen?"The bottom of the well. It sounds hollow now.":"That must be the well, from underneath. It's full. I can hear it.")},
      {name:'tap',main:'use',box:[82,62,38,30],stand:[110,130],reach:'reach',look:()=>heroSays(flags().ringOn?"A big tap, with a nice red wheel on it.":"A big old tap. The wheel's missing. There's only a square pin where it should be."),useAlone:turnTap,open:turnTap,push:turnTap,close:"There's nothing left to stop.",
        use:{ring:async()=>{drop('ring');flags().ringOn=true;Sound.sfx('padlock');await tell("It fits! Square hole, square pin. The dog had it all along.");},trowel:"It slips off. It needs something with a square hole."}},
      {name:'glasses',main:'pick',box:[81,110,32,18],stand:[94,130],when:()=>flags().tapOpen&&!flags().glassesT,look:"A pair of glasses! That's what was shining in the well.",pick:async()=>{flags().glassesT=true;take('glasses');await tell("They're wet, but they're not broken.");}},
      {name:'bed',box:[194,102,30,22],stand:[204,132],when:()=>!flags().moleReads,look:["His bed. It's made of paper. Pink paper, blue paper. With writing on it. Those are LETTERS!","'Dear May', says one. 'Dear June', says another. There are hundreds of them."],pick:()=>tell('mole',"Hands off my leaves! Get your own leaves! There are lots of trees upstairs!")},
      {name:'bed',box:[194,106,30,18],stand:[204,132],when:()=>!!flags().moleReads,look:"His new bed. Real leaves, this time. He's checked them all."},
      {name:'the Mole',box:[222,82,34,40],stand:[206,132],person:'mole',face:1,look:()=>heroSays(flags().moleReads?"The Mole, with glasses. He's looking at everything twice.":"A mole in a red waistcoat. He's holding a letter very close to his nose, upside down."),
        give:{glasses:async()=>{const f=flags();drop('glasses');f.moleSpecs=true;await tell('mole',"What's this? On my nose? Oh! OH! Everything's got EDGES!","And my leaves! They've got tiny patterns on them. 'D, E, A, R.' ...'Dear June.'");await wait(700);
            await tell('mole',"These aren't leaves.",'fennimore',"No.",'mole',"I've been SLEEPING on the POST! For YEARS! Oh, those poor girls!");f.moleReads=true;take('lettersM');take('lettersJ');fade=0.4;await tell('mole',"Please, take them! Your legs are longer. Pink ones are from May, blue ones are from June. And say I'm sorry. Say it twice!");},
          lettersM:()=>tell('mole',"Quick! Take them to June! And I'm sorry!"),lettersJ:()=>tell('mole',"Quick! Take them to May! And I'm sorry!"),bone:()=>tell('mole',"A stick! Thank you. No? Not a stick?"),ring:()=>tell('mole',"Is that a biscuit?"),trowel:()=>tell('mole',"I've got two of those. On the ends of my arms."),jar:()=>tell('mole',"What a lovely flower.")}},
      {name:'tunnel back',box:[0,30,14,120],stand:[4,132],exit:'under',look:"Back to June's kitchen."},
    ],
  });
  defineChapter({card:'THE UPSIDE-DOWN ISLAND',room:'tree',at:[60,134,1],keeps:['jar','bow','bell','stone','mint'],
    opening:async()=>{Sound.sfx('coconut');await wait(500);await tell("I'm alive. I flew. I don't want to do that again.","Where's my boat? It was right under me when we...");await wait(900);await tell("...Oh.");}});
}
