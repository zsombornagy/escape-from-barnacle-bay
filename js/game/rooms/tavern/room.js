"use strict";

/* ---------- tavern: what's here, and what happens ---------- */
defineRoom('tavern',{
  floor:[114,145],
  solid:[{box:[29,104,73,18]}],   // Hardtack's table
  entrances:{default:[133,118,-1]},
  onEnter:async()=>{if(!flags().seenTav){flags().seenTav=flags().heardBattle=true;await say('hardtack',"HAR! A landlubber in an apron! Fancy a Boast Battle, cook? HAR HAR HAR!");}},
  hotspots:[
    {name:'door',box:[116,44,34,64],stand:[133,116],exit:'dock',look:["The door back out to the dock.","Still a door. Still leads to the dock.","The way out. For when it all gets a bit much."]},
    {name:'dartboard',box:[30,35,22,22],stand:[44,128],look:["A dartboard. Someone's pinned a little drawing of a man in a very big hat to the bullseye.","Judging by the holes, the drawing gets more hits than the rest of the board.","Someone's been practising. A lot. With feeling."],pick:"The man in the drawing is sitting right there. Better not.",
      use:{fork:"I take aim. Then I remember it's bent. It would come straight back."}},
    {name:'shelf of bottles',box:[212,26,104,38],stand:[240,116],look:["Grog, grog, extra-strong grog, and something labelled 'DO NOT'.","I'm curious about the one labelled 'DO NOT'. Which is exactly how they get you.","That one bottle is bubbling. On its own. On a shelf."],pick:()=>say('molly',"Hands off the merchandise, sweetheart.")},
    {name:'bar counter',box:[203,86,117,26],stand:[240,116],look:["A sticky bar counter. My shoes are making little kissing noises.","Under all the stickiness there's lovely old wood. Like finding a carrot under the mud.","Rings from about ten thousand tankards. A historical record, of sorts."],push:"It's nailed down. Probably for good reason.",
      use:{seaweed:"That counter is sticky enough already."}},
    {name:'Molly',box:[253,56,24,34],stand:[242,116],person:'molly',face:1,look:["The bartender. She looks like she could arm-wrestle a kraken and win.","She's polishing a tankard with a rag that looks dirtier than the tankard.","She's raised an eyebrow at me. Just the one. It's enough."],pick:"Absolutely not.",close:()=>say('molly',"We close when the last pirate falls over, love. Usually about Tuesday."),
      give:{coin:()=>say('molly',"Keep your doubloon, love. I've no grog left that's fit to drink anyway."),
        seaweed:()=>say('molly',"That's not going in the grog, love. Well. Not again."),
        fork:()=>say('molly',"So that's where my fork went! No, you hang on to it, love. I know where it's been.")}},
    {name:'parrot',box:[164,38,20,24],stand:[168,116],person:'parrot',face:1,
      look:()=>say('fennimore',flags().fed?inTurn('parrot-fed',["A scruffy green parrot, crunching happily.","Still crunching. That biscuit might last it a week.","Crumbs everywhere. A bird after my own heart."]):inTurn('parrot',["A scruffy green parrot. Its eyes keep darting to my pockets.","It's watching me the way I watch a pie cooling on a windowsill.","Hungry little thing. That beak was made for crunching."])),
      talk:async()=>{if(!flags().fed){await say('fennimore',"Hello, pretty bird.");await say('parrot',"SQUAWK! CRACKER! CRACKER! SQUAWK!");}else{await say('parrot',"SQUAWK! 'Men tremble at my name!' 'They're trying not to laugh!' HAHAHA!");}},
      pick:"It's the bartender's parrot. And it bites.",close:"Shut its beak? It'd only bite me, then shout CRACKER about it.",
      give:{seaweed:()=>say('parrot',"SQUAWK! YUCK! YUCK!"),fork:()=>say('parrot',"SQUAWK! WHERE'S DINNER?"),biscuit:async()=>{drop('biscuit');flags().fed=true;await Promise.all([animate('parrot eats',2600),say('parrot',"SQUAWK! CRUNCH CRUNCH CRUNCH!")]);await say('parrot',"SQUAWK! 'Grown men tremble at the very sound of my name!'");await say('parrot',"SQUAWK! 'That's because they're trying so hard not to laugh!' HAHAHAHA!");flags().know_c2=true;await say('molly',"Ha! She's been squawking that one since old Barnaby said it to Hardtack. He went purple as a plum.");await say('hardtack',"Shut that bird up, Molly!");}}},
    {name:'Captain Hardtack',box:[57,64,30,42],stand:[112,122],person:'hardtack',face:-1,
      look:()=>say('fennimore',flags().won?inTurn('hard-won',["Captain Hardtack, sulking into his grog.","He's pretending to study the ceiling. Very hard.","Every so often he glares at me and mutters 'cook'."]):inTurn('hard',["A pirate captain. Big hat, big beard, even bigger ego.","He's telling everyone how wonderful he is. Nobody asked.","His hat could house a small family. His ego, a large one."])),
      pick:"He weighs more than my whole boat.",close:async()=>{await say('fennimore',"If only that mouth came with a lid.");await say('hardtack',"Nobody shuts THIS mouth, cook! HAR!");},
      give:{coin:()=>say('hardtack',"I don't take bribes, cook. I take VICTORIES! HAR!"),
        seaweed:()=>say('hardtack',"HAR! I've a finer one growing on my chin, cook!"),
        fork:()=>say('hardtack',"HAR! I pick my teeth with an ANCHOR, cook!")}},
    {name:'table',box:[30,99,70,22],stand:[112,122],look:["A table covered in grog rings and carved initials. One just says 'HARDTACK IS THE BEST'. I wonder who carved that.","Underneath, someone has added 'AT TALKING' in very small letters.","Three knife marks, two burns and something that might be a tooth."],
      use:{fork:"I could carve my name in it. But this fork only does curves."}},
  ],
});
