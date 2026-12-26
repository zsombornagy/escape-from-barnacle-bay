"use strict";

/* ---------- moments of the story to jump to, on F4 with ?debug (see ../js/engine/moments.js) ---------- */
GAME.moments=[
  {name:'The beginning',room:'beach',at:[126,138],play:()=>opening()},
  {name:'Part one, on the dock',room:'dock',at:[24,116],gets:['ladle']},
  {name:'Part two',room:'crypt',at:[44,120],gets:['quill','spade','percy'],
    flags:['fork','feather','audit','percy','cutlery','granny','song','cries','nut','bones','spade','log','needProof','spoon','inFork','inKnife','inSpoon','tombOpen']},
  {name:'Part three',room:'kitchen',at:[60,128],flags:['metGhost','knowsPot','forkBack','goatFed','wool','socks','remembers','kitchenOpen'],gets:['sfork']},
  {name:'The last part',room:'kitchen',at:[150,132],gets:['swordfish','donot','tear','flame'],loses:['percy'],flags:['recipe','rules','seenKitchen','reunited','fish','closed','donot','asked31','crying','tear','lantern']},
];
