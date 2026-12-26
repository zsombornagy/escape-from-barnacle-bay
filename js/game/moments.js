"use strict";

/* ---------- moments of the story to jump to, on F4 (js/engine/moments.js) ----------
   In the order of the story. Each says where he is, and what has changed since the one before it:
   the items he gets and loses, the flags that are set, and who he has met by now (seen: name/ whoever
   he knows by name, hi- whoever has greeted him). play is what happens there by itself, if anything. */
GAME.moments=[
  {name:'The very beginning',room:'beach',at:[112,134],play:()=>GAME.intro()},
  {name:'The crab is gone, the message in the bottle read',room:'beach',at:[112,134],
    gets:['stick','cork','note'],flags:['stick','cocoDown','coco','crabGone','bottle','know_c3']},
  {name:'The boot fished out, the form still to be signed',room:'dock',at:[60,116],
    gets:['rod','seaweed','fork','boot','form'],flags:['rod','boot','gotForm'],seen:['name/pruitt','hi-pruitt']},
  {name:'Barnaby has his boot back and has signed',room:'jungle',at:[150,122],
    gets:['coin','sform'],loses:['boot','form'],flags:['heardBattle','seenTav','seenJun','happy','bootEmpty','know_c1'],seen:['name/barnaby','hi-barnaby-after']},
  {name:'Ready for the Boast Battle, with all three comebacks',room:'tavern',at:[112,122],
    loses:['coin'],flags:['bought','fed','know_c2'],seen:['hi-quibble','name/molly','name/hardtack']},
  {name:'Hardtack is beaten, the signed form goes to Pruitt',room:'dock',at:[60,116],
    gets:['compass'],flags:['knowBattle','won'],seen:['hi-hardtack']},
  {name:'All set to leave: push the dinghy',room:'beach',at:[120,126],
    gets:['key','oars'],loses:['sform','cork','key'],flags:['keyGiven','plugged','unchained']},
  {name:'The ending',room:'beach',at:[108,124],play:()=>tryLaunch()},
];
