"use strict";

/* ---------- who's new, and what everybody has to say now ---------- */
defineCharacter('grimsby',{name:'Inspector Grimsby',stranger:'stern woman',colour:'#e4e2e8',mouth:[15,12,4],
  again:["I have already answered that. It's in the minutes.","Repetition. I shall charge it as two questions.","The answer has not changed. Neither has your deadline."],
  talk(){return flags().showdown?showdownTalk():conversation(()=>[
    ["Who are you?",()=>tell('grimsby',"Inspector Philippa Grimsby. I find islands that nobody has taxed.","It's the only thing that makes me smile. This is me smiling.")],
    ["You can't just take the island!",()=>tell('grimsby',"I can. I have a form for it. I have a form for everything.")],
    ["What happens at sunrise?",()=>tell('grimsby',"You leave. The island is flattened, and becomes Warehouse Nine.","Warehouses One to Eight used to be islands too.")],
    ["What would change your mind?",()=>tell('grimsby',"A founder's charter. Signed. I've asked for one on two hundred and six islands. Nobody has ever found theirs.")],
    ["How did you find us?",()=>tell('grimsby',"By accident. For three hundred years the chart has said 'Fog. Do not bother.'","This month there was less fog. So I bothered.")],
    ["What's in the crate?",()=>aboutCrate()],
    flags().asked31?["Do you have a Form 31-T?",async()=>{
      if(has('tearform'))return tell('grimsby',"You have one. One is plenty. Unless you have a very large family.");
      if(flags().crying)return tell('grimsby',"You've had yours. I can hear him from here.");
      await tell('grimsby',"Permission to Shed Tears? Of course. I packed four hundred. People tend to need them when I visit.");take('tearform');},false]:null,
    ["Goodbye.",null]],
    ()=>greet('grimsby','hi-grimsby',["Name? Never mind. It won't be needed after sunrise.","You again. Be brief. I bill by the minute.","If this is about mercy, that's a different office."]));},
});
async function aboutCrate(){
  await tell('grimsby',"Blank forms. Complaints, mostly. Form 12-C. I look into every complaint myself, at once and very thoroughly.");
  if(!state.seen.twelve){state.seen.twelve=1;await tell('pruitt',"TWELVE-C! She has TWELVE-C! A whole CRATE of it!");}
  await tell('grimsby',"Take one. Everybody does, in the end.");
}

recast('pruitt',{
  talk(){const f=flags();if(f.showdown)return tell('pruitt',inTurn('pruitt-end',["No duplicate. I admired that woman. I have her signature over my bed.","I keep seeing it. One ledger. No copies. Out in the open. Near a naked flame."]));
    return conversation(()=>[
    ["What do we do about the inspector?",()=>tell('pruitt',"Do? She has a stamp for every day of the year. I only have the one for Tuesdays.","I want to hate her. But her margins are perfect.")],
    ["Tell me about this founder.",()=>tell('pruitt',"Captain Bartholomew Barnacle. He's in the graveyard, with all his papers. Nobody has ever got the tomb open.","I wrote to him about it. Twice.")],
    ["What's the Secret of Barnacle Bay?",()=>tell('pruitt',"If there were a secret, it would be filed under S. I've looked. It's just seagulls.")],
    ["Can I borrow a pen?",()=>tell('pruitt',"My pens are in alphabetical order. If one leaves, the others will know.")],
    f.recipe&&!f.crying?["Do you ever cry?",async()=>{f.asked31=true;
      await tell('pruitt',"Never. Not once. Not even at Mother's funeral.","I'd like to. But one needs a Form 31-T, Permission to Shed Tears, and we ran out of those in 1704.");}]:null,
    f.crying?["Are you all right?",()=>tell('pruitt',"I'm WONDERFUL! Thirty years of it! Look, that one's from when the kettle broke!")]:null,
    ["Goodbye.",null]],
    ()=>greet('pruitt','hi-pruitt-2',f.crying?["*sob* Good evening! *sob* Lovely to see you!","*sniff* You again! How marvellous! *sob*"]:["Please be quick. I'm watching her sharpen a pencil.","Do you have an appointment? She'd want me to ask.","Stand up straight. She's looking."]));},
});

recast('sailor',{name:'Wilf',stranger:'lookout',sprite:'wilf',mouth:[12,14,4],eye:[11,10,2,3],
  again:["Did I not say? I meant to say.","Oh, I know this one! You asked it before."],
  talk(){const f=flags();return conversation(()=>[
    ["Why are you all still here, Wilf?",()=>tell('sailor',"The crew had a vote. Go home, or stay for the soup. It was close. The soup won by a bowl.")],
    ["What have you got there?",()=>f.log?tell('sailor',"Soup! I can feel my knees again!"):tell('sailor',"My logbook. I write down everything I see. I'm not to put it down, captain's orders. So I haven't.","It makes it hard to eat. I've been smelling it, mostly.")],
    f.needProof&&!f.log?["Have you ever seen a light? Up high, going round?",()=>tell('sailor',"The big one? I love that one! It's all in here. I waved at it.")]:null,
    f.needProof&&!f.log?["Could I borrow your logbook?",()=>tell('sailor',"I'd need a good reason to let go of it. Both hands, like. I'm holding it with both hands.")]:null,
    ["Noticed anything odd lately?",()=>tell('sailor',"I can see further every day. I thought it was the carrots. Then I thought, I've not had any carrots.")],
    ["What's the Secret of Barnacle Bay?",()=>tell('sailor',"I'm not supposed to say. ...Because I don't know it.")],
    ["Goodbye.",null]],
    ()=>greet('sailor','hi-wilf',["Evening, chef! I'm first in the queue! I've been first since Thursday!","Evening, chef! Still first!","Is it ready? It smells ready. It smelled ready yesterday."]));},
});

recast('molly',{
  talk(){const f=flags();return conversation(()=>[
    ["What do you make of the inspector?",()=>tell('molly',"She came in and asked for a glass of water. WATER. In here. I had to borrow some.")],
    ["Who was Captain Barnacle?",()=>tell('molly',"Founder of the place. They buried him in the graveyard, but his good silver got handed round first.","This bar got a fork. That one there, in the dartboard. We've always looked after it.")],
    ["What's the Secret of Barnacle Bay?",()=>tell('molly',"It's gold, love. It's always gold. Either that or how much water's in the grog.")],
    ["How's Hardtack?",async()=>{f.cries=true;await tell('molly',"Loud till closing. Then he cries into his hat. He thinks nobody hears.","Polly does, mind. She hears everything.");}],
    f.cries&&!f.granny?["What does he cry about?",()=>tell('molly',"I don't tell tales, love. Ask Polly. She does nothing else.")]:null,
    !f.pollyOut&&!f.granny?["Could I borrow Polly?",()=>tell('molly',"If she'll go with you, love. She doesn't go anywhere without a biscuit.")]:null,
    ["When do you close?",()=>tell('molly',"When the last pirate falls over, same as ever. Then I go up to bed, and I don't hear a thing till morning.")],
    f.recipe?["What's in the bottle marked 'DO NOT'?",()=>tell('molly',"Never been opened. My gran told me not to, and her gran told her. So don't.")]:null,
    ["Goodbye.",null]],
    ()=>greet('molly','hi-molly-2',["Here he is, the soup man. You look like you've seen a tax form.","Still here, love? So are we. Till sunrise, anyway.","Cheer up, sweetheart. It's only the end of the world."]));},
});

recast('hardtack',{
  talk(){const f=flags();return conversation(()=>[
    ["What do you make of the inspector?",()=>tell('hardtack',"I've fought krakens, cook. A kraken never asked me for my last six years of receipts!")],
    ["What's the Secret of Barnacle Bay?",()=>tell('hardtack',"A cursed sword! I've fought it! TWICE!")],
    !f.hardUp?["Did you REALLY wrestle a sea serpent?",async()=>{const up=hardtackUp();await tell('hardtack',"DID I?! Stand back, cook, and I'll SHOW you!");await up;await tell('hardtack',"This is me! And this is the serpent! And WHOOMPH! And I never even dropped my drink!");}]:null,
    f.hardUp?["And then what happened?",()=>tell('hardtack',"Then it cried! And then I got my breath back! HAR! ...Give me a moment.")]:null,
    f.cutlery&&!f.granny?["Do the Hardtacks own a silver knife?",async()=>{f.toldGranny=true;await tell('hardtack',"The founder's knife? Granny's got it. She never lets go of it. She's never let go of anything.","She's the figurehead on my old ship. In the cove, on the south side.");}]:null,
    f.toldGranny&&!f.granny?["When did you last visit your granny?",()=>tell('hardtack',"...I'm a very busy man, cook. Next question.")]:null,
    f.granny?["Your granny knows you miss her.",()=>tell('hardtack',"WHO TOLD... I mean. HAR. Did she say anything? About me? Was it nice?")]:null,
    f.recipe&&f.song?["Shall I sing you something?",lullaby,false]:null,
    ["Goodbye.",null]],
    ()=>greet('hardtack','hi-hardtack-2',["HAR! The cook who beat me! By LUCK!","A rematch? I'm busy. Sulking is a full-time job.","What now, cook?"]));},
});
async function lullaby(){
  const f=flags();
  await tell('hardtack',"SING? To ME? HAR! Go on, then! Make me laugh!",'fennimore',"'Hush, little pirate, don't you roar. The rats are asleep, and so is the oar.'",'hardtack',"That's... where did you... that's MY song...",
    'fennimore',"'Your ship's full of holes and your socks are the same. But Granny still loves you, and that is a shame.'",'hardtack',"...Night night, Granny.");
  closing=true;await hardtackAsleep();await wait(400);
  await tell('molly',"And that's the last pirate down. Closing time! Mind the step on your way out, love.");
  fade=0.7;closing=false;
  return 'over';
}

recast('barnaby',{
  talk(){const f=flags();return conversation(()=>[
    ["There's an inspector who wants to flatten the island.",()=>tell('barnaby',"Let her try! I'll set me beetles on her. They're slow, but they're thorough.")],
    ["What's the Secret of Barnacle Bay?",()=>tell('barnaby',"I knew it once! It was... no. It's gone. It was something hot.")],
    ["How are the boots?",()=>tell('barnaby',"The left one's grand. The right one's always pinched. I've had a stone in it since I was a young lad of sixty.")],
    f.knowsPot&&!f.remembers?["Who minds the Captain's pot?",()=>tell('barnaby',"What pot? I don't mind anything, lad. I'm very easy-going.")]:null,
    f.knowsPot&&!f.remembers?["You're supposed to have a key.",()=>tell('barnaby',"Am I? I've had all sorts in me time. Teeth. Hair. If I'd a key, I'd have put it somewhere safe. Somewhere nobody would go.")]:null,
    f.knowsPot&&!f.remembers?["Could you take your right boot off?",()=>tell('barnaby',"Me boot? Off? Last time a boot came off, I didn't see it for three years!","Me bare foot, out in this damp? Not without a good thick sock to put it in.")]:null,
    f.remembers?["Weren't you going to catch me up?",()=>tell('barnaby',"I'm right behind ye, lad! I'm only restin' me eyes. And the rest of me.")]:null,
    ["Goodbye.",null]],
    ()=>greet('barnaby','hi-barnaby-2',["Ah, the boot finder! Sit, sit. Not on the beetles.","Two warm feet, and a belly full of seaweed. What more's a man want?","Back again, lad? Or is this the first time?"]));},
});

recast('quibble',{
  talk(){const f=flags();
    if(f.reunited)return tell('quibble',inTurn('quibble-after',["Uncle Percy and I are catching up. I'm on the year I was nine.","Take whatever you like, my good man. Uncle Percy says I must be nicer. It's agony."]));
    return conversation(()=>f.audit?[
    ["What happened?",()=>tell('quibble',"Some heartless scoundrel filed a complaint! If I ever find him, I'll overcharge him for life.",'fennimore',"Terrible. Who'd do such a thing?")],
    ["May I look round your shop?",()=>tell('quibble',"Look all you like. But I know exactly how many spoons there are.")],
    ["Tell me about the shrunken head.",aboutHead],
    ["What's the Secret of Barnacle Bay?",()=>tell('quibble',"I've sold it eleven times. It's usually a map.")],
    ["Goodbye.",null]]:[
    ["Can I have a biscuit?",()=>tell('quibble',"One doubloon. Same as last time. You'll recall it was delicious.",'fennimore',"I haven't got a doubloon.",'quibble',"Then you'll recall it from over there.")],
    ["Could I have a receipt?",()=>tell('quibble',"A RECEIPT? What an ugly word. Thirty years in business, and I've never written one. I'm not starting now.")],
    ["Tell me about the shrunken head.",aboutHead],
    ["What's the Secret of Barnacle Bay?",()=>tell('quibble',"I've sold it eleven times. It's usually a map.")],
    ["Goodbye.",null]],
    ()=>f.audit?greet('quibble','hi-quibble-out',["Thirty years of receipts! She wants to see thirty years of RECEIPTS!","Don't mind me. I live on a suitcase now."]):greet('quibble','hi-quibble-in',["The chef! Buying anything today? The world ends at sunrise, so everything's full price.","Back again! Do hurry. After sunrise I'll only be selling forms.","Ah, my favourite browser. Still not buying, I see."]));},
});
const aboutHead=()=>tell('quibble',"My great-great-great-uncle Percy. I say good night to him every evening. He's never once answered. Well, he wouldn't. He's a head.");

recast('parrot',{talk:()=>tavernPolly()});

defineCharacter('percy',{name:'Percy',stranger:'shrunken head',colour:'#ffcc40',
  again:["You've a memory like a colander, chef.","I said. And I only have the one mouth.","Again? I haven't got all day. Well. I have."]});
function percyTalks(){const f=flags();return conversation(()=>[
  ["What happened to the rest of you?",()=>tell('percy',"There was a bet, and a very hot kettle. Next question.")],
  ["What do you know about the Captain's tomb?",async()=>{f.cutlery=true;await tell('percy',"He won't open to just anybody. The table has to be laid. Knife, fork and spoon, all three. He was very strict about tables.");}],
  f.cutlery?["Where's his cutlery?",()=>tell('percy',"He left a piece with everybody he trusted. The fork went to the tavern, the knife to the Hardtacks, and the spoon to the lighthouse.",'fennimore',"And what did you get?",'percy',"A hat. It doesn't fit any more.")]:null,
  ["What's the Secret of Barnacle Bay?",()=>f.knowsPot?tell('percy',"You know it now. Isn't it lovely? Two hundred and eighty years I've wanted to tell somebody."):tell('percy',"I gave my word. It's one of the few things I've got left. Ask the Captain.")],
  f.metGhost&&!f.reunited?["Don't you want to talk to your nephew?",()=>tell('percy',"I suppose I should. The boy's said good night to me eleven thousand times. It's getting awkward.")]:null,
  ["Goodbye.",null]]);}

defineCharacter('granny',{name:'Granny',stranger:'figurehead',colour:'#ffac30',
  again:["Clean your earsh out, boy!","I told you that already!","You're ash bad ash Horatio!"],
  talk(){const f=flags();return f.granny?conversation(()=>[
    ["How are you, Granny?",()=>tell('granny',"Better out than in! I'd had that knife in my teeth since before you were soup!")],
    ["What did you use to sing to him?",async()=>{f.song=true;await tell('granny',"'Hush, little pirate, don't you roar. The rats are asleep, and so is the oar.'","'Your ship's full of holes and your socks are the same. But Granny still loves you, and that is a shame.'","He never once heard the end. Down he'd go, wherever he stood. Thud.");}],
    ["What's the Secret of Barnacle Bay?",()=>tell('granny',"How should I know? I've had my back to it for sixty years!")],
    ["Goodbye.",null]],
    ()=>greet('granny','hi-granny-after',["You again! Has my Horatio eaten?","Speak up, cook! I've got wood in my ears. I've got wood in everything."])):conversation(()=>[
    ["Who are you?",()=>tell('granny',"Granny Hardtack! Terror of the sheven sheas! Then I got old, and they nailed me to a boat.")],
    ["Could I have that knife?",()=>tell('granny',"No! It'sh the only thing keeping my mouth shut! If I let go, I'd shay what I think of that boy!")],
    ["What boy?",()=>tell('granny',"My Horatio! Twenty yearsh I've been shtuck here, and not one vishit! He'sh forgotten all about hish poor old granny!")],
    ["I'm sure he misses you.",()=>tell('granny',"Oh yesh? Then let me hear it! In hish own wordsh! Not from shome cook!")],
    ["What's the Secret of Barnacle Bay?",()=>tell('granny',"How should I know? I've had my back to it for shixty yearsh!")],
    ["Goodbye.",null]],
    ()=>greet('granny','hi-granny',["Who'sh that? Shpeak up! I've got a knife in my teeth!","Shtill here? Shtand where I can shee you! I can't turn round!"]));},
});

defineCharacter('agatha',{name:'Agatha',stranger:'lighthouse keeper',colour:'#eca0d8',mouth:[13,14,3],
  again:["I'll tell you again, dear. It's nice to have somebody to tell.","Where was I? Oh yes.","I do like it when people ask twice."],
  talk(){const f=flags();return conversation(()=>[
    ["Who are you?",()=>tell('agatha',"Agatha Wick, dear. I keep the light. My mother kept it, and her mother. Nobody else ever wanted to.")],
    !f.spoon?["How's business?",()=>tell('agatha',"Splendid! Forty years, every night, the brightest light on the sea. And a fog in front of it.","Not one ship has ever seen it. But you never know, do you?")]:["Has anybody waved?",()=>tell('agatha',"He's out there now! Both arms! I've been waving back. I've had to put the kettle on with my foot.")],
    !f.spoon?["Is that the founder's spoon?",()=>tell('agatha',"It is. It's been propping that shutter open since he put it there. Take it out, and the light goes dark.","And what if that's the one night somebody's looking?")]:null,
    !f.spoon?["What if somebody has already seen it?",async()=>{f.needProof=true;await tell('agatha',"Then I could sit down, dear. Just once.","But people tell me things like that to cheer me up. I'd have to see it in writing.");}]:null,
    ["What are you knitting?",()=>tell('agatha',f.socks?"Nothing, dear! I FINISHED something! I don't know what to do with my hands!":"A scarf. I never found out how to stop. It goes all the way down the stairs, and I've just run out of wool.")],
    ["Doesn't the lamp ever go out?",()=>tell('agatha',"Never! The Captain lit it himself, and it's not gone out once. You could carry that flame through a hurricane.")],
    ["What's the Secret of Barnacle Bay?",()=>tell('agatha',"Me, I think, dear. Nobody's ever seen me.")],
    ["Goodbye.",null]],
    ()=>greet('agatha','hi-agatha',["A visitor! Come in, come in! Mind the scarf, dear. It starts at the front door.","You came back! That's twice this year!","Hello, dear! Don't trip. No, that's still the scarf."]));},
});

defineCharacter('mortimer',{name:'Mortimer',stranger:'gravedigger',colour:'#a4d458',mouth:[13,20,3],eye:[13,15,1,3],
  again:["Again? I've nowhere to be. Ever.","With pleasure! It's so quiet here otherwise.","Same answer, I'm afraid. Things don't change much down here."],
  talk(){const f=flags();return conversation(()=>[
    ["Who are you?",()=>tell('mortimer',"Mortimer! Gravedigger! Forty years in the trade, and not one customer. Nobody here will die. It's the sea air.")],
    ["Whose grave is the big one?",()=>tell('mortimer',"That's Captain Barnacle, the founder. They say it's locked from the inside. He always was a private man.")],
    !f.spade?["May I borrow your spade?",()=>tell('mortimer',"Not before I've used it! Forty years I've kept it sharp. One funeral, that's all I ask.","It doesn't have to be a big one.")]:["How are you, Mortimer?",()=>tell('mortimer',"I've had a CUSTOMER! I keep going over to look at him. He hasn't complained once!")],
    ["Aren't you worried about the inspector?",()=>tell('mortimer',"She says a warehouse doesn't need a gravedigger. I told her she's always welcome here. Any time. I even measured her.")],
    ["What's the Secret of Barnacle Bay?",()=>tell('mortimer',"People take their secrets to the grave. That's my whole business plan.")],
    ["Goodbye.",null]],
    ()=>greet('mortimer','hi-mortimer',["Welcome, welcome! Are you dead? No? Oh, well. Never mind.","Still alive? Don't you worry. There's time.","Come for a browse? The ones on the left get the evening sun."]));},
});

defineCharacter('barnacle',{name:'Captain Barnacle',colour:'#a0bcf4',mouth:[17,23,3,'#100e4e',2],eye:[14,19,1,3],
  again:["I've been dead three hundred years, and I remember it better than you do!","Write it down this time, lad!","Again? Fine. I'm not going anywhere."],
  talk(){const f=flags();if(f.showdown)return tell('barnacle',"I'm not here, lad. I'm a draught.");
    return conversation(()=>[
    ["Tell me about the pot again.",()=>tell('barnacle',"One pot, as big as a house, right under the mountain. While it simmers, there's fog. While there's fog, nobody finds us.")],
    ["Who minds the pot?",()=>tell('barnacle',"The most senior resident! He gets the key, and he keeps the fire in. Why else would you HAVE a senior resident?")],
    ["What goes in the soup?",()=>f.kitchenOpen?tell('barnacle',"It's on the wall behind you! In paint! I'm dead, not deaf. You can read it to me."):tell('barnacle',"It's written on the kitchen wall. I'm not shouting it out down here. The worms are terrible gossips.")],
    ["How do I light the fire?",()=>tell('barnacle',"With a flame that never goes out. I left one burning on the island, just in case. I'm not daft.")],
    ["What if the inspector asks me questions?",async()=>{f.rules=true;await tell('barnacle',"Then remember the kitchen rules, lad. One: never say the name. Two: never count the staff. Three: never admit to the soup.");}],
    ["What's it like, being dead?",()=>tell('barnacle',"Quiet. And the food's terrible.")],
    ["Goodbye.",null]],
    ()=>greet('barnacle','hi-barnacle',["Well? Is she lit yet?","Back already? A cook should be at his pot!","Make it quick, lad. I've got all eternity, but you haven't."]));},
});

defineCharacter('goat',{name:'the goat',colour:'#efdcae'});   // says nothing but MEHHH, unvoiced
