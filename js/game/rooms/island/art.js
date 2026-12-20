"use strict";

/* ---------- island: the whole island from above, at night ----------
   The land is painted once, pixel by pixel, from two made-up measures of each spot: how far it is
   from the sea, and how high it lies. */
{
  // a smooth noise, -1 to 1, with bumps about `size` across
  const bumps=(x,y,size,seed)=>smoothNoise(x/size,y/size,seed)*2-1;
  // Roughly how many pixels inside the coast x,y is; less than nothing at sea.
  const LAND=[[104,62,66,40],[164,52,62,38],[238,62,50,36],[262,96,24,26],[118,98,46,22]],BAYS=[[222,124,44,40],[52,116,26,26]];
  function inland(x,y){
    const blob=([cx,cy,rx,ry])=>(1-Math.hypot((x-cx)/rx,(y-cy)/ry))*Math.min(rx,ry);
    const ragged=bumps(x,y,17,3)*4+bumps(x,y,7,9)*2;
    const d=Math.min(Math.max(...LAND.map(blob)),...BAYS.map(b=>-blob(b)))+ragged;
    return x>196&&x<268&&y>52&&y<96?d+(82-y-d)*Math.min(1,(x-196)/6,(268-x)/6,(y-52)/8,(96-y)/8):d;   // the docks' shore, straight along the quay
  }
  const PEAKS=[[110,44,30,20,34],[132,36,20,15,22],[84,50,18,13,16],[218,42,20,10,9],[258,70,15,12,8]];   // x, y, how wide, how deep, how high
  function height(x,y){
    let h=0;
    for(const [px,py,rx,ry,top] of PEAKS){const d=Math.hypot((x-px)/rx,(y-py)/ry);if(d<1)h=Math.max(h,top*(1-d)*(1+0.35*bumps(x,y,6,px)));}
    return h+bumps(x,y,13,21)*2;
  }
  const SAND=['#64492c','#85653c','#a68450','#c4a468','#dcc288'],ROCK=['#0c0a14','#18141f','#26222e','#36323e','#4a4652','#63606c','#807d88','#a19ea8'];
  const TREES=['#04120a','#082010','#0e3216','#15481e','#1f6028','#2e7c32','#489a3c'],SEA=['#05041c','#0a0834','#100e4e','#181468','#0c405a','#12607c','#1c849c'];
  const pick=(ramp,k)=>ramp[Math.max(0,Math.min(ramp.length-1,Math.round(k)))];
  // The tree whose crown covers x,y: how much its side of the crown catches the moon, -1 to 1, and its own tone.
  function crown(x,y){
    let best=9,lit=0,tone=0;const c=4,i0=Math.floor(x/c),j0=Math.floor(y/c);
    for(let j=j0-1;j<=j0+1;j++)for(let i=i0-1;i<=i0+1;i++){
      const k=i*71+j*197,cx=(i+0.5+(noise(k)-0.5)*0.9)*c,cy=(j+0.5+(noise(k+9)-0.5)*0.9)*c,d=Math.hypot(x-cx,y-cy);
      if(d<best){best=d;lit=(cx-x+cy-y)/4;tone=noise(k+5);}
    }
    return [lit-(best>2.6?0.8:0),tone];
  }
  function paintLand(){
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){
      const d=inland(x,y),grain=noise(x*13.7+y*91.3)-0.5;let c;
      if(d<0){   // the sea: shoals near the shore, then deeper and deeper
        const k=-d+bumps(x,y,9,40)*1.5+((x+y)%2?0.7:0);
        c=k<2?SEA[5]:k<5?SEA[4]:k<9?SEA[3]:k<16?SEA[2]:k<30?SEA[1]:SEA[0];
      }else{
        const west=Math.max(0,1-Math.hypot((x-66)/36,(y-90)/27)),wide=(y>78?2.5:1.2)+Math.min(8,west*16)+west*bumps(x,y,8,5)*3+bumps(x,y,4,33)*1.6;   // the beach is the bay in the west
        const h=height(x,y),slope=(height(x+1,y+1)-height(x-1,y-1));
        if(d<wide)c=west>0.05||y>78?pick(SAND,1.6+Math.min(1.3,west*4)+grain+(d<1.5?-1:0)):pick(ROCK,3+grain*3+(x%3?0:1));   // beaches, or cliffs
        else if(h>9+grain*3)c=pick(ROCK,3+slope*1.3+crag(x,y)+grain*0.8);
        else{const [lit,tone]=crown(x,y);c=pick(TREES,2.1+lit*1.3+tone*1.2+slope*0.5+bumps(x,y,22,60)*0.9-(d<wide+2?0.8:0));}
      }
      R(x,y,1,1,c);
    }
    // the cliffs' feet, a pixel of shadow on the water to the south of the land
    for(let x=0;x<W;x++)for(let y=1;y<H;y++)if(inland(x,y)<0&&inland(x,y-1)>=0&&x>92)R(x,y,1,1,'#05041c');
  }
  // the mountain's faces: bands of rock falling away from the ridges, lit on the side of the moon
  function crag(x,y){const u=x+y*0.6+bumps(x,y,7,80)*5,k=u/7-Math.floor(u/7);return k<0.4?1.6:k<0.55?0:-1.4;}
  // the trodden paths, pale through the trees, broken by a crown here and there
  function paintPaths(){
    for(const way of ROOMS.island.paths)for(let i=1;i<way.length;i++){
      const [x0,y0]=way[i-1],[x1,y1]=way[i],n=Math.ceil(Math.hypot(x1-x0,y1-y0));
      for(let k=0;k<n;k++){const x=x0+(x1-x0)*k/n,y=y0+(y1-y0)*k/n+Math.sin((x0+k)*0.5)*0.5;
        R(x,y+1,2,1,'#24100a');R(x,y,2,1,noise(i*31+k)<0.2?'#64492c':'#a68450');}
    }
  }
  function drawIsland(now){
    still('island-land',()=>{paintLand();for(const [x,y,r] of [[156,49,8],[170,48,14],[181,48,7]])oval(x,y,r,r*0.42,'#24100a');oval(167,49.5,14,2.6,'#4a2412');oval(163,50,8,1.6,'#603016');});
    // surf along the shore, coming and going
    const surf=Math.floor(now/450)%4;
    COAST=COAST||findCoast();
    COAST.forEach(([x,y],i)=>{const t=(Math.floor(noise(i>>3)*4)+surf)%4;if(t<2)R(x,y,1,1,t?'#6cccca':'#b0ece4');});
    // the reef: a broken ring of rocks and surf further out, with a way through off the beach
    REEF=REEF||findReef();
    REEF.forEach(([x,y],i)=>{
      const n=noise(i*3.3);if(n<0.22){R(x,y,1,1,'#26222e');return;}
      const t=(Math.floor(noise(Math.floor(x/6)+Math.floor(y/6)*57)*4)+surf)%4;if(t<3&&n<0.9)R(x,y,1,1,t===0?'#b0ece4':t===1?'#6cccca':'#34aab4');
    });
    // the moon on the open water
    for(let i=0;i<46;i++){const x=noise(i+300)*W,y=noise(i+500)*H;if(inland(x,y)<-14&&(Math.floor(now/600)+i)%3)R(x,y,2+noise(i)*4,1,i%3?'#221c84':'#4650d0');}
    still('island-paths',paintPaths);
    paintBeach();paintJungle(now);paintDocks(now);paintSerpent(now);paintIslandFog(now);
    still('island-compass',paintCompass);
  }
  // The pixels along a line drawn round the land, `out` pixels from the shore.
  function ringAt(out){
    const c=[];
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)
      if(inland(x,y)<-out&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>inland(x+a,y+b)>=-out))c.push([x,y]);
    return c;
  }
  let COAST=null,REEF=null;
  const findCoast=()=>ringAt(0.6);
  // in stretches, and none off the beach's landing or the quay, where boats come and go
  const findReef=()=>ringAt(9).filter(([x,y])=>bumps(x,y,15,71)>-0.35&&!(x>196&&x<270&&y>70)&&Math.hypot(x-34,y-100)>13);

  // the rowboat pulled up on the sand, and the palm by the sign
  function paintBeach(){
    R(54,93,9,1,'#24100a');R(53,91,11,2,'#7a401c');R(52,90,13,1,'#dc9e50');R(54,91,9,1,'#36190e');
    R(76,86,1,6,'#945224');R(72,84,9,1,'#2e7c32');R(74,83,5,1,'#70b848');R(71,85,2,2,'#1f6028');R(80,85,2,2,'#1f6028');
  }
  // the hermit's hut, as it is close to: shaggy thatch, a lit window, a chimney, a log to sit on and a sign
  function paintHut(){
    const thatch=['#453320','#64492c','#85653c','#a68450','#c4a468'];
    R(163,38,17,10,'#24100a');for(let x=163;x<180;x++)R(x,38,1,9,x%3===0?'#36190e':x<170?'#7a401c':'#603016');   // walls of poles
    R(172,41,4,6,'#140806');R(172,40,4,1,'#4a2412');R(175,44,1,1,'#c4c2ca');
    R(164,41,6,5,'#24100a');R(165,42,4,3,'#ffcc40');R(167,42,1,3,'#945224');
    R(176,27,3,7,'#36323e');R(176,27,1,7,'#63606c');R(175,26,5,1,'#807d88');   // the chimney
    for(let x=159;x<=184;x++){   // the roof: straw falling from the peak, ragged at the eaves
      const u=Math.abs(x-171)/13,top=Math.round(26+10*Math.pow(u,0.85)),end=38+Math.round(noise(x*3.1)*2.4);
      for(let y=top;y<=end;y++)R(x,y,1,1,pick(thatch,(x<171?2.6:1.3)+(noise(x*7.3+Math.floor(y/3)*19)-0.5)*2.2-(y>=end-1?0.9:0)+(y===top?1:0)));
    }
    R(163,48,17,1,'#140806');
    R(180,47,6,2,'#4a2412');R(180,47,6,1,'#945224');R(185,47,1,2,'#c8823c');
    R(153,42,1,6,'#4a2412');R(150,40,8,4,'#85653c');R(150,40,8,1,'#c4a468');R(151,42,3,1,'#861a10');R(155,42,2,1,'#861a10');
  }
  function paintJungle(now){
    still('island-hut',paintHut);
    for(let i=0;i<5;i++){const t=(now/3200+i/5)%1;R(176+Math.sin(t*7+i)*1.5+t*6,24-t*15,t<0.6?2:3,t<0.6?2:1,t<0.4?'#807d88':t<0.7?'#63606c':'#36323e');}
  }

  // A shingled roof from its ridge (x0 to x1 at y) down to its eaves (e0 to e1, h lower), the moon on its left.
  function shingles(x0,x1,y,e0,e1,h,seed){
    for(let k=0;k<=h;k++){
      const a=Math.round(x0+(e0-x0)*k/h),b=Math.round(x1+(e1-x1)*k/h);
      for(let x=a;x<=b;x++)R(x,y+k,1,1,k===0?'#7894ec':k===h?'#0a0834':x===a?'#5a6ee0':k%2&&(x+(k>>1)*2+seed)%4===0?'#181468':noise(x*3+k*17+seed)<0.2?'#3838bc':'#2c28a0');
    }
  }
  // the quay, with the Rusty Anchor, Quibble's and the dockmaster's stone booth in a row on it
  function paintQuay(){
    const wall=(x,y,w,h)=>{R(x,y,w,h,'#181468');for(let k=y+1;k<y+h;k+=2)R(x,k,w,1,'#221c84');R(x,y,1,h,'#3838bc');R(x+w-1,y,1,h,'#0a0834');};
    // the Rusty Anchor: the biggest, its door arched, its window warm
    R(222,56,3,7,'#221c84');R(222,56,1,7,'#4650d0');R(221,55,5,1,'#5a6ee0');
    wall(206,69,21,10);shingles(210,223,59,203,229,10,1);
    R(209,69,12,3,'#4a2412');R(209,69,12,1,'#ae682e');for(const x of [211,213,214,216,218,219])R(x,70,1,1,'#ffcc40');
    R(213,73,4,6,'#4a2412');R(214,72,2,1,'#4a2412');R(213,73,1,6,'#7a401c');R(216,76,1,1,'#ffcc40');
    R(220,73,4,4,'#ffac30');R(221,72,2,1,'#ffac30');R(220,73,4,1,'#fff290');R(219,77,6,1,'#4650d0');
    R(208,74,3,3,'#ffcc40');R(209,75,1,1,'#7a401c');
    // Quibble's: narrower, the window a strange green
    wall(230,70,15,9);shingles(233,242,63,228,247,7,2);
    R(232,71,11,2,'#05041c');for(const x of [234,236,237,239,241])R(x,71,1,1,'#6cccca');
    R(232,74,5,4,'#05041c');R(233,74,4,3,'#34aab4');R(234,75,1,2,'#08283a');R(236,74,1,1,'#b0ece4');
    R(239,73,4,6,'#2c28a0');R(239,73,1,6,'#4650d0');R(240,75,2,2,'#6cccca');
    // the booth: stone, and Pruitt's lamp burning
    R(248,70,12,9,'#36323e');for(let y=70;y<79;y+=2)for(let x=248;x<260;x+=3)R(x+(y%4?1:0),y,2,1,noise(x+y*9)<0.5?'#63606c':'#4a4652');
    shingles(251,256,64,246,261,6,3);
    R(250,71,8,5,'#24100a');R(251,72,6,3,'#ffcc40');R(251,72,6,1,'#fff290');R(254,73,2,2,'#221c84');R(254,72,1,1,'#de9a70');R(249,75,10,1,'#dc9e50');
    // the quay and its two empty jetties
    R(202,79,62,4,'#85653c');R(202,79,62,1,'#c4a468');R(202,83,62,1,'#24100a');for(let x=204;x<264;x+=4)R(x,80,1,3,'#64492c');
    for(const [x,n] of [[212,14],[236,11]]){R(x,83,5,n,'#85653c');R(x,83,1,n,'#a68450');for(let y=84;y<83+n;y+=2)R(x+1,y,4,1,'#64492c');R(x+5,84,1,n,'#05041c');for(const y of [88,82+n]){R(x-1,y,1,3,'#4a2412');R(x+5,y,1,3,'#4a2412');}}
    R(245,76,3,3,'#7a401c');R(245,76,3,1,'#c4c2ca');   // the barrel
    R(228,70,1,9,'#05041c');R(227,69,3,3,'#ffe45c');    // the lamp between them
  }
  function paintDocks(now){
    for(let i=0;i<7;i++)R(206+i*8+Math.sin(now/300+i)*1.5,87+i%2*4,3,1,i===3?'#6cccca':i%2?'#ff8a28':'#ffcc40');   // its lights on the water, under the jetties
    still('island-quay',paintQuay);
  }
  // The fog that lies all round the island, past the reef: thicker the further out, stirring slowly.
  function paintIslandFog(now){
    for(let i=0;i<2;i++)
      paintFog('island-fog'+i,(x,y)=>(-inland(Math.max(4,Math.min(W-4,x)),Math.max(4,Math.min(H-4,y)))-15-i*5+Math.max(0,8-Math.min(x,W-x,y,H-y))*1.2)/20*(0.5+0.9*wisps(x,y,32,9,i*23+2)),
        i?['#4a4652','#63606c','#807d88','#a19ea8']:['#36323e','#4a4652','#63606c','#807d88'],i*9+1);
    for(let i=0;i<2;i++)driftFog('island-fog'+i,Math.sin(now/(5200+i*1700)+i*2)*4);
  }
  // Now and then, far out, something that isn't on any chart.
  function paintSerpent(now){
    const t=now%23000/1000;if(t>7)return;
    const up=Math.min(1,t,7-t),x=20+t*5;
    for(let i=0;i<3;i++){const h=Math.round((4-i)*up*(0.8+0.2*Math.sin(now/300+i)));if(h>0){const l=Math.round(x-i*8);R(l,28-h,5,h,'#12607c');R(l+1,27-h,3,1,'#34aab4');R(l-1,28,7,1,'#6cccca');}}
    if(up>0.7){R(x+4,20,3,8,'#12607c');R(x+4,19,6,3,'#1c849c');R(x+7,20,1,1,'#fff290');}
  }
  function paintCompass(){
    const x=297,y=127;
    circ(x+0.5,y+0.5,9,'#4650d0');circ(x+0.5,y+0.5,8,'#0a0834');
    for(const r of [5,13])for(let k=0;k<4;k++)for(let i=0;i<=r;i++){   // the four short points between, then the long ones
      const w=Math.max(0,Math.round((r-i)*(r>5?0.22:0.3)));
      for(let j=-w;j<=w;j++){
        const [u,v]=r>5?[j,-i]:[Math.round((i+j)*0.8),Math.round((j-i)*0.8)],[dx,dy]=[[u,v],[-v,u],[-u,-v],[v,-u]][k];
        R(x+dx,y+dy,1,1,j<0?(r>5?'#f6da9c':'#a68450'):(r>5?'#ae682e':'#64492c'));
      }
    }
    for(const [dx,dy,h] of [[-2,0,5],[2,0,5],[-1,1,1],[0,2,1],[1,3,1]])R(x+dx,y-20+dy,1,h,'#f6da9c');   // N
  }

  // Fennimore from up here: a hat, a jacket and an apron
  drawTiny=(x,y)=>{
    x=Math.round(x);y=Math.round(y);
    const step=hero.walking?Math.floor(hero.walked/3)%2:0,up=y-step;
    CAST[GAME.hero].at=[x,y-13];
    R(x-2,y,5,1,'#04120a');
    R(x-1,y-1,1,1,'#603016');R(x+1,y-1,1,1,'#603016');
    R(x-1,up-5,3,4,'#3838bc');R(x+(hero.face>0?0:-1),up-4,2,3,'#e4e2e8');
    R(x-1,up-7,3,2,'#f0ba90');R(x-1,up-9,3,2,'#ffffff');R(x-2,up-10,5,1,'#ffffff');
  };

  defineRoom('island',{
    mood:{shadow:[14,20,70],dark:0.35,light:[190,210,255],bright:0.12},   // moonlight
    draw:drawIsland,
    atmosphere(now){
      for(const [x,y,r,k] of [[167,43,12,0],[222,75,12,1],[228,70,9,2],[254,74,11,3]])light(x,y,r,'255,190,90',0.4*flicker(now,k));
      for(let i=0;i<3;i++){   // thin clouds between us and the island, and their shadows
        const x=drift(now,0.004+i*0.0015,i*150,440),y=14+i*47;
        for(let k=0;k<5;k++)R(x+k*7,y+Math.sin(k*2+i)*2+k%2,14-k,1,'rgba(160,180,235,0.22)');
      }
    },
  });
}
