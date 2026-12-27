"use strict";

/* ---------- the graveyard, and the founder's tomb ---------- */
{
  const STONE=GREY.slice(1,8);
  // a headstone standing on x,y: round, square, pointed or a cross, leaning a little, with moss at its foot
  function grave(x,y,w,h,kind,lean,seed){
    oval(x+w/2+2,y,w*0.75,2,'#04120a');
    const cx=x+w/2;
    shaded(STONE,x-4,y-h-3,w+10,h+3,(px,py)=>{
      const up=y-py,dx=px+0.5-cx-lean*up/h,half=w/2,t=up/h;
      let r=half;if(kind==='round'&&up>h-half)r=Math.sqrt(Math.max(0,half*half-(up-(h-half))**2));
      if(kind==='point'&&up>h-half*0.8)r=(h-up)/0.8;
      if(kind==='cross')r=up>h*0.55&&up<h*0.8?half:half*0.36;
      if(up>h||Math.abs(dx)>r)return null;
      const edge=dx<-r+1.2?0.3:dx>r-1.6?-0.42:0,top=up>h-2?0.25:0;
      return 0.5+edge+top+(smoothNoise(px/3,py/2.4,seed)-0.5)*0.4-(1-t)*0.12;});
    if(kind!=='cross'){for(let i=0;i<3;i++)R(cx-w*0.28+lean*0.6,y-h+6+i*3,w*(0.56-(i%2)*0.16),1,'#26222e');}
    for(let i=0;i<w;i+=2)if(noise(seed+i)>0.3)R(x+i,y-1-Math.floor(noise(seed+i*3)*3),2,2,noise(seed+i*5)>0.5?'#1f6028':'#15481e');
    tuft(x,y+1,5,seed);tuft(x+w,y+1,4,seed+9);
  }
  function fence(){
    for(let x=0;x<200;x+=6){const bent=noise(x)>0.9?2:0,y=77+Math.round(Math.sin(x/31)*1.5);line(x,100,x+bent,y,'#0c0a14');R(x+bent-1,y+1,3,1,'#18141f');R(x+bent,y-2,1,3,'#26222e');R(x+1,y+6,1,3,'#36323e');}
    for(const y of [83,96])for(let x=0;x<200;x++)R(x,y+Math.round(Math.sin(x/31)*1.5),1,1,'#18141f');
    for(const x of [44,150]){stones(x,74,9,28,GREY.slice(0,6),x,0.6);R(x-1,72,11,3,'#4a4652');R(x-1,72,11,1,'#807d88');circ(x+4.5,70,2.4,'#4a4652');R(x+3,68,2,1,'#807d88');}
  }
  // the path, worn between the graves up to the tomb
  function path(){
    const at=t=>[-14+264*t+Math.sin(t*4)*8,143-27*Math.pow(t,1.25),16-6*t];
    for(const [grow,c] of [[2,'#24100a'],[0,'#4a2412'],[-3,'#603016']])for(let i=0;i<=120;i++){const [x,y,w]=at(i/120),r=w+grow+(noise(i*3+grow)-0.5)*3;oval(x,y,Math.max(1,r),Math.max(1,r*0.34),c);}
    for(let i=0;i<70;i++){const [x,y,w]=at(noise(i+7)),dx=(noise(i*5+3)-0.5)*w*1.7,dy=(noise(i*3+1)-0.5)*w*0.5;R(x+dx,y+dy,noise(i)>0.6?3:2,1,i%3?'#7a401c':'#85653c');}
    for(let i=0;i<60;i++){const [x,y,w]=at(noise(i*7+2)),s=i%2?1:-1;tuft(x+(noise(i+9)-0.5)*w*1.4,y+s*w*0.36+(s>0?2:0),3+noise(i)*3,i*13);}
  }
  function tomb(){
    oval(240,117,60,5,'#04120a');
    // the steps up to it, the walls, and two pillars holding up the roof
    for(const [x,y,w] of [[190,112,100],[186,115,108]]){R(x,y,w,4,'#4a4652');R(x,y,w,1,'#a19ea8');R(x,y+3,w,1,'#18141f');for(let i=0;i<w;i+=9+noise(i)*9)R(x+i,y+1,1,2,'#26222e');}
    stones(196,36,88,76,GREY.slice(1,7),4,1.1);
    for(let y=36;y<112;y++)for(let x=262;x<284;x++)if((x+y)%2&&x>268)R(x,y,1,1,'#18141f');
    R(210,46,60,68,'#0c0a14');
    for(const x of [204,276]){turned(GREY.slice(1,9),x,44,108,t=>5.5-t*0.4+(t>0.98?1:0),x);for(const u of [-3,0,3])R(x+u,50,1,54,'#4a4652');
      R(x-8,38,16,3,'#a19ea8');R(x-8,38,16,1,'#e4e2e8');R(x-7,41,14,3,'#63606c');R(x-7,107,14,3,'#807d88');R(x-7,107,14,1,'#c4c2ca');R(x-8,110,16,3,'#4a4652');}
    // the roof: a gable with a carved ladle and cutlass, crossed
    poly('#36323e',188,34,240,7,292,34);poly('#4a4652',194,32,240,10,284,32);for(let i=0;i<90;i++){const x=198+noise(i)*84,y=32-noise(i+40)*20*(1-Math.abs(x-240)/46);R(x,y,2,1,noise(i*3)>0.5?'#63606c':'#36323e');}
    for(let i=0;i<53;i++){R(188+i,33-i*0.51,1,2,'#a19ea8');R(292-i,33-i*0.51,1,2,'#63606c');}R(186,33,108,5,'#63606c');R(186,33,108,1,'#c4c2ca');R(186,37,108,1,'#18141f');
    line(230,17,248,28,'#a19ea8');line(231,18,249,29,'#26222e');circ(229,16,2.4,'#a19ea8');R(228,15,2,1,'#e4e2e8');line(250,16,234,28,'#a19ea8');line(251,17,235,29,'#26222e');R(232,25,1,5,'#807d88');
    text('BARNACLE',240,46,'#e4e2e8');
    // ivy, down the left side and over the corner
    for(let i=0;i<120;i++){const t=noise(i*1.7),x=189+noise(i*3.1)*(26*(1-t)+5),y=30+t*82;leaf(x,y,GRASS[2+i%3],GRASS[1],i%4?null:GRASS[5]);}
    for(let i=0;i<26;i++)leaf(268+noise(i)*24,32+noise(i*2.3)*22,GRASS[2+i%3],GRASS[1],null);
    tuft(192,117,7,3);tuft(284,118,8,5);tuft(290,116,6,8);
  }
  // one half of the door, slid open by `by`; side -1 the left one. The plate is carved across both.
  function leafOfDoor(side,by){
    const x0=side<0?216:240,cut=side<0?[216,24]:[240,24];
    ctx.save();ctx.beginPath();ctx.rect(216,50,48,64);ctx.save();
    const c=paintDoorOnce();ctx.restore();
    const shown=24-by;if(shown>0)ctx.drawImage(c,side<0?x0+by:x0,50,shown,64,side<0?216:264-shown,50,shown,64);
    ctx.restore();
  }
  function paintDoorOnce(){
    paintOnce('tomb-door',()=>{
      shaded(GREY.slice(2,8),216,50,48,64,(x,y)=>{const half=x<240?x-216:x-240,edge=half<1?0.35:half>22?-0.4:0,ring=Math.hypot(x+0.5-240,(y+0.5-80));
        let v=0.42+edge+(smoothNoise(x/4,y/3,7)-0.5)*0.35+(y<52?0.3:0);
        const nx=(240-x)/20,ny=(80-y)/20;
        if(ring<16)v=0.55+(ring>13.5?(nx+ny)*0.5:ring>9.5?0.1-(nx+ny)*0.12:ring>8?-(nx+ny)*0.7:0.18+(noise(x*5+y*3)-0.5)*0.12);
        return v;});
      R(239,50,2,64,'#18141f');for(const y of [60,103])for(const x of [220,232,246,258]){R(x,y,2,2,'#807d88');R(x+1,y+1,1,1,'#26222e');}
    });
    return STILL['tomb-door'];
  }
  const fork=(a,b)=>{for(const d of [0,2,4])R(218+d,66,1,7,a);R(218,73,5,1,a);R(219,74,3,1,b);R(220,75,1,18,b);R(219,90,3,3,b);};
  const knife=(a,b)=>{R(258,66,1,14,a);R(259,66,2,14,b);R(258,80,2,12,a);R(259,81,1,11,b);};
  const spoon=(a,b)=>{oval(230,59,3.5,2,a);R(229,59,3,1,b);R(233,59,16,1,a);R(247,58,3,3,a);};
  // the silver in its grooves, empty until it's laid; each glints as it goes in
  function silver(f,now){
    for(const [there,paint,gx,gy] of [[f.inFork,fork,220,70],[f.inKnife,knife,259,70],[f.inSpoon,spoon,231,58]]){
      if(there){paint('#ffffff','#c4c2ca');const g=(now/2300+gx)%1;if(g<0.12)sparkle(gx,gy,now,gx);}
      else{ctx.save();ctx.translate(1,1);paint('#807d88','#807d88');ctx.restore();paint('#0c0a14','#0c0a14');}
    }
  }
  function owl(now){   // on its branch, turning its head right round, as they do
    const turn=Math.floor(now/2600)%4,blink=now%3100<140;
    R(33,55,8,10,'#36323e');R(33,55,2,10,'#4a4652');R(35,59,4,5,'#807d88');R(36,60,1,1,'#4a4652');R(38,62,1,1,'#4a4652');
    R(33,49,8,7,'#4a4652');R(33,48,2,2,'#4a4652');R(39,48,2,2,'#4a4652');R(33,49,8,1,'#63606c');
    if(turn!==2){const d=[0,1,0,-1][turn];for(const x of [34+d,38+d]){R(x,51,2,2,blink?'#36323e':'#ffcc40');if(!blink)R(x+(d>0?1:0),51,1,2,'#0c0a14');}R(37+d,53,1,2,'#dc9e50');}
    R(34,65,2,1,'#dc9e50');R(38,65,2,1,'#dc9e50');
  }
  defineRoom('graveyard',{
    mood:{shadow:[20,14,60],dark:0.38,light:[196,220,255],bright:0.12},
    draw(now){
      const f=flags();
      nightSky(now,96,['#05041c','#2c28a0']);
      light(70,28,46,'150,180,255',0.2);circ(70,28,11,'#e4e2e8');circ(67,25,8,'#f0f0e8');for(const [x,y,r] of [[66,25,2],[74,31,1.6],[71,22,1],[65,33,1.4]])circ(x,y,r,'#c4c2ca');
      // rags of cloud, going over the moon
      paintFog('grave-clouds',(x,y)=>y<8||y>62?0:Math.max(0,wisps(x,y,46,6,31)*3-2)*Math.min(1,(62-y)/14),['#100e4e','#221c84','#4650d0','#807d88'],12);driftFog('grave-clouds',now*0.0022);
      still('graveyard-far',()=>{
        for(const [c,edge,base,amp,s] of [['#181468','#3838bc',74,12,3],['#100e4e','#221c84',84,9,8]])for(let x=0;x<W;x++){const y=Math.round(base-amp*(smoothNoise(x/46,0,s)+0.35*smoothNoise(x/9,1,s)));R(x,y,1,100-y,c);R(x,y,1,1,edge);}
        fence();
      });
      grad('#15481e','#04120a',98,150);
      still('graveyard-ground',()=>{
        mottle(0,99,W,50,110,'#0e3216',3);mottle(0,99,W,40,60,'#1f6028',9);
        for(let i=0;i<70;i++)tuft(noise(i)*W,101+noise(i+90)*46,3+noise(i*3)*3,i*7);
        path();
        bareTree(24,112,66,-1.45,7,5);line(10,74,26,68,'#18141f',3);line(26,68,46,66,'#18141f',2);line(12,73,46,65,'#36323e');line(40,66,50,59,'#18141f');for(const s of [-1,1])poly('#18141f',24+s*2,104,24+s*13,113,24,113);line(20,104,12,112,'#36323e');
        grave(54,111,13,18,'round',-1.5,3);grave(82,107,13,16,'point',1.5,12);grave(36,122,16,20,'square',1,21);grave(74,124,15,21,'cross',2,33);grave(158,109,13,17,'round',1.5,41);
        tomb();
      });
      owl(now);
      // the tomb's door, a place laid at a table carved on it; it slides apart
      const opening=during('tomb opens');
      if(f.tombOpen){
        const by=opening===null?24:Math.floor(part(opening,0.15,1)*24);
        R(216,50,48,64,'#000000');for(let i=0;i<6;i++){R(220+i*2,110-i*8,40-i*5,3,'#26222e');R(220+i*2,110-i*8,40-i*5,1,i<2?'#5a6ee0':'#4a4652');}
        light(240,98,30,'120,160,255',0.34*flicker(now,5));
        if(by<24){const shake=opening!==null&&opening<0.9?Math.floor(now/60)%2:0;ctx.save();ctx.translate(shake,0);leafOfDoor(-1,by);leafOfDoor(1,by);ctx.restore();
          layer(119,()=>puff(opening,240,112,26,44,['#807d88','#a19ea8','#63606c'],4));}
      }else{ctx.drawImage(paintDoorOnce(),0,0);silver(f,now);}
      R(178,72,2,42,'#36190e');R(178,72,1,42,'#7a401c');R(178,72,11,2,'#4a2412');R(178,72,11,1,'#945224');line(180,80,186,74,'#36190e');
      if(!f.lantern){const s=Math.round(Math.sin(now/900)*0.8);R(186+s,74,1,3,'#807d88');R(184+s,77,6,1,'#807d88');R(184+s,78,6,8,'#26222e');R(185+s,79,4,6,'#4a4652');R(185+s,79,1,6,'#a19ea8');R(184+s,86,6,1,'#807d88');}
      layer(110,()=>{   // the open grave, still waiting, or Kevin
        if(f.spade){oval(132,110,13,3.5,'#36190e');oval(131,108,11,3,'#64492c');oval(129,107,7,1.6,'#85653c');
          R(138,97,10,12,'#a68450');R(138,97,10,1,'#dcc288');R(138,97,1,12,'#c4a468');R(147,97,1,12,'#64492c');text('K',143,106,'#24100a');for(const [x,c] of [[125,'#d24024'],[129,'#ffcc40'],[133,'#eca0d8']]){R(x,104,1,4,'#2e7c32');R(x-1,102,3,3,c);R(x,103,1,1,'#ffffff');}}
        else{oval(131,110,17,5,'#36190e');oval(131,109.5,14,3.6,'#0c0a14');oval(131,111,11,1.8,'#000000');R(121,109,8,2,'#861a10');R(121,109,8,1,'#d24024');   // with a cushion in
          oval(151,111,8,3.4,'#4a2412');oval(150,109.5,6,2.4,'#64492c');R(147,108,4,1,'#85653c');}});
      layer(118,()=>{drawPerson('mortimer',112,118,{face:1});if(!f.spade){line(123,82,123,113,'#603016',2);line(123,82,123,113,'#ae682e');R(121,80,6,2,'#945224');poly('#807d88',120,110,128,110,127,117,124,120,121,117);R(120,110,7,1,'#e4e2e8');R(121,111,1,6,'#c4c2ca');}});
      layer(146,()=>{for(const [x,h,s] of [[4,9,2],[40,7,5],[300,10,9],[270,7,4],[318,12,6]])tuft(x,151,h+3,s);});
    },
    atmosphere(now){
      // mist lying among the graves
      paintFog('grave-mist',(x,y)=>y<92||y>140?0:Math.max(0,wisps(x,y,52,7,17)*1.8-1.1)*Math.min(1,(y-92)/8,(140-y)/14),['#26222e','#4a4652','#63606c','#807d88'],23);driftFog('grave-mist',now*0.004);
      bats(now,34);
      for(let i=0;i<5;i++){const t=now/2400+i*9,on=(Math.sin(t*2.3)+1)/2;if(on>0.45){const x=60+i*47+Math.sin(t)*14,y=98+Math.cos(t*1.3+i)*9;R(x,y,1,1,'#a4d458');light(x,y,7,'164,212,88',0.12*on);}}   // fireflies
    },
  });
}
