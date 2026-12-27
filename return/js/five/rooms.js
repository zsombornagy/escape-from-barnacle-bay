"use strict";

/* ---------- Salt Rock: what can be done there ---------- */
{
  const still5=()=>flags().bowSeen?'saltrock':'saltrock';
  async function rowHome(){
    const f=flags();
    if(!f.bowSeen)return tell("There aren't any oars. The old woman's got them.",'pearl',"And I'm keeping them!");
    if(!f.saltT)return heroSays("Not without the salt. I didn't come all this way to go home with an empty jar.");
    await tell("All aboard. Pearl at the front, crab at the back.",'pearl',"And you know the way, do you?",'fennimore',"...No.",'pearl',"Then we're all in the same boat.");
    Sound.sfx('launch');f.fogStep=0;enterFog();await wait(900);
    await tell("There. We're in it. I can't see my own hands.",'pearl',"How do you find your way, when you can't see?",'fennimore',"I don't know. With whatever I've got.");
  }
  function enterFog(){state.room='fog';fade=1;Object.assign(hero,{x:160,y:130,tx:160,ty:130,walking:false,route:[],arrive:null,hidden:true});}
  defineRoom('salt',{
    music:still5,floor:[121,145],
    solid:[{box:[198,119,33,4]},{box:[240,122,46,5]},{box:[144,126,34,5],when:()=>!flags().pickT}],
    entrances:{mill:[304,136,-1],default:[70,130]},
    hotspots:[
      {name:'fog',box:[0,54,130,32],stand:[80,128],look:["A big, white wall of fog, right on the water. My fog. I'd know it anywhere.","Home's in there. And that's the trouble. You can't see it."],talk:"'I'm coming.' It doesn't say anything. It never did."},
      {name:'my boat',main:'use',reach:false,box:[10,96,90,16],stand:[70,125],look:()=>heroSays(flags().bowSeen?"My boat, with its oars back.":"My boat. Somebody's pulled it in. And somebody's taken the oars."),useAlone:rowHome,walk:rowHome,push:rowHome},
      {name:'crab',box:[40,80,26,16],stand:[60,125],look:"The crab's looking at the fog. It's stopped clacking. I think it's homesick, too.",talk:async()=>{await tell("'Nearly there.'");await wait(600);await tell("It holds up one claw. I hold up one hand. We've got better at this.");}},
      {name:'pillar of salt',box:[198,36,34,86],stand:[186,132],look:()=>heroSays(flags().lumpT?"There's a piece missing now. It won't mind. It's got plenty.":"A whole pillar of salt. White, hard, and as tall as a house. I could cry. But that's how you waste salt."),
        pick:"It's as hard as rock. My fingers only get salty.",push:"It's been standing here longer than me.",use:{jar:"It won't jump in by itself.",kettle5:"No! It would melt, and then I'd have salty water. I had that before.",
          pickaxe:async()=>{const f=flags();if(f.lumpT)return heroSays("One lump's enough for a jar.");Sound.sfx('coconut');await wait(500);Sound.sfx('coconut');f.lumpT=true;take('lump');await tell("Clack. Clack. And down it comes. A lump of salt as big as my head.");}}},
      {name:'pickaxe',main:'pick',box:[144,92,34,42],stand:[144,137],when:()=>!flags().pickT,look:()=>heroSays(flags().pickFree?"The pickaxe. It's free.":"A pickaxe. It's stuck in a block of salt, right up to the neck. Only the handle is sticking out."),
        pick:async()=>{const f=flags();if(!f.pickFree)return heroSays(inTurn('pickaxe',["I pull. It doesn't move. The salt's grown all round it.","It's no good. It's in there like a tooth."]));f.pickT=true;take('pickaxe');await tell("Now you're coming with me.");},push:"It's stuck. In every direction.",
        use:{kettle5:async()=>{const f=flags();if(f.pickFree)return heroSays("It's free already.");drop('kettle5');Sound.sfx('splash');const m=animate('the salt melts',2400);await m;f.pickFree=true;await tell("Hot water. And the salt just... goes away. Any cook could have told you that.");}}},
      {name:'Pearl',box:[238,76,26,50],stand:[236,136],person:'pearl',face:1,look:()=>heroSays(flags().bowSeen?"Pearl. She's got her bag, she's got her hat, and she's smiling at the fog.":"A small old woman in a big coat. She's got a hat with a bobble on it. I've seen that hat before, on somebody else."),
        give:{bow:()=>flags().bowSeen?tell('pearl',"You keep it. I'm going to see the real thing."):showBow(),bell:()=>tell('pearl',"That's a pretty sound. But anybody can have a bell."),stone:()=>tell('pearl',"That's good for my hands. But it's not his."),mint:()=>tell('pearl',"Mmm. My nose has woken up. But he never could grow anything."),fireflies:()=>tell('pearl',"Lights for lost people. Oh, love. That's not for me. I know where I am."),jar:()=>tell('pearl',"Empty! On Salt Rock! That's almost funny."),salt5:()=>tell('pearl',"Good and white. That'll last you a year."),kettle5:()=>tell('pearl',"Mind your fingers, it's hot.")}},
      {name:'oars',box:[264,64,18,62],stand:[290,138],when:()=>!flags().bowSeen,look:"My oars. She's standing right in front of them.",pick:()=>tell('pearl',"Oh no, you don't. I'm old, but I'm quick.")},
      {name:'path to the mill',box:[300,50,20,100],stand:[312,136],exit:'mill',look:"There's a windmill over there, all white."},
    ],
  });

  async function brake(){
    const f=flags();
    if(f.saltT)return heroSays("It's turning by itself now. Let it. It's waited long enough.");
    if(!f.sailOn){Sound.sfx('creak');return heroSays("I pull the lever. The sails turn a little, and swing back. One of them has got no cloth on it. It can't catch the wind.");}
    if(!f.lumpIn)return heroSays("There's nothing in the mill to grind yet.");
    if(!f.jarOn)return heroSays("Wait. If I start it now, the salt runs out on to the ground. There's nothing under the spout.");
    Sound.sfx('creak');await animate('the mill turns',4600);f.saltT=true;f.jarOn=false;take('salt5');await tell("Look at that. White, fine and dry. Salt.","All that way. All those islands. For one jar of salt.");
  }
  defineRoom('mill',{
    music:still5,floor:[121,145],solid:[{box:[190,116,62,5]},{box:[248,117,14,4]}],entrances:{hut:[304,134,-1],salt:[16,134],default:[16,134]},
    hotspots:[
      {name:'mill',box:[196,20,50,72],stand:[206,130],look:()=>heroSays(flags().sailOn?"The mill's got four good sails now.":"A salt mill. It's got four sails. Three of them have got cloth on them. The fourth one's only sticks.")},
      {name:'bare sail',box:[176,14,26,48],stand:[196,130],reach:'up',when:()=>!flags().sailOn,look:"The cloth's gone from this one. The wind blows straight through it.",use:{sheet:()=>putSheet()}},
      {name:'mill door',box:[210,90,20,30],stand:[220,128],look:"It's locked. All the interesting things are on the outside, anyway.",open:"It's locked."},
      {name:'funnel',box:[164,62,34,24],stand:[182,128],reach:'up',look:()=>heroSays(flags().lumpIn?"The lump of salt's in there, waiting.":"A big funnel. That's where the salt goes in."),use:{lump:async()=>{drop('lump');flags().lumpIn=true;Sound.sfx('coconut');await tell("In you go.");},jar:"The jar goes under it, not into it."}},
      {name:'spout',box:[174,86,18,40],stand:[182,130],reach:'bend',look:()=>heroSays(flags().jarOn?"My jar's under the spout.":"The spout. That's where the salt comes out, when the mill's turning."),use:{jar:async()=>{drop('jar');flags().jarOn=true;await tell("One empty jar, in just the right place.");},lump:"It has to go in at the top."}},
      {name:'lever',main:'push',box:[238,72,30,48],stand:[262,130],reach:'reach',look:"A lever with a red knob. That's the brake. It holds the sails.",push:brake,useAlone:brake,open:brake,pick:brake},
      {name:'washing',box:[70,68,66,42],stand:[104,130],reach:'up',look:()=>heroSays(flags().sheetT?"One sheet left. She'll have to sleep under that one.":"Two big, white sheets on a line. They're trying to fly away."),
        pick:async()=>{const f=flags();if(f.sheetT)return heroSays("I've had one. That's enough.");f.sheetT=true;take('sheet');await tell("I'll borrow this. It's for a good cause. It's for soup.");}},
      {name:'path to the shore',box:[0,40,12,110],stand:[4,134],exit:'salt',look:"Back to the shore."},
      {name:'path to the hut',box:[308,40,12,110],stand:[316,134],exit:'hut',look:"There's a hut with a lamp in the window."},
    ],
  });
  async function putSheet(){const f=flags();if(f.sailOn)return;drop('sheet');f.sailOn=true;Sound.sfx('creak');fade=0.3;await wait(400);await tell("I tie it on. With real knots. Four sails, all the same.");}
  ROOMS.mill.hotspots[0].use={sheet:()=>putSheet()};

  defineRoom('hut',{
    music:still5,floor:[116,145],solid:[{box:[76,114,48,6]},{box:[236,112,46,6]},{box:[190,114,32,6]}],entrances:{default:[30,124]},
    hotspots:[
      {name:'door',box:[12,38,36,74],stand:[30,120],exit:'mill',look:"Back out into the white."},
      {name:'drawing',box:[58,28,54,44],stand:[66,126],reach:'up',look:()=>{flags().seenDrawing=true;return heroSays(inTurn('drawing',["A child's drawing. A little boy with a hat, a striped shirt and a very big smile. 'ME', it says.","Look at his shoes. They've got the biggest bows I've ever seen."]));},pick:"She'd miss it. I would."},
      {name:'lamp in the window',box:[126,30,58,44],stand:[156,126],look:"A lamp in the window. It's daytime, and it's still on. She's been keeping it on for somebody.",close:"No. I'd never do that."},
      {name:'bottles',box:[76,78,48,20],stand:[100,128],look:["Bottles, with letters in them. 'Dear Wilfred. Are you eating?' 'Dear Wilfred. Are your feet dry?'","'Dear Wilfred. I'm not angry. I only want to know.' I'll stop reading."],pick:"They're waiting for the tide. I'll leave them."},
      {name:'kettle',main:'pick',box:[246,40,26,20],stand:[230,126],reach:'up',when:()=>!flags().kettleT5,look:"A blue kettle, on the stove. It's boiling.",pick:async()=>{flags().kettleT5=true;take('kettle5');await tell("Hot, hot, hot. I've got it.");}},
      {name:'stove',box:[234,60,50,56],stand:[226,128],look:"A small black stove. It's the only black thing on the whole island."},
      {name:'chair',box:[190,82,34,36],stand:[206,130],look:"Her chair. It's facing the window. There's a cushion on it that's never moved."},
    ],
  });

  /* ---------- the way home ---------- */
  const STEPS5=['bell','stone','fireflies','mint'];
  const SITUATION=["White in front, white behind. The water's making a strange noise. There must be rocks somewhere. I can't see them.","It's so cold. I can't feel my fingers, and I can't hold the oars.","Now it's getting dark, too. I can't see the boat. I can't see ANYTHING.","There's fog in my eyes, and fog in my ears. My nose is full of it. I don't even know if we're close."];
  const where=()=>heroSays(SITUATION[flags().fogStep||0]);
  async function sense(id){
    const f=flags(),n=f.fogStep||0;
    if(STEPS5[n]!==id)return tell(inTurn('notnow',["It's nice to have it with me. But it doesn't help with this.","No. I need something else now."]));
    if(n===0){
      Sound.sfx('buoy');const e=animate('an echo',3400);await tell("Ting!");await e;await tell("Did you hear that? It came back. From the right.",'pearl',"An echo! There's something hard over there!",'fennimore',"Rocks. So we go left. Thank you, Tilda.");
    }else if(n===1){
      await tell("Bo's stone. It's still warm.","I hold it in one hand, and then in the other. There they are. My fingers. All ten of them.",'pearl',"Let me have a go. Ooh. That's lovely.");
    }else if(n===2){
      drop('fireflies');await tell("They shine for people who are lost. Well. Here we are.");Sound.sfx('launch');const g=animate('they fly ahead',5200);await wait(1800);await tell("They're flying ahead! Look! They're showing us the way between the rocks!");await g;await tell("Thank you, Fitz.");
    }else{
      await tell("Mint. Right up my nose. Oh! OH! That goes all the way up!","And now I can smell. The sea... salt... wood smoke...");await wait(500);await tell("SOUP! That's SOUP! I can smell SOUP!");await wait(400);await tell("It's BURNING!",'pearl',"Then ROW, love! ROW!");
      f.fogStep=3;return homeAgain();
    }
    f.fogStep=n+1;trying='rowing';fade=0.5;await wait(2200);trying=null;await where();
  }
  for(const id of STEPS5){const was=ITEMS[id].useAlone;ITEMS[id].useAlone=()=>state.room==='fog'?sense(id):respond(was,'item/'+id+'/use');}
  const spot=(name,box,more)=>({name,box,stand:[160,130],reach:false,...more});
  const senses=Object.fromEntries(STEPS5.map(id=>[id,()=>sense(id)]));
  defineRoom('fog',{
    music:'fogbound',floor:[112,145],entrances:{default:[160,130]},
    hotspots:[
      spot('fog',[0,0,320,150],{look:where,use:{...senses,bow:"Wilf's bow. It won't show me the way. But it's coming home, too.",salt5:"I'm not salting the fog."},talk:"'Hello?' ...Hello, says the fog. Or somebody."}),
      spot('Pearl',[164,56,24,42],{person:'pearl',look:"Pearl's sitting at the front, with her bag on her knees. She isn't afraid at all.",talk:()=>tell('pearl',inTurn('pearlfog',["If your eyes don't work, use something else, love. You've got more than eyes.","What have you got in those pockets? You rattle when you row.","I'm not worried. I've waited three years. I can wait till you've thought of something."])),give:senses}),
      spot('crab',[102,78,26,18],{look:"The crab's got its eyes shut. That's one way to do it.",talk:"'Any ideas?' It points at my pockets. That's the first time it's ever pointed at anything.",give:senses}),
    ],
  });
  globalThis.inTheFog=()=>{if(state.room==='fog')hero.hidden=true;};

  async function homeAgain(){
    const f=flags();trying='rowing';fade=0.7;await wait(2200);trying=null;
    f.home=true;f.fogStep=0;voyage='ashore';tune='beach';putHero('beach',107,132,1);await wait(900);
    await tell('molly',"There he is! 'FIVE MINUTES', you said!",'hardtack',"We sent out a search party! It was Barnaby!",'barnaby',"I came straight back. I forgot what I was lookin' for.",
      'sailor',"Did you pull the rope, chef?");await wait(500);
    hero.face=-1;await tell("Wilf. There's somebody here who'd like to talk to you about that bow.");await wait(700);
    await tell('pearl',"Wilfred. Have you been eating?",'sailor',"...Gran? GRAN!");trying='cheer';await wait(1300);trying=null;
    await tell('pearl',"Look at you! You've grown! And your shoes are undone.",'sailor',"I can't do it without you, Gran. I can only do boats.");await wait(500);
    hero.face=1;await tell('barnaby',"That's lovely. Is there any soup?",'molly',"It's a bit burnt, love. We didn't know how to stop it.");
    await tell("Never mind. Because I've been to the end of the world and back. And I've got... SALT.");
    drop('salt5');Object.assign(hero,{pose:'reach',holding:holdLadle});tune='hush';await wait(1500);f.bowls=true;for(let i=0;i<3;i++){hero.pose='up';await wait(420);hero.pose='reach';await wait(420);}
    await tell("There. Five islands. Try that.");trying='taste';await wait(2600);trying=null;await wait(900);
    await tell('barnaby',"Hm.",'molly',"Well. It's... it's very...",'hardtack',"It's SALTY!");await wait(700);
    await tell('quibble',"I'd ask for my money back, if I'd paid.",'grimsby',"I shall have to say it. It was better before.",'pruitt',"I'm afraid it was. I have the old soup on file.");await wait(1500);
    await tell("It was better before.");await wait(1100);
    await tell("I've been shouted at by a goose. I've been inside a giant's ear. I've pulled up a turnip as big as a cow, and I've put a crab on the stage.",'barnaby',"And did ye have a nice time, lad?");await wait(1200);
    await tell("...Yes. Do you know, I did.");tune='';tune='leaving';await wait(600);
    await tell('sailor',"Chef! Shall I tie up your boat for you?",'molly',"NO!",'hardtack',"NO!",'fennimore',"NO!",'pearl',"Let him, loves. I'll do it again after him.");
    trying='cheer';tune='finale';await wait(1800);trying=null;for(let i=0;i<4;i++){hero.pose='reach';await wait(FINALE_CHORD/8);hero.pose='up';await wait(FINALE_CHORD/8);}
    finish();
  }
  defineChapter({card:'SALT ROCK',room:'salt',at:[70,130,1],keeps:[],
    opening:async()=>{tune='hush';await wait(600);await tell("...mm. Five more minutes.");await wait(700);tune='';await tell("I fell asleep. Where are we? Everything's white.","Is that snow? No. It's... wait. I know that taste.");await wait(500);await tell("SALT! It's all SALT! The whole ISLAND is SALT!",'pearl',"Good morning, love.");}});
}
