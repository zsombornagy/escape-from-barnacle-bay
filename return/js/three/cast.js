"use strict";

/* ---------- the third island: who lives there, and what they say ---------- */
defineCharacter('may',{name:'May',stranger:'woman in a straw hat',colour:'#d4ec84',mouth:[13,20,3],breath:33,eye:[12,16,2,3],
  again:["My ears are fine. How are yours?","Once more, with sugar on it.","I'll tell you again. My carrots like the sound of it."],
  talk(){const f=flags();return conversation(()=>f.boatFree?[
    ["How is it, having a sister again?",()=>tell('may',"Noisy! She snores! I can hear it through the floor! It's lovely.")],
    ["Goodbye.",null]]:f.sisters?[
    ["How do I get my boat down?",()=>tell('may',"June has two wheels down there. They pull on the roots. When she pulls the roots, my tree moves.","I always thought it was the wind.")],
    ["Where should the boat go?",()=>tell('may',"To the left! Into the sea! NOT to the right. My tomatoes are on the right.")],
    ["Goodbye.",null]]:[
    ["Who are you?",()=>tell('may',"I'm May. This is my garden. Everything that grows on top is mine. Everything down below is... not mine.")],
    ["What's down below?",()=>tell('may',"My sister June. We're twins. We don't talk.","I wrote her a letter every week, for years. She never wrote back. Not one word. So I stopped.")],
    ["There's a boat in your tree.",()=>tell('may',"I know! It came flying over the hill, with a big snore behind it. Is it yours?",'fennimore',"Yes. I'm not proud of it.")],
    ["Can you help me get it down?",()=>tell('may',"That tree has a mind of its own. It leans to one side, then to the other. It's something in the roots.","But the roots are down there. With her.")],
    !f.turnipOut?["How do I get down below?",()=>tell('may',"There used to be a way down, right here. Then I planted a turnip on it. It's grown a bit.")]:null,
    !f.turnipOut?["Could you help me pull out the turnip?",()=>f.pumpkinOn?tell('may',"Now I've got time! You pull the turnip, I'll pull you!"):tell('may',"I can't leave my seeds! Look at those crows! If I turn round for one minute, they eat everything.","My scarecrow lost his head last winter. Nobody's afraid of him now.")]:null,
    ["Have you lost your glasses?",()=>tell('may',f.glassesT?"They fell down the well. It doesn't matter. I've got used to everything being round and green.":"They fell down the well, while I was looking for my glasses. Now I can't find anything.")],
    ["Goodbye.",null]],()=>greet('may','hi-may',["Hello! Mind the carrots! Is that a hat, or are you a mushroom?","Back again! Take your shoes off. No, leave them on. There are worms.","Hello, hello! It's a good day for growing."]));},
});
defineCharacter('june',{name:'June',stranger:'woman on the ceiling',colour:'#7894ec',mouth:[13,19,3],breath:33,eye:[12,15,2,3],
  again:["Is there earth in your ears? There's always earth in mine.","I said it once. It fell up. I'll say it again.","Same as before. Only upside down."],
  talk(){const f=flags();return conversation(()=>f.sisters?[
    ["May I use the wheels?",()=>tell('june',"Go on! I'll tell you a secret: they only turn one way. Two clicks, and then they jump back to the start.")],
    ["What do the wheels do?",()=>tell('june',"The red one pulls the left root. The blue one pulls the right root. The tree leans to where the pull is stronger.")],
    ["Isn't all the blood in your head?",()=>tell('june',"Isn't all the blood in your FEET? How can you live like that?")],
    ["Goodbye.",null]]:[
    ["You're standing on the ceiling!",()=>tell('june',"No, YOU'RE standing on the ceiling. I'm standing on the floor. Look, there's my carpet.")],
    ["Who are you?",()=>tell('june',"June. Everything that grows down is mine. Carrots, roots, potatoes. SHE only gets the green bits.")],
    ["Who's 'she'?",()=>tell('june',"My sister. May. She's got her feet right on my floor, all day long. Stamp, stamp, stamp.","I wrote to her every week, for years. She never answered. So now I don't talk to her.")],
    ["Who brings the letters?",()=>tell('june',"The mole. He's very careful. He'd never lose a letter.")],
    ["Can I use the root wheels?",()=>tell('june',"My wheels? Did SHE send you? No! If she wants something, she can write to me!")],
    ["Goodbye.",null]],()=>greet('june','hi-june',["Who's there? You came through my CARPET! ...Why are you upside down?","It's you again. You're still the wrong way up.","Mind the lamp. You nearly sat on it."]));},
});
defineCharacter('mole',{name:'the Mole',stranger:'mole',colour:'#eca0d8',mouth:[20,16,5],breath:28,
  again:["Haven't I said? I may have said it to the wall.","Yes, yes. The same again.","I'll say it to you, if that IS you."],
  talk(){const f=flags();return conversation(()=>f.moleReads?[
    ["How are the glasses?",()=>tell('mole',"Wonderful! I can see my own hands! I've got TWO!")],
    ["What will you do now?",()=>tell('mole',"Bring the letters to the right person. And read all the envelopes first. I've got a lot to do.")],
    ["Goodbye.",null]]:[
    ["Who are you?",()=>tell('mole',"I'm the Mole. I dig, I sleep, and I carry the post. I've never lost a letter. I've never seen one, either.")],
    ["What are you lying on?",()=>tell('mole',"Leaves! The softest leaves in the world. I find new ones every week, in my own post bag! Isn't that lucky?")],
    ["Those aren't leaves.",()=>tell('mole',"Of course they are. They're flat, and they smell of the garden. What else would they be?",'fennimore',"Take a good look.",'mole',"I am looking. It's all brown. It's always all brown.")],
    ["Can you see me?",()=>tell('mole',"Of course I can! You're the tall lady with the basket.")],
    ["Goodbye.",null]],()=>greet('mole','hi-mole',f.moleReads?["Oh, it's you! You've got a FACE! It's a good one!","Hello! I'm reading everything! Even the tap!"]:["Hello? Is somebody there? Or is it a potato?","Who's that? Say something else, potato.","Good evening. Or good morning. It's all one down here."]));},
});
defineCharacter('dog',{name:'the dog',colour:'#ecbc70'});
defineCharacter('crow',{name:'the crows',colour:'#807d88'});
