"use strict";

/* ---------- the night market: who's there, and what they say ---------- */
defineCharacter('bruna',{name:'Bruna',stranger:'big woman',colour:'#ff8a28',mouth:[13,18,3],breath:41,eye:[12,14,2,3],
  again:["I've said it. I'm saying it again. That's twice.","Did the ropes fall asleep on your ears?","Same knot, same answer."],
  talk(){const f=flags();return conversation(()=>f.showDone?[
    ["You untied it!",()=>tell('bruna',"The show's over, so the knot's open. A rule's a rule. I cried a bit, by the way. Don't tell the ropes.")],
    ["Do you know where I can find salt?",()=>tell('bruna',"Salt? Just let the water take you. The next rock is nothing BUT salt.")],
    ["Goodbye.",null]]:[
    ["Who are you?",()=>tell('bruna',"Bruna. I keep the knot. A hundred boats, a hundred ropes, one knot. If I untie one, they all float away.")],
    ["Could you untie my boat?",()=>tell('bruna',"When the show's over. That's the rule. First the market, then the show, then everybody goes home.",'fennimore',"When's the show over?",'bruna',"It started three years ago.")],
    ["Three years?",()=>tell('bruna',"Fitz never gets to the end. He tells it beautifully, and then he stops, and then he cries. So nobody can go home.","Most of us have learned to knit.")],
    !f.twineT?["Could I have a bit of rope?",async()=>{f.twineT=true;await tell('bruna',"You want ROPE? From ME? ...Here. It's a short one. I'll miss it.");take('twine');},false]:null,
    ["Goodbye.",null]],()=>greet('bruna','hi-bruna',["Stop right there! Is that your boat? It's in the knot now. Welcome to the Night Market.","Evening. Don't step on that rope. Or that one.","You again. The knot's still a knot."]));},
});
defineCharacter('moon',{name:'Madame Moon',stranger:'woman with a hat like the moon',colour:'#cce0fc',mouth:[14,11,3],breath:34,eye:[13,7,2,3],
  again:["The moon comes back every month. So do questions.","I'll say it again. Words are free here.","Listen with both ears this time, my darling."],
  talk(){const f=flags();return conversation(()=>[
    ["How does this market work?",()=>tell('moon',"Money's no good here, my darling. We swap. Look at the signs. The first picture is what they want. The second picture is what you get.")],
    ["What if I swap the wrong thing?",()=>tell('moon',"Then swap it back! Every swap works both ways. The sign turns round, that's all. Nobody ever loses anything at the Night Market.")],
    ["Why does nobody talk?",()=>tell('moon',"They're wearing masks. When you wear a mask, you're a fish, or a star, or an owl. Have you ever heard a star talk?")],
    ["What's the best thing here?",()=>tell('moon',"The fireflies. They only shine for people who are lost. So they shine for nearly everybody.")],
    !f.showDone?["Have you seen the show?",()=>tell('moon',"The first half. Two hundred times. Poor Fitz. His moon broke, his lamp went out, and his drum's got a hole in it.","But that isn't the real trouble. The real trouble is the end. There isn't one.")]:["Did you like the show?",()=>tell('moon',"I laughed, I cried, I dropped my hat. I'll never look at a crab the same way again.")],
    ["Goodbye.",null]],()=>greet('moon','hi-moon',["Good evening, my darling. Mind the step. There isn't one. That's why you have to mind it.","Back again? The night's long. It's always long here.","Look at you. You've got the face of somebody who's holding the wrong thing."]));},
});
defineCharacter('fitz',{name:'Fitz',stranger:'puppeteer',colour:'#eca0d8',mouth:[12,15,3],breath:42,eye:[10,11,2,3],
  again:["Again? You want to hear it AGAIN? Nobody ever wants to hear it again!","I've said that line already. But I can say it better.","Once more, with feeling."],
  talk(){const f=flags(),all=f.moonOn&&f.lampOn&&f.drumOn;return conversation(()=>f.showDone?[
    ["How do you feel?",()=>tell('fitz',"I've got an END! It's got a crab in it! Why did I never think of a crab?")],
    ["What will you do next?",()=>tell('fitz',"Sleep. And then I'll write a new one. It'll be about a man with a hat, who can't find his way home.",'fennimore',"How does it end?",'fitz',"I'll let you know.")],
    ["Goodbye.",null]]:[
    ["What is the play about?",()=>tell('fitz',"A little fisherman, all alone on the sea. One night, the moon falls down. It's very sad, and very beautiful.",'fennimore',"And then?",'fitz',"And then I cry.")],
    ["Why don't you play it?",()=>tell('fitz',...(all?["I don't know! I've got everything! I've only got no END!"]:["How can I?",...[!f.moonOn&&"My moon fell down, and it broke. It was as round and bright as a plate.",!f.lampOn&&"My lamp's gone out. And you can't light a real fire on a boat made of paper.",!f.drumOn&&"And my drum's got a hole. A storm without thunder is only rain."].filter(Boolean)]))],
    ["What's the end of the story?",()=>tell('fitz',"I don't KNOW! It was on the poster, and somebody tore it off! The moon's in the sea, it's dark, there's a storm, and then... and then...","And then I always think that nobody comes to help him.")],
    ["How does it work, back there?",()=>tell('fitz',"There are three ropes. Try them! They won't bite. But in the show, they have to come in the right order. It's on the poster.")],
    all?["Let's play it. I'll pull the ropes.",curtainUp]:null,
    ["Goodbye.",null]],()=>greet('fitz','hi-fitz',["Have you got a ticket? No? Me neither. Come in, come in. There's no show.","Oh, it's you. I'd wave, but I've got a fisherman on my hand.","Hello again. The fisherman says hello, too."]));},
});
for(const id in MASKS)defineCharacter('m'+id,{name:TRADER[id],colour:'#c4c2ca',talk:async()=>{animate('nod '+id,900);await tell(inTurn('masktalk',["The trader doesn't say a word, and points at the sign.","The trader nods, and points at the sign with two pictures.","Not a word. Only a finger, pointing up at the sign."]));}});
