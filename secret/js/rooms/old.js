"use strict";

/* ---------- the places from the first game, with what's new in them ----------
   Their paintings come from ../js/game/rooms; what's painted here goes over those. */
function paintOver(id,extra,air){
  const {draw,atmosphere}=ROOMS[id];
  defineRoom(id,{draw(now){draw(now);extra(now);},atmosphere(now){atmosphere(now);air?.(now);}});
}
const nut=(x,y)=>{circ(x,y,3.5,'#4a2412');R(x-2,y-2,2,1,'#c8823c');R(x+1,y,1,1,'#140806');};
const crate=(x,y,w,h,label)=>{R(x,y-h,w,h,'#7a401c');for(let k=y-h;k<y;k+=4)R(x,k,w,1,'#36190e');R(x,y-h,w,1,'#c8823c');R(x,y-h,1,h,'#945224');R(x+w-1,y-h,1,h,'#24100a');if(label)text(label,x+w/2,y-h/2+3,'#f6da9c');};

/* ---------- the beach: his kitchen, such as it is ---------- */
paintOver('beach',now=>{
  if(dawn)paintDawn(now);
  if(voyage==='home')return;
  layer(131,()=>paintPot(now));
  layer(129,()=>{   // the table by the pot, the sign on it, and the bones hung up for stock
    R(150,113,24,3,'#ae682e');R(150,113,24,1,'#ecbc70');R(152,116,2,13,'#603016');R(170,116,2,13,'#603016');
    R(154,101,17,10,'#85653c');R(154,101,17,1,'#c4a468');R(162,111,1,2,'#4a2412');text('SOUP',163,109,'#24100a');
  });
  if(!flags().bones)layer(130,()=>{R(153,112,10,1,'#e4e2e8');for(let i=0;i<4;i++)R(154+i*2,110,1,5,'#c4c2ca');R(161,110,4,4,'#e4e2e8');R(163,111,1,1,'#18141f');});
  layer(128,()=>{drawPerson('sailor',190,128,{face:-1});if(!flags().log)wilfsLog(181,128);else Screen.unlit(()=>{line(186,99,181,103,'#c4c2ca',3);halfCoconut(179,101);});});
  layer(130,()=>{paintCrab(212,131,{left:[0,3+Math.floor(now/500)%2]});halfCoconut(206,114);});
  if(!flags().nut)layer(137,()=>nut(233,135));
});
defineRoom('beach',{
  floor:[98,145],
  solid:[{box:[-10,90,112,31],when:()=>voyage==='ashore'},{box:[107,124,40,8]},{box:[150,126,24,4]},{box:[183,125,16,4]},{box:[203,127,18,5]},
    {box:[237,130,33,4]},{box:[229,131,9,5],when:()=>!flags().nut},{box:[286,131,34,2]}],
  entrances:{default:[288,126,-1]},
  hotspots:[
    {name:'sea',box:[0,58,172,36],stand:[110,100],look:["You can see the reef from here. You could never see the reef. The fog used to start at my toes.","The fog's in rags. It looks like something left on the stove too long."],talk:"'Still there?' Still there. More of it than usual, too."},
    {name:'jungle path',box:[186,64,34,34],stand:[204,99],exit:'island',look:"The path inland."},
    {name:'palm tree',reach:false,box:[240,28,40,112],stand:[234,139],look:["We've been through a lot together, that palm tree and my foot.","It dropped one all by itself. It's getting old. Or generous."],push:"No more coconuts. It's done its share."},
    {name:'dinghy',box:[14,98,88,24],stand:[96,126],look:["My dinghy. I went back for soup. I'd do it again.","The cork's still in. I check every morning."],
      push:"I'm not leaving. I've got a queue.",useAlone:"Row away, and leave them all to a warehouse? No."},
    {name:'pot of soup',main:'use',box:[108,103,37,29],stand:[126,136],look:["Coconut and seaweed. It's been coconut and seaweed for forty-one days.","Nobody's complained. I think they've forgotten there are other foods."],
      pick:"It's hot, it's heavy, and it's spoken for.",useAlone:"I'd need something to put it in. The crab's got the last bowl.",
      use:{ladle:()=>has('bowl')?fillBowl():heroSays("I give it a good stir. I've nothing to serve it in, though. The crab's got the last bowl."),
        bowl:fillBowl,coconut:"It's got plenty of coconut in it already.",percy:()=>tell('percy',"Don't you DARE.")}},
    {name:'table',box:[150,100,24,30],stand:[162,134],look:"My restaurant. It seats nobody. The sign says SOUP. That's the whole menu, and most of the furniture."},
    {name:'fish bones',main:'pick',box:[151,107,16,9],stand:[160,134],when:()=>!flags().bones,look:"Fish bones, from the harbour. I was going to make a stock, but I've got used to his face.",
      pick:async()=>{flags().bones=true;take('bones');await tell("Come along, then.");}},
    {name:'Wilf',box:[176,72,24,56],stand:[172,136],person:'sailor',face:1,look:()=>heroSays(flags().log?"Wilf, with both hands round a bowl. I've never seen anybody so happy about seaweed.":"Wilf, our lookout. He's holding his logbook in both arms, like a baby."),
      give:{soup:async()=>{
          drop('soup');await tell("Soup's up, Wilf.",'sailor',"Finally! But... I'll need my hands for that.","Here. Hold this. Don't drop it. It's got everything I've ever seen in it.");
          flags().log=true;take('log');await tell('sailor',"Oh, that's lovely. It tastes of being warm.");},
        bowl:()=>tell('sailor',"That's empty, chef. I know I'm not clever, but I do know soup."),
        spoon:()=>tell('sailor',"Too posh for me, chef."),ladle:()=>tell('sailor',"I'm not trained for that."),
        log:()=>tell('sailor',"You hang on to it, chef. I've got soup.")}},
    {name:'crab',box:[202,108,22,24],stand:[226,139],look:["The crab. It comes every night, brings its own bowl and never says thank you.","It's got half a coconut for a bowl. The last bowl on the beach."],
      talk:"'More soup?' It clacks once. That's crab for 'when I'm ready'.",pick:"I've still got all my fingers. I'd like to keep it that way.",give:{bones:"The crab goes pale. I'd forgotten. They knew each other."}},
    {name:'coconut',main:'pick',box:[228,130,11,10],stand:[225,141],when:()=>!flags().nut,look:"A fresh coconut. This one missed my foot.",pick:async()=>{flags().nut=true;take('coconut');await tell("Hello again.");}},
    {name:'path to the docks',box:[296,0,24,150],stand:[314,128],exit:'island',look:"The way to everywhere else."},
  ],
});
async function fillBowl(){
  if(!has('bowl'))return heroSays("I'd need a bowl.");
  drop('bowl');take('soup');await tell("One bowl of the usual.");
}

/* ---------- the dock, and the inspector's desk on it ---------- */
paintOver('dock',now=>{
  const f=flags();if(!state)return;
  if(!f.showdown&&!state.away){
    layer(107,()=>drawPerson('grimsby',129,109,{face:-1}));
    layer(110,()=>{
      // her folding desk: papers squared off, an inkwell, a lamp, and a stamp that never rests for long
      R(111,97,34,3,'#ae682e');R(111,97,34,1,'#ecbc70');R(111,99,34,1,'#603016');planks(113,100,30,9,WOOD.slice(1,6),3,true);R(113,100,30,1,'#24100a');R(127,102,4,2,'#dc9e50');
      for(let i=0;i<7;i++)R(114+(i%2),96-i,9,1,i%2?'#c4c2ca':'#ffffff');R(125,94,3,3,'#26222e');R(125,94,3,1,'#4a4652');line(127,94,130,88,'#e4e2e8');
      R(139,90,4,6,'#ffe45c');R(140,91,2,4,'#ffffff');R(138,88,6,2,'#36323e');R(138,96,6,1,'#36323e');R(140,86,2,2,'#36323e');
      const t=now%5200,down=t<900&&Math.floor(t/150)%2;R(132,down?92:88,3,4,'#603016');R(131,down?95:91,5,2,'#861a10');R(131,96,6,1,'#ffffff');});
  }
  if(!state.away)layer(112,()=>{crate(149,111,18,13,'FORM');for(let i=0;i<4;i++){R(150+i*4,96-i%2,5,4,'#f0f0e8');R(150+i*4,96-i%2,5,1,'#ffffff');R(151+i*4,98-i%2,3,1,'#a19ea8');}R(170,111,6,1,'#f0f0e8');R(172,112,3,1,'#c4c2ca');});
  if(f.audit&&!f.reunited)layer(120,()=>{   // Quibble, thrown out with his suitcase, looking for a receipt
    shadow(74,120,13,0.35);planks(63,109,20,11,WOOD.slice(2,7),4,true);R(63,109,20,1,'#dc9e50');R(70,106,6,3,'#36190e');R(71,107,4,2,'#000000');for(const x of [66,78])R(x,112,2,3,'#dc9e50');
    for(const [x,y] of [[60,119],[66,122],[86,121]]){R(x,y,4,1,'#f0f0e8');}
    drawPerson('quibble',92,119,{face:now%7000<2600?-1:1});});
  if(f.crying)for(let i=0;i<7;i++){   // Pruitt, thirty years of it, over his counter and down the wall
    const t=(now/900+i/7)%1,x=[252,254,258,253,257,251,255][i],y=71+t*t*34;R(x,y,1,2,'#cce0fc');if(t>0.85){R(x-2,103,1,1,'#a0bcf4');R(x+2,102,1,1,'#a0bcf4');}}
  if(f.crying)layer(103,()=>{oval(256,104,16+Math.sin(now/600),2,'#4650d0');oval(254,103.6,9,1,'#a0bcf4');});
});
defineRoom('dock',{
  floor:[104,126],
  solid:[{box:[195,100,21,6]},{box:[112,103,54,8]},{box:[72,113,22,6],when:()=>flags().audit&&!flags().reunited}],
  entrances:{tavern:[57,106],shop:[172,113],default:[24,116]},
  hotspots:[
    {name:'water',reach:false,box:[0,128,320,22],stand:[150,126],look:["Dark harbour water. I've had my dinner, my boot and half my cutlery out of there.","No more fishing. I've handed in my rod."]},
    {name:'Rusty Anchor tavern',box:[42,43,30,59],stand:[57,106],exit:'tavern',look:"The Rusty Anchor. Still standing. Mostly out of habit."},
    {name:'Quibble\'s Curios',box:[158,68,24,34],stand:[172,113],exit:'shop',look:()=>heroSays(flags().audit&&!flags().reunited?"There's a notice on the door. 'Closed, pending receipts.' She's left it open to let the smell out.":"Quibble's Curios. 'Absolutely No Refunds.' He's underlined it again.")},
    {name:'crate of forms',main:'look',box:[148,92,20,19],stand:[158,116],look:async()=>{await tell("A crate of blank forms. Mostly complaints.");if(!state.seen.crate){state.seen.crate=1;await aboutCrate();}},
      pick:async()=>{if(has('complaint'))return heroSays("I've already got a Form 12-C. One grudge at a time.");
        if(!state.seen.crate){state.seen.crate=1;await aboutCrate();}
        take('complaint');await tell("Form 12-C. I feel powerful.");}},
    {name:'Inspector Grimsby',box:[118,50,22,48],stand:[112,117],person:'grimsby',face:1,
      look:["She's got a black coat, a hard bun and a soft spot for nothing.","She just measured the dock. She didn't seem impressed.","She's eating a dry cracker. She's taken the salt off it."],
      give:{filled:submit,complaint:()=>tell('grimsby',"It's blank. Being upset in general is a different form."),soup:()=>tell('grimsby',"What is it? No. Is it TAXED?"),
        percy:()=>tell('percy',"Not her! I'll be deducted!"),ladle:()=>tell('grimsby',"A tool of the trade. That's taxable."),spoon:()=>tell('grimsby',"Silver? Undeclared silver? Put it away before I see it. I'm on my break."),
        knife:()=>tell('grimsby',"Threatening an official is a form. You'd have to queue."),bones:()=>tell('grimsby',"Is that a bribe, or a meal?"),polly:()=>tell('parrot',"SQUAWK! TAX! TAX! SQUAWK!")}},
    {name:'Dockmaster Pruitt',box:[228,52,62,50],stand:[226,114],person:'pruitt',face:1,
      look:()=>heroSays(flags().crying?"He's crying like a leaky boat. He's never looked happier.":inTurn('dock/pruitt/look',["Pruitt. He's trying to look busy. He's stamping the same envelope over and over.","He keeps glancing at the inspector's stamps. She's got one that folds."])),
      pick:()=>heroSays(flags().crying&&!flags().tear?"I try to catch one in my hand. It runs out between my fingers.":"He's bolted in, I think. Spiritually."),
      give:{tearform:async()=>{
          drop('tearform');await tell('pruitt',"Is that... a 31-T? 'Permission to Shed Tears'? With my NAME on it?");await stamp();flags().crying=true;
          await tell('pruitt',"*sob* Oh! Oh, there it goes! *sob* Oh, that's MARVELLOUS!");},
        ladle:catchTear,filled:()=>tell('pruitt',"A 12-C! I can't take it. It has to go to an inspector. May I hold it for a second, though?"),
        complaint:()=>tell('pruitt',"Is that... a real one? The PAPER! Feel the paper!"),
        percy:()=>tell('percy',"Good evening.",'pruitt',"A talking head. I'll need to see some identification. Or some shoulders."),
        soup:()=>tell('pruitt',"I never eat on duty. I've been on duty since 1698.")}},
    {name:'Mr Quibble',box:[70,70,26,50],stand:[104,120],person:'quibble',face:-1,when:()=>flags().audit&&!flags().reunited,look:"Quibble, sitting on a suitcase. I feel a bit bad. Then I remember the biscuits.",
      give:{percy:reunion,filled:()=>tell('quibble',"What's that? Is that a FORM? Take it away!"),biscuit:()=>tell('quibble',"That looks familiar.")}},
    {name:'barrel',box:[196,88,16,20],stand:[190,112],look:["A barrel of pickled squid. It used to be salted fish. I didn't think it could get worse.","They're swimming in their own ink. As a cook, I'm appalled. As a colour, it's lovely."],
      use:{feather:()=>{drop('feather');take('quill');return tell("I dip the feather in the ink. One of the squid winks at me.");},quill:"It's got plenty of ink on it.",ladle:"No. Nobody ordered squid.",bowl:"No. Nobody ordered squid."},
      open:"It's open. That's the trouble with it.",pick:"I'd never get the smell out of my apron."},
    {name:'seagull',box:[300,52,20,22],stand:[286,116],look:["The same seagull. The same look.","It's the only one here who isn't worried. That worries me."],
      talk:async()=>{await tell("Any news?");Sound.sfx('skraw');await say('seagull','SKRAW!');await tell("...Fair enough.");}},
    {name:'path to the beach',box:[0,0,14,150],stand:[4,114],exit:'island',look:"The way back out."},
  ],
});
// Pruitt brings his stamp down, with feeling (as in ../js/game/rooms/dock/room.js).
async function stamp(){const done=animate('stamp',900);await wait(400);Sound.sfx('stamp');await done;}
async function catchTear(){
  if(!flags().crying)return heroSays("He's not leaking. Not yet.");
  if(flags().tear)return heroSays("One was enough. He's got hundreds more. Good for him.");
  flags().tear=true;take('tear');await tell("Hold still, Pruitt.",'pruitt',"Take it! Take as many as you like! I've got YEARS of them!");
}
// She deals with every complaint at once.
async function submit(){
  const about=flags().about;drop('filled');
  if(about==='hardtack')return tell('grimsby',"'Too loud.' I heard him from the ship. He'll be getting a letter. In capitals.");
  if(about==='pruitt')return tell('grimsby',"'Too many rubber stamps.' There's no such thing. Rejected.",'pruitt',"Thank you, Inspector!");
  if(about==='soup')return tell('grimsby',"'It's always the same soup.' ...You're the cook. You're complaining about yourself.",'fennimore',"Somebody has to.",'grimsby',"Upheld. You're fined one doubloon.");
  if(flags().audit)return tell('grimsby',"Mr Quibble has been dealt with. You may complain about somebody else.");
  await tell('grimsby',"'Never gives receipts.' ...Never? Not ONE?","Dockmaster. Hold my tea.");
  const [x,y]=[hero.x,hero.y];
  state.away=true;await lookIn('shop');
  await tell('grimsby',"Mr Quibble? Your books, please.",'quibble',"Books? My good lady, I've only the one, and it's about ducks.",'grimsby',"Your ACCOUNTS, Mr Quibble.",'quibble',"...Ah.");
  await wait(400);flags().audit=true;delete state.away;putHero('dock',x,y,1);await wait(500);
  await tell('grimsby',"The shop is closed until he's found thirty years of receipts. I've left the door open. The smell was a health matter.",'quibble',"Thirty YEARS? I gave up receipts for my HEALTH!");
}
// Percy and his nephew have a word.
async function reunion(){
  const f=flags();
  if(!f.metGhost)return tell('percy',"Not yet, chef. I report to the Captain first. Then I'll talk to the boy.");
  await tell('percy',"Hello, Quentin.",'quibble',"...Uncle PERCY? You can TALK?",'percy',"I could always talk. You never let me get a word in.",'quibble',"Eleven thousand good nights! And not one answer!",'percy',"Good night, Quentin. There. That's one.");
  await tell('quibble',"*sniff* Chef, you've given me back my uncle. Take anything you like from the shop. On the house. ...Oh, that hurt to say.",'percy',"Go on, chef. The Captain'll look after you. I'm going home.");
  drop('percy');f.reunited=true;f.percy=false;
}

/* ---------- the tavern ---------- */
paintOver('tavern',now=>{
  const f=flags();
  paintHardtack(now);
  if(!f.fork){line(40,45,47,38,'#c4c2ca');line(41,45,48,38,'#a19ea8');for(const d of [-2,0,2])line(40+d*0.7,46+d*0.7,37+d*0.7,49+d*0.7,'#e4e2e8');}
  if(!f.feather){line(160,113,168,110,'#2e7c32',2);line(160,113,167,110,'#a4d458');R(158,114,2,1,'#c4c2ca');}
});
defineRoom('tavern',{
  floor:[114,145],
  solid:[{box:[29,104,73,18]},{box:[101,115,24,8],when:()=>flags().hardUp||flags().closed},{box:[58,124,26,6],when:()=>flags().hardUp}],
  entrances:{default:[133,118,-1]},
  onEnter:async()=>{flags().hardUp=false;},
  hotspots:[
    {name:'door',box:[116,44,34,64],stand:[140,116],exit:'dock',look:"The way out to the dock."},
    {name:'dartboard',box:[30,35,22,22],stand:[44,128],look:"A dartboard, with that drawing of Hardtack still on it. The artist has added a skirt."},
    {name:'bent fork',main:'pick',box:[34,35,17,17],stand:[44,128],when:()=>!flags().fork,look:"It's the bent fork I fished out of the harbour. It's holding up the drawing of Hardtack.",
      pick:async()=>{flags().fork=true;take('fork');await tell('molly',"Take it, love. It's been in this bar since the founder's day. It was straight once. So was I.");}},
    {name:'shelf of bottles',box:[212,26,104,38],stand:[240,116],look:["Grog, more grog, and that one bottle marked 'DO NOT'. It's still bubbling.","'DO NOT'. It doesn't say what. That's how it gets you."],
      pick:async()=>{const f=flags();
        if(!f.closed)return tell('molly',"Hands off the merchandise, sweetheart.");
        if(f.donot)return heroSays("I've got the only one worth stealing. Borrowing.");
        if(!f.recipe)return heroSays("I don't need any grog. Nobody does, really.");
        f.donot=true;take('donot');await tell("It says 'DO NOT'. It doesn't say 'DO NOT TAKE'.");}},
    {name:'bar counter',box:[203,86,117,26],stand:[240,116],look:"It's still sticky. I think it's stickier. I think it's winning."},
    {name:'Molly',box:[253,56,24,34],stand:[242,116],person:'molly',face:1,when:()=>!flags().closed,look:["Molly. She's watering down the grog with more grog.","The world's ending, and she's still polishing the same tankard."],
      give:{soup:()=>tell('molly',"No offence, love, but I've had it forty nights running. I dream in seaweed."),fork:()=>tell('molly',"You keep it, love. I never could get it straight. You'd need a carthorse to sit on it."),
        percy:()=>tell('percy',"Evening, madam.",'molly',"You'll have to drink up quick, my love. It'll go straight through you."),polly:()=>tell('molly',"You hang on to her for now, love. It's lovely and quiet."),biscuit:()=>tell('molly',"That's bird food, that is.")}},
    {name:'parrot',box:[164,38,20,24],stand:[168,116],person:'parrot',face:1,when:()=>!flags().pollyOut,look:["Polly. She's got her head on one side. She's listening to everything.","She's looking at my pockets. She always looks at my pockets."],
      talk:()=>tavernPolly(),pick:()=>tell('parrot',"SQUAWK! CRACKER FIRST! CRACKER FIRST!"),
      give:{biscuit:async()=>{drop('biscuit');await Promise.all([animate('parrot eats',2600),tell('parrot',"SQUAWK! CRUNCH CRUNCH CRUNCH!")]);
        if(flags().granny)return tell('parrot',"SQUAWK! GOOD COOK! GOOD COOK!");
        flags().pollyOut=true;take('polly');await tell('parrot',"SQUAWK! GOOD COOK! GOOD COOK!",'molly',"Well, look at that. She likes you. Bring her back before closing, love.");}}},
    {name:'green feather',main:'pick',box:[156,107,15,9],stand:[150,118],when:()=>!flags().feather,look:"One of Polly's feathers, under her perch.",pick:async()=>{flags().feather=true;take('feather');await tell("She won't miss it. She's got plenty more.");}},
    {name:'chair',box:[98,76,28,47],stand:[137,126],face:-1,reach:'reach',when:()=>flags().hardUp,look:"Hardtack's chair. The seat's worn as flat as a pancake. That's what thirty years of Hardtack does to a thing.",pick:"It's heavy. And it's warm.",
      push:"If I hide it, he'll only sit on somebody.",useAlone:"It's still warm. No, thank you.",
      use:{fork:async()=>{drop('fork');forkUp=true;await wait(500);await tell("Captain, you must be exhausted. Do sit down.",'hardtack',"I AM a bit puffed. It was a very big serpent.");
        await hardtackBitten();take('sfork');await tell('hardtack',"That chair BIT me!",'fennimore',"Straight as an arrow. Thank you, Captain.");await hardtackBack();},
        bones:"Poor thing's flat enough already.",sfork:"It's as straight as it's going to get.",percy:()=>tell('percy',"I've been shrunk once already!")}},
    {name:'Captain Hardtack',box:[57,64,30,42],stand:[112,130],person:'hardtack',face:-1,when:()=>!flags().hardUp&&!flags().closed,look:["Captain Hardtack. He's telling the wall how he nearly won.","You could park a cart under that hat. He sits like a sack of anchors."],
      give:hardtackGifts()},
    {name:'Captain Hardtack',box:[55,72,32,58],stand:[98,133],person:'hardtack',face:-1,when:()=>!!flags().hardUp,look:"He's on his feet, wrestling the air. The air's putting up a good fight.",give:hardtackGifts()},
    {name:'Captain Hardtack',box:[64,106,64,24],stand:[112,134],face:-1,when:()=>!!flags().closed,look:"He's flat on his back, sucking his thumb. I'll never be able to unsee that.",talk:()=>tell('hardtack',"...night night... zzz..."),pick:"I'd need a crane.",push:"He'll keep."},
    {name:'table',box:[30,99,70,22],stand:[112,130],look:"Somebody's carved 'HARDTACK IS THE BEST'. Under that, somebody's carved 'AT LOSING TO COOKS'."},
  ],
});
function hardtackGifts(){return {
  fork:()=>tell('hardtack',"What's that? A fork? It's got a bend in it. Weak forks! Soft metal!"),
  soup:()=>tell('hardtack',"I had three bowls for breakfast. DON'T tell anybody."),
  polly:()=>tell('hardtack',"Keep that bird away from me! She's a liar! I had something in my eye!"),
  knife:()=>tell('hardtack',"That's Granny's! How did you... did she SAY anything?"),
  percy:()=>tell('percy',"You've your great-great-grandmother's chin.",'hardtack',"It TALKS! Take it away!"),
  bones:()=>tell('hardtack',"HAR! I've eaten bigger bones than that! With the fish still on!")};}
async function tavernPolly(){
  const line=inTurn('tavern/polly',of('parrot',["SQUAWK! CRACKER! CRACKER! SQUAWK!","SQUAWK! 'I MISS ME GRANNY!' BOO HOO HOO!"]));
  await say('parrot',line);
  if(line.includes('GRANNY')&&!flags().closed)await tell('hardtack',"Shut that bird up, Molly!");
}

/* ---------- the shop ---------- */
paintOver('shop',()=>{
  if(state&&state.away)layer(122,()=>drawPerson('grimsby',176,122,{face:1}));
  if(flags().audit&&!flags().reunited)layer(112,()=>{R(206,97,76,3,'#ffcc40');for(let x=208;x<280;x+=8)R(x,97,4,3,'#ae2818');});
  if(flags().reunited){R(236,85,17,3,'#ae2818');R(236,85,17,1,'#ec6630');R(235,86,1,2,'#dc9e50');R(253,86,1,2,'#dc9e50');paintPercy(244,76,-1);speaksAt('percy',244,62);}
});
defineRoom('shop',{
  floor:[114,145],
  entrances:{default:[30,120]},
  hotspots:[
    {name:'door',box:[12,44,32,66],stand:[30,118],exit:'dock',look:"The way out to the dock."},
    {name:'shelves',box:[60,14,130,62],stand:[120,118],look:["Spoons, bent spoons, a ship in a bottle, and a skull with a candle on it. It hasn't got any more useful.","The eye in the jar is still watching the till. There's nothing in the till."]},
    {name:'shrunken head',main:'talk',box:[139,44,14,14],stand:[146,118],when:()=>!flags().percy&&!flags().reunited,
      look:()=>heroSays(flags().audit?"The shrunken head. It's grinning at me. It wasn't grinning before.":inTurn('shop/head',["It just winked at me. I'm sure of it this time.","Its lips are moving. 'Not... while... HE'S... here.'"])),
      talk:()=>flags().audit?meetPercy():heroSays("It looks at Quibble. Then it looks at me. Then it shuts both eyes, very tight."),
      pick:()=>flags().audit?meetPercy():tell('quibble',"Ah ah ah! He's not for sale. He's family.")},
    {name:'stuffed swordfish',box:[204,16,78,35],stand:[240,118],when:()=>!flags().fish,look:["A stuffed swordfish. The plaque says 'THE ONE THAT GOT AWAY... EVENTUALLY.'","He's still got that look. As if he knows how it ends."],
      pick:async()=>{const f=flags();
        if(!f.reunited)return f.audit?heroSays("It's screwed to the wall. And one biscuit is one thing, but stealing a whole swordfish needs a clear conscience."):tell('quibble',"Hands off the swordfish! He's holding up the wall!");
        f.fish=true;take('swordfish');await tell('quibble',"The SWORDFISH? But he's... yes. Yes, all right. On the house. Oh, my chest.");}},
    {name:'plaque',box:[205,35,60,16],stand:[240,118],when:()=>!!flags().fish,look:"'THE ONE THAT GOT AWAY.' And now he has."},
    {name:'Mr Quibble',box:[215,62,23,28],stand:[192,118],person:'quibble',face:1,when:()=>!flags().audit||!!flags().reunited,look:["Quibble. He's marked everything UP for the end of the world.","He's polishing a spoon as if it owed him money."],
      give:{complaint:()=>tell('quibble',"A form? In MY shop? I came out in spots just looking at it."),bones:()=>tell('quibble',"I've already got a skeleton. He's still very private about it."),
        fork:()=>tell('quibble',"Bent. I could sell it as a sculpture. I won't, but I could."),filled:()=>tell('quibble',"What does it say? Why are you hiding it?"),soup:()=>tell('quibble',"I'd have to charge you for me eating that."),
        spoon:()=>tell('quibble',"Silver! I'll give you... no. No, I can't even pretend. It's beautiful.")}},
    {name:'Percy',main:'talk',box:[235,66,19,20],stand:[232,118],person:'percy',when:()=>!!flags().reunited,look:"Percy, on the counter, in the middle of a very long story.",talk:()=>tell('percy',inTurn('percy-home',["Go on, chef! That soup won't light itself!","He's got me a cushion. A cushion! What a boy."]))},
    {name:'biscuit jar',box:[169,68,20,20],stand:[180,118],look:["The biscuits. 1712. They've outlived everybody who baked them.","Hard, dry and full of dates. Like the inspector."],
      pick:async()=>{const f=flags();
        if(!f.audit)return tell('quibble',"One doubloon a biscuit, my good man. No doubloon, no biscuit.");
        if(has('biscuit'))return heroSays("One's enough. I've only got two feet to drop it on.");
        take('biscuit');await tell(f.reunited?"On the house. He winced. I heard it.":"I'll leave him a note. 'I owe you one doubloon.' There. Now it's practically a receipt.");},
      open:()=>flags().audit?ROOMS.shop.hotspots.find(h=>h.name==='biscuit jar').pick():tell('quibble',"Doubloon first, fingers second!")},
    {name:'glass case',box:[252,70,32,18],stand:[262,118],look:"The five-hundred-doubloon compass. I got mine for nothing. Well, for three insults."},
  ],
});
async function meetPercy(){
  const f=flags();
  await tell('percy',"Has he gone? Oh, thank goodness. I've been holding my breath for thirty years.",'fennimore',"You can TALK!",'percy',"I can do a lot of things. I can't do stairs.","Percy Quibble. Sous-chef.",'fennimore',"Sous-chef? Who for?",
    'percy',"Captain Barnacle, of course! He founded this island. The finest ship's cook who ever lived.",'fennimore',"The founder was a COOK?",'percy',"Why d'you think it smells like this? Now, get me off this shelf. The boy dusts me with a wet cloth.");
  f.percy=true;take('percy');
}

/* ---------- Barnaby's clearing ---------- */
defineRoom('jungle',{
  floor:[107,145],
  solid:[{box:[172,108,50,12]},{box:[84,100,4,6]},{box:[18,106,20,7]},{box:[286,106,34,8]},{box:[107,139,19,9]},{box:[250,139,26,9]}],
  entrances:{default:[18,124]},
  hotspots:[
    {name:'hut',box:[200,22,104,82],stand:[250,108],look:["Barnaby's hut. It's leaning the other way today.","There are two socks drying on the roof now. One of them's a leaf."],open:()=>tell('barnaby',"Leave me door! It's only restin'!")},
    {name:'sign',box:[64,64,44,42],stand:[86,112],look:"'KEEP OUT!!' He's added 'EXCEPT THE SOUP LAD'. In very small letters."},
    {name:'Old Barnaby',box:[169,69,24,51],stand:[150,122],person:'barnaby',face:1,look:["Old Barnaby, the island's most senior resident. He's got both boots on, and no idea what day it is.","He keeps wriggling his right foot. The left one looks fine."],pick:"He's ninety-seven. I'm not carrying him anywhere.",
      give:{socks:giveSocks,soup:()=>tell('barnaby',"Is it the seaweed? I love the seaweed! I'm full of it already, mind."),wool:()=>tell('barnaby',"That's not a sock, lad. That's a sock that's not been told yet."),
        feather:()=>tell('barnaby',"Ooh, a hat for a beetle!"),biscuit:()=>tell('barnaby',"Still three teeth, lad."),percy:()=>tell('barnaby',"Hello! Have ye been ill?",'percy',"No, no. Just busy."),
        log:()=>tell('barnaby',"I can't read, lad. Or I can, and I've forgotten."),bones:()=>tell('barnaby',"He looks how I feel."),lantern:()=>tell('barnaby',"I like the dark, lad. It's easier on me face.")}},
    {name:'path to the beach',box:[0,0,14,150],stand:[4,124],exit:'island',look:"The way back out."},
  ],
});
async function giveSocks(){
  const f=flags();
  if(!f.knowsPot)return tell('barnaby',"Socks? You keep 'em, lad. I've got two boots now. Me toes are like toast.");
  drop('socks');await tell('barnaby',"SOCKS! Proper goat ones! Here, hold me boot.");await animate('barnaby jigs',1500);Sound.sfx('padlock');
  await tell('barnaby',"And would ye look at that! There's me stone!",'fennimore',"That's a key, Barnaby.",'barnaby',"So it is! I wonder what it's f...");
  await wait(900);await tell('barnaby',"THE POT! I left the POT on! I only sat down for five minutes!",'fennimore',"When?",'barnaby',"What year is it?");
  f.remembers=true;take('key');await tell('barnaby',"Up the mountain, lad! The iron door! Go! I'll catch ye up. I'll just rest me eyes first.");
}

/* ---------- the map, with the places he never went to last time ---------- */
defineRoom('island',{
  paths:[
    [[66,96],[76,92],[84,84],[96,80],[108,83],[122,82],[134,76]],
    [[134,76],[138,66],[148,60],[152,53],[159,50]],
    [[134,76],[150,78],[166,74],[180,67],[192,67],[199,73],[204,81],[222,81],[238,81]],
    [[84,84],[82,74],[88,66],[90,58]],
    [[108,83],[112,92],[116,100]],
    [[150,78],[154,86],[160,93]],
    [[238,81],[262,84],[268,92],[270,102]],
  ],
  entrances:{beach:[66,96,1],jungle:[159,50,-1],dock:[238,81,-1],ledge:[90,58,1],graveyard:[116,100,1],wreck:[160,93,-1],lighthouse:[270,102,-1],default:[66,96,1]},
  hotspots:[
    {name:'the beach',box:[36,78,42,36],stand:[66,96],exit:'beach'},
    {name:'the docks',box:[202,48,62,46],stand:[238,81],exit:'dock'},
    {name:'the jungle',box:[146,14,42,38],stand:[159,50],exit:'jungle'},
    {name:'the mountain',box:[70,22,66,38],stand:[90,58],exit:'ledge'},
    {name:'the graveyard',box:[100,92,34,24],stand:[116,100],exit:'graveyard'},
    {name:'the cove',box:[148,86,34,28],stand:[160,93],exit:'wreck'},
    {name:'the lighthouse',box:[258,84,28,34],stand:[270,102],exit:'lighthouse'},
  ],
});
paintOver('island',now=>{
  still('secret-map',()=>{
    // the lighthouse on its cape
    R(266,90,8,2,'#807d88');poly('#e4e2e8',267,92,273,92,275,106,265,106);R(271,92,2,14,'#a19ea8');for(const y of [95,101])R(266,y,8,2,'#ae2818');R(266,86,8,4,'#ffcc40');R(265,84,10,2,'#36323e');R(268,82,4,2,'#36323e');
    // a few graves, and the founder's tomb
    R(108,95,16,12,'#36323e');for(const [x,y] of [[104,104],[109,109],[126,106],[121,110]]){R(x,y,3,4,'#a19ea8');R(x,y,3,1,'#e4e2e8');}
    R(112,96,9,8,'#807d88');R(111,95,11,1,'#e4e2e8');R(115,99,3,5,'#0c0a14');R(108,95,1,12,'#63606c');
    // the old ship, aground
    poly('#4a2412',152,100,176,98,172,106,156,107);R(152,99,25,1,'#ae682e');line(164,99,166,86,'#64492c');R(160,89,11,1,'#64492c');R(161,90,9,5,'#807d88');line(176,98,181,94,'#c8823c');
    // the iron door on the ledge
    R(86,49,8,8,'#36323e');R(88,50,5,7,'#0c0a14');R(88,50,5,1,'#807d88');R(82,57,16,1,'#a19ea8');
  });
},now=>{   // the light goes round, out over the sea and the fog
  light(270,88,14,'255,220,120',0.4*flicker(now,5));const a=now/1500;for(let i=1;i<8;i++)light(270+Math.cos(a)*i*11,88+Math.sin(a)*i*4.5,5+i*1.6,'255,240,170',0.34*(1-i/9));});
