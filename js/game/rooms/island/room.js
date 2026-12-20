"use strict";

/* ---------- island: the places to walk to ---------- */
defineRoom('island',{
  // from the beach to a fork in the jungle, and from there up to the hermit or along the bay to the docks
  paths:[
    [[66,96],[76,92],[84,84],[96,80],[108,83],[122,82],[134,76]],
    [[134,76],[138,66],[148,60],[152,50],[162,44]],
    [[134,76],[150,78],[166,74],[182,66],[198,64],[214,68],[226,76],[238,78]],
  ],
  entrances:{beach:[66,96,1],jungle:[162,44,-1],dock:[238,78,-1],default:[66,96,1]},
  hotspots:[
    {name:'the beach',box:[32,74,52,42],stand:[66,96],exit:'beach',label:[54,106],look:["The beach. My first home on this island. I don't miss it."]},
    {name:'the docks',box:[214,46,64,48],stand:[238,78],exit:'dock',label:[246,46],look:["I can hear gulls and people over there. Mostly gulls.","The docks. Where ships come and go. Mostly go, in my experience."]},
    {name:'the jungle',box:[140,16,56,38],stand:[162,44],exit:'jungle',label:[166,18],look:["Every jungle has a path. This one also has a smell."]},
  ],
});
