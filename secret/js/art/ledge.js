"use strict";

/* ---------- the ledge, halfway up the mountain ---------- */
{
  const ROCK=['#0c0a14','#18141f','#26222e','#36323e','#4a4652','#63606c','#807d88'];
  const cliff=y=>150-y*0.1+10*Math.sin(y/13)+5*Math.sin(y/5),brink=x=>139-x*0.02+3*Math.sin(x/17)+(noise(Math.floor(x/3))-0.5)*2;
  // the island from above, with fog lying in the valleys, the village's lights, and the sea to the edge of the world
  function view(){
    for(let y=72;y<114;y++)for(let x=0;x<176;x++){const t=(y-72)/42;R(x,y,1,1,t<0.05?'#4650d0':t+fogDither(x,y)*0.3<0.3?'#181468':'#100e4e');}
    for(let i=0;i<30;i++)R(noise(i)*170,75+noise(i*3)*22,4+noise(i*5)*9,1,'#2c28a0');for(let i=0;i<14;i++)R(52+noise(i)*18-(i%5),75+i*1.7,3+noise(i*7)*6,1,'#a0bcf4');   // the moon's path
    poly('#0c0a14',112,77,117,80,130,80,134,76,130,77);for(const [x,h] of [[118,9],[123,12],[128,8]]){R(x,77-h,1,h,'#26222e');R(x-2,78-h,5,h-3,'#63606c');R(x-2,78-h,1,h-3,'#a19ea8');}R(123,63,3,2,'#807d88');
    for(let x=0;x<176;x++){const top=Math.round(97-13*Math.sin((x+16)/52)-5*smoothNoise(x/9,0,4)-(x>100?(x-100)*0.05:0));for(let y=top;y<114;y++){const u=smoothNoise(x/3,y/2,9);R(x,y,1,1,y<top+1?'#2e7c32':u>0.66?'#1f6028':u>0.4?'#0e3216':'#04120a');}}
    for(let x=112;x<150;x++)R(x,98-Math.sin((x-112)/12)*2,1,2,'#a68450');
    for(const [x,y] of [[66,88],[72,89],[69,91],[77,90]]){R(x,y-2,5,3,'#221c84');R(x-1,y-3,7,1,'#4650d0');R(x+2,y-1,2,1,'#ffcc40');}R(22,80,2,8,'#c4c2ca');R(22,79,2,2,'#fff290');R(22,83,2,2,'#ae2818');
  }
  function rockface(){
    for(let y=0;y<116;y++)for(let x=134;x<W;x++){const e=cliff(y);if(x<e)continue;
      // slabs of it, split by cracks that run down to the left, each slab turned its own way to the moon
      const wob=(smoothNoise(x/11,y/11,80)-0.5)*12,u=(x+y*0.55+wob)/19,k=Math.floor(u),f=u-k,vv=(y-x*0.25+wob+k*31)/23,m=Math.floor(vv),g=vv-m,t=noise(k*7.3+m*13.1);
      let v=2+t*2.2+(f<0.12?1.6:f>0.9?-2.2:0)+(g<0.09?1.3:g>0.93?-1.6:0)+(smoothNoise(x/2,y/2,5)-0.5)*0.9;if(x<e+2)v=5.6;else if(x<e+4)v+=1;v-=Math.max(0,(x-250)/90);
      R(x,y,1,1,ROCK[clamp(Math.round(v),0,6)]);}
    for(let i=0;i<20;i++){const x=160+noise(i)*156,y=16+noise(i*3)*84;if(x>200&&x<256&&y>44)continue;tuft(x,y,5,i*3,['#0c0a14','#0c0a14','#0e3216','#15481e','#1f6028','#2e7c32']);}
    for(let y=112;y<150;y++)for(let x=0;x<W;x++){const end=brink(x),u=smoothNoise(x/9,y/3,12)+smoothNoise(x/3,y/2,2)*0.4;R(x,y,1,1,y>end+3?(y>end+9?ROCK[0]:ROCK[1]):y>end?ROCK[2]:y<114?ROCK[5]:ROCK[clamp(Math.round(2.4+u*2.4-(y-114)/40),2,5)]);}
    for(const [x,y,r,s] of [[262,113,10,4],[276,115,6,9],[312,117,12,2],[146,114,8,6],[34,138,6,3]]){oval(x+2,y+r*0.4,r*1.2,r*0.3,ROCK[1]);boulder(x,y,r,r*0.8,ROCK,s);}
    for(let i=0;i<30;i++)tuft(noise(i)*W,115+noise(i*7)*22,3+noise(i)*3,i*5);for(const [x,y] of [[128,120],[131,118],[56,126],[300,134]]){R(x,y,2,2,'#ffffff');R(x,y+2,1,2,'#2e7c32');}
  }
  function door(){
    // an arch cut into the rock, with a lintel somebody has carved a cook's hat on
    R(200,48,54,68,'#0c0a14');stones(198,46,8,70,ROCK.slice(0,7),3,1.2);stones(248,46,8,70,ROCK.slice(0,7),7,1.2);shaded(ROCK.slice(2),194,38,66,11,(x,y)=>y<39?1:y>47?0:0.5+(smoothNoise(x/5,y/3,3)-0.5)*0.6);
    circ(222,42,3,'#a19ea8');circ(227,41,3.4,'#c4c2ca');circ(232,42,3,'#a19ea8');R(222,43,11,4,'#a19ea8');R(222,46,11,1,'#4a4652');
  }
  const IRON=['#18141f','#26222e','#36323e','#4a4652','#63606c','#807d88'];
  function ironDoor(){
    shaded(IRON,206,54,42,62,(x,y)=>0.5+(x<207?0.5:x>246?-0.4:0)+(y<55?0.4:0)+(smoothNoise(x/5,y/7,3)-0.5)*0.5+(noise(x+y*3)-0.5)*0.08);
    for(let i=0;i<16;i++){const x=208+noise(i)*36,y=58+noise(i*3)*50;R(x,y,1,3+noise(i*5)*9,'#603016');}   // rust
    for(const y of [59,99]){R(204,y,40,5,'#26222e');R(204,y,40,1,'#807d88');for(let x=208;x<244;x+=8){R(x,y+1,2,2,'#a19ea8');R(x+1,y+2,1,1,'#18141f');}}
    R(208,67,38,20,'#36323e');R(208,67,38,1,'#18141f');R(208,86,38,1,'#63606c');text('KITCHEN',227,76,'#e4e2e8');text('STAFF ONLY',227,85,'#a19ea8');
    R(237,90,7,8,'#26222e');R(237,90,7,1,'#807d88');circ(240.5,93,1.4,'#000000');R(240,93,1,4,'#000000');
  }
  // the goat stands at [x,y]; he looks left, chews, flicks an ear, and shifts his feet
  const FLEECE=['#453320','#64492c','#85653c','#a68450','#c4a468','#dcc288','#efdcae'];
  for(const [id,shorn] of [['goat',false],['goat-combed',true]])figure(id,52,54,()=>{
    for(const [x,c] of [[24,0],[39,0]]){R(x,42,3,10,FLEECE[c]);R(x,50,3,3,'#0c0a14');}
    shaded(FLEECE,14,18,36,32,(x,y)=>{const u=(x-32)/17,top=22-3*Math.sqrt(Math.max(0,1-u*u))-(x<22?(22-x)*0.6:0),hang=shorn?40+Math.sin(x/3):43+noise(Math.floor(x/2)*3.1)*7;if(Math.abs(u)>1||y<top||y>hang-Math.abs(u)**4*8)return null;
      return shorn?0.86-(y-top)/30-Math.abs(u+0.2)*0.18+(smoothNoise(x/2.5,y/2.5,3)-0.5)*0.3:0.88-(y-top)/44+(noise(Math.floor((x+Math.sin(y/5))/1.6)*5.3)-0.5)*0.75-(y>hang-3?0.25:0);});
    shaded(FLEECE,3,4,26,34,(x,y)=>{const t=(y-5)/30,mid=11+t*11,half=4.2+t*6.5,end=shorn?34:33+noise(Math.floor(x/2)*2.7)*5;return t<0||y>end||Math.abs(x-mid)>half?null:0.86-(x-mid)/half*0.22-t*0.18+(noise(Math.floor((x-t*11)/1.6)*4.1+9)-0.5)*(shorn?0.25:0.6);});   // his neck, and the ruff on it
    for(const [x,c] of [[19,2],[43,2]]){R(x,41,4,10,FLEECE[c]);R(x,41,1,10,FLEECE[4]);R(x,50,4,3,'#18141f');R(x,50,1,3,'#4a4652');}
    R(47,18,4,3,FLEECE[5]);R(49,16,3,3,FLEECE[6]);
  });
  figure('goat-head',36,34,()=>{   // without its lower jaw
    const horn=(dx,dy,[dark,mid,lit])=>{for(let i=0;i<34;i++){const a=-2.2+i*0.115,r=9.5-i*0.07,x=22+dx+Math.cos(a)*r,y=12+dy+Math.sin(a)*r,w=Math.max(1,Math.round(4.4-i*0.1));R(x,y,w,w,i%3===2?dark:mid);if(i%3!==2)R(x,y,w,1,lit);}};
    horn(3,2,['#26222e','#4a4652','#63606c']);horn(-1,3,['#4a4652','#a19ea8','#e4e2e8']);
    shaded(FLEECE,1,8,23,18,(x,y)=>{const t=(x-1)/21,mid=20-t*6,half=3+Math.min(1,t*1.5)*2.6+(t>0.6?0.8:0);return t<0||t>1||Math.abs(y-mid)>half||t>0.96&&Math.abs(y-mid)>3?null:0.78-(y-mid)/half*0.26+(t<0.2?-0.15:0)+(noise(x*3+y*7)-0.5)*0.1;});
    R(1,18,3,3,'#a05a40');R(1,18,2,1,'#0c0a14');R(3,21,6,1,'#64492c');
    R(12,11,5,1,'#64492c');R(12,12,4,3,'#ffe45c');R(12,13,4,1,'#0c0a14');R(12,15,4,1,'#a68450');R(16,12,1,3,'#64492c');
  });
  paintGoat=(x,y,now,{chewing=false,combed=false,step=0}={})=>{
    const jaw=chewing||mouthOpen('goat')?[0,1,2,1][Math.floor(now/150)%4]:0,nod=chewing?Math.floor(now/600)%2:now%5200<500?1:0,ear=now%3300<160?2:0,left=x-26+4,top=y-53;
    shadow(x+4,y,22,0.4);
    ctx.drawImage(spriteCanvas(combed?'goat-combed':'goat'),left,top-(step%2));
    const hx=left-6,hy=top-5+nod-(step%2);
    // the jaw goes round as he chews, and his beard goes with it
    R(hx+4+(jaw%2),hy+22+jaw,10,3,FLEECE[3]);R(hx+4+(jaw%2),hy+22+jaw,10,1,FLEECE[1]);for(let i=0;i<5;i++)R(hx+7+i+(jaw%2),hy+25+jaw,1,8-Math.abs(i-2)*2,i%2?FLEECE[4]:FLEECE[6]);
    ctx.drawImage(spriteCanvas('goat-head'),hx,hy);poly(FLEECE[2],hx+19,hy+15,hx+29,hy+17-ear*2,hx+27,hy+21-ear*2,hx+19,hy+19);line(hx+19,hy+15,hx+28,hy+17-ear*2,FLEECE[5]);R(hx+22,hy+17-ear,4,1,'#c47a54');
    speaksAt('goat',x-14,y-66);
  };
  function sign(){
    R(84,90,4,27,'#4a2412');R(84,90,1,27,'#945224');tuft(82,118,5,3);tuft(89,118,6,7);
    // a bite out of it, down the right-hand side
    const bite=y=>105-[0,0,2,5,8,9,8,5,4,7,10,11,9,6,3,2,2,3,4][y-72]*0.9;
    for(let y=72;y<91;y++){const e=Math.round(bite(y));for(let x=62;x<e;x++)R(x,y,1,1,y===72?'#c4a468':y===90?'#4a2412':x===e-1?'#dcc288':y===81?'#4a2412':noise(Math.floor(x/9)+y*3)>0.7?'#64492c':'#85653c');}
    text('BEWARE',81,80,'#24100a');text('OF THE G',79,89,'#861a10');for(const [x,y] of [[98,116],[104,119],[95,120]])R(x,y,3,1,'#a68450');
  }
  defineRoom('ledge',{
    mood:{shadow:[10,18,64],dark:0.36,light:[196,214,255],bright:0.14},
    draw(now){
      const f=flags();
      nightSky(now,74,['#05041c','#3838bc']);
      light(58,30,40,'150,180,255',0.18);circ(58,30,8,'#e4e2e8');circ(55,28,2,'#c4c2ca');R(61,33,2,1,'#c4c2ca');
      paintFog('ledge-clouds',(x,y)=>y<20||y>72?0:Math.max(0,wisps(x,y,60,6,41)*2.8-1.8),['#221c84','#3838bc','#7894ec','#a0bcf4'],5);driftFog('ledge-clouds',now*0.003);
      still('ledge-view',view);
      paintFog('ledge-low',(x,y)=>y<82||y>108?0:Math.max(0,wisps(x,y,48,5,6)*2-1.1)*Math.min(1,(y-82)/6,(108-y)/6),['#4650d0','#7894ec','#a0bcf4','#cce0fc'],2);
      ctx.save();ctx.beginPath();ctx.rect(0,0,150,114);driftFog('ledge-low',now*0.002);ctx.restore();
      still('ledge-rock',()=>{rockface();door();});
      still('ledge-crack',()=>{for(let i=0;i<40;i++){const y=8+i,x=287+Math.sin(i/4)*3+Math.sin(i/9)*4,w=5*Math.sin(Math.min(1,i/40)*Math.PI)+1;R(x-1,y,w+3,1,'#0c0a14');R(x,y,w,1,'#000000');}for(let i=0;i<40;i++)R(280+noise(i)*20,noise(i*3)*18,2,1,'#0c0a14');});   // black with soot
      const swing=during('door swings');
      if(f.kitchenOpen){
        R(206,54,42,62,'#000000');for(let i=0;i<4;i++)R(214+i*2,108-i*7,30-i*5,1,f.fire?'#603016':'#26222e');light(228,94,30,f.fire?'255,150,50':'120,140,200',0.3);
        const w=Math.round(42-(swing===null?1:swing)*32);paintOnce('ledge-door',ironDoor);ctx.drawImage(STILL['ledge-door'],204,54,44,62,204,54,w,62);R(204+w,54,1,62,'#807d88');
      }else still('ledge-door',ironDoor);
      still('ledge-sign',sign);
      layer(118,()=>{   // he crosses to his new place with the paper in his mouth, or comes at you head first
        const walk=during('goat moves over'),butts=during('goat butts'),x=walk!==null?214+68*walk:butts!==null?214-20*Math.sin(butts*Math.PI):f.goatFed?282:214,step=walk!==null?Math.floor(walk*14):butts!==null?1:0;
        paintGoat(x,119,now,{chewing:!!f.goatFed||now%9000<4200,combed:!!f.wool,step});
        if(f.goatFed){const eaten=Math.floor(now/1500)%5,hx=x-33;R(hx-2,83,8,9-eaten,'#ffffff');R(hx-2,83,1,9-eaten,'#c4c2ca');for(let i=0;i<3-eaten/2;i++)R(hx,85+i*2,5,1,'#807d88');}});
      const comb=during('wool flies');if(comb!==null)layer(121,()=>{for(let i=0;i<14;i++){const a=noise(i)*6.28,d=comb*30*(0.4+noise(i*3));circ(278+Math.cos(a)*d,98+Math.sin(a)*d*0.6-comb*10+comb*comb*14,2.6,i%2?'#efdcae':'#dcc288');}});
      if(f.done||f.fire)for(let i=0;i<14;i++){const t=(now/3400+i/14)%1,w=3+t*11;ctx.globalAlpha=1-t*0.6;oval(290+Math.sin(t*7+i)*4-t*26,14-t*24,w,w*0.45,t<0.4?'#e4e2e8':'#a19ea8');ctx.globalAlpha=1;}
      layer(147,()=>{for(const [x,h,s] of [[8,8,2],[118,6,5],[206,9,9],[310,10,6]])tuft(x,151,h+3,s);});
    },
    atmosphere(now){paintFog('ledge-wisps',(x,y)=>y<30||y>132?0:Math.max(0,wisps(x,y,70,7,57)*1.6-1.22),['#5a6ee0','#7894ec','#a0bcf4'],9);driftFog('ledge-wisps',now*0.007);},
  });
}
