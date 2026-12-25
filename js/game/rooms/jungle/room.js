"use strict";

/* ---------- jungle: what's here, and what happens ---------- */
defineRoom('jungle',{
  floor:[107,145],
  solid:[
    {box:[172,108,50,12]},                                  // the hermit and his log
    {box:[84,100,4,6]},                                     // the signpost
    {box:[18,106,20,7]},{box:[286,106,34,8]},{box:[107,139,19,9]},{box:[250,139,26,9]},   // toadstools, and the fern at the right
  ],
  entrances:{default:[18,124]},
  onEnter:async()=>{if(!flags().seenJun){flags().seenJun=true;await say('barnaby',"Who's there?! Can't you read the sign? Go away! I'm in mourning!");}},
  hotspots:[
    {name:'hut',box:[200,22,104,82],stand:[250,108],look:["A ramshackle hut made of driftwood and stubbornness.","There's a sock drying on the roof. Just the one.","Held together with vines, seaweed and sheer bad temper."],open:()=>say('barnaby',"Oi! Private property!"),close:()=>say('barnaby',"Leave me door alone! It's only held on by habit."),push:"It wobbles alarmingly. I'd better stop.",
      use:{seaweed:"It might hold that hut up for another year. But then he'd want more.",tin:"To catch the drips? With that roof, I'd need forty more."}},
    {name:'sign',box:[64,64,44,42],stand:[86,112],look:["The sign reads: KEEP OUT!! The second exclamation mark feels personal.","Underneath, in smaller letters: 'THIS MEANS YOU'.","Someone's added 'OR ELSE' in charcoal. Then crossed it out. Then written it again."]},
    {name:'old hermit',box:[169,69,24,51],stand:[150,122],person:'barnaby',face:1,
      look:()=>say('fennimore',flags().happy?inTurn('barn-happy',["Old Barnaby, happily wiggling his toes inside both boots.","He's dancing a little jig. Slowly. Very slowly.","He keeps looking down at his boots and grinning. Three teeth, all very happy."]):inTurn('barn',["An old hermit with a beard down to his belt. He's only wearing one boot. His other foot looks very cold.","He keeps rubbing his bare foot and sighing at the sea.","He's grumbling to a beetle about the cold. The beetle seems sympathetic."])),
      pick:"He's ninety-seven. I'm not carrying him anywhere.",
      give:{boot:giveBoot,form:signForm,sform:()=>say('barnaby',"Already signed it, didn't I? Me memory's not THAT bad. Who are you again?"),
        coin:()=>say('barnaby',"Money? What would I spend it on? Bark?"),
        biscuit:()=>say('barnaby',"I've only got three teeth left. I'm not risking them on that."),
        seaweed:()=>say('barnaby',"Put it in yer shoe, lad. Keeps yer toes nice and... no. No, it doesn't."),
        fork:()=>say('barnaby',"Too big for the beetles, lad. And they've got their own."),
        tin:()=>say('barnaby',"Ooh, a bathtub for the beetles! No, no. They'd only fight over it."),
        bones:()=>say('barnaby',"That's no way to treat a fish, lad. Where's the rest of him?")}},
    {name:'path to the beach',box:[0,0,14,150],stand:[4,124],exit:'island',look:["The path back down to the beach.","Downhill all the way. My favourite kind of path.","Back to the sand, the sea and the crab."]},
  ],
});
