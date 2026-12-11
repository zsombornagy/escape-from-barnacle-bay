"use strict";

/* ---------- Escape from Barnacle Bay: how it starts, and which music plays when ---------- */
GAME={
  saveKey:'barnacle_bay_save_v1',
  hero:'fennimore',
  start:{room:'beach',x:112,y:134},
  titleRoom:'beach',
  async intro(){
    await wait(700);
    await say('fennimore',"Ugh... my head... where is everyone?");
    await say('fennimore',"The Gilded Gull is GONE! I dozed off in the dinghy, and the tow rope must have come loose!");
    await say('fennimore',"They sailed on without me. With my secret chowder recipe!");
    await say('fennimore',"Right. I need to get off this island.");
  },
  // a game saved as the boat was leaving starts again on the beach, boat and all
  onStart(){flags().launched=false;dueling=false;},
  music(){return ended||flags().launched?'ending':dueling?'battle':state.room;},
};
