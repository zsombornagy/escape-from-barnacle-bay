"use strict";

/* ---------- under the tomb: a crypt that somebody has laid out as a kitchen ---------- */
{
  const WALL=['#05041c','#0a0834','#100e4e','#181468','#221c84','#2c28a0','#3838bc'];
  const COPPER=['#4a2412','#7a401c','#ae682e','#dc9e50','#ecbc70'],PEWTER=GREY.slice(3,9);
  // a pan hanging by its handle from the rail at x,y: r how big, and its colours
  function pan(x,y,r,cols){R(x,y,1,6,cols[1]);R(x-1,y-1,3,2,cols[2]);shaded(cols,Math.round(x-r),y+5,Math.round(r*2)+1,Math.round(r*2)+1,(px,py)=>{const dx=(px+0.5-x-0.5)/r,dy=(py+0.5-(y+5+r))/r,d=Math.hypot(dx,dy);return d>1?null:d>0.78?0.62-(dx+dy)*0.4:0.42+(dx+dy)*0.25;});}
  // a skull in the wall; one of them has kept his hat
  function skull(x,y,hat){R(x,y,7,5,'#a19ea8');R(x,y,5,1,'#c4c2ca');R(x+1,y+5,5,2,'#807d88');R(x+1,y+2,2,2,'#05041c');R(x+4,y+2,2,2,'#05041c');for(const u of [2,4])R(x+u,y+6,1,1,'#26222e');if(hat){R(x,y-2,7,2,'#a0bcf4');circ(x+1.5,y-4,2.4,'#a0bcf4');circ(x+5,y-4,2.4,'#7894ec');R(x+2,y-6,3,2,'#cce0fc');}}
  function web(x,y,dx,dy,r){for(let i=0;i<4;i++){const a=i/3*Math.PI/2;line(x,y,x+dx*Math.cos(a)*r,y+dy*Math.sin(a)*r,'#3838bc');}for(const k of [0.4,0.7,0.95])for(let i=0;i<3;i++){const a=i/3*Math.PI/2,b=(i+1)/3*Math.PI/2;line(x+dx*Math.cos(a)*r*k,y+dy*Math.sin(a)*r*k,x+dx*Math.cos(b)*r*k,y+dy*Math.sin(b)*r*k,'#2c28a0');}}
  function walls(){
    stones(0,0,W,112,WALL.slice(0,6),8,1.35);
    for(let y=0;y<112;y++)for(let x=0;x<W;x++){const dark=(30-y)/34+Math.max(0,(x-250)/120);if(dark>fogDither(x,y))R(x,y,1,1,'#05041c');}   // the light doesn't reach the ceiling
    // the vault: three arches on their pillars
    for(const [x0,x1] of [[-60,104],[104,254],[254,420]]){const c=(x0+x1)/2,r=(x1-x0)/2;for(let i=0;i<=90;i++){const a=Math.PI+i/90*Math.PI,x=c+Math.cos(a)*r,y=36+Math.sin(a)*30;R(x-2,y-3,5,6,'#181468');R(x-2,y-3,5,1,'#3838bc');if(i%9===0)R(x-2,y-3,1,6,'#05041c');}}
    for(const x of [104,254]){turned(WALL.slice(1).concat(['#4650d0','#5a6ee0']),x,38,106,()=>7.5,x,0.2);for(let y=52;y<104;y+=17)R(x-7,y,15,1,'#0a0834');
      R(x-10,32,20,4,'#3838bc');R(x-10,32,20,1,'#5a6ee0');R(x-9,36,18,3,'#221c84');R(x-9,105,18,3,'#3838bc');R(x-11,108,22,5,'#221c84');R(x-11,108,22,1,'#4650d0');}
    // three niches, with some of his kitchen staff
    for(const [x,hat] of [[276,1],[296,0]]){R(x-2,62,15,17,'#05041c');R(x-2,78,15,2,'#4650d0');R(x-1,61,13,1,'#0a0834');skull(x+2,71,hat);}
    R(66,60,15,18,'#05041c');R(66,77,15,2,'#4650d0');skull(70,70,0);
    web(0,0,1,1,26);web(319,0,-1,1,34);web(247,40,-1,1,12);
  }
  function floor(){
    grad('#221c84','#05041c',108,150);
    // flagstones, in rows that get deeper towards us
    let y=110,row=0;for(const h of [4,6,8,11,14]){for(let i=-8;i<9;i++){const k=(v,at)=>160+(v)*(26+(at-110)*0.75)+(row%2)*12,a=k(i,y),b=k(i+1,y),c=k(i+1,y+h),d=k(i,y+h),t=noise(row*7+i*3.3);
      poly(t<0.33?'#100e4e':t<0.75?'#181468':'#221c84',a+1,y+1,b,y+1,c,y+h,d+1,y+h);line(a+1,y+1,b-1,y+1,t>0.5?'#3838bc':'#221c84');line(a,y,d,y+h,'#05041c');if(noise(i*9+row)>0.6)R(a+8,y+h*0.6,4,1,'#0a0834');}
      R(0,y,W,1,'#05041c');y+=h;row++;}
    mottle(0,114,W,34,26,'#0a0834',5);
  }
  function steps(){
    for(let i=0;i<8;i++){const y=112-i*13,w=56-i*7;if(w<=0)break;R(0,y-13,w,13,'#181468');stones(0,y-12,w,12,WALL.slice(1,6),i+3,1);R(0,y-14,w+2,3,'#4650d0');R(0,y-14,w+2,1,'#7894ec');R(w-1,y-11,2,11,'#0a0834');for(let k=0;k<w;k+=11)R(k+noise(i+k)*4,y-13,3,1,'#5a6ee0');}
  }
  function shelf(){
    R(126,40,108,2,'#4a4652');R(126,40,108,1,'#807d88');for(const x of [128,180,231]){R(x,36,2,5,'#36323e');}   // the rail his pans hang on
    for(const [x,r,c] of [[138,5,COPPER],[152,4,PEWTER],[166,6,COPPER],[196,4,COPPER],[208,5,PEWTER],[222,6,COPPER]])pan(x,40,r,c);
    R(181,42,1,12,'#a19ea8');circ(181.5,55,2.4,'#807d88');R(180,54,2,1,'#e4e2e8');
    // sacks and a barrel by the wall, all long empty
    turned(WOOD.slice(1,7),292,92,117,t=>10+2.4*Math.sin(t*Math.PI),3);for(const y of [96,111]){R(281,y,23,2,'#26222e');R(281,y,23,1,'#4a4652');}oval(292,92,10,2.4,'#24100a');oval(292,91.6,8.4,1.6,'#603016');
    shaded(['#36190e','#64492c','#85653c','#a68450','#c4a468'],262,98,20,20,(x,y)=>{const u=(x-272)/9,t=(y-98)/19,w=t<0.2?0.35+t:0.55+Math.sin(t*2.6)*0.45;return Math.abs(u)>w?null:0.7-Math.abs(u+0.3)*0.55+(smoothNoise(x/3,y/5,4)-0.5)*0.5;});R(268,102,8,1,'#36190e');
  }
  function coffin(now){
    shadow(178,122,48,0.5);
    planks(136,101,84,21,WOOD.slice(1,7),9,true);R(136,101,2,21,'#24100a');R(218,101,2,21,'#24100a');for(const x of [146,206]){R(x,110,6,3,'#dc9e50');R(x+1,113,4,2,'#ae682e');}
    // the cloth over it, hanging down in points, and one place laid
    R(133,95,90,5,'#7894ec');R(133,95,90,2,'#cce0fc');for(let x=133;x<223;x++){const d=5+Math.abs((x-133)%15-7)*0.7,fold=(x-133)%15;for(let y=0;y<d;y++)R(x,99+y,1,1,fold<3?'#4650d0':fold<8?'#7894ec':'#a0bcf4');}
    for(let x=135;x<222;x+=6)R(x,98,3,1,'#ae2818');
    oval(166,96.5,10,2,'#ffffff');oval(166,96.4,6,1.1,'#c4c2ca');R(151,95,4,1,'#c4c2ca');R(150,94,1,3,'#c4c2ca');R(180,95,7,1,'#e4e2e8');R(190,90,1,5,'#a0bcf4');R(188,86,5,4,'#cce0fc');R(188,86,1,4,'#ffffff');R(188,95,5,1,'#a0bcf4');
    poly('#861a10',197,94,217,94,215,100,199,100);R(198,94,18,1,'#ae2818');   // a napkin
    for(const [x,h] of [[141,8],[217,6]]){R(x-2,95,6,1,'#dc9e50');R(x,95-h,2,h,'#efdcae');R(x,95-h,1,h,'#ffffff');R(x+2,96-h+2,1,3,'#efdcae');flame(x+1,94-h,5,now,x);}
  }
  // He hangs in the air, and his tatters wave; when he first shows himself he thickens out of nothing.
  paintGhost=(x,y,now,o)=>{
    const come=during('ghost appears'),n=Math.floor(now/190)%4,bob=Math.round(Math.sin(now/700)*2);
    ctx.globalAlpha=come===null?0.8:0.8*clamp(come*1.2-0.1+(come<0.8?(Math.floor(now/70)%3)*0.08:0),0,1);
    drawPerson('barnacle',x,y+bob,{...o,sprite:n?'barnacle-'+n:'barnacle'});ctx.globalAlpha=1;
  };
  // a mouse along the foot of the wall, now and then, sitting up halfway
  function mouse(now){
    const t=now%23000;if(t>6000)return;const go=t<2000?t/2000*0.5:t<3400?0.5:0.5+(t-3400)/2600*0.5,x=250-go*140,sits=t>=2000&&t<3400;
    R(x,111-(sits?2:0),5,3+(sits?2:0),'#63606c');R(x-2,111-(sits?3:0),3,2,'#807d88');R(x-1,110-(sits?3:0),1,1,'#a19ea8');line(x+5,113,x+9,112,'#4a4652');if(!sits&&Math.floor(now/90)%2)R(x+1,113,1,1,'#36323e');
  }
  defineRoom('crypt',{
    mood:{shadow:[10,30,60],dark:0.42,light:[170,210,255],bright:0.14},
    draw(now){
      const f=flags();
      still('crypt-walls',()=>{walls();floor();steps();shelf();});
      // moonlight, falling down the steps from the open door
      for(let i=0;i<7;i++)light(8+i*14,6+i*20,20+i*2,'150,180,255',0.15);
      for(const [x,y,k] of [[60,58,1],[258,70,2]]){R(x-2,y+2,5,2,'#4a4652');R(x,y+4,1,5,'#36323e');flame(x+0.5,y+1,7,now,k);}   // torches
      mouse(now);
      layer(122,()=>coffin(now));
      if(f.kitchenOpen!==true||during('ghost appears')!==null)layer(111,()=>paintGhost(200,102,now,{face:-1}));
      if(f.tombOpen&&!f.forkBack)layer(123,()=>{R(200,95,8,1,'#c4c2ca');R(200,96,8,1,'#0c0a14');for(const d of [93,95,97])R(209,d,5,1,'#ffffff');R(208,93,1,5,'#e4e2e8');const g=(now/1900)%1;if(g<0.16)sparkle(212,93,now,3);});
      // a drip, from the ceiling to the puddle under it
      const t=(now%3700)/3700;oval(84,137,9,2,'#2c28a0');R(79,136,6,1,'#5a6ee0');
      if(t<0.18)R(84,24+t/0.18*112,1,3,'#a0bcf4');else if(t<0.42){const r=(t-0.18)*40;ctx.globalAlpha=1-(t-0.18)*3.5;line(84-r,137,84-r+3,136,'#a0bcf4');line(84+r,137,84+r-3,136,'#a0bcf4');ctx.globalAlpha=1;}
    },
    atmosphere(now){
      light(60,56,46,'255,170,80',0.26*flicker(now,1));light(258,68,46,'255,170,80',0.26*flicker(now,4));light(178,88,44,'255,190,90',0.16*flicker(now,3));
      motes(now,14,20,10,110,110,'rgba(160,188,244,0.5)',0.003);
    },
  });
}
