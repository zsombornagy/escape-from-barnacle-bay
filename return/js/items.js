"use strict";

/* ---------- the things he can carry ---------- */
defineItem('jar',{name:'empty salt jar',
  icon:[[4,1,6,2,'#ae682e'],[3,3,8,10,'#a0bcf4'],[4,4,6,8,'#cce0fc'],[4,4,1,7,'#ffffff'],[5,7,4,2,'#ffffff'],[5,7,4,1,'#2c28a0']],
  look:["My salt jar. It's empty. That's how all of this started.","I turn it over. Nothing. Not one grain."],open:"I look inside. Still no salt.",
  useAlone:"I shake it over nothing. Nothing gets nothing on it."});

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
  look:["The little bell from Tilda. It's got a very clear voice.","It says 'ting'. I'll always know what time it is. It's ting."],useAlone:async()=>{Sound.sfx('buoy');await heroSays("Ting.");}});
