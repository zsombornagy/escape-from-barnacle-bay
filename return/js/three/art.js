"use strict";

/* ---------- the third island: a garden above, and what hangs under it ---------- */
// How far the two root wheels are turned, left and right, 0 to 2 clicks; the right one starts at 1. And before the last turn.
const turnsNow=()=>{const f=flags();return [f.left===undefined?0:+f.left,f.right===undefined?1:+f.right];};
let turnsWas=[0,1];
{
  const GOLD={shadow:[70,30,80],dark:0.26,light:[255,226,150],bright:0.18},DEEP={shadow:[40,14,70],dark:0.32,light:[255,214,150],bright:0.14};
  const LAWN=['#15481e','#1f6028','#2e7c32','#489a3c','#70b848','#a4d458'],SOIL=['#140806','#24100a','#36190e','#4a2412','#603016','#7a401c'],EARTH=['#140806','#1c0e44','#2a1e12','#3c3024','#524436','#6c5c4a'];
  function afternoon(now,y1){const m=Math.round(y1*0.62);grad('#7894ec','#cce0fc',0,m,true);grad('#cce0fc','#fcd8b4',m,y1,true);circ(286,30,12,'#ffe45c');circ(286,30,9.6,'#fffbd0');paintFog('three-clouds',(x,y)=>y>y1-6?0:Math.max(0,wisps(x,y,64,11,33)*2.6-1.6),['#eca0d8','#fcd8b4','#ffffff'],7);driftFog('three-clouds',now*0.002);}
  function lawn(y0,seed){for(let y=y0;y<150;y++)for(let x=0;x<W;x++){const v=2.7+(smoothNoise(x/22,y/7,seed)-0.5)*3.2+(y-y0<2?1:0);R(x,y,1,1,LAWN[clamp(Math.floor(v+fogDither(x,y)-0.4),0,5)]);}for(let i=0;i<26;i++){const x=noise(i+seed)*W,y=y0+4+noise(i*3+seed)*30;R(x,y,2,2,['#ffffff','#ffcc40','#eca0d8'][i%3]);R(x,y+2,1,2,'#1f6028');}}
  function hedge(y,seed){for(let i=0;i<30;i++)foliage(i*11.4,y+noise(i+seed)*4,10,8,LAWN,i*7+seed);}
  const dotted=(x,y,h,c,seed)=>{line(x,y,x,y-h,'#1f6028');leaf(x+(seed%2?2:-2),y-h/2,'#2e7c32','#15481e');R(x-2,y-h-2,5,3,c);R(x-1,y-h-3,3,5,c);R(x,y-h-1,1,1,'#ffcc40');};
  // drawn as if the ceiling were the floor
  const flipped=paint=>{ctx.save();ctx.translate(0,H);ctx.scale(1,-1);paint();ctx.restore();};

  /* ---------- the tree ---------- */
  const TREE=newCanvas(200,150);let treeDone=false;
  function treePicture(){   // on a canvas of its own, its foot at 100,140, so that it can lean
    if(treeDone)return TREE;treeDone=true;const main=ctx;ctx=crisp(TREE.getContext('2d'));
    for(let y=60;y<142;y++){const t=(y-60)/82,w=6+4*t*t*t*3;for(let x=Math.round(100-w);x<100+w;x++)R(x,y,1,1,WOOD[clamp(Math.round(6-(x-100+w)/(2*w)*4.6+(smoothNoise(x/2,y/9,4)-0.5)*2.4),1,7)]);}
    for(const [a,b,c,d] of [[98,84,66,58],[102,78,136,56],[100,70,100,40]]){line(a,b,c,d,'#36190e',5);line(a,b,c,d,'#7a401c',3);}
    for(const [x,y,r,s,k] of [[60,58,30,20,0.1],[140,58,30,20,0.35],[100,62,34,18,0.3],[78,42,30,18,0],[122,42,30,18,0.15],[100,34,30,16,-0.1]])foliage(x,y,r,s,LAWN,x*3+y,-0.2,-0.9,k);
    for(let i=0;i<16;i++){const x=42+noise(i)*116,y=36+noise(i*3)*36;circ(x,y,2.2,'#ae2818');R(x-1,y-2,1,1,'#ec6630');}
    ctx=main;return TREE;
  }
  const lean=()=>{const p=during('the tree leans')??1,at=([l,r])=>(r-l)*0.15,a=at(turnsWas),b=at(turnsNow());return a+(b-a)*p;};   // the roots pull it over
  function paintTree(x,y,now){
    const f=flags(),a=lean()+Math.sin(now/2300)*0.006,slide=during('the boat slides');ctx.save();ctx.imageSmoothingEnabled=false;ctx.translate(x,y);ctx.rotate(a);ctx.drawImage(treePicture(),-100,-140);
    ctx.restore();
    if(!f.boatFree&&slide===null){const d=108;tilted(x+Math.sin(a)*d,y-Math.cos(a)*d,a-0.05,110,60,50,30,()=>{paintDinghy(10,20,now,{});if(!f.crabDown)paintCrab(34,25,{left:[0,Math.floor(now/500)%3?0:3],right:[0,Math.floor(now/500)%3?0:3]});});for(let i=0;i<9;i++)foliage(x+Math.sin(a)*98-36+i*9,y-Math.cos(a)*98+noise(i)*4,7,5,LAWN,i*3,-0.2,-0.9,0.1);}ctx.save();ctx.imageSmoothingEnabled=true;
    if(slide!==null){const s=-1,q=slide*slide;tilted(x+s*(30+q*74),y-108+q*90,s*(0.3+0.5*Math.sin(slide*Math.PI)),110,60,50,30,()=>paintDinghy(10,20,now,{}));}
  }
  function tub(now){const f=flags();shadow(206,133,15,0.35);for(let j=0;j<13;j++){const h=14-j*0.25;for(let x=Math.round(206-h);x<206+h;x++)R(x,120+j,1,1,j===2||j===9?'#807d88':WOOD[clamp(Math.round(6-(x-206+h)/(2*h)*5),1,7)]);}oval(206,120,14,3.2,'#24100a');if(f.tubFull){oval(206,120,12.6,2.6,'#5a6ee0');R(198,119,7,1,'#cce0fc');}
    const fall=during('the crab falls');if(fall!==null&&fall<0.8)paintCrab(150+56*fall/0.8,14+106*Math.pow(fall/0.8,2),{left:[-2,4],right:[2,4]});}
  defineRoom('tree',{
    mood:GOLD,
    draw(now){
      const f=flags();afternoon(now,92);dayWater(now,90,130,W);
      still('three-treefar',()=>{R(80,104,240,12,'#1f6028');hedge(104,3);ctx.clearRect(0,0,80,150);for(const [x,y] of [[84,107],[92,103]])foliage(x,y,9,8,LAWN,x);});
      still('three-treeground',()=>{const g=newCanvas(1,1);for(let y=112;y<150;y++)for(let x=0;x<W;x++){const e=112+Math.max(0,96-x)*0.13+Math.sin(x/9);if(y<e)continue;const v=2.7+(smoothNoise(x/22,y/7,3)-0.5)*3.2+(y-e<2?1.5:0);R(x,y,1,1,LAWN[clamp(Math.floor(v+fogDither(x,y)-0.4),0,5)]);}for(let i=0;i<18;i++){const x=20+noise(i)*290,y=128+noise(i*3)*18;R(x,y,2,2,i%2?'#ffffff':'#ffcc40');}});
      if(f.boatFree&&during('the boat slides')===null){paintDinghy(4,88+Math.round(Math.sin(now/800)),now,{sunk:3});paintCrab(36,94,{});}
      layer(118,()=>{oval(150,122,30,5,'#1f6028');paintTree(150,124,now);for(const [x,s] of [[132,-1],[168,1]]){line(150,118,x,125,'#4a2412',4);line(150,117,x,124,'#7a401c',2);}});
      layer(130,()=>tub(now));
      if(!f.dogHelps)layer(126,()=>{const hop_=now%2600<900?Math.abs(Math.sin(now/110))*3:0;shadow(104,127,11,0.3);drawSprite(Math.floor(now/130)%2?'dog':'dog-up',104,127-hop_,1);if(now%2600<700)text('WOOF',118,94,'#ffffff');});
    },
    atmosphere(now){light(286,30,90,'255,236,170',0.12);motes(now,14,0,30,320,90,'#fffbd0',0.003);for(let i=0;i<4;i++){const p=(now/8200+i/4)%1;if(p<0.96)R(112+i*26+Math.sin(p*11+i*2)*8,58+p*(70+i*3),Math.sin(p*30)>0?2:1,1,i%2?'#a4d458':'#489a3c');}},
  });

  /* ---------- the garden ---------- */
  function gardenStill(){
    R(0,100,W,12,'#1f6028');hedge(100,8);R(246,58,58,50,'#a0bcf4');for(let x=246;x<=304;x+=9)R(x,58,1,50,'#e4e2e8');for(let y=58;y<108;y+=12)R(246,y,58,1,'#e4e2e8');poly('#cce0fc',242,58,275,40,308,58);
    for(let i=0;i<7;i++)foliage(251+i*8,103-noise(i)*3,5,5,LAWN,i*13);for(const y of [76]){R(247,y,56,2,'#c4a468');for(let i=0;i<5;i++){R(250+i*11,y-5,6,5,'#ae682e');R(250+i*11,y-5,6,1,'#dc9e50');leaf(253+i*11,y-8,'#489a3c','#1f6028','#a4d458');}}   // inside: a shelf of seedlings
    for(const [x,l] of [[250,20],[256,28],[284,24],[290,16]])for(let k=0;k<l;k++)R(x+k*0.6,60+(l-k),2,1,'#cce0fc');   // the sky in the glass
    line(242,58,275,40,'#ffffff');line(275,40,308,58,'#ffffff');for(let i=0;i<22;i++){const x=249+noise(i)*52,y=66+noise(i*3)*40;leaf(x,y,'#2e7c32','#15481e','#70b848');if(i%2)circ(x+2,y+3,1.8,'#d24024');}   // the greenhouse, with the tomatoes
    lawn(108,5);
    for(const [x,w] of [[26,62],[202,100]]){for(let y=116;y<131;y++)for(let i=0;i<w;i++)R(x+i-(y-116)*0.2,y,1,1,SOIL[clamp(Math.round(2+(y%4<2?1:0)+(noise(i*3+y*7)-0.5)*2),0,5)]);}
    for(let i=0;i<8;i++){const x=214+i*11;if(i===2||i===6)continue;line(x,124,x-2,117,'#2e7c32');line(x,124,x+2,116,'#489a3c');line(x,124,x,115,'#70b848');}
  }
  function turnip(x,y){for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*0.33,l=26-Math.abs(i-3)*3;line(x,y-8,x+Math.cos(a)*l,y-8+Math.sin(a)*l,'#2e7c32',2);foliage(x+Math.cos(a)*l,y-8+Math.sin(a)*l,6,8,LAWN,i*5);}
    shaded(['#8a3a98','#b050a4','#d474bc','#eca0d8','#ffffff'],x-24,y-14,48,20,(u,v)=>{const dx=(u-x)/23,dy=(v-y+1)/13;return dx*dx+dy*dy>1||v>y+3?null:0.95-dy*0.1-Math.abs(dx+0.3)*0.5-(v-y+13)/26;});}
  globalThis.wholeTurnip=(x,y,k=1)=>{turnip(x,y-26*k);shaded(['#a19ea8','#c4c2ca','#e4e2e8','#ffffff'],x-24,y-26,48,34,(u,v)=>{const t=(v-y+26)/32,w=t<0.5?23:23*Math.pow(1-(t-0.5)*2,0.7);return Math.abs(u-x)>w||t>1?null:0.9-Math.abs((u-x)/w+0.3)*0.5;});line(x,y+4,x+3,y+12,'#c4c2ca',2);};
  function scarecrow(now){const f=flags();R(235,74,3,50,'#603016');R(219,84,35,3,'#7a401c');cloth(['#861a10','#ae2818','#d24024'],4,()=>{});ctx.save();ctx.translate(210,70);cloth(['#24100a','#4a2412','#7a401c','#945224'],6,()=>{poly('#000000',10,13,42,13,44,19,34,20,35,38,18,38,19,20,8,19);},0.8);ctx.restore();for(const x of [218,254])for(let i=0;i<4;i++)line(x,88,x+(x<230?-4:4),86+i*2,'#ecbc70');
    if(f.pumpkinOn){pumpkin(236,80,8);R(232,73,2,2,'#24100a');R(238,73,2,2,'#24100a');for(let i=0;i<4;i++)R(231+i*3,78,2,1+i%2,'#24100a');}else R(234,70,5,5,'#ecbc70');}
  function pumpkin(x,y,r){shaded(['#7a401c','#ae682e','#ec6630','#ff8a28','#ffac30'],x-r,y-r*1.6,r*2+1,r*1.7,(u,v)=>{const dx=(u-x)/r,dy=(v-y+r*0.8)/(r*0.8);return dx*dx+dy*dy>1?null:0.85-Math.abs(Math.sin(dx*5))*0.3-(dx*0.3+dy*0.3);});R(x-1,y-r*1.6-3,2,4,'#2e7c32');}
  defineRoom('garden',{
    mood:GOLD,
    draw(now){
      const f=flags(),pull=during('they pull'),out=during('out it comes');afternoon(now,102);still('three-garden',gardenStill);
      // flowers in a straight row, but for where something's been buried
      layer(119,()=>{for(let i=0;i<7;i++){const x=32+i*8;if(i===3||i===4){if(!f.boneDug){oval(x,122,5,2.6,'#7a401c');line(x,121,x+(i===3?-5:6),115,'#1f6028');R(x+(i===3?-7:5),113,4,3,'#eca0d8');}else if(i===3)oval(x+4,122,8,3,'#140806');}else dotted(x,121,9,['#d24024','#ffcc40','#eca0d8'][i%3],i);}});
      layer(120,()=>scarecrow(now));if(!f.pumpkinOn)layer(128,()=>pumpkin(286,132,9));
      if(!f.pumpkinOn)for(const [x,k] of [[216,0],[262,1],[276,2]])layer(127,()=>{const p=Math.floor(now/300+k*1.7)%5<2;drawSprite(p?'crow-peck':'crow',x,126,k%2?-1:1);});
      const fly=during('the crows go');if(fly!==null)for(let k=0;k<3;k++){const x=230+k*22+fly*90,y=112-fly*130-k*6,u=Math.floor(now/80+k)%2;layer(140,()=>{R(x,y,6,3,'#0c0a14');line(x+2,y,x-4,y+(u?-5:4),'#0c0a14',2);line(x+4,y,x+10,y+(u?-5:4),'#0c0a14',2);});}
      if(!f.turnipOut||out!==null)layer(126,()=>{if(out!==null){oval(160,124,24,5,'#140806');wholeTurnip(160-out*30,118-Math.sin(out*Math.PI)*34+out*8);}else{const w=pull!==null?Math.sin(now/50)*1.5:0;oval(160,126,28,5,'#36190e');turnip(160+w,122-(pull??0)*3);}});
      else{layer(118,()=>{oval(160,124,26,6,'#7a401c');oval(160,124,23,5,'#140806');for(const x of [150,166]){R(x,112,2,14,'#7a401c');R(x,112,1,14,'#c8823c');}for(const y of [114,119])R(150,y,18,2,'#945224');});layer(134,()=>{shadow(104,137,30,0.35);tilted(106,128,-1.25,90,100,45,68,()=>wholeTurnip(45,78));});}
      if(trying==='pull'){   // the whole row of them, each holding on to the one in front
        const s=Math.round(Math.sin(now/110)*1.5);layer(133,()=>{let x=208+s;if(f.pumpkinOn){drawPerson('may',x,133,{face:-1});x+=26;}else drawPerson('may',118,126,{face:1});if(f.dogHelps){drawSprite('dog-free',x,134,-1);x+=24;}if(f.crabDown)paintCrab(x,134,{left:[-2,1]});});
      }else{if(!f.sisters)layer(125,()=>drawPerson('may',118,126,{face:1}));else layer(122,()=>drawPerson('may',124,126,{face:1}));if(f.dogHelps&&!f.sisters)layer(133,()=>{shadow(38,146,11,0.3);drawSprite(Math.floor(now/170)%4<2?'dog-free':'dog-free-up',38,146,1);});if(f.crabDown&&!f.boatFree)layer(134,()=>paintCrab(72,144,{}));}
      if(!f.trowelT)layer(135,()=>{oval(93,136,7,2,'#24100a');R(91,117,4,8,'#ae2818');R(91,117,1,8,'#ec6630');R(91,116,4,1,'#5e100a');R(92,125,2,3,'#63606c');poly('#a19ea8',88,128,98,128,97,134,93,137,89,134);poly('#e4e2e8',88,128,91,128,92,135,89,133);R(87,136,12,1,'#4a2412');});
      if(trying==='reunion'||f.boatFree)layer(119,()=>{Screen.unlit(()=>{ctx.save();ctx.beginPath();ctx.rect(130,40,60,84);ctx.clip();drawPerson('june',156,148,{face:-1});ctx.restore();});speaksAt('june',158,84);});
    },
    atmosphere(now){light(286,30,90,'255,236,170',0.12);for(let i=0;i<4;i++){const x=60+i*70+Math.sin(now/900+i*2)*30,y=84+Math.sin(now/600+i)*14,u=Math.floor(now/120+i)%2;R(x,y,1,2,'#24100a');R(x-(u?2:1),y-1,u?2:1,2,i%2?'#ffffff':'#ffcc40');R(x+1,y-1,u?2:1,2,i%2?'#ffffff':'#ffcc40');}},
  });

  /* ---------- the well ---------- */
  defineRoom('well',{
    mood:GOLD,
    draw(now){
      const f=flags();afternoon(now,100);dayWater(now,96,112);still('three-wellfar',()=>{for(const [x,y,r,h] of [[40,112,80,36],[250,114,100,30]])for(let u=x-r;u<x+r;u++){const top=y-h*Math.sqrt(1-Math.pow((u-x)/r,2));for(let v=Math.floor(top);v<y;v++){const k=3.4-(v-top)/16+(smoothNoise(u/15,v/6,x)-0.5)*2.6-(Math.abs((u-x)*0.5+(v-top)*1.6)%17<1.2&&v-top>4?1:0);R(u,v,1,1,LAWN[clamp(Math.floor(k+fogDither(u,v)-0.4),1,5)]);}R(u,top,1,1,'#a4d458');}
        for(const [u,v,r] of [[14,92,5],[22,95,4],[96,92,5],[286,90,6],[276,93,4],[222,88,4],[304,95,5]])foliage(u,v,r,r*0.9,LAWN,u*3);
        R(48,44,20,36,'#efdcae');R(48,44,4,36,'#ffffff');R(64,44,4,36,'#c4a468');poly('#ae2818',44,45,58,32,72,45);R(55,68,6,12,'#603016');});
      const a=now/3800;for(let i=0;i<4;i++){const t=a+i*Math.PI/2,x=58+Math.cos(t)*24,y=46+Math.sin(t)*24;line(58,46,x,y,'#603016');line(58+Math.cos(t+0.16)*8,46+Math.sin(t+0.16)*8,58+Math.cos(t+0.16)*24,46+Math.sin(t+0.16)*24,'#ffffff',2);line(58+Math.cos(t+0.26)*8,46+Math.sin(t+0.26)*8,58+Math.cos(t+0.26)*24,46+Math.sin(t+0.26)*24,'#e4e2e8',2);}circ(58,46,2,'#24100a');
      still('three-wellground',()=>lawn(110,12));
      layer(124,()=>{shadow(160,127,30,0.35);for(const x of [138,180]){R(x,70,4,40,'#603016');R(x,70,1,40,'#c8823c');}roof(148,174,56,130,192,72,0,TILES,4);R(136,82,50,3,'#7a401c');for(let i=0;i<5;i++)oval(156+i*2,83,1.6,4.6,i%2?'#c4a468':'#a68450');{const s=Math.sin(now/1000)*1.4;line(160,86,160+s,97,'#c4a468');R(157+s,97,7,6,'#ae682e');R(157+s,97,7,1,'#ecbc70');R(157+s,100,7,1,'#4a4652');R(162+s,97,2,6,'#603016');}line(186,83,190,83,'#a19ea8');line(190,83,190,89,'#a19ea8',2);
        stones(136,104,50,22,STONE,5,0.9);oval(161,104,25,5,'#a19ea8');oval(161,104,21,3.8,f.tapOpen?'#0c0a14':'#2c28a0');if(!f.tapOpen){R(150,103,9,1,'#a0bcf4');const g=(now/2300)%1;if(!f.glassesT&&g<0.22)sparkle(170,105,now,3);}});
      if(!f.canT)layer(130,()=>canAt(226,132));
      layer(122,()=>{R(36,108,44,3,'#c8823c');R(36,98,44,3,'#ae682e');for(const x of [39,74])R(x,98,3,24,'#603016');});
    },
    atmosphere(now){light(286,30,90,'255,236,170',0.12);for(let i=0;i<4;i++){const x=70+i*62+Math.sin(now/1000+i*2)*26,y=88+Math.sin(now/640+i)*12,u=Math.floor(now/130+i)%2;R(x,y,1,2,'#24100a');for(const s of [-1,1])R(s<0?x-(u?2:1):x+1,y-1,u?2:1,2,['#ec6630','#ffffff','#ffcc40','#a0bcf4'][i]);}},
  });
  function canAt(x,y){R(x-7,y-10,13,10,'#1c849c');R(x-7,y-10,3,10,'#6cccca');R(x-7,y-10,13,1,'#b0ece4');line(x+6,y-3,x+14,y-10,'#12607c',2);R(x+12,y-12,4,3,'#6cccca');for(let i=0;i<8;i++)R(x-7+i*1.6,y-13-Math.sin(i/7*Math.PI)*3,2,2,'#12607c');}

  /* ---------- below ---------- */
  function cave(seed){for(let y=0;y<150;y++)for(let x=0;x<W;x++){const v=2.4+(smoothNoise(x/16,y/9,seed)-0.5)*3.4+(smoothNoise(x/5,y/4,seed+3)-0.5)*1.2-Math.max(0,Math.abs(x-160)-110)/40;R(x,y,1,1,EARTH[clamp(Math.floor(v+fogDither(x,y)-0.4),0,5)]);}
    for(let i=0;i<14;i++){const x=noise(i+seed)*W,y=30+noise(i*3+seed)*76;boulder(x,y,5+noise(i)*5,4,EARTH.slice(1),i);}}
  function caveFloor(seed){for(let y=112;y<150;y++)for(let x=0;x<W;x++){const v=3+(smoothNoise(x/20,y/6,seed)-0.5)*3-(y<114?-1.4:0);R(x,y,1,1,SOIL[clamp(Math.floor(v+fogDither(x,y)-0.4),0,5)]);}}
  const hangRoot=(x,y,l,seed,w=2)=>{let px=x,py=y;for(let i=0;i<l;i+=3){const nx=x+Math.sin(i/7+seed)*3+(noise(seed+i)-0.5)*2,ny=y+i;line(px,py,nx,ny,'#4a2412',Math.max(1,w*(1-i/l)));line(px,py,nx,ny,'#a68450');px=nx;py=ny;}};
  // June's kitchen: her floor is the ceiling, so all of it is painted upside down
  function juneFloor(){
    boards(118,150,'#7a401c','#36190e','#ae682e',160,'#603016');R(0,116,W,3,'#24100a');oval(160,134,58,9,'#2c28a0');oval(160,134,52,7.4,'#5a6ee0');oval(160,134,38,5,'#2c28a0');
    // a dresser with plates, a table laid for two, a stove
    R(20,76,46,46,'#4a2412');planks(22,78,42,42,WOOD.slice(2,8),4);for(const y of [88,102]){R(22,y,42,2,'#24100a');for(let i=0;i<4;i++){circ(28+i*10,y-5,3.6,'#ffffff');circ(28+i*10,y-5,2,'#7894ec');}}
    R(226,100,48,3,'#c8823c');R(230,103,3,22,'#603016');R(267,103,3,22,'#603016');for(const x of [238,258]){oval(x,99,6,1.6,'#ffffff');R(x-2,95,4,3,'#a0bcf4');}R(247,93,3,7,'#dc9e50');
    for(const x of [214,280]){R(x,106,10,3,'#ae682e');R(x+(x<240?0:8),92,2,30,'#945224');R(x+(x<240?8:0),108,2,14,'#7a401c');}
  }
  defineRoom('under',{
    mood:DEEP,
    draw(now){
      const f=flags();still('three-under',()=>{cave(5);caveFloor(8);flipped(juneFloor);for(const [x,l] of [[74,30],[92,18],[210,22]])hangRoot(x,34,l,x);});
      for(const [k,x] of [90,133,188].entries()){const t=(now+k*2100)%6300,y=t<700?-Math.round(Math.abs(Math.sin(t/110))*3):0;for(let v=0;v<30;v++){const w=v<20?5-v*0.08:Math.max(1,3.4-(v-20)*0.3);R(x-w/2,38+v+y,w,1,'#ec6630');R(x-w/2,38+v+y,1,1,'#ffac30');}for(let i=0;i<4;i++)R(x-2+i%2*2,42+i*6+y,2,1,'#ae2818');line(x,68+y,x,72+y,'#dc9e50');if(t<700&&y)R(x+3,42-y*4,1,1,'#7a401c');}   // May's carrots, from underneath
      // lamps that stand up from the floor, because they hang down for her
      for(const x of [60,262]){layer(124,()=>{line(x,124,x,106,'#a19ea8');circ(x,103,5,'#ffcc40');circ(x,102,3.4,'#fffbd0');R(x-6,106,13,2,'#ae2818');});}
      layer(100,()=>{if(!f.turnipOut){wholeTurnip(160,44);}else{poly('#fcd8b4',144,0,176,0,180,36,140,36);R(144,0,32,34,'#a0bcf4');for(const x of [153,166]){R(x,0,2,122,'#7a401c');R(x,0,1,122,'#c8823c');}for(let y=8;y<120;y+=9)R(153,y,15,2,'#945224');}});
      if(!f.sisters)layer(102,()=>{const x=110,by=34;ctx.save();ctx.translate(0,by*2);ctx.scale(1,-1);drawPerson('june',x,by,{face:1});ctx.restore();speaksAt('june',x,112);});
    },
    atmosphere(now){light(60,102,50,'255,220,130',0.24);light(262,102,50,'255,220,130',0.24);if(flags().turnipOut)for(let i=0;i<5;i++)light(160,16+i*24,22+i*3,'255,240,190',0.16);motes(now,14,120,10,80,110,'#f6da9c',0.004);},
  });

  // little green lights that crawl along the walls, with a thread hanging from each
  function glowworms(now,n){for(let i=0;i<n;i++){const x=Math.round(14+noise(i+3)*292+Math.sin(now/2600+i*2)*5),y=Math.round(16+noise(i*3+1)*70),on=Math.sin(now/800+i*1.9);if(on>-0.6){R(x,y,2,1,on>0.3?'#d4ec84':'#70b848');for(let k=1;k<5;k+=2)R(x,y+k+1,1,1,'#34aab4');}}}
  function rootWheel(x,y,turn,c,now){const a=turn*0.9;circ(x,y,15,'#24100a');for(let i=0;i<40;i++){const t=i/40*Math.PI*2;R(x+Math.cos(t)*13-1,y+Math.sin(t)*13-1,3,3,i%2?c[0]:c[1]);}for(let i=0;i<3;i++){const t=a+i*Math.PI/3;line(x-Math.cos(t)*12,y-Math.sin(t)*12,x+Math.cos(t)*12,y+Math.sin(t)*12,'#c8823c',2);}circ(x,y,3,'#dc9e50');for(let i=0;i<6;i++){const t=a+i*Math.PI/3;R(x+Math.cos(t)*16-1,y+Math.sin(t)*16-1,3,3,'#ecbc70');}R(x-3,y+14,6,16,'#4a2412');R(x-3,y+14,1,16,'#945224');}
  defineRoom('roots',{
    mood:DEEP,
    draw(now){
      const f=flags(),p=during('the tree leans')??1,[l,r]=turnsNow().map((v,i)=>turnsWas[i]+(v-turnsWas[i])*p);
      still('three-roots',()=>{cave(11);caveFloor(4);for(let i=0;i<9;i++)hangRoot(120+i*10,0,16+noise(i)*24,i*3);});
      // the foot of the trunk comes through the roof, and its two great roots go to the two wheels
      for(let y=0;y<34;y++){const w=17-y*0.2;for(let x=Math.round(160-w);x<160+w;x++)R(x,y,1,1,WOOD[clamp(Math.round(5.4-(x-160+w)/(2*w)*4+(smoothNoise(x/3,y/9,4)-0.5)*2),0,7)]);}
      for(const [x,k,c] of [[92,l,['#ae2818','#ec6630']],[228,r,['#2c28a0','#5a6ee0']]]){const s=x<160?-1:1;let px=160+s*12,py=28;const sag=26-k*11;for(let i=1;i<=30;i++){const t=i/30,nx=160+s*12+(x-160-s*12)*t,ny=28+(76-28)*t+Math.sin(t*Math.PI)*sag;line(px,py,nx,ny,'#4a2412',6);line(px,py-1,nx,ny-1,'#945224',3);px=nx;py=ny;}layer(118,()=>rootWheel(x,90,k*2,c,now));layer(119,()=>{R(x-12,118,24,8,'#24100a');for(let i=0;i<2;i++){circ(x-5+i*10,122,2.6,i<Math.round(k)?'#ffcc40':'#4a2412');if(i<Math.round(k))R(x-6+i*10,121,1,1,'#ffffff');}});}
      for(const x of [30,290])layer(124,()=>{line(x,124,x,106,'#a19ea8');circ(x,103,5,'#ffcc40');circ(x,102,3.4,'#fffbd0');R(x-6,106,13,2,'#ae2818');});
      if(f.sisters&&!f.boatFree)layer(100,()=>{ctx.save();ctx.translate(0,8);ctx.scale(1,-1);drawPerson('june',186,4,{face:-1});ctx.restore();speaksAt('june',190,82);});
    },
    atmosphere(now){light(30,102,50,'255,220,130',0.24);light(290,102,50,'255,220,130',0.24);glowworms(now,9);},
  });

  defineRoom('tunnel',{
    mood:DEEP,
    draw(now){
      const f=flags(),run=during('the tap runs');
      still('three-tunnel',()=>{cave(21);caveFloor(14);for(let i=0;i<8;i++)hangRoot(20+i*40,0,12+noise(i)*18,i);
        // the underside of the well: a great barrel of stones, with a pipe and a tap
        stones(64,0,58,64,STONE,9);for(const y of [14,46]){R(62,y,62,4,'#63606c');R(62,y,62,1,'#c4c2ca');}R(88,64,10,14,'#4a4652');R(88,64,2,14,'#a19ea8');R(84,76,18,8,'#63606c');R(84,76,18,1,'#c4c2ca');R(88,84,10,6,'#4a4652');R(102,78,6,4,'#807d88');
        for(let x=70;x<130;x++){R(x,118+Math.sin(x/9),1,5,'#140806');}});
      if(f.ringOn){const a=run!==null?run*9:0;for(let i=0;i<24;i++){const t=i/24*Math.PI*2;R(110+Math.cos(t)*5,80+Math.sin(t)*7,2,2,i%6?'#d24024':'#ec6630');}line(107,80+Math.sin(a)*5,115,80-Math.sin(a)*5,'#ae2818');}else{R(107,78,4,4,'#c4c2ca');R(108,79,2,2,'#26222e');}
      if(!f.tapOpen&&run===null){const t=now%2600;if(t<520)R(92,89+31*Math.pow(t/520,2),2,3,'#a0bcf4');else if(t<720)for(const d of [-4,-1,3])R(92+d,119-Math.abs(d)*0.6,1,1,'#cce0fc');}   // drip
      if(run!==null){for(let y=90;y<120;y++)R(89+Math.sin(y/3+now/60),y,8,1,(y+Math.floor(now/40))%3?'#a0bcf4':'#ffffff');for(let i=0;i<10;i++)R(84+noise(i+Math.floor(now/90))*18,114+noise(i*3)*5,2,2,'#cce0fc');}
      if(f.tapOpen)for(let x=72;x<128;x++)R(x,120+Math.sin(x/9),1,2,x%7<2?'#cce0fc':'#5a6ee0');
      if(f.tapOpen&&!f.glassesT&&(run===null||run>0.8))layer(122,()=>{for(const x of [90,101]){circ(x,120,4.6,'#ae682e');circ(x,120,4,'#ffcc40');circ(x,120,2.8,'#cce0fc');R(x-2,118,2,1,'#ffffff');}R(94,119,4,1,'#ffcc40');line(105,119,109,115,'#dc9e50');const g=(now/2000)%1;if(g<0.25)sparkle(103,118,now,2);});
      // the mole's bed: letters, letters, letters
      layer(118,()=>{oval(236,120,44,6,'#140806');if(!f.moleReads){for(let i=0;i<46;i++){const x=196+noise(i)*74,y=106+noise(i*3)*13,c=i%2?'#eca0d8':'#a0bcf4';R(x,y,9,6,c);R(x,y,9,1,'#ffffff');line(x,y,x+4,y+3,i%2?'#b050a4':'#4650d0');line(x+8,y,x+4,y+3,i%2?'#b050a4':'#4650d0');}}else{for(let i=0;i<20;i++)foliage(200+noise(i)*70,112+noise(i*3)*7,6,3,['#4a2412','#7a401c','#ae682e','#dc9e50'],i);}});
      layer(121,()=>drawPerson('mole',236,118,{face:-1,sprite:f.moleSpecs?'mole-specs':'mole'}));
      layer(124,()=>{line(292,124,292,106,'#a19ea8');circ(292,103,5,'#ffcc40');circ(292,102,3.4,'#fffbd0');R(286,106,13,2,'#ae2818');});
    },
    atmosphere(now){glowworms(now,6);light(292,102,70,'255,220,130',0.26);light(110,80,30,'255,220,130',0.12);},
  });
}
