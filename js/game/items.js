"use strict";

/* ---------- the things Fennimore can carry: name, 14x14 icon ([x,y,w,h,colour] boxes), and what the verbs do ---------- */
defineItem('stick',{name:'driftwood stick',
  icon:[[2,11,3,2,'#8a6a3a'],[4,9,3,2,'#a07c46'],[6,7,3,2,'#8a6a3a'],[8,5,3,2,'#a07c46'],[10,2,2,3,'#8a6a3a'],[10,8,3,1,'#8a6a3a']],
  look:["A sturdy piece of driftwood. Good for reaching things. And poking things.","Still a stick. I've grown rather fond of it.","If I ever open a restaurant, this stick gets a table by the window."]});
defineItem('coconut',{name:'coconut',
  icon:[[4,3,6,9,'#5a3a1a'],[3,5,8,5,'#5a3a1a'],[5,4,3,2,'#8a5f34'],[6,7,1,1,'#1a0e06'],[8,7,1,1,'#1a0e06'],[7,9,1,1,'#1a0e06']],
  look:["A hard, hairy coconut.","It's like a tiny, furious cannonball.","Somewhere on this island, someone wants this more than I do."],open:"Without a machete? I'd break a tooth. Or a hand.",useAlone:"I'm not hungry enough to fight a coconut.",close:"It's never been more closed. That's the trouble with coconuts."});
defineItem('bottle',{name:'bottle',main:'open',
  icon:[[6,1,2,2,'#c89a5a'],[6,3,2,2,'#3f9a62'],[4,5,6,8,'#2f7a4a'],[5,7,4,3,'#e8e0c8'],[5,5,1,2,'#8fe0b0']],
  look:["A green bottle, corked tight. There's a rolled-up note inside!","The note's still in there, waving at me through the glass.","A message in a bottle. Either a treasure map or someone's shopping list."],open:openBottle,useAlone:openBottle,close:"It's corked tighter than my old head chef's wallet."});
defineItem('cork',{name:'cork',
  icon:[[4,4,6,3,'#d8ae6c'],[5,7,4,4,'#b8884c'],[6,5,1,1,'#8a6030'],[8,8,1,1,'#8a6030']],
  look:["A chunky cork. Good for plugging things up.","It smells faintly of vinegar. Somebody's wine went off.","A cork without a bottle. Like a lid without a pan. Tragic, really."]});
defineItem('note',{name:'soggy note',
  icon:[[3,2,8,10,'#e8dcb8'],[4,4,6,1,'#6a5a4a'],[4,6,5,1,'#6a5a4a'],[4,8,6,1,'#6a5a4a'],[9,10,2,2,'#b8a880']],
  look:async()=>{await say('fennimore',"It's a torn page: 'BOASTING FOR BEGINNERS, Lesson 3.'");await say('fennimore',"'Should a braggart crow about how fast his ship is, simply reply: Pity it spends all its time running away.'");flags().know_c3=true;await say('fennimore',"The rest of the book is presumably fish food.");},useAlone:"It's a note. I read it, I don't use it.",open:"It's already unrolled."});
defineItem('rod',{name:'fishing rod',
  icon:[[2,11,3,2,'#555'],[4,9,2,2,'#a07a40'],[6,7,2,2,'#a07a40'],[8,5,2,2,'#a07a40'],[10,3,1,2,'#a07a40'],[11,1,1,2,'#a07a40'],[12,3,1,7,'#ddd'],[11,10,2,1,'#ddd']],
  look:["A fishing rod. Never caught a fish, apparently. Only junk.","The line's tangled, the hook's rusty and the reel squeaks. Perfect.","Thirty years of junk. Maybe I'll be the one to land a fish. Or more junk."],useAlone:"I need to use it WITH some water."});
// The things from the harbour that are good for nothing but jokes.
defineItem('seaweed',{name:'seaweed',
  icon:[[6,0,2,13,'#2e7c32'],[3,3,2,9,'#1f6028'],[9,2,2,10,'#1f6028'],[4,1,6,2,'#489a3c'],[2,10,2,4,'#489a3c'],[11,9,1,5,'#2e7c32'],[7,11,2,3,'#70b848']],
  look:["Seaweed. Cold, limp and clammy. Like a handshake from my old head chef.","It's still dripping. My pocket has its own tide now.","Fresh, green and locally sourced. I could charge double."],
  open:"It's seaweed. That's all there is to it.",push:"I push it. It squelches. Neither of us enjoyed that.",talk:"'So, what's it like down there?' It drips. Wet, then.",
  useAlone:"I try it on as a moustache. It suits me. Worryingly well.",
  use:{fork:"I twirl it round the fork like spaghetti. Needs garlic. And spaghetti.",
    boot:"Seaweed in a boot. I've had worse stews. I've SERVED worse stews.",
    biscuit:"Seaweed on a biscuit. That's not a starter, that's a punishment.",
    coconut:"Coconut and seaweed. Give me a pot and a fire, and I'd call it soup.",
    rod:"I only just got it OFF the hook.",
    form:"A garnish? There's probably a separate form for that.",sform:"A garnish? There's probably a separate form for that."}});
defineItem('fork',{name:'bent fork',
  icon:[[4,0,1,5,'#c4c2ca'],[6,0,1,5,'#c4c2ca'],[8,0,1,5,'#a19ea8'],[4,5,5,1,'#c4c2ca'],[6,6,1,4,'#a19ea8'],[7,9,1,4,'#807d88'],[8,12,2,1,'#807d88']],
  look:["A bent fork. It starts out in one direction, then changes its mind. Like my career.","It's seen things at the bottom of that harbour. You can tell.","Every kitchen has one of these. Nobody knows how it happens."],
  open:"It's a fork. It's as open as it gets.",push:"I push it straight. Now it's bent the other way.",talk:"'You look a bit down.' It's the bend, I think.",
  useAlone:"I comb my hair with it. Somewhere, a mermaid approves.",
  use:{rod:"Fishing with a fork? That comes after the fishing.",
    coconut:"The fork bends a little more. The coconut doesn't even notice.",
    biscuit:"The fork bends. The biscuit wins. The biscuit always wins.",
    bottle:"A fork is no corkscrew. My old head chef has the scar to prove it.",
    boot:"I've served tougher steaks than this. Nobody ever came back.",
    stick:"A fork on a stick. Behold: Neptune, god of leftovers."}});
defineItem('tin',{name:'empty tin',
  icon:[[3,3,8,11,'#a19ea8'],[4,3,2,11,'#c4c2ca'],[3,6,8,4,'#ae2818'],[4,6,2,4,'#d24024'],[3,3,8,1,'#e4e2e8'],[3,13,8,1,'#807d88'],[10,0,2,4,'#c4c2ca']],
  look:["An empty tin. The label says 'best before', and then it's washed off. I'd say it's after.","I look inside. Still empty. I don't know what I expected.","Tinned food. The sworn enemy of every cook."],
  open:"It's already open. It's the only thing around here that is.",close:"I bend the lid down. It springs back up. It's got spirit.",
  push:"It rattles around my pocket. I sound like a very cheap knight.",talk:"'Hello?' Hello, says the tin. At last, some proper conversation.",
  useAlone:"I hold it to my ear, like a seashell. I can hear beans.",
  use:{fork:"I eat an imaginary dinner. Not bad. Could use salt.",
    seaweed:"Tinned seaweed. I couldn't eat it, but I bet I could sell it.",
    bones:"Fish in a tin. Somebody had this idea before me. With more fish.",
    stick:"I bang the tin with the stick. That's the whole orchestra, I'm afraid.",
    biscuit:"The biscuit would only dent the tin.",
    coin:"The doubloon goes clink. Now I look like I'm begging. I take it out again.",
    rod:"I only just got it OFF the hook."}});
defineItem('bones',{name:'fish bones',
  icon:[[5,0,4,4,'#e4e2e8'],[6,1,1,1,'#26222e'],[6,4,2,8,'#c4c2ca'],[4,5,6,1,'#e4e2e8'],[3,7,8,1,'#e4e2e8'],[4,9,6,1,'#e4e2e8'],[5,12,4,1,'#e4e2e8'],[3,13,3,1,'#e4e2e8'],[8,13,3,1,'#e4e2e8']],
  look:["Fish bones, picked clean. Whoever ate this knew what they were doing.","It's grinning at me. It has nothing left to worry about.","An hour in a pot and that would make a lovely stock. I miss my kitchen."],
  open:"There's nothing left to open. It's all out there.",push:"It clatters. Like a very small ghost.",talk:"'Have you lost weight?' It takes that well.",
  useAlone:"I play a little tune on the ribs. I can't find the scales.",
  use:{fork:"There's nothing left on it to put a fork in.",
    seaweed:"Fish bones on a bed of seaweed. In the right restaurant, that costs a fortune.",
    rod:"I only just got it OFF the hook."}});
defineItem('boot',{name:'soggy boot',main:()=>flags().bootEmpty?'use':'open',
  icon:[[4,2,5,8,'#5a3a24'],[4,9,9,3,'#5a3a24'],[4,2,5,2,'#8a6238'],[4,12,9,1,'#24140a']],
  look:()=>say('fennimore',flags().bootEmpty?inTurn('boot-empty',["A soggy, empty old boot. A left one, if that matters to anyone.","It squelches. I'd rather it didn't.","Somewhere out there is a cold right foot that misses this."]):inTurn('boot',["A soggy old left boot. Something rattles around inside it.","It rattles again when I shake it. Either treasure or a very small crab.","Still rattling. Curiosity is getting the better of me."])),open:openBoot,useAlone:openBoot,close:"Boots don't have lids. I've wished this one did."});
defineItem('coin',{name:'gold doubloon',
  icon:[[4,3,6,8,'#e8b830'],[3,4,8,6,'#e8b830'],[5,4,4,6,'#ffd860'],[6,5,2,4,'#b88a18'],[4,4,1,2,'#fff4b0']],
  look:["A gold doubloon. My entire fortune.","I bit it. Definitely gold. Definitely tasted of boot.","One doubloon. Enough for a very small treat. Or one very hard biscuit."],useAlone:"There's nothing to spend it on in my pocket."});
defineItem('biscuit',{name:"ship's biscuit",
  icon:[[3,4,8,7,'#d9b46a'],[4,3,6,9,'#d9b46a'],[5,5,1,1,'#8a6a3a'],[8,5,1,1,'#8a6a3a'],[6,7,1,1,'#8a6a3a'],[5,9,1,1,'#8a6a3a'],[8,9,1,1,'#8a6a3a']],
  look:["A ship's biscuit. Hard enough to stop a cannonball.","I tapped it on my head. My head lost.","No human could eat this. A beak, on the other hand..."],useAlone:"I'd break my teeth. And I have standards."});
defineItem('form',{name:'Form 7-B',
  icon:[[3,1,8,12,'#f0f0e8'],[4,3,6,1,'#555'],[4,5,6,1,'#999'],[4,7,4,1,'#999'],[4,11,6,1,'#555']],
  look:["Form 7-B: Application for Departure. Requires the signature of the island's most senior resident.","There's a box for 'reason for leaving'. I'd write 'everything', but it's a very small box.","'Most senior resident.' Someone very old, then. Probably somewhere out of the way."]});
defineItem('sform',{name:'signed Form 7-B',
  icon:[[3,1,8,12,'#f0f0e8'],[4,3,6,1,'#555'],[4,5,6,1,'#999'],[4,7,4,1,'#999'],[4,11,6,1,'#555'],[5,9,4,2,'#6a4a2a'],[8,7,3,3,'#c03020']],
  look:["Form 7-B, signed by old Barnaby. It's mostly a muddy thumbprint, but it counts.","I hold it up to the light. Yes. Still mostly thumb.","A signed form! Pruitt is going to be thrilled. Or as thrilled as Pruitt gets."]});
defineItem('key',{name:'brass key',
  icon:[[2,4,5,6,'#d9b43a'],[4,6,1,2,'#20141c'],[7,6,6,2,'#d9b43a'],[10,8,1,3,'#d9b43a'],[12,8,1,2,'#d9b43a']],
  look:["A brass key. For the padlock on my dinghy.","It smells of Pruitt's booth. Ink and disappointment.","Small key, big freedom. Like the key to the larder."]});
defineItem('oars',{name:'oars',
  icon:[[2,2,3,4,'#c89a5a'],[4,5,2,2,'#8a6a3a'],[6,7,2,2,'#8a6a3a'],[8,9,2,2,'#8a6a3a'],[10,11,2,2,'#8a6a3a'],[9,2,3,4,'#c89a5a'],[8,5,2,2,'#8a6a3a'],[4,9,2,2,'#8a6a3a'],[2,11,2,2,'#8a6a3a']],
  look:["A pair of oars. Essential rowing equipment, I'm told.","Two oars. One for each side, if I've got this right.","How they fit in my pocket, I'll never know. Best not to ask."]});
defineItem('compass',{name:'compass',
  icon:[[4,2,6,10,'#c9a43a'],[2,4,10,6,'#c9a43a'],[4,4,6,6,'#e8f4ff'],[6,4,2,3,'#d02818'],[6,7,2,3,'#33405a']],
  look:["Captain Hardtack's enchanted compass. It glows faintly and points straight through any fog.","It's humming. Or I'm humming. I'm very happy, so it's hard to tell.","It points out to sea, and the sea points home. Roughly."],useAlone:"It points... that way. Out to sea. Where the boat is."});
async function openBottle(){drop('bottle');take('cork');take('note');await say('fennimore',"I pull out the cork and shake the note free.");}
async function openBoot(){if(flags().bootEmpty)return say('fennimore',"Empty. Just seawater and regret.");flags().bootEmpty=true;take('coin');await say('fennimore',"I tip the boot upside down. Out falls a gold doubloon! The ocean pays dividends.");}
