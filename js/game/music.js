"use strict";

/* ---------- original themes: slow, modal, salt-stained ----------
   One token per step: a note ("a4", "f#3"), a chord ("d3+f3+a3"), "." to hold,
   "-" to rest. Drums: "d" deep frame drum, "t" tom, "s" shaker, "w" wood knock.
   Every voice in a song has the same number of steps. "|" only marks bars.
   ambience: sounds under the music, each with its level (surf, wind) or how many seconds
   apart it comes (gull, creak, buoy, cricket, bird); see Sound.                    */
const SONGS={
  title:{step:0.30,reverb:0.55,ambience:{surf:0.09,wind:0.025},voices:[ // D dorian, a slow rolling six-eight
    {inst:'drone',vol:0.10,notes:"d2 . . . . . | . . . . . . | . . . . . . | . . . . . . | c2 . . . . . | . . . . . . | a#1 . . . . . | a1 . . . . . | d2 . . . . . | . . . . . . | . . . . . . | . . . . . . | g1 . . . . . | . . . . . . | a1 . . . . . | . . . . . ."},
    {inst:'choir',vol:0.045,notes:"d3+a3+f4 . . . . . | . . . . . . | d3+b3+f4 . . . . . | . . . . . . | c3+g3+e4 . . . . . | . . . . . . | a#2+f3+d4 . . . . . | a2+e3+c#4 . . . . . | d3+a3+f4 . . . . . | . . . . . . | f3+a3+c4 . . . . . | . . . . . . | g2+d3+b3 . . . . . | . . . . . . | a2+e3+a3 . . . . . | a2+e3+c#4 . . . . ."},
    {inst:'lute',vol:0.11,notes:"d3 a3 d4 f4 d4 a3 | d3 a3 d4 e4 d4 a3 | d3 b3 d4 f4 d4 b3 | d3 b3 d4 g4 d4 b3 | c3 g3 c4 e4 c4 g3 | c3 g3 c4 d4 c4 g3 | a#2 f3 a#3 d4 a#3 f3 | a2 e3 a3 c#4 e4 c#4 | d3 a3 d4 f4 d4 a3 | d3 a3 d4 e4 d4 a3 | f3 c4 f4 a4 f4 c4 | f3 c4 f4 g4 f4 c4 | g2 d3 g3 b3 g3 d3 | g2 d3 g3 a3 g3 d3 | a2 e3 a3 c4 a3 e3 | a2 e3 a3 c#4 - -"},
    {inst:'whistle',vol:0.075,notes:"- - - - - - | - - - - - - | - - - - - - | - - - - - - | e5 . . . d5 c5 | g4 . . . . . | f4 . . a4 . d5 | c#5 . . . . . | d5 . . a5 . . | g5 . f5 e5 . . | f5 . . c5 . . | a4 . . . . . | b4 . . d5 . g5 | f5 . e5 d5 . b4 | c5 . . b4 . a4 | a4 . . . . ."},
    {inst:'drum',vol:0.16,notes:"- - - - - - | - - - - - - | d - - - - - | d - - - - - | d - - t - - | d - - t - - | d - - t - - | d - - t t t | d - s t - s | d - s t - s | d - s t - s | d - s t - s | d - s t - s | d - s t - s | d - s t - s | d - - d - -"},
  ]},
  beach:{step:0.42,reverb:0.65,ambience:{surf:0.14,wind:0.02,gull:11},voices:[ // tide and a far-off tune
    {inst:'drone',vol:0.07,notes:"a1 . . . . . . . | . . . . . . . . | g1 . . . . . . . | . . . . . . . . | f1 . . . . . . . | . . . . . . . . | e1 . . . . . . . | . . . . . . . ."},
    {inst:'choir',vol:0.04,notes:"a3+e4+b4 . . . . . . . | . . . . . . . . | g3+d4+a4 . . . . . . . | . . . . . . . . | f3+c4+b4 . . . . . . . | . . . . . . . . | e3+b3+f#4 . . . . . . . | e3+b3+g#4 . . . . . . ."},
    {inst:'lute',vol:0.09,notes:"a3 - e4 - b4 - c5 - | - - - e4 - - - - | g3 - d4 - a4 - b4 - | - - - - - - - - | f3 - c4 - a4 - b4 - | - - - c5 - - - - | e3 - b3 - f#4 - a4 - | g#4 - - - - - - -"},
    {inst:'whistle',vol:0.055,notes:"- - - - - - - - | - - - - e5 . f#5 . | d5 . . . . . - - | - - - - - - - - | - - - - - - - - | - - - - c5 . b4 . | f#4 . . . a4 . . . | g#4 . . . . . - -"},
  ]},
  dock:{step:0.32,reverb:0.45,ambience:{surf:0.07,creak:6,buoy:13},voices:[ // a concertina somewhere along the quay
    {inst:'bass',vol:0.16,notes:"e2 . . b2 . . | e2 . . b2 . . | c2 . . g2 . . | b1 . . f#2 . . | e2 . . b2 . . | d2 . . a2 . . | c2 . . g2 . . | b1 . . . . . | a1 . . e2 . . | e2 . . b2 . . | f2 . . c3 . . | b1 . . f#2 . ."},
    {inst:'lute',vol:0.07,notes:"- - g3+b3 - - g3+b3 | - - g3+b3 - - g3+b3 | - - e3+g3 - - e3+g3 | - - d#3+a3 - - d#3+a3 | - - g3+b3 - - g3+b3 | - - f#3+a3 - - f#3+a3 | - - e3+g3 - - e3+g3 | - - d#3+f#3 - - d#3+f#3 | - - c4+e3 - - c4+e3 | - - g3+b3 - - g3+b3 | - - a3+c4 - - a3+c4 | - - d#3+a3 - - -"},
    {inst:'squeeze',vol:0.05,notes:"b4 . . . g4 e4 | f#4 g4 . . . . | e5 . . d5 c5 . | b4 . . . . . | - - - e4 g4 b4 | a4 . . . f#4 d4 | e4 . g4 c5 . . | b4 . . . - - | c5 . . e5 . a5 | g5 . f#5 e5 . . | f5 . e5 c5 . a4 | b4 . . . . ."},
  ]},
  tavern:{step:0.19,reverb:0.25,ambience:{creak:9},voices:[ // a lopsided shanty in G minor
    {inst:'bass',vol:0.18,notes:"g2 . . d2 . . | g2 . . d2 . . | f2 . . c2 . . | g2 . . d2 . . | d#2 . . a#1 . . | f2 . . c2 . . | d2 . . a1 . . | g2 . . g2 d2 . | g2 . . d2 . . | c2 . . g2 . . | d#2 . . a#1 . . | d2 . . a1 . ."},
    {inst:'lute',vol:0.075,notes:"- a#3+d4 a#3+d4 - a#3+d4 a#3+d4 | - a#3+d4 a#3+d4 - a#3+d4 a#3+d4 | - a3+c4 a3+c4 - a3+c4 a3+c4 | - a#3+d4 a#3+d4 - a#3+d4 a#3+d4 | - g3+a#3 g3+a#3 - g3+a#3 g3+a#3 | - a3+c4 a3+c4 - a3+c4 a3+c4 | - f#3+c4 f#3+c4 - f#3+c4 f#3+c4 | - a#3+d4 a#3+d4 - - - | - a#3+d4 a#3+d4 - a#3+d4 a#3+d4 | - g3+c4 g3+c4 - g3+c4 g3+c4 | - g3+a#3 g3+a#3 - g3+a#3 g3+a#3 | - f#3+c4 f#3+c4 - f#3+c4 -"},
    {inst:'squeeze',vol:0.055,notes:"d5 . d5 g5 . a5 | a#5 a5 g5 d5 . . | c5 . f5 a5 g5 f5 | g5 . . d5 . . | d#5 . g5 a#5 . g5 | a5 g5 f5 c5 . d#5 | d5 c5 a4 f#4 a4 c5 | a#4 . g4 g4 - - | - - d5 g5 a5 a#5 | c6 . g5 d#5 . c5 | a#4 d5 d#5 g5 f5 d#5 | d5 . . f#5 . ."},
    {inst:'drum',vol:0.14,notes:"d - s w - s | d - s w - s | d - s w - s | d - s w s s | d - s w - s | d - s w - s | d - s w - s | d - s d t t | d - s w - s | d - s w - s | d - s w - s | d - t t - -"},
  ]},
  shop:{step:0.40,reverb:0.7,ambience:{creak:12},voices:[ // curiosities that ought not to chime
    {inst:'drone',vol:0.075,notes:"e2 . . . . . . . | . . . . . . . . | f2 . . . . . . . | e2 . . . . . . . | d2 . . . . . . . | . . . . . . . . | f2 . . . . . . . | e2 . . . . . . ."},
    {inst:'bell',vol:0.06,notes:"e5 - - b5 - - g#5 - | f5 - - - e5 - - - | f5 - c6 - - a5 - - | g#5 - - - - - - - | d5 - - a5 - - f5 - | e5 - d5 - - - - - | f5 - - g#5 - - b5 - | e5 - - - - - - -"},
    {inst:'marimba',vol:0.07,notes:"- - e3 - - - f3 - | - - - g#3 - - - - | - - f3 - - - a3 - | - - - g#3 - f3 - e3 | - - d3 - - - f3 - | - - - a3 - - - - | - - f3 - - - b3 - | - - - g#3 - - - -"},
    {inst:'drum',vol:0.05,notes:"w - - - w - - - | w - - - w - - - | w - - - w - - - | w - - - w - - - | w - - - w - - - | w - - - w - - - | w - - - w - - - | w - - - w - w -"},
  ]},
  jungle:{step:0.36,reverb:0.6,ambience:{wind:0.02,cricket:1.4,bird:9},voices:[ // drums behind the leaves
    {inst:'drone',vol:0.09,notes:"a1 . . . . . . . | . . . . . . . . | d#2 . . . . . . . | e2 . . . . . . . | a1 . . . . . . . | . . . . . . . . | f2 . . . . . . . | e2 . . . . . . ."},
    {inst:'marimba',vol:0.085,notes:"a3 - c4 - e4 - - - | - - d#4 - e4 - - - | - - a3 - d#4 - - - | e4 - - - - - b3 - | a3 - c4 - e4 - a4 - | - g4 - e4 - - - - | f4 - - c4 - b3 - - | e3 - - - - - - -"},
    {inst:'whistle',vol:0.045,notes:"- - - - - - - - | - - - - - - - - | d#5 . . . e5 . . . | b4 . . . . . - - | - - - - - - - - | - - - - - - - - | c5 . . b4 . . g#4 . | a4 . . . . . - -"},
    {inst:'drum',vol:0.12,notes:"d - - t - - t - | d - s - - t - - | d - - t - - t - | d - s - t - t - | d - - t - - t - | d - s - - t - - | d - - t - - t - | d - s s t - - -"},
  ]},
  battle:{step:0.17,reverb:0.3,ambience:{},voices:[
    {inst:'bass',vol:0.2,notes:"d2 - d2 d3 - d2 | d2 - d2 d3 - c3 | a#1 - a#1 a#2 - a#1 | a1 - a1 a2 - c#3 | d2 - d2 d3 - d2 | f2 - f2 f3 - f2 | g2 - g2 a#1 - a#1 | a1 - a1 a2 a2 a2"},
    {inst:'squeeze',vol:0.05,notes:"d4+f4 - - d4+f4 - - | e4+g4 - f4+a4 . - - | d4+f4 - - d4+f4 - - | c#4+e4 . . . - - | d5 e5 f5 a5 . f5 | c5 . f5 a5 g5 f5 | a#4 d5 g5 f5 d5 a#4 | c#5 . e5 a5 . ."},
    {inst:'drum',vol:0.2,notes:"d - t d s t | d - t d t t | d - t d s t | d - t d t t | d - t d s t | d - t d t t | d - t d s t | d t t d d d"},
  ]},
  leaving:{step:0.27,reverb:0.55,ambience:{surf:0.11,gull:8},voices:[ // the title's tune in a major key, softly, over the oars
    {inst:'bass',vol:0.12,notes:"d2 . . a2 . . | d2 . . a2 . . | d2 . . a2 . . | a1 . . e2 . . | f#2 . . c#3 . . | d2 . . a2 . . | g2 . . d3 . . | b1 . . f#2 . . | a1 . . e2 . . | d2 . . a2 . . | a1 . . e2 . . | d2 . . a2 . . | b1 . . f#2 . . | g2 . . d3 . . | a1 . . e2 . . | d2 . . a2 . ."},
    {inst:'choir',vol:0.035,notes:"d3+a3+f#4 . . . . . | . . . . . . | d3+a3+f#4 . . . . . | a2+e3+c#4 . . . . . | f#3+a3+c#4 . . . . . | d3+a3+f#4 . . . . . | g3+b3+d4 . . . . . | b2+f#3+d4 . . . . . | a2+e3+c#4 . . . . . | d3+a3+f#4 . . . . . | a2+e3+c#4 . . . . . | d3+a3+f#4 . . . . . | b2+f#3+d4 . . . . . | g3+b3+d4 . . . . . | a2+e3+c#4 . . . . . | d3+a3+f#4 . . . . ."},
    {inst:'lute',vol:0.09,notes:"d3 a3 d4 f#4 d4 a3 | d3 a3 d4 e4 d4 a3 | d3 a3 d4 f#4 d4 a3 | a2 e3 a3 c#4 a3 e3 | f#3 a3 c#4 f#4 c#4 a3 | d3 a3 d4 f#4 d4 a3 | g3 b3 d4 g4 d4 b3 | b2 f#3 b3 d4 b3 f#3 | a2 e3 a3 c#4 a3 e3 | d3 a3 d4 f#4 d4 a3 | a2 e3 a3 c#4 a3 e3 | d3 a3 d4 f#4 d4 a3 | b2 f#3 b3 d4 b3 f#3 | g3 b3 d4 g4 d4 b3 | a2 e3 a3 c#4 e4 c#4 | d3 a3 d4 f#4 d4 a3"},
    {inst:'whistle',vol:0.06,notes:"- - - - - - | - - - - - - | d5 . . a5 . . | g5 . f#5 e5 . . | f#5 . . c#5 . . | a4 . . . . . | b4 . . d5 . g5 | f#5 . e5 d5 . b4 | c#5 . . b4 . c#5 | d5 . . . . . | e5 . . . d5 c#5 | a4 . . . . . | f#4 . . b4 . d5 | e5 . d5 b4 . . | c#5 . . e5 . c#5 | d5 . . . . ."},
    {inst:'drum',vol:0.09,notes:"d - - - - s | d - - - - s | d - - - - s | d - - - - s | d - - t - s | d - - t - s | d - - t - s | d - - t - s | d - - t - s | d - - t - s | d - - t - s | d - - t - s | d - - t - s | d - - t - s | d - - t - s | d - - t - s"},
  ]},
  fog:{step:0.42,reverb:0.75,ambience:{surf:0.09,creak:9},voices:[ // nothing to steer by
    {inst:'drone',vol:0.07,notes:"d2 . . . . . . . | . . . . . . . . | a#1 . . . . . . . | a1 . . . . . . ."},
    {inst:'choir',vol:0.035,notes:"d3+a3+e4 . . . . . . . | . . . . . . . . | d3+a#3+f4 . . . . . . . | c#3+a3+e4 . . . . . . ."},
    {inst:'bell',vol:0.045,notes:"d5 - - - a5 - - - | - - - g5 - - - - | f5 - - - - - a5 - | e5 - - - - - - -"},
  ]},
  hush:{step:0.5,reverb:0,ambience:{surf:0.12},voices:[]},   // only the sea: somebody has said something awful
  finale:{step:0.2,reverb:0.55,once:true,ambience:{surf:0.11,gull:9},voices:[ // the tune once more, with everybody, and a proper end
    {inst:'bass',vol:0.18,notes:"d2 . . a2 . . | a1 . . e2 . . | f#2 . . c#3 . . | d2 . . a2 . . | g2 . . d3 . . | b1 . . f#2 . . | g2 . . a2 . . | a1 . . a1 b1 c#2 | d2 . . . . . | . . . . . . | d2 - - - - -"},
    {inst:'choir',vol:0.05,notes:"d3+a3+f#4 . . . . . | a2+e3+c#4 . . . . . | f#3+a3+c#4 . . . . . | d3+a3+f#4 . . . . . | g3+b3+d4 . . . . . | b2+f#3+d4 . . . . . | g3+b3+d4 . . a3+c#4+e4 . . | a2+e3+g4 . . . . . | d3+a3+f#4+d5 . . . . . | . . . . . . | - - - - - -"},
    {inst:'squeeze',vol:0.06,notes:"d5 . . a5 . . | g5 . f#5 e5 . . | f#5 . . c#5 . . | a4 . . . . . | b4 . . d5 . g5 | f#5 . e5 d5 . b4 | b4 . d5 c#5 . e5 | g5 . f#5 e5 . c#5 | d5+f#5+a5 . . . . . | . . . . . . | d5+f#5+d6 - - - - -"},
    {inst:'whistle',vol:0.05,notes:"d5 . . a5 . . | g5 . f#5 e5 . . | f#5 . . c#5 . . | a4 . . . . . | b4 . . d5 . g5 | f#5 . e5 d5 . b4 | b4 . d5 c#5 . e5 | g5 . f#5 e5 . c#5 | d6 . . . . . | . . . . . . | - - - - - -"},
    {inst:'lute',vol:0.09,notes:"d3 a3 d4 f#4 d4 a3 | a2 e3 a3 c#4 a3 e3 | f#3 a3 c#4 f#4 c#4 a3 | d3 a3 d4 f#4 d4 a3 | g3 b3 d4 g4 d4 b3 | b2 f#3 b3 d4 b3 f#3 | g3 b3 d4 a3 c#4 e4 | a2 e3 a3 c#4 e4 g4 | d3+a3+d4+f#4 - a4 d5 f#5 a5 | d6 . . . . . | d3+a3+d4+f#4 - - - - -"},
    {inst:'drum',vol:0.17,notes:"d - s t - s | d - s t - s | d - s t - s | d - s t t t | d - s t - s | d - s t - s | d - s t - s | d t t d t t | d - - - - - | - - - - t t | d - - - - -"},
  ]},
};
// How long the finale takes to reach its last chord, in milliseconds.
const FINALE_CHORD=8*6*SONGS.finale.step*1000;
