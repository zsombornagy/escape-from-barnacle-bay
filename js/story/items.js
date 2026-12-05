"use strict";

/* ---------- items ---------- */
const ITEMS={stick:'driftwood stick',coconut:'coconut',bottle:'bottle',cork:'cork',note:'soggy note',rod:'fishing rod',boot:'soggy boot',coin:'gold doubloon',biscuit:"ship's biscuit",form:'Form 7-B',sform:'signed Form 7-B',key:'brass key',oars:'oars',compass:'compass'};
async function openBottle(){del('bottle');add('cork');add('note');await say('P',"I pull out the cork and shake the note free.");}
async function openBoot(){if(F().bootEmpty)return say('P',"Empty. Just seawater and regret.");F().bootEmpty=true;add('coin');await say('P',"I tip the boot upside down. Out falls a gold doubloon! The ocean pays dividends.");}
const INV={
  stick:{look:"A sturdy piece of driftwood. Good for reaching things. And poking things."},
  coconut:{look:"A hard, hairy coconut.",open:"Without a machete? I'd break a tooth. Or a hand.",use1:"I'm not hungry enough to fight a coconut."},
  bottle:{look:"A green bottle, corked tight. There's a rolled-up note inside!",open:openBottle,use1:openBottle},
  cork:{look:"A chunky cork. Good for plugging things up."},
  note:{look:async()=>{await say('P',"It's a torn page: 'BOASTING FOR BEGINNERS, Lesson 3.'");await say('P',"'Should a braggart crow about how fast his ship is, simply reply: Pity it spends all its time running away.'");F().know_c3=true;await say('P',"The rest of the book is presumably fish food.");},use1:"It's a note. I read it, I don't use it.",open:"It's already unrolled."},
  rod:{look:"A fishing rod. Never caught a fish, apparently. Only junk.",use1:"I need to use it WITH some water."},
  boot:{look:()=>say('P',F().bootEmpty?"A soggy, empty old boot. A left one, if that matters to anyone.":"A soggy old left boot. Something rattles around inside it."),open:openBoot,use1:openBoot},
  coin:{look:"A gold doubloon. My entire fortune.",use1:"There's nothing to spend it on in my pocket."},
  biscuit:{look:"A ship's biscuit. Hard enough to stop a cannonball.",use1:"I'd break my teeth. And I have standards."},
  form:{look:"Form 7-B: Application for Departure. Requires the signature of the island's most senior resident."},
  sform:{look:"Form 7-B, signed by old Barnaby. It's mostly a muddy thumbprint, but it counts."},
  key:{look:"A brass key. For the padlock on the rowboat."},
  oars:{look:"A pair of oars. Essential rowing equipment, I'm told."},
  compass:{look:"Captain Hardtack's enchanted compass. It glows faintly and points straight through any fog.",use1:"It points... that way. Out to sea. Where the boat is."},
};

/* ---------- default lines ---------- */
const DEF={look:["Nothing special about it.","Yep. That's definitely a thing."],pick:["I don't think I can pick that up.","Nah.","It's not going anywhere, and neither am I with it."],
  open:["That doesn't open.","I can't open that."],close:["That doesn't close.","It's not open."],push:["It won't budge.","Pushing it achieves nothing. Story of my life."],
  talk:["I don't think it's much of a talker.","Talking to objects. The island is getting to me."],walk:[""]};
const INVDEF={pick:["I already have it."],talk:["It's not much of a conversationalist."],push:["I push it around my pocket. Fun."],close:["It's not open."],open:["It doesn't open."]};
const NO_USE=["That doesn't work.","I don't see how those go together.","That would be silly. Even for me."];
const NO_USE1=["I can't use that by itself.","Use it how, exactly?"];
const NO_GIVE_P=["I don't think they want that.","They don't seem interested."];
