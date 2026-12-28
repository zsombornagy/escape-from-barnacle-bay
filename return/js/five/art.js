"use strict";

/* ---------- Salt Rock: white, flat and quiet, early in the morning ---------- */
{
  const PALE={shadow:[60,60,130],dark:0.24,light:[255,240,236],bright:0.12},SALT=['#7894ec','#a0bcf4','#cce0fc','#e4e2e8','#ffffff'];
  function dawnSky(now,y1){const m=Math.round(y1*0.55);grad('#a0bcf4','#cce0fc',0,m,true);grad('#cce0fc','#fcd8b4',m,y1,true);circ(60,y1-14,9,'#fff290');circ(60,y1-14,7,'#ffffff');
    paintFog('five-clouds',(x,y)=>y>y1-4||y<8?0:Math.max(0,wisps(x,y,80,6,41)*2.6-1.7),['#d474bc','#eca0d8','#fcd8b4','#ffffff'],6);driftFog('five-clouds',now*0.0014);}
  function flat(y0,seed){for(let y=y0;y<150;y++)for(let x=0;x<W;x++){const v=3.2+(smoothNoise(x/30,y/6,seed)-0.5)*2.4-(Math.abs(Math.sin(x/19+Math.floor(y/9)*1.7+y*0.13))<0.05?1.6:0);R(x,y,1,1,SALT[clamp(Math.floor(v+fogDither(x,y)-0.4),0,4)]);}
    for(let i=0;i<12;i++){const x=noise(i+seed)*W,y=y0+10+noise(i*3+seed)*26;R(x,y,3,2,'#ffffff');R(x,y+2,4,1,'#7894ec');}}
  // a pillar of salt: facets, white on the left and blue on the right
  function pillar(x,y0,y1,r,seed){shaded(['#4650d0','#5a6ee0','#7894ec','#a0bcf4','#cce0fc','#ffffff','#ffffff'],Math.floor(x-r-4),y0,Math.ceil(r*2)+8,y1-y0,(u,v)=>{const t=(v-y0)/(y1-y0),w=r*(0.55+0.45*Math.pow(t,0.7))+Math.sin(v/5+seed)*1.6;if(Math.abs(u-x)>w||v<y0+Math.abs(u-x)*0.6)return null;const f=Math.floor(((u-x)/w+1)*2.5+noise(Math.floor(v/11)+seed)*0.8);return clamp(1.02-f*0.2+(noise(Math.floor(u/3)*3+Math.floor(v/4)*7+seed)-0.5)*0.16,0,1);});}
  const thickFog=(now,k)=>{fogRow('five-fog-a',82,14,['#ffffff','#e4e2e8','#c4c2ca'],9);driftFog('five-fog-a',now*0.0015*k);};

  /* ---------- the shore ---------- */
  const oars=(x,y)=>{for(const d of [0,5]){line(x+d,y,x+d+5,y-50,'#c8823c',2);R(x+d+3,y-60,5,12,'#ae682e');R(x+d+3,y-60,2,12,'#ecbc70');}};
  defineRoom('salt',{
    mood:PALE,
    draw(now){
      const f=flags();dawnSky(now,80);grad('#a0bcf4','#6cccca',80,120,true);for(let i=0;i<34;i++){const y=82+noise(i)*32;R((noise(i*3)*W+now*0.003+W)%W,y,3+noise(i)*8,1,i%3?'#cce0fc':'#ffffff');}
      thickFog(now,1);const b=Math.round(Math.sin(now/900));mirrored(24,108,70,7,'#34aab4',now);paintDinghy(16,88+b,now,{sunk:3});paintCrab(52,93+b,{left:[0,Math.floor(now/900)%3?0:2],right:[0,0]});
      still('five-shore',()=>{for(let y=108;y<150;y++)for(let x=0;x<W;x++){const e=117-Math.max(0,x-70)*0.05+Math.sin(x/13)*1.6;if(y<e)continue;const v=3.2+(smoothNoise(x/30,y/6,3)-0.5)*2.4-(y<e+2?-1:0)-(Math.abs(Math.sin(x/19+Math.floor(y/9)*1.7+y*0.13))<0.05?1.6:0);R(x,y,1,1,SALT[clamp(Math.floor(v+fogDither(x,y)-0.4),0,4)]);}for(const [x,a,r,s] of [[288,54,12,2],[306,70,14,5],[264,82,8,8]])pillar(x,a,114,r,s);});
      for(let x=0;x<200;x++){const e=117-Math.max(0,x-70)*0.05+Math.sin(x/13)*1.6-1.5+Math.sin(now/1100+x/40)*1.6;R(x,e,1,1,'#ffffff');if((x+Math.floor(now/500))%9<4)R(x,e-2,1,1,'#b0ece4');}   // small waves, coming in
      layer(121,()=>{shadow(214,121,17,0.3);paintOnce('five-pillar',()=>pillar(214,38,122,15,4));ctx.drawImage(STILL['five-pillar'],0,0);if(f.lumpT){poly('#7894ec',201,88,212,84,210,98,203,100);line(201,88,212,84,'#ffffff');}});
      // the pickaxe, up to its neck in salt
      if(!f.pickT)layer(130,()=>{const melt=f.pickFree?1:during('the salt melts')??0;if(melt<1){boulder(158,126,13*(1-melt*0.8),9*(1-melt*0.8),SALT,3);}else oval(158,130,12,2.4,'#a0bcf4');if(melt<1){line(160,122,172,94,'#603016',3);line(160,122,172,94,'#c8823c');}else{line(148,130,174,126,'#603016',3);line(148,129,174,125,'#c8823c');poly('#807d88',172,118,180,126,176,136,175,126);line(172,118,180,126,'#e4e2e8');}
        const s=during('the salt melts');if(s!==null)for(let i=0;i<8;i++){const p=(s*3+i/8)%1;oval(150+i*2.4,122-p*24,2+p*3,1+p*2,'#ffffff');}});
      layer(127,()=>{drawPerson('pearl',250,126,{face:-1});if(!f.bowSeen)oars(262,126);else{R(262,114,20,13,'#7a401c');R(262,114,20,1,'#dc9e50');R(262,114,2,13,'#945224');R(270,111,5,3,'#4a2412');R(271,118,3,2,'#ffcc40');}});
      if(f.bowSeen){ctx.save();line(44,92+b,86,86+b,'#c8823c',2);R(84,83+b,9,4,'#ae682e');ctx.restore();}
    },
    atmosphere(now){light(60,66,80,'255,240,220',0.10);for(let i=0;i<7;i++)if(Math.sin(now/500+i*4)>0.7)sparkle(140+noise(i)*170,112+noise(i*3)*30,now,i);},
  });

  /* ---------- the mill ---------- */
  function millStill(){
    flat(112,13);for(const [x,a,r,s] of [[14,72,11,3],[34,86,9,6]])pillar(x,a,116,r,s);
    turned(['#7894ec','#a0bcf4','#c4c2ca','#e4e2e8','#ffffff'],220,40,120,t=>18+t*13,3,0.1);for(let i=0;i<14;i++)R(200+noise(i)*42,50+noise(i*3)*64,4,1,'#a0bcf4');shaded(TILES,194,20,54,22,(x,y)=>{const t=(y-20)/22;return Math.abs(x-220)>t*24?null:0.9-Math.abs((x-220)/26+0.3)*0.7;});
    R(212,92,17,28,'#4a2412');planks(213,93,15,27,['#0c405a','#12607c','#1c849c','#34aab4','#6cccca'],3);R(225,106,2,2,'#ffcc40');
    // the funnel on the left, and the spout under it
    poly('#807d88',168,72,196,72,188,86,178,86);poly('#c4c2ca',168,72,176,72,181,86,178,86);R(166,70,32,3,'#a19ea8');R(166,70,32,1,'#ffffff');R(178,86,11,14,'#63606c');R(178,86,3,14,'#c4c2ca');R(176,99,15,3,'#4a4652');
    // the line for the washing
    R(64,66,3,54,'#7a401c');R(64,66,1,54,'#c8823c');R(142,66,3,54,'#7a401c');R(142,66,1,54,'#c8823c');line(66,70,142,70,'#e4e2e8');
  }
  function sheet(x,y,w,h,now,k){for(let u=0;u<w;u++){const s=Math.sin(now/500+u/6+k)*u/w*3;for(let v=0;v<h;v++)R(x+u+(v/h)*Math.sin(now/700+k)*2,y+v+s*(v/h),1,1,u%9<2?'#c4c2ca':v>h-3?'#e4e2e8':'#ffffff');R(x+u,y+3,1,1,'#7894ec');}}
  defineRoom('mill',{
    mood:PALE,
    draw(now){
      const f=flags(),run=during('the mill turns'),turning=run!==null||f.milling;dawnSky(now,112);thickFog(now,0.8);still('five-mill',millStill);
      for(const [i,x] of [[0,72],[1,108]])if(i===0||!f.sheetT)sheet(x,71,28,34,now,i*2);
      // four sails: three with cloth on them
      const a=(run===null?0:run*run*(9)) +0.5+(run===null&&!f.saltT?Math.sin(now/1700)*(f.sailOn?0.09:0.03):0)+(f.saltT&&run===null?now/1500:0);
      for(let i=0;i<4;i++){const t=a+i*Math.PI/2,c=Math.cos(t),s=Math.sin(t),X=(p,q)=>220+c*p-s*q,Y=(p,q)=>44+s*p+c*q,cloth_=i!==2||f.sailOn;
        if(cloth_)poly(i===2?'#ffffff':'#e4e2e8',X(9,2),Y(9,2),X(40,2),Y(40,2),X(40,13),Y(40,13),X(9,11),Y(9,11));line(X(0,0),Y(0,0),X(42,0),Y(42,0),'#603016',3);line(X(10,12),Y(10,12),X(40,13),Y(40,13),'#945224');for(let k=10;k<42;k+=8)line(X(k,1),Y(k,1),X(k,13),Y(k,13),cloth_?'#a19ea8':'#945224');}
      circ(220,44,4,'#dc9e50');circ(219,43,2,'#fff290');
      if(f.lumpIn&&!f.saltT){poly('#cce0fc',174,72,180,62,188,64,191,72);line(174,72,180,62,'#ffffff');}
      if(run!==null&&run>0.4)for(let y=102;y<116;y++)R(182+Math.sin(y+now/50),y,3,1,y%2?'#ffffff':'#cce0fc');
      if(f.jarOn&&!f.saltT)layer(121,()=>{R(177,112,13,3,'#ae682e');R(178,115,11,11,'#7894ec');R(179,115,3,11,'#cce0fc');const h=run===null?0:Math.round(part(run,0.4,1)*10);R(179,126-h,9,h,'#ffffff');});
      // the brake
      layer(120,()=>{R(252,98,6,22,'#4a4652');R(252,98,2,22,'#a19ea8');const d=f.saltT||run!==null?0.7:-0.5;line(255,100,255+Math.sin(d)*22,100-Math.cos(d)*22,'#603016',2);circ(255+Math.sin(d)*23,100-Math.cos(d)*23,3,'#d24024');});
    },
    atmosphere(now){light(60,98,90,'255,240,220',0.10);for(let i=0;i<12;i++){const x=(noise(i)*W+now*(0.02+noise(i+5)*0.02))%W;R(x,70+noise(i*3)*66+Math.sin(now/600+i)*3,2,1,'#ffffff');}for(let i=0;i<5;i++)if(Math.sin(now/500+i*4)>0.7)sparkle(20+noise(i)*280,122+noise(i*3)*20,now,i);},
  });

  /* ---------- the hut ---------- */
  function hutStill(){
    planks(0,0,W,112,['#0c405a','#12607c','#1c849c','#34aab4','#6cccca','#b0ece4'],7);R(0,0,W,6,'#0c405a');for(let i=0;i<7;i++){R(20+i*48,0,6,10,'#603016');R(20+i*48,0,1,10,'#c8823c');}boards(112,150,'#c4a468','#64492c','#efdcae',160,'#a68450');
    R(14,40,32,72,'#603016');R(17,43,26,69,'#fcd8b4');R(17,43,26,22,'#a0bcf4');R(17,92,26,20,'#e4e2e8');R(14,40,32,1,'#dc9e50');
    // the window with her lamp in it, and nothing but fog outside
    R(128,30,54,40,'#603016');R(131,33,48,34,'#e4e2e8');R(154,33,2,34,'#7a401c');R(131,49,48,2,'#7a401c');R(124,70,62,4,'#ae682e');R(124,70,62,1,'#ecbc70');
    // on the wall: a drawing a child has made
    R(60,30,50,40,'#7a401c');R(62,32,46,36,'#efdcae');R(62,60,46,8,'#7894ec');circ(100,38,3,'#ffcc40');
    // the stove, and its pipe
    R(236,60,46,54,'#26222e');R(236,60,46,2,'#63606c');R(238,62,3,50,'#4a4652');R(246,84,26,18,'#0c0a14');R(262,4,8,56,'#26222e');R(262,4,2,56,'#4a4652');for(const x of [240,274])R(x,114,5,5,'#0c0a14');
    // a small table with bottles, each with a letter in it
    R(76,96,48,3,'#ae682e');R(76,96,48,1,'#ecbc70');R(80,99,3,20,'#603016');R(117,99,3,20,'#603016');for(let i=0;i<5;i++){const x=80+i*8;R(x,85,5,11,'#2e7c32');R(x,85,1,11,'#a4d458');R(x+1,81,3,4,'#1f6028');R(x+1,80,3,1,'#dc9e50');R(x+2,87,2,7,'#efdcae');}
  }
  function drawing(){   // Wilf at six, by Wilf at six: a very big hat, a very big smile, and shoes with enormous bows
    circ(84,43,5,'#de9a70');R(79,36,11,3,'#4650d0');circ(84,35,2,'#d24024');R(82,42,1,2,'#0c0a14');R(86,42,1,2,'#0c0a14');R(82,46,5,1,'#ae2818');R(81,45,1,1,'#ae2818');R(87,45,1,1,'#ae2818');R(81,48,7,8,'#ffffff');for(const y of [49,52,55])R(81,y,7,1,'#4650d0');line(80,49,75,46,'#4650d0',2);line(88,49,93,46,'#4650d0',2);R(82,56,2,4,'#603016');R(85,56,2,4,'#603016');
    for(const x of [79,89]){circ(x-3,61,2.6,'#d24024');circ(x+3,61,2.6,'#d24024');circ(x-3,61,1,'#efdcae');circ(x+3,61,1,'#efdcae');R(x-1,60,2,3,'#ae2818');line(x,63,x-3,66,'#d24024');line(x,63,x+3,66,'#d24024');}}
  defineRoom('hut',{
    mood:{shadow:[40,40,110],dark:0.26,light:[255,236,200],bright:0.14},
    draw(now){
      const f=flags();still('five-hut',()=>{hutStill();drawing();});
      ctx.save();ctx.beginPath();ctx.rect(131,33,48,34);ctx.clip();fogRow('five-fog-w',62,12,['#ffffff','#e4e2e8','#c4c2ca'],3);driftFog('five-fog-w',now*0.004);R(154,33,2,34,'#7a401c');R(131,49,48,2,'#7a401c');ctx.restore();
      lampOn(142,60,now);
      R(247,99,24,3,'#5e100a');for(let i=0;i<7;i++){const k=Math.floor(now/130+i*1.9)%3,h=[9,12,7][k]-Math.abs(i-3);for(let v=0;v<h;v++){const t=v/h,w=Math.max(1,Math.round((1-t)*4.4));R(250+i*3-w/2+(k-1)*t*1.4,101-v,w,1,t<0.25?'#fff290':t<0.5?'#ffcc40':t<0.78?'#ff8a28':'#d24024');}}R(249,101,20,2,'#4a2412');for(let x=248;x<272;x+=5)R(x,84,1,18,'#18141f');   // behind its bars
      if(!f.kettleT5){const j=Math.floor(now/90)%7===0?1:0;line(260,54-j,268,46-j,'#0a0834',4);oval(252,52-j,10,8.4,'#0a0834');oval(252,51.6-j,9,7.4,'#2c28a0');oval(251,51-j,7.6,6,'#4650d0');R(245,48-j,2,6,'#a0bcf4');R(247,46-j,3,1,'#cce0fc');line(261,53-j,268,46-j,'#4650d0',2);R(248,43-j,8,2,'#2c28a0');R(250,41-j,4,2,'#ffcc40');for(let i=0;i<=10;i++)R(244+i*1.6,44-j-Math.sin(i/10*Math.PI)*8,2,1,'#0a0834');steam(271,44,24,now,1);steam(272,42,18,now,2,'#e4e2e8');}
      layer(119,()=>{R(192,104,30,3,'#ae682e');R(194,107,3,12,'#603016');R(217,107,3,12,'#603016');R(192,84,3,20,'#945224');cloth(['#642a8c','#8a3a98','#b050a4'],2,()=>{});R(195,101,25,3,'#8a3a98');});
    },
    atmosphere(now){light(142,64,44,'255,214,130',0.2*flicker(now,1));light(258,94,40,'255,160,80',0.2*flicker(now,3));light(30,88,30,'255,240,220',0.10);},
  });

  /* ---------- the fog, on the way home ---------- */
  defineRoom('fog',{
    mood:{shadow:[50,60,90],dark:0.2,light:[236,240,255],bright:0.1},
    draw(now){
      const f=flags(),n=f.fogStep||0,dark=n===2||during('they fly ahead')!==null;
      if(dark){grad('#18141f','#26222e',0,70,true);grad('#26222e','#0a0834',70,150,true);}else{grad('#a19ea8','#e4e2e8',0,70,true);grad('#c4c2ca','#7894ec',70,150,true);}
      for(let i=0;i<26;i++){const y=88+noise(i)*58;R((noise(i*3)*W+now*0.005+W)%W,y,6+(y-88)*0.3,1,dark?'#2c28a0':i%2?'#a0bcf4':'#e4e2e8');}
      const k=dark?'d':'l',c1=dark?['#4a4652','#36323e','#26222e']:['#ffffff','#e4e2e8','#c4c2ca'];fogRow('home-a'+k,76,16,c1,5);driftFog('home-a'+k,now*0.004);
      // rocks, only a shade darker than the fog, on the right; and past the fireflies, the way between them
      if(during('an echo')!==null||n===1)for(const [x,h] of [[286,30],[304,44],[268,18]])poly(dark?'#0c0a14':'#807d88',x-12,104,x-3,104-h,x+4,104-h*0.8,x+13,104);
      const g=during('they fly ahead');if(g!==null)for(const [x,h] of [[40,46],[64,30],[252,40],[280,52]])poly('#0c0a14',x-14,106,x-3,106-h,x+5,106-h*0.8,x+15,106);
      const b=Math.round(Math.sin(now/800)*1.5),x=108,y=92+b;
      ctx.save();ctx.beginPath();ctx.rect(0,0,W,y+6);ctx.clip();drawPerson('pearl',x+68,y+30,{face:-1});ctx.restore();
      paintDinghy(x,y,now,{sunk:5,rower:{face:1,rowing:trying==='rowing'}});R(x-4,y+17,96,2,dark?'#4a4652':'#e4e2e8');paintCrab(x+6,y+5,{left:[0,Math.floor(now/700)%3?0:2],right:[0,0]});
      const e=during('an echo');if(e!==null){text('TING',168,56,'#181468');for(let i=1;i<4;i++){const p=clamp(e*3-i*0.5,0,1);if(p>0&&p<1)text('TING',190+i*26,58+i*5,'#2c28a0');}}
      if(g!==null)for(let i=0;i<26;i++){const p=clamp(g*1.6-i*0.022,0,1),u=150+(166-150)*p+Math.sin(p*9+i*2)*(18-10*p),v=84-p*30+Math.cos(p*7+i)*8;R(u,v,2,2,i%3?'#fff290':'#ffffff');}
      if(n===3||n>3)for(let i=0;i<4;i++){const p=(now/4000+i/4)%1;for(let u=0;u<14;u++)R(330-p*220+u,70+i*7+Math.sin(u/3+now/300+i)*2,1,1,'#efdcae');}
      const f2='home-b'+k;fogRow(f2,148,12,dark?['#63606c','#4a4652','#36323e','#26222e']:['#ffffff','#e4e2e8','#c4c2ca','#a19ea8'],31);driftFog(f2,now*0.008);
    },
    atmosphere(now){const g=during('they fly ahead');if(g!==null)light(160,64,70,'255,240,150',0.36);},
  });

  /* ---------- home ---------- */
  const HOMECOMING=[['pearl',64,137,1],['sailor',86,133,-1],['hardtack',156,129,-1],['molly',181,131,-1],['barnaby',205,129,-1],['quibble',228,131,-1],['grimsby',251,129,-1],['pruitt',275,131,-1]];
  const {draw:beachBefore}=ROOMS.beach;
  defineRoom('beach',{draw(now){
    if(!state||!flags().home)return beachBefore(now);
    ROOMS.beach.plain(now);layer(131,()=>paintPot(now));
    for(const [i,[who,x,y,face]] of HOMECOMING.entries())layer(y,()=>{const hop_=trying==='cheer'?Math.abs(Math.sin(now/140+i))*3:0;drawPerson(who,x,y,{face,lift:hop_,unlit:true,sprite:who==='barnaby'?'barnaby-booted':undefined});
      if(flags().bowls&&who!=='pearl'){const by=y-(trying==='taste'?34:26)-hop_;Screen.unlit(()=>paintBowl(x+10*face,by));}});
    layer(143,()=>{paintCrab(126,144,{left:[2,flags().bowls?3:0],right:[-2,flags().bowls?3:0]});if(flags().bowls)halfCoconut(126,127);});
  }});
}
