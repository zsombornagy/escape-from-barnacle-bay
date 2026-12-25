"use strict";

/* ---------- shop: what's here, and what happens ---------- */
defineRoom('shop',{
  floor:[114,145],
  entrances:{default:[30,120]},
  onEnter:quibbleSeesCustomer,
  hotspots:[
    {name:'door',box:[12,44,32,66],stand:[30,118],exit:'dock',look:["The door back out to the dock.","Still a door. Still leads to the dock.","The way out. For when it all gets a bit much."]},
    {name:'shelves',box:[60,14,130,62],stand:[120,118],look:["Shelves crammed with junk. Spoons, bent spoons, very bent spoons...","A shrunken head. Did it just wink at me? I'm choosing not to think about that.","There's a ship in a bottle. Finally, one that can't leave without me.","There's an eye in a jar. It's watching the till.","A skull with a candle on its head. I've worked for chefs like that.","The shrunken head definitely winked that time."],
      pick:()=>inTurn('shop/shelves/pick',[()=>say('quibble',"Ah ah ah! Touch it, you bought it."),async()=>{await say('fennimore',"What about the shrunken head?");await say('quibble',"That's not for sale. He's... family.");}])(),
      use:{fork:"One more bent thing on that shelf and nobody would ever notice.",tin:"There are eleven tins on that shelf already. I'd only upset the balance."}},
    {name:'stuffed swordfish',box:[204,16,78,35],stand:[240,118],look:["A stuffed swordfish. The plaque says 'THE ONE THAT GOT AWAY... EVENTUALLY.'","It has the face of a fish who knew exactly what it was doing.","If it got away, how did it end up on the wall? I have questions."],
      use:{seaweed:"A little taste of home for him. He doesn't look grateful.",fork:"Fork against sword? I know how that ends.",bones:"I show him the bones. He stares straight ahead. He's seen worse."}},
    {name:'Mr Quibble',box:[215,62,23,28],stand:[192,118],person:'quibble',face:1,look:["Mr Quibble, the shopkeeper. He's polishing a spoon with unsettling intensity.","He's moved on to a different spoon. The intensity remains.","He catches me looking and smiles. I check my pockets."],
      give:{coin:buyBiscuit,seaweed:()=>say('quibble',"Seaweed? My good man, the sea gives that away for free. I can't compete with those prices."),
        fork:()=>say('quibble',"A bent fork? I have a whole drawer of those. Bent by professionals."),
        tin:()=>say('quibble',"An antique tin! Empty since... this morning, by the smell. No, thank you."),
        bones:()=>say('quibble',"A skeleton? I already have one. He's very private about it.")},pick:"I don't think he's for sale."},
    {name:'biscuit jar',box:[169,68,20,20],stand:[180,118],look:()=>{flags().seenBiscuits=true;return heroSays(inTurn('shop/biscuit jar/look',["A jar of ship's biscuits. Hard as cannonballs, but they keep for decades.","Each biscuit has a date stamped on it. Some of them are older than me.","One doubloon a biscuit. Daylight robbery, in a jar."]));},
      pick:()=>{flags().seenBiscuits=true;return say('quibble',"One doubloon a biscuit, my good man. No doubloon, no biscuit.");},open:()=>say('quibble',"Doubloon first, fingers second!"),close:()=>say('quibble',"Already closed, my good man. Biscuits get ideas if you leave them out.")},
    {name:'glass case',box:[238,70,46,18],stand:[255,118],look:()=>{flags().seenCompass=true;return heroSays(inTurn('shop/glass case/look',["A fine brass compass in a locked glass case. The price tag says 500 doubloons. Five. Hundred.","The needle doesn't wobble at all. It knows exactly where it's going. Lucky compass.","Five hundred doubloons. I have, at best, one."]));},
      pick:"It's locked. And Quibble is watching me like a hawk.",open:"Locked. Of course it's locked.",close:"It's closed, locked and glared at. Quibble's glare is the strongest part.",
      use:{fork:"I reach for the lock with the fork. Quibble coughs. I comb my eyebrows instead."}},
  ],
});
