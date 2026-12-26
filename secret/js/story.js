"use strict";

/* ---------- how it begins, and how it ends ---------- */
async function opening(){
  hero.face=1;await wait(700);
  await tell("Soup of the day. Coconut and seaweed.","Same as yesterday. And the thirty-nine days before that.",'sailor',"Lovely! I'll have that!",
    'fennimore',"Funny. I can see the reef. You can never see the reef.",'sailor',"The fog's been getting thinner all month, chef. I wrote it down.");
  Sound.sfx('buoy');await wait(900);
  await tell('sailor',"Ooh. Is that a ship? It's got sails. It's coming this way. ...I feel like I should tell somebody.",'fennimore',"You're the lookout, Wilf.",'sailor',"SHIP! There. That's a weight off.");
  tune='inspector';state.away=false;await lookIn('dock');await wait(400);
  await tell('grimsby',"Inspector Grimsby. His Majesty's Office of Islands, Reefs and Taxes.",'pruitt',"Welcome to Barnacle Bay! Do you have an arrival form?",'grimsby',"Seven copies.",'pruitt',"Oh, my.",
    'grimsby',"This island isn't on my list, Dockmaster. It hasn't paid any tax for three hundred years.","With interest, that comes to four million, two hundred thousand and eleven doubloons.",'pruitt',"We have a jar. For emergencies. There's a button in it.",
    'grimsby',"Then at sunrise the island belongs to the Office. It'll be flattened, and used for storing forms.",'pruitt',"...How many forms?",'grimsby',"Dockmaster.",
    'pruitt',"Is there nothing we can do?",'grimsby',"Only a charter. An island with a charter, signed by its founder, owes nothing. Do you have one?",
    'pruitt',"Captain Barnacle must have! He took all his papers to the grave. They're still in there with him.",'grimsby',"Then you have until sunrise.",'pruitt',"We... don't really get those here.");
  await wait(500);
  tune='';putHero('dock',24,116);take('ladle');
  await tell("Flattened? For FORMS? But I've only just got the soup right.","So. I need to get into that grave. Politely.");
}

// The sun comes up, for the first time in three hundred years. And then it's put back.
async function theEnd(){
  flags().done=true;voyage='home';dawn=true;
  putHero('beach',104,128);Object.assign(hero,{holding:holdLadle,pose:'reach'});tune='leaving';
  await Promise.all([animate('sunrise',9000),(async()=>{await wait(2600);
    await tell('molly',"Would you look at that.",'barnaby',"What IS it?",'fennimore',"It's the sun, Barnaby. It's coming up.");})()]);
  await tell('hardtack',"I've wrestled one of those.",'quibble',"What do you suppose it's worth?",'percy',"I haven't seen one since I had knees.",'mortimer',"What a lovely day for it. For anything!");
  await wait(1200);tune='hush';await wait(700);
  await tell('barnaby',"It's very bright.",'fennimore',"It is, isn't it?",'barnaby',"Can ye put it back?",'fennimore',"Give it a minute.");
  tune='beach';await animate('fogs in',7000);dawn='fog';
  await tell('barnaby',"Ahhh. That's better.");await wait(600);
  await tell('sailor',"There's the light! Evening, miss! ...She's waving BACK, chef! BOTH ARMS!");
  await wait(900);Sound.sfx('creak');await animate('she rows in',5000);dawn='boat';
  await tell('grimsby',"Excuse me! I've been rowing for two hours. Which island is this?");
  tune='hush';await wait(1900);
  await tell("What island?");
  tune='finale';animate('supper',FINALE_CHORD);
  for(let i=0;i<4;i++){hero.pose='reach';await wait(FINALE_CHORD/8);hero.pose='up';await wait(FINALE_CHORD/8);}
  finish();
}
QUEUE.push(['mortimer',252,128,'#18141f','#f0ba90',0.52],['sailor',303,130,'#c4c2ca','#f0ba90',0.6]);

const FOG_STEPS=5;
function paintDawn(now){
  const p=during('sunrise')??1,q=dawn==='fog'||dawn==='boat'?1:during('fogs in')??0,y=66-26*p;
  if(p>0){ctx.save();ctx.beginPath();ctx.rect(0,0,152,65);ctx.clip();circ(66,y,15,'#ffe45c');circ(66,y,12,'#fffbd0');ctx.restore();
    for(let i=0;i<14;i++)R(66-p*(18-i)*(0.6+noise(i+Math.floor(now/260))*0.5),66+i*2,p*(18-i)*1.5,1,i%2?'#fff290':'#ffcc40');}
  if(q>0){const n=Math.min(FOG_STEPS-1,Math.floor(q*FOG_STEPS));
    const cliff=y=>y>58?150:y>30?150+(58-y)*1.5:192+(30-y)*7;   // roughly where the sky ends and the trees begin
    paintFog('dawn-fog'+n,(x,y)=>y>100?0:(n+1)/FOG_STEPS*1.5*(0.45+0.7*wisps(x,y,46,12,n))*Math.min(1,0.35+y/50)*Math.min(1,(100-y)/12)*clamp((cliff(y)+12-x)/40,0,1),['#807d88','#a19ea8','#c4c2ca','#e4e2e8'],4);
    ctx.drawImage(STILL['dawn-fog'+n],0,Math.round(Math.sin(now/2600)));}
  const r=dawn==='boat'?1:during('she rows in');
  if(r!==null){const x=Math.round(-26+92*r),by=97+Math.round(Math.sin(now/400));
    ctx.save();ctx.beginPath();ctx.rect(0,0,W,by);ctx.clip();drawPerson('grimsby',x,by+18,{face:1});ctx.restore();
    poly('#4a4652',x-24,by-4,x+26,by-4,x+20,by+6,x-18,by+6);R(x-24,by-5,50,2,'#a19ea8');line(x+4,by-8,x-16,by+6+(Math.floor(now/500)%2)*2,'#c4c2ca');}
}
paintOver('beach',()=>{},()=>{
  if(!dawn)return;
  const p=during('sunrise')??1,q=dawn===true?during('fogs in')??0:1,k=p*(1-q);
  if(k>0)light(66,50,300,'255,230,150',0.62*k);
});
