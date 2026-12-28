"use strict";

/* ---------- how it begins: five minutes in the fog ---------- */
{
  for(const [who,row] of Object.entries({fennimore:33,molly:26,barnaby:26,sailor:36,hardtack:35,quibble:26,grimsby:30,pruitt:26}))CAST[who]&&(CAST[who].breath=row);   // how far down they breathe
  paintOverBeach();
  function paintOverBeach(){
    const {draw}=ROOMS.beach;
    defineRoom('beach',{plain:draw,floor:[98,145],entrances:{default:[126,138]},hotspots:[],draw(now){
      draw(now);layer(131,()=>paintPot(now));
      layer(128,()=>drawPerson('barnaby',176,129,{face:-1,sprite:'barnaby-booted'}));layer(130,()=>drawPerson('molly',202,131,{face:-1}));layer(129,()=>drawPerson('sailor',98,130,{face:1}));
    }});
  }
  defineRoom('sea',{
    mood:{shadow:[50,60,90],dark:0.2,light:[236,240,255],bright:0.1},
    floor:[112,145],entrances:{default:[160,130]},hotspots:[],
    draw(now){
      grad('#a19ea8','#e4e2e8',0,70,true);grad('#c4c2ca','#7894ec',70,150,true);
      for(let i=0;i<26;i++){const y=88+noise(i)*58;R((noise(i*3)*W+now*0.005+W)%W,y,6+(y-88)*0.3,1,i%2?'#a0bcf4':'#e4e2e8');}
      fogRow('sea-fog-a',76,16,['#ffffff','#e4e2e8','#c4c2ca'],5);driftFog('sea-fog-a',now*0.002);
      const drift_=during('the current')??0,b=Math.round(Math.sin(now/800)*1.5),x=Math.round(110+drift_*drift_*190),y=88+b,in_=during('rope comes in'),end=x-4;
      // the rope home: tight at first, then slack, then all of it on board
      if(!flags().adrift)for(let u=0;u<end;u++)R(u,y+6+Math.sin(u/end*Math.PI)*(flags().slack?14:3),1,1,u%4<2?'#c4a468':'#85653c');
      if(in_!==null)for(let u=Math.round(in_*end);u<end;u++)R(u,y+6+Math.sin((u/end)*Math.PI)*10,1,1,u%4<2?'#c4a468':'#85653c');
      paintDinghy(x,y,now,{sunk:5,rower:{face:1,rowing:flags().adrift!==true&&!flags().slack&&in_===null}});
      R(x-4,y+17,96,2,'#e4e2e8');const cr=during('crab looks out');if(cr!==null||flags().crabSeen)paintCrab(x+72,y+6-Math.round(6*(cr??1))+6,{left:[0,Math.floor(now/300)%2*2],right:[0,0]});
      fogRow('sea-fog-b',146,12,['#ffffff','#e4e2e8','#c4c2ca','#a19ea8'],31);driftFog('sea-fog-b',now*0.006);
    },
    atmosphere(){},
  });
}
async function outToSea(){
  Object.assign(flags(),{crabGone:true,bottle:true,stick:true,cocoDown:true,coco:true,plugged:true,unchained:true,rod:true,happy:true,slack:false,adrift:false,crabSeen:false});
  for(const who of ['molly','barnaby','sailor'])state.seen['name/'+who]=1;
  tune='beach';putHero('beach',126,138,1);Object.assign(hero,{pose:'reach',holding:holdLadle});await wait(900);
  await tell('barnaby',"It's good soup, lad. It's always good soup.",'fennimore',"But?",'barnaby',"It wants something. I can't think what.",'molly',"Salt, love. It wants salt.",
    'fennimore',"I know. We ran out. Look.");
  take('jar');await unpose();
  await tell("Not one grain. And you can't cook without salt.",'sailor',"There's a rock with salt on it! Just past the reef, chef! It's five minutes away!",
    'molly',"In this fog? You'd never find your way back.",'fennimore',"That's what the fog is for. Nobody can find us.",'sailor',"I'll tie a rope to your boat! Then you just pull, and you're home!",
    'fennimore',"Did you tie it well, Wilf?",'sailor',"I tied it in a bow, chef!","...Is that good?",'fennimore',"Five minutes. Don't let the soup burn.");
  tune='fogbound';state.room='sea';hero.hidden=true;fade=1;await wait(2200);
  await tell("Five minutes, he said. That was an hour ago.","Never mind. I've got the rope.");
  flags().slack=true;await wait(900);await tell("...Why is the rope so loose?");
  flags().adrift=true;flags().slack=false;await animate('rope comes in',2600);await wait(500);
  take('bow');
  await tell("That's the end of the rope. It's still got a bow in it.","All right. Don't panic. I'll just turn round and row home.");
  await wait(900);await tell("Which way is home?");
  flags().crabSeen=true;await animate('crab looks out',700);await wait(500);
  await tell("The crab! What are YOU doing in my boat?");await wait(700);await tell("You don't know the way either, do you?");
  Sound.sfx('launch');await animate('the current',3600);
}
