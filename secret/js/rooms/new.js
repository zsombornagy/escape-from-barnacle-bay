"use strict";

/* ---------- the new places: simple paintings for now ---------- */

/* ---------- the graveyard, and the founder's tomb ---------- */
{
  defineRoom('graveyard',{
    floor:[112,145],
    solid:[{box:[122,106,18,4]}],
    entrances:{crypt:[232,118,-1],default:[16,126]},
    hotspots:[
      {name:'graves',box:[30,88,76,26],stand:[70,120],look:["The graves are all empty. Mortimer likes to have a few ready.","'YOUR NAME HERE'. All of them."]},
      {name:'grave',box:[118,98,32,14],stand:[140,118],look:()=>heroSays(flags().spade?"'KEVIN. He was a fish.' It's the nicest stone on the island.":"A fresh grave with nobody in it. He's put a cushion in."),
        use:{bones:()=>funeral()}},
      {name:'old lantern',main:'pick',box:[180,72,12,14],stand:[182,118],when:()=>!flags().lantern,look:"A lantern on a post. It isn't lit.",
        pick:async()=>{flags().lantern=true;take('lantern');await tell('mortimer',"Have it! I've never once got it to stay lit. The wind comes right up off the sea.");}},
      {name:'Mortimer',box:[102,54,22,64],stand:[142,122],person:'mortimer',face:-1,look:["The gravedigger. He's tall, thin and dressed in black, and he's beaming at me.","He's just looked me up and down. I think he was measuring."],
        give:{bones:()=>funeral(),percy:()=>tell('mortimer',"Oh, bad luck! Where's the rest of him?",'percy',"I'm not dead!",'mortimer',"No hurry, sir. No hurry."),soup:()=>tell('mortimer',"Will it finish me off?",'fennimore',"No!",'mortimer',"Shame. Then no, thank you."),
          swordfish:()=>tell('mortimer',"I'm fully booked, I'm afraid. I've got Kevin."),polly:()=>tell('parrot',"SQUAWK! WHO DIED? WHO DIED?",'mortimer',"I wish.")}},
      {name:'tomb',box:[196,12,88,40],stand:[240,118],look:"'B. BARNACLE. Founder. Do not disturb. Yes, YOU.'"},
      {name:'tomb door',box:[216,54,48,60],stand:[240,118],when:()=>!flags().tombOpen,
        look:()=>{const f=flags(),n=[f.inFork,f.inKnife,f.inSpoon].filter(Boolean).length;return heroSays(n===3?"The table's laid. The door hasn't moved.":n?"There's still a gap at the table.":"There's a dinner plate carved into the stone. Around it there are three grooves: a fork, a knife and a spoon.");},
        open:()=>f3()?callDown():heroSays("There's no handle. There's no keyhole either. Just the plate."),push:"It weighs more than Hardtack. It's better company, though.",
        talk:()=>f3()?callDown():heroSays("I knock. Nothing. Then, very faintly, somebody goes 'Shh'."),
        use:{fork:"The groove's the right shape for it. But the groove's straight, and the fork isn't.",
          sfork:()=>lay('sfork','inFork'),knife:()=>lay('knife','inKnife'),spoon:()=>lay('spoon','inSpoon'),
          ladle:"There's no groove for a ladle. An oversight, if you ask me.",spade:()=>tell('mortimer',"Please don't. That's a listed tomb."),
          percy:async()=>{if(!f3())return tell('percy',"The table isn't laid! He'd have my head! ...He'd have the rest of me!");
            await tell('percy',"Sous-chef Quibble, Captain! Reporting for duty!",'barnacle',"PERCY? You're LATE!");Sound.sfx('creak');flags().tombOpen=true;await animate('tomb opens',2200);await wait(200);await tell('mortimer',"Forty years I've been polishing that door. I thought it was a wall.");}}},
      {name:'open tomb',box:[216,54,48,60],stand:[238,114],exit:'crypt',when:()=>!!flags().tombOpen,look:"Steps, going down. It smells of dust and onions."},
      {name:'path',box:[0,0,14,150],stand:[4,128],exit:'island',look:"The way back out."},
    ],
  });
  const f3=()=>flags().inFork&&flags().inKnife&&flags().inSpoon;
  async function lay(id,flag){
    drop(id);flags()[flag]=true;Sound.sfx('padlock');
    if(f3()){await tell("And that's the table laid.");await wait(500);return callDown();}
    await tell({inFork:"The fork goes on the left. I'm not an animal.",inKnife:"The knife goes on the right.",inSpoon:"And the spoon goes across the top."}[flag]);
  }
  const callDown=()=>tell('barnacle',"WHO'S THERE? KITCHEN STAFF ONLY!",'fennimore',"I'm a cook!",'barnacle',"You're not one of MINE!");
  async function funeral(){
    drop('bones');await tell('mortimer',"Is that... is he... for ME? Oh, my word. What was his name?",'fennimore',"...Kevin.",'mortimer',"Kevin. He looks so peaceful. Thin, but peaceful.");
    fade=1;flags().spade=true;await wait(700);
    await tell('mortimer',"We are gathered here today, both of us, to say goodbye to Kevin. He was a fish. He did what fish do.","Would you like to say a few words?",'fennimore',"He'd have made a lovely stock.",'mortimer',"*sniff* Beautiful.");
    take('spade');await tell('mortimer',"That was the best day of my life. Here, have the spade. I shan't need it for another forty years.");
  }
}

/* ---------- under the tomb ---------- */
{
  defineRoom('crypt',{
    floor:[112,145],
    solid:[{box:[136,108,84,14]}],
    entrances:{default:[44,120]},
    onEnter:async()=>{if(!flags().metGhost)await meetGhost();},
    hotspots:[
      {name:'steps',box:[0,20,52,96],stand:[40,116],exit:'graveyard',look:"Back up to the living. Such as they are."},
      {name:'pans',box:[126,36,108,22],stand:[180,128],look:"He was buried with his pans. I'd want the same.",pick:"He'd know. He'd really know."},
      {name:'coffin',box:[134,96,88,26],stand:[164,128],look:"A coffin with a tablecloth on it. He's laid the table for one. For three hundred years.",open:"He's out. He's over there."},
      {name:'silver fork',main:'pick',box:[200,89,15,11],stand:[206,130],when:()=>!flags().forkBack,look:"The fork from the door. It's fallen through to this side. The knife and the spoon must have stuck.",
        pick:async()=>{flags().forkBack=true;take('sfork');if(flags().kitchenOpen)return heroSays("I'll put it somewhere safe.");await tell("May I borrow this?",'barnacle',"Bring it back! And don't bend it!");}},
      {name:'Captain Barnacle',box:[184,40,34,48],stand:[232,130],person:'barnacle',face:-1,when:()=>!flags().kitchenOpen,look:["The ghost of a ship's cook. The hat's in very good condition.","I can see the wall through his apron. It could do with a wash. The apron. And the wall."],
        give:{soup:()=>tell('barnacle',"Coconut and seaweed? ...It went straight through me. Everything does."),ladle:()=>tell('barnacle',"That's a good ladle, that. Look after it."),percy:()=>tell('barnacle',"You've not grown, Percy."),
          sfork:()=>tell('barnacle',"Put it to some use first, lad.")}},
    ],
  });
  async function meetGhost(){
    const f=flags();f.metGhost=true;await wait(300);Sound.sfx('launch');await animate('ghost appears',1500);
    await tell('barnacle',"Percy! You've lost weight!",'percy',"Two hundred and eighty years on a shelf, Captain.",'barnacle',"That's no excuse! And who's this? In an APRON?",'fennimore',"Fennimore Pike. Ship's cook.",
      'barnacle',"A COOK! At last! Everybody else who knocks wants TREASURE!",'fennimore',"We need your charter. There's an inspector here. She's going to flatten the island.",
      'barnacle',"A charter? I never signed one! If I'd signed anything, they'd have known where to find me!",'fennimore',"Then we're finished.",'barnacle',"Hold on. An inspector? How did she find the place? What about the FOG?",
      'fennimore',"It's been getting thinner all month.",'barnacle',"THINNER? Then who's minding the POT?",'fennimore',"What pot?",'barnacle',"THE pot! Where did you think fog comes FROM, lad? The WEATHER?");
    await wait(700);
    await tell('barnacle',"It's STEAM! It's SOUP!",'fennimore',"The Secret of Barnacle Bay... is SOUP?",'barnacle',"One pot, as big as a house, under the mountain. As long as it simmers, there's fog. As long as there's fog, nobody finds us.",
      "Not one tax collector in three hundred years. I owed them eleven doubloons, lad. It was worth every spoonful.",'fennimore',"And now it's gone out.",
      'barnacle',"Then LIGHT it! The most senior resident has the key! That's the rule! He minds the pot!",'fennimore',"The most senior resident. ...Oh, no.");
    f.knowsPot=true;
  }
}

/* ---------- the cove, and the ship that ran aground in it ---------- */
{
  defineRoom('wreck',{
    floor:[118,145],
    solid:[{box:[190,112,130,10]}],
    entrances:{default:[18,132]},
    hotspots:[
      {name:'sea',box:[0,78,150,34],stand:[80,122],look:"It's a quiet little cove. Quiet for a ship that hit it at full speed."},
      {name:'wreck',box:[204,36,116,86],stand:[250,130],look:["Hardtack's ship, the Undefeated. It was defeated by this beach.","'It's strategically retreating,' he told me. Into a cliff, it turns out."],open:"The only way in is a hole, and the only thing in the hole is more hole.",push:"It's not going anywhere. It's made its point."},
      {name:'silver knife',box:[142,53,24,9],stand:[152,130],when:()=>!flags().granny,look:"A silver knife, clamped in her teeth. There's a tiny captain's hat on the handle.",pick:()=>tell('granny',"I'll have your fingersh, boy!")},
      {name:'Granny',box:[162,32,44,82],stand:[148,132],person:'granny',face:1,look:()=>heroSays(flags().granny?"Granny Hardtack. She looks years younger. Decades. She's still oak, though.":"The figurehead. She's an old lady in a headscarf, with a knife in her teeth. She's got Hardtack's nose."),
        give:{polly:async()=>{
            const f=flags();if(f.granny)return pollySays();
            await tell('parrot',"SQUAWK! 'I MISS ME GRANNY!' BOO HOO HOO!",'granny',"That'sh Horatio! That'sh my BOY!",'parrot',"SQUAWK! 'SHE ALWAYS SANG TO ME!' SNIFF!",'granny',"Oh... oh, the great SOFT LUMP!");
            f.granny=true;animate('knife falls',500);await wait(500);Sound.sfx('padlock');take('knife');
            await tell("She dropped the knife!",'granny',"Keep it! I can TALK again! Twenty years of things to say! Send him here! I'll start with his HAT!");drop('polly');f.pollyOut=false;Sound.sfx('skraw');animate('polly flies home',2600);await tell("And there goes Polly. Straight home to the bar.");},
          soup:()=>tell('granny',"I'm made of wood, boy. It'd warp me."),percy:()=>tell('percy',"Beatrix! You haven't aged a day!",'granny',"Pershy Quibble! You've let yourshelf go!"),
          ladle:"I'm not spoon-feeding a boat.",log:()=>tell('granny',"I can't read that! I'm fashing the wrong way!")}},
      {name:'path',box:[0,0,14,150],stand:[4,134],exit:'island',look:"The way back out."},
    ],
  });
}

/* ---------- the top of the lighthouse ---------- */
{
  defineRoom('lighthouse',{
    floor:[118,145],
    solid:[{box:[130,110,62,12]}],
    entrances:{default:[34,126]},
    hotspots:[
      {name:'stairs',box:[8,104,42,20],stand:[34,122],exit:'island',look:"Two hundred and twelve stairs. I counted. Then I lost count, and lay down for a bit."},
      {name:'window',box:[206,16,108,72],stand:[222,124],look:["You can see right out to sea from here. That's bad news. You're not supposed to.","That's the inspector's ship, down by the reef. It's painted grey. Even its flag is grey."]},
      {name:'scarf',box:[60,122,176,16],stand:[120,140],look:["A scarf in red and yellow. It must be half a mile long.","I think there's a cat in there somewhere. I heard it."],pick:"I'd never find the end of it."},
      {name:'great lamp',box:[136,20,46,102],stand:[128,128],look:["The brightest lamp on the sea. One flame, no bigger than my hand, and a great deal of glass.","The flame doesn't flicker. It doesn't even look tired."],
        use:{lantern:async()=>{drop('lantern');take('flame');await tell("I light the lantern from the lamp.",'agatha',"Take as much as you like, dear! There's always more.");},flame:"It came from there. It's doing fine."},push:"It turns all by itself. I'd only slow it down.",close:()=>tell('agatha',"Not the shutter, dear! What if somebody's looking?")},
      {name:'silver spoon',box:[183,55,17,11],stand:[204,126],when:()=>!flags().spoon,look:"A silver spoon, jammed in the works. It's holding the shutter open. There's a tiny captain's hat on the handle.",
        pick:async()=>{flags().needProof=true;await tell('agatha',"Not the spoon, dear! It holds the shutter open. If the light went out, and somebody was looking, I'd never forgive myself.");}},
      {name:'Agatha',box:[240,78,26,48],stand:[222,130],person:'agatha',face:1,look:["The lighthouse keeper. She's tiny, and she's attached to a very long scarf.","She keeps looking out of the window. Just in case."],
        give:{log:async()=>{
            flags().needProof=true;await tell("I've got it in writing.",'agatha',"'Thursday. A light! Very big.' That's... that's MY light.","'I waved.' ...He WAVED?",'fennimore',"With both arms.",'agatha',"Both ARMS? Oh. Oh, my.");
            drop('log');flags().spoon=true;take('spoon');await tell('agatha',"Have the spoon, dear. I'll use a needle for the shutter. I'm going to sit down. And then I'm going to wave BACK.");},
          wool:async()=>{drop('wool');flags().socks=true;await tell('agatha',"Goat! Oh, that's the good stuff! What shall I make? Another scarf?",'fennimore',"Could you make something that stops?",'agatha',"...Socks. SOCKS! They've got TOES! You can't go past the toes!");
            fade=1;await wait(500);take('socks');await tell('agatha',"There! I finished something! Oh, I feel quite dizzy.");},
          soup:()=>tell('agatha',"Lovely, dear, but I'd get it on the scarf."),bones:()=>tell('agatha',"I could knit him a little jumper."),percy:()=>tell('agatha',"Oh, you poor thing. You must have such a cold neck.",'percy',"Madam, I haven't got ANY neck."),
          feather:()=>tell('agatha',"That won't spin, dear. It's a bird."),socks:()=>tell('agatha',"No, no. You take them away, before I join them up.")}},
    ],
  });
}

/* ---------- the ledge, halfway up the mountain ---------- */
{
  defineRoom('ledge',{
    floor:[114,142],
    solid:[{box:[196,112,34,8],when:()=>!flags().goatFed},{box:[262,112,34,8],when:()=>!!flags().goatFed}],
    entrances:{kitchen:[226,120,-1],default:[18,128]},
    hotspots:[
      {name:'view',box:[0,20,146,70],stand:[120,122],look:["You can see the whole island from up here. That's new. There used to be a bit more fog in the way.","I can see the beach, the bay, and a grey ship waiting to flatten it."]},
      {name:'sign',box:[62,70,48,46],stand:[86,122],look:"'BEWARE OF THE G'. The rest of the sign's been eaten."},
      {name:'crack in the rock',box:[278,12,20,42],stand:[288,122],look:()=>heroSays(flags().fire?"It's steaming! It's a chimney!":"There's a crack in the rock, black with soot. Like a chimney. There's nothing coming out of it.")},
      {name:'iron door',box:[204,54,46,62],stand:[186,124],when:()=>!flags().kitchenOpen,look:()=>heroSays(flags().goatFed?"An iron door in the mountain. 'KITCHEN. STAFF ONLY.' It's as cold as a stone.":"There's an iron door in the mountain. I can't get a proper look at it. There's a goat in the way."),
        open:()=>flags().goatFed?heroSays("It's locked."):butt(),push:()=>flags().goatFed?heroSays("It's iron. I'm not."):butt(),
        use:{key:async()=>{if(!flags().goatFed)return butt();drop('key');Sound.sfx('padlock');await wait(400);flags().kitchenOpen=true;Sound.sfx('creak');await animate('door swings',1300);await tell("It turns. Even the goat looks surprised.");},spade:"I'd blunt it, and then I'd have to tell Mortimer.",knife:"It's a butter knife. That's not a butter door."}},
      {name:'iron door',box:[204,54,46,62],stand:[226,116],exit:'kitchen',when:()=>!!flags().kitchenOpen,look:"The iron door. It's open. I'm staff now."},
      {name:'goat',box:[184,74,48,46],stand:[166,128],face:1,when:()=>!flags().goatFed,look:["A very large goat. It's moulting, and it looks like nobody's ever combed it. I can see why.","It's chewing a corner of the sign. It looks at my apron. It looks at my hat."],
        talk:async()=>{await tell("Good evening.");await say('goat','MEHHH.');await tell("It has a point.");},pick:()=>butt(),push:()=>butt(),
        use:{fork:()=>butt(),sfork:()=>butt(),spade:"I don't want to fight it. I don't want to LOSE to it, either."},
        give:{complaint:()=>feedGoat('complaint'),filled:()=>feedGoat('filled'),tearform:"No! I need that one!",log:"No! That's Wilf's whole life!",biscuit:"It sniffs at the biscuit. It's got higher standards than the parrot.",
          soup:"It looks at the soup. It looks at the bowl. It wants the bowl.",feather:"It sneezes. So do I.",seaweed:"No.",ladle:"It licks the ladle. I'll have to boil that.",percy:()=>tell('percy',"Absolutely NOT.")}},
      {name:'goat',box:[252,74,48,46],stand:[236,128],face:1,when:()=>!!flags().goatFed,look:()=>heroSays(flags().wool?"It looks ten years younger. It's still eating.":"It's eating Form 12-C, one line at a time. Its wool's coming off in handfuls. It needs a good comb."),
        talk:async()=>{await tell("Is it good?");await say('goat','MEHHH.');},
        pick:()=>heroSays(flags().wool?"I've had all the wool it can spare.":"The loose bits are all tangled in. I'd need something to comb them out with. My fingers aren't up to it."),
        use:{sfork:()=>combGoat(),fork:"A bent fork would get stuck in there for good.",knife:"A knife, near a goat with horns like that? I want its wool, not an argument.",ladle:"It's a goat, not a stew. Don't tell it I said that."},
        give:{complaint:"It's still on the first one.",filled:"It's still on the first one."}},
      {name:'path',box:[0,0,14,150],stand:[4,130],exit:'island',look:"The way back down."},
    ],
  });
  async function butt(){await say('goat','MEHHH!');animate('goat butts',420);await wait(200);Sound.sfx('coconut');hero.face=1;await hop(Math.max(40,hero.x-46),128,14,420);await tell(inTurn('butt',["Ow. That's a no.","It didn't even stop chewing.","I'm going to have horn-shaped bruises."]));}
  async function feedGoat(id){
    drop(id);await say('goat','MEHHH!');flags().goatFed=true;await animate('goat moves over',1900);
    await tell("It likes paperwork! Finally, somebody does.","It's moved over. It's reading it before it eats it.");
  }
  async function combGoat(){
    if(flags().wool)return heroSays("There's no more loose wool. There's just goat.");
    flags().wool=true;animate('wool flies',900);take('wool');await tell("One stroke, and half the goat's come off.");await say('goat','MEHHH...');await tell("I think that was a thank you.");
  }
}

/* ---------- the kitchen under the mountain ---------- */
{
  const full=f=>f.pFish&&f.pBottle&&f.pTear&&f.fire;
  defineRoom('kitchen',{
    floor:[118,145],
    solid:[{box:[116,108,120,16]}],
    entrances:{default:[36,126]},
    onEnter:async()=>{const f=flags();if(f.seenKitchen)return;f.seenKitchen=true;
      await tell("It IS as big as a house.",'barnacle',"There she is! And stone COLD! Three hundred years, and he sat down for FIVE MINUTES!",'fennimore',"How did you get up here?",'barnacle',"I walk through walls, lad. It's the only good part. Well? Are you a cook, or aren't you?");},
    hotspots:[
      {name:'way out',box:[14,50,38,68],stand:[36,122],exit:'ledge',when:()=>!flags().showdown,look:"Out to the ledge, and the goat."},
      {name:'recipe on the wall',box:[56,20,60,66],stand:[92,126],look:async()=>{flags().recipe=true;await tell("'Captain Barnacle's Fog Soup. One: the one that got away.'","'Two: a splash of what you've been told not to.'","'Three: a single tear, from somebody who never cries.'","'Light with a flame that never goes out. Serves everybody. Tell nobody.'");}},
      {name:'kitchen rules',box:[254,22,54,46],stand:[262,128],look:()=>{flags().rules=true;return tell("'KITCHEN RULES. One: never say the name. Two: never count the staff. Three: never admit to the soup.'");}},
      {name:'shelf',box:[248,66,64,16],stand:[280,128],look:"Ladles! So many ladles! I could live here."},
      {name:'giant pot',box:[116,30,120,74],stand:[150,130],reach:'up',look:()=>{const f=flags(),n=[f.pFish,f.pBottle,f.pTear].filter(Boolean).length;
          return heroSays(n===3?"Everything's in. It smells of the sea, and of trouble.":n?"There's something in there now. It wants more.":"You could sail in it. There's a black ring three hundred years deep, and nothing else.");},
        useAlone:"I shout into it. It shouts back, later.",
        use:{swordfish:()=>add('swordfish','pFish',"In you go. You can stop getting away now."),donot:()=>add('donot','pBottle',"'DO NOT'. I do. The whole bottle. It says something rude on the way down."),tear:()=>add('tear','pTear',"One tear. It hardly makes a sound."),
          ladle:"I give it a stir. With this ladle, it'll take a week.",flame:"The fire goes UNDER the pot. Even my old head chef knew that. Eventually.",soup:"No. That's how you get coconut fog.",
          percy:()=>tell('percy',"I've been in there once. That's how I got this way."),ledger:"It'd only go soggy."}},
      {name:'fireplace',box:[116,104,120,20],stand:[150,132],reach:'kneel',look:()=>heroSays(flags().fire?"It's burning, but only just. That wood's been waiting thirty years, and it's tired.":"Logs, stacked and ready. They've been ready for thirty years."),
        use:{flame:async()=>{drop('flame');Sound.sfx('launch');flags().fire=true;animate('fire catches',1800);await tell("And... light.");await check();},lantern:"It isn't lit. That's the first thing I'd change about it.",
          ledger:()=>burnLedger(),complaint:"One form won't make much of a fire.",filled:"One form won't make much of a fire.",stick:"No."}},
      {name:'Captain Barnacle',box:[248,54,30,56],stand:[232,130],person:'barnacle',face:1,when:()=>!flags().showdown,look:["The Captain. He's back in his own kitchen, and he's checking the shelf for dust.","He's tapping his foot. It isn't there, but he's tapping it."],
        give:{swordfish:()=>tell('barnacle',"HIM! After all these years! In the pot with him!"),donot:()=>tell('barnacle',"I put that label on myself. DON'T sniff it."),tear:()=>tell('barnacle',"A real one? Well done, lad. Don't drop it.")}},
      {name:'Inspector Grimsby',box:[62,68,24,58],stand:[104,130],person:'grimsby',face:-1,when:()=>!!flags().showdown,look:()=>heroSays(has('ledger')?"She's checking her watch against the sky. She's correcting the sky.":"She's holding out the ledger, and a pen. The pen's on a chain."),
        give:{ledger:()=>tell('grimsby',"Have you finished? Then sign it."),complaint:()=>tell('grimsby',"About me? I'd have to investigate myself. I'd be merciless.")}},
      {name:'Dockmaster Pruitt',box:[38,72,24,52],stand:[104,132],person:'pruitt',face:-1,when:()=>!!flags().showdown,look:"Pruitt. He's staring at the ledger as if it might fall."},
    ],
  });
  async function add(id,flag,line){drop(id);await throwInto(id,'pot');flags()[flag]=true;await wait(300);await tell(line);await check();}
  async function check(){
    const f=flags();if(!full(f)||f.showdown)return;
    await wait(600);await tell("It's simmering. It's actually simmering!",'barnacle',"SIMMERING? That's a puddle with a temperature! It wants a ROARING fire! What else have you got that burns?");
    Sound.sfx('door');await wait(500);f.showdown=true;tune='inspector';animate('they come in',1500);
    if(hero.x<100){hero.x=hero.tx=120;hero.y=hero.ty=130;}hero.face=-1;
    await tell('grimsby',"Good morning.",'fennimore',"It can't be morning. We don't have those.",'grimsby',"You do today. Sunrise is in four minutes. Is that SOUP?",'fennimore',"...No.",
      'grimsby',"Sign here, please. One signature for the whole island. It's all in the ledger. Three hundred years of unpaid tax. The only copy.",'pruitt',"The ONLY copy? You haven't got a DUPLICATE?",'grimsby',"I've never needed one.",'barnacle',"I'm not here. I'm a draught.");
  }
  globalThis.showdownTalk=()=>conversation(()=>[
    ["Couldn't we have one more day?",()=>tell('grimsby',"There's a form for that. It takes two days.")],
    !has('ledger')?["Can I read it before I sign it?",async()=>{take('ledger');await tell('grimsby',"You may. Every page. It's in the regulations, though nobody's ever done it.","I should warn you. It's rather dry.");}]:null,
    ["What if I don't sign?",()=>tell('grimsby',"Then I'll wait. I once waited eleven years for a man in Portugal. He signed.")],
    ["Give me a moment.",null]]);
  async function burnLedger(){
    const f=flags();drop('ledger');await throwInto('ledger','fire');await tell("Oh, dear. It slipped.");
    f.blazing=true;tune='hush';Sound.sfx('launch');await animate('fire roars',900);
    await tell('grimsby',"My LEDGER!",'pruitt',"And no duplicate...",'barnacle',"Now THAT'S a FIRE!");await wait(500);tune='inspector';
    await tell('grimsby',"This changes nothing. I shall write it all down again. Dockmaster! Paper!");
    await ask(of('grimsby',"Question one. What is the name of this island?"),
      [["Barnacle Bay.",of('grimsby',"'Barnacle Bay.' With two Cs?")],["It's on the tip of my tongue.",of('grimsby',"Take your time. I bill by the minute.")],["What island?",null],["Fennimore Island. Named after a hero.",of('grimsby',"'Fennimore Island.' How are you spelling 'hero'?")]]);
    await ask(of('grimsby',"Question two. How many people live here?"),
      [["Nine. Ten, with the parrot.",of('grimsby',"'Ten.' The parrot will need a number.")],["I've honestly never counted.",null],["Just me.",of('grimsby',"'One.' And the man standing next to me?")],["Hundreds! Thousands!",of('grimsby',"'Thousands.' Splendid. I'll send thousands of bills.")]]);
    await ask(of('grimsby',"Question three. What is THAT?"),
      [["Soup.",of('grimsby',"'Soup.' Soup is taxed by the bowl. How many bowls is it?")],["That's my bath.",of('grimsby',"'One bath, with fish.' That's a luxury. Luxuries are taxed twice.")],["That? That's just weather.",null],["The finest soup on the seven seas!",of('grimsby',"'Finest.' Then it's the higher rate.")]]);
    tune='hush';await tell('grimsby',"No name. No population. And... weather.","Dockmaster. You're an official. You'd never lie on a form. Is there an island here?");
    await wait(1800);await tell('pruitt',"...I have checked my files, madam. There's no record of one.");await wait(700);
    tune='';await tell('grimsby',"Then what am I STANDING on?",'pruitt',"That would be a Form 40-A. We're out of Form 40-A.","And you've parked your ship on it without a permit.");
    await wait(500);await theEnd();
  }
  // A question for the record: only one of the answers keeps to the kitchen rules, and the rest are asked again.
  async function ask(question,answers){
    await tell('grimsby',question);
    while(true){
      const [said,reply]=answers[await choose(answers.map(a=>a[0]))];await tell(said);
      if(!reply)break;
      await tell('grimsby',reply,'pruitt',inTurn('ahem',["AHEM. I think the gentleman would like to answer that again.","*cough* Smudged. The ink's smudged. We'll have to ask him again.","Oh, clumsy me. I've dropped the paper in the fire. Once more, please."]));await tell('grimsby',question);
    }
    await tell('grimsby',inTurn('noted',["...I see. I'll leave that one blank.","...I'll leave that one blank as well.","...Right."]));
  }
}
