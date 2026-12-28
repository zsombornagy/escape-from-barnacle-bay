"use strict";

/* ---------- the second island: a giant, asleep in the moonlight ---------- */
{
  const NIGHT={shadow:[24,20,90],dark:0.4,light:[200,214,255],bright:0.14};
  const FLESH=['#3c0806','#5a2c22','#7c4030','#a05a40','#c47a54','#de9a70'],SHIRT=['#04120a','#082010','#0e3216','#15481e','#1f6028'],MOSS=['#04120a','#082010','#0e3216','#15481e','#1f6028','#2e7c32'];
  // Something of his, round and lit by the moon from the upper left.
  const lump=(cx,cy,rx,ry,ramp=FLESH,seed=1,bias=0.5)=>shaded(ramp,Math.floor(cx-rx),Math.floor(cy-ry),Math.ceil(rx*2)+1,Math.ceil(ry*2)+1,(x,y)=>{const dx=(x+0.5-cx)/rx,dy=(y+0.5-cy)/ry,d=dx*dx+dy*dy;return d>1?null:bias-(dx*0.32+dy*0.5)+(smoothNoise(x/4,y/3,seed)-0.5)*0.16;});
  function night(now,y1,moon=[248,24]){
    nightSky(now,y1,['#05041c','#221c84']);circ(...moon,15,'#cce0fc');circ(moon[0]-1,moon[1]-1,13.4,'#ffffff');for(const [x,y,r] of [[-5,-3,3],[4,4,2.4],[2,-7,1.6],[-3,6,1.8]])circ(moon[0]+x,moon[1]+y,r,'#cce0fc');
    paintFog('two-clouds',(x,y)=>y<18||y>70?0:Math.max(0,wisps(x,y,64,5,12)*2.7-1.7),['#181468','#221c84','#3838bc'],5);driftFog('two-clouds',now*0.0015);
  }
  function nightWater(now,y0,y1){grad('#181468','#05041c',y0,y1,true);for(let i=0;i<44;i++){const y=y0+1+noise(i+7)*(y1-y0);R((noise(i)*W+now*0.002*(i%2?1:-1)+W*9)%W,y,3+noise(i*3)*8,1,i%5?'#2c28a0':'#7894ec');}for(let i=0;i<14;i++)R(244+Math.sin(now/500+i*2)*4-i*0.6,y0+i*2,7+i,1,i%2?'#a0bcf4':'#5a6ee0');}
  function meadow(y0,seed,cloth_=false){   // the ground: grass on top of him, or his green shirt showing through
    for(let y=y0;y<150;y++)for(let x=0;x<W;x++){let v=2.6+(smoothNoise(x/24,y/7,seed)-0.5)*3-(y-y0)/60;if(cloth_&&((x+y*2)%34<3||(x-y*2+600)%34<3))v+=1;R(x,y,1,1,MOSS[clamp(Math.floor(v+fogDither(x,y)-0.3),0,5)]);}
    for(let i=0;i<34;i++)tuft(noise(i+seed)*W,y0+4+noise(i*3+seed)*(146-y0),4,i*3+seed,MOSS);
  }
  const breath=now=>Math.sin(now/1500);

  /* ---------- the hand ---------- */
  function arm(){   // his forearm, coming in from the right with the sleeve pushed up, all grown over
    shaded(FLESH.slice(0,5),150,64,170,56,(x,y)=>{const t=(x-150)/170,top=76-t*14+Math.sin(x/19)*1.5;return y<top?null:0.72-(y-top)/52+(smoothNoise(x/8,y/4,3)-0.5)*0.2;});
    shaded(SHIRT.concat(['#2e7c32']),250,50,70,66,(x,y)=>{const top=60-(x-250)/9+Math.sin(x/7)*1.4;return y<top?null:0.8-(y-top)/56+(smoothNoise(x/3,y/12,6)-0.5)*0.4;});
    for(let i=0;i<26;i++){const x=164+noise(i)*150;tuft(x,77-(x-150)/170*14-(x>250?8:0),6,i*5,MOSS);}
  }
  function fist(){
    lump(140,90,40,27,FLESH,4,0.5);for(let i=0;i<4;i++){lump(82+i*20,88,12.5,25,FLESH,i*3+2,0.52);R(76+i*20,106,11,4,'#a05a40');R(76+i*20,104,11,2,'#f0ba90');R(93+i*20,70,1,30,'#3c0806');}
    lump(112,106,36,8.5,FLESH,9,0.6);R(80,102,9,5,'#f0ba90');for(let i=0;i<7;i++)tuft(76+i*14,66+noise(i)*4,5,i*7,MOSS);
  }
  function openHand(){lump(136,104,46,13,FLESH,4,0.62);for(let i=0;i<4;i++)lump(76-i%2*5,94+i*6,24,4.4,FLESH,i+2,0.6);lump(120,90,9,16,FLESH,3,0.6);}
  defineRoom('hand',{
    mood:NIGHT,
    draw(now){
      const f=flags(),op=during('hand opens');night(now,72,[56,26]);still('two-far',()=>{});nightWater(now,72,120);
      still('two-arm',arm);const b=Math.round(Math.sin(now/900));
      if(f.handOpen&&op===null){still('two-open',openHand);paintDinghy(66,82+b,now,{sunk:2});paintCrab(94,87+b,{left:[0,Math.floor(now/600)%4?0:3]});}
      else{ctx.save();ctx.translate(0,op===null?0:Math.round(op*3));paintDinghy(38,82,now,{sunk:0,back:true});paintCrab(50,86,{left:[0,Math.floor(now/900)%3?0:2],right:[0,Math.floor(now/900)%3?0:2]});still('two-fist',fist);ctx.restore();if(op!==null&&op>0.6){still('two-open',openHand);paintDinghy(66,82,now,{sunk:2});paintCrab(94,87);}}
      still('two-shore',()=>{for(let y=112;y<150;y++)for(let x=0;x<W;x++){const e=117-Math.max(0,x-150)*0.03+Math.sin(x/21)*2;if(y<e)continue;let v=2.4+(smoothNoise(x/20,y/6,8)-0.5)*3-(y-e<2?-2:0);R(x,y,1,1,['#181468','#221c84','#36323e','#4a4652','#63606c','#807d88'][clamp(Math.floor(v+fogDither(x,y)-0.3),0,5)]);}for(let i=0;i<30;i++)R(noise(i)*W,122+noise(i*3)*24,3,1,i%2?'#a19ea8':'#26222e');for(let i=0;i<12;i++)tuft(180+noise(i)*140,122+noise(i*7)*20,5,i,MOSS);});
      // the flagpole, and what's on it
      layer(121,()=>{shadow(212,121,8,0.35);R(210,22,3,99,'#603016');R(210,22,1,99,'#c8823c');circ(211,21,3,'#ffcc40');R(206,116,11,5,'#4a4652');line(215,26,215,108,'#c4a468');
        const wave=(u)=>Math.sin(now/420+u/7)*u/16;
        if(!f.sockT)for(let v=0;v<44;v++){const foot=v>31,l=0,w=foot?15+(v-31)*1.1:15;for(let u=l;u<w;u++)if(!(foot&&v>40&&u<4))R(217+u+wave(v)*0.8,28+v+Math.sin(u/5+now/400)*0.6,1,1,v<4||v>41||foot&&u>22?'#ffffff':Math.floor(v/5)%2?'#ae2818':u<4?'#ffffff':'#e4e2e8');}
        else if(f.clothFlag)for(let u=0;u<40;u++)for(let v=0;v<24;v++)R(217+u,28+v+wave(u)*1.4,1,1,(Math.floor(u/5)+Math.floor(v/5))%2?'#d24024':'#ffffff');});
      layer(124,()=>{drawPerson('pim',250,124,{face:-1});if(!f.lanternT)lampOn(262,106,now);else glowshroom(264,118,2,now,1);});
    },
    atmosphere(now){light(56,40,70,'190,205,255',0.12);fireflies(now,5);for(let i=0;i<9;i++){const s=Math.sin(now/500+i*2.1);if(s>0.2)R(40+i*5+s*3,76+i*4,3+i*0.6,1,i%2?'#a0bcf4':'#5a6ee0');}light(262,104,flags().lanternT?26:44,flags().lanternT?'140,255,230':'255,190,90',0.24*flicker(now,1));},
  });
  function lampOn(x,y,now){R(x-3,y-1,7,2,'#4a4652');R(x-3,y,1,9,'#4a4652');R(x+3,y,1,9,'#4a4652');R(x-2,y+1,5,7,'#ff8a28');flame(x,y+7,5,now,1);R(x-3,y+8,7,2,'#4a4652');line(x-2,y-2,x,y-6,'#807d88');line(x+2,y-2,x,y-6,'#807d88');}
  globalThis.lampOn=lampOn;

  /* ---------- the belly ---------- */
  const growling=now=>!flags().fed&&(now%7000)<1300;
  function bellyFar(){   // his knees, a long way off, and the hills of his feet
    for(const [x,y,rx,ry] of [[60,86,34,40],[112,88,30,34]])lump(x,y,rx,ry,NIGHTBLUE.slice(0,4),x,0.42);
  }
  function hill(){for(let x=0;x<W;x++){const top=Math.round(92-24*Math.sin((x+10)/340*Math.PI));for(let y=top;y<124;y++){const v=2.8-(y-top)/20+(smoothNoise(x/16,y/7,2)-0.5)*1.6+((x+y*2)%30<3||(x-y*2+600)%30<3?0.8:0);R(x,y,1,1,(y-top<1?['#2e7c32']:SHIRT.concat(['#2e7c32']))[y-top<1?0:clamp(Math.floor(v+fogDither(x,y)-0.3),0,5)]);}}
    for(const [x,y] of [[160,80],[160,100]]){oval(x,y+1,9,4.6,'#04120a');oval(x,y,9,4.6,'#945224');oval(x,y-0.6,7,3.2,'#c8823c');for(const u of [-3,2])for(const v of [-1,1])R(x+u,y+v-1,2,1,'#36190e');}}
  function pen(){for(const x of [206,232,258,284,310]){R(x,88,3,22,'#4a2412');R(x,88,1,22,'#ae682e');}for(const y of [92,100]){R(206,y,28,2,'#7a401c');R(258,y,62,2,'#7a401c');R(206,y,28,1,'#c8823c');R(258,y,62,1,'#c8823c');}}
  const PATCH={red:[24,134],blue:[186,138],yellow:[66,141]};
  function blooms([x,y],c,d){for(let i=0;i<5;i++){const u=x-8+i*4+noise(i+x)*2,h=6+noise(i*3+x)*5;line(u,y,u,y-h,'#1f6028');R(u-1,y-h-2,3,3,c);R(u,y-h-3,1,5,c);R(u-2,y-h-1,5,1,c);R(u,y-h-1,1,1,d);}}
  defineRoom('belly',{
    mood:NIGHT,
    draw(now){
      const f=flags(),g=growling(now),q=g?Math.floor(now/70)%2:0,up=Math.round(breath(now)*2)+q;
      night(now,100,[282,24]);still('two-knees',bellyFar);
      paintOnce('two-hill',hill);ctx.drawImage(STILL['two-hill'],0,up);
      still('two-meadow',()=>{meadow(110,3,true);for(let y=110;y<150;y++){const c=46-(y-110)*0.2;R(c-8,y,14,1,y%3?'#1f6028':'#15481e');}});
      if(g)for(const [x,y,s] of [[140,70,0],[176,66,1],[156,56,2]])text('GRR',x+q,y-(now%7000)/130,s%2?'#c4c2ca':'#ffffff');
      paintOnce('two-pen',pen);ctx.drawImage(STILL['two-pen'],0,0);
      // the gate, and what holds it shut
      R(235,90,22,2,'#945224');R(235,98,22,2,'#945224');R(235,106,22,2,'#945224');line(235,107,256,91,'#7a401c',2);
      if(!f.crookT){R(256,72,2,38,'#c8823c');R(256,72,1,38,'#ecbc70');for(let i=0;i<9;i++){const a=Math.PI+i/8*Math.PI*1.2;R(252.5+Math.cos(a)*-4,72+Math.sin(a)*4,2,2,'#dc9e50');}}else{R(254,88,2,14,'#dc9e50');oval(255,87,2.4,3.4,'#ecbc70');}
      for(const [x,y,k] of [[222,112,0],[276,114,1],[300,110,2]])layer(y-6,()=>{const nod=Math.sin(now/1500+k)>0?1:0;drawSprite('sheep',x,y-3+nod,k%2?-1:1);if((now+k*1700)%5200<160)R(x+(k%2?-8:6),y-19+nod,3,2,'#26222e');});
      layer(116,()=>{   // the tea table
        shadow(94,117,32,0.35);for(const x of [68,117]){R(x,100,4,17,'#603016');R(x,100,1,17,'#945224');}R(64,97,61,3,'#ae682e');R(64,97,61,1,'#ecbc70');
        if(!f.clothT){for(let u=0;u<62;u++)for(let v=0;v<12;v++)if(v<3||v<9+((u%8)-4)**2*0.12)R(63+u,95+v,1,1,(Math.floor(u/4)+Math.floor(v/4))%2?'#d24024':'#ffffff');}
        const y=f.clothT?97:95;
        if(!f.kettleT){oval(75,y-6,7,6,'#26222e');oval(75,y-6.5,6,5.4,'#4a4652');R(70,y-9,2,6,'#a19ea8');R(72,y-11,3,1,'#807d88');line(81,y-5,85,y-10,'#63606c',2);R(73,y-14,4,2,'#24100a');for(let i=0;i<=8;i++)R(70+i*1.3,y-13-Math.sin(i/8*Math.PI)*4,1,1,'#807d88');}
        if(!f.cupT){R(90,y-8,9,7,'#ffffff');R(97,y-7,2,6,'#c4c2ca');R(90,y-8,9,1,'#a0bcf4');R(99,y-7,3,1,'#e4e2e8');R(101,y-6,1,3,'#c4c2ca');R(99,y-4,2,1,'#c4c2ca');R(88,y-1,13,1,'#e4e2e8');R(89,y,11,1,'#a19ea8');}
        if(!f.spoonT){line(108,y-2,121,y-7,'#ae682e',2);line(108,y-3,121,y-8,'#ecbc70');oval(107,y-2,4,2.4,'#ae682e');oval(107,y-2.6,3.2,1.6,'#ecbc70');}
      });
      layer(118,()=>drawPerson('lull',141,119,{face:-1}));
      layer(133,()=>blooms(PATCH.red,'#d24024','#ffcc40'));layer(140,()=>blooms(PATCH.yellow,'#ffcc40','#ae682e'));
      layer(137,()=>{if(!f.flowerT||true)blooms(PATCH.blue,'#7894ec','#ffffff');for(let i=0;i<3;i++){const x=179+i*5,y=129+i%2*3+Math.round(Math.sin(now/1300+i)*0.6);R(x,y,3,2,'#ffcc40');R(x+1,y,1,2,'#24100a');R(x,y-1,2,1,'#cce0fc');}const t=(now/2400)%1;text('Z',190+t*5,126-t*16,t<0.6?'#ffffff':'#807d88');});
    },
    atmosphere(now){light(282,40,80,'190,205,255',0.10);fireflies(now,8);},
  });
  function fireflies(now,n){for(let i=0;i<n;i++){const x=(noise(i)*W+Math.sin(now/1900+i*2)*22+W)%W,y=70+noise(i+5)*60+Math.sin(now/1100+i)*6;if(Math.sin(now/600+i*3)>0)R(x,y,1,1,'#fff290');}}

  /* ---------- the feet ---------- */
  function foot(x,sock){
    if(sock){const WHITE_=['#46424e','#807d88','#a19ea8','#c4c2ca','#e4e2e8','#ffffff'],RED_=['#3c0806','#5e100a','#861a10','#ae2818','#d24024','#ec6630'];   // the toes push little hills into its end, and the stripes go round it
      for(let y=24;y<122;y++)for(let u=x-40;u<x+46;u++){const dx=u-x-2,t=(y-30)/92,w=t<0.45?38-t*t*22:33.5+Math.sin((t-0.45)*5)*2,top=30+(dx+12)*(dx+12)/92+Math.max(0,dx)*0.2-Math.abs(Math.sin((dx+39)/12.4))*3;
        if(Math.abs(dx)>w||y<top||(y-top)<Math.pow(Math.max(0,Math.abs(dx)/w-0.8)*5,2)*9)continue;
        const band=(y-dx*0.12+dx*dx/120-26)/9.5,red=y-top<11||Math.floor(band)%2===0||t>0.86,v=0.96-Math.abs(dx/w+0.32)*0.72-Math.max(0,t-0.5)*0.3-((band%1)<0.12?0.12:0)+((u+(y>>1))%2?0.03:0);
        const c=red?RED_:WHITE_;R(u,y,1,1,c[clamp(Math.floor(v*c.length+fogDither(u,y)*0.7-0.35),0,5)]);}}
    else{lump(x+4,96,34,40,FLESH,7,0.44);const cold=['#221c84','#46207a','#8a3a98','#a05a40','#c47a54'];for(const [u,y,r] of [[-26,64,11],[-8,54,9],[7,52,8],[20,56,7.4],[31,63,6.6]]){lump(x+u,y,r,r*1.35,cold,u+30,0.6);oval(x+u-1,y-r*0.6,r*0.5,r*0.42,'#cce0fc');}}
  }
  defineRoom('feet',{
    mood:NIGHT,
    draw(now){
      const f=flags();night(now,84,[160,22]);nightWater(now,80,118);
      for(let i=0;i<10;i++){const y=30+noise(i)*70,t=(now/1900+noise(i+3))%1;line(W-t*420,y,W-t*420+18,y+Math.sin(i)*2,'#4650d0');}   // a cold wind off the sea
      still('two-sockfoot',()=>foot(92,true));
      const shiver=f.warm||during('sock goes on')!==null?0:Math.floor(now/90)%14<4?Math.floor(now/90)%2:0;
      paintOnce('two-barefoot',()=>foot(222,false));if(!f.warm)ctx.drawImage(STILL['two-barefoot'],shiver,0);
      const on=during('sock goes on');if(f.warm||on!==null){paintOnce('two-sockfoot2',()=>foot(222,true));const h=on===null?H:Math.round(24+on*100);if(on!==null)ctx.drawImage(STILL['two-barefoot'],0,0);ctx.drawImage(STILL['two-sockfoot2'],0,0,W,h,0,0,W,h);}
      for(const [key,x,on_] of [['two-sockfoot',50,true],['two-sockfoot2',180,f.warm]])if(on_&&(now+x*31)%5600<620&&Math.floor(now/150)%2)ctx.drawImage(STILL[key],x,20,90,34,x,19,90,34);   // toes, wiggling
      still('two-feetground',()=>{meadow(114,9);for(let i=0;i<9;i++)R(170+noise(i)*110,118+noise(i*3)*16,6,1,'#cce0fc');});
      layer(134,()=>{R(24,106,3,28,'#603016');poly('#7a401c',12,102,42,102,46,107,42,112,12,112);R(12,102,30,1,'#c8823c');text('TOES',27,110,'#f6da9c');});
    },
    atmosphere(now){light(160,40,90,'190,205,255',0.12);},
  });

  /* ---------- the face ---------- */
  function face(){
    // hair like a wood on the right, the forehead, the brow, the nose, the lips and the beard, lying on his back
    for(let i=0;i<24;i++)foliage(262+noise(i)*70,54+noise(i*3)*52,13,9,['#140806','#24100a','#36190e','#4a2412','#603016'],i*9);
    shaded(FLESH,40,20,240,100,(x,y)=>{
      const p=[[40,112],[58,96],[74,86],[84,82],[92,86],[98,94],[118,94],[124,86],[130,80],[138,66],[148,42],[158,32],[168,34],[176,50],[184,64],[196,70],[210,66],[226,58],[246,58],[264,70],[279,96]];
      let top=130;for(let i=1;i<p.length;i++)if(x>=p[i-1][0]&&x<=p[i][0]){const t=(x-p[i-1][0])/(p[i][0]-p[i-1][0]);top=p[i-1][1]+(p[i][1]-p[i-1][1])*(t*t*(3-2*t));}
      if(y<top)return null;return 0.86-(y-top)/62+(smoothNoise(x/9,y/5,5)-0.5)*0.2-(x>150&&x<186&&y<74?(x-150)/70:0);});
    oval(108,97,11,5,'#24100a');oval(108,99,8,3.4,'#5e100a');R(97,92,22,2,'#c47a54');                                   // the open mouth
    oval(166,62,6.5,4.4,'#24100a');oval(166,61,4.6,2.6,'#0c0a14');for(let i=0;i<5;i++)line(163+i*2,65,162+i*2,68,'#4a2412');   // a nostril
    for(let i=0;i<18;i++)R(200+i,72+Math.sin(i/17*Math.PI)*5,1,2,'#3c0806');for(let i=0;i<7;i++)line(202+i*2.6,75+Math.sin(i/6*Math.PI)*3,200+i*3,80+Math.sin(i/6*Math.PI)*3,'#24100a');   // the eye, shut, and its lashes
    for(let i=0;i<16;i++)foliage(204+i*2.4,57+noise(i)*3,5,3,['#140806','#24100a','#4a2412','#603016'],i*4);          // an eyebrow you could lose a dog in
    for(let i=0;i<30;i++){const x=36+noise(i)*58;foliage(x,92+noise(i*3)*20-Math.max(0,x-70)*0.1,9,7,['#140806','#24100a','#36190e','#603016','#7a401c'],i*6);}   // the beard
    for(let i=0;i<9;i++)foliage(118+i*3.4,82+noise(i)*3,6,4,['#140806','#24100a','#4a2412','#7a401c'],i*7);               // half a moustache
    // the ear: a cave at the side of his head, with a few steps up to it
    oval(246,102,17,15,'#7c4030');oval(246,102,15,13,'#de9a70');oval(247,103,11.5,10.5,'#a05a40');oval(248,105,8,9,'#24100a');
  }
  defineRoom('face',{
    mood:NIGHT,
    draw(now){
      const f=flags();night(now,110,[30,28]);R(0,106,W,14,'#082010');for(let i=0;i<9;i++)R(i*7,104+i%3,7,4,'#082010');
      // the tree over his beard, and the beehive on its branch
      still('two-tree',()=>{bareTree(62,112,70,-1.35,8,5,['#0c0a14','#24100a','#4a2412']);line(66,44,122,36,'#24100a',4);line(66,43,122,35,'#4a2412');for(let i=0;i<9;i++)foliage(48+i*9,34-noise(i)*12,11,7,MOSS,i*5);});
      const tip=during('the hive tips'),k=tip===null?0:Math.sin(Math.min(1,tip*2)*Math.PI/2)*(tip>0.85?(1-tip)/0.15:1);
      paintOnce('two-face',face);ctx.drawImage(STILL['two-face'],0,Math.round(breath(now)));
      tilted(108,38,k*0.9,24,30,12,3,()=>{R(12,0,1,7,'#c4a468');for(let i=0;i<7;i++){const w=[4,7,9,10,10,8,5][i];R(12-w,7+i*3,w*2,3,i%2?'#ae682e':'#dc9e50');R(12-w,7+i*3,w*2,1,'#f6da9c');}circ(13,21,2.4,'#24100a');});
      if(tip!==null&&tip>0.25&&tip<0.95)for(let y=58;y<98;y++)R(109+Math.sin(y/6+now/200),y,3,1,y%3?'#ffcc40':'#fff290');
      if(f.fed){R(104,97,9,2,'#ffcc40');}
      for(const [x,y,k] of [[48,103,0],[76,98,1],[61,109,2]]){const t=(now+k*3100)%9300;if(t<2600&&!(t>1200&&t<1340))for(const d of [0,4])R(x+d+(t>1700?1:0),y,2,2,'#ffe45c');}   // whoever lives in there
      for(let i=0;i<3;i++){const p=(now/7600+i/3)%1;R(66+i*22+Math.sin(p*9+i)*7,40+p*74,2,1,i%2?'#1f6028':'#2e7c32');}
      // breath, warm out of his nose
      const t=(now%4700)/4700;if(t<0.5)for(let i=0;i<6;i++){const p=clamp(t*2-i*0.08,0,1);if(p>0&&p<1)oval(166+p*26+i,58-p*30-i*3,3+p*6,2+p*3,p<0.5?'#a19ea8':'#63606c');}
      if(f.sun)lampOn(210,60,now);
      layer(110,()=>{});still('two-faceground',()=>meadow(116,14));
      if(trying==='kettle')layer(118,()=>{const x=176,y=70;circ(x,y-5,5,'#63606c');R(x-4,y-6,8,5,'#63606c');R(x-3,y-8,2,5,'#c4c2ca');R(x+4,y-7,4,2,'#a19ea8');line(x-5,y-9,x+4,y-9,'#26222e');for(let i=0;i<4;i++){const p=(now/700+i/4)%1;oval(x+8+p*5,y-9-p*16,1.5+p*2,1+p*2,'#ffffff');}});
    },
    atmosphere(now){light(30,40,70,'190,205,255',0.12);if(flags().sun)light(210,64,34,'255,190,90',0.34*flicker(now,2));light(248,104,18,'120,255,220',0.14);fireflies(now,6);},
  });

  /* ---------- inside the ear ---------- */
  function earStill(){
    for(let y=0;y<150;y++)for(let x=0;x<W;x++){const dx=(x-150)/150,dy=(y-66)/64,d=Math.hypot(dx,dy),a=Math.atan2(dy,dx),swirl=Math.sin(d*13-a*1.0+0.6);
      R(x,y,1,1,FLESH[clamp(Math.round(1.6+swirl*1.1+(0.75-d)*1.6+(smoothNoise(x/7,y/7,6)-0.5)*0.9),0,5)]);}
    for(let i=0;i<8;i++){oval(206+i*3,58+i*1.2,26-i*3.2,30-i*3.4,['#5a2c22','#3c0806','#24100a','#140806','#0c0a14','#0c0a14','#05041c','#05041c'][i]);}   // on, and in, and round the corner
    R(10,36,34,76,'#0a0834');poly('#0a0834',8,112,10,50,18,38,28,34,38,38,46,52,48,112);for(let i=0;i<12;i++)R(12+noise(i)*30,42+noise(i*3)*48,1,1,'#ffffff');poly('#0e3216',8,112,8,98,30,94,48,100,48,112);
    meadow(114,20);oval(148,128,36,4,'#04120a');shaded(MOSS.concat(['#489a3c','#70b848']),112,106,72,23,(x,y)=>{const t=(x-148)/35,top=117+t*t*9-(x<128?4:0);return Math.abs(t)>1||y<top||y>129-t*t*4?null:0.92-(y-top)/15+(smoothNoise(x/3,y/2,4)-0.5)*0.4;});shaded(['#a19ea8','#c4c2ca','#e4e2e8','#ffffff'],114,107,22,10,(x,y)=>{const dx=(x+0.5-125)/10.5,dy=(y+0.5-112)/4.8;return Math.pow(Math.abs(dx),2.6)+Math.pow(Math.abs(dy),2.6)>1?null:0.8-dy*0.4-dx*0.15;});poly('#1f6028',140,115,176,120,180,129,142,129);poly('#2e7c32',140,115,176,120,177,123,141,119);line(143,121,178,125,'#489a3c');for(let i=0;i<5;i++)line(150+i*6,119+i*0.8,148+i*6,128,'#15481e');   // a bed, with a pillow, if you're tired enough
  }
  defineRoom('ear',{
    mood:{shadow:[50,14,60],dark:0.34,light:[190,255,236],bright:0.12},
    draw(now){
      const f=flags();still('two-ear',earStill);
      for(const [x,y,s,k] of [[262,122,3,1],[272,126,2,2],[286,121,2,3],[74,118,2,4],[90,122,1,5]]){if(f.shroom&&k===1)continue;layer(y,()=>glowshroom(x,y,s,now,k));}
      if(during('asleep')!==null||trying==='asleep')layer(126,()=>{const b=Math.sin(now/900)>0?1:0;Screen.unlit(()=>{ctx.save();ctx.translate(178,125-b);ctx.rotate(-Math.PI/2);drawPerson('fennimore',0,0,{face:-1});ctx.restore();});for(let i=0;i<3;i++){const t=(now/2400+i/3)%1;text('Z',118+t*10,104-t*26,'#ffffff');}});
    },
    atmosphere(now){for(const [x,y,r,k] of [[262,112,40,1],[286,114,24,3],[78,112,26,4]])if(!(flags().shroom&&k===1))light(x,y,r,'120,255,220',0.24+Math.sin(now/900+k)*0.03);motes(now,16,20,20,280,100,'#6cccca',-0.003);},
  });
  function glowshroom(x,y,s,now,k){const r=s*2+3,on=Math.sin(now/900+k)>-0.3;R(x-1,y-s*3-2,3,s*3+2,'#b0ece4');for(let j=0;j<s+3;j++){const w=Math.round(r*Math.sqrt(1-Math.pow((s+2-j)/(s+3),2)));R(x-w,y-s*4-4+j,w*2+1,1,j===s+2?'#0c405a':on?'#34aab4':'#1c849c');}R(x-2,y-s*4-3,2,1,'#b0ece4');R(x+2,y-s*4-2,1,1,'#ffffff');}

  /* ---------- the dream ---------- */
  function dreamSky(now,sun){
    if(sun){grad('#8a3a98','#eca0d8',0,64,true);grad('#eca0d8','#fcd8b4',64,96,true);circ(74,34,19,'#ffe45c');circ(74,34,16,'#fffbd0');for(let i=0;i<12;i++){const a=i/12*Math.PI*2+now/4000;line(74+Math.cos(a)*22,34+Math.sin(a)*22,74+Math.cos(a)*28,34+Math.sin(a)*28,'#ffcc40',2);}}
    else{grad('#05041c','#1c0e44',0,96,true);for(let i=0;i<5;i++)R(noise(i+4)*W,noise(i+9)*50,1,1,'#46207a');}
    // things that float about in a dream: spoons, fish, a door
    for(const [i,x,y] of [[0,130,24],[1,204,18],[2,276,40]]){const u=x+Math.sin(now/3000+i*2)*12,v=y+Math.sin(now/1700+i)*5,c=sun?'#ffffff':'#2e1660',d=sun?'#eca0d8':'#1c0e44';if(i===0){oval(u,v,6,3.4,c);poly(d,u-5,v,u-11,v-4,u-11,v+4);R(u+3,v-1,1,1,'#0c0a14');}else if(i===1){R(u-5,v-9,11,18,c);R(u-3,v-7,7,16,d);R(u+2,v,1,2,'#ffcc40');}else{oval(u,v-5,3,4.4,c);R(u,v-1,1,12,c);}}
  }
  defineRoom('dream',{
    mood:{shadow:[60,20,110],dark:0.3,light:[255,230,240],bright:0.16},
    draw(now){
      const f=flags(),sun=f.sun,warm=f.warm,fed=f.fed;dreamSky(now,sun);
      // a sea that isn't wet
      for(let y=92;y<150;y++)for(let x=0;x<W;x+=2){const v=Math.sin(x/17+y/5+now/900)+Math.sin(x/31-y/9-now/1300);R(x,y,2,1,sun?(v>0.8?'#ffffff':v>0?'#eca0d8':'#d474bc'):(v>0.8?'#46207a':v>0?'#2e1660':'#1c0e44'));}
      still(warm?'dream-green':'dream-white',()=>{const c=warm?['#0e3216','#1f6028','#2e7c32','#489a3c','#70b848','#a4d458']:['#4650d0','#7894ec','#a0bcf4','#cce0fc','#ffffff','#ffffff'];
        for(let y=106;y<150;y++)for(let x=0;x<W;x++){const dx=(x-160)/168,dy=(y-136)/28;if(dx*dx+dy*dy>1)continue;const v=3.4+(smoothNoise(x/18,y/6,3)-0.5)*3.2-(dx+dy)*0.8;R(x,y,1,1,c[clamp(Math.floor(v+fogDither(x,y)-0.4),0,5)]);}
        boulder(122,118,30,16,warm?STONE:['#221c84','#4650d0','#7894ec','#cce0fc','#ffffff','#ffffff'],4);if(warm)for(let i=0;i<26;i++){const x=30+noise(i)*260,y=120+noise(i*3)*22;R(x,y-4,1,4,'#1f6028');R(x-1,y-6,3,3,['#ffffff','#ffcc40','#ec6630','#a0bcf4'][i%4]);R(x,y-5,1,1,'#dc9e50');}});
      layer(126,()=>{R(9,80,24,46,'#603016');R(9,80,24,1,'#dc9e50');R(12,83,18,43,'#fff290');R(14,85,14,41,'#fffbd0');poly('#945224',12,83,4,80,4,129,12,126);line(4,80,4,129,'#c8823c');R(6,104,2,2,'#ffcc40');poly('#fff290',12,126,30,126,38,134,14,134);});
      layer(118,()=>drawPerson('bo',122,112,{face:1,sprite:sun&&warm&&fed?'bo-glad':'bo'}));
      // the thing that growls: huge and black, till there's light, and till it's had something to eat
      layer(124,()=>{const g=!fed&&(now%7000)<1300,q=g?Math.floor(now/70)%2:0;
        if(!sun||!fed){const s=sun?0.62:1,x=252,b=128;for(let y=Math.floor(b-86*s);y<b;y++){const t=(b-y)/(86*s),w=(t>0.86?0:36-22*Math.pow(t,2))*s+Math.sin(y/3+now/300)*1.5;if(w>0)R(x-w+q,y,w*2,1,sun?'#2e1660':'#05041c');}
          poly(sun?'#2e1660':'#05041c',x-22*s+q,b-66*s,x-18*s+q,b-92*s,x-4*s+q,b-70*s);poly(sun?'#2e1660':'#05041c',x+22*s+q,b-66*s,x+18*s+q,b-92*s,x+4*s+q,b-70*s);
          const blink=now%4100<160;for(const u of [-11,6])if(!blink){R(x+u*s+q,b-56*s,6*s,5*s,'#ffe45c');R(x+(u+2)*s+q,b-56*s,2,5*s,'#0c0a14');}if(g){for(let i=0;i<6;i++)poly('#ffffff',x-13*s+i*4.6*s+q,b-42*s,x-9*s+i*4.6*s+q,b-42*s,x-11*s+i*4.6*s+q,b-36*s);text('GRRRR',x-46*s,b-60*s,'#ffffff');}}
        else{drawSprite(Math.floor(now/500)%3?'kitten':'kitten-tail',216,130+(Math.floor(now/800)%2),-1);}});
      speaksAt('kitten',fed&&sun?216:252,fed&&sun?108:40);
      if(!warm)for(let i=0;i<50;i++){const y=(noise(i)*150+now*0.02*(0.6+noise(i+4)))%150;R((noise(i+20)*W+Math.sin(now/700+i)*8+W)%W,y,i%4?1:2,i%4?1:2,'#ffffff');}
    },
    atmosphere(now){if(flags().sun)light(74,40,110,'255,240,180',0.14);else light(122,96,40,'160,170,255',0.24);},
  });
}
