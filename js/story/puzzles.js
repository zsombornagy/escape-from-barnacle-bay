"use strict";

/* ---------- puzzle scripts ---------- */
async function plugHole(){if(F().plugged)return say('fennimore',"It's already plugged.");del('cork');F().plugged=true;await say('fennimore',"I jam the cork into the hole. A perfect fit! Well... a fit.");}
async function unlock(){if(F().unchained)return say('fennimore',"It's already unlocked.");del('key');F().unchained=true;await say('fennimore',"*click* The padlock pops open and the chain clatters to the sand.");}
async function tryLaunch(){
  const f=F();
  if(!f.plugged)return say('fennimore',"There's a hole in the hull. I'd sink before I got my socks wet.");
  if(!f.unchained)return say('fennimore',"It's chained to that rock. Somebody really doesn't want this boat stolen.");
  if(!has('oars'))return say('fennimore',"I can't row without oars. I tried paddling with my hands once. Never again.");
  if(!has('compass'))return say('fennimore',"In that fog I'd just row in circles. I need some way to find my way.");
  await say('fennimore',"Hole plugged. Chain off. Oars ready. Compass glowing.");
  await say('fennimore',"Barnacle Bay... it's been damp.");
  P.hidden=true;f.launched=true;f.boatT=performance.now();
  await wait(4600);
  ended=true;try{localStorage.removeItem(SAVE);}catch(e){}
  $('end').style.display='flex';Voice.play('narrator',narrationText('end'));
}
async function buyBiscuit(){
  if(!has('coin'))return say('quibble',"No doubloon, no biscuit.");
  del('coin');add('biscuit');F().bought=true;
  await say('quibble',"A doubloon! Splendid. One ship's biscuit, freshly baked in... let me see... 1712.");
}
async function giveBoot(){
  const f=F();del('boot');f.happy=true;
  await say('barnaby',"Me BOOT! Me beautiful left boot!");
  await say('fennimore',"I fished it out of the harbour.");
  if(!f.bootEmpty){f.bootEmpty=true;add('coin');await say('barnaby',"Eh? There's a doubloon rattlin' around in here. Not mine. Here, take it.");}
  await say('barnaby',"Ahhh. Warm toes for the first time in three years. Thank ye, lad. Ye've warmed an old man's heart. Well. Mainly his foot.");
}
async function signForm(){
  if(!F().happy){await say('barnaby',"Sign? Paperwork? With me left foot freezin'? Not a chance.");return say('barnaby',"Bring me a bit of comfort first, then we'll talk.");}
  await say('barnaby',"Senior resident's signature, is it? Gimme that.");
  del('form');add('sform');await say('barnaby',"*scribble* *smudge* *lick* There. That's me mark.");
}
