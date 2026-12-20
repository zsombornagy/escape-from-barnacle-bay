"use strict";

/* ---------- island: the whole island from above, at night ----------
   The land is painted once, pixel by pixel, from two made-up measures of each spot: how far it is
   from the sea, and how high it lies. */
{
  // a smooth noise, -1 to 1, with bumps about `size` across
  function bumps(x,y,size,seed){
    x/=size;y/=size;const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,s=t=>t*t*(3-2*t);
    const n=(a,b)=>noise((i+a)*57.3+(j+b)*131.9+seed),mix=(a,b,t)=>a+(b-a)*t;
    return mix(mix(n(0,0),n(1,0),s(u)),mix(n(0,1),n(1,1),s(u)),s(v))*2-1;
  }
  // Roughly how many pixels inside the coast x,y is; less than nothing at sea.
  const LAND=[[104,62,66,40],[164,52,62,38],[238,62,50,36],[262,96,24,26],[118,98,46,22]],BAYS=[[206,108,38,32],[52,116,26,26]];
  function inland(x,y){
    const blob=([cx,cy,rx,ry])=>(1-Math.hypot((x-cx)/rx,(y-cy)/ry))*Math.min(rx,ry);
    const ragged=bumps(x,y,17,3)*4+bumps(x,y,7,9)*2;
    return Math.min(Math.max(...LAND.map(blob)),...BAYS.map(b=>-blob(b)))+ragged;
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
    still('island-land',()=>{paintLand();for(const [x,y,r] of [[160,45,6],[166,46,8],[172,46,6]])oval(x,y,r,r*0.5,'#24100a');oval(166,46,9,3.4,'#4a2412');oval(165,45.5,6,2,'#603016');});
    // surf along the shore, coming and going
    const surf=Math.floor(now/450)%4;
    COAST=COAST||findCoast();
    COAST.forEach(([x,y],i)=>{const t=(Math.floor(noise(i>>3)*4)+surf)%4;if(t<2)R(x,y,1,1,t?'#6cccca':'#b0ece4');});
    // the moon on the open water
    for(let i=0;i<46;i++){const x=noise(i+300)*W,y=noise(i+500)*H;if(inland(x,y)<-14&&(Math.floor(now/600)+i)%3)R(x,y,2+noise(i)*4,1,i%3?'#221c84':'#4650d0');}
    still('island-paths',paintPaths);
    paintBeach();paintJungle(now);paintDocks(now);paintSerpent(now);
    still('island-compass',paintCompass);
  }
  let COAST=null;
  function findCoast(){const c=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(inland(x,y)<-0.6&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>inland(x+a,y+b)>=-0.6))c.push([x,y]);return c;}

  // the rowboat pulled up on the sand, and the palm by the sign
  function paintBeach(){
    R(54,93,9,1,'#24100a');R(53,91,11,2,'#7a401c');R(52,90,13,1,'#dc9e50');R(54,91,9,1,'#36190e');
    R(76,86,1,6,'#945224');R(72,84,9,1,'#2e7c32');R(74,83,5,1,'#70b848');R(71,85,2,2,'#1f6028');R(80,85,2,2,'#1f6028');
  }
  // the hermit's treehouse: a window lit among the trees, and the smoke of his fire
  function paintJungle(now){
    R(168,36,2,9,'#4a2412');R(164,34,10,6,'#603016');poly('#a68450',162,34,169,28,176,34);poly('#64492c',169,28,176,34,169,34);R(167,36,3,2,'#ffcc40');
    for(let i=0;i<4;i++){const t=(now/2600+i/4)%1;R(171+Math.sin(t*7+i)*1.5+t*4,28-t*15,2,1,t<0.5?'#63606c':'#36323e');}
  }
  // the docks: three roofs along the quay, lit windows and two empty jetties
  function paintDocks(now){
    for(const [x,y,w,roof,lit] of [[216,66,11,'#861a10','#ffcc40'],[229,64,10,'#12607c','#6cccca'],[241,67,9,'#3838bc','#ffac30']]){
      R(x,y,w,7,'#36190e');R(x,y+2,w,5,'#4a2412');poly(roof,x-2,y+1,x+2,y-5,x+w-2,y-5,x+w+2,y+1);R(x+2,y-5,w-4,1,'#a19ea8');
      R(x+2,y+3,2,2,lit);R(x+w-4,y+3,2,2,lit);
    }
    R(210,79,46,3,'#85653c');R(210,82,46,1,'#24100a');for(let x=212;x<256;x+=4)R(x,79,1,3,'#64492c');
    for(const [x,n] of [[216,14],[234,11]]){R(x,82,4,n,'#85653c');for(let y=83;y<82+n;y+=3)R(x,y,4,1,'#64492c');R(x+4,83,1,n,'#05041c');}
    for(let i=0;i<5;i++)R(212+i*9+Math.sin(now/300+i)*1.5,97+i%3*2,3,1,i%2?'#ff8a28':'#ffcc40');   // its lights on the water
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
      for(const [x,y,r,k] of [[168,38,12,0],[218,72,13,1],[232,70,11,2],[244,73,12,3]])light(x,y,r,'255,190,90',0.4*flicker(now,k));
      for(let i=0;i<3;i++){   // thin clouds between us and the island, and their shadows
        const x=drift(now,0.004+i*0.0015,i*150,440),y=14+i*47;
        for(let k=0;k<5;k++)R(x+k*7,y+Math.sin(k*2+i)*2+k%2,14-k,1,'rgba(160,180,235,0.22)');
      }
    },
  });
}
