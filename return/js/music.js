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
