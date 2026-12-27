"use strict";

/* ---------- moments of the story to jump to, on F4 with ?debug: the start of every chapter ---------- */
GAME.moments=CHAPTERS.map((c,i)=>({name:c.card,room:c.room,at:c.at.slice(0,2),
  gets:i?CHAPTERS[i-1].keeps||[]:[],play:()=>startChapter(i)}));
