"use strict";

/* ---------- original chiptune themes ----------
   One token per step: a note such as "a4" or "f#3", "." to hold it, "-" to rest.
   Percussion uses "k" (kick), "s" (snare) and "h" (hat).
   Every voice in a song has the same number of steps. "|" only marks bars.     */
const SONGS={
  title:{step:0.21,voices:[
    {wave:'square',vol:0.10,notes:"d4 . a4 . f4 e4 | d4 . . . a3 . | c4 . e4 . g4 . | f4 . e4 . c4 . | d4 . a4 . c5 a#4 | a4 . . . f4 . | g4 . f4 e4 d4 c#4 | d4 . . . - -"},
    {wave:'triangle',vol:0.22,notes:"d3 . a2 . d3 . | d3 . a2 . f2 . | c3 . g2 . c3 . | c3 . g2 . e2 . | d3 . a2 . d3 . | f2 . c3 . f2 . | g2 . a#2 . a2 . | d3 . . . - -"},
    {wave:'noise',vol:0.09,notes:"k - h - h - | s - h - h - | k - h - h - | s - h - h h | k - h - h - | s - h - h - | k - h - s - | k - - - - -"},
  ]},
  beach:{step:0.27,voices:[
    {wave:'triangle',vol:0.17,notes:"e5 . . g5 . . e5 . | d5 . . . c5 . . . | a4 . . c5 . . e5 . | d5 . . . . . - - | e5 . . g5 . . a5 . | g5 . . . e5 . . . | f5 . e5 . d5 . b4 . | c5 . . . . . - -"},
    {wave:'sine',vol:0.22,notes:"c3 . . . g3 . . . | e3 . . . g3 . . . | f3 . . . c4 . . . | g3 . . . d3 . . . | c3 . . . g3 . . . | a2 . . . e3 . . . | f3 . . . g3 . . . | c3 . . . g2 . . ."},
    {wave:'square',vol:0.025,notes:"- e4 g4 e4 - e4 g4 e4 | - e4 g4 e4 - e4 g4 e4 | - f4 a4 f4 - f4 a4 f4 | - d4 g4 d4 - d4 g4 d4 | - e4 g4 e4 - e4 g4 e4 | - e4 a4 e4 - e4 a4 e4 | - f4 a4 f4 - d4 g4 d4 | - e4 g4 e4 - e4 g4 -"},
  ]},
  dock:{step:0.25,voices:[
    {wave:'square',vol:0.065,notes:"a4 . . e4 a4 b4 | c5 . . b4 . a4 | g4 . . d4 g4 a4 | b4 . . . . - | a4 . . c5 e5 . | d5 . c5 b4 . g4 | a4 . b4 g#4 . e4 | a4 . . . . -"},
    {wave:'triangle',vol:0.23,notes:"a2 . . e3 . . | a2 . . e3 . . | g2 . . d3 . . | g2 . . d3 . . | a2 . . e3 . . | g2 . . d3 . . | f2 . . e2 . . | a2 . . e2 . ."},
    {wave:'sine',vol:0.08,notes:"- - c4 - c4 - | - - c4 - c4 - | - - b3 - b3 - | - - b3 - b3 - | - - c4 - c4 - | - - b3 - b3 - | - - a3 - g#3 - | - - c4 - - -"},
  ]},
  tavern:{step:0.15,voices:[
    {wave:'square',vol:0.075,notes:"d5 . d5 f#5 . a5 | g5 f#5 e5 d5 . a4 | b4 . d5 g5 . f#5 | e5 . . a4 b4 c#5 | d5 . f#5 a5 . b5 | a5 g5 f#5 g5 . b4 | a4 d5 f#5 e5 . c#5 | d5 . . d5 - -"},
    {wave:'triangle',vol:0.23,notes:"d3 - - a2 - - | d3 - - f#3 - - | g2 - - d3 - - | a2 - - e3 - - | d3 - - a2 - - | g2 - - b2 - - | a2 - - a2 - - | d3 - - d3 - -"},
    {wave:'square',vol:0.03,notes:"- f#4 f#4 - f#4 f#4 | - f#4 f#4 - f#4 f#4 | - g4 g4 - g4 g4 | - e4 e4 - e4 e4 | - f#4 f#4 - f#4 f#4 | - g4 g4 - g4 g4 | - f#4 f#4 - e4 e4 | - f#4 f#4 f#4 - -"},
    {wave:'noise',vol:0.10,notes:"k - h s - h | k - h s - h | k - h s - h | k - h s h h | k - h s - h | k - h s - h | k - h s - h | k - k s - -"},
  ]},
  shop:{step:0.24,voices:[
    {wave:'sine',vol:0.16,notes:"e5 b5 g5 e5 f#5 d#5 | e5 - b4 - - - | c5 g5 e5 c5 d#5 b4 | e5 - - - - - | a5 e5 c5 a5 b5 f#5 | g5 - e5 - - - | f#5 c5 a4 f#5 d#5 f#5 | e5 - - - - -"},
    {wave:'triangle',vol:0.18,notes:"e3 - - b2 - - | e3 - - b2 - - | c3 - - g2 - - | e3 - - b2 - - | a2 - - e3 - - | e3 - - b2 - - | f#3 - - b2 - - | e3 - - - - -"},
  ]},
  jungle:{step:0.30,voices:[
    {wave:'triangle',vol:0.14,notes:"a4 . - c5 . - d#5 . | e5 . . . - - - - | g4 . - a4 . - c5 . | b4 . . . - - - - | a4 . - e5 . - d5 . | c5 . a4 . - - - - | f4 . - g#4 . - b4 . | a4 . . . - - - -"},
    {wave:'sine',vol:0.25,notes:"a2 . . . . . e2 . | a2 . . . - - - - | g2 . . . . . d2 . | e2 . . . - - - - | a2 . . . . . e2 . | f2 . . . - - - - | d2 . . . . . e2 . | a2 . . . - - - -"},
    {wave:'noise',vol:0.07,notes:"k - - h - - k - | s - h - - h - - | k - - h - - k - | s - h - h - - - | k - - h - - k - | s - h - - h - - | k - - h - - k - | s - h - - - h h"},
  ]},
  battle:{step:0.13,voices:[
    {wave:'square',vol:0.07,notes:"e4 e4 g4 e4 a4 e4 g4 e4 | e4 e4 g4 e4 b4 a4 g4 f#4 | c4 c4 e4 c4 g4 c4 e4 c4 | b3 b3 d#4 f#4 b4 . a4 f#4"},
    {wave:'sawtooth',vol:0.07,notes:"e2 - e3 - e2 - e3 - | e2 - e3 - e2 - e3 - | c2 - c3 - c2 - c3 - | b1 - b2 - b1 - b2 -"},
    {wave:'noise',vol:0.12,notes:"k h s h k k s h | k h s h k k s h | k h s h k k s h | k h s h k s s s"},
  ]},
  ending:{step:0.22,voices:[
    {wave:'square',vol:0.08,notes:"g4 . c5 . e5 . g5 . | f5 . e5 . d5 . . . | e5 . c5 . a4 . c5 . | d5 . . . . . - - | g4 . c5 . e5 . g5 . | a5 . g5 . f5 . e5 . | d5 . e5 . d5 . b4 . | c5 . . . . . - -"},
    {wave:'triangle',vol:0.23,notes:"c3 . g3 . c3 . g3 . | g2 . d3 . g2 . d3 . | a2 . e3 . f2 . c3 . | g2 . d3 . g2 . b2 . | c3 . g3 . c3 . g3 . | f2 . c3 . f2 . c3 . | g2 . d3 . g2 . d3 . | c3 . g2 . c3 . . ."},
    {wave:'noise',vol:0.08,notes:"k - h - s - h - | k - h - s - h - | k - h - s - h - | k - h - s - h h | k - h - s - h - | k - h - s - h - | k - h - s - h - | k - h - k - - -"},
  ]},
};
