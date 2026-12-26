"use strict";

/* ---------- this game's own themes, written as in ../js/game/music.js ---------- */
Object.assign(SONGS,{
  lamp:{step:0.36,reverb:0.6,ambience:{wind:0.05,creak:9},voices:[ // a music box, going round with the lamp
    {inst:'bell',vol:0.05,notes:"d5 - a5 f5 - a5 | e5 - a5 g5 - e5 | f5 - d5 a4 - d5 | c#5 - e5 a5 - - | a#4 - d5 f5 - d5 | c5 - e5 g5 - e5 | a4 - c#5 e5 - g5 | f5 - d5 d5 - -"},
    {inst:'lute',vol:0.07,notes:"d3 - a3 - f4 - | a2 - e3 - c#4 - | d3 - a3 - f4 - | a2 - e3 - g3 - | a#2 - f3 - d4 - | c3 - g3 - e4 - | a2 - e3 - c#4 - | d3 - a3 - d4 -"},
    {inst:'choir',vol:0.03,notes:"d3+f3+a3 . . . . . | c#3+e3+a3 . . . . . | d3+f3+a3 . . . . . | c#3+e3+a3 . . . . . | a#2+d3+f3 . . . . . | c3+e3+g3 . . . . . | c#3+e3+a3 . . . . . | d3+f3+a3 . . . . ."}]},
  crypt:{step:0.46,reverb:0.8,ambience:{wind:0.04,cricket:7},voices:[
    {inst:'drone',vol:0.09,notes:"d2 . . . . . . . | . . . . . . . . | a#1 . . . . . . . | a1 . . . . . . ."},
    {inst:'choir',vol:0.045,notes:"d3+f3+a3 . . . . . . . | d3+g3+a#3 . . . . . . . | d3+f3+a#3 . . . . . . . | c#3+e3+a3 . . . . . . ."},
    {inst:'bell',vol:0.04,notes:"a4 - - - f4 - - - | g4 - - - - - d5 - | f4 - - - a#4 - - - | a4 - - - c#5 - - -"},
    {inst:'bass',vol:0.1,notes:"d2 - - - - - d2 - | - - - - g2 - - - | a#1 - - - - - f2 - | a1 - - - a1 - - -"}]},
  kitchen:{step:0.24,reverb:0.5,ambience:{wind:0.02},voices:[ // pots, pans and a tune to stir to
    {inst:'bass',vol:0.16,notes:"d2 - - a2 - - | d2 - - a2 - - | g2 - - d3 - - | a2 - - e2 - - | d2 - - a2 - - | f2 - - c3 - - | a#2 - - a2 - - | d2 - - - - -"},
    {inst:'lute',vol:0.09,notes:"d4 f4 a4 d5 a4 f4 | d4 f4 a4 e5 a4 f4 | g3 a#3 d4 g4 d4 a#3 | a3 c#4 e4 a4 e4 c#4 | d4 f4 a4 d5 a4 f4 | f3 a3 c4 f4 c4 a3 | a#3 d4 f4 a3 c#4 e4 | d4 - f4 d4 - -"},
    {inst:'squeeze',vol:0.035,notes:"- - - - - - | a4 . . d5 . . | a#4 . . g4 . . | a4 . . . . . | - - - - - - | c5 . . f5 . . | d5 . . c#5 . . | d5 . . . . ."},
    {inst:'drum',vol:0.12,notes:"d - s w - s | d - s w - s | d - s w - s | d - s w w s | d - s w - s | d - s w - s | d - s w - s | d - w w - -"}]},
  inspector:{step:0.3,reverb:0.35,ambience:{},voices:[ // she keeps very good time
    {inst:'bass',vol:0.18,notes:"d2 - d2 - d2 - d2 - | d2 - d2 - d2 - c#2 - | a#1 - a#1 - a#1 - a#1 - | a1 - a1 - a1 - c#2 -"},
    {inst:'drum',vol:0.13,notes:"w - s - w - s - | w - s - w - s - | w - s - w - s - | w - s - w s s s"},
    {inst:'squeeze',vol:0.045,notes:"d4 - f4 - a4 - f4 - | d4 - f4 - g4 - e4 - | d4 - f4 - a#4 - f4 - | e4 - a4 - g4 - e4 -"},
    {inst:'bell',vol:0.03,notes:"- - - - - - - a5 | - - - - - - - g5 | - - - - - - - f5 | - - - - - - - e5"}]},
});
