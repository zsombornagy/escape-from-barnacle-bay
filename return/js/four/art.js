"use strict";

/* ---------- the night market: boats, planks and a great many lanterns ---------- */
{
  const FAIRNIGHT={shadow:[40,16,96],dark:0.36,light:[255,214,150],bright:0.16},GLOWS=['#d24024','#ffcc40','#34aab4','#d474bc','#70b848','#ff8a28'];
  function sky4(now,y1){nightSky(now,y1,['#05041c','#2e1660']);}
  function harbour(now,y0,y1){grad('#1c0e44','#0a0834',y0,y1,true);for(let i=0;i<60;i++){const y=y0+noise(i+3)*(y1-y0),x=(noise(i)*W+Math.sin(now/900+i)*3+W)%W;R(x,y,3+noise(i*3)*7,1,i%3?'#2e1660':GLOWS[i%6]);}}
  function farBoats(seed){for(let i=0;i<9;i++){const x=noise(i+seed)*W,y=78+noise(i*3+seed)*8,w=26+noise(i*5+seed)*16;poly('#0c0a14',x-w/2,y,x+w/2,y,x+w/2-5,y+9,x-w/2+5,y+9);R(x,y-30,1,30,'#0c0a14');poly(['#46207a','#5e100a','#0c405a'][i%3],x+1,y-28,x+14,y-8,x+1,y-8);R(x-7,y-5,3,3,'#ffcc40');}}
  // lanterns on a line that sags from a to b
  function lanterns(now,[ax,ay],[bx,by],n,sag,k=0){let px=ax,py=ay;for(let i=1;i<=24;i++){const t=i/24,x=ax+(bx-ax)*t,y=ay+(by-ay)*t+Math.sin(t*Math.PI)*sag;line(px,py,x,y,'#26222e');px=x;py=y;}
    for(let i=0;i<n;i++){const t=(i+0.5)/n,x=Math.round(ax+(bx-ax)*t+Math.sin(now/1100+i+k)*0.8),y=Math.round(ay+(by-ay)*t+Math.sin(t*Math.PI)*sag),c=GLOWS[(i+k)%6];R(x-1,y,3,1,'#4a2412');oval(x+0.5,y+4.5,4,3.8,c);oval(x,y+4,2.2,2.2,'#fffbd0');R(x-1,y+8,3,1,'#4a2412');}}
  const glowing=(now,list)=>{for(const [x,y,c] of list)light(x,y,34,c,0.17*flicker(now,x));};
  function deck(y0,seed){boards(y0,150,'#64492c','#24100a','#85653c',160,'#453320');R(0,y0-3,W,3,'#24100a');R(0,y0-3,W,1,'#945224');for(const x of [30,110,200,292]){R(x,y0-9,5,10,'#4a2412');R(x,y0-9,1,10,'#945224');for(let i=0;i<3;i++)R(x-1,y0-6+i*2,7,1,'#c4a468');}}

  /* ---------- the great knot ---------- */
  // A thick rope between two places, its strands wound round each other
  function twisted(x0,y0,x1,y1,sag){const n=Math.ceil(Math.abs(x1-x0));for(let i=0;i<=n;i++){const t=i/n,x=Math.round(x0+(x1-x0)*t),y=Math.round(y0+(y1-y0)*t+Math.sin(t*Math.PI)*sag);R(x,y-1,1,6,'#24180e');for(let k=0;k<4;k++)R(x,y+k,1,1,(i+k*2)%7<2?'#64492c':k<1?'#dcc288':k<3?'#c4a468':'#a68450');}}
  function knotPile(){   // every boat's rope ends here
    const P=[];for(let i=0;i<7;i++)P.push([150+noise(i)*70,54+noise(i*3)*52]);
    for(let k=0;k<22;k++){const a=noise(k)*7,r=14+noise(k*3)*22;let px,py;for(let i=0;i<=26;i++){const t=a+i/26*Math.PI*(1.2+noise(k*5)),x=186+Math.cos(t)*r*1.25+(noise(k)-0.5)*20,y=84+Math.sin(t)*r*0.8+(noise(k*7)-0.5)*16;if(i){line(px,py,x,y,'#453320',5);line(px,py-1,x,y-1,k%3?'#a68450':'#c4a468',3);if(i%3===0)R(x,y-1,1,2,'#64492c');}px=x;py=y;}}
    for(let k=0;k<9;k++){let px,py;for(let i=0;i<=20;i++){const t=k*0.7+i/20*Math.PI*1.7,r=5+k*1.5,x=188+Math.cos(t)*r*1.3,y=83+Math.sin(t*(k%2?1:1.4))*r*0.7;if(i){line(px,py,x,y,'#453320',5);line(px,py-1,x,y-1,k%2?'#a68450':'#c4a468',3);}px=x;py=y;}}
    for(const [x,y,sag] of [[-6,58,9],[-6,72,7],[326,56,10],[326,92,8],[60,34,12],[300,30,12]])twisted(186+(x>186?30:-30),84,x,y,sag);
  }
  defineRoom('knot',{
    mood:FAIRNIGHT,
    draw(now){
      const f=flags();sky4(now,74);still('four-far1',()=>farBoats(1));harbour(now,86,116);still('four-far1b',()=>{});
      layer(120,()=>{const b=Math.round(Math.sin(now/900));mirrored(26,103,82,7,'#0a0834',now);if(!f.showDone)twisted(108,85+b,142,92,6);paintDinghy(24,82+b,now,{sunk:2});paintCrab(82,86+b,{left:[0,Math.floor(now/800)%3?0:2],right:[0,0]});
        if(!f.shellT){for(let i=0;i<13;i++){const h=Math.round(8.4*Math.sqrt(1-Math.pow((i-6)/6.8,2)));R(43+i,86+b-h,1,h,i%3===0?'#b050a4':i%3===1?'#eca0d8':'#fcd8b4');}R(47,86+b,5,2,'#d474bc');const g=(now/2500)%1;if(g<0.2)sparkle(52,79+b,now,1);}});
      still('four-deck1',()=>deck(114,2));layer(119,()=>{if(!f.showDone){still('four-knot',knotPile);}else{for(let i=0;i<6;i++){oval(178,112-i*2.4,26-i,6,'#453320');oval(178,111-i*2.4,25-i,5,i%2?'#a68450':'#c4a468');oval(178,111-i*2.4,14,2.6,'#453320');}}
        });
      if(!f.showDone)layer(119.5,()=>{const t=now%5200;if(t<900)for(let i=0;i<5;i++)R(150+noise(i)*70,56+noise(i*3)*46+Math.sin(t/60),4,1,'#efdcae');});   // the knot gives a little creak now and then
      layer(123,()=>drawPerson('bruna',246,122,{face:-1}));
      lanterns(now,[-4,22],[170,16],6,16);lanterns(now,[170,16],[326,24],6,14,3);
    },
    atmosphere(now){glowing(now,[[30,36,'255,120,90'],[90,38,'255,220,130'],[150,30,'130,230,240'],[210,34,'250,160,220'],[280,34,'190,240,140']]);light(246,100,30,'255,214,150',0.10);},
  });

  /* ---------- the stalls ---------- */
  function stall(x,id,n){   // the frame, the awning and the counter
    const c=[['#ae2818','#ffffff'],['#1c849c','#efdcae'],['#642a8c','#ffcc40'],['#2e7c32','#ffffff']][n%4];
    R(x-31,50,3,64,'#4a2412');R(x-31,50,1,64,'#945224');R(x+28,50,3,64,'#4a2412');R(x+28,50,1,64,'#945224');R(x-28,56,56,46,'#0c0a14');planks(x-28,60,56,40,['#0c0a14','#140806','#24100a','#36190e'],n);
    for(let i=0;i<9;i++){const u=x-34+i*7.6;poly(c[i%2],u,38,u+7.6,38,u+8,52,u,52);oval(u+3.8,52,3.8,3,c[i%2]);}R(x-34,37,69,2,'#24100a');R(x-34,37,69,1,'#945224');
  }
  function counter(x,n){planks(x-32,100,64,15,WOOD.slice(2,8),n+4,true);R(x-34,98,68,3,'#c8823c');R(x-34,98,68,1,'#ecbc70');}
  function sign(x,id){const [a,b]=dealOf(id);R(x-23,54,46,19,'#24100a');R(x-22,55,44,17,'#efdcae');R(x-22,55,44,1,'#ffffff');R(x-22,71,44,1,'#a68450');for(const u of [-18,17])line(x+u,54,x+u,51,'#a19ea8');drawIcon(a,x-20,56);drawIcon(b,x+6,56);R(x-5,62,8,2,'#ae2818');for(let i=0;i<4;i++)R(x+3+i,60+i,1,6-i*2,'#ae2818');}
  function stalls(roomId,now){Object.entries(STALLS).filter(([,s])=>s.room===roomId).forEach(([id,s],n)=>{
    still('four-stall-'+id,()=>stall(s.x,id,n));const nod=during('nod '+id),b=nod===null?(Math.sin(now/1300+n*2)>0?1:0):Math.round(Math.sin(nod*Math.PI*2)*2);
    ctx.save();ctx.beginPath();ctx.rect(s.x-28,50,56,50);ctx.clip();const m=SPRITES['mask-'+id];const turn=(now+n*2300)%7400<1500?n%2?2:-2:0;ctx.drawImage(spriteCanvas('mask-'+id),s.x-17+turn,75+b);ctx.restore();void m;
    paintOnce('four-counter-'+id,()=>counter(s.x,n));ctx.drawImage(STILL['four-counter-'+id],0,0);sign(s.x,id);drawIcon(dealOf(id)[1],s.x+12,85);if((now+n*1900)%7600<500)sparkle(s.x+20,87,now,n);
    for(let i=0;i<3;i++)R(s.x-26+i*8,94-i%2*2,6,4+i%2*2,['#7a401c','#1c849c','#8a3a98'][(i+n)%3]);
  });}
  function lane(roomId,seed,now){
    sky4(now,70);still('four-far'+seed,()=>farBoats(seed));harbour(now,84,116);still('four-deck'+seed,()=>deck(114,seed));stalls(roomId,now);
    lanterns(now,[-4,14],[164,10],6,12,seed);lanterns(now,[164,10],[326,12],6,14,seed+2);
  }
  // moths round the lanterns
  function moths(now){for(let i=0;i<6;i++){const x=30+i*52+Math.sin(now/330+i*2.4)*9,y=24+Math.sin(now/270+i*1.7)*6,u=Math.floor(now/90+i)%2;R(x,y,1,1,'#efdcae');R(x-1-u,y-1,1+u,1,'#c4a468');R(x+1,y-1,1+u,1,'#c4a468');}}
  const lamps=[[30,28,'255,220,130'],[86,30,'255,120,90'],[158,16,'250,160,220'],[226,28,'130,230,240'],[290,28,'255,220,130']];
  defineRoom('lane',{mood:FAIRNIGHT,draw(now){lane('lane',2,now);moths(now);if(!flags().buttonT){oval(151,138,6,2,'#24100a');circ(151,134.5,5,'#ae682e');circ(151,134,4.6,'#ffcc40');circ(151,134,3,'#dc9e50');for(const [a,b] of [[149,132],[152,132],[149,135],[152,135]])R(a,b,1,1,'#4a2412');R(148,131,2,1,'#fff290');const g=(now/2200)%1;if(g<0.25)sparkle(154,131,now,2);}},atmosphere(now){glowing(now,lamps);for(const x of [50,122,194,266])light(x,86,30,'255,214,150',0.10);}});
  defineRoom('bridge',{mood:FAIRNIGHT,draw(now){lane('bridge',5,now);moths(now+900);layer(135,()=>drawPerson('moon',158,134,{face:-1}));},atmosphere(now){glowing(now,lamps);for(const x of [50,122,194,266])light(x,86,30,'255,214,150',0.10);if(!flags()['swap-owlm'])flies(now,128,91,9,8);}});
  function flies(now,x,y,n,r){for(let i=0;i<n;i++)if(Math.sin(now/300+i*2)>-0.4)R(x+Math.sin(now/700+i*2.1)*r,y+Math.cos(now/520+i*1.7)*r*0.7,1,1,i%3?'#fff290':'#d4ec84');}

  /* ---------- the theatre ---------- */
  // What's on the stage, seen from the front in a box x,y,w,h: the sea (how high), the moon (how low), the storm.
  let stage={sea:0,moon:0,storm:0,crab:0};
  globalThis.setStage=s=>{Object.assign(stage,s);};
  const rope=name=>during('rope '+name);
  function play(now,x,y,w,h){
    const f=flags(),lit=f.lampOn,sea=rope('blue')!==null?(stage.sea?rope('blue'):1-rope('blue')):stage.sea,fall=rope('yellow')!==null?(stage.moon?rope('yellow'):1-rope('yellow')):stage.moon,storm=stage.storm,up=stage.crab?during('the crab lifts the moon')??1:0;
    ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
    for(let i=0;i<h;i++)R(x,y+i,w,1,!lit?'#0c0a14':storm?(i%4<2?'#26222e':'#18141f'):i<h*0.4?'#181468':'#2c28a0');if(lit)for(let i=0;i<14;i++)R(x+noise(i)*w,y+noise(i*3)*h*0.5,1,1,'#ffe45c');
    const top=y+h-8-sea*18,mx=x+w*0.62,my0=y+14,my=my0+(top+4-my0)*fall*(1-up);
    if(f.moonOn){line(mx,y,mx,my-7,'#807d88');circ(mx,my,8,lit?'#cce0fc':'#36323e');circ(mx-1,my-1,6.4,lit?'#ffffff':'#4a4652');}
    if(up>0){const cy=my+16;paintCrab(mx,cy,{left:[2,3],right:[-2,3]});}
    if(storm){for(const [a,b] of [[0.2,10],[0.45,7],[0.75,11]])foliage(x+w*a+Math.sin(now/300)*2,y+b,15,7,['#0c0a14','#26222e','#4a4652','#63606c'],a*30);if(now%1700<140){const u=x+w*0.35;line(u,y+14,u+5,y+24,'#ffffff',2);line(u+5,y+24,u-1,y+26,'#ffffff');line(u-1,y+26,u+6,y+h-14,'#ffffff',2);}for(let i=0;i<24;i++)line(x+(noise(i)*w+now*0.06)%w,y+(noise(i*3)*h+now*0.16)%h,x+(noise(i)*w+now*0.06)%w-2,y+(noise(i*3)*h+now*0.16)%h+4,'#7894ec');}
    // the fisherman in his little boat, on cut-out waves
    const bx=x+w*0.28,by=top-1+Math.sin(now/400)*(storm?2.4:1);poly(lit?'#ae682e':'#26222e',bx-11,by-4,bx+11,by-4,bx+7,by+3,bx-7,by+3);R(bx-2,by-14,5,10,lit?'#d24024':'#36323e');R(bx-2,by-18,5,5,lit?'#fcd8b4':'#4a4652');R(bx-3,by-20,7,2,lit?'#ffcc40':'#4a4652');
    for(let row=0;row<3;row++){const yy=top+row*7,s=Math.sin(now/500+row*2)*3;for(let u=-8;u<w+8;u+=8){oval(x+u+s+row*4,yy+4,5,4,lit?['#4650d0','#3838bc','#2c28a0'][row]:'#18141f');}R(x,yy+5,w,8,lit?['#4650d0','#3838bc','#2c28a0'][row]:'#18141f');}
    ctx.restore();
  }
  function curtains(x,y,w,h,k){for(const s of [0,1])for(let i=0;i<w/2*k;i++){const u=s?x+w-1-i:x+i,v=Math.sin(i/2.2+Math.sin(performance.now()/1500+i/14)*0.5);R(u,y,1,h,v>0.4?'#d24024':v>-0.4?'#ae2818':'#5e100a');}}
  function theatreStill(){
    // the boat it stands on, and the front of the stage
    poly('#24100a',56,96,252,96,240,116,70,116);R(56,94,196,3,'#945224');for(let i=0;i<9;i++)R(66+i*20,100,14,9,i%2?'#5e100a':'#36190e');
    R(74,20,162,76,'#5e100a');for(let i=0;i<20;i++)R(74+i*8,20,4,76,'#861a10');R(92,34,126,56,'#0c0a14');
    for(const x of [82,226]){turned(BRASS,x,24,94,t=>t<0.08||t>0.92?7:4.6,x,0.06);}
    poly('#dc9e50',66,22,155,2,244,22);poly('#861a10',80,20,155,5,230,20);circ(155,13,5,'#ffcc40');R(152,11,2,2,'#24100a');R(157,11,2,2,'#24100a');R(153,15,5,1,'#24100a');R(74,20,162,3,'#ecbc70');R(88,88,134,5,'#ae682e');R(88,88,134,1,'#ecbc70');
  }
  const PICS=[[262,46],[284,46],[262,68],[284,68]];
  function poster(){R(256,38,54,58,'#24100a');R(257,39,52,56,'#efdcae');mottle(257,39,52,50,12,'#dcc288',4);
    for(const [i,[x,y]] of PICS.entries()){if(i===3){poly('#24100a',x-2,y-2,x+22,y-2,x+25,y+27,x+8,y+27,x+2,y+12);poly('#efdcae',x-2,y-2,x+3,y-2,x-1,y+9);continue;}R(x,y,20,20,'#181468');text(String.fromCharCode(73).repeat(i+1),x+10,y+27,'#ae2818');
      if(i===0){for(let u=0;u<20;u+=5)oval(x+u+2,y+13,3,2.4,'#5a6ee0');R(x,y+13,20,7,'#4650d0');circ(x+14,y+5,3,'#ffffff');}if(i===1){R(x,y+15,20,5,'#4650d0');circ(x+11,y+13,4,'#ffffff');for(let u=0;u<3;u++)R(x+9+u*2,y+2,1,5,'#a0bcf4');}if(i===2){R(x,y,20,20,'#26222e');oval(x+6,y+4,5,3,'#807d88');oval(x+14,y+5,5,3,'#63606c');line(x+11,y+7,x+8,y+12,'#ffe45c',2);line(x+8,y+12,x+12,y+18,'#ffe45c',2);}}}
  defineRoom('theatre',{
    mood:FAIRNIGHT,
    draw(now){
      const f=flags();sky4(now,80);still('four-far9',()=>farBoats(9));harbour(now,86,118);still('four-theatre',theatreStill);play(now,92,34,126,54);
      const c=during('curtain')!==null?(trying==='open'?1-during('curtain')*0.86:0.14+during('curtain')*0.86):f.showing||f.showDone?0.14:0.5;curtains(92,34,126,54,c);
      if(f.lampOn){for(let i=0;i<7;i++){R(98+i*18,90,7,3,'#dc9e50');R(100+i*18,88,3,3,'#fff290');}}
      still('four-deck9',()=>{for(const x of [262,304]){R(x,94,4,24,'#4a2412');R(x,94,1,24,'#945224');}deck(116,9);});still('four-poster',poster);
      still('four-steps',()=>{for(let i=0;i<4;i++){const x=234+i*0,w=9+i*6,y=98+i*6;R(x,y,w,6,'#36190e');R(x,y,w,2,'#c8823c');R(x,y,w,1,'#ecbc70');R(x+w-1,y,1,6,'#24100a');}for(const [x,y] of [[242,82],[258,100]]){R(x,y,2,20,'#4a2412');R(x,y,1,20,'#c8823c');}line(242,82,259,100,'#c8823c',2);});
      R(241,76,5,6,'#24100a');flame(243,81,5,now,4);   // with a lamp at the top of them
      if(!f.showing)layer(125,()=>drawPerson('fitz',52,126,{face:1}));else speaksAt('fitz',155,22);
      if(trying==='cheer'){speaksAt('bruna',120,112);speaksAt('moon',196,112);}
      if(f.showing||trying==='cheer')for(const [i,[x,id]] of [[100,'cat'],[126,'frog'],[152,'star'],[178,'fox'],[204,'bird'],[228,'sun']].entries())layer(146,()=>{const b=trying==='cheer'?Math.abs(Math.sin(now/130+i))*4:Math.sin(now/900+i)>0?1:0;Screen.unlit(()=>ctx.drawImage(spriteCanvas('mask-'+id),x-14,120-b));});
    },
    atmosphere(now){if(flags().lampOn)light(155,66,70,'255,236,150',0.16*flicker(now,2));light(283,60,34,'255,214,150',0.14);light(52,96,30,'255,214,150',0.10);light(243,84,26,'255,200,110',0.2*flicker(now,4));},
  });

  /* ---------- behind the stage ---------- */
  const ROPES={blue:[94,'#4650d0','#7894ec'],yellow:[126,'#dc9e50','#ffe45c'],red:[158,'#ae2818','#ec6630']};
  defineRoom('backstage',{
    mood:{shadow:[50,16,80],dark:0.36,light:[255,220,160],bright:0.14},
    draw(now){
      const f=flags();still('four-back',()=>{planks(0,0,W,114,WOOD.slice(0,5),3);for(let i=0;i<7;i++)R(0,8+i*14,W,1,'#140806');for(const x of [70,182,300]){R(x,0,6,114,'#36190e');R(x,0,1,114,'#7a401c');}R(70,16,118,5,'#4a2412');R(70,16,118,1,'#945224');
        // the back of the scenery: bare frames and paper, and a chink of the stage
        R(196,20,96,82,'#24100a');for(let i=0;i<5;i++)line(196+i*24,102,220+i*18,20,'#4a2412',2);R(196,20,96,2,'#7a401c');R(196,100,96,3,'#7a401c');
        R(14,22,56,2,'#603016');R(14,22,56,1,'#ae682e');   // a rail for the spare puppets
        boards(114,150,'#4a2412','#140806','#7a401c',150,'#36190e');R(20,96,44,22,'#603016');planks(21,97,42,20,WOOD.slice(2,7),6,true);R(20,96,44,2,'#dc9e50');R(38,104,7,5,'#ffcc40');});
      for(const [k,[x0,ramp]] of [[23,ROSE],[41,LEAFY],[59,['#64492c','#ae682e','#dc9e50','#ffcc40','#ffe45c']]].entries()){const s=Math.sin(now/1100+k*1.3),x=Math.round(x0+s),u=Math.round(x0+s*1.8);line(x0,24,x,29,'#c4c2ca');
        R(x-3,30,7,7,'#fcd8b4');R(x-3,30,1,7,'#de9a70');R(x-4,28,9,3,ramp[0]);R(x-2,27,5,2,ramp[3]);R(x-1,33,1,1,'#0c0a14');R(x+2,33,1,1,'#0c0a14');R(x,35,2,1,'#ae2818');R(x+3,34,1,1,'#d24024');
        for(let v=0;v<17;v++){const w=4+v*0.22,m=x+(u-x)*v/17;for(let i=Math.round(m-w);i<=m+w;i++)R(i,37+v,1,1,ramp[clamp(Math.round(3.4-(i-m+w)/(2*w)*3),0,4)]);}line(x-4,39,x-7,47,ramp[2],2);line(x+4,39,u+7,47,ramp[1],2);R(x-7,48,2,2,'#fcd8b4');R(u+7,48,2,2,'#fcd8b4');}
      play(now,204,28,80,66);
      for(const [name,[x,c,d]] of Object.entries(ROPES)){const p=rope(name),pull=p===null?0:Math.sin(p*Math.PI)*16,on=stage[{blue:'sea',yellow:'moon',red:'storm'}[name]]?6:0;for(let y=18;y<92+pull+on;y++)R(x,y,3,1,y%4<2?c:d);R(x-2,90+pull+on,7,5,c);R(x-2,90+pull+on,7,1,d);R(x-1,95+pull+on,1,6,d);R(x+1,95+pull+on,1,7,c);R(x+3,95+pull+on,1,6,d);circ(x+1,17,3,'#63606c');}
      if(f.drumOn)layer(117,()=>{turned(['#5e100a','#861a10','#ae2818','#d24024','#ec6630'],172,100,117,()=>9,2,0.05);oval(172,100,9,2.6,'#efdcae');for(let i=0;i<4;i++)line(164+i*5,102,166+i*5,116,'#ffcc40');});
      if(!stage.crab)layer(118,()=>paintCrab(42,97,{left:[0,Math.floor(now/600)%3?0:3],right:[0,Math.floor(now/600)%3?0:3]}));
      if(f.showing)layer(121,()=>drawPerson('fitz',236,124,{face:-1}));
    },
    atmosphere(now){if(flags().lampOn)light(244,60,60,'255,236,150',0.2*flicker(now,2));light(126,60,60,'255,214,150',0.12);},
  });
}
