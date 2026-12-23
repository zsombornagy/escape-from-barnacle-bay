"use strict";

/* ---------- dock: the harbour at night: the Rusty Anchor, Quibble's and the dockmaster's booth ---------- */
{
  function drawDock(now){
    paintMoonlitSky(now);paintOpenSea(now);paintHillside();paintAnchor(now);paintAnchorFront();
    paintQuibbles();paintShopFront();paintBooth();paintBushes();paintQuay();paintWater(now);
    paintPosts();paintPiling(now);paintBarrelAndRod();paintLantern(now);
    for(let i=0;i<3;i++)R(drift(now,0.006,i*150,450),114+i*9,60,2,'rgba(120,140,230,0.10)');   // thin mist, low over the quay
  }
  // The night sky, and the moon: a crescent, made of the pixels inside its disc but outside the shadow's,
  // so that no dark disc shows against the sky.
  function paintMoonlitSky(now){
    nightSky(now,96,['#05041c','#2c28a0']);
    light(292,20,30,'170,190,255',0.18);
    for(let y=10;y<31;y++)for(let x=282;x<303;x++){
      const lit=(x+0.5-292)**2+(y+0.5-20)**2<100,shadowed=(x+0.5-297)**2+(y+0.5-16)**2<81;
      if(lit&&!shadowed)R(x,y,1,1,(x-289)**2+(y-18)**2<9||(x-295)**2+(y-24)**2<4?'#c4c2ca':'#e4e2e8');
    }
  }
  // The sea past the booth, with the same fog as off the beach standing on it, the moon on its top.
  function paintOpenSea(now){
    R(0,80,W,22,'#0a0834');
    for(let i=0;i<20;i++)R((noise(i)*330+now*0.004)%330-5,82+noise(i+6)*18,6,1,'#221c84');
    for(let i=0;i<8;i++)R(286+Math.sin(now/350+i)*2,81+i*2.4,13-i,1,'#a0bcf4');
    // the same fog as off the beach, standing on the open sea past the booth, the moon on its top
    fogRow('dock-fog-far',88,15,['#5a6ee0','#4650d0','#3838bc','#2c28a0'],23);
    fogRow('dock-fog-near',97,9,['#a0bcf4','#7894ec','#5a6ee0','#4650d0','#3838bc','#2c28a0'],61);
    ctx.save();ctx.beginPath();ctx.rect(200,0,W-200,H);ctx.clip();   // not over the jungle
    driftFog('dock-fog-far',now*0.0012);driftFog('dock-fog-near',now*0.0025);ctx.restore();
  }
  // The houses stand on the shore: the jungle climbs away behind them, down to open sea past the booth.
  function paintHillside(){
    still('dock-hillside',()=>{
      poly('#05041c',96,102,96,56,140,50,190,52,222,60,252,72,282,90,288,102);
      for(let y=44;y<104;y+=9)foliage(1,y,9,7,['#05041c','#04141c','#08283a','#0c405a'],y);   // and to the left of the tavern
      const leaves=['#05041c','#04141c','#08283a','#0c405a','#12607c'];
      for(let row=0;row<4;row++)for(let i=0;i<14;i++){const x=100+i*13+noise(i+row*31)*9,crest=x<200?54:54+(x-200)*0.42,y=crest+2+row*13+noise(i*7+row)*6;
        if(y<100)foliage(x,y,10,7,leaves.slice(0,5-(row>>1)),i+row*20);}
    });
  }
  // Rusty Anchor: a leaning timber tavern.
  function paintAnchor(now){
    poly('#221c84',6,102,10,28,110,26,106,102);
    still('dock-anchor-siding',()=>{ctx.save();ctx.beginPath();ctx.moveTo(6,102);ctx.lineTo(10,28);ctx.lineTo(110,26);ctx.lineTo(106,102);ctx.closePath();ctx.clip();
      planks(0,26,112,76,['#05041c','#0a0834','#100e4e','#181468','#221c84','#2c28a0'],41,true);ctx.restore();});
    // a brick chimney, then the shingled roof in front of its foot
    R(86,-2,10,14,'#100e4e');for(let y=0;y<12;y+=3)for(let x=86+(y%6?0:2);x<96;x+=5)R(x,y,1,3,'#05041c');for(let y=2;y<12;y+=3)R(86,y,10,1,'#05041c');
    R(86,-2,2,14,'#221c84');R(85,-1,12,2,'#2c28a0');
    still('dock-anchor-roof',()=>roof(16,100,7,-5,119,31,3,['#05041c','#0a0834','#181468','#221c84','#3838bc','#4650d0'],5));
    for(let i=0;i<4;i++){const t=(now/2600+i/4)%1;circ(92+t*18,-1+(1-t)*2-t*3,1.5+t*3,'rgba(160,165,215,'+(0.4*(1-t))+')');}
    for(const [a,b,c,d] of [[9,28,7,102],[38,28,39,102],[74,27,73,102],[109,26,105,102],[10,46,108,44],[9,66,43,66],[71,65,107,66],[11,28,38,46],[108,27,74,44]])beam(a,b,c,d,3,'#0a0834','#3838bc');
  }
  // The same wall as seen from inside the tavern, mirrored: a tall door, an arched window
  // beside it and a round one up high, both glowing from within.
  function paintAnchorFront(){
    const arch=(x0,x1,top,bottom,c)=>{const r=(x1-x0)/2;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x0,bottom);ctx.lineTo(x0,top+r);ctx.arc(x0+r,top+r,r,Math.PI,0);ctx.lineTo(x1,bottom);ctx.fill();};
    arch(80,100,48,78,'#0a0834');arch(82,98,50,76,'#ffcc40');R(82,68,16,8,'#ff8a28');R(89,50,2,26,'#4a2412');R(82,61,16,2,'#4a2412');R(78,77,24,2,'#3838bc');
    circ(24,56,8,'#0a0834');circ(24,56,6,'#ffcc40');for(let i=0;i<6;i++)line(24,56,24+Math.cos(i*1.05)*6,56+Math.sin(i*1.05)*6,'#4a2412');R(23,55,2,2,'#dc9e50');
    arch(40,74,41,102,'#0a0834');arch(43,71,44,102,'#4a2412');
    for(let x=48;x<70;x+=5){const top=Math.ceil(58-Math.sqrt(Math.max(0,196-(x-57)**2)));R(x,top,1,102-top,'#24100a');}
    R(43,70,28,2,'#18141f');R(43,90,28,2,'#18141f');R(65,80,2,3,'#ffcc40');
    poly('#4a2412',27,30,89,28,88,40,28,41);R(28,30,61,1,'#ae682e');text('RUSTY ANCHOR',58,38,'#ffcc40');
  }
  // Quibble's: narrow and crooked.
  function paintQuibbles(){
    poly('#100e4e',124,102,128,40,202,36,200,102);
    still('dock-quibble-siding',()=>{ctx.save();ctx.beginPath();ctx.moveTo(124,102);ctx.lineTo(128,40);ctx.lineTo(202,36);ctx.lineTo(200,102);ctx.closePath();ctx.clip();
      planks(122,36,82,66,['#05041c','#0a0834','#100e4e','#181468','#221c84'],57,true);ctx.restore();});
    still('dock-quibble-roof',()=>roof(138,184,21,117,211,41,-2,['#05041c','#0a0834','#181468','#221c84','#3838bc','#4650d0'],17));   // crooked: it bows up in the middle
    for(const [a,b,c,d] of [[127,40,125,102],[154,36,154,102],[201,36,199,102],[155,56,200,54]])beam(a,b,c,d,3,'#05041c','#2c28a0');
  }
  // The shop window, with curios on a shelf, dark against the glow inside; the door; and the sign.
  function paintShopFront(){
    R(130,57,22,22,'#05041c');R(132,59,18,18,'#1c849c');R(132,59,18,8,'#34aab4');R(132,70,18,1,'#0c405a');
    R(136,62,4,1,'#08283a');R(135,63,6,4,'#08283a');R(136,67,4,2,'#08283a');R(136,64,1,1,'#6cccca');R(139,64,1,1,'#6cccca'); // a skull
    R(145,60,2,3,'#08283a');R(144,63,4,7,'#08283a');R(144,64,1,4,'#6cccca');               // a bottle
    R(133,71,7,1,'#08283a');R(134,72,5,5,'#08283a');R(134,73,1,3,'#6cccca');               // a jar
    R(143,72,5,2,'#08283a');R(142,74,7,3,'#08283a');                                       // a stack of books
    R(141,59,1,18,'#05041c');R(129,79,24,2,'#2c28a0');R(129,79,24,1,'#4650d0');
    // the door: planks and a round brass porthole
    R(156,66,28,36,'#05041c');R(159,69,22,33,'#181468');R(159,69,1,33,'#221c84');R(164,69,1,33,'#0a0834');R(176,69,1,33,'#0a0834');
    circ(170,78,5,'#945224');circ(170,78,3.5,'#34aab4');R(168,76,2,1,'#b0ece4');R(177,87,2,3,'#ffcc40');
    poly('#05041c',134,43,195,41,194,53,135,54);text("QUIBBLE'S",164,50,'#6cccca');
  }
  // Harbour master's booth, stone.
  function paintBooth(){
    still('dock-booth-wall',()=>stones(226,52,66,50,['#0c0a14','#18141f','#26222e','#36323e','#4a4652','#63606c'],11));
    still('dock-booth-roof',()=>roof(234,284,42,217,301,53,2,['#05041c','#0a0834','#181468','#221c84','#3838bc','#4650d0'],29));   // the roof sags in the middle
    R(238,60,42,26,'#24100a');
    boothWindow();
    const stamping=during('stamp'),thump=stamping!==null&&stamping>0.44&&stamping<0.6?1:0;
    drawPerson('pruitt',257,110+thump,{face:-1});
    still('dock-booth-counter',()=>stones(228,84,62,18,['#0c0a14','#18141f','#26222e','#36323e','#4a4652','#63606c'],23));
    R(234,83,50,4,'#ae682e');R(234,83,50,1,'#dc9e50');
    if(stamping!==null)paintStamp(stamping,thump);
    poly('#18141f',233,89,285,88,285,97,233,98);text('DOCKMASTER',259,96,'#ffcc40');
  }
  // The jungle's edge comes right up to the tavern's left wall, where the path from the beach comes in.
  function paintBushes(){
    still('dock-left-bushes',()=>{foliage(0,88,9,13,['#05041c','#04141c','#08283a','#0c405a','#12607c'],3);fern(7,102,9,['#04141c','#08283a','#0c405a','#12607c'],5);fern(1,102,11,['#04141c','#08283a','#0c405a','#1c849c'],8);});
  }
  function paintQuay(){
    still('dock-quay',()=>boards(101,128,'#64492c','#2a1e12','#85653c',160,'#453320'));
    R(0,101,W,1,'#a68450');
    // the quay's front edge, sagging a little between the piles it rests on
    for(let x=0;x<W;x++){const u=((x-11)%48+48)%48/48,e=126+Math.round(2*Math.sin(Math.PI*u));R(x,126,1,e-126,'#453320');R(x,e,1,3,'#2a1e12');R(x,e,1,1,'#64492c');}
    for(const x of [57,170,259])poly('rgba(255,190,80,0.2)',x-11,102,x+11,102,x+26,125,x-26,125);
  }
  // The water below, with a little of the fog crept in low over it.
  function paintWater(now){
    grad('#100e4e','#05041c',128,150);
    for(let i=0;i<30;i++)R((noise(i+40)*340+now*0.01)%340-10,131+noise(i+2)*18,4+noise(i)*9,1,i%4?'#2c28a0':'#5a6ee0');
    for(const x of [57,259])for(let i=0;i<7;i++)R(x-5+Math.sin(now/260+i*2)*4,131+i*3,10-i,1,'#ff8a28');
    // a little of the fog has crept in, low over the harbour
    for(let i=0;i<2;i++)paintFog('dock-mist'+i,(x,y)=>y<131?0:Math.min(1,(y-130)/5)*(wisps(x,y,64,5,i*31+4)*0.8+wisps(x,y,32,3,i*17)*0.4-0.66),['#221c84','#2c28a0','#3838bc'],i*13);
    driftFog('dock-mist0',now*0.005);driftFog('dock-mist1',-now*0.003);
  }
  // Mooring posts at the water's edge, old and uneven, of different heights and thicknesses, the
  // ropes between them hanging slack, some more than others.
  function paintPosts(){
    const posts=[[9,120,7],[56,124,6],[106,118,8],[152,125,6],[201,121,7],[248,124,6]];
    layer(144,()=>{
      for(let i=0;i+1<posts.length;i++){const [x0,t0]=posts[i],[x1,t1]=posts[i+1],sag=4+noise(i+7)*6;
        for(let k=0;k<=24;k++){const u=k/24,x=x0+4+(x1-x0-4)*u,y=t0+5+(t1-t0)*u+Math.sin(u*Math.PI)*sag;R(x,y,2,1,k%2?'#c4a468':'#85653c');}}
      for(const [x,t,w] of posts){R(x,t,w,144-t,'#36190e');R(x,t,2,144-t,'#945224');R(x+w-1,t,1,144-t,'#24100a');R(x-1,t-1,w+2,2,'#c8823c');
        for(let y=t+4;y<142;y+=5+(x%3))R(x+2,y,w-3,1,'#24100a');}
    });
  }
  // Close to us, in the corner: a thick old piling, the gull's lookout, standing up out of the water, its edge caught
  // by the lamplight, with a rope wound round it and running off along the quay.
  function paintPiling(now){
    layer(150,()=>{
      R(300,74,20,76,'#24100a');R(300,74,3,76,'#603016');R(303,74,1,76,'#36190e');R(316,74,4,76,'#140806');
      for(const y of [88,101,117,133])R(303,y,13,1,'#140806');
      R(299,72,22,3,'#36190e');R(300,72,20,1,'#7a401c');
      for(let i=0;i<4;i++){const y=108+i*3;R(298,y,22,2,'#453320');R(298,y,22,1,'#a68450');R(298,y,2,2,'#85653c');}
      for(let k=0;k<=20;k++){const u=k/20,x=298-u*42,y=113+u*14+Math.sin(u*Math.PI)*8;R(x,y,2,1,k%2?'#c4a468':'#85653c');}
      // the gull, keeping watch from the top; it opens its beak to scream
      const open=mouthOpen('seagull'),gy=72+(Math.floor(now/900)%3===0?1:0),gl=Math.round(310-SPRITES.seagull.w/2),gt=gy-SPRITES.seagull.h;
      drawSprite('seagull',310,gy);speaksAt('seagull',310,gt-2);
      if(open){R(gl+1,gt+3,3,open,'#3c0806');R(gl+1,gt+3+open,2,1,'#ff8a28');}
    });
  }
  // The barrel, and the fishing rod leaning by it until he takes it.
  function paintBarrelAndRod(){
    layer(106,()=>{
      shadow(205,107,12,0.4);
      poly('#7a401c',199,90,211,90,213,94,213,102,211,106,199,106,197,102,197,94);R(200,90,3,16,'#ae682e');R(197,93,16,2,'#26222e');R(197,101,16,2,'#26222e');R(199,89,12,2,'#c4c2ca');
    });
    if(!flags().rod)layer(108,()=>{line(214,108,224,68,'#c8823c');line(215,108,225,68,'#603016');circ(214,101,2,'#a19ea8');line(224,68,226,92,'#c4c2ca');});
  }
  // An oil lantern hanging from an iron bracket on the tavern's corner, and its light on the quay.
  function paintLantern(now){
    poly('rgba(255,190,80,0.16)',108,102,122,102,134,125,96,125);
    R(105,48,14,2,'#05041c');R(105,48,14,1,'#3838bc');line(106,56,112,50,'#05041c');      // the iron bracket
    R(115,50,2,3,'#05041c');
    R(111,53,10,2,'#05041c');R(113,52,6,1,'#05041c');                                     // the lantern's cap
    R(111,55,10,10,'#05041c');R(112,56,8,8,'#ffac30');R(113,57,6,6,'#ffcc40');R(114,58,4,4,'#fff290');   // its glass
    const fl=Math.floor(now/170)%3;R(115,59-(fl===1?1:0),2,2+(fl===2?1:0),'#ffffff');     // the flame, flickering
    R(112,65,8,1,'#05041c');R(114,66,4,1,'#05041c');
  }
  // The form on the counter, and the stamp: up, down with a thump, and away.
  function paintStamp(stamping,thump){
    const up=stamping<0.3?part(stamping,0,0.3)*16:stamping<0.44?16*(1-part(stamping,0.3,0.44)**2):part(stamping,0.65,1)*16;
    R(238,82,13,2,'#e4e2e8');if(stamping>0.44)R(242,82,5,1,'#d24024');
    const y=Math.round(82-up);R(241,y-3,7,3,'#4a2412');R(241,y-1,7,1,'#ae2818');R(243,y-8,3,5,'#ae682e');R(243,y-9,3,2,'#dc9e50');
    line(248,y-6,253,79,'#de9a70',2);   // his hand on it
    if(thump)for(const [dx,dy] of [[-5,-2],[-7,-5],[11,-2],[13,-5]])R(241+dx,82+dy,2,1,'#efdcae');
  }
  // The lit window behind the dockmaster.
  function boothWindow(){
    R(240,62,38,22,'#ffcc40');R(240,62,38,7,'#fff290');R(240,76,38,8,'#ffac30');
    // his record books, up out of the way: anything beside his face looks like a part of it
    R(240,68,8,1,'#603016');R(241,64,2,4,'#861a10');R(243,63,1,5,'#12607c');R(244,65,2,3,'#221c84');
    R(267,64,8,10,'#efdcae');R(269,66,5,1,'#603016');R(269,68,4,1,'#603016');
  }

  defineRoom('dock',{
    mood:{shadow:[8,8,60],   dark:0.34,light:[255,214,150],bright:0.10}, // night, lamplit
    draw:drawDock,
    atmosphere(now){ // drawn over the characters
      for(const [x,y,r] of [[24,56,22],[90,62,30]])light(x,y,r,'255,150,50',0.22*flicker(now,x));
      light(259,72,40,'255,200,90',0.14);light(116,59,30,'255,180,80',0.4*flicker(now,9));light(116,112,26,'255,180,80',0.12*flicker(now,9));
    },
  });
}
