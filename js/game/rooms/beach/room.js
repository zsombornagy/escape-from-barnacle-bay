"use strict";

/* ---------- beach: what's here, and what happens ---------- */
defineRoom('beach',{
  floor:[98,145],
  solid:[
    {box:[-10,90,112,31]},                                  // the dinghy, and the rock it's chained to
    {box:[237,130,33,4]},                                   // the palm, as wide as its trunk leans
    {box:[241,130,5,8],when:()=>flags().cocoDown&&!flags().coco},   // the coconut by it
    {box:[140,118,20,6],when:()=>!flags().crabGone},        // the crab
    {box:[160,124,5,3],when:()=>!flags().bottle},           // the bottle
    {box:[286,131,34,2]},                                   // the sign, as wide as its board
  ],
  entrances:{dock:[296,126],jungle:[204,100],default:[112,134]},
  hotspots:[
    {name:'sea',box:[0,58,172,36],stand:[110,100],look:["The sea. Past the reef sits a wall of fog so thick you could spread it on toast. Out there I'd row in circles without something to steer by.","Waves. More waves. The sea isn't big on variety."],pick:"I tried carrying the sea once. Very damp. Zero stars.",talk:"'Hello, sea.' The sea says 'shhhhh'. Rude.",use:{rod:()=>say('fennimore',"Nothing bites in these shallows. I'd need deeper water."),
      seaweed:"Give it back to the sea? It was a present.",fork:"I'd need a much bigger plate.",bones:"I think it's had enough of the sea."}},
    {name:'jungle path',box:[186,64,34,34],stand:[204,99],exit:'island',look:["A muddy path winding into the jungle. Something up there smells of old socks and grumpiness.","The sock smell is getting stronger. Or I'm getting braver.","Every jungle has a path. This one also has a smell."]},
    {name:'palm tree',reach:false,box:[240,28,40,112],stand:[234,136],
      look:()=>say('fennimore',flags().cocoDown?inTurn('palm-bare',["A palm tree, now tragically coconut-free.","Without its coconut it looks a bit embarrassed.","I'll come back next season. With a hat."]):inTurn('palm',["A tall palm tree. A single coconut dangles at the top, well out of my reach.","That coconut is just hanging there. Smugly.","If only I had something long enough to give it a whack."])),
      push:()=>shakePalm(flags().cocoDown?"I shake it. Nothing else falls. Except my dignity.":"I shake the trunk. The coconut clings on, mocking me."),
      pick:"I'm a cook, not a lumberjack.",close:"I can't close a tree. I can barely close a jar of pickles.",talk:"'Nice tree.' It rustles. I'll take that as a thank you.",
      useAlone:"I tried climbing it. My knees filed a formal complaint.",
      use:{seaweed:"I try it on the trunk, like a scarf. Very fetching. But I'd miss it.",fork:"I poke the palm with the fork. Not done yet.",
        stick:async()=>{if(flags().cocoDown)return say('fennimore',"No more coconuts up there.");await whackCoconut();await say('fennimore',"Ow! Right on my foot.");}}},
    {name:'dinghy',main:'use',reach:'bend',standFor:{cork:[70,127]},box:[14,98,88,24],stand:[108,124],
      look:()=>{const f=flags();let s="The ship's dinghy. My dinghy, now.";s+=f.plugged?" The cork is jammed snugly in the hole.":" There's a small round hole in the hull. That can't be good.";s+=f.unchained?" Free as a bird.":knowsWho()?" Pruitt's chained it to a rock with a padlock.":" Someone's chained it to a rock with a padlock. While I slept!";return say('fennimore',s);},
      pick:"It's a bit big for my pockets.",open:"It's a boat, not a cupboard.",close:"It's an open boat. That's why everything in it is wet.",talk:"'Will you carry me away from here?' The boat creaks. Promising.",
      push:()=>tryLaunch(),useAlone:()=>tryLaunch(),
      use:{cork:plugHole,key:unlock,oars:()=>tryLaunch(),compass:()=>tryLaunch(),
        stick:"Row with a stick? Bold. Stupid, but bold.",rod:"Fishing won't get me off this island.",
        seaweed:()=>heroSays(flags().plugged?"The cork's doing fine. It doesn't need a salad on top.":"I stuff it in the hole. It slithers straight out again. I need something that stays put."),
        fork:"There's enough wrong with this boat without fork holes.",
        tin:"Handy for bailing out water. I'd rather not need it.",bones:"No, thanks. I don't want a skeleton crew."}},
    {name:'padlock',box:[0,104,16,20],stand:[24,126],when:()=>!flags().unchained,
      look:()=>heroSays(inTurn('beach/padlock/look',[knowsWho()?"A rusty padlock, chaining my dinghy to a rock. Impounded, Pruitt calls it.":"A rusty padlock, chaining my dinghy to a rock. Someone's very attached to my boat.",
        "One night on this island, and somebody's already locked up my boat. Charming.","A padlock only wants one thing in life. A key."])),
      open:"It's locked. Funnily enough, that's what padlocks do.",close:"It's already closed. That's my whole problem with it.",pick:"It's attached to a chain, attached to a rock. The rock wins.",
      use:{key:unlock,stick:"I poke at the lock. The lock is unimpressed.",
        fork:"I pick at the lock, like they do in stories. In stories, the fork isn't bent.",seaweed:"I try to slime it open. Now it's a wet padlock.",bones:"I try a rib in the lock. It fits! It doesn't turn. But it fits."}},
    {name:'crab',box:[138,108,26,18],stand:[128,130],when:()=>!flags().crabGone,
      look:["A big grumpy crab guarding that bottle like it's the crown jewels. It keeps glancing hungrily up at the palm tree.","It's still staring up at that palm tree. Dreaming of something round and hairy.","They say a crab can hold a grudge for a whole tide."],
      talk:"'Excuse me, may I have that bottle?' The crab clacks its claws. That's crab for 'no'.",
      pick:"And lose a finger? I need those for chopping onions.",push:"I nudge it with my shoe. It nudges my shoe with its claw. Hard.",close:"It closes its claw. Slowly. While looking at my fingers.",
      use:{stick:"I poke the crab. The crab pokes back. Harder."},
      give:{seaweed:"It takes the seaweed, drops it and wipes its claw on the sand. Everyone's a critic.",fork:"An armed crab? I'm stranded, not stupid.",
        tin:"It climbs in, turns round twice and climbs out again. Too small.",bones:"The crab goes pale. I think they knew each other.",
        coconut:async()=>{drop('coconut');await say('fennimore',"Here you go, little fellow. Coconut?");await animate('crab takes coconut',600);flags().crabGone=true;await Promise.all([animate('crab runs',2800),say('fennimore',"Nobody's ever run off with my food before. Usually they run from it.")]);await say('fennimore',"And nobody's guarding the bottle.");}}},
    {name:'bottle',main:()=>flags().crabGone?'pick':'look',box:[157,113,10,14],stand:[144,130],when:()=>!flags().bottle,
      look:["A green bottle, corked tight. There's something rolled up inside!","The note inside is rolled up tight. Secrets always are.","Just sitting there in the sand, like a prize at the fair."],
      pick:async()=>{if(!flags().crabGone)return say('fennimore',"I reach for it and the crab snaps at my fingers. YEOWCH! Not while that thing's on guard.");flags().bottle=true;take('bottle');await say('fennimore',"Got it!");},
      open:()=>say('fennimore',flags().crabGone?"I'd better pick it up first.":"Not with that crab watching."),close:"It's corked tighter than my old head chef's wallet."},
    {name:'driftwood stick',main:'pick',box:[188,131,28,9],stand:[187,139],when:()=>!flags().stick,look:["A long piece of driftwood. Sturdy, too.","Whatever tree it came from, it's had quite a journey.","It's practically begging to be picked up."],
      pick:async()=>{flags().stick=true;take('stick');await say('fennimore',"A good stick. Every adventurer needs a good stick.");}},
    {name:'coconut',main:'pick',box:[236,127,14,12],stand:[226,136],when:()=>flags().cocoDown&&!flags().coco,look:["A hard, hairy coconut.","It survived the fall better than my foot did.","Fresh coconut. If I had a kitchen, I'd make a curry."],
      pick:async()=>{flags().coco=true;take('coconut');await say('fennimore',"One coconut, slightly dented by my foot.");}},
    {name:'path to the docks',box:[296,0,24,150],stand:[314,128],exit:'island',look:["The sign says DOCKS. Civilisation! Sort of.","I can hear gulls and people over there. Mostly gulls.","The docks. Where ships come and go. Mostly go, in my experience."]},
  ],
});

// He shakes the palm by its trunk.
async function shakePalm(t){
  await pose('reach');
  await Promise.all([animate('palm shakes',900).then(unpose),say('fennimore',t)]);
}
// He hops up and hits the coconut with the stick; it lands on his foot and rolls off.
async function whackCoconut(){
  hero.holding=(x,y,face)=>{line(x-2*face,y+5,x+11*face,y-27,'#603016',2);line(x-2*face,y+4,x+11*face,y-28,'#c8823c');};
  await pose('up');await wait(300);
  const up=hop(hero.x,hero.y,16,440);await wait(200);
  animate('palm shakes',900);const fall=animate('coconut falls',1000);
  await up;await wait(310);Sound.sfx('coconut');await fall;
  flags().cocoDown=true;await unpose();
}
async function plugHole(){if(flags().plugged)return say('fennimore',"It's already plugged.");drop('cork');flags().plugged=true;await animate('boat rocks',700);await say('fennimore',"A perfect fit! Well... a fit.");}
// Whether Fennimore knows who chained up his dinghy: Pruitt told him it's impounded, or gave him the key.
const knowsWho=()=>flags().heardImpound||flags().keyGiven;
async function unlock(){if(flags().unchained)return say('fennimore',"It's already unlocked.");drop('key');flags().unchained=true;Sound.sfx('padlock');await animate('chain falls',800);await say('fennimore',"All that paperwork for one little click.");}
async function tryLaunch(){
  const f=flags();
  if(!f.plugged)return say('fennimore',"There's a hole in the hull. I'd sink before I got my socks wet.");
  if(!f.unchained)return say('fennimore',knowsWho()?"It's chained to that rock. Pruitt really doesn't want me stealing my own boat.":"It's chained to that rock. Somebody really doesn't want me taking my own boat.");
  if(!has('oars'))return say('fennimore',"I can't row without oars. I tried paddling with my hands once. Never again.");
  if(!has('compass'))return say('fennimore',"In that fog I'd just row in circles. I need some way to find my way.");
  await say('fennimore',"Hole plugged. Chain off. Oars ready. Compass glowing.");
  await say('fennimore',"Barnacle Bay... it's been damp.");
  await hop(60,118,16,600);
  hero.hidden=true;f.launched=true;f.boatT=performance.now();Sound.sfx('launch');
  await wait(4600);
  finish();
}