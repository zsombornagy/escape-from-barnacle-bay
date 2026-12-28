"use strict";

/* ---------- the first island: who lives there, and what they say ---------- */
defineCharacter('grimsby',{name:'Inspector Grimsby',colour:'#e4e2e8',mouth:[15,12,4]});
Object.assign(CAST.sailor,{name:'Wilf',sprite:'wilf',mouth:[12,14,4],eye:[11,10,2,3]});

defineCharacter('odo',{name:'Odo',stranger:'man in uniform',colour:'#a0bcf4',mouth:[13,17,3],breath:44,eye:[12,11,2,3],
  again:["I have told you once. I will tell you twice. But not three times.","The answer is the same. The time is the same, too.","As I said. At five to twelve."],
  talk(){const f=flags();return f.noon?conversation(()=>[
    ["Is the gate open?",()=>tell('odo',"Open! At twelve o'clock exactly! Oh, it's a beautiful sight.")],
    ["Which way is Barnacle Bay?",()=>tell('odo',"I've never heard of it. But the sea only runs one way here. Out of the gate, and round.","You can't row back in. Nobody ever has.")],
    ["Have you had your lunch?",()=>tell('odo',"I'm having it at one minute past. I've waited this long. I can do it properly.")],
    ["Goodbye.",null]],()=>greet('odo','hi-odo-noon',["TWELVE! It's TWELVE! Good AFTERNOON!","Good afternoon! I do like saying that."])):conversation(()=>[
    ["Who are you?",()=>tell('odo',"Odo. I open the harbour gate at twelve o'clock. And I close it at one minute past.")],
    ["Could you open the gate for me?",()=>tell('odo',"Of course! At twelve o'clock.",'fennimore',"What time is it now?",'odo',"Five to twelve.",'fennimore',"Good. Only five minutes, then.",'odo',"Yes. It's been only five minutes for a very long time.")],
    f.clockTalk?["Has the clock stopped?",()=>tell('odo',"The clock is never wrong. If the clock says five to twelve, it's five to twelve.",'fennimore',"But it always says five to twelve.",'odo',"Yes. It's very reliable.")]:null,
    ["How did I get in, if it's closed?",()=>tell('odo',"In is easy. The sea pushes you in, and the gate goes 'clang' behind you. Out is at twelve.")],
    f.odoWet?["Are you dry yet?",async()=>{f.odoDry=true;await tell('odo',"Almost. I'm staying in here until I know what the sky is doing.");}]:["What's the umbrella for?",()=>tell('odo',"For the rain. The rain comes at four o'clock. So I've never opened it.")],
    ["Goodbye.",null]],()=>f.odoWet?greet('odo','hi-odo-wet',["Rain! At five to twelve! That is FOUR HOURS too early!","I'm staying in my box, thank you."]):greet('odo','hi-odo',["Good morning! It's five to twelve.","Good morning! It's still five to twelve.","Good morning again! Guess what time it is."]));},
});

defineCharacter('mayor',{name:'the Mayor',stranger:'man with scissors',colour:'#ffcc40',mouth:[14,21,3],breath:44,eye:[13,16,1,3],
  again:["I've said that already. It's in my speech, on page nine.","Were you asleep? Don't worry. Many people are, when I speak.","Once more, then, for the people at the back!"],
  talk(){const f=flags();return f.noon?conversation(()=>[
    ["How does it feel?",()=>tell('mayor',"I cut the ribbon! SNIP! Did you hear it? Snip!")],
    ["Do you want your hat back?",()=>tell('mayor',"The owls may keep it. I'm going to open an owl house. I'll need a ribbon.")],
    ["Goodbye.",null]],()=>greet('mayor','hi-mayor-noon',["Welcome to our FOUNTAIN! It's OPEN!","Have some lunch! Have two! We've got years of it!"])):conversation(()=>[
    ["What are you doing with those scissors?",()=>tell('mayor',"I'm opening the new fountain! I cut the ribbon at twelve o'clock.","I've been standing here for a while. My arm hurts.")],
    ["Couldn't you cut it now?",()=>tell('mayor',"Now? It's five to twelve! The sign says twelve! What would people think?")],
    ["What's wrong with the clock?",async()=>{f.clockTalk=true;await tell('mayor',"Nothing! It's a very fine clock. It just needs a little time.","Tilda's grandfather looks after it. He's having a nap. He gets up at twelve.");}],
    !f.towerOpen?["Can I go up the clock tower?",()=>tell('mayor',"The key is on the goose. Nobody has ever got the key FROM the goose.","That's why it's safe there.")]:null,
    f.hatGiven?["How's the umbrella?",()=>tell('mayor',"Wonderful! My head is cool! My ears are cool! I'm a cool Mayor!")]:["Aren't you hot in that hat?",()=>tell('mayor',"Very! The sun hasn't moved for years. It's always right on top of me.","But without the hat, my head would burn. A Mayor needs shade.")],
    ["Goodbye.",null]],()=>greet('mayor','hi-mayor',["Stand back, please! The great moment is coming!","It's almost time! It's always almost time!","Ah, a crowd! Well. You."]));},
});

defineCharacter('brioche',{name:'Madame Brioche',stranger:'baker',colour:'#eca0d8',mouth:[16,19,3],breath:40,eye:[14,14,2,3],
  again:["Again? You've got flour in your ears, my dear.","It's like bread, my dear. I'll say it until it's done.","I said it before, but I like saying it."],
  talk(){const f=flags();return f.noon?conversation(()=>[
    ["How's the bread?",()=>tell('brioche',"It's READY! Listen to it! That crack! That's a crust singing!")],
    ["Do you have any salt?",()=>tell('brioche',"I put it all in the bread, my dear. Years ago. I'm so sorry.")],
    ["Goodbye.",null]],()=>greet('brioche','hi-brioche-noon',["Eat, eat, eat! You're much too thin!","More bread? Of course, more bread!"])):conversation(()=>[
    ["That smells wonderful!",()=>tell('brioche',"It's nearly ready! It's been nearly ready for years. The smell is driving me crazy.")],
    ["Could I have some bread?",()=>tell('brioche',"At twelve, my dear. Bread that comes out early is only warm sadness.")],
    ["Do you have any salt?",()=>tell('brioche',"All in the bread, my dear. Every grain. And the bread is in the oven.")],
    !f.bucket?["What's the bucket for?",()=>tell('brioche',"The oven door won't stay shut. So I put something heavy in front of it.","It isn't really heavy enough. I have to look at it all the time.")]:f.ovenAnchor?["How's the oven door?",()=>tell('brioche',"It's not going anywhere! That's the best thing anybody has ever parked in my kitchen.")]:null,
    ["Are those crumbs for anybody?",()=>tell('brioche',"The crumbs? Take them. I only give away the bread at twelve. Nobody ever said anything about crumbs.")],
    ["Goodbye.",null]],()=>greet('brioche','hi-brioche',["Hello, my dear! Don't touch! Don't open! Don't even breathe on it!","Shh! It's at a very difficult moment!","Back again? It's still nearly ready."]));},
});

defineCharacter('tilda',{name:'Tilda',stranger:'girl',colour:'#a4d458',mouth:[10,15,3],breath:33,eye:[9,11,2,3],
  again:["I told you that already. Grown-ups never listen.","Do you want me to write it on your hand?","Same answer. I checked."],
  talk(){const f=flags();return f.noon?conversation(()=>[
    ["You did it!",()=>tell('tilda',"WE did it. I had the cogs. You had the arms.")],
    ["Is your grandfather awake?",()=>tell('tilda',"He asked what time it was. I said twelve. He said, 'I knew it.'")],
    ["Goodbye.",null]],()=>greet('tilda','hi-tilda-noon',["Try the bread! It's got a middle!","I've had four lunches. I had four years to think about them."])):conversation(()=>[
    ["Who are you?",()=>tell('tilda',"I'm Tilda. I'm nine. I mend things while Grandpa is asleep.",'fennimore',"How long has he been asleep?",'tilda',"I'm nine, and I've never heard him say hello.")],
    ["Why don't you wake him up?",()=>tell('tilda',"I tried. I had a drum. He said, 'Is it twelve?' I said no. He went back to sleep.")],
    f.seenClock||f.clockTalk?["Can you mend the big clock?",async()=>{f.clockTalk=true;await tell('tilda',"I'd love to! But I'm not allowed up the tower until I'm ten. I'll be ten at two o'clock.","YOU could do it. You're really old.",'fennimore',"Thank you.");}]:null,
    f.seenClock||f.clockTalk?["What does a clock need?",()=>tell('tilda',"Three things. All the wheels have to touch. Something has to pull it. And nothing may be in the way.")]:null,
    ["Can I borrow a cog?",()=>f.cog?tell('tilda',"You already found the right one!"):tell('tilda',"Yes! But only one at a time. If it doesn't fit, bring it back and take another one.")],
    ["Goodbye.",null]],()=>greet('tilda','hi-tilda',["Shh! Grandpa's asleep! You can talk normally, though. He can't hear anything.","Hello again! Mind the small screws.","Did you break something? I hope you broke something."]));},
});

defineCharacter('goose',{name:'the goose',colour:'#e4e2e8'});   // HONK, unvoiced
defineCharacter('owl',{name:'the owls',colour:'#dcc288'});     // and so are these
