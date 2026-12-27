"use strict";

/* ---------- the things he can carry ---------- */
defineItem('jar',{name:'empty salt jar',
  icon:[[4,1,6,2,'#ae682e'],[3,3,8,10,'#a0bcf4'],[4,4,6,8,'#cce0fc'],[4,4,1,7,'#ffffff'],[5,7,4,2,'#ffffff'],[5,7,4,1,'#2c28a0']],
  look:["My salt jar. It's empty. That's how all of this started.","I turn it over. Nothing. Not one grain."],open:"I look inside. Still no salt.",
  useAlone:"I shake it over nothing. Nothing gets nothing on it."});

defineItem('bow',{name:'rope with a bow',icon:[[1,3,5,4,'#c4a468'],[2,4,3,2,'#64492c'],[8,3,5,4,'#c4a468'],[9,4,3,2,'#64492c'],[5,4,4,4,'#dcc288'],[4,8,2,5,'#a68450'],[8,8,2,4,'#a68450']],
  look:["The end of the rope that was meant to bring me home. It's still got Wilf's bow in it.","It's a very pretty bow. It's a very bad knot."],open:"It comes undone if you look at it. I'd better not.",useAlone:"I pull it. It would come undone. I stop pulling it."});

// the island of bells
defineItem('crumbs',{name:'bag of crumbs',
  icon:[[5,1,4,2,'#a68450'],[4,3,6,1,'#ae2818'],[3,4,8,8,'#dcc288'],[2,6,10,5,'#c4a468'],[5,6,2,1,'#64492c'],[8,8,2,1,'#64492c']],
  look:["A bag of bread crumbs. They're very old, and still a bit warm.","It's almost bread. It's the memory of bread."],useAlone:"I try one. It's like eating a tiny stone."});
defineItem('towerkey',{name:'big key',icon:[[2,3,5,5,'#ffcc40'],[4,5,1,1,'#24100a'],[7,5,6,2,'#dc9e50'],[10,7,1,3,'#dc9e50'],[12,7,1,3,'#dc9e50']],
  look:"A big key with a clock on it. It smells of goose."});
const COGS={cogS:['small cog',6,8],cogM:['middle cog',9,10],cogL:['big cog',14,14]};
for(const [id,[name,r]] of Object.entries(COGS))defineItem(id,{name,
  icon:(k=>[[7-k,5,k*2,4,'#dc9e50'],[5,7-k,4,k*2,'#dc9e50'],[8-k,8-k,k*2-2,k*2-2,'#ae682e'],[6,6,2,2,'#24100a']])(Math.round(r/2)),
  look:"One of the cogs from the workshop. It wants to be part of something."});
defineItem('anchor',{name:'anchor',
  icon:[[6,1,3,2,'#a19ea8'],[7,3,1,9,'#807d88'],[4,4,7,1,'#a19ea8'],[2,8,2,3,'#807d88'],[11,8,2,3,'#63606c'],[3,10,3,2,'#807d88'],[9,10,3,2,'#63606c'],[5,11,5,2,'#807d88']],
  look:["The anchor from my boat. It's the heaviest thing I own.","I'm carrying an anchor in my pocket. Don't ask me how."],useAlone:"I'm already standing still."});
defineItem('bucket',{name:'empty bucket',icon:[[3,2,8,1,'#807d88'],[2,3,1,2,'#807d88'],[11,3,1,2,'#807d88'],[2,5,10,2,'#c8823c'],[3,7,8,5,'#945224'],[3,9,8,1,'#807d88']],
  look:"A good strong bucket. There's nothing in it."});
defineItem('water',{name:'bucket of water',icon:[[3,2,8,1,'#807d88'],[2,3,1,2,'#807d88'],[11,3,1,2,'#807d88'],[2,5,10,2,'#7894ec'],[3,5,5,1,'#cce0fc'],[3,7,8,5,'#945224'],[3,9,8,1,'#807d88']],
  look:"A bucket of water. It's nice and heavy.",useAlone:"I'd only have to dry it up again."});
defineItem('umbrella',{name:'umbrella',icon:[[10,1,2,1,'#603016'],[9,2,2,2,'#603016'],[7,4,3,2,'#d24024'],[6,6,3,2,'#ffffff'],[5,8,3,2,'#d24024'],[3,10,3,2,'#ffffff'],[2,12,2,1,'#807d88']],
  look:"A big umbrella, red and white. It's never been open. The label is still on it.",open:"Not here. It's bad luck, and I've got enough of that.",useAlone:"I'm not the one who needs shade."});
defineItem('hat',{name:'top hat',icon:[[4,2,6,8,'#26222e'],[4,2,2,8,'#4a4652'],[4,8,6,1,'#ae2818'],[2,10,10,2,'#18141f']],
  look:["The Mayor's hat. It's deep, dark and soft inside. Somebody could live in it.","It's a very good hat. It's got a very good roof."],useAlone:"I've already got a hat. It's part of the job."});
defineItem('bell',{name:'little bell',icon:[[6,1,2,2,'#945224'],[5,3,4,3,'#ffcc40'],[4,6,6,3,'#dc9e50'],[3,9,8,2,'#ffcc40'],[6,11,2,2,'#603016'],[5,3,1,5,'#fff290']],
  look:["The little bell from Tilda. It's got a very clear voice.","It says 'ting'. I'll always know what time it is. It's ting."],useAlone:async()=>{if(CHAPTERS[flags().chapter]?.room==='hand'&&state.room!=='dream')return heroSays("Ring a bell? HERE? I'm not that brave.");Sound.sfx('buoy');await heroSays("Ting.");}});

// the sleeping island
defineItem('cup',{name:'cup',icon:[[3,5,7,6,'#ffffff'],[3,5,7,1,'#a0bcf4'],[10,6,2,3,'#c4c2ca'],[2,11,9,1,'#e4e2e8']],look:"A clean white cup. It's empty.",
  use:{flower:()=>{drop('cup');drop('flower');take('flowercup');return heroSays("One flower in the cup. It looks sleepy already.");},hot:"Hot water in a cup. That's not tea. That's a very small bath.",kettle:"Cold water in a cup. I'm not THAT thirsty.",jar:"Nothing into nothing."}});
defineItem('flowercup',{name:'cup with a flower',icon:[[5,1,4,4,'#7894ec'],[6,2,2,2,'#ffffff'],[3,5,7,6,'#ffffff'],[3,5,7,1,'#a0bcf4'],[10,6,2,3,'#c4c2ca'],[2,11,9,1,'#e4e2e8']],look:"A cup with a blue flower in it. It's half a cup of tea. The dry half.",
  use:{hot:async()=>{drop('hot');drop('flowercup');take('tea');await tell("Hot water on top. Stir. Wait. There.","I'm yawning just from the smell of it.");},kettle:"The water's cold. The flower would only swim."}});
defineItem('kettle',{name:'kettle',icon:[[6,1,3,2,'#24100a'],[4,3,7,1,'#63606c'],[3,4,8,7,'#4a4652'],[4,5,1,4,'#a19ea8'],[11,5,2,2,'#807d88'],[3,11,8,1,'#26222e']],look:["A kettle full of water. The water's cold.","A cook knows what to do with a kettle. I only need something hot."]});
defineItem('hot',{name:'hot kettle',icon:[[6,1,3,2,'#24100a'],[4,3,7,1,'#63606c'],[3,4,8,7,'#ae2818'],[4,5,1,4,'#ec6630'],[11,5,2,2,'#807d88'],[12,1,1,3,'#ffffff'],[3,11,8,1,'#26222e']],look:"The kettle's hot. It's singing, very softly."});
defineItem('spoon2',{name:'wooden spoon',icon:[[9,1,4,4,'#ecbc70'],[7,4,3,3,'#dc9e50'],[5,6,3,3,'#dc9e50'],[3,8,3,3,'#c8823c'],[1,10,3,3,'#c8823c']],look:"A long wooden spoon. It's thick and strong. My kind of tool.",useAlone:"I stir the night. It's a bit thick."});
defineItem('flower',{name:'blue flower',icon:[[5,2,4,4,'#7894ec'],[4,3,6,2,'#a0bcf4'],[6,3,2,2,'#ffffff'],[7,6,1,7,'#2e7c32'],[5,9,2,2,'#489a3c']],look:["The flower that the bees fell asleep on. I'd better not smell it too long.","It's soft and blue, and it makes my eyes heavy."],useAlone:"I smell it. Oh. That's... where was I?"});
defineItem('tea',{name:'cup of sleepy tea',icon:[[4,1,1,3,'#c4c2ca'],[8,2,1,2,'#c4c2ca'],[3,5,7,6,'#ffffff'],[3,5,7,2,'#5a6ee0'],[10,6,2,3,'#c4c2ca'],[2,11,9,1,'#e4e2e8']],look:"A cup of tea from the sleepy flower. One sip, and I'd be gone.",
  useAlone:()=>state.room==='ear'?sleepNow():heroSays("Not here. I'd fall over. I should lie down somewhere soft first.")});
defineItem('shroom',{name:'glowing mushroom',icon:[[4,2,6,2,'#6cccca'],[2,4,10,3,'#34aab4'],[4,3,2,1,'#ffffff'],[2,7,10,1,'#0c405a'],[6,8,3,5,'#b0ece4']],look:["A mushroom that glows. It's cold, and it never goes out.","I'm a cook. I know this one. You look at it. You don't eat it."],useAlone:"It lights up my pocket. There's a lot in there."});
defineItem('lantern2',{name:'lantern',icon:[[6,0,2,2,'#807d88'],[4,2,6,2,'#4a4652'],[4,4,6,7,'#ff8a28'],[5,5,4,5,'#ffcc40'],[6,6,2,3,'#fffbd0'],[4,11,6,2,'#4a4652']],look:"Pim's lantern. It's small and warm, and very bright. Like a sun with a handle."});
defineItem('cloth2',{name:'tablecloth',icon:[[2,3,10,8,'#ffffff'],[2,3,3,3,'#d24024'],[8,3,3,3,'#d24024'],[5,6,3,3,'#d24024'],[2,9,3,2,'#d24024'],[8,9,3,2,'#d24024']],look:"A tablecloth, red and white. It's nearly as big as a sail.",useAlone:"There's no table in my pocket."});
defineItem('sock',{name:'giant sock',icon:[[4,0,6,2,'#ffffff'],[4,2,6,2,'#ae2818'],[4,4,6,2,'#ffffff'],[4,6,6,2,'#ae2818'],[4,8,8,2,'#ffffff'],[5,10,8,3,'#ae2818']],look:["It isn't a flag. It's got a heel.","One very, very big sock. I could sleep in it. So could my boat."],useAlone:"I'd need four more legs."});
defineItem('crook',{name:'shepherd\'s crook',icon:[[5,1,4,1,'#dc9e50'],[4,2,2,3,'#dc9e50'],[8,2,2,2,'#dc9e50'],[8,4,1,9,'#c8823c'],[9,4,1,9,'#945224']],look:"A long stick with a hook on the end. It's for sheep, and for things that are too high up.",useAlone:"I hook the air. It gets away."});
defineItem('stone',{name:'warm stone',icon:[[4,4,7,6,'#a05a40'],[3,5,9,4,'#a05a40'],[4,4,5,2,'#de9a70'],[5,5,2,1,'#fcd8b4']],look:["Bo's stone. It's still warm. It's always warm.","It fits right in my hand. When I hold it, I'm a bit less lost."],useAlone:"I hold it for a while. That's better."});

// the upside-down island
defineItem('trowel',{name:'trowel',icon:[[9,1,3,3,'#ae2818'],[7,3,3,3,'#ae2818'],[5,5,3,3,'#a19ea8'],[2,7,5,5,'#c4c2ca'],[2,7,3,1,'#ffffff']],look:"A small trowel. It's for digging small holes, or big ones, slowly.",useAlone:"I need a good place to dig."});
defineItem('bone',{name:'bone',icon:[[2,3,3,3,'#e4e2e8'],[4,2,2,3,'#ffffff'],[4,5,6,3,'#e4e2e8'],[4,5,6,1,'#ffffff'],[9,7,3,3,'#e4e2e8'],[8,9,3,3,'#c4c2ca']],look:"A big old bone. Somebody loved this bone."});
defineItem('ring',{name:'red ring',icon:[[4,1,6,2,'#d24024'],[2,3,2,8,'#d24024'],[10,3,2,8,'#ae2818'],[4,11,6,2,'#ae2818'],[4,6,6,2,'#ae682e'],[6,3,2,8,'#ae682e'],[6,6,2,2,'#0c0a14']],look:["A red ring with spokes, and a square hole in the middle. It's a wheel for something. It's a bit wet from the dog.","Square hole. So there's a square pin for it, somewhere."]});
defineItem('pumpkin',{name:'pumpkin',icon:[[6,1,2,2,'#2e7c32'],[3,3,8,9,'#ec6630'],[2,4,10,7,'#ec6630'],[4,3,1,9,'#ff8a28'],[7,3,1,9,'#ff8a28'],[10,4,1,7,'#ae682e']],look:"A pumpkin. I'd make soup of it. But it looks at me as if it had other plans.",useAlone:"I hold it over my head. No. I've got one."});
defineItem('can',{name:'watering can',icon:[[3,5,6,7,'#1c849c'],[3,5,2,7,'#6cccca'],[9,6,2,2,'#12607c'],[11,4,2,3,'#6cccca'],[4,2,4,1,'#12607c'],[3,3,1,2,'#12607c']],look:"A watering can. Empty."});
defineItem('canfull',{name:'full watering can',icon:[[3,5,6,7,'#1c849c'],[3,5,6,2,'#a0bcf4'],[3,7,2,5,'#6cccca'],[9,6,2,2,'#12607c'],[11,4,2,3,'#6cccca'],[12,8,1,1,'#a0bcf4'],[4,2,4,1,'#12607c'],[3,3,1,2,'#12607c']],look:"A watering can, full of water.",useAlone:"I water my shoes. They don't grow."});
defineItem('glasses',{name:'glasses',icon:[[1,5,5,5,'#dc9e50'],[2,6,3,3,'#cce0fc'],[8,5,5,5,'#dc9e50'],[9,6,3,3,'#cce0fc'],[6,6,2,1,'#dc9e50']],look:"Glasses. Strong ones. I look through them, and I can see my own thoughts.",useAlone:"I put them on. The whole world jumps at me. I take them off."});
defineItem('lettersM',{name:'pink letters',icon:[[2,4,9,7,'#eca0d8'],[3,3,9,7,'#d474bc'],[3,3,9,1,'#ffffff'],[6,5,3,2,'#b050a4'],[1,7,11,1,'#2e7c32']],look:"A bundle of pink letters. 'To June, from May.' There must be a hundred."});
defineItem('lettersJ',{name:'blue letters',icon:[[2,4,9,7,'#a0bcf4'],[3,3,9,7,'#7894ec'],[3,3,9,1,'#ffffff'],[6,5,3,2,'#4650d0'],[1,7,11,1,'#ae682e']],look:"A bundle of blue letters. 'To May, from June.' There must be a hundred."});
defineItem('mint',{name:'pot of mint',icon:[[4,8,6,5,'#ae682e'],[4,8,6,1,'#dc9e50'],[3,3,3,3,'#489a3c'],[6,1,3,4,'#70b848'],[9,3,3,3,'#489a3c'],[5,5,5,3,'#2e7c32']],look:["A little pot of mint. It's grown since I last looked.","It smells fresh and green. You could find it in the dark."],useAlone:"I smell it. For a moment, I'm not lost at all."});

// the night market
defineItem('shell',{name:'pink shell',icon:[[4,3,6,3,'#fcd8b4'],[2,6,10,4,'#eca0d8'],[4,10,6,2,'#d474bc'],[4,4,1,7,'#b050a4'],[7,3,1,8,'#b050a4'],[10,5,1,5,'#b050a4']],look:"A pink shell.",useAlone:"I hold it to my ear. It says 'shhh'. Everybody says 'shhh' to me lately."});
defineItem('button',{name:'gold button',icon:[[4,3,6,8,'#ffcc40'],[3,4,8,6,'#ffcc40'],[4,3,5,2,'#fff290'],[5,6,1,2,'#603016'],[8,6,1,2,'#603016']],look:"A gold button. It's not mine. Mine are wood."});
defineItem('twine',{name:'bit of rope',icon:[[2,3,9,2,'#c4a468'],[10,5,2,2,'#c4a468'],[3,7,8,2,'#a68450'],[2,9,2,2,'#a68450'],[3,11,8,1,'#c4a468']],look:"A bit of rope from Bruna. It's short, but it's strong. The opposite of her."});
defineItem('fish',{name:'fish',icon:[[2,5,8,4,'#7894ec'],[3,4,6,6,'#7894ec'],[3,5,5,1,'#cce0fc'],[10,3,2,3,'#4650d0'],[10,8,2,3,'#4650d0'],[4,6,1,1,'#0c0a14']],look:"A fresh fish. Any other day, I'd cook it.",useAlone:"It's looking at me. I'm looking at it. We're both sorry."});
defineItem('scarf4',{name:'striped scarf',icon:[[1,2,5,4,'#1c849c'],[3,4,5,4,'#d24024'],[5,6,5,4,'#1c849c'],[7,8,5,3,'#d24024'],[9,10,4,3,'#1c849c'],[1,5,2,2,'#12607c']],look:"A warm scarf with stripes. It smells of oranges."});
defineItem('drum',{name:'drum',icon:[[2,2,10,1,'#603016'],[2,3,10,3,'#ffffff'],[2,6,10,6,'#d24024'],[3,6,1,6,'#ffcc40'],[7,6,1,6,'#ffcc40'],[10,6,1,6,'#ffcc40'],[2,11,10,1,'#603016']],look:"A small red drum. It's got a big voice.",useAlone:"Boom. A hundred masks turn round. I put it away."});
defineItem('mirror',{name:'round mirror',icon:[[3,0,8,11,'#ae682e'],[2,1,10,9,'#dc9e50'],[4,2,6,7,'#cce0fc'],[3,3,8,5,'#cce0fc'],[4,3,3,3,'#ffffff'],[8,7,2,1,'#a0bcf4'],[6,11,2,3,'#ae682e']],look:"A round, bright mirror, as big as a plate. There's a tired cook in it."});
defineItem('kite',{name:'kite',icon:[[6,0,2,2,'#d24024'],[4,2,6,3,'#d24024'],[3,4,8,2,'#ffcc40'],[4,6,6,2,'#34aab4'],[6,8,2,2,'#34aab4'],[7,10,1,1,'#c4c2ca'],[8,11,2,1,'#c4c2ca'],[9,12,2,1,'#c4c2ca']],look:"A kite. It's lovely. I've got no idea what to do with it."});
defineItem('fireflies',{name:'jar of fireflies',icon:[[4,1,6,2,'#ae682e'],[3,3,8,10,'#181468'],[4,5,1,1,'#fff290'],[8,4,1,1,'#ffe45c'],[6,7,2,2,'#ffffff'],[9,9,1,1,'#fff290'],[4,10,1,1,'#ffe45c'],[3,3,1,10,'#a0bcf4'],[10,3,1,10,'#5a6ee0']],look:["A jar full of fireflies. They shine for people who are lost.","They're very bright today. I'm trying not to take it personally."],open:"Not here. They'd be gone, and I'd be in the dark.",useAlone:"I shake it, very gently. They shine at me, quite hard."});

// salt rock
defineItem('kettle5',{name:'hot kettle',icon:[[6,1,3,2,'#0c405a'],[4,3,7,1,'#6cccca'],[3,4,8,7,'#1c849c'],[4,5,1,4,'#b0ece4'],[11,5,2,2,'#12607c'],[12,1,1,3,'#ffffff'],[3,11,8,1,'#0c405a']],look:"Pearl's kettle, full of hot water."});
defineItem('pickaxe',{name:'pickaxe',icon:[[2,3,10,2,'#a19ea8'],[1,4,2,3,'#807d88'],[11,4,2,3,'#807d88'],[2,3,8,1,'#e4e2e8'],[6,5,2,8,'#c8823c'],[7,5,1,8,'#7a401c']],look:"A good, heavy pickaxe. A bit salty.",useAlone:"I swing it round. That's how accidents happen."});
defineItem('lump',{name:'lump of salt',icon:[[4,3,6,3,'#ffffff'],[2,5,10,6,'#cce0fc'],[2,5,5,4,'#ffffff'],[8,8,4,3,'#a0bcf4']],look:"A lump of salt, as big as my head. It won't go into the jar like that.",useAlone:"I lick it. Yes. That's salt.",use:{pickaxe:"I'd only get smaller lumps. It has to be fine. That's a job for a mill.",jar:"It's bigger than the jar."}});
defineItem('sheet',{name:'white sheet',icon:[[2,3,10,8,'#ffffff'],[2,3,1,8,'#c4c2ca'],[6,3,1,8,'#e4e2e8'],[10,3,1,8,'#c4c2ca'],[2,10,10,1,'#c4c2ca']],look:"A big, strong, white sheet. The wind loves it.",useAlone:"I put it over my head. 'Woo.' The crab doesn't even look."});
defineItem('salt5',{name:'jar of salt',icon:[[4,1,6,2,'#ae682e'],[3,3,8,10,'#a0bcf4'],[4,4,6,8,'#ffffff'],[4,4,1,7,'#cce0fc']],look:["Salt. A whole jar of it. I'm not letting go of this.","I shake it. It makes the most beautiful sound in the world."],open:"Not one grain. Not until we're home.",useAlone:"Not here. This is for the soup."});
