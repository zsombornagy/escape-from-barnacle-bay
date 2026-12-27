"use strict";

/* ---------- the swaps: who wants what, and what they give for it ----------
   Every one works both ways: what a trader has been given, they'll give back for what they gave. */
const STALLS={
  cat:{room:'lane',x:50,wants:'shell',gives:'fish'},
  bird:{room:'lane',x:122,wants:'button',gives:'scarf4'},
  fishy:{room:'lane',x:194,wants:'twine',gives:'fish'},
  sun:{room:'lane',x:266,wants:'fish',gives:'scarf4'},
  fox:{room:'bridge',x:50,wants:'scarf4',gives:'drum'},
  owlm:{room:'bridge',x:122,wants:'fish',gives:'fireflies'},
  star:{room:'bridge',x:194,wants:'scarf4',gives:'mirror'},
  frog:{room:'bridge',x:266,wants:'mirror',gives:'kite'},
};
const TRADER={cat:'trader with a cat mask',bird:'trader with a bird mask',fishy:'trader with a fish mask',sun:'trader with a sun mask',fox:'trader with a fox mask',owlm:'trader with an owl mask',star:'trader with a star mask',frog:'trader with a frog mask'};
// What that trader wants now, and what for.
const dealOf=id=>{const s=STALLS[id];return flags()['swap-'+id]?[s.gives,s.wants]:[s.wants,s.gives];};
function drawIcon(id,x,y){for(const [a,b,w,h,c] of ITEMS[id].icon)R(x+a,y+b,w,h,c);}
