"use strict";

/* ---------- the first island: a clean little harbour town at five to twelve, on a bright day ---------- */
{
  const PAVE=['#85653c','#a68450','#c4a468','#dcc288'],WALLS=[CREAM,['#a05a40','#de9a70','#f0ba90','#fcd8b4','#ffffff'],['#12607c','#34aab4','#6cccca','#b0ece4','#ffffff'],['#85653c','#dc9e50','#ecbc70','#f6da9c','#ffffff']];
  function paving(y0,seed){
    grad('#c4a468','#85653c',y0,150);let y=y0,row=0;
    for(const h of [3,4,6,8,10,12]){for(let i=-14;i<15;i++){const k=(v,at)=>160+v*(13+(at-y0)*0.55)+(row%2)*7,t=noise(row*5+i*2.7+seed);poly(t<0.3?PAVE[0]:t<0.75?PAVE[1]:PAVE[2],k(i,y)+1,y+1,k(i+1,y),y+1,k(i+1,y+h),y+h,k(i,y+h)+1,y+h);if(t>0.5)line(k(i,y)+2,y+1,k(i+1,y)-2,y+1,'#dcc288');line(k(i,y),y,k(i,y+h),y+h,'#64492c');}R(0,y,W,1,'#64492c');y+=h;row++;}
  }
  // A clock face, showing h:m, r to its rim. Every clock on the island says the same.
  function clock(x,y,r,face='#ffffff',rim='#dc9e50'){
    const m=flags().noon?0:-5+(during('it strikes')!==null?part(during('it strikes'),0,0.5)*5:0),a=m/60*Math.PI*2-Math.PI/2,b=(m/60)/12*Math.PI*2-Math.PI/2;
    circ(x,y,r+1.6,'#603016');circ(x,y,r+0.8,rim);circ(x,y,r-0.6,face);
    if(r>6)for(let i=0;i<12;i++)R(x+Math.cos(i*Math.PI/6)*(r-2.6)-0.5,y+Math.sin(i*Math.PI/6)*(r-2.6)-0.5,i%3?1:2,i%3?1:2,'#26222e');
    line(x-0.5,y-0.5,x-0.5+Math.cos(b)*r*0.45,y-0.5+Math.sin(b)*r*0.45,'#0c0a14',r>9?2:1);line(x-0.5,y-0.5,x-0.5+Math.cos(a)*r*0.72,y-0.5+Math.sin(a)*r*0.72,'#ae2818');
  }
  function lunch(x,y){R(x-14,y-12,28,2,'#ffffff');R(x-14,y-10,28,4,'#e4e2e8');R(x-12,y-6,2,6,'#603016');R(x+10,y-6,2,6,'#603016');for(let i=0;i<4;i++){oval(x-9+i*6,y-13,2.6,1.5,'#ae682e');R(x-10+i*6,y-14,2,1,'#ecbc70');}}

  /* ---------- the quay ---------- */
  const chimney=(x,y)=>{stones(x,y,9,13,['#3c0806','#861a10','#a05a40','#c47a54','#de9a70'],x,0.6);R(x-1,y,11,2,'#c4a468');};
  function quayStill(){
    chimney(240,28);chimney(300,12);
    house(262,38,64,112,WALLS[1],TILES,3,[[10,10],[36,10]],'#1f6028');house(224,52,40,112,WALLS[3],SLATE,8,[[14,8]],'#ae2818');
    // the arch through to the square
    R(282,66,38,46,'#64492c');stones(280,62,40,50,STONE.slice(0,5),4);poly('#24100a',288,112,288,80,292,73,300,70,309,73,313,80,313,112);poly('#dcc288',292,112,292,96,309,96,309,112);R(292,84,17,12,'#a0bcf4');R(292,92,17,4,'#f0ba90');
    paving(110,4);R(0,109,W,2,'#efdcae');R(0,111,W,1,'#64492c');stones(0,112,W,0,STONE,2);
    for(const x of [22,128]){R(x-3,102,7,9,'#36323e');R(x-4,100,9,3,'#4a4652');R(x-4,100,9,1,'#a19ea8');R(x-3,103,1,8,'#807d88');}
    // Odo's box, striped like a stick of rock
    for(let y=48;y<112;y++)for(let x=216;x<242;x++)R(x,y,1,1,Math.floor((x+y)/6)%2?'#ffffff':'#4650d0');R(216,48,1,64,'#181468');R(241,48,1,64,'#181468');poly('#ae2818',212,50,229,34,246,50);line(212,49,229,33,'#ec6630');R(228,29,2,5,'#ffcc40');R(221,62,16,50,'#0a0834');R(221,62,16,1,'#dc9e50');R(220,62,1,50,'#dc9e50');R(237,62,1,50,'#dc9e50');
  }
  function gate(now){   // out in the harbour mouth: two towers and the bars between them, up only at noon
    const up=flags().noon?1:during('gate opens')??0,rise=Math.round(up*24);
    for(const x of [136,190]){R(x,58,14,30,'#6c5c4a');stones(x,58,14,30,STONE,x);for(let i=0;i<3;i++)R(x+i*5,54,3,4,'#887664');R(x+6,42,1,12,'#603016');waving(x+7,42,13,7,now+x*9,'#ae2818','#d24024');mirrored(x,88,14,16,'#2c28a0',now);}for(let x=152;x<190&&!up;x+=6)mirrored(x,88,2,10,'#221c84',now+x*20);
    ctx.save();ctx.beginPath();ctx.rect(150,40,40,46);ctx.clip();for(let x=152;x<190;x+=6){R(x,62-rise,2,26,'#36323e');R(x,62-rise,1,26,'#807d88');}for(const y of [66,76])R(150,y-rise,40,2,'#4a4652');ctx.restore();R(150,59,40,3,'#887664');R(150,59,40,1,'#c4c2ca');
  }
  function pump(now){
    const p=during('pumping'),up=p===null?0:Math.round(Math.sin(p*Math.PI*3)*7);
    shadow(170,123,13,0.35);turned(IRON,169,92,122,t=>t<0.15?4:t>0.88?8:4.6,3,0.08);circ(169,90,4,'#4a4652');R(167,85,3,3,'#dc9e50');R(166,88,2,1,'#c4c2ca');
    line(166,95,152,88+up,'#4a4652',2);line(166,94,152,87+up,'#a19ea8');circ(151,88+up,2,'#ae2818');
    R(173,97,9,3,'#4a4652');R(173,97,9,1,'#a19ea8');R(180,99,3,3,'#36323e');
    if(p!==null&&p>0.25){if(trying==='pail'){R(181,102,2,12,'#cce0fc');}else for(let i=0;i<22;i++){const t=((p*4+i/22)%1),x=183+t*24,y=100-Math.sin(t*2.6)*9+t*10;R(x,y,2,2,i%3?'#a0bcf4':'#ffffff');}}
    if(trying==='pail')pail(182,124,p>0.6);
  }
  defineRoom('quay',{
    mood:DAY,
    draw(now){
      const f=flags();daySky('one-clouds',now,72);dayWater(now,70,111);still('one-far',()=>{for(let x=0;x<140;x++){const h=9*Math.sin(x/44+0.5)+3*smoothNoise(x/9,1,4);if(h>1)for(let y=72-h;y<72;y++)R(x,y,1,1,smoothNoise(x/9,y/3,7)+(72-y)/h*0.3>0.62?'#6cccca':'#34aab4');}
        for(const x of [18,31,48,57,84]){const y=70-9*Math.sin(x/44+0.5);line(x,y,x+1,y-6,'#1c849c');for(const d of [-3,-1,2,3])line(x+1,y-6,x+1+d,y-6+Math.abs(d)*0.5,'#1c849c');}for(const [x,y] of [[66,66],[72,67],[39,65]]){R(x,y,3,3,'#efdcae');R(x,y-1,3,1,'#d24024');} /* palms on it, and a house or two */});
      gate(now);still('one-quay',quayStill);steam(244,26,16,now,1,'#e4e2e8');steam(304,10,10,now,2,'#e4e2e8');
      for(let x=0;x<206;x++){const s=Math.sin(x/11+now/700)+Math.sin(x/5-now/900);if(s>0.5)R(x,s>1.3?107:108,1,1,s>1.3?'#ffffff':'#a0bcf4');}   // it laps at the stones
      layer(104,()=>{ctx.save();ctx.beginPath();ctx.rect(0,0,W,109);ctx.clip();const b=Math.round(Math.sin(now/900));mirrored(32,103,82,8,'#221c84',now);paintDinghy(30,86+b,now,{sunk:4});ctx.restore();
        const t=now%9000,claps=t<700?Math.floor(t/120)%2*3:0;paintCrab(62,91+b,{left:[0,claps],right:[0,claps]});line(113,92+b,127,102,'#dcc288');});
      if(!f.anchor)layer(121,()=>anchor(108,124));
      layer(122,()=>pump(now));
      if(!f.odoWet)layer(119,()=>{drawPerson('odo',204,120,{face:-1});if(!f.umbrella)shutUmbrella(217,118);});
      else{layer(111,()=>{const dry=f.noon||f.odoDry;ctx.save();ctx.beginPath();ctx.rect(221,62,16,49);ctx.clip();drawPerson('odo',229,120,{face:-1,placed:true,sprite:dry?'odo':'odo-wet'});ctx.restore();R(220,92,18,20,'#2c28a0');R(220,92,18,1,'#dc9e50');R(234,101,2,2,'#ffcc40');});if(!f.umbrella)layer(119,()=>shutUmbrella(217,118));}
      if(f.odoWet&&!f.noon)layer(120,()=>oval(204,121,11,2,'#7894ec'));
    },
    atmosphere(now){light(300,92,20,'255,230,170',0.12);const t=(now/14000)%1.5;if(t<1){const x=-10+t*340,y=26+Math.sin(t*8)*6,up=Math.sin(now/150)>0?2:0;line(x,y,x-5,y-up,'#ffffff');line(x,y,x+5,y-up,'#ffffff');R(x-1,y,3,1,'#a19ea8');}},
  });

  /* ---------- the square ---------- */
  function squareStill(){
    R(0,88,W,24,'#0e3216');for(let i=0;i<24;i++)foliage(i*14,90+noise(i)*4,10,7,GRASS.concat(['#489a3c']),i*7);   // a garden wall's worth of green between the houses
    house(12,34,66,112,WALLS[0],TILES,5,[[10,9],[40,9]],'#ae2818');house(76,46,46,112,WALLS[2],SLATE,2,[[17,10]],'#ffcc40');house(268,40,60,112,WALLS[1],SLATE,9,[[24,8]],'#4650d0');house(184,50,86,112,WALLS[3],TILES,6,[[10,10],[34,10],[58,10]],'#1f6028');
    // the baker's: a striped awning, a window full of loaves, a door
    R(56,80,18,32,'#4a2412');planks(57,81,16,31,WOOD.slice(2,8),2);R(70,97,2,2,'#ffcc40');R(18,80,32,18,'#64492c');R(20,82,28,14,'#5e100a');for(let i=0;i<4;i++){oval(24+i*7,93,3.4,2.4,'#ae682e');R(22+i*7,91,3,1,'#ecbc70');}for(let i=0;i<10;i++)poly(i%2?'#ffffff':'#d24024',15+i*6,69,21+i*6,69,22+i*6.2,78,16+i*6.2,78);R(14,68,62,1,'#ec6630');
    // the workshop's: a big cog for a sign
    R(286,80,20,32,'#24100a');planks(287,81,18,31,['#0e3216','#15481e','#1f6028','#2e7c32','#489a3c'],3);R(290,97,2,2,'#ffcc40');cog(313,82,6,8,0.2);R(306,72,12,1,'#36323e');R(312,73,1,4,'#36323e');
    // the clock tower
    stones(126,0,48,112,STONE,7,1.1);R(126,0,1,112,'#c4c2ca');R(172,0,2,112,'#524436');for(const y of [8,54]){R(123,y,54,4,'#a19ea8');R(123,y,54,1,'#e4e2e8');R(123,y+4,54,1,'#524436');}
    for(const x of [128,166])for(let y=14;y<54;y+=8)R(x,y,6,5,'#a19ea8');
    paving(110,9);R(0,109,W,2,'#887664');for(const x of [128,166])for(let i=0;i<4;i++)R(x-1+i*2,108,1,3,'#1f6028');
  }
  function fountain(now){
    const f=flags(),on=f.noon&&during('ribbon cut')===null;shadow(224,124,38,0.35);
    oval(224,119,34,6,'#6c5c4a');R(190,113,68,6,'#887664');oval(224,113,34,6,'#a19ea8');oval(224,113,30,4.6,on?'#5a6ee0':'#524436');if(on)for(let i=0;i<6;i++)R(200+i*8+Math.sin(now/300+i)*3,112+i%3,5,1,'#cce0fc');for(let x=192;x<258;x+=9)R(x,115,1,6,'#6c5c4a');
    turned(STONE.slice(1),224,86,113,t=>t<0.15?6:3+t*2,3);oval(224,86,14,3,'#887664');oval(224,85,13,2.4,'#c4c2ca');
    // a stone fish standing on its tail
    turned(STONE.slice(1),224,64,85,t=>2+Math.sin(t*2.8)*4,5,0.2);poly('#a19ea8',219,64,224,69,229,64,227,61,221,61);R(220,79,2,2,'#24100a');R(218,82,4,1,'#524436');
    if(on)for(let i=0;i<46;i++){const t=((now/700+i/46)%1),s=i%2?1:-1,x=224+s*(2+t*22),y=80-Math.sin(t*2.5)*18+t*24;R(x,y,1,2,i%3?'#a0bcf4':'#ffffff');}
    if(!on){const c=during('ribbon cut'),p=c??0;for(const s of [-1,1])for(let i=0;i<34;i++){const x=224+s*(33-i)*(1-p*0.4)-s*p*-2,y=103+Math.sin(i/34*Math.PI)*3+p*8;R(x,y,1,3,i%8<2?'#ec6630':'#d24024');}if(!p){R(221,103,6,5,'#ae2818');poly('#ec6630',224,105,216,100,216,110);poly('#ec6630',224,105,232,100,232,110);}}
  }
  defineRoom('square',{
    mood:DAY,
    draw(now){
      const f=flags();daySky('one-clouds',now,90);still('one-square',squareStill);clock(150,33,16);
      {const look=now%7000<2600?1:0,x=244+look;pixels(x,65,{...FAIR,h:'#603016'},'.hhh.','hmllh','.kLk.','.lRl.');}   // somebody's watching the clock
      bunting([76,50],[126,30],7,now,7);bunting([174,30],[262,44],11,now,12,1);
      for(const k of [0,1]){const t=(now/5200+k*0.4)%1,x=130+k*22+Math.round(Math.sin(t*6.3)*5),peck=Math.floor(now/330+k*2)%6===0?1:0;R(x,51,5,3,'#807d88');R(x+4,49+peck,2,2,'#63606c');R(x+6,50+peck,1,1,'#dc9e50');R(x-1,51,1,1,'#4a4652');}   // pigeons on the ledge
      if(f.towerOpen||during('tower opens')!==null){R(140,74,20,38,'#0c0a14');for(let i=0;i<4;i++){R(142+i,108-i*5,16-i*2,2,'#524436');}R(137,74,4,38,'#603016');}else{R(138,72,24,40,'#524436');planks(140,74,20,38,WOOD.slice(1,7),4);for(const y of [82,100])R(140,y,20,2,'#36323e');R(153,92,3,4,'#ffcc40');R(154,93,1,2,'#24100a');}
      layer(121,()=>fountain(now));
      const has_=f.hatGiven;layer(125,()=>drawPerson('mayor',267,126,{face:-1,sprite:has_?'mayor-bare':'mayor'}));
      if(has_)layer(126,()=>{const x=280,y=72;for(let i=0;i<24;i++){const h=Math.sqrt(1-Math.pow((i-11.5)/12,2))*9;R(x-22+i,y-h,1,h+(i%6===0?2:0),Math.floor(i/4)%2?'#ffffff':'#d24024');}line(x-10,y,x-10,y+28,'#603016');R(x-11,y-11,2,3,'#603016');});
      layer(123,()=>{   // the goose: before the door, or busy
        const eats=f.gooseFed&&!f.noon,x=eats?112:152,peck=Math.floor(now/260)%4,bob=eats&&peck===1?1:0,face=eats?-1:1;
        if(f.gooseFed&&!f.noon){for(let i=0;i<9;i++)R(92+noise(i)*18,124+noise(i*3)*4,2,1,'#64492c');}
        shadow(x,124,14,0.3);drawSprite(eats?peck<3?'goose-down':'goose':speech?.who==='goose'||now%6100<520&&Math.floor(now/130)%2?'goose-flap':'goose',x,124+bob,face);speaksAt('goose',x+10*face,88);
        if(!f.gooseFed){line(x+4,107,x+10,107,'#d24024');R(x+6,108,2,5,'#ffcc40');R(x+5,107,4,2,'#dc9e50');}
      });
      if(f.gooseFed&&!f.towerKey)layer(122,()=>{shadow(141,126,9,0.3);R(139,122,12,2,'#ffcc40');R(139,124,12,1,'#ae682e');for(const x of [146,149])R(x,124,2,3,'#ffcc40');circ(136,123,4,'#dc9e50');circ(136,122.4,3.4,'#ffcc40');circ(136,123,1.6,'#64492c');const g=(now/2100)%1;if(g<0.2)sparkle(149,121,now,2);});
      if(f.noon)layer(134,()=>{drawPerson('brioche',40,133,{face:1});drawPerson('tilda',78,131,{face:1});lunch(60,139);lunch(98,142);});
    },
    atmosphere(now){if(flags().noon){for(let i=0;i<20;i++){const y=(noise(i)*150+now*0.012*(1+noise(i+4)))%150;R(noise(i+20)*W+Math.sin(now/500+i)*5,y,2,1,['#d24024','#ffcc40','#6cccca','#ffffff'][i%4]);}}},
  });

  /* ---------- the bakery ---------- */
  function bakeryStill(){
    grad('#dcc288','#c4a468',0,112);mottle(0,0,W,108,40,'#a68450',3);planks(0,84,W,28,WOOD.slice(3),2);R(0,82,W,3,'#ecbc70');R(0,85,W,1,'#4a2412');for(let i=0;i<9;i++){R(i*40,0,7,9,'#603016');R(i*40,0,2,9,'#945224');}R(0,8,W,3,'#7a401c');R(0,8,W,1,'#c8823c');
    boards(112,150,'#ae682e','#603016','#dc9e50',160,'#945224');
    // the way out, with the bright square behind it
    R(16,40,32,72,'#603016');R(19,43,26,69,'#a0bcf4');R(19,84,26,14,'#f0ba90');R(19,98,26,14,'#dcc288');R(16,40,32,1,'#dc9e50');
    // the oven: a great brick dome
    stones(200,30,96,82,['#3c0806','#861a10','#a05a40','#c47a54','#de9a70'],6,0.75);poly('#c4a468',196,30,206,10,290,10,300,30);R(196,28,104,4,'#64492c');R(196,28,104,1,'#efdcae');R(234,0,28,10,'#a05a40');poly('#24100a',222,92,222,66,230,56,248,52,266,56,274,66,274,92);
    for(let i=0;i<9;i++){const a=Math.PI+i/8*Math.PI;R(248+Math.cos(a)*30-3,72+Math.sin(a)*24-3,7,6,i%2?'#a19ea8':'#c4c2ca');}R(214,92,68,4,'#887664');R(214,92,68,1,'#c4c2ca');
    // shelves: every one empty, and ready
    for(const y of [30,48]){R(62,y,76,3,'#945224');R(62,y,76,1,'#ecbc70');for(const x of [66,132])R(x,y+3,2,4,'#4a2412');}for(let i=0;i<4;i++){R(70+i*16,24,9,6,'#e4e2e8');R(70+i*16,24,9,1,'#4650d0');R(72+i*16,43,8,5,['#2e7c32','#ae2818','#2c28a0','#dc9e50'][i]);R(74+i*16,41,4,2,'#efdcae');}
    R(156,24,24,20,'#4a2412');R(158,26,20,16,'#15481e');text('BREAD',168,33,'#efdcae');circ(168,38,4,'#efdcae');line(167.5,37.5,167.5,34.5,'#ae2818');R(167,36,1,2,'#24100a');
    // wheat and onions, hung up to dry, and flour in sacks
    for(const [x,k] of [[146,0],[190,1]]){R(x,11,1,6,'#85653c');if(k)for(let i=0;i<5;i++){circ(x+(i%2?2.5:-1.5),18+i*4,2.6,i%2?'#dc9e50':'#ae682e');R(x+(i%2?1:-3),17+i*4,1,1,'#f6da9c');}else for(let i=0;i<7;i++){line(x,18,x-6+i*2,31,i%2?'#dc9e50':'#ecbc70');R(x-7+i*2,30,2,4,'#ecbc70');}if(!k)R(x-2,18,5,2,'#d24024');}
    for(const [x,s] of [[304,1],[316,0.86]]){shaded(['#85653c','#c4a468','#dcc288','#efdcae','#ffffff'],Math.round(x-10*s),Math.round(120-24*s),Math.ceil(20*s),Math.ceil(24*s),(u,v)=>{const t=(v-120+24*s)/(24*s),w=10*s*(t<0.2?0.5+t*2:0.9+Math.sin(t*3)*0.1);return Math.abs(u-x)>w?null:0.85-Math.abs((u-x)/w+0.3)*0.5;});R(x-3*s,96+(1-s)*24+5,6*s,1,'#ae2818');}
  }
  function ovenDoor(now){
    const f=flags(),glowing=flicker(now,2);
    for(let i=0;i<14;i++){const x=226+i*3.3,h=6+noise(i+Math.floor(now/110))*9;R(x,92-h,3,h,h>11?'#ffcc40':'#ff8a28');R(x,90,3,2,'#fff290');}
    if(!f.noon){for(let i=0;i<4;i++){oval(231+i*11,82,5,3.4,'#945224');R(228+i*11,79,5,1,'#dc9e50');}
      poly('#36323e',222,94,222,70,230,61,248,57,266,61,274,70,274,94);poly('#4a4652',225,92,225,72,232,64,248,60,264,64,271,72,271,92);R(236,74,24,2,'#807d88');R(236,74,2,6,'#807d88');R(258,74,2,6,'#63606c');for(let i=0;i<4;i++)R(240+i*5,84,3,5,i%2?'#ec6630':'#ff8a28');}
    light(248,94,46,'255,170,80',0.18*glowing);
  }
  function rack(){   // tins on a wire rack by the door, and a tray under it for the crumbs
    const f=flags();for(const x of [70,122]){R(x,72,2,48,'#63606c');R(x,72,1,48,'#c4c2ca');}for(const y of [78,92,106]){R(70,y,54,1,'#a19ea8');R(70,y+1,54,1,'#63606c');if(y<100)for(let i=0;i<4;i++){R(74+i*12,y-5,9,5,'#4a4652');R(74+i*12,y-5,9,1,'#a19ea8');if(f.noon){oval(78+i*12,y-6,5,3.4,'#ae682e');R(75+i*12,y-9,5,1,'#f6da9c');}}}
    R(70,116,54,4,'#807d88');R(70,116,54,1,'#c4c2ca');if(!f.crumbs)for(let i=0;i<40;i++)R(73+noise(i)*47,113+noise(i*3)*3,2,1,i%3?'#c4a468':'#945224');
  }
  defineRoom('bakery',{
    mood:{shadow:[70,30,30],dark:0.26,light:[255,236,190],bright:0.14},
    draw(now){
      const f=flags();still('one-bakery',bakeryStill);ovenDoor(now);layer(121,rack);
      if(!f.bucket)pail(248,95);else if(f.ovenAnchor)anchor(248,95);
      if(!f.noon)layer(122,()=>{drawPerson('brioche',188,123,{face:1});});
    },
    atmosphere(now){light(32,84,30,'255,240,190',0.12);motes(now,12,150,20,110,80,'#fcd8b4',-0.004);},
  });

  /* ---------- the workshop ---------- */
  function workshopStill(){
    planks(0,0,W,112,WOOD.slice(1,7),5);R(0,0,W,6,'#24100a');for(let i=0;i<6;i++){R(20+i*60,0,8,8,'#4a2412');R(20+i*60,7,8,1,'#945224');}boards(112,150,'#7a401c','#36190e','#ae682e',150,'#603016');
    R(14,40,32,72,'#24100a');R(17,43,26,69,'#a0bcf4');R(17,84,26,14,'#f0ba90');R(17,98,26,14,'#dcc288');R(14,40,32,1,'#945224');
    R(270,34,34,34,'#4a2412');R(273,37,28,28,'#a0bcf4');R(273,52,28,13,'#6cccca');R(286,37,2,28,'#603016');R(273,50,28,2,'#603016');R(268,68,38,3,'#ae682e');for(const x of [276,292]){R(x,62,7,6,'#ae682e');for(let i=0;i<4;i++)leaf(x+1+i*2,57+noise(x+i)*3,'#2e7c32','#15481e','#70b848');}
    R(134,28,92,42,'#4a2412');planks(136,30,88,38,WOOD.slice(3,8),8,true);for(const [x,y] of [[152,37],[178,37],[206,37]]){R(x,y,2,3,'#c4c2ca');}   // the board the cogs hang on, and three nails
    // the bench, and all sorts on it
    R(132,92,118,4,'#ae682e');R(132,92,118,1,'#ecbc70');for(const x of [136,240]){R(x,96,6,24,'#603016');R(x,96,2,24,'#945224');}R(142,100,98,3,'#4a2412');
    R(146,84,14,8,'#36323e');R(143,84,20,2,'#807d88');R(150,82,6,3,'#4a4652');for(let i=0;i<5;i++){R(172+i*6,86,3,6,['#ae2818','#dc9e50','#1c849c','#807d88','#642a8c'][i]);R(172+i*6,82,1,4,'#c4c2ca');}circ(212,87,5,'#dc9e50');circ(212,87,3.6,'#ffffff');line(212,87,211,84,'#24100a');for(let i=0;i<7;i++)R(222+noise(i)*16,90+noise(i*3)*2,2,1,'#dc9e50');
    for(let i=0;i<10;i++)R(256+noise(i)*50,118+noise(i*3)*8,3,1,'#dc9e50');
  }
  defineRoom('workshop',{
    mood:{shadow:[60,30,60],dark:0.3,light:[255,230,180],bright:0.14},
    draw(now){
      const f=flags();still('one-workshop',workshopStill);
      for(const [x,y,r,c,d] of [[66,26,9,'#ffffff','#dc9e50'],[94,22,6,'#efdcae','#ae2818'],[112,40,8,'#cce0fc','#4650d0'],[78,50,6,'#ffffff','#1f6028'],[248,24,8,'#ffffff','#642a8c'],[252,50,6,'#f6da9c','#807d88']])clock(x,y,r,c,d);
      R(99,51,16,26,'#4a2412');planks(100,52,14,24,WOOD.slice(3,8),3);poly('#4a2412',96,53,107,45,118,53);poly('#ae682e',98,52,107,46,116,52);clock(107,61,6);const sw=f.noon?Math.sin(now/250)*4:0;R(106,68,1,6,'#ffcc40');circ(107+sw*0.6,73,1.6,'#ffcc40');   // a cuckoo clock's pendulum hangs still, till noon
      for(const [id,x,y] of [['cogS',153,46],['cogM',179,50],['cogL',207,53]])if(!has(id)&&!(id==='cogM'&&f.cog)&&trying!==id)cog(x,y+Math.round(Math.sin(now/1500+x)*0.4),COGS[id][1],COGS[id][2],Math.sin(now/1500+x)*0.05);
      // Grandfather, in his chair, his nose in his moustache
      layer(120,()=>{const b=Math.sin(now/900)>0?1:0;shadow(82,121,20,0.35);R(66,76,30,40,'#5e100a');R(66,76,30,2,'#d24024');R(66,76,3,40,'#861a10');R(62,94,8,24,'#861a10');R(62,94,8,2,'#d24024');R(92,94,8,24,'#5e100a');R(92,94,8,2,'#ae2818');
        cloth(['#181468','#2c28a0','#4650d0'],3,()=>{});
        R(74,110,6,11,'#36323e');R(83,110,6,11,'#26222e');R(72,120,9,2,'#0c0a14');R(83,120,9,2,'#0c0a14');still('grandpa',()=>{ctx.save();ctx.translate(60,60);cloth(LEAFY,6,()=>poly('#000000',13,34,29,34,33,42,32,53,10,53,9,42),0.6);cloth(LEAFY,3,()=>poly('#000000',10,37,15,36,16,45,22,48,20,51,11,49),0.4);ctx.restore();for(const y of [98,103,108])R(84,y,1,1,'#ffcc40');pixels(79,107,FAIR,'mllm','lLLl');});
        pixels(72,78-b,{w:'#ffffff',g:'#c4c2ca',...FAIR,e:f.noon?'#0c0a14':'#7c4030'},'....mllLLLm.....','..gmmlllLLLLm...','.gwmmlllllLLlg..','.wwmwwwllwwwlwg.','.wwmmeellleellw.','.gwmmlllLLlllw..','..wmpllmLLmlpw..','..gwwwwwwwwwww..','.gwwwwwwwwwwwwg.','..gwwg.RR.gwwg..','...dmllllllm....','....dmmllmm.....');
        if(!f.noon)for(let i=0;i<3;i++){const t=(now/2600+i/3)%1;text('Z',96+t*14,78-t*26,t<0.7?'#ffffff':'#a19ea8');}});
      if(!f.noon)layer(121,()=>drawPerson('tilda',228,124,{face:-1}));
    },
    atmosphere(now){light(287,60,50,'255,244,200',0.14);light(262,96,34,'255,244,200',0.10);light(240,122,34,'255,244,200',0.08);motes(now,14,200,30,110,80,'#efdcae',0.003);},
  });

  /* ---------- up in the clock tower ---------- */
  const AXLE=[147,62];
  function towerStill(){
    stones(0,0,W,114,['#18141f','#2a2018','#3c3024','#524436','#6c5c4a','#887664'],9,1.2);for(const y of [0,96]){R(0,y,W,6,'#4a2412');R(0,y,W,1,'#945224');R(0,y+5,W,1,'#24100a');}boards(114,150,'#603016','#24100a','#945224',160,'#4a2412');
    for(const x of [80,206]){R(x,6,5,90,'#4a4652');R(x,6,1,90,'#a19ea8');}R(80,58,130,4,'#36323e');R(80,58,130,1,'#807d88');
    // the hatch and the top of the ladder
    poly('#0c0a14',12,132,50,132,54,121,17,121);line(17,121,54,121,'#945224');for(const x of [20,46]){R(x,106,2,20,'#7a401c');R(x,106,1,20,'#c8823c');}R(18,106,32,2,'#ae682e');
    // the window, with half the island in it
    R(270,54,36,34,'#24100a');R(273,57,30,28,'#a0bcf4');R(273,72,30,13,'#4650d0');R(273,71,30,2,'#6cccca');for(const [x,h,c] of [[274,6,'#d24024'],[282,9,'#ae2818'],[292,5,'#2c28a0']]){R(x,85-h,8,h,'#efdcae');poly(c,x-1,85-h,x+4,80-h,x+9,85-h);}R(266,88,44,4,'#887664');R(266,88,44,1,'#e4e2e8');
    R(56,3,12,8,'#36323e');circ(62,10,4,'#807d88');circ(62,10,1.6,'#24100a');   // the pulley
  }
  function works(now){
    const f=flags(),p=during('it strikes'),turns=f.noon?now/2400:p!==null?p*5:0,s=trying&&COGS[trying];
    // the back of the big clock face, with the light coming through it
    circ(236,42,21,'#4a2412');circ(236,42,19,'#f6da9c');circ(236,42,17,'#fffbd0');for(let i=0;i<12;i++)R(236+Math.cos(i*Math.PI/6)*14,42+Math.sin(i*Math.PI/6)*14,2,2,'#ae682e');
    {const m=f.noon?0:5-(p===null?0:part(p,0,0.5)*5),a=m/60*Math.PI*2-Math.PI/2;line(236,42,236+Math.cos(a)*13,42+Math.sin(a)*13,'#64492c');line(236,42,236+Math.cos(a/12-Math.PI/2*11/12)*8,42+Math.sin(a/12-Math.PI/2*11/12)*8,'#64492c',2);}
    cog(111,62,27,24,turns,BRASS.slice(0,5));cog(AXLE[0]+29,62,20,18,turns*1.35+0.1);R(196,61,20,2,'#807d88');
    // the axle between them, with nothing on it, or something
    const id=s?trying:f.cog?'cogM':null;if(id)cog(...AXLE,COGS[id][1],COGS[id][2],-turns*3+0.2,BRASS.slice(1));else{circ(...AXLE,5.4,'#24100a');circ(...AXLE,4.4,'#63606c');circ(...AXLE,3,'#c4c2ca');R(AXLE[0]-2,AXLE[1]-2,4,4,'#36323e');R(AXLE[0]-1,AXLE[1]-1,2,2,'#ffffff');}   // a square pin, waiting
    // the pendulum
    const swing=f.noon||p!==null?Math.sin(now/520)*16:during('half a swing')!==null?Math.sin(during('half a swing')*Math.PI*3)*9*(1-during('half a swing')):0;
    line(176,66,176+swing,106,'#a19ea8',2);circ(176+swing,107,6,'#ae682e');circ(175+swing,106,4,'#ffcc40');R(173+swing,103,2,2,'#fffbd0');
    // the rope, its hook, and what hangs on it
    const w=during('weighing'),y0=46,y=f.weight?86+(f.noon?Math.sin(now/520):0):w===null?y0:trying==='anchor'?y0+Math.min(1,w*2.4)*58:trying==='bucket'?y0-Math.sin(w*Math.PI)*22:y0;
    const sway=w===null&&!f.weight?Math.sin(now/1100)*1.6:0;line(61,12,61+sway,y,'#c4a468');line(65,12,66,30+(y-y0)*-0.2,'#a68450');{const h=61+sway;circ(h,y+1,2.4,'#63606c');R(h-1,y,2,2,'#c4c2ca');line(h,y+3,h+3,y+7,'#a19ea8',2);line(h+3,y+7,h,y+11,'#807d88',2);line(h,y+11,h-4,y+9,'#a19ea8',2);line(h-4,y+9,h-4,y+7,'#e4e2e8');}
    if(w!==null&&trying==='anchor')anchor(61,y+25);else if(w!==null&&trying==='bucket')pail(61,y+23);else if(f.weight)pail(61,y+23,true);
  }
  function belfry(now){   // the bell, the hammer, and the owls between them (or not)
    const f=flags(),p=during('it strikes'),hit=p!==null&&p>0.5?Math.abs(Math.sin((p-0.5)*Math.PI*12)):0,k=f.noon?0:hit,tilt=Math.round(k*3);
    const doze=k=>(now+k*2300)%6400<2600?'owl-shut':'owl';
    turned(BRASS,290+tilt,8,40,t=>t<0.1?4:7+t*t*11,3,0.08);R(272+tilt,38,37,3,'#ecbc70');R(272+tilt,40,37,1,'#603016');circ(290+tilt*2,43,2.4,'#603016');R(286,2,9,6,'#4a4652');
    line(240,14,258+k*10,20,'#4a4652',2);R(256+k*12,16,8,7,'#63606c');R(256+k*12,16,8,1,'#c4c2ca');
    if(!f.owls||during('owls move')!==null){const m=during('owls move')??0;for(let i=0;i<16;i++)line(258+noise(i)*12,27+noise(i*2)*4,264+noise(i*3)*12,28+noise(i*5)*4,i%2?'#85653c':'#c4a468');
      for(const [i,x] of [[0,260],[1,270]]){const q=clamp(m*1.4-i*0.3,0,1),u=x+(284+i*5-x)*q,v=29+(74-29)*q-Math.sin(q*Math.PI)*10;drawSprite(q>0?'owl':doze(i),u,v+(q===0&&Math.sin(now/900+i*2)>0.4?1:0),q===0&&i&&now%5000<1700?-1:1);if(q>0&&q<1){const b=Math.floor(now/80)%2;line(u-6,v-8,u-11,v-(b?14:4),'#945224',2);line(u+5,v-8,u+10,v-(b?14:4),'#945224',2);}}}
    if(f.owls){R(277,74,22,2,'#18141f');R(280,76,16,12,'#26222e');R(280,76,3,12,'#4a4652');R(280,77,16,2,'#ae2818');if(during('owls move')===null){const b=now%5200<300?1:0;ctx.save();ctx.beginPath();ctx.rect(270,54,36,20);ctx.clip();drawSprite(doze(0),284,79+b,1);drawSprite(doze(1),292,80,-1);ctx.restore();}}
    speaksAt('owl',274,16);
  }
  defineRoom('tower',{
    mood:{shadow:[40,30,80],dark:0.34,light:[255,232,176],bright:0.14},
    draw(now){still('one-tower',towerStill);works(now);belfry(now);},
    atmosphere(now){light(288,74,44,'255,244,200',0.16);light(236,42,40,'255,236,180',0.12);motes(now,16,190,20,120,90,'#efdcae',0.003);const s=during('it strikes');if(s!==null&&s>0.5)light(290,30,70,'255,240,180',0.3*Math.abs(Math.sin((s-0.5)*Math.PI*12)));},
  });
}
