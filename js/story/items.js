"use strict";

/* ---------- items ---------- */
const ITEMS={stick:'driftwood stick',coconut:'coconut',bottle:'bottle',cork:'cork',note:'soggy note',rod:'fishing rod',boot:'soggy boot',coin:'gold doubloon',biscuit:"ship's biscuit",form:'Form 7-B',sform:'signed Form 7-B',key:'brass key',oars:'oars',compass:'compass'};
async function openBottle(){del('bottle');add('cork');add('note');await say('fennimore',"I pull out the cork and shake the note free.");}
async function openBoot(){if(F().bootEmpty)return say('fennimore',"Empty. Just seawater and regret.");F().bootEmpty=true;add('coin');await say('fennimore',"I tip the boot upside down. Out falls a gold doubloon! The ocean pays dividends.");}
const INV={
  stick:{look:["A sturdy piece of driftwood. Good for reaching things. And poking things.","Still a stick. I've grown rather fond of it.","If I ever open a restaurant, this stick gets a table by the window."]},
  coconut:{look:["A hard, hairy coconut.","It's like a tiny, furious cannonball.","Somewhere on this island, someone wants this more than I do."],open:"Without a machete? I'd break a tooth. Or a hand.",use1:"I'm not hungry enough to fight a coconut."},
  bottle:{look:["A green bottle, corked tight. There's a rolled-up note inside!","The note's still in there, waving at me through the glass.","A message in a bottle. Either a treasure map or someone's shopping list."],open:openBottle,use1:openBottle},
  cork:{look:["A chunky cork. Good for plugging things up.","It smells faintly of vinegar. Somebody's wine went off.","A cork without a bottle. Like a lid without a pan. Tragic, really."]},
  note:{look:async()=>{await say('fennimore',"It's a torn page: 'BOASTING FOR BEGINNERS, Lesson 3.'");await say('fennimore',"'Should a braggart crow about how fast his ship is, simply reply: Pity it spends all its time running away.'");F().know_c3=true;await say('fennimore',"The rest of the book is presumably fish food.");},use1:"It's a note. I read it, I don't use it.",open:"It's already unrolled."},
  rod:{look:["A fishing rod. Never caught a fish, apparently. Only junk.","The line's tangled, the hook's rusty and the reel squeaks. Perfect.","Thirty years of junk. Maybe I'll be the one to land a fish. Or more junk."],use1:"I need to use it WITH some water."},
  boot:{look:()=>say('fennimore',F().bootEmpty?nth('boot-empty',["A soggy, empty old boot. A left one, if that matters to anyone.","It squelches. I'd rather it didn't.","Somewhere out there is a cold right foot that misses this."]):nth('boot',["A soggy old left boot. Something rattles around inside it.","It rattles again when I shake it. Either treasure or a very small crab.","Still rattling. Curiosity is getting the better of me."])),open:openBoot,use1:openBoot},
  coin:{look:["A gold doubloon. My entire fortune.","I bit it. Definitely gold. Definitely tasted of boot.","One doubloon. Enough for a very small treat. Or one very hard biscuit."],use1:"There's nothing to spend it on in my pocket."},
  biscuit:{look:["A ship's biscuit. Hard enough to stop a cannonball.","I tapped it on my head. My head lost.","No human could eat this. A beak, on the other hand..."],use1:"I'd break my teeth. And I have standards."},
  form:{look:["Form 7-B: Application for Departure. Requires the signature of the island's most senior resident.","There's a box for 'reason for leaving'. I'd write 'everything', but it's a very small box.","'Most senior resident.' Someone very old, then. Probably somewhere out of the way."]},
  sform:{look:["Form 7-B, signed by old Barnaby. It's mostly a muddy thumbprint, but it counts.","I hold it up to the light. Yes. Still mostly thumb.","A signed form! Pruitt is going to be thrilled. Or as thrilled as Pruitt gets."]},
  key:{look:["A brass key. For the padlock on the rowboat.","It smells of Pruitt's booth. Ink and disappointment.","Small key, big freedom. Like the key to the larder."]},
  oars:{look:["A pair of oars. Essential rowing equipment, I'm told.","Two oars. One for each side, if I've got this right.","How they fit in my pocket, I'll never know. Best not to ask."]},
  compass:{look:["Captain Hardtack's enchanted compass. It glows faintly and points straight through any fog.","It's humming. Or I'm humming. I'm very happy, so it's hard to tell.","It points out to sea, and the sea points home. Roughly."],use1:"It points... that way. Out to sea. Where the boat is."},
};

/* ---------- default lines ---------- */
const DEF={look:["Nothing special about it.","Yep. That's definitely a thing."],pick:["I don't think I can pick that up.","Nah.","It's not going anywhere, and neither am I with it."],
  open:["That doesn't open.","I can't open that."],close:["That doesn't close.","It's not open."],push:["It won't budge.","Pushing it achieves nothing. Story of my life."],
  talk:["I don't think it's much of a talker.","Talking to objects. The island is getting to me."],walk:[""]};
const INVDEF={pick:["I already have it."],talk:["It's not much of a conversationalist."],push:["I push it around my pocket. Fun."],close:["It's not open."],open:["It doesn't open."]};
const NO_USE=["That doesn't work.","I don't see how those go together.","That would be silly. Even for me."];
const NO_USE1=["I can't use that by itself.","Use it how, exactly?"];
const NO_GIVE_P=["I don't think they want that.","They don't seem interested."];
