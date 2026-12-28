"use strict";

/* ---------- the second island: what can be done there ---------- */
const lullaby2=()=>'giant';
// In the ear, with the tea: off into his dream.
async function sleepNow(){
  const f=flags(),first=!f.dreamt;
  if(f.handOpen)return heroSays("I've slept enough. He's got a good dream now, and he doesn't need me in it.");
  if(has('tea')){drop('tea');await tell("Good night, crab, wherever you are.");}else await tell("I'm still so tired. That's strong tea.");
  tune='hush';hero.hidden=true;trying='asleep';await wait(2400);trying=null;
  f.dreamt=true;tune='';putHero('dream',44,134,1);Sound.sfx('buoy');await wait(500);
  if(first)await tell("Where am I? The sea isn't wet. And that fish is flying.","I'm in his dream!");
}
{
  const why="I could. But I don't know why I should. Not yet.";
  /* ---------- the hand ---------- */
  async function sail(){
    if(!flags().handOpen)return tell(inTurn('stuckboat',["I pull. The hand pulls back. It's much better at it.","It won't come out. He's holding it like a toy."]));
    await tell("Come on, crab. Quietly.",'pim',"Good journey! The sea takes you on from here. It never comes back!",'fennimore',"I've heard.");
    Sound.sfx('launch');await tell("What's that wind? It's warm. Oh no. He's going to SNORE...");await nextChapter();
  }
  defineRoom('hand',{
    music:lullaby2,floor:[121,145],
    solid:[{box:[203,118,17,4]},{box:[238,120,28,5]}],
    entrances:{belly:[302,130,-1],default:[60,132]},
    hotspots:[
      {name:'moon',box:[38,8,36,36],stand:[60,126],look:["A big, round, quiet moon. Even the moon is whispering.","There's no fog here, either. I'm starting to miss it."]},
      {name:'hand',box:[70,56,112,60],stand:[140,125],when:()=>!flags().handOpen,look:["I thought it was a rock. But rocks don't have fingernails.","Four fingers, one thumb, one boat."],
        push:"I push one finger. It's like pushing a horse. A sleeping horse.",open:"I can't open a hand like that. It has to want to.",use:{crook:"I won't poke a giant with a stick. I've seen how that ends."}},
      {name:'open hand',box:[70,88,112,28],stand:[140,125],when:()=>!!flags().handOpen,look:"The hand's lying open. There's a line across it, as long as a road."},
      {name:'my boat',main:'use',reach:false,box:[30,78,44,30],stand:[50,125],when:()=>!flags().handOpen,look:"That's the end of my boat. The rest is in somebody's hand.",pick:sail,push:sail,useAlone:sail,walk:sail},
      {name:'my boat',main:'use',reach:false,box:[60,78,96,26],stand:[90,125],when:()=>!!flags().handOpen,look:"My boat! There's a big thumb print on it, but it floats.",pick:sail,push:sail,useAlone:sail,walk:sail},
      {name:'crab',box:[37,68,28,20],stand:[50,125],when:()=>!flags().handOpen,look:["The crab. It's still sitting on the boat. It's not going to leave it to a hand.","It's very quiet. It's known all along."],talk:async()=>{await tell("Are you all right?");await wait(600);await tell("It lifts one claw, very slowly. I think that means 'shh'.");}},
      {name:'crab',box:[81,69,28,20],stand:[90,125],when:()=>!!flags().handOpen,look:"The crab's ready to go. It was ready before me."},
      {name:'flag',box:[214,26,34,46],stand:[218,128],reach:'up',when:()=>!flags().sockT,look:["The flag of the island. It's red and white, and it's got a heel and toes.","That's the biggest sock I've ever seen."],pick:()=>tell('pim',"Hands off the flag! What's an island without a flag? It's just a wet hill!"),
        use:{cloth2:swapFlag}},
      {name:'flagpole',box:[202,18,16,104],stand:[222,128],reach:'up',look:"A flagpole. There's a rope, to pull things up and down.",push:"Better not. It's standing on him.",use:{cloth2:swapFlag,sock:"No, the sock has better things to do."}},
      {name:'flag',box:[218,26,42,30],stand:[222,128],when:()=>!!flags().clothFlag,look:"A tablecloth in the moonlight. I'd be proud to live here."},
      {name:'Pim',box:[238,76,28,48],stand:[226,132],person:'pim',face:1,look:()=>heroSays(flags().lanternT?"The night watchman. He's green in the face now, but only from the mushroom.":"A night watchman in a night cap. He's holding on to his lantern with all his might."),
        give:{shroom:async()=>{const f=flags();drop('shroom');f.lanternT=true;await tell('pim',"What's that? It GLOWS! And it's not hot? And it never goes out?",'fennimore',"Never. It's a mushroom. It doesn't know how to.",'pim',"Then you take the lantern. I've got a friend now.");take('lantern2');},
          cloth2:()=>swapFlag(),tea:()=>tell('pim',"No, no! A night watchman never sleeps at night! That's what days are for."),lantern2:()=>tell('pim',"You keep it. The mushroom gets jealous."),flower:()=>tell('pim',"Take it away! I'm yawning! I'm on duty!"),sock:()=>tell('pim',"That was our flag. I still salute it, a little."),bell:()=>tell('pim',"A BELL? Are you MAD? Put it away!")}},
      {name:'path up the arm',box:[300,60,20,90],stand:[314,130],exit:'belly',look:"A path. It goes up the arm, and round the elbow."},
    ],
  });
  async function swapFlag(){
    const f=flags();if(f.sockT)return heroSays("There's a new flag already.");
    drop('cloth2');Sound.sfx('creak');f.sockT=true;fade=0.4;await wait(700);f.clothFlag=true;await tell('pim',"Oh! It's square! It's got SQUARES! That's a real flag!",'fennimore',"Then I can have the old one?",'pim',"Take it. It never did look right in the wind.");take('sock');
  }

  /* ---------- the belly ---------- */
  const cleared=()=>flags().cupT&&flags().kettleT&&flags().spoonT;
  defineRoom('belly',{
    music:lullaby2,floor:[116,145],
    solid:[{box:[64,112,61,6]},{box:[128,115,28,5]},{box:[205,105,115,6]},{box:[14,130,20,5]},{box:[56,137,20,5]},{box:[176,134,20,5]}],
    entrances:{hand:[16,122],feet:[46,120,1],face:[304,132,-1],default:[16,122]},
    onEnter:async()=>{const f=flags();if(f.seenBelly)return;f.seenBelly=true;await tell("The ground's going up and down. Slowly. It's breathing.");},
    hotspots:[
      {name:'hill',box:[120,66,82,44],stand:[160,122],look:()=>heroSays(flags().fed?"It goes up. It goes down. It's not growling any more.":"That's his tummy. There are buttons on it. Now and then it growls. He must be hungry."),push:"It's soft. And it's warm."},
      {name:'path to the feet',box:[24,48,42,62],stand:[46,118],exit:'feet',look:"Two hills, far away. No. Two knees. The path goes on behind them."},
      {name:'cup',main:'pick',box:[86,79,17,17],stand:[95,124],when:()=>!flags().cupT,look:"A clean white cup.",pick:async()=>{flags().cupT=true;take('cup');await tell("May I?",'lull',"Of course, my dear. Hold it with both hands.");}},
      {name:'kettle',main:'pick',box:[65,74,21,22],stand:[76,124],when:()=>!flags().kettleT,look:"A kettle. There's water in it, but it's cold.",pick:async()=>{flags().kettleT=true;take('kettle');await tell("I'll borrow the kettle.",'lull',"It's cold, I'm afraid. The fire went out in the spring.");}},
      {name:'wooden spoon',main:'pick',box:[103,79,21,17],stand:[113,124],when:()=>!flags().spoonT,look:"A long, strong wooden spoon.",pick:async()=>{flags().spoonT=true;take('spoon2');await tell("A cook can always use another spoon.");}},
      {name:'tablecloth',box:[62,94,64,16],stand:[94,124],when:()=>!flags().clothT,look:()=>heroSays(cleared()?"A red and white tablecloth, with nothing on it.":"A red and white tablecloth. There are things on it."),
        pick:async()=>{if(!cleared())return tell('lull',"Careful! If you pull it now, everything falls down! Clink, clank, and he's awake!");flags().clothT=true;take('cloth2');await tell("And... whoosh. Not one clink.",'lull',"Beautifully done.");}},
      {name:'table',box:[62,95,64,22],stand:[94,124],when:()=>!!flags().clothT,look:"An empty table. It looks cold like that."},
      {name:'Nurse Lull',box:[127,57,29,63],stand:[164,124],person:'lull',face:-1,look:["A nurse, all in white and blue. She walks so softly that I look at her feet, to see if they touch the ground.","She's listening. Not to me. To him."],
        give:{tea:()=>tell('lull',"Not for me, my dear. If I sleep, who listens to him?"),flower:()=>tell('lull',"That's the one. The bees like it, too. Look at them."),flowercup:()=>tell('lull',"Now it only needs hot water."),stone:()=>tell('lull',"It's warm. Where did you... no. I won't ask."),kettle:()=>tell('lull',"Keep it, my dear, as long as you need it."),cup:()=>tell('lull',"Keep it, my dear."),bell:()=>tell('lull',"Oh no. No, no, no. Not here.")}},
      {name:'gate',box:[228,86,30,26],stand:[244,122],look:()=>heroSays(flags().crookT?"The gate's shut, with a wooden spoon in it. Good spoon.":"The gate's shut. There's a long stick pushed through it."),open:"And let the sheep out? They've got hard little feet, and he's got a soft tummy.",use:{spoon2:()=>flags().crookT?null:perform('use',room().hotspots.find(h=>h.name==='crook'),'spoon2')}},
      {name:'crook',main:'pick',box:[247,65,15,47],stand:[248,122],when:()=>!flags().crookT,look:"A shepherd's crook. It's stuck through the gate, and holds it shut.",
        pick:"If I take that, the gate opens. Then there are sheep everywhere, on a man who's trying to sleep.",use:{spoon2:async()=>{const f=flags();drop('spoon2');f.crookT=true;Sound.sfx('padlock');take('crook');await tell("The spoon in, the crook out. The gate didn't even notice.");},ladle:"Too short."}},
      {name:'sheep',box:[260,88,52,22],stand:[284,122],look:["Three sheep, asleep on their feet. If I count them, I'll be asleep, too. One. Two...","They go up and down with the hill. They don't mind."],talk:async()=>{await tell("Hello.");await say('sheep','baa.');await tell("Even the sheep whisper.");}},
      {name:'red flowers',box:[14,117,24,20],stand:[44,136],look:"Red flowers. They smell of pepper.",pick:"They make me want to sneeze. Not here. Really, not here."},
      {name:'yellow flowers',box:[54,126,24,16],stand:[88,140],look:"Yellow flowers. They smell of lemon. I feel very awake now.",pick:"One sniff and I'm wide awake. I'll leave them here."},
      {name:'blue flowers',main:'pick',box:[174,120,26,20],stand:[166,138],reach:'kneel',look:"Blue flowers. There are bees on them. They're not moving. They're... snoring?",
        pick:async()=>{const f=flags();if(has('flower')||has('flowercup')||has('tea')||f.dreamt)return heroSays("One is enough. I don't want to wake the bees.");f.flowerT=true;take('flower');await tell("Excuse me, ladies.");}},
      {name:'path to the hand',box:[0,40,14,110],stand:[4,122],exit:'hand',look:"Back down the arm, to the hand."},
      {name:'path to the face',box:[298,110,22,40],stand:[316,134],exit:'face',look:"The path goes up over his chest."},
    ],
  });

  /* ---------- the feet ---------- */
  defineRoom('feet',{
    music:lullaby2,floor:[120,145],
    solid:[{box:[12,130,30,5]}],
    entrances:{default:[24,140]},
    hotspots:[
      {name:'sign',box:[10,98,38,36],stand:[56,138],look:"'TOES'. In case you were wondering."},
      {name:'foot in a sock',box:[56,30,78,86],stand:[96,126],look:"His left foot. It's got a nice thick sock on, red and white.",push:"It's soft. And very happy."},
      {name:'bare foot',box:[182,36,80,82],stand:[222,126],reach:'up',when:()=>!flags().warm,look:["His right foot. It's bare. The toes are blue, and they're shaking.","The wind from the sea goes right between his toes."],push:"It's as cold as a fish. A big one.",
        use:{sock:async()=>{if(!flags().dreamt)return heroSays(why);drop('sock');Sound.sfx('creak');flags().warm=true;await animate('sock goes on',2600);await tell("One toe, two toes, three, four, five. There. The foot's stopped shaking.");},cloth2:"It's square. Feet aren't.",lantern2:"It's a very small fire for a very big foot.",hot:"He'd wake up. With a jump."}},
      {name:'warm foot',box:[182,36,80,82],stand:[222,126],when:()=>!!flags().warm,look:"Two feet, two socks. That's how it should be."},
      {name:'sea',box:[134,82,48,34],stand:[158,126],look:"There's a cold wind from the sea here. It never stops."},
      {name:'path back',box:[0,40,14,110],stand:[4,136],exit:'belly',look:"Back over the knees."},
    ],
  });

  /* ---------- the face ---------- */
  async function tickle(){await tell(inTurn('nose',["I touch his nose. It twitches. The whole hill twitches. I'll never do that again.","No. If he sneezes, I'll land in the next story."]));}
  defineRoom('face',{
    music:lullaby2,floor:[122,145],
    entrances:{ear:[240,128,-1],belly:[16,132],default:[16,132]},
    onEnter:async()=>{const f=flags();if(f.seenFace)return;f.seenFace=true;await tell("That's a nose. That's a really, really big nose.");},
    hotspots:[
      {name:'beard',box:[34,84,62,34],stand:[66,126],look:"His beard. Things live in it. I can hear them."},
      {name:'beehive',box:[94,34,28,30],stand:[92,126],reach:'up',look:()=>heroSays(flags().fed?"The beehive. It's hanging straight again.":"A beehive, on a branch, right over his mouth. It's full of honey. The bees are all out, asleep on some flower."),pick:"It's much too high for my arms.",push:"I can't reach it. I'd need something long, with a hook.",
        use:{crook:async()=>{const f=flags();if(f.fed)return heroSays("He's had enough. Too much honey is bad for your teeth, and he's got big teeth.");if(!f.dreamt)return heroSays(why);
          f.fed=true;Sound.sfx('creak');await animate('the hive tips',3400);await tell("Honey. Straight in. He's licking his lips.");await wait(300);await tell("And his tummy's stopped growling.");},spoon2:"The spoon's too short. I'd only get honey on my hat."}},
      {name:'mouth',box:[92,88,32,18],stand:[108,126],look:()=>heroSays(flags().fed?"He's smiling a bit, and he's sticky.":"His mouth's wide open. He's snoring, very softly, for a giant."),
        use:{jar:"The jar's empty. It wouldn't help.",tea:"He's already asleep. He's better at it than anybody.",flower:"He doesn't need any help with sleeping.",crook:"I'm not putting a stick in there."},talk:"'Hello in there?' ...'In there... in there...' I'll stop now."},
      {name:'nose',box:[142,28,42,44],stand:[172,126],reach:'up',look:["His nose. Warm air comes out. It smells of old soup.","The air from his nose is really hot. You could cook on it."],push:tickle,pick:"It's his.",
        use:{kettle:async()=>{drop('kettle');trying='kettle';await wait(2200);trying=null;take('hot');await tell("I hold the kettle under his nose. One breath. Two breaths. And it's boiling!");},hot:"It's hot already.",flowercup:"The flower needs hot water, not hot air.",cup:"A cup of hot air. No, thank you.",sock:"It's dry, and it's clean. It's not for his nose.",flower:"What if he sneezes?"}},
      {name:'eye',box:[198,54,44,32],stand:[212,126],reach:'up',when:()=>!flags().sun,look:"His eye. It's shut, and it's moving. He's looking at something in there. It must be very dark behind that.",open:"And say what? 'Good morning'?",push:"Never touch a giant's eye. Nobody had to tell me that.",
        use:{lantern2:async()=>{if(!flags().dreamt)return heroSays(why);drop('lantern2');flags().sun=true;Sound.sfx('padlock');await tell("I'll put it right here, on his eyelid. Just a little light.","His face looks softer already.");},shroom:"It's a cold light. It's nice, but it's not a sun."}},
      {name:'lantern',box:[198,54,44,32],stand:[212,126],reach:'up',when:()=>!!flags().sun,look:"The lantern, on his eyelid. Now there's a bit of morning in there.",pick:"No, he needs it more than I do."},
      {name:'ear',box:[228,86,34,32],stand:[244,124],exit:'ear',look:"His ear. It's as big as a door. There's a green light inside."},
      {name:'hair',box:[264,44,56,70],stand:[290,126],look:"A forest. No. Hair. You could get lost in it for a week."},
      {name:'path back',box:[0,40,14,110],stand:[4,132],exit:'belly',look:"Back to the tummy."},
    ],
  });

  /* ---------- the ear ---------- */
  defineRoom('ear',{
    music:lullaby2,floor:[120,145],
    solid:[{box:[112,118,68,11]},{box:[255,119,14,4],when:()=>!flags().shroom}],
    entrances:{default:[34,126]},
    hotspots:[
      {name:'way out',box:[8,32,40,82],stand:[30,122],exit:'face',look:"The stars, and the way out."},
      {name:'inner ear',box:[176,24,56,66],stand:[206,126],look:["It goes on and on, round and round. I can hear something from far away. It sounds like somebody crying.","I'm standing in an ear. My mother would never believe it."],talk:()=>tell("Hello! ...Oh. Sorry. Hello.")},
      {name:'mossy bed',main:'use',box:[112,108,68,20],stand:[146,134],reach:false,look:"Moss, thick and soft, with a sort of pillow. It's the best bed I've seen all week.",push:"It pushes back, very gently.",pick:"It's growing here.",
        useAlone:()=>has('tea')||flags().dreamt?sleepNow():heroSays("I lie down. I close my eyes. ...No. I'm not sleepy at all. My head is full of boats."),
        use:{tea:()=>sleepNow(),flower:"I lie down and smell it. I'm a bit sleepy. Not enough. It has to be a proper tea.",flowercup:"There's no hot water in it yet."}},
      {name:'glowing mushroom',main:'pick',box:[249,102,23,24],stand:[250,128],when:()=>!flags().shroom,look:"Mushrooms, glowing in the dark, all by themselves. No flame, no smoke.",pick:async()=>{flags().shroom=true;take('shroom');await tell("Pop. It's still glowing. It doesn't mind.");}},
      {name:'glowing mushrooms',box:[268,105,28,24],stand:[284,130],look:"The rest of them. They're too small, and I've got one.",pick:"One's enough."},
    ],
  });

  /* ---------- the dream ---------- */
  const well=()=>flags().sun&&flags().warm&&flags().fed;
  async function wake(){await tell("Time to wake up. One, two...");hero.hidden=true;fade=1;await wait(600);putHero('ear',150,134,1);await tell(well()?"I'm awake.":inTurn('awake',["I'm awake. Poor boy.","Awake again. My neck hurts. It's a real bed that dreams of being a rock."]));}
  defineRoom('dream',{
    music:()=>well()?'gooddream':'baddream',floor:[122,145],
    solid:[{box:[96,114,58,8]},{box:[226,122,52,6],when:()=>!(flags().fed&&flags().sun)}],
    entrances:{default:[44,134]},
    hotspots:[
      {name:'sky',box:[0,0,320,70],stand:[160,132],look:()=>heroSays(flags().sun?"There's a sun! It looks a lot like a lantern, if you squint.":"It's as black as the inside of a pot. There's no light at all.")},
      {name:'snow',box:[20,122,90,28],stand:[90,134],when:()=>!flags().warm,look:"Snow. In here it's always winter.",pick:"It's so cold that it hurts. And it's not even real."},
      {name:'flowers',box:[20,122,90,28],stand:[90,134],when:()=>!!flags().warm,look:"Flowers everywhere! They came up all at once, like popcorn."},
      {name:'Bo',box:[108,72,28,44],stand:[142,126],person:'bo',face:-1,look:()=>heroSays(well()?"He's smiling. He's got a gap in his teeth.":"A little boy in pyjamas, on a rock. He's holding on to his knees."),
        give:{jar:()=>tell('bo',"It's empty. Is that where the salt was?",'fennimore',"How do you know that?",'bo',"It's a dream. I know lots of things."),bell:()=>tell('bo',"That's pretty! It's too quiet to be scary."),lantern2:()=>tell('bo',"It goes out when I touch it. Things from outside don't work in here."),sock:()=>tell('bo',"That's far too big for me! In here, I'm small."),stone:()=>tell('bo',"You keep it.")}},
      {name:'monster',box:[214,36,76,92],stand:[212,132],face:1,when:()=>!(flags().fed&&flags().sun),look:()=>heroSays(flags().sun?"It's smaller, now that there's some light. But it's still growling.":flags().fed?"Two eyes in the dark. It's not growling any more. I think it's... purring?":"Two yellow eyes in the dark. And a growl. I know that growl. I've heard it somewhere before."),
        talk:async()=>{await tell("Nice... thing. Good thing.");await say('kitten',flags().fed?'...prrr?':'GRRRR.');await tell(flags().fed?"That's not what monsters say.":"It sounds hungry.");},push:"I'd like to keep my hands.",give:{jar:"It sniffs at the jar. Empty. It growls again."}},
      {name:'kitten',box:[202,106,30,28],stand:[192,134],face:1,when:()=>flags().fed&&flags().sun,look:"It's a kitten! A tiny kitten! All that dark, and all that noise, for THAT!",talk:async()=>{await say('kitten','Prrrr.');await tell("Good monster.");},pick:"It's comfortable where it is."},
      {name:'door',main:'use',box:[8,78,26,48],stand:[24,130],reach:false,look:"A door, standing there all by itself. There's morning light behind it.",walk:wake,useAlone:wake,open:wake,push:wake},
    ],
  });
  defineChapter({card:'THE SLEEPING ISLAND',room:'hand',at:[60,132,1],keeps:['jar','bow','bell','stone'],
    opening:async()=>{Sound.sfx('coconut');await wait(600);await tell("Ow. What did we hit?","A beach. It's dark. And it's soft. ...Why is my boat stuck?",'pim',"SHHHHH!");}});
}
