"use strict";

/* ---------- the new places: simple paintings for now ---------- */

/* ---------- the graveyard, and the founder's tomb ---------- */
{
  const STONE=['#0c0a14','#26222e','#36323e','#4a4652','#63606c','#807d88'];
  const grave=(x,y,w,h)=>{R(x,y-h,w,h,'#4a4652');R(x+1,y-h-1,w-2,1,'#807d88');R(x,y-h,1,h,'#807d88');R(x+w-1,y-h,1,h,'#26222e');R(x+3,y-h+3,w-6,1,'#26222e');R(x+3,y-h+6,w-7,1,'#26222e');};
  defineRoom('graveyard',{
    mood:{shadow:[20,14,60],dark:0.38,light:[196,220,255],bright:0.12},
    floor:[112,145],
    solid:[{box:[122,106,18,4]}],
    entrances:{crypt:[232,118,-1],default:[16,126]},
    draw(now){
      const f=flags();
      nightSky(now,96,['#05041c','#2c28a0']);circ(70,28,11,'#e4e2e8');circ(66,25,2,'#c4c2ca');circ(74,31,1.5,'#c4c2ca');light(70,28,40,'150,180,255',0.18);
      poly('#100e4e',0,84,40,70,90,80,140,62,200,78,260,66,320,80,320,110,0,110);
      grad('#15481e','#04120a',96,150);
      still('graveyard-things',()=>{
        mottle(0,100,W,48,70,'#0e3216',3);mottle(0,104,W,44,30,'#1f6028',9);
        for(let x=0;x<196;x+=9){R(x,78,1,22,'#18141f');R(x-1,77,3,1,'#4a4652');}R(0,82,196,1,'#18141f');R(0,95,196,1,'#18141f');
        for(const [x,y,w,h] of [[34,108,13,15],[60,112,15,18],[88,106,12,13],[160,107,13,16]])grave(x,y,w,h);
        poly('#64492c',10,150,60,128,200,122,262,114,262,122,200,134,120,150);mottle(30,122,220,26,30,'#85653c',5);
        stones(196,34,88,80,STONE,4);poly('#63606c',190,36,240,12,290,36);poly('#4a4652',198,34,240,15,282,34);R(190,34,100,3,'#a19ea8');
        text('B. BARNACLE',240,30,'#e4e2e8');R(212,50,56,64,'#18141f');
      });
      // the tomb's door, shut or open, and the plate on it with a place laid at a table
      if(f.tombOpen){R(216,54,48,60,'#000000');for(let i=0;i<5;i++)R(222+i*3,108-i*7,36-i*6,2,'#36323e');light(240,96,26,'120,160,255',0.3);}
      else{
        R(216,54,48,60,'#4a4652');R(216,54,48,1,'#807d88');R(216,54,1,60,'#807d88');R(239,54,2,60,'#26222e');
        circ(240,80,14,'#63606c');circ(240,80,8,'#4a4652');circ(240,80,7,'#807d88');
        const slot=(filled,paint)=>{paint(filled?'#ffffff':'#0c0a14',filled?'#c4c2ca':'#18141f');};
        slot(f.inFork,(a,b)=>{for(const d of [0,2,4])R(219+d,68,1,6,a);R(219,74,5,1,a);R(221,75,1,16,b);});
        slot(f.inKnife,(a,b)=>{R(258,68,2,12,a);R(258,80,2,11,b);});
        slot(f.inSpoon,(a,b)=>{R(231,58,5,3,a);R(236,59,12,1,b);});
      }
      if(!f.lantern){R(178,74,2,40,'#36190e');R(178,74,10,2,'#4a2412');R(184,76,6,8,'#18141f');R(185,77,4,5,'#4a4652');R(185,75,4,1,'#807d88');}
      else{R(178,74,2,40,'#36190e');R(178,74,10,2,'#4a2412');}
      layer(110,()=>{   // the open grave, still waiting, or Kevin
        if(f.spade){oval(131,109,11,3,'#64492c');oval(130,108,8,2,'#85653c');R(139,100,8,9,'#85653c');R(139,100,8,1,'#c4a468');text('K',143,107,'#24100a');}
        else{oval(131,109,14,4,'#24100a');oval(131,109,12,3,'#000000');}});
      layer(118,()=>{drawPerson('mortimer',112,118,{face:1});if(!f.spade){line(122,84,122,118,'#945224',2);R(119,112,7,7,'#a19ea8');R(119,112,7,1,'#e4e2e8');}});
    },
    atmosphere(now){for(let i=0;i<4;i++)R(drift(now,0.005,i*110,440),110+i*9,70,2,'rgba(150,170,230,0.10)');},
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
            await tell('percy',"Sous-chef Quibble, Captain! Reporting for duty!",'barnacle',"PERCY? You're LATE!");Sound.sfx('creak');flags().tombOpen=true;await wait(700);await tell('mortimer',"Forty years I've been polishing that door. I thought it was a wall.");}}},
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
  const WALL=['#05041c','#100e4e','#181468','#221c84','#2c28a0','#3838bc'];
  defineRoom('crypt',{
    mood:{shadow:[10,30,60],dark:0.42,light:[170,210,255],bright:0.14},
    floor:[112,145],
    solid:[{box:[136,108,84,14]}],
    entrances:{default:[44,120]},
    onEnter:async()=>{if(!flags().metGhost)await meetGhost();},
    draw(now){
      still('crypt-walls',()=>{
        stones(0,0,W,112,WALL,8,1.2);R(0,0,W,10,'#05041c');grad('#181468','#05041c',110,150);
        for(let i=0;i<12;i++)line(160+(i-6)*20,110,160+(i-6)*44,150,'#05041c');R(0,124,W,1,'#05041c');R(0,138,W,1,'#05041c');
        for(let i=0;i<7;i++){R(0,112-i*14,52-i*7,4,'#4650d0');R(0,116-i*14,52-i*7,10,'#221c84');}   // the steps
        for(const x of [96,246]){R(x,30,16,82,'#221c84');R(x,30,2,82,'#4650d0');R(x-3,26,22,5,'#3838bc');R(x-3,107,22,5,'#3838bc');}
        R(120,34,118,3,'#7a401c');for(const [x,h,c] of [[126,9,'#a19ea8'],[140,7,'#807d88'],[158,12,'#ae682e'],[176,8,'#a19ea8'],[196,10,'#807d88'],[214,7,'#ae682e']]){R(x,34-h,11,h,c);R(x,34-h,11,1,'#e4e2e8');}   // pans, on a shelf
      });
      layer(122,()=>{   // the coffin, laid for one
        R(136,100,84,22,'#4a2412');R(136,100,84,3,'#ae682e');R(134,96,88,5,'#945224');R(134,96,88,1,'#ecbc70');R(136,112,84,1,'#24100a');
        oval(166,97,9,2,'#e4e2e8');R(152,95,1,4,'#c4c2ca');R(179,95,1,4,'#c4c2ca');R(196,88,3,8,'#efdcae');R(197,85-Math.floor(now/160)%2,1,3,'#ffcc40');});
      if(!flags().kitchenOpen){const y=100+Math.round(Math.sin(now/700)*2);layer(111,()=>{ctx.globalAlpha=0.75;drawPerson('barnacle',200,y,{face:-1});ctx.globalAlpha=1;});}
      if(flags().tombOpen&&!flags().forkBack)layer(123,()=>{R(204,95,8,1,'#ffffff');R(204,94,1,3,'#ffffff');});
    },
    atmosphere(now){light(198,86,40,'255,190,90',0.3*flicker(now,3));if(!flags().kitchenOpen)light(200,74,40,'140,180,255',0.22);},
    hotspots:[
      {name:'steps',box:[0,20,52,96],stand:[40,116],exit:'graveyard',look:"Back up to the living. Such as they are."},
      {name:'pans',box:[120,18,120,20],stand:[180,128],look:"He was buried with his pans. I'd want the same.",pick:"He'd know. He'd really know."},
      {name:'coffin',box:[134,96,88,26],stand:[164,128],look:"A coffin with a tablecloth on it. He's laid the table for one. For three hundred years.",open:"He's out. He's over there."},
      {name:'silver fork',main:'pick',box:[200,89,15,11],stand:[206,130],when:()=>!flags().forkBack,look:"The fork from the door. It's fallen through to this side. The knife and the spoon must have stuck.",
        pick:async()=>{flags().forkBack=true;take('sfork');if(flags().kitchenOpen)return heroSays("I'll put it somewhere safe.");await tell("May I borrow this?",'barnacle',"Bring it back! And don't bend it!");}},
      {name:'Captain Barnacle',box:[186,44,30,45],stand:[232,130],person:'barnacle',face:-1,when:()=>!flags().kitchenOpen,look:["The ghost of a ship's cook. The hat's in very good condition.","I can see the wall through his apron. It could do with a wash. The apron. And the wall."],
        give:{soup:()=>tell('barnacle',"Coconut and seaweed? ...It went straight through me. Everything does."),ladle:()=>tell('barnacle',"That's a good ladle, that. Look after it."),percy:()=>tell('barnacle',"You've not grown, Percy."),
          sfork:()=>tell('barnacle',"Put it to some use first, lad.")}},
    ],
  });
  async function meetGhost(){
    const f=flags();f.metGhost=true;await wait(400);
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
  function paintGranny(now){
    const f=flags(),up=mouthOpen('granny');
    poly('#7a401c',176,70,196,62,206,92,190,112,172,104);poly('#ae682e',178,72,194,64,200,88,186,104);   // her chest and arm, growing out of the bow
    poly('#1f6028',174,84,200,82,206,96,188,116,170,106);poly('#2e7c32',176,86,190,85,186,108,174,102);
    R(170,40,20,24,'#c47a54');R(168,44,3,14,'#c47a54');R(172,42,10,18,'#de9a70');R(163,50,6,6,'#de9a70');R(163,54,5,3,'#c47a54');   // the face, looking out to sea
    R(170,60,12,8,'#c47a54');R(166,61,6,5,'#de9a70');R(170,46,5,3,'#ffffff');R(170,47,2,2,'#18141f');R(168,43,8,1,'#603016');
    R(174,34,20,14,'#ae2818');R(172,38,24,4,'#d24024');R(188,44,8,22,'#ae2818');R(174,34,16,1,'#ec6630');for(const [x,y] of [[178,37],[186,40],[190,50]])R(x,y,2,2,'#f6da9c');   // a headscarf
    R(165,58,8,f.granny?1+up:1,'#24100a');
    if(!f.granny){R(150,57,17,3,'#e4e2e8');R(150,59,17,1,'#a19ea8');R(173,57,6,3,'#4a4652');}
    circ(182,60,1.5,'#ffcc40');speaksAt('granny',176,30);
  }
  defineRoom('wreck',{
    mood:{shadow:[30,20,90],dark:0.42,light:[255,206,150],bright:0.14},
    floor:[118,145],
    solid:[{box:[190,112,130,10]}],
    entrances:{default:[18,132]},
    draw(now){
      nightSky(now,78,['#0a0834','#642a8c']);
      grad('#221c84','#0c405a',78,118,true);
      for(let i=0;i<30;i++)R((noise(i)*W+now*0.004*(1+noise(i+9)))%W,82+noise(i+40)*32,6+noise(i)*10,1,i%3?'#3838bc':'#6cccca');
      still('wreck-things',()=>{
        poly('#0a0834',0,78,0,52,30,60,64,78);poly('#181468',0,78,0,60,22,66,40,78);
        for(let y=112;y<150;y++)for(let x=0;x<W;x++){const edge=114+5*Math.sin(x/38)+2*Math.sin(x/11);if(y>edge)R(x,y,1,1,y<edge+2?'#85653c':noise(x*3.1+y*17)<0.12?'#85653c':'#a68450');}
        // the bow, seen from the sand, leaning a little
        poly('#4a2412',188,66,320,40,320,122,214,120,196,104);
        for(let i=0;i<8;i++){const y=48+i*9;line(190+i*3,68+i*6.5,320,y,'#24100a');line(191+i*3,69+i*6.5,320,y+1,'#7a401c');}
        poly('#ae682e',186,62,320,34,320,40,186,67);R(236,72,44,11,'#24100a');text('UNDEFEATED',258,80,'#f6da9c');
        poly('#0c0a14',284,96,304,92,308,110,290,112);line(286,98,302,108,'#4a2412',2);
        line(262,44,254,0,'#36190e',4);line(261,44,253,0,'#7a401c');line(228,16,290,4,'#4a2412',2);poly('#63606c',232,17,268,10,262,34,250,28,240,38);poly('#807d88',232,17,250,14,246,28,240,38);
        for(const [x,y,r] of [[210,124,9],[238,126,6],[300,125,11]])boulder(x,y,r,r*0.6,['#0c0a14','#26222e','#36323e','#4a4652','#63606c'],x);
        rock(60,146,12,5,'#26222e','#4a4652','#63606c');
      });
      layer(112,()=>paintGranny(now));
      const fall=during('knife falls');if(fall!==null)layer(140,()=>{const y=60+72*fall*fall;R(154,y,2,10,'#e4e2e8');});
    },
    atmosphere(now){light(40,86,50,'200,120,220',0.10);},
    hotspots:[
      {name:'sea',box:[0,78,150,34],stand:[80,122],look:"It's a quiet little cove. Quiet for a ship that hit it at full speed."},
      {name:'wreck',box:[204,36,116,86],stand:[250,130],look:["Hardtack's ship, the Undefeated. It was defeated by this beach.","'It's strategically retreating,' he told me. Into a cliff, it turns out."],open:"The only way in is a hole, and the only thing in the hole is more hole.",push:"It's not going anywhere. It's made its point."},
      {name:'silver knife',box:[149,54,17,8],stand:[152,130],when:()=>!flags().granny,look:"A silver knife, clamped in her teeth. There's a tiny captain's hat on the handle.",pick:()=>tell('granny',"I'll have your fingersh, boy!")},
      {name:'Granny',box:[162,32,44,82],stand:[148,132],person:'granny',face:1,look:()=>heroSays(flags().granny?"Granny Hardtack. She looks years younger. Decades. She's still oak, though.":"The figurehead. She's an old lady in a headscarf, with a knife in her teeth. She's got Hardtack's nose."),
        give:{polly:async()=>{
            const f=flags();if(f.granny)return pollySays();
            await tell('parrot',"SQUAWK! 'I MISS ME GRANNY!' BOO HOO HOO!",'granny',"That'sh Horatio! That'sh my BOY!",'parrot',"SQUAWK! 'SHE ALWAYS SANG TO ME!' SNIFF!",'granny',"Oh... oh, the great SOFT LUMP!");
            f.granny=true;animate('knife falls',500);await wait(500);Sound.sfx('padlock');take('knife');drop('polly');f.pollyOut=false;
            await tell("She dropped the knife!",'granny',"Keep it! I can TALK again! Twenty years of things to say! Send him here! I'll start with his HAT!");await tell("And there goes Polly. Straight home to the bar.");},
          soup:()=>tell('granny',"I'm made of wood, boy. It'd warp me."),percy:()=>tell('percy',"Beatrix! You haven't aged a day!",'granny',"Pershy Quibble! You've let yourshelf go!"),
          ladle:"I'm not spoon-feeding a boat.",log:()=>tell('granny',"I can't read that! I'm fashing the wrong way!")}},
      {name:'path',box:[0,0,14,150],stand:[4,134],exit:'island',look:"The way back out."},
    ],
  });
}

/* ---------- the top of the lighthouse ---------- */
{
  defineRoom('lighthouse',{
    mood:{shadow:[40,16,70],dark:0.32,light:[255,232,170],bright:0.14},
    floor:[118,145],
    solid:[{box:[130,110,62,12]}],
    entrances:{default:[34,126]},
    draw(now){
      const f=flags(),turn=now/1400;
      nightSky(now,96,['#05041c','#2c28a0']);grad('#181468','#0a0834',78,98,true);
      still('lighthouse-room',()=>{
        for(const x of [0,54,108,206,260,314]){R(x,12,7,88,'#7a401c');R(x,12,2,88,'#c8823c');R(x+6,12,1,88,'#36190e');}
        R(0,0,W,13,'#4a2412');R(0,12,W,1,'#ae682e');R(0,52,W,3,'#7a401c');R(0,52,W,1,'#c8823c');
        planks(0,92,W,24,['#24100a','#4a2412','#603016','#7a401c','#945224'],5);R(0,90,W,3,'#ae682e');R(0,90,W,1,'#ecbc70');
        boards(116,150,'#64492c','#2a1e12','#85653c',160,'#524436');
        R(12,112,34,10,'#0c0a14');R(12,112,34,2,'#807d88');for(let i=0;i<3;i++)R(16+i*3,115+i*2,26-i*6,1,'#4a2412');   // the stairs down
      });
      // the lamp: a great glass drum on a stand, and its beam going round
      const beamAt=Math.cos(turn);
      ctx.globalAlpha=0.35;poly('#fff290',161,50,161,62,161+beamAt*230,84+Math.sin(turn)*6,161+beamAt*230,26+Math.sin(turn)*6);ctx.globalAlpha=1;
      layer(121,()=>{
        R(150,86,22,24,'#36323e');R(150,86,3,24,'#63606c');R(140,108,44,13,'#26222e');R(140,108,44,2,'#807d88');
        R(136,30,50,5,'#807d88');R(136,30,50,1,'#e4e2e8');R(136,80,50,6,'#63606c');R(136,80,50,1,'#c4c2ca');R(156,20,10,10,'#4a4652');
        R(139,35,44,45,'#ffcc40');R(147,35,28,45,'#ffe45c');R(154,35,14,45,'#fffbd0');for(let y=39;y<80;y+=6)R(139,y,44,1,'#dc9e50');
        const fl=Math.floor(now/130)%3;R(158,50-fl,6,16+fl,'#ffffff');R(159,46-fl,3,6,'#fffbd0');
        const open=Math.floor((turn/Math.PI)%2);R(open?139:177,35,6,45,'#a19ea8');
        if(!f.spoon){R(184,60,9,2,'#ffffff');circ(195,61,2.5,'#e4e2e8');}else{line(183,64,196,56,'#c8823c');}
      });
      // the scarf, all over the floor and down the stairs
      layer(117,()=>{let px=236,py=128;for(let i=0;i<92;i++){const x=240-i*2.3,y=129+Math.sin(i/5)*7;R(x,y,4,5,Math.floor(i/3)%2?'#ae2818':'#ffcc40');}});
      layer(126,()=>drawPerson('agatha',252,126,{face:-1}));
      layer(124,()=>{R(246,104,2,22,'#4a2412');R(264,92,3,34,'#4a2412');R(246,112,20,3,'#7a401c');});
    },
    atmosphere(now){light(161,58,90,'255,230,140',0.34*flicker(now,1));},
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
  const ROCK=['#05041c','#18141f','#26222e','#36323e','#4a4652','#63606c','#807d88'];
  defineRoom('ledge',{
    mood:{shadow:[10,18,64],dark:0.36,light:[196,214,255],bright:0.14},
    floor:[114,142],
    solid:[{box:[196,112,34,8],when:()=>!flags().goatFed},{box:[262,112,34,8],when:()=>!!flags().goatFed}],
    entrances:{kitchen:[226,120,-1],default:[18,128]},
    draw(now){
      const f=flags();
      nightSky(now,112,['#05041c','#3838bc']);
      still('ledge-things',()=>{
        poly('#181468',0,112,0,96,40,90,90,100,130,94,150,112);R(30,92,3,2,'#ffcc40');R(70,99,2,1,'#ffcc40');R(76,100,2,1,'#ffac30');   // the island, far below
        for(let y=0;y<116;y++)for(let x=136;x<W;x++){const edge=150+y*-0.1+10*Math.sin(y/13)+5*Math.sin(y/5);if(x<edge)continue;
          const u=x+y*0.6+(smoothNoise(x/7,y/7,80)*2-1)*6,k=u/13-Math.floor(u/13);R(x,y,1,1,ROCK[clamp(Math.round(2.6+(k<0.4?1.5:k<0.6?0:-1.2)+(noise(x*3+y*7)-0.5)*0.9),0,6)]);}
        for(let y=112;y<150;y++)for(let x=0;x<W;x++){const end=140-x*0.02+3*Math.sin(x/17);R(x,y,1,1,y>end+2?ROCK[1]:y>end?ROCK[2]:ROCK[noise(x*2.7+y*31)<0.15?3:y<115?5:4]);}
        R(204,54,46,62,'#0c0a14');R(208,58,38,56,'#4a4652');R(208,58,38,1,'#807d88');R(208,58,1,56,'#807d88');for(const y of [66,102])R(208,y,38,4,'#26222e');
        for(let i=0;i<5;i++){R(211+i*8,67,2,2,'#807d88');R(211+i*8,103,2,2,'#807d88');}R(238,84,4,6,'#0c0a14');text('KITCHEN',227,82,'#c4c2ca');text('STAFF ONLY',227,92,'#a19ea8');
        R(286,20,5,22,'#000000');R(290,34,5,16,'#000000');R(282,16,12,5,'#0c0a14');   // a crack, black with soot
        R(84,92,3,24,'#4a2412');R(64,72,44,18,'#85653c');R(64,72,44,1,'#c4a468');poly('#181468',109,70,96,74,98,80,92,84,96,91,109,91);text('BEWARE',82,80,'#24100a');text('OF THE G',80,88,'#861a10');
      });
      if(f.kitchenOpen){R(208,58,38,56,'#000000');R(208,58,9,56,'#4a4652');R(216,58,1,56,'#807d88');light(228,92,30,f.fire?'255,150,50':'120,140,200',0.3);}
      layer(118,()=>{const x=f.goatFed?282:214;facing(1,0,W,()=>paintGoat(x,119,now,{chewing:!!f.goatFed,combed:!!f.wool}));if(f.goatFed)R(x-33,90,6,5,'#f0f0e8');});
      if(f.done||f.fire)for(let i=0;i<9;i++){const t=(now/2600+i/9)%1;R(286+Math.sin(t*8+i)*4+t*10,20-t*26,4+t*6,2,t<0.5?'#e4e2e8':'#807d88');}
    },
    atmosphere(now){for(let i=0;i<2;i++)R(drift(now,0.008,i*200,440),40+i*34,80,2,'rgba(160,180,235,0.14)');},
    hotspots:[
      {name:'view',box:[0,20,146,70],stand:[120,122],look:["You can see the whole island from up here. That's new. There used to be a bit more fog in the way.","I can see the beach, the bay, and a grey ship waiting to flatten it."]},
      {name:'sign',box:[62,70,48,46],stand:[86,122],look:"'BEWARE OF THE G'. The rest of the sign's been eaten."},
      {name:'crack in the rock',box:[278,12,20,42],stand:[288,122],look:()=>heroSays(flags().fire?"It's steaming! It's a chimney!":"There's a crack in the rock, black with soot. Like a chimney. There's nothing coming out of it.")},
      {name:'iron door',box:[204,54,46,62],stand:[186,124],when:()=>!flags().kitchenOpen,look:()=>heroSays(flags().goatFed?"An iron door in the mountain. 'KITCHEN. STAFF ONLY.' It's as cold as a stone.":"There's an iron door in the mountain. I can't get a proper look at it. There's a goat in the way."),
        open:()=>flags().goatFed?heroSays("It's locked."):butt(),push:()=>flags().goatFed?heroSays("It's iron. I'm not."):butt(),
        use:{key:async()=>{if(!flags().goatFed)return butt();drop('key');flags().kitchenOpen=true;Sound.sfx('padlock');await wait(300);Sound.sfx('creak');await tell("It turns. Even the goat looks surprised.");},spade:"I'd blunt it, and then I'd have to tell Mortimer.",knife:"It's a butter knife. That's not a butter door."}},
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
  async function butt(){await say('goat','MEHHH!');Sound.sfx('coconut');hero.face=1;await hop(Math.max(40,hero.x-46),128,14,420);await tell(inTurn('butt',["Ow. That's a no.","It didn't even stop chewing.","I'm going to have horn-shaped bruises."]));}
  async function feedGoat(id){
    drop(id);flags().goatFed=true;fade=0.6;await say('goat','MEHHH!');
    await tell("It likes paperwork! Finally, somebody does.","It's moved over. It's reading it before it eats it.");
  }
  async function combGoat(){
    if(flags().wool)return heroSays("There's no more loose wool. There's just goat.");
    flags().wool=true;take('wool');await tell("One stroke, and half the goat's come off.");await say('goat','MEHHH...');await tell("I think that was a thank you.");
  }
}

/* ---------- the kitchen under the mountain ---------- */
{
  const CAVE=['#0c0a14','#18141f','#26222e','#36323e','#4a4652','#63606c'];
  const full=f=>f.pFish&&f.pBottle&&f.pTear&&f.fire;
  const blaze=(x0,x1,y,tall,now)=>{for(let x=x0;x<x1;x+=3){const h=tall*(0.5+noise(x*7+Math.floor(now/110))*0.8);for(let v=0;v<h;v++){const t=v/h;R(x-(t<0.5?1:0),y-v,t<0.5?3:1,1,t<0.25?'#fff290':t<0.55?'#ffac30':t<0.8?'#ff8a28':'#d24024');}}};
  defineRoom('kitchen',{
    mood:{shadow:[50,14,30],dark:0.38,light:[255,214,150],bright:0.16},
    floor:[118,145],
    solid:[{box:[116,108,120,16]}],
    entrances:{default:[36,126]},
    onEnter:async()=>{const f=flags();if(f.seenKitchen)return;f.seenKitchen=true;
      await tell("It IS as big as a house.",'barnacle',"There she is! And stone COLD! Three hundred years, and he sat down for FIVE MINUTES!",'fennimore',"How did you get up here?",'barnacle',"I walk through walls, lad. It's the only good part. Well? Are you a cook, or aren't you?");},
    draw(now){
      const f=flags();
      still('kitchen-cave',()=>{
        for(let y=0;y<120;y++)for(let x=0;x<W;x++){const v=smoothNoise(x/22,y/14,5)+smoothNoise(x/8,y/6,9)*0.4;R(x,y,1,1,CAVE[clamp(Math.floor(v*3.6+(y>100?1:0)),0,5)]);}
        for(let i=0;i<16;i++){const x=i*21+noise(i)*12,h=6+noise(i+20)*20;poly('#18141f',x,0,x+10,0,x+5,h);line(x+2,0,x+5,h-1,'#4a4652');}
        boards(118,150,'#4a4652','#18141f','#63606c',160,'#36323e');
        R(18,54,32,64,'#0c0a14');R(20,56,28,62,'#181468');R(20,56,28,1,'#4650d0');for(const [x,y] of [[26,64],[40,70],[33,82]])R(x,y,1,1,'#c4c2ca');R(16,52,36,3,'#807d88');   // the door, out to the night
        R(58,22,56,62,'#85653c');R(58,22,56,1,'#c4a468');R(58,83,56,1,'#4a2412');text('FOG SOUP',86,32,'#861a10');for(let i=0;i<4;i++){R(62,40+i*10,4,4,'#ae2818');R(69,40+i*10,38-i*5,1,'#24100a');R(69,43+i*10,30+i*2,1,'#24100a');}
        R(256,24,50,42,'#64492c');R(256,24,50,1,'#a68450');text('RULES',281,33,'#f6da9c');for(let i=0;i<3;i++){R(260,40+i*8,3,3,'#ffcc40');R(266,41+i*8,34-i*6,1,'#f6da9c');}
        R(250,78,60,3,'#7a401c');for(const [x,h,c] of [[254,8,'#ae682e'],[266,11,'#807d88'],[280,7,'#a19ea8'],[292,10,'#ae682e']]){R(x,78-h,10,h,c);R(x,78-h,10,1,'#e4e2e8');}
      });
      layer(123,()=>{   // the pot: iron, and far too big, over a pit of logs
        const roar=f.blazing;
        for(let v=0;v<74;v++){const w=Math.round(60*Math.sqrt(Math.max(0,1-((v-28)/48)**2)));const y=38+v;R(176-w,y,w*2,1,'#18141f');R(176-w+3,y,w*2-12,1,'#26222e');if(v>4&&v<44)R(176-w+8,y,v<10||v>36?6:12,1,'#36323e');if(v>8&&v<28)R(176-w+12,y,3,1,'#63606c');if(f.fire&&v>58)R(176-w+6,y,w*2-12,1,v>66?'#ae2818':'#5e100a');}
        oval(176,38,60,8,'#4a4652');oval(176,37,57,6,'#0c0a14');
        if(f.pFish||f.pBottle||f.pTear||f.fire){oval(176,39,54,4,f.fire?'#a68450':'#64492c');if(f.pFish)R(150+Math.floor(now/900)%3,33,34,2,'#c4c2ca');}
        for(const x of [112,232]){R(x,58,8,3,'#63606c');R(x,58,2,12,'#4a4652');R(x+6,58,2,12,'#4a4652');}
        for(let i=0;i<9;i++)line(122+i*12,122,136+i*10,112,i%2?'#603016':'#4a2412',4);
        if(f.fire)blaze(124,232,122,roar?52:16,now);
        for(const x of [116,140,206,230])rock(x,122,9,5,'#26222e','#4a4652','#63606c');
      });
      if(f.fire)for(let i=0;i<(f.blazing?34:10);i++){const t=(now/(f.blazing?1500:3200)+noise(i))%1;R(130+noise(i*3)*92+Math.sin(t*7+i)*6,34-t*36,f.blazing?14:7,3,t<0.5?'#c4c2ca':'#807d88');}
      if(!f.showdown){const y=112+Math.round(Math.sin(now/700)*2);layer(117,()=>{ctx.globalAlpha=0.75;drawPerson('barnacle',262,y,{face:-1});ctx.globalAlpha=1;});}
      else{speaksAt('barnacle',281,16);layer(127,()=>drawPerson('grimsby',74,127,{face:1}));layer(124,()=>{const x=50;drawPerson('pruitt',x,122,{face:1});R(x-7,106,14,18,'#26222e');});}
    },
    atmosphere(now){const f=flags();if(f.fire)light(176,110,f.blazing?190:80,'255,150,50',(f.blazing?0.5:0.3)*flicker(now,2));if(!f.showdown)light(262,86,36,'140,180,255',0.2);},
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
        use:{flame:async()=>{drop('flame');flags().fire=true;Sound.sfx('launch');await tell("And... light.");await check();},lantern:"It isn't lit. That's the first thing I'd change about it.",
          ledger:()=>burnLedger(),complaint:"One form won't make much of a fire.",filled:"One form won't make much of a fire.",stick:"No."}},
      {name:'Captain Barnacle',box:[248,54,30,56],stand:[232,130],person:'barnacle',face:1,when:()=>!flags().showdown,look:["The Captain. He's back in his own kitchen, and he's checking the shelf for dust.","He's tapping his foot. It isn't there, but he's tapping it."],
        give:{swordfish:()=>tell('barnacle',"HIM! After all these years! In the pot with him!"),donot:()=>tell('barnacle',"I put that label on myself. DON'T sniff it."),tear:()=>tell('barnacle',"A real one? Well done, lad. Don't drop it.")}},
      {name:'Inspector Grimsby',box:[62,68,24,58],stand:[104,130],person:'grimsby',face:-1,when:()=>!!flags().showdown,look:()=>heroSays(has('ledger')?"She's checking her watch against the sky. She's correcting the sky.":"She's holding out the ledger, and a pen. The pen's on a chain."),
        give:{ledger:()=>tell('grimsby',"Have you finished? Then sign it."),complaint:()=>tell('grimsby',"About me? I'd have to investigate myself. I'd be merciless.")}},
      {name:'Dockmaster Pruitt',box:[38,72,24,52],stand:[104,132],person:'pruitt',face:-1,when:()=>!!flags().showdown,look:"Pruitt. He's staring at the ledger as if it might fall."},
    ],
  });
  async function add(id,flag,line){drop(id);flags()[flag]=true;Sound.sfx('splash');await tell(line);await check();}
  async function check(){
    const f=flags();if(!full(f)||f.showdown)return;
    await wait(600);await tell("It's simmering. It's actually simmering!",'barnacle',"SIMMERING? That's a puddle with a temperature! It wants a ROARING fire! What else have you got that burns?");
    Sound.sfx('door');await wait(500);f.showdown=true;tune='inspector';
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
    const f=flags();drop('ledger');Sound.sfx('splash');await tell("Oh, dear. It slipped.");
    f.blazing=true;tune='hush';Sound.sfx('launch');await wait(900);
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
