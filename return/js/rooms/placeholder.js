"use strict";

/* ---------- PLACEHOLDER for the next island, which isn't there yet ---------- */
defineRoom('nextisland',{mood:DAY,floor:[112,145],entrances:{default:[160,130]},atmosphere(){},hotspots:[{name:'horizon',box:[110,50,100,60],stand:[160,116],walk:()=>finish(),look:()=>finish()}],
  draw(now){daySky('one-clouds',now,90);dayWater(now,88,150);}});
defineChapter({card:'TO BE CONTINUED',room:'nextisland',at:[160,130]});
