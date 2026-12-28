"use strict";

/* ---------- the night market: what can be done there ---------- */
{
  const market='market',KEEP=['jar','bow','bell','stone','mint'];
  /* ---------- the great knot ---------- */
  async function leave4(){
    const f=flags();if(!f.showDone)return tell(inTurn('tied',["My boat's tied up in the middle of all that. I count nine ropes, and I stop counting.","I pull at the rope. Somewhere, far away, somebody says 'Hey!'"]));
    await tell("Come on, crab. You're a star now, but you still have to come home.",'bruna',"Let her go! And the water does the rest! It only runs one way!",'fennimore',"You know, I think I've heard that somewhere.");
    Sound.sfx('launch');await nextChapter();
  }
  defineRoom('knot',{
    music:market,floor:[119,145],
    solid:[{box:[128,117,112,5]},{box:[232,117,30,6]}],
    entrances:{lane:[304,132,-1],default:[70,130]},
    hotspots:[
      {name:'great knot',box:[134,48,96,68],stand:[180,132],when:()=>!flags().showDone,look:["The biggest knot I've ever seen. There are ropes in there that have never met the ones on the other side.","A hundred ropes go in. I can't see one of them coming out."],push:"It doesn't even notice.",open:"With what? A hundred years?",pick:"I pull one end. Three boats turn round."},
      {name:'ropes',box:[150,94,56,24],stand:[180,132],when:()=>!!flags().showDone,look:"The great knot's gone. All the ropes are lying in a neat, round heap."},
      {name:'my boat',main:'use',reach:false,box:[17,84,95,24],stand:[66,122],look:()=>heroSays(flags().showDone?"My boat. Free, and ready to go.":"My boat. It's tied to all the other boats, and they're all tied to the knot."),useAlone:leave4,walk:leave4,push:leave4,pick:leave4},
      {name:'shell',main:'pick',box:[39,74,21,16],stand:[56,122],when:()=>!flags().shellT,look:"There's a shell in my boat. A pink one. The sea must have thrown it in.",pick:async()=>{flags().shellT=true;take('shell');await tell("Pretty. I can hear the sea in it. I can hear the sea everywhere, to be honest.");}},
      {name:'crab',box:[68,69,29,20],stand:[84,122],look:()=>heroSays(flags().showDone?"The crab. It's bowing. It won't stop bowing.":"The crab's looking at all the lights. Its eyes are going round and round."),talk:async()=>{await tell(flags().showDone?"'You were very good.'":"'Do you want to stay in the boat?'");await wait(600);await tell(flags().showDone?"It bows again.":"It climbs on to my shoulder, takes one look at the crowd, and climbs down again.");}},
      {name:'Bruna',box:[230,58,34,64],stand:[216,130],person:'bruna',face:1,look:["She's as big as a door, with ropes round her shoulders and a gold tooth.","She's holding on to one end of the knot. I think it would run away if she didn't."],
        give:{twine:()=>tell('bruna',"You want to give it BACK? Oh. Oh, that's nice. No, no, you keep it."),bow:()=>tell('bruna',"That's a bow. I know every knot there is, and that's not a knot. That's a present.",'fennimore',"A friend tied it.",'bruna',"He ties like a grandmother."),fish:()=>tell('bruna',"Not on the ropes! They'll smell for a year!"),jar:()=>tell('bruna',"Empty? You want the next rock, then. It's all salt."),bell:()=>tell('bruna',"Pretty. Keep it dry.")}},
      {name:'planks to the market',box:[300,50,20,100],stand:[312,132],exit:'lane',look:"There's a long row of boats, with planks between them. I can smell fried things."},
    ],
  });

  /* ---------- the stalls ---------- */
  const SIGNS={   // what the sign shows, said out loud
    'shell>fish':"The sign shows a shell, and then a fish.",'fish>shell':"The sign shows a fish, and then a shell.",
    'button>scarf4':"The sign shows a button, and then a scarf.",'scarf4>button':"The sign shows a scarf, and then a button.",
    'twine>fish':"The sign shows a rope, and then a fish.",'fish>twine':"The sign shows a fish, and then a rope.",
    'fish>scarf4':"The sign shows a fish, and then a scarf.",'scarf4>fish':"The sign shows a scarf, and then a fish.",
    'scarf4>drum':"The sign shows a scarf, and then a drum.",'drum>scarf4':"The sign shows a drum, and then a scarf.",
    'fish>fireflies':"The sign shows a fish, and then a jar of little lights.",'fireflies>fish':"The sign shows a jar of little lights, and then a fish.",
    'scarf4>mirror':"The sign shows a scarf, and then a mirror.",'mirror>scarf4':"The sign shows a mirror, and then a scarf.",
    'mirror>kite':"The sign shows a mirror, and then a kite.",'kite>mirror':"The sign shows a kite, and then a mirror.",
  };
  const readSign=id=>heroSays(SIGNS[dealOf(id).join('>')]);
  async function swapAt(id,item){
    const [wants,gives]=dealOf(id);animate('nod '+id,900);
    if(KEEP.includes(item))return heroSays(inTurn('keepsake',["No. That one's coming home with me.","I won't swap that. It was a present."]));
    if(item!==wants)return heroSays(inTurn('nodeal',["The trader looks at it, shakes a long finger, and points at the sign.","No deal. That's not what's on the sign."]));
    if(has(gives))return heroSays("I've already got one of those. I should do something with it first.");
    drop(item);flags()['swap-'+id]=!flags()['swap-'+id];take(gives);Sound.sfx('padlock');
    await tell(inTurn('deal',["A nod, a hand, and it's done. And the sign turns round.","Swapped! Not a word. Just a very deep bow.","That was quick. I wish all shops were like that."]));
  }
  const ANY=['shell','button','twine','fish','scarf4','drum','mirror','kite','fireflies',...KEEP];
  const stallSpots=roomId=>Object.entries(STALLS).filter(([,s])=>s.room===roomId).flatMap(([id,s])=>[
    {name:TRADER[id],box:[s.x-28,74,56,40],stand:[s.x-6,128],person:'m'+id,look:()=>readSign(id),give:Object.fromEntries(ANY.map(i=>[i,()=>swapAt(id,i)])),pick:"They'd notice. They're all looking at me. I think."},
    {name:'sign',box:[s.x-24,52,48,22],stand:[s.x-6,128],look:()=>readSign(id)}]);
  defineRoom('lane',{
    music:market,floor:[119,145],entrances:{knot:[16,132],bridge:[304,132,-1],default:[16,132]},
    onEnter:async()=>{const f=flags();if(f.seenLane)return;f.seenLane=true;await tell("Lights, masks and boats, as far as I can see. And it's completely quiet.");},
    hotspots:[...stallSpots('lane'),
      {name:'lanterns',box:[0,8,320,28],stand:[160,130],look:"Lanterns, in every colour. Even my apron looks interesting in this light."},
      {name:'button',main:'pick',box:[140,124,23,20],stand:[151,143],when:()=>!flags().buttonT,look:"Something's shining between the planks. It's a gold button.",pick:async()=>{flags().buttonT=true;take('button');await tell("Somebody's trousers are in danger tonight.");}},
      {name:'planks to the knot',box:[0,40,14,110],stand:[4,132],exit:'knot',look:"Back to my boat, and to the big knot."},
      {name:'planks',box:[306,40,14,110],stand:[316,132],exit:'bridge',look:"More boats, more lights, more masks."},
    ]});
  defineRoom('bridge',{
    music:market,floor:[119,145],solid:[{box:[144,130,28,6]}],entrances:{lane:[16,132],theatre:[304,132,-1],default:[16,132]},
    hotspots:[...stallSpots('bridge'),
      {name:'lanterns',box:[0,8,320,28],stand:[110,130],look:"I could look at those lanterns all night. That's lucky. I think it IS all night here."},
      {name:'Madame Moon',box:[142,76,32,58],stand:[126,140],person:'moon',face:1,look:["A lady in violet, with a hat as round and white as the moon. When she nods, it's like a small eclipse.","She's the only one here without a mask. Or it's a very good one."],
        give:{fireflies:()=>tell('moon',"Look how they shine for you! Oh, you ARE lost, my darling."),bow:()=>tell('moon',"Somebody tied that with love, and with no idea how."),mirror:()=>tell('moon',"Round and bright. It reminds me of somebody. Me."),jar:()=>tell('moon',"Empty things are the best things. You can still put anything in them."),kite:()=>tell('moon',"Pretty. But is it what you came for? Swap it back, if it isn't."),stone:()=>tell('moon',"It's warm. Somebody big gave you that.")}},
      {name:'planks back',box:[0,40,14,110],stand:[4,132],exit:'lane',look:"Back to the first stalls."},
      {name:'planks to the theatre',box:[306,40,14,110],stand:[316,132],exit:'theatre',look:"There's a red and gold boat over there, with a curtain."},
    ]});

  /* ---------- the theatre ---------- */
  const showing=()=>!!flags().showing;
  async function fix(item,flag,...lines){drop(item);flags()[flag]=true;Sound.sfx('padlock');await tell(...lines);const f=flags();if(f.moonOn&&f.lampOn&&f.drumOn)await tell('fitz',"I've got everything! A moon, a light, a drum! I could... we could... Oh, I'm so nervous.");}
  const hang=()=>fix('mirror','moonOn',"I'll hang it on the string.",'fitz',of('fitz',"A new moon! It's even got a face in it! Oh. That's me.")),
    shine=()=>fix('fireflies','lampOn',"There. A lamp that can't burn anything down.",'fitz',of('fitz',"Fireflies! They're all looking at the stage! I've never had such a good audience!")),
    beat=()=>fix('drum','drumOn',"One drum, no holes.",'fitz',of('fitz',"BOOM! Did you hear that? That's not rain! That's THUNDER!"));
  defineRoom('theatre',{
    music:()=>showing()?'show':'market',floor:[121,145],solid:[{box:[36,121,32,6]}],entrances:{backstage:[262,134,-1],bridge:[16,136],default:[16,136]},
    hotspots:[
      {name:'stage',box:[88,30,134,58],stand:[156,130],reach:'up',look:()=>{const f=flags();return heroSays(f.showDone?"The stage. The curtain's open, and the moon's up.":f.moonOn&&f.lampOn&&f.drumOn?"It's all there now. A sea, a fisherman, a moon and a light.":!f.moonOn?"A little stage, with paper waves and a fisherman in a boat. There's a string where the moon should be. There's nothing on it.":!f.lampOn?"A little stage with paper waves. There's a lamp in front of it, but it isn't lit.":"The moon's up, and the light's on. It's very quiet, though.");},
        open:"The curtain has to wait for the show.",use:{mirror:hang,fireflies:shine,drum:beat,kite:"There's no kite in the story. Pity.",scarf4:"The fisherman's got one already.",fish:"The fish on the stage are made of paper. This one isn't, and you can smell it."}},
      {name:'poster',box:[254,36,58,64],stand:[282,130],look:["Four pictures. One: the sea. Two: the moon falls down. Three: a storm. The fourth one's been torn off.","The sea, the moon, the storm. And then there's only a hole in the paper."]},
      {name:'Fitz',box:[38,64,30,62],stand:[80,132],person:'fitz',face:-1,look:["A thin man in a violet coat. He's got a puppet on his hand. The puppet looks happier than he does.","He's wiping his eyes with the puppet."],
        give:{mirror:hang,fireflies:shine,drum:beat,kite:()=>tell('fitz',"A kite? That's another play."),fish:()=>tell('fitz',"He's a fisherman! He'd be so happy! But no. It would only make him hungry."),bow:()=>tell('fitz',"What a sad little bow. I love it."),jar:()=>tell('fitz',"I could cry into that."),scarf4:()=>tell('fitz',"I've got one. It's wet."),bell:()=>tell('fitz',"Ting! That's the sound of a very small ending."),shell:()=>tell('fitz',"The sea! I've got one of those, it's made of paper.")}},
      {name:'planks back',box:[0,40,14,110],stand:[4,136],exit:'bridge',look:"Back to the market."},
      {name:'steps behind the stage',box:[232,74,30,48],stand:[262,130],exit:'backstage',look:"There are steps behind the stage. That's where the ropes are."},
    ]});

  /* ---------- behind the stage ---------- */
  const PART={blue:'sea',yellow:'moon',red:'storm'},ORDER=['blue','yellow','red'],on={sea:0,moon:0,storm:0,crab:0};
  const show=s=>{Object.assign(on,s);setStage(on);};
  // How the stage stands, for a game that's gone on with.
  globalThis.stageNow=()=>{const n=flags().showing?flags().showStep||0:0;show({sea:+(n>0),moon:+(n>1),storm:+(n>2),crab:0});};
  const watch=async()=>{state.room='theatre';hero.hidden=true;fade=0.6;await wait(400);};
  const back=(x=200)=>putHero('backstage',x,134,-1);
  async function pull(name){
    const f=flags(),part_=PART[name];Sound.sfx('creak');
    if(!f.showing){show({[part_]:on[part_]?0:1});const m=animate('rope '+name,1200);if(name==='red'&&f.drumOn&&on.storm)Sound.sfx('coconut');await m;
      if(f.showDone)return heroSays("Once more, just for me.");
      return heroSays({blue:on.sea?"The blue rope. The paper sea goes up.":"And the sea goes down again.",yellow:on.moon?"The yellow rope. The moon falls into the sea.":"And the moon goes up again. If only it were always that easy.",red:on.storm?"The red rope. Clouds, rain and lightning!":"And the storm's over."}[name]);}
    const step=f.showStep||0;await watch();show({[part_]:on[part_]?0:1});await animate('rope '+name,1300);if(name==='red')Sound.sfx('coconut');
    if(ORDER[step]!==name){await tell('fitz',inTurn('wrongrope',["No, no, no! That's not how it goes! Quick, close the curtain! From the beginning!","Wait! Stop! The poster! It's all on the POSTER! Once more, from the beginning!"]));f.showStep=0;show({sea:0,moon:0,storm:0});back();return tell('fitz',"Once upon a time, there was a little fisherman. And all around him, there was the SEA.");}
    f.showStep=step+1;
    await wait(500);
    if(step===0)await tell('fitz',"Then, one night, the MOON was so tired that it fell right out of the sky.");
    if(step===1)await tell('fitz',"It was dark. It was so dark. And then came the STORM!");
    if(step===2){await tell('fitz',"The fisherman was all alone. No moon, no stars, and nobody to help him. And then...","And then...");await wait(900);back();await tell('fitz',"Psst! That's it! That's where it STOPS! I don't know what comes next! DO something!");return;}
    back();
  }
  globalThis.curtainUp=async()=>{
    const f=flags();await tell('fitz',"Now? In front of PEOPLE? ...Yes. Yes! Before I change my mind! Places, everybody!");
    f.showing=true;f.showStep=0;show({sea:0,moon:0,storm:0,crab:0});tune='';await watch();trying='open';animate('curtain',1400);await wait(1400);trying=null;
    await tell('fitz',"Ladies and gentlemen! Fish, stars and owls! 'The Fisherman and the Moon'!","Once upon a time, there was a little fisherman. And all around him, there was the SEA.");back();return 'over';
  };
  async function crabOn(){
    const f=flags();
    if(f.showDone)return heroSays("It's resting. It gave everything.");
    if(!f.showing)return heroSays("It pinches my finger. Not hard. It only wants me to know that it could.");
    if((f.showStep||0)<3)return tell('fitz',"Not now! What's that crab doing there? The ROPES!");
    await tell("Crab. It's dark, he's all alone, and somebody has to do something. Go on.");
    await watch();show({crab:1});animate('the crab lifts the moon',5200);await wait(1300);
    await tell('fitz',"And then... and then came a... a CRAB!");await wait(300);await tell('fitz',"A very small crab. It wasn't afraid of the dark. It took the moon in both claws...");await wait(700);show({storm:0});
    await tell('fitz',"...and it lifted it up, high, high up, and hung it back in the sky!","And the fisherman could see the way home. THE END!");
    f.showing=false;f.showDone=true;trying='cheer';await wait(1600);await tell('bruna',"BRAVO! BRAVO! Three YEARS I've waited for that! BRAVO!",'moon',"The crab, my darlings! Did you see the CRAB?");await wait(900);
    trying=null;show({sea:0,moon:0,storm:0,crab:0});putHero('theatre',100,134,-1);
    await tell('fitz',"I didn't cry! I ALWAYS cry, and I didn't cry! Well. A bit. The good kind.","I've got enough light now. These are for you. They'll shine when you're lost.");take('fireflies');
    await tell("Thank you. They're shining already.",'bruna',"And now, ladies and gentlemen, stand back. I'm going to UNTIE something!");
  }
  defineRoom('backstage',{
    music:()=>showing()?'show':'market',floor:[119,145],solid:[{box:[18,114,48,6]}],entrances:{default:[290,132,-1]},
    hotspots:[
      {name:'puppets',box:[14,22,54,36],stand:[60,128],look:"Three puppets, having a rest. They're smiling at nothing. It must be nice."},
      ...Object.entries({blue:94,yellow:126,red:158}).map(([name,x])=>({name:name+' rope',main:'push',box:[x-6,18,16,88],stand:[x+2,126],reach:'up',look:{blue:"A blue rope. It goes up, over a wheel, and down to the paper sea.",yellow:"A yellow rope. The moon hangs on the other end.",red:"A red rope. It goes to a box with 'WEATHER' on it."}[name],push:()=>pull(name),useAlone:()=>pull(name),pick:()=>pull(name),open:()=>pull(name)})),
      {name:'back of the stage',box:[196,20,96,82],stand:[230,126],look:"The stage from behind. It's all sticks and paper. From the front, it's a whole sea.",use:{mirror:hang,fireflies:shine,drum:beat}},
      {name:'drum',box:[162,96,20,22],stand:[172,130],when:()=>!!flags().drumOn,look:"The drum. When you pull the red rope, a stick comes down on it. Boom."},
      {name:'crab',main:'push',box:[27,76,30,21],stand:[56,130],reach:'kneel',look:()=>heroSays(showing()?"The crab's sitting on the box, and watching the stage. It's never been so interested in anything.":"The crab! It must have climbed out of the boat. It wants to see the show."),push:crabOn,pick:crabOn,useAlone:crabOn,talk:crabOn},
      {name:'box',box:[18,96,48,22],stand:[60,128],look:"A big box for puppets. 'FITZ, THE GREAT', it says. Somebody's written 'QUITE' in front of 'GREAT'."},
      {name:'steps',box:[302,40,18,110],stand:[312,132],exit:'theatre',when:()=>!showing(),look:"Back to the front of the stage."},
      {name:'steps',box:[302,40,18,110],stand:[298,132],when:showing,look:"I can't go now! The show's on!"},
    ]});
  defineChapter({card:'THE NIGHT MARKET',room:'knot',at:[70,130,1],keeps:['jar','bow','bell','stone','mint','fireflies'],
    opening:async()=>{Sound.sfx('padlock');await wait(500);await tell("Lights! Music! No, not music. Just lights.","And somebody's tied up my boat. That was fast.",'bruna',"Of course I tied it up! That's what I DO!");}});
}
