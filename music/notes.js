"use strict";

/* ---------- what the music page says about each tune, in the order it's listed ----------
   SPOILERS for the first two games. The notes themselves come from the games' own files.
   lead: which voice has the melody; swap: who plays it instead when trying the ideas, and how loud;
   scene: belongs to a scene, so it never rests. */
const TUNES={
  title:{part:1,name:'The home tune',home:'D minor',lead:3,swap:['bell',0.06],
    when:'The title screen, and the map of the island.',also:'The same in part two.',
    about:"The most important tune in the game, and the only one that comes back in other clothes. It rolls like a slow boat. The whistle waits four bars before it comes in, so if you cross the map quickly you may only hear the introduction."},
  beach:{part:1,name:'The beach',home:'A minor',lead:3,swap:['squeeze',0.04],
    when:'The beach.',also:'In part two also the wreck, and the moment the fog comes back at the end.',
    about:"Very slow and full of gaps, so the surf and the gulls do half the work. This is why it can go round for a long time without bothering anybody."},
  dock:{part:1,name:'The docks',home:'E minor',lead:2,swap:['whistle',0.055],
    when:'The docks.',also:'The same in part two.',
    about:"A concertina somewhere along the quay, in waltz time. Towards the end it borrows a climbing phrase from the home tune."},
  tavern:{part:1,name:'The Rusty Anchor',home:'G minor',lead:2,swap:['whistle',0.05],
    when:'The tavern.',also:'The same in part two.',
    about:"A lopsided shanty, and the busiest of the room tunes: the concertina hardly takes a breath. You also spend a lot of time talking here, so it goes round very often."},
  shop:{part:1,name:"Quibble's shop",home:'E, with an odd scale',lead:1,swap:['lute',0.08],
    when:'The shop.',also:'The same in part two.',
    about:"Bells and wooden bars that don't quite agree with each other. There is no real melody to get stuck in your head, only a mood."},
  jungle:{part:1,name:'The jungle',home:'A, with one wrong note',lead:2,swap:['bell',0.04],
    when:"The jungle, at Barnaby's hut.",also:'In part two also the ledge.',
    about:"Drums behind the leaves. The note that sounds a little dangerous is the D sharp: it doesn't belong to the scale, and the tune keeps leaning on it."},
  battle:{part:1,name:'The Boast Battle',home:'D minor',lead:1,swap:['whistle',0.05],scene:true,
    when:'The Boast Battle against Captain Hardtack.',also:"Part two doesn't use it.",
    about:"The fastest and the shortest. It's exciting at first, but if the battle takes a few minutes, you hear the same eight seconds again and again."},
  leaving:{part:1,name:'Leaving the island',home:'D major',lead:3,swap:['squeeze',0.045],scene:true,
    when:'The boat rows away, everybody has a last word, and later he turns back.',also:'In part two, the sunrise.',
    about:"The home tune again, but happy: a few notes are raised, and that turns minor into major. The same trick as the sun coming out."},
  fog:{part:1,name:'In the fog',home:'D minor',lead:2,swap:['whistle',0.035],scene:true,
    when:'At sea in the fog, up to the ship.',also:"Part two doesn't use it.",
    about:"The first notes of the home tune, very slowly, on far-away bells. He is lost, and so is his tune."},
  hush:{part:1,name:'The hush',when:'Just before a joke lands: somebody has said something awful.',also:'The same in part two.',
    about:"No music at all, only the sea. It works because everything else has music, so silence is an effect here."},
  finale:{part:1,name:'The finale',home:'D major',once:true,
    when:'The very end, once.',also:'The same in part two.',
    about:"The home tune one last time, with everybody playing. The only tune with a real ending: a last chord, a pause, and one more."},
  lamp:{part:2,name:'The lighthouse',home:'D minor',lead:0,swap:['whistle',0.04],
    when:'The lighthouse.',
    about:"A music box that goes round with the lamp. It starts with the same jump as the home tune (D up to A), but then goes its own way."},
  crypt:{part:2,name:'The graveyard',home:'D minor',lead:2,swap:['lute',0.07],
    when:'The graveyard and the crypt. It carries on when you walk from one to the other.',
    about:"Low, slow and only four bars long. Two places share it, so you hear it a lot."},
  kitchen:{part:2,name:'The kitchen',home:'D minor',lead:2,swap:['whistle',0.04],
    when:'The kitchen.',
    about:"Pots, pans and a tune to stir to. It's busy, and less than twelve seconds long."},
  inspector:{part:2,name:'The inspector',home:'D minor',lead:2,swap:['marimba',0.07],scene:true,
    when:'When the inspector arrives, and most of the big scene near the end.',
    about:"A clock with a tune on top: she keeps very good time. The only tune in the two games that belongs to a person. It's four bars long, and it plays under long conversations."},
};
const INSTRUMENT={
  whistle:['Whistle','#6cdcda'],squeeze:['Concertina','#ffb454'],bell:['Bells','#fff290'],lute:['Lute','#8fd468'],marimba:['Wooden bars','#f3a6bf'],
  choir:['Choir','#cf86e2'],drone:['Low hum','#8089ff'],bass:['Bass','#f07a55'],drum:['Drum','#a9a4b8'],
};
const AROUND={surf:'surf',wind:'wind',gull:'gulls',creak:'creaking wood',buoy:'a buoy bell',cricket:'crickets',bird:'birds'};

/* The phrases to compare: which tune, which of its voices, and from which bar to which. */
const PHRASES={
  home:[
    ['title',3,9,14,'On the title screen','Whistle, slow, in minor.'],
    ['leaving',3,3,8,'Leaving the island','The same tune with every F and C raised a little: major.'],
    ['finale',2,1,6,'The finale','Major again and quicker, on the concertina.'],
    ['fog',2,1,4,'In the fog','Only the first four notes, on bells, and then it loses its way.'],
  ],
  climb:[
    ['title',3,13,14,'The home tune, bars 13 and 14','Up, up again, and then step by step back down.'],
    ['dock',2,9,10,'The docks, bars 9 and 10','The same rhythm and the same shape, one note higher.'],
  ],
  ground:[
    ['fog',0,1,4,'In the fog','Low hum.'],
    ['battle',0,1,4,'The Boast Battle','The same three notes, running.'],
    ['crypt',0,1,4,'The graveyard','Low hum again.'],
    ['inspector',0,1,4,'The inspector','Marching.'],
  ],
};
