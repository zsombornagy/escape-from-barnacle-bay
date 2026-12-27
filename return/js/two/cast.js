"use strict";

/* ---------- the second island: who lives there, and what they whisper ---------- */
defineCharacter('pim',{name:'Pim',stranger:'night watchman',colour:'#ffac30',mouth:[12,14,3],eye:[9,10,2,3],
  again:["I'll say it again, but even more quietly.","Shh. I told you. Shh.","Once more. Lean closer."],
  talk(){const f=flags();return conversation(()=>f.handOpen?[
    ["He let go!",()=>tell('pim',"He's never done that before. And he's smiling. Look, you can see it from here. It's as wide as a street.")],
    ["Will you be all right in the dark?",()=>tell('pim',"The dark is only the light having a rest. Bo told me. In my sleep.")],
    ["Goodbye.",null]]:[
    ["Who are you?",()=>tell('pim',"I'm Pim. I'm the night watchman. I watch the night. So far, it's still here.")],
    ["Why are we whispering?",()=>tell('pim',"Look down. That's not a hill. That's a hand.",'fennimore',"A hand? Whose hand?",'pim',"His. The whole island is him. He's asleep, and he must not wake up.")],
    ["He's holding my boat!",()=>tell('pim',"He does that. When he has a bad dream, he holds on to things.","Last year it was a whale. The whale was very nice about it.")],
    ["How do I get my boat back?",()=>tell('pim',"You can't pull it out. Ten men tried. He only holds on harder.","He lets go when he's happy. But he hasn't had a good dream for a long, long time.")],
    f.dreamt?["I was in his dream.",()=>tell('pim',"You were INSIDE? Oh. Sorry. That was loud. What was it like?",'fennimore',"Dark, cold, and something was growling.",'pim',"That sounds like my first day at work.")]:null,
    f.lanternT?["Do you like the mushroom?",()=>tell('pim',"It never goes out! I even like the dark now. It makes the mushroom look better.")]:["Could I borrow your lantern?",()=>tell('pim',"My lantern? But then it would be dark. I'm the night watchman, and I'm afraid of the dark. Don't tell anybody.","If I had some other light, one that never goes out, then yes.")],
    !f.sockT?["That's a strange flag.",()=>tell('pim',"It's our flag! It washed up on the shore one day. Red and white, and as soft as a sheep.",'fennimore',"It's a sock.",'pim',"It's a FLAG. An island has to have a flag.")]:["How's the new flag?",()=>tell('pim',"It smells of cake. I've never been so proud.")],
    ["Goodbye.",null]],()=>greet('pim','hi-pim',["Shhhh! Stop! Not so loud! You'll wake him up!","Shh. It's you. Good. Walk on your toes.","Did you hear that? No? Good. That's how it should be."]));},
});

defineCharacter('lull',{name:'Nurse Lull',stranger:'nurse',colour:'#cce0fc',mouth:[12,11,3,'#5a2c22'],eye:[11,7,2,3],
  again:["Softly, now. I'll tell you once more.","You're tired. Tired people ask things twice.","It's the same as before, my dear."],
  talk(){const f=flags();return conversation(()=>f.handOpen?[
    ["He's smiling.",()=>tell('lull',"Yes. I've looked after him for a hundred years, and I've never seen that. Thank you.")],
    ["Will he ever wake up?",()=>tell('lull',"One day, when he's slept enough. Then we'll all have to move. But not tonight.")],
    ["Goodbye.",null]]:[
    ["Who are you?",()=>tell('lull',"I'm Nurse Lull. I look after him. I've got the biggest patient in the world, and the smallest table.")],
    ["What's wrong with him?",()=>tell('lull',"He's having a bad dream, always the same one. He shakes, he holds on to things, and his tummy makes that noise.")],
    ["What is he dreaming about?",()=>tell('lull',"Nobody knows. You'd have to go and see.","They say that if you sleep right next to somebody's ear, you walk into their dream. I'm never sleepy enough. It's my job.")],
    f.dreamt?["I saw his dream.",async()=>{await tell('lull',"You did? Tell me!",'fennimore',"There's a little boy in it. He's cold, and he's afraid.",'lull',"A little boy? Him? ...Of course. Everybody is small in their bad dreams.","What we do to him out here, he feels in there. I sing, and he turns his head. So look at him well, all of him.");}]:null,
    ["Could I have some tea?",()=>f.cupT&&f.kettleT?tell('lull',"You've already got my cup and my kettle, my dear. The rest is up to you."):tell('lull',"Take a cup. Take the kettle, too. But the fire went out, and I've got no tea left.","I used to make it from the flowers here. One of them makes you very, very sleepy.")],
    ["Can I take something from your table?",()=>f.clothT?tell('lull',"There's only the table left, my dear."):tell('lull',"Whatever you need. But the cups mustn't fall. One 'clink', and he turns over. And we're standing on him.")],
    ["Goodbye.",null]],()=>greet('lull','hi-lull',["Good evening. Walk softly. That's his tummy.","There you are again. Quietly, quietly.","Shh. He's just had a hiccup. We all jumped."]));},
});

defineCharacter('bo',{name:'Bo',stranger:'little boy',colour:'#ffe45c',mouth:[11,12,3],eye:[10,7,2,4],
  again:["I said that already.","You forgot? It's all right. I forget things in dreams, too.","Again? All right."],
  talk(){const f=flags(),good=f.sun&&f.warm&&f.fed;if(good&&!f.handOpen)return bedtime();return conversation(()=>f.handOpen?[
    ["Are you all right now?",()=>tell('bo',"The cat is asleep on my feet. I can't move. It's great.")],
    ["Goodbye.",null]]:[
    ["Who are you?",()=>tell('bo',"I'm Bo. I'm the biggest boy in the world. But not in here. In here I'm small.")],
    ["What's wrong?",()=>tell('bo',...[!f.sun&&"It's so dark. It's been dark for ever.",!f.warm&&"And I'm cold. My foot is so cold. Only the one.",!f.fed&&"And IT is over there. It growls. I think it's hungry."].filter(Boolean))],
    f.sun?["Is the light better?",()=>tell('bo',f.fed?"Yes! I can see everything! And look, it's only a CAT!":"Yes! There's a sun! It smells a bit of lamp.")]:null,
    f.warm?["How's your foot?",()=>tell('bo',"It's warm! It suddenly had a SOCK on! That's the best kind of dream.")]:null,
    !f.fed?["What is that thing?",()=>tell('bo',"I don't know. I only see its eyes. When it growls, my tummy hurts.")]:null,
    ["You're holding on to my boat.",()=>tell('bo',"Is that a boat? I thought it was a stick. I need it. I can't let go while I'm scared.")],
    ["Goodbye.",null]],()=>greet('bo','hi-bo',["Who are you? Are you a monster?","You came back! Nobody ever comes back.","Hello again. Is it morning yet?"]));},
});
// He wants a story before he'll let go. Nothing in it may frighten him.
async function bedtime(){
  const f=flags();
  await tell('bo',"It's not dark any more. I'm not cold. And the monster is only a cat!",'fennimore',"Then you can let go of my boat now.",'bo',"Yes. Only... could you tell me a story first? A nice one. Not a scary one.");
  const no=()=>tell('bo',inTurn('scary',["No, no! That's scary! Say another one!","I'd have a bad dream from that! Another one, please!"]));
  const pickOne=async list=>{for(;;){const i=await choose(list.map(l=>l[0]));await heroSays(list[i][0]);if(list[i][1])return tell('bo',list[i][1]);await no();}};
  await tell("All right. Once upon a time, there was...");
  await pickOne([["...a monster with a hundred teeth.",null],["...a cook in a little boat.","A cook! Like you! Go on!"],["...a deep, dark hole.",null]]);
  await tell("He was looking for something. And in the middle of the sea, he found...");
  await pickOne([["...a big storm.",null],["...something with very cold fingers.",null],["...a very big, very kind boy.","That's ME! I'm in it!"]]);
  await tell("And in the end...");
  await pickOne([["...everybody went home and had soup.","Soup... that's a good end. That's the best end."],["...nobody was ever seen again.",null],["...the lights went out.",null]]);
  await tell('bo',"Thank you. You can have your stick back. I mean your boat.","And this is for you. It's my stone. It's always warm. I hold it when I'm lost, and then I'm not so lost.");
  take('stone');await tell("Thank you, Bo. Sleep well.",'bo',"I AM asleep, silly.");
  tune='hush';await lookIn('hand');Sound.sfx('creak');const opens=animate('hand opens',3600);f.handOpen=true;await opens;await wait(500);
  await tell('pim',"He... he let go. He's SMILING! Oh, sorry. He's smiling.");tune='';
  putHero('ear',150,134,1);await wait(600);await tell("I'm awake. And the stone is still in my hand. How did THAT happen?","I don't want to know. My boat is free.");
}
defineCharacter('kitten',{name:'the kitten',colour:'#c4c2ca'});   // purrs, unvoiced
defineCharacter('sheep',{name:'the sheep',colour:'#e4e2e8'});
