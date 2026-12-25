"use strict";

/* ---------- the Boast Battle ----------
   Hardtack makes three boasts; the hero must answer each with the comeback that cuts it down.
   The comebacks are learned around the island (flags know_c1..c3); without one, only lame
   answers are on offer. */
const BOASTS=[
  {b:"I once wrestled a sea serpent with my bare hands!",c:'c1',r:"WHAT?! Who told you about the hose?!"},
  {b:"Grown men tremble at the very sound of my name!",c:'c2',r:"Grrr... they're NOT laughing. Are they laughing?"},
  {b:"My ship is the fastest vessel on the seven seas!",c:'c3',r:"It's not running away! It's... strategically retreating!"},
];
const COMEBACK={c1:"I heard about that. It was a garden hose, and the hose won.",c2:"That's because they're trying so hard not to laugh.",c3:"Pity it spends all its time running away."};
const LAME=["Oh yeah? Well... so's your face!","Well, I once peeled forty onions without crying!","...Nice hat, though.","That's nothing. You should see my soufflé.","My mum says I'm very brave.","Oh yeah? Well... I own three ladles!"];
let dueling=false; // true during a Boast Battle, so the music can change
// Won or lost, there's nothing more to say after it: it ends the conversation it was started from.
async function battle(){dueling=true;try{await duel();}finally{dueling=false;}return 'over';}
async function duel(){
  await say('hardtack',"HAR! A challenger! Prepare yourself, cook, to be out-bragged by Captain Hardtack!");
  for(const b of BOASTS){
    await say('hardtack',b.b);
    const known=['c1','c2','c3'].filter(k=>flags()['know_'+k]).map(k=>({t:COMEBACK[k],k}));
    const lame=shuffle(LAME.slice()).slice(0,3).map(t=>({t,k:null}));
    const opts=shuffle(known.concat(lame));
    const i=await choose(opts.map(o=>o.t));
    await say('fennimore',opts[i].t);
    if(opts[i].k!==b.c){
      if(opts[i].k)await say('hardtack',"HA! That doesn't even answer my boast! Were you even listening?");
      else await say('hardtack',oneOf(["HAR HAR HAR! Pathetic!","Is that the best you've got? HA!","My grandmother has better comebacks. And she's a ship's figurehead."]));
      await say('hardtack',"Come back when you've got some REAL comebacks, cook.");
      return;
    }
    await say('hardtack',b.r);
  }
  flags().won=true;dueling=false;
  await say('hardtack',"Impossible... beaten... by a COOK?!");
  await say('molly',"Ha! About time someone took you down a peg, Horatio.");
  await say('hardtack',"Bah! A deal's a deal. Take the compass. May it point you far, FAR away from me.");
  take('compass');
  await say('fennimore',"Got the compass!");
}
