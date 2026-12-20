"use strict";

/* ---------- tavern: inside the Rusty Anchor ---------- */
{
  function drawTavern(now){
    paintWalls();paintWindows();paintDartboard();paintGrog();paintDoor();paintFloor();
    paintLanterns();paintBar();paintParrot(now);paintTable(now);layer(150,barrel);
  }
  // Plaster walls under a dark pitched ceiling.
  function paintWalls(){
    grad('#524436','#6c5c4a',24,108);R(0,0,W,26,'#24100a');
    for(let y=3;y<24;y+=4)R(0,y,W,1,'#36190e');
    for(let i=0;i<60;i++)R(noise(i)*W,2+noise(i+9)*22,9,1,'#140806');
    still('tavern-plaster',()=>{
      mottle(0,28,W,76,90,'#3c2e24',7);mottle(0,28,W,76,45,'#887664',70);
      const bricks=['#2a2018','#5a2c22','#7c4030','#a05a40'];
      brickPatch(25,88,12,8,'#2a2018','#887664',bricks,5);brickPatch(104,94,7,5,'#2a2018','#887664',bricks,9);
    });
    for(const [x,y] of [[8,70],[104,36],[196,78],[160,40]]){line(x,y,x+7,y+9,'#2a2018');line(x+7,y+9,x+5,y+17,'#2a2018');line(x+7,y+9,x+14,y+12,'#2a2018');}
    beam(-2,28,322,24,6,'#4a2412','#ae682e');
    beam(52,26,60,108,7,'#4a2412','#945224');beam(197,25,193,108,7,'#4a2412','#945224');
    beam(2,0,56,28,5,'#36190e','#7a401c');beam(126,0,56,28,5,'#36190e','#7a401c');beam(250,0,198,26,5,'#36190e','#7a401c');
  }
  // A round window high in the gable, and an arched one below.
  function paintWindows(){
    circ(158,13,12,'#945224');circ(158,13,10,'#24100a');circ(158,13,8,'#3838bc');for(let i=0;i<6;i++)line(158,13,158+Math.cos(i*1.05)*9,13+Math.sin(i*1.05)*9,'#945224');circ(158,13,2,'#dc9e50');
    // (kept small and high, so its sill clears Hardtack's hat)
    ctx.fillStyle='#945224';ctx.beginPath();ctx.moveTo(70,58);ctx.lineTo(70,45);ctx.arc(85,45,15,Math.PI,0);ctx.lineTo(100,58);ctx.fill();
    ctx.fillStyle='#221c84';ctx.beginPath();ctx.moveTo(73,57);ctx.lineTo(73,45);ctx.arc(85,45,12,Math.PI,0);ctx.lineTo(97,57);ctx.fill();
    for(let i=0;i<7;i++)R(74+noise(i)*19,47+noise(i+4)*9,4,1,'#4650d0');
    R(90,37,3,1,'#e4e2e8');R(89,38,5,3,'#e4e2e8');R(90,41,3,1,'#e4e2e8');R(84,33,2,24,'#4a2412');R(73,45,24,2,'#4a2412');R(68,56,34,4,'#ae682e');R(68,60,34,1,'#36190e');
  }
  // The dartboard, with three darts stuck in it.
  function paintDartboard(){
    still('tavern-dartboard',dartboard);
    for(const [x,y,dx,dy] of [[44,43,5,-4],[37,49,4,-5],[42,50,6,-2]]){line(x,y,x+dx,y+dy,'#a19ea8');R(x+dx,y+dy-1,2,2,'#d24024');}   // three darts stuck in it
  }
  // Shelves of grog.
  function paintGrog(){
    for(const y of [40,60]){R(210,y,108,3,'#7a401c');R(210,y,108,1,'#c8823c');R(212,y+3,104,2,'#24100a');}
    barShelves();
  }
  function paintDoor(){
    ctx.fillStyle='#24100a';ctx.beginPath();ctx.moveTo(115,108);ctx.lineTo(115,60);ctx.arc(133,60,18,Math.PI,0);ctx.lineTo(151,108);ctx.fill();
    ctx.fillStyle='#7a401c';ctx.beginPath();ctx.moveTo(119,108);ctx.lineTo(119,60);ctx.arc(133,60,14,Math.PI,0);ctx.lineTo(147,108);ctx.fill();
    for(let x=124;x<147;x+=6)R(x,48,1,60,'#36190e');R(119,64,28,2,'#18141f');R(119,92,28,2,'#18141f');R(141,78,3,3,'#ffcc40');
  }
  function paintFloor(){
    R(0,104,W,4,'#24100a');still('tavern-floor',()=>boards(108,150,'#603016','#24100a','#7a401c',150,'#4a2412'));
    still('tavern-rug',braidedRug);
  }
  function paintLanterns(){
    for(const [x,y] of [[104,24],[290,17]]){R(x-1,0,1,y-5,'#000000');R(x-4,y-6,8,2,'#18141f');R(x-3,y-4,6,8,'#ffe45c');R(x-1,y-2,2,5,'#ffffff');R(x-4,y+4,8,2,'#18141f');}
  }
  // The bar, with Molly behind it.
  function paintBar(){
    drawPerson('molly',264,108,{face:-1});
    poly('#4a2412',205,89,320,89,320,115,209,115);
    for(let x=213;x<320;x+=22){R(x,94,16,17,'#603016');R(x,94,16,1,'#24100a');R(x+16,94,1,18,'#945224');}
    poly('#ae682e',202,85,320,84,320,90,204,90);R(202,85,118,1,'#ecbc70');R(205,90,115,2,'#24100a');
    R(224,79,5,6,'#a19ea8');R(224,79,1,6,'#ffffff');circ(302,81,4,'#945224');R(301,76,2,2,'#603016');
  }
  // Parrot on a perch.
  function paintParrot(now){
    speaksAt('parrot',176,36);
    R(176,58,3,53,'#7a401c');R(176,58,1,53,'#c8823c');R(165,57,25,3,'#945224');poly('#4a2412',168,111,177,105,187,111);
    { // she stands still on her perch, and every few seconds bobs her head
      const eating=during('parrot eats'),t=now%4200,dip=eating!==null?(Math.floor(now/110)%2)*2:t<900&&Math.floor(t/150)%2?1:0;
      drawSpritePart('parrot',178,58,[0,5,19,10],0,0);drawSpritePart('parrot',178,58,[0,0,19,5],dip,dip);
      // her eye blinks and her beak opens as she talks; wide open, its lower half drops a pixel
      const left=Math.round(178-SPRITES.parrot.w/2),top=58-SPRITES.parrot.h,{eye:[ex,ey],mouth:[mx,my,mw,mc]}=CAST.parrot,open=mouthOpen('parrot');
      if((now+178*97)%3700<140)R(left+ex+dip,top+ey+dip,1,1,spritePixel('parrot',ex,ey+1));
      if(open)R(left+mx+dip,top+my+dip,mw,1,mc);
      if(open>1)R(left+mx+dip,top+my+dip+1,1,1,'#945224');
      if(eating!==null){   // the biscuit at her feet, getting smaller, and the crumbs flying
        const size=Math.ceil(7*(1-eating));if(size>1){R(187,57-Math.min(4,size),size,Math.min(4,size),'#d9b46a');R(187,57-Math.min(4,size),size,1,'#efdcae');}
        for(let i=0;i<9;i++){const u=(eating*6+noise(i+3))%1;R(189+(noise(i*3+1)-0.4)*26*u,54-14*u*(1-u)*2+46*u*u,1,1,i%2?'#dcc288':'#efdcae');}
      }
    }
  }
  // Hardtack and his table.
  function paintTable(now){
    layer(121,()=>{
      R(40,96,3,14,'#36190e');R(46,92,18,3,'#36190e');
      drawPerson('hardtack',72,119);
      shadow(65,122,40,0.4);
      poly('#4a2412',55,110,72,110,76,122,52,122);R(62,108,6,12,'#36190e');
      oval(65,106,36,7,'#4a2412');
      oval(65,104,35,5.5,'#945224');
      // on the table: a candle stub, a bottle of grog and a foaming tankard
      const flame=Math.floor(now/140)%3;
      R(41,103,8,1,'#a19ea8');R(42,102,6,1,'#63606c');R(44,96,3,6,'#efdcae');R(44,96,1,6,'#ffffff');R(47,98,1,2,'#efdcae');R(45,95,1,1,'#18141f');
      R(44+(flame===1?1:0),92,2,3,'#ffcc40');R(45,91-(flame===2?1:0),1,2,'#fff290');
      R(55,96,5,8,'#1f6028');R(56,94,3,2,'#1f6028');R(56,91,3,3,'#2e7c32');R(56,90,3,1,'#dc9e50');R(55,97,1,5,'#70b848');R(55,99,5,3,'#efdcae');R(56,100,3,1,'#ae2818');
      R(84,94,8,10,'#85653c');R(84,94,1,10,'#c4a468');R(91,94,1,10,'#4a2412');R(84,96,8,1,'#4a2412');R(84,101,8,1,'#4a2412');
      R(83,91,10,3,'#efdcae');R(84,90,7,1,'#ffffff');R(86,94,1,2,'#efdcae');R(92,96,3,1,'#4a2412');R(94,97,1,4,'#4a2412');R(92,100,3,1,'#4a2412');
    });
  }

  // A dartboard: black and cream segments, red and green rings, a bull in the middle.
  function dartboard(){
    const cx=41,cy=46;
    for(let y=cy-11;y<=cy+11;y++)for(let x=cx-11;x<=cx+11;x++){
      const dx=x+0.5-cx,dy=y+0.5-cy,d=Math.hypot(dx,dy);if(d>11)continue;
      const seg=Math.floor((Math.atan2(dy,dx)+Math.PI)/(Math.PI*2)*20+0.5)%2;
      let c=d>9.5?'#18141f':d>8.3?(seg?'#ae2818':'#2e7c32'):d>5?(seg?'#18141f':'#efdcae'):d>3.8?(seg?'#ae2818':'#2e7c32'):d>1.8?(seg?'#18141f':'#efdcae'):d>1?'#2e7c32':'#ae2818';
      R(x,y,1,1,c);
    }
    R(cx-7,cy-9,3,1,'#c4c2ca');                                                            // a glint on the wire
  }
  // The bar's shelves: bottles of every shape on top, below them mugs and tankards, a little
  // keg on its side with a tap, a jar of pickled eggs and a stack of upturned cups.
  function barShelves(){
    let x=214;
    for(const [w,h,neck,c,l] of [[5,10,4,'#2e7c32','#a4d458'],[7,7,2,'#7a401c','#dc9e50'],[4,12,5,'#861a10','#ec6630'],[6,9,3,'#2c28a0','#a0bcf4'],
      [5,11,4,'#642a8c','#eca0d8'],[8,6,2,'#efdcae','#ffffff'],[4,9,5,'#2e7c32','#a4d458'],[5,12,3,'#ae682e','#ffe45c'],[6,8,4,'#1f6028','#70b848']]){
      R(x,40-h,w,h,c);R(x+(w>>1)-1,40-h-neck,2,neck,c);R(x+(w>>1)-1,40-h-neck-1,2,1,'#dc9e50');R(x+1,40-h+1,1,h-3,l);
      if(w>=6)R(x+1,40-h+3,w-2,3,'#efdcae');                                              // a label
      x+=w+2+(x%3);
    }
    // a little keg on its side, on a cradle, with a tap
    R(x+1,31,14,9,'#7a401c');R(x+1,31,14,1,'#c8823c');R(x+4,31,1,9,'#36323e');R(x+11,31,1,9,'#36323e');R(x,32,1,7,'#603016');
    circ(x+8,35,1.5,'#dc9e50');R(x+15,34,3,2,'#a19ea8');R(x+17,36,1,2,'#a19ea8');R(x+2,39,12,1,'#36190e');
    x+=21;
    for(const [w,h,neck,c,l] of [[5,11,4,'#861a10','#ec6630']]){
      R(x,40-h,w,h,c);R(x+(w>>1)-1,40-h-neck,2,neck,c);R(x+(w>>1)-1,40-h-neck-1,2,1,'#dc9e50');R(x+1,40-h+1,1,h-3,l);x+=w+3;}
    // lower shelf: pewter tankards, wooden mugs, the egg jar, upturned cups
    const tankard=(x,c,l,h)=>{R(x,60-h,7,h,c);R(x,60-h,2,h,l);R(x,62-h,7,1,'#36323e');R(x+7,62-h,2,h-4,c);R(x,60-h-1,7,1,l);};
    tankard(216,'#807d88','#c4c2ca',9);tankard(227,'#85653c','#c4a468',8);tankard(238,'#807d88','#c4c2ca',10);
    R(250,47,10,13,'#a68450');R(251,48,8,11,'#dcc288');R(249,46,12,2,'#603016');                  // pickled eggs in a jar
    for(const [ex,ey] of [[252,56],[256,55],[253,52],[257,51],[252,49]]){R(ex,ey,3,3,'#efdcae');R(ex+1,ey+1,1,1,'#ffcc40');}
    R(251,48,1,11,'#f6da9c');
    tankard(265,'#85653c','#c4a468',8);
    for(let i=0;i<4;i++){const w=8-i;R(277+i/2,59-i*3,w,3,'#a19ea8');R(277+i/2,59-i*3,w,1,'#e4e2e8');}   // upturned cups, stacked
    tankard(289,'#807d88','#c4c2ca',9);tankard(300,'#85653c','#c4a468',7);
  }
  // A braided rag rug: a few wide rings of plaited cloth round and round, in reds, ochre and a
  // dark brown; where one ring meets the next, the braid shows as an edge of alternating pixels.
  function braidedRug(){
    const cx=152,cy=135,rx=64,ry=11,ring=['#5e100a','#861a10','#ae682e','#5e100a','#861a10','#ae2818'],n=ring.length;
    for(let y=cy-ry;y<=cy+ry;y++)for(let x=cx-rx;x<=cx+rx;x++){
      const dx=(x+0.5-cx)/rx,dy=(y+0.5-cy)/ry,d=Math.hypot(dx,dy);if(d>1)continue;
      const f=(1-d)*n*1.3,k=Math.min(n-1,Math.floor(f)),edge=f-k<0.18&&k>0&&k<n-1;
      R(x,y,1,1,edge&&(x+y)%2?ring[k-1]:ring[k]);
    }
  }
  // A barrel close to us in the corner, partly out of the picture: staves, iron hoops, its lid.
  function barrel(){
    for(let x=-6;x<22;x++){const u=(x+6)/28,bulge=Math.round(2*Math.sin(Math.PI*u));
      const c=['#36190e','#4a2412','#603016','#4a2412','#36190e'][Math.min(4,Math.floor(u*5))];
      R(x,128-bulge+2,1,24,(x+60)%5===0?'#24100a':c);}
    for(const y of [133,145]){for(let x=-6;x<22;x++){const u=(x+6)/28,b=Math.round(2*Math.sin(Math.PI*u));R(x,y-b+2,1,2,'#18141f');R(x,y-b+2,1,1,'#4a4652');}}
    oval(8,129,15,3,'#24100a');
    oval(8,129,13,2,'#4a2412');R(0,129,16,1,'#36190e');
  }

  defineRoom('tavern',{
    mood:{shadow:[64,14,22], dark:0.34,light:[255,222,150],bright:0.16}, // candlelight
    draw:drawTavern,
    atmosphere(now){ // drawn over the characters
      light(45,93,20,'255,170,60',0.25*flicker(now,4)); // the candle on Hardtack's table
      light(104,26,74,'255,150,50',0.2*flicker(now,2));light(290,20,60,'255,150,50',0.17*flicker(now,7));light(85,56,30,'80,100,255',0.12);
      motes(now,16,50,26,260,80,'rgba(255,220,160,0.4)',0.002);
    },
  });
}
