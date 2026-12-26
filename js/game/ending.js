"use strict";

/* ---------- the ending: he rows off, a last look round the island, and what he finds in the fog ----------
   Played as one script once the boat has everything it needs. Nothing here is saved: a game left
   half-way through it goes on from the beach, with the boat ready. */
// Where the boat is: ashore, afloat (off the sand), rowing, gone, and then at sea: in the fog, at the ship, turning back.
let voyage='ashore';
let alongside=false;  // out at sea, he has stopped rowing
let crabBack=false;   // the crab has come back to the beach, to see him off
let tune='';          // the music for this part of it (js/game/music.js)
function endingReset(){voyage='ashore';alongside=crabBack=false;tune='';}

async function sailAway(){
  await launchBoat();
  await rowOut();
  await meanwhile();
  await inTheFog();
  finish();
}
// He goes to x,y on foot.
async function goOver(x,y){
  const ms=Math.hypot(x-hero.x,y-hero.y)/WALK_SPEED;walkTo(x,y);await wait(ms+80);
  Object.assign(hero,{x,y,tx:x,ty:y,walking:false,route:[]});
}
// Two shoves: at the first it only gives a little.
async function launchBoat(){
  await goOver(112,125);hero.face=-1;await pose('bend');
  await Promise.all([say('fennimore',"And... heave!"),wait(900).then(()=>{Sound.sfx('creak');return animate('boat budges',900);})]);
  await wait(300);
  await say('fennimore',"Move, you overgrown soup bowl!");
  flags().launched=true;voyage='afloat';tune='leaving';Sound.sfx('launch');
  await Promise.all([animate('boat slides',1500),wait(250).then(unpose)]);
  await goOver(92,104);
  await hop(52,97,20,650);
  hero.hidden=true;await animate('boat rocks',900);
}
async function rowOut(){
  voyage='rowing';
  await Promise.all([animate('rows out',9500),wait(4800).then(()=>{crabBack=true;return animate('crab comes back',4000);})]);
  voyage='gone';
  await animate('crab waves',2400);await wait(500);
}
// A look at another room, without him in it.
async function lookIn(id){state.room=id;hero.hidden=true;fade=1;await wait(900);}
async function meanwhile(){
  await lookIn('tavern');
  await say('hardtack',"I let him win, you know. HAR!");
  await say('molly',"Course you did, Horatio.");
  await wait(500);
  await lookIn('jungle');
  await say('barnaby',"Two warm feet! Best trade I ever made.");
  await animate('barnaby jigs',1500);
  await lookIn('dock');
  await say('pruitt',"One dinghy. One cook. Departed.");
  await stamp();await wait(300);
  await say('pruitt',"...Next!");
  await wait(700);Sound.sfx('skraw');await say('seagull',"SKRAW!");
  await wait(300);
}
async function inTheFog(){
  voyage='in the fog';tune='fog';state.room='sea';fade=1;
  await animate('rows in',5000);alongside=true;
  await say('fennimore',"Straight ahead, says the compass. It's not been wrong yet. Mind you, it's been five minutes.");
  Sound.sfx('buoy');await wait(700);Sound.sfx('creak');
  await animate('ship looms',4000);
  voyage='at the ship';
  await say('fennimore',"My ship! You came back for me!");
  await say('sailor',"Fennimore? We thought you were in the galley!");
  await wait(500);
  await say('fennimore',"Then who's been making the soup?");
  await say('sailor',"Nobody. It's been hot water.");
  tune='hush';await wait(900);
  await say('sailor',"We did wonder why it tasted better.");
  await wait(2400);
  await say('fennimore',"...I'm going back.");
  await wait(500);
  voyage='turning back';const off=animate('rows off',13500);Sound.sfx('splash');
  await wait(1100);
  await say('sailor',"Wait! What's for dinner?");
  await say('fennimore',"Hot water!");
  tune='finale';
  await Promise.all([off,wait(FINALE_CHORD)]);   // the card comes up on the last chord
}
