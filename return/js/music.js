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
  noon:{step:0.2,reverb:0.4,ambience:{gull:12},voices:[   // and here it does
    {inst:'bass',vol:0.16,notes:"c2 - - g2 - - | c2 - - g2 - - | f2 - - c2 - - | g2 - - d2 - - | c2 - - g2 - - | a1 - - e2 - - | f2 - - g2 - - | c2 - - c2 - -"},
    {inst:'lute',vol:0.08,notes:"- c4+e4 c4+e4 - c4+e4 - | - c4+e4 c4+e4 - c4+e4 - | - c4+f4 c4+f4 - c4+f4 - | - b3+d4 b3+d4 - b3+d4 - | - c4+e4 c4+e4 - c4+e4 - | - c4+e4 c4+e4 - c4+e4 - | - c4+f4 c4+f4 - b3+d4 - | - c4+e4 - c4+e4 - -"},
    {inst:'whistle',vol:0.05,notes:"g4 . c5 e5 . d5 | c5 . g4 e4 . g4 | a4 . c5 f5 . e5 | d5 . . . . . | g4 . c5 e5 . d5 | c5 . e5 a5 . g5 | f5 e5 d5 b4 c5 d5 | c5 . . . . ."},
    {inst:'bell',vol:0.035,notes:"c5 - - - - - | g5 - - - - - | f5 - - - - - | g5 - - d5 - - | c5 - - - - - | a5 - - - - - | f5 - - g5 - - | c6 - - c5 - -"},
    {inst:'drum',vol:0.12,notes:"d - s t - s | d - s t - s | d - s t - s | d - s t s s | d - s t - s | d - s t - s | d - s t - s | d - t d - -"}]},
});
