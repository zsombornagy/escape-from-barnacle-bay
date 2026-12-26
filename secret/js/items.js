"use strict";

/* ---------- the things he can carry ---------- */
defineItem('ladle',{name:'ladle',
  icon:[[9,1,2,3,'#7a401c'],[8,3,2,3,'#945224'],[7,5,2,3,'#7a401c'],[3,8,6,3,'#ae682e'],[4,11,4,1,'#603016'],[3,8,6,1,'#24100a']],
  look:["My best ladle. A cook without a ladle is just a man in an apron.","It's stirred a lot of soup. Mostly the same soup."],
  useAlone:"I stir the air. It needs salt."});
defineItem('feather',{name:'green feather',
  icon:[[10,1,2,3,'#a4d458'],[8,2,3,4,'#70b848'],[6,4,3,4,'#489a3c'],[4,7,3,3,'#2e7c32'],[3,10,2,2,'#c4c2ca'],[2,12,1,1,'#c4c2ca']],
  look:["One of Polly's tail feathers. The end's nice and pointed.","It tickles. That's most of what it does."],useAlone:"I tickle my own nose. It works. I regret it."});
defineItem('quill',{name:'inky feather',
  icon:[[10,1,2,3,'#a4d458'],[8,2,3,4,'#70b848'],[6,4,3,4,'#489a3c'],[4,7,3,3,'#2e7c32'],[3,10,2,2,'#26222e'],[2,12,1,2,'#0c0a14']],
  look:"A quill, dripping with squid ink. I could write a very strong letter.",useAlone:"I need something to write on."});
defineItem('complaint',{name:'Form 12-C',
  icon:[[3,1,8,12,'#f0f0e8'],[4,3,6,1,'#ae2818'],[4,5,6,1,'#a19ea8'],[4,7,6,1,'#a19ea8'],[4,9,6,1,'#a19ea8']],
  look:["Form 12-C: Complaints. 'Who has upset you? How much? Please press hard.'","It's blank. Nobody's in trouble yet."],
  useAlone:"I've nothing to write with.",use:{quill:()=>writeComplaint(),feather:"The feather's dry. It only scratches."}});
defineItem('filled',{name:'filled-in Form 12-C',
  icon:[[3,1,8,12,'#f0f0e8'],[4,3,6,1,'#ae2818'],[4,5,5,1,'#26222e'],[4,7,6,1,'#26222e'],[4,9,3,1,'#26222e'],[8,10,2,2,'#26222e']],
  look:()=>heroSays({quibble:"A complaint about Mr Quibble. 'Never gives receipts.'",hardtack:"A complaint about Captain Hardtack. 'Too loud.'",pruitt:"A complaint about Pruitt. 'Too many rubber stamps.'",soup:"A complaint about the soup. I didn't hold back."}[state.flags.about]),
  use:{quill:()=>writeComplaint()}});
defineItem('biscuit',{name:'ship\'s biscuit',
  icon:[[3,4,8,7,'#d9b46a'],[4,3,6,9,'#d9b46a'],[5,5,1,1,'#8a6a3a'],[8,5,1,1,'#8a6a3a'],[6,7,1,1,'#8a6a3a'],[5,9,1,1,'#8a6a3a'],[8,9,1,1,'#8a6a3a']],
  look:["A ship's biscuit. I left a note that says I owe Quibble a doubloon.","Baked in 1712. A good year for gravel."],useAlone:"I'd like to keep my teeth."});
defineItem('polly',{name:'Polly',main:'talk',
  icon:[[5,1,4,4,'#489a3c'],[9,3,2,2,'#dc9e50'],[8,2,1,1,'#0c0a14'],[4,5,5,5,'#2e7c32'],[3,7,3,4,'#1f6028'],[4,11,2,3,'#d24024'],[7,10,1,2,'#c8823c']],
  look:"Molly's parrot, sitting on my shoulder and dropping crumbs down my collar.",talk:()=>pollySays(),
  useAlone:"She isn't a tool. She'd tell everybody I tried."});
defineItem('percy',{name:'Percy',main:'talk',
  icon:[[4,2,7,8,'#7c4030'],[4,1,7,2,'#24100a'],[3,2,2,8,'#24100a'],[6,5,1,1,'#fff290'],[9,5,1,1,'#fff290'],[6,8,4,1,'#24100a'],[5,10,5,2,'#5a2c22']],
  look:["Percy. A shrunken head, and a sous-chef. In that order, these days.","He's enjoying the view from my pocket. It's mostly pocket."],talk:()=>percyTalks(),
  useAlone:()=>tell('percy',"I'm not a tool, thank you. I'm management.")});
defineItem('fork',{name:'bent fork',
  icon:[[4,0,1,5,'#c4c2ca'],[6,0,1,5,'#c4c2ca'],[8,0,1,5,'#a19ea8'],[4,5,5,1,'#c4c2ca'],[6,6,1,4,'#a19ea8'],[7,9,1,4,'#807d88'],[8,12,2,1,'#807d88']],
  look:["The bent fork. There's a tiny captain's hat stamped on the handle. I never noticed that.","Solid silver, under the dirt. And bent, under everything else."],
  push:"I push it with both thumbs. It pushes back. This needs somebody heavier.",useAlone:"I've combed my hair with it before. Once was enough."});
defineItem('sfork',{name:'silver fork',
  icon:[[5,0,1,5,'#e4e2e8'],[7,0,1,5,'#e4e2e8'],[9,0,1,5,'#c4c2ca'],[5,5,5,1,'#e4e2e8'],[7,6,1,7,'#c4c2ca'],[6,12,3,1,'#c4c2ca']],
  look:"The founder's fork. Straight as an arrow, and still a little warm."});
defineItem('knife',{name:'silver knife',
  icon:[[7,0,2,8,'#e4e2e8'],[6,1,1,6,'#c4c2ca'],[7,8,2,5,'#807d88'],[6,8,1,5,'#a19ea8']],
  look:"The founder's knife. There are tooth marks on it. Wooden ones."});
defineItem('spoon',{name:'silver spoon',
  icon:[[5,0,4,5,'#e4e2e8'],[6,1,2,3,'#a19ea8'],[6,5,2,8,'#c4c2ca']],
  look:"The founder's spoon. I can see myself in it. Upside down, and worried."});
defineItem('bones',{name:'fish bones',
  icon:[[5,0,4,4,'#e4e2e8'],[6,1,1,1,'#26222e'],[6,4,2,8,'#c4c2ca'],[4,5,6,1,'#e4e2e8'],[3,7,8,1,'#e4e2e8'],[4,9,6,1,'#e4e2e8'],[5,12,4,1,'#e4e2e8']],
  look:["Fish bones. I was going to make a stock.","He's been with me since the harbour. We don't talk about it."],talk:"'Are you all right?' He's been better."});
defineItem('spade',{name:'spade',
  icon:[[10,0,3,1,'#945224'],[9,1,3,3,'#7a401c'],[7,3,3,3,'#945224'],[5,5,3,3,'#7a401c'],[2,7,5,5,'#a19ea8'],[2,7,5,1,'#e4e2e8'],[1,10,3,3,'#807d88']],
  look:["Mortimer's spade. He's sharpened it every day for forty years. It could split a hair.","The sharpest spade in the world, and it's buried one fish."],useAlone:"I'm not digging for the fun of it."});
defineItem('coconut',{name:'coconut',
  icon:[[4,3,6,9,'#5a3a1a'],[3,5,8,5,'#5a3a1a'],[5,4,3,2,'#8a5f34'],[6,7,1,1,'#1a0e06'],[8,7,1,1,'#1a0e06'],[7,9,1,1,'#1a0e06']],
  look:"A coconut. Half of a coconut would be more use to me.",open:"Not with my bare hands. I've tried. We've all tried.",
  use:{spade:async()=>{drop('coconut');take('bowl');Sound.sfx('coconut');await tell("One clean whack.","And there we are. A bowl. I'll have the other half for lunch.");},
    knife:"It's a butter knife. A very grand butter knife.",ladle:"I'd only hurt the ladle."}});
defineItem('bowl',{name:'coconut bowl',
  icon:[[1,5,12,2,'#efdcae'],[1,7,12,2,'#64492c'],[2,9,10,2,'#4a2412'],[4,11,6,1,'#24100a']],look:"Half a coconut. The finest crockery on the island."});
defineItem('soup',{name:'bowl of soup',
  icon:[[1,5,12,1,'#efdcae'],[2,6,10,1,'#70b848'],[1,7,12,2,'#64492c'],[2,9,10,2,'#4a2412'],[4,11,6,1,'#24100a'],[4,1,1,3,'#c4c2ca'],[8,2,1,2,'#c4c2ca']],
  look:"Coconut and seaweed, in a coconut, with seaweed.",useAlone:"I've had it for breakfast. And for the last forty breakfasts."});
defineItem('log',{name:'lookout\'s logbook',main:'look',
  icon:[[2,2,10,10,'#2c28a0'],[2,2,2,10,'#181468'],[5,4,5,2,'#f0f0e8'],[11,3,1,9,'#efdcae']],
  look:()=>tell("Wilf's logbook. 'Monday. Fog. Tuesday. Fog. Wednesday. Fog, but a different one.'","'Thursday. A light! Very big. Up high, going round and round. I waved.'","'Friday. The light again. I waved with both arms.'")});
defineItem('lantern',{name:'old lantern',
  icon:[[5,0,4,1,'#807d88'],[4,2,6,2,'#4a4652'],[4,4,6,7,'#18141f'],[5,5,4,5,'#36323e'],[4,11,6,2,'#4a4652']],
  look:"A lantern from the graveyard. The wind's always got the better of it."});
defineItem('flame',{name:'burning lantern',
  icon:[[5,0,4,1,'#807d88'],[4,2,6,2,'#4a4652'],[4,4,6,7,'#ff8a28'],[5,5,4,5,'#ffcc40'],[6,6,2,3,'#fffbd0'],[4,11,6,2,'#4a4652']],
  look:"The flame from the lighthouse. I sneezed on it earlier. It didn't even blink.",useAlone:"I blow on it. It ignores me."});
defineItem('wool',{name:'goat\'s wool',
  icon:[[3,3,8,8,'#c4c2ca'],[2,5,10,4,'#c4c2ca'],[4,4,4,2,'#ffffff'],[7,7,3,2,'#a19ea8'],[4,8,2,1,'#807d88']],
  look:"A big ball of goat's wool. It smells of cheese that hasn't happened yet."});
defineItem('socks',{name:'thick socks',
  icon:[[2,1,4,8,'#e4e2e8'],[2,8,6,3,'#e4e2e8'],[2,2,4,1,'#ae2818'],[8,2,4,8,'#c4c2ca'],[8,9,5,3,'#c4c2ca'],[8,3,4,1,'#ae2818']],
  look:"Goat's wool socks. So thick they can stand up by themselves.",useAlone:"They're not for me. My feet understand."});
defineItem('key',{name:'warm key',
  icon:[[2,4,5,6,'#807d88'],[4,6,1,2,'#0c0a14'],[7,6,6,2,'#a19ea8'],[10,8,1,3,'#a19ea8'],[12,8,1,2,'#a19ea8']],
  look:"An iron key. It spent thirty years in Barnaby's boot. I'm holding it by the edges."});
defineItem('tearform',{name:'Form 31-T',
  icon:[[3,1,8,12,'#cce0fc'],[4,3,6,1,'#2c28a0'],[4,5,6,1,'#7894ec'],[4,7,6,1,'#7894ec'],[6,9,2,2,'#3838bc']],
  look:"Form 31-T: Permission to Shed Tears. 'Valid until sunrise. One eye or both.'"});
defineItem('tear',{name:'a single tear',
  icon:[[9,1,2,3,'#7a401c'],[8,3,2,3,'#945224'],[7,5,2,3,'#7a401c'],[3,8,6,3,'#ae682e'],[4,11,4,1,'#603016'],[4,8,4,1,'#a0bcf4'],[5,8,1,1,'#ffffff']],
  look:"One tear, at the bottom of my other ladle. I own three. I knew it would matter one day."});
defineItem('swordfish',{name:'stuffed swordfish',
  icon:[[0,6,5,1,'#c4c2ca'],[4,4,6,5,'#3838bc'],[4,8,5,1,'#a0bcf4'],[6,2,2,2,'#2c28a0'],[10,5,2,3,'#2c28a0'],[12,3,1,7,'#221c84'],[5,5,1,1,'#ffffff']],
  look:["The one that got away. Eventually.","He fits in my pocket as long as I don't sit down."]});
defineItem('donot',{name:'bottle marked DO NOT',
  icon:[[6,0,2,3,'#c89a5a'],[5,3,4,2,'#642a8c'],[3,5,8,8,'#642a8c'],[4,6,1,5,'#d474bc'],[4,7,6,4,'#efdcae'],[5,8,4,1,'#ae2818']],
  look:"'DO NOT'. It's humming. In my pocket.",open:"I open it. It says something in Portuguese. I close it again.",useAlone:"Not even I am that thirsty."});
defineItem('ledger',{name:'tax ledger',
  icon:[[1,1,12,12,'#5e100a'],[1,1,2,12,'#3c0806'],[4,3,7,2,'#ffcc40'],[12,2,1,11,'#efdcae'],[4,7,7,1,'#861a10']],
  look:["Three hundred years of tax. It's the driest thing I've ever read.","Page one. 'Sand, beach, one. Tax on each grain, see over.' It goes on like that."],
  use:{quill:"If I sign it, it's over. I'd rather not."}});

const COMPLAIN=[["Mr Quibble. He never gives receipts.",'quibble'],["Captain Hardtack. He's too loud.",'hardtack'],["Pruitt. He has too many rubber stamps.",'pruitt'],["The soup. It's always the same soup.",'soup']];
async function writeComplaint(){
  await tell("Right. Who's upset me today?");
  const i=await choose(COMPLAIN.map(c=>c[0]));
  await heroSays(COMPLAIN[i][0]);
  drop('complaint');take('filled');flags().about=COMPLAIN[i][1];
}
function pollySays(){return tell('parrot',inTurn('polly',["SQUAWK! 'I MISS ME GRANNY!' BOO HOO HOO!","SQUAWK! 'SHE ALWAYS SANG TO ME!' SNIFF!"]));}
