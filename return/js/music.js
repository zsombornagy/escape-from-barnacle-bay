"use strict";

/* ---------- this game's own themes, written as in ../js/game/music.js ---------- */
Object.assign(SONGS,{
  fogbound:{step:0.42,reverb:0.8,ambience:{surf:0.09,wind:0.03,creak:8},voices:[
    {inst:'drone',vol:0.08,notes:"a1 . . . . . . . | f1 . . . . . . . | d2 . . . . . . . | e2 . . . . . . ."},
    {inst:'choir',vol:0.04,notes:"a3+c4+e4 . . . . . . . | f3+a3+e4 . . . . . . . | d3+a3+f4 . . . . . . . | e3+b3+d4 . . . . . . ."},
    {inst:'bell',vol:0.03,notes:"e5 - - - c5 - - - | - - a4 - - - - - | f5 - - - d5 - - - | - - b4 - - - - -"}]},
  almost:{step:0.34,reverb:0.4,ambience:{gull:14},voices:[   // a clock that ticks and a tune that never gets to its last note
    {inst:'drum',vol:0.07,notes:"w - s - w - s - | w - s - w - s - | w - s - w - s - | w - s - w - - -"},
    {inst:'bass',vol:0.13,notes:"c2 - - - g2 - - - | a1 - - - e2 - - - | f2 - - - c2 - - - | g2 - - - g2 - - -"},
    {inst:'marimba',vol:0.08,notes:"c4 - e4 - g4 - e4 - | c4 - e4 - a4 - e4 - | f4 - a4 - c5 - a4 - | g4 - b4 - d5 - b4 -"},
    {inst:'bell',vol:0.035,notes:"g5 - - e5 - - c5 - | e5 - - c5 - - a4 - | a4 - c5 - f5 - - - | d5 - e5 - f5 - - -"}]},
  giant:{step:0.5,reverb:0.8,ambience:{surf:0.05,cricket:3},voices:[   // he breathes in, he breathes out
    {inst:'drone',vol:0.08,notes:"d2 . . . . . . . | a1 . . . . . . . | a#1 . . . . . . . | a1 . . . . . . ."},
    {inst:'choir',vol:0.04,notes:"d3+f3+a3 . . . . . - - | c3+e3+a3 . . . . . - - | a#2+d3+f3 . . . . . - - | c#3+e3+a3 . . . . . - -"},
    {inst:'lute',vol:0.07,notes:"d4 - a3 - f4 - a3 - | c4 - a3 - e4 - a3 - | a#3 - f3 - d4 - f3 - | c#4 - a3 - e4 - - -"},
    {inst:'whistle',vol:0.03,notes:"- - - - a4 . . . | g4 . . e4 . . - - | f4 . . . d4 . . . | e4 . . . . . - -"}]},
  twogardens:{step:0.3,reverb:0.4,ambience:{bird:5},voices:[   // half a tune: the other half is downstairs
    {inst:'lute',vol:0.09,notes:"g3 - d4 b3 - - | c4 - e4 c4 - - | d4 - f#4 a4 - - | g4 - d4 b3 - - | e3 - b3 g3 - - | c4 - e4 g4 - - | a3 - d4 f#4 - - | g3 - - - - -"},
    {inst:'whistle',vol:0.055,notes:"d5 . b4 g4 . . | - - - - - - | f#5 . d5 a4 . . | - - - - - - | e5 . d5 b4 . . | - - - - - - | a4 . b4 c5 . d5 | b4 . . . . ."},
    {inst:'bass',vol:0.12,notes:"g2 . . d2 . . | c2 . . g2 . . | d2 . . a2 . . | g2 . . d2 . . | e2 . . b1 . . | c2 . . g2 . . | d2 . . d2 . . | g2 . . . . ."}]},
  below:{step:0.3,reverb:0.75,ambience:{creak:10},voices:[   // and here it is
    {inst:'marimba',vol:0.08,notes:"g2 - d3 b2 - - | c3 - e3 c3 - - | d3 - f#3 a3 - - | g3 - d3 b2 - - | e2 - b2 g2 - - | c3 - e3 g3 - - | a2 - d3 f#3 - - | g2 - - - - -"},
    {inst:'squeeze',vol:0.045,notes:"- - - - - - | e4 . c4 g3 . . | - - - - - - | b3 . d4 g4 . . | - - - - - - | g4 . e4 c4 . . | f#4 . e4 d4 . c4 | b3 . . . . ."},
    {inst:'drone',vol:0.06,notes:"g1 . . . . . | c2 . . . . . | d2 . . . . . | g1 . . . . . | e1 . . . . . | c2 . . . . . | d2 . . . . . | g1 . . . . ."}]},
  gardens:{step:0.26,reverb:0.45,ambience:{bird:5},voices:[   // both halves
    {inst:'lute',vol:0.09,notes:"g3 - d4 b3 - - | c4 - e4 c4 - - | d4 - f#4 a4 - - | g4 - d4 b3 - - | e3 - b3 g3 - - | c4 - e4 g4 - - | a3 - d4 f#4 - - | g3 - - - - -"},
    {inst:'whistle',vol:0.055,notes:"d5 . b4 g4 . . | - - - - - - | f#5 . d5 a4 . . | - - - - - - | e5 . d5 b4 . . | - - - - - - | a4 . b4 c5 . d5 | b4 . . . . ."},
    {inst:'squeeze',vol:0.045,notes:"- - - - - - | e4 . c4 g3 . . | - - - - - - | b3 . d4 g4 . . | - - - - - - | g4 . e4 c4 . . | f#4 . e4 d4 . c4 | b3 . . . . ."},
    {inst:'bass',vol:0.14,notes:"g2 . . d2 . . | c2 . . g2 . . | d2 . . a2 . . | g2 . . d2 . . | e2 . . b1 . . | c2 . . g2 . . | d2 . . d2 . . | g2 . . . . ."},
    {inst:'drum',vol:0.1,notes:"d - s t - s | d - s t - s | d - s t - s | d - s t - s | d - s t - s | d - s t - s | d - s t - s | d - - t - -"}]},
  market:{step:0.22,reverb:0.45,ambience:{surf:0.04,creak:8},voices:[   // quick and quiet, on tiptoe
    {inst:'bass',vol:0.15,notes:"e2 - - b2 - - | e2 - - b2 - - | f2 - - c3 - - | e2 - - b2 - - | a2 - - e2 - - | d2 - - a2 - - | f2 - - c3 - - | e2 - - e2 - -"},
    {inst:'lute',vol:0.08,notes:"e4 f4 g#4 b4 - g#4 | a4 g#4 f4 e4 - - | f4 a4 c5 a4 - f4 | g#4 f4 e4 - - - | c5 b4 a4 e4 - a4 | f4 - d4 f4 a4 - | a4 g#4 f4 a4 c5 - | b4 - g#4 e4 - -"},
    {inst:'marimba',vol:0.05,notes:"- - e3 - - g#3 | - - e3 - - b3 | - - f3 - - a3 | - - e3 - - g#3 | - - a3 - - c4 | - - d3 - - f3 | - - f3 - - a3 | - - e3 - - g#3"},
    {inst:'drum',vol:0.09,notes:"d - s w s - | d - s w - s | d - s w s - | d - w w s - | d - s w s - | d - s w - s | d - s w s - | d w - d - s"}]},
  show:{step:0.24,reverb:0.5,ambience:{},voices:[   // a little barrel organ
    {inst:'squeeze',vol:0.05,notes:"c5 - e5 g5 - e5 | f5 - d5 b4 - - | c5 - e5 a5 - g5 | g5 . . . - - | a5 - f5 c5 - f5 | g5 - e5 c5 - e5 | d5 - f5 b4 - d5 | c5 . . . - -"},
    {inst:'bell',vol:0.03,notes:"c6 - - - - - | b5 - - - - - | c6 - - - - - | g5 - - e5 - - | f5 - - - - - | e5 - - - - - | d5 - - - - - | c5 - - g5 - -"},
    {inst:'bass',vol:0.14,notes:"c3 - g3+e4 g2 - g3+e4 | g2 - g3+f4 d3 - g3+f4 | a2 - a3+e4 e2 - a3+e4 | g2 - g3+e4 c3 - g3+e4 | f2 - a3+f4 c3 - a3+f4 | c3 - g3+e4 g2 - g3+e4 | g2 - g3+f4 d3 - g3+f4 | c3 - g3+e4 c3 - -"}]},
  saltrock:{step:0.44,reverb:0.9,ambience:{wind:0.04,surf:0.05},voices:[   // almost nothing: white, and a long way off, the tune from home
    {inst:'choir',vol:0.035,notes:"d3+a3+f#4 . . . . . | g3+b3+d4 . . . . . | b2+f#3+d4 . . . . . | a2+e3+c#4 . . . . ."},
    {inst:'bell',vol:0.045,notes:"- - - - - - | d5 . - a5 . - | g5 . f#5 e5 . - | f#5 . - c#5 . -"},
    {inst:'lute',vol:0.05,notes:"d3 - a3 - - d4 | g3 - b3 - - d4 | b2 - f#3 - - b3 | a2 - e3 - - c#4"}]},
  baddream:{step:0.55,reverb:0.9,ambience:{wind:0.07},voices:[
    {inst:'drone',vol:0.11,notes:"c2 . . . . . . . | c#2 . . . . . . ."},
    {inst:'choir',vol:0.04,notes:"c3+d#3+f#3 . . . . . . . | c#3+e3+g3 . . . . . . ."},
    {inst:'bell',vol:0.03,notes:"c5 - - f#5 - - - - | - - d#5 - - - c#5 -"}]},
  gooddream:{step:0.36,reverb:0.8,ambience:{bird:8},voices:[
    {inst:'choir',vol:0.045,notes:"f3+a3+c4 . . . . . | d3+f3+a3 . . . . . | a#2+d3+f3 . . . . . | c3+e3+g3 . . . . ."},
    {inst:'bell',vol:0.045,notes:"c5 f5 a5 c6 a5 f5 | a4 d5 f5 a5 f5 d5 | a#4 d5 f5 a#5 f5 d5 | c5 e5 g5 a#5 g5 e5"},
    {inst:'whistle',vol:0.04,notes:"a5 . . . g5 f5 | f5 . . . . . | d5 . . f5 . a5 | g5 . . . . ."}]},
  noon:{step:0.2,reverb:0.4,ambience:{gull:12},voices:[   // and here it does
    {inst:'bass',vol:0.16,notes:"c2 - - g2 - - | c2 - - g2 - - | f2 - - c2 - - | g2 - - d2 - - | c2 - - g2 - - | a1 - - e2 - - | f2 - - g2 - - | c2 - - c2 - -"},
    {inst:'lute',vol:0.08,notes:"- c4+e4 c4+e4 - c4+e4 - | - c4+e4 c4+e4 - c4+e4 - | - c4+f4 c4+f4 - c4+f4 - | - b3+d4 b3+d4 - b3+d4 - | - c4+e4 c4+e4 - c4+e4 - | - c4+e4 c4+e4 - c4+e4 - | - c4+f4 c4+f4 - b3+d4 - | - c4+e4 - c4+e4 - -"},
    {inst:'whistle',vol:0.05,notes:"g4 . c5 e5 . d5 | c5 . g4 e4 . g4 | a4 . c5 f5 . e5 | d5 . . . . . | g4 . c5 e5 . d5 | c5 . e5 a5 . g5 | f5 e5 d5 b4 c5 d5 | c5 . . . . ."},
    {inst:'bell',vol:0.035,notes:"c5 - - - - - | g5 - - - - - | f5 - - - - - | g5 - - d5 - - | c5 - - - - - | a5 - - - - - | f5 - - g5 - - | c6 - - c5 - -"},
    {inst:'drum',vol:0.12,notes:"d - s t - s | d - s t - s | d - s t - s | d - s t s s | d - s t - s | d - s t - s | d - s t - s | d - t d - -"}]},
});
