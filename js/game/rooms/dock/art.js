"use strict";

/* ---------- dock: the harbour at night: the Rusty Anchor, Quibble's and the dockmaster's booth ---------- */
{
  function drawDock(now){
    const f=flags();
    nightSky(now,96,['#05041c','#2c28a0']);
    light(292,20,30,'170,190,255',0.18);// a crescent: the pixels inside the moon but outside the shadow's disc, so no dark disc shows against the sky
    for(let y=10;y<31;y++)for(let x=282;x<303;x++){
      const lit=(x+0.5-292)**2+(y+0.5-20)**2<100,shadowed=(x+0.5-297)**2+(y+0.5-16)**2<81;
      if(lit&&!shadowed)R(x,y,1,1,(x-289)**2+(y-18)**2<9||(x-295)**2+(y-24)**2<4?'#c4c2ca':'#e4e2e8');
    }
    // distant harbour and a tall ship
    R(0,80,W,22,'#0a0834');
    for(let i=0;i<20;i++)R((noise(i)*330+now*0.004)%330-5,82+noise(i+6)*18,6,1,'#221c84');
    for(let i=0;i<8;i++)R(286+Math.sin(now/350+i)*2,81+i*2.4,13-i,1,'#a0bcf4');
    poly('#05041c',84,84,134,82,128,93,92,93);for(const [x,t] of [[100,34],[116,24]]){R(x,t,1,60,'#05041c');for(const [y,w] of [[8,16],[22,21],[36,24]]){poly('#100e4e',x-w/2,t+y,x+w/2,t+y+1,x+w/2-3,t+y+11,x-w/2+2,t+y+11);line(x-w/2,t+y,x+w/2,t+y+1,'#3838bc');}}
    line(84,84,116,24,'#05041c');line(134,82,100,34,'#05041c');R(121,86,2,2,'#ffcc40');
    // Rusty Anchor: a leaning timber tavern
    poly('#221c84',6,102,10,28,110,26,106,102);
    still('dock-anchor-siding',()=>{ctx.save();ctx.beginPath();ctx.moveTo(6,102);ctx.lineTo(10,28);ctx.lineTo(110,26);ctx.lineTo(106,102);ctx.closePath();ctx.clip();
      planks(0,26,112,76,['#05041c','#0a0834','#100e4e','#181468','#221c84','#2c28a0'],41,true);ctx.restore();});
    poly('#181468',-4,31,22,6,66,13,96,3,118,30,110,33,60,22,10,33);
    line(-4,31,22,6,'#5a6ee0');line(22,6,66,13,'#4650d0');line(66,13,96,3,'#5a6ee0');line(96,3,118,30,'#4650d0');
    for(let i=0;i<44;i++){const x=10+noise(i)*98;R(x,16+noise(i+3)*13,5,1,'#0a0834');}
    R(88,0,8,12,'#181468');R(87,0,10,2,'#4650d0');
    for(let i=0;i<4;i++){const t=(now/2600+i/4)%1;circ(92+t*18,-1+(1-t)*2-t*3,1.5+t*3,'rgba(160,165,215,'+(0.4*(1-t))+')');}
    for(const [a,b,c,d] of [[9,28,7,102],[38,28,39,102],[74,27,73,102],[109,26,105,102],[10,46,108,44],[9,66,43,66],[71,65,107,66],[11,28,38,46],[108,27,74,44]])beam(a,b,c,d,3,'#0a0834','#3838bc');
    // the same wall as seen from inside the tavern, mirrored: a tall door, an arched window
    // beside it and a round one up high, both glowing from within
    const arch=(x0,x1,top,bottom,c)=>{const r=(x1-x0)/2;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x0,bottom);ctx.lineTo(x0,top+r);ctx.arc(x0+r,top+r,r,Math.PI,0);ctx.lineTo(x1,bottom);ctx.fill();};
    arch(80,100,48,78,'#0a0834');arch(82,98,50,76,'#ffcc40');R(82,68,16,8,'#ff8a28');R(89,50,2,26,'#4a2412');R(82,61,16,2,'#4a2412');R(78,77,24,2,'#3838bc');
    circ(24,56,8,'#0a0834');circ(24,56,6,'#ffcc40');for(let i=0;i<6;i++)line(24,56,24+Math.cos(i*1.05)*6,56+Math.sin(i*1.05)*6,'#4a2412');R(23,55,2,2,'#dc9e50');
    arch(40,74,41,102,'#0a0834');arch(43,71,44,102,'#4a2412');
    for(let x=48;x<70;x+=5){const top=Math.ceil(58-Math.sqrt(Math.max(0,196-(x-57)**2)));R(x,top,1,102-top,'#24100a');}
    R(43,70,28,2,'#18141f');R(43,90,28,2,'#18141f');R(65,80,2,3,'#ffcc40');
    poly('#4a2412',27,30,89,28,88,40,28,41);R(28,30,61,1,'#ae682e');text('RUSTY ANCHOR',58,38,'#ffcc40');
    // Quibble's: narrow and crooked
    poly('#100e4e',124,102,128,40,202,36,200,102);
    still('dock-quibble-siding',()=>{ctx.save();ctx.beginPath();ctx.moveTo(124,102);ctx.lineTo(128,40);ctx.lineTo(202,36);ctx.lineTo(200,102);ctx.closePath();ctx.clip();
      planks(122,36,82,66,['#05041c','#0a0834','#100e4e','#181468','#221c84'],57,true);ctx.restore();});
    poly('#0a0834',118,43,150,19,170,25,210,38,206,42,164,31,124,45);line(118,43,150,19,'#3838bc');line(150,19,210,38,'#2c28a0');
    for(const [a,b,c,d] of [[127,40,125,102],[154,36,154,102],[201,36,199,102],[155,56,200,54]])beam(a,b,c,d,3,'#05041c','#2c28a0');
    // the shop window: curios on a shelf, dark against the glow inside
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
    // harbour master's booth, stone
    still('dock-booth-wall',()=>stones(226,52,66,50,['#0c0a14','#18141f','#26222e','#36323e','#4a4652','#63606c'],11));
    poly('#181468',218,54,232,42,286,42,300,54);line(218,54,232,42,'#5a6ee0');R(232,42,54,1,'#4650d0');R(218,53,82,2,'#05041c');
    R(238,60,42,26,'#24100a');
    boothWindow();
    drawPerson('pruitt',257,114,{face:-1});
    still('dock-booth-counter',()=>stones(228,84,62,18,['#0c0a14','#18141f','#26222e','#36323e','#4a4652','#63606c'],23));
    R(234,83,50,4,'#ae682e');R(234,83,50,1,'#dc9e50');
    R(233,89,52,9,'#18141f');text('DOCKMASTER',259,96,'#ffcc40');
    // quay of worn planks
    still('dock-quay',()=>boards(101,128,'#64492c','#2a1e12','#85653c',160,'#453320'));
    R(0,101,W,1,'#a68450');R(0,126,W,3,'#2a1e12');
    for(const x of [57,170,259])poly('rgba(255,190,80,0.2)',x-11,102,x+11,102,x+26,125,x-26,125);
    // water below
    grad('#100e4e','#05041c',128,150);
    for(let i=0;i<30;i++)R((noise(i+40)*340+now*0.01)%340-10,131+noise(i+2)*18,4+noise(i)*9,1,i%4?'#2c28a0':'#5a6ee0');
    for(const x of [57,259])for(let i=0;i<7;i++)R(x-5+Math.sin(now/260+i*2)*4,131+i*3,10-i,1,'#ff8a28');
    // mooring posts and ropes at the water's edge
    layer(144,()=>{
    for(let i=0;i<7;i++){const x=9+i*48;R(x,122,7,22,'#36190e');R(x,122,2,22,'#945224');R(x-1,121,9,2,'#c8823c');}
    for(let x=14;x<290;x+=48)for(let i=0;i<=22;i++)R(x+2+i*2,127+Math.sin(i/22*Math.PI)*6,2,1,i%2?'#c4a468':'#85653c');
    });
    layer(106,()=>{
    // barrel and rod
    shadow(205,107,12,0.4);
    poly('#7a401c',199,90,211,90,213,94,213,102,211,106,199,106,197,102,197,94);R(200,90,3,16,'#ae682e');R(197,93,16,2,'#26222e');R(197,101,16,2,'#26222e');R(199,89,12,2,'#c4c2ca');
    });
    if(!f.rod)layer(108,()=>{line(214,108,224,68,'#c8823c');line(215,108,225,68,'#603016');circ(214,101,2,'#a19ea8');line(224,68,226,92,'#c4c2ca');});
    layer(132,()=>{
    // gull on its post
    R(297,92,7,40,'#36190e');R(297,92,2,40,'#945224');R(296,91,9,2,'#c8823c');
    const b=Math.floor(now/900)%3===0?1:0;
    poly('#e4e2e8',292,87-b,297,84-b,305,85-b,306,89-b,298,91-b);R(303,80-b,5,6,'#ffffff');R(307,82-b,3,2,'#ffac30');R(305,82-b,1,1,'#000000');poly('#807d88',290,85-b,301,86-b,298,89-b,293,89-b);R(299,90-b,1,2,'#ffac30');
    });
    // lamp post, standing out on the quay
    layer(113,()=>{
      shadow(120,113,8,0.4);
      R(119,52,2,60,'#05041c');R(121,60,1,52,'#4650d0');R(116,111,8,3,'#05041c');R(117,111,6,1,'#2c28a0');
      R(116,50,8,3,'#05041c');R(117,53,6,7,'#ffe45c');R(116,60,8,2,'#05041c');
    });
  }
  // the lit window behind the dockmaster
  function boothWindow(){
    R(240,62,38,22,'#ffcc40');R(240,62,38,7,'#fff290');R(240,76,38,8,'#ffac30');
    R(243,67,8,1,'#945224');R(244,70,8,5,'#c8823c');R(267,64,8,10,'#efdcae');R(269,66,5,1,'#603016');R(269,68,4,1,'#603016');
  }

  defineRoom('dock',{
    mood:{shadow:[8,8,60],   dark:0.34,light:[255,214,150],bright:0.10}, // night, lamplit
    draw:drawDock,
    atmosphere(now){ // drawn over the characters
      for(const [x,y,r] of [[24,56,22],[90,62,30]])light(x,y,r,'255,150,50',0.22*flicker(now,x));
      light(259,72,40,'255,200,90',0.14);light(120,57,14,'255,200,90',0.28*flicker(now,9));
      for(let i=0;i<3;i++)R(drift(now,0.006,i*150,450),114+i*9,60,2,'rgba(120,140,230,0.10)');
    },
  });
}
