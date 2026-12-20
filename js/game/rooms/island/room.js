"use strict";

/* ---------- island: the places to walk to ---------- */
defineRoom('island',{
  // from the beach to a fork in the jungle, and from there up to the hermit or along the bay to the docks
  paths:[
    [[66,96],[76,92],[84,84],[96,80],[108,83],[122,82],[134,76]],
    [[134,76],[138,66],[148,60],[152,53],[159,50]],
    [[134,76],[150,78],[166,74],[180,67],[192,67],[199,73],[204,81],[222,81],[238,81]],
  ],
  entrances:{beach:[66,96,1],jungle:[159,50,-1],dock:[238,81,-1],default:[66,96,1]},
  hotspots:[
    {name:'the beach',box:[32,74,52,42],stand:[66,96],exit:'beach',label:[54,106],look:["The beach. My first home on this island. I don't miss it."]},
    {name:'the docks',box:[202,44,64,54],stand:[238,81],exit:'dock',label:[236,44],look:["I can hear gulls and people over there. Mostly gulls.","The docks. Where ships come and go. Mostly go, in my experience."]},
    {name:'the jungle',box:[146,12,46,42],stand:[159,50],exit:'jungle',label:[146,14],look:["Every jungle has a path. This one also has a smell."]},
  ],
});
