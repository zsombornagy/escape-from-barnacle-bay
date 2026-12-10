"use strict";

/* ---------- jungle: Barnaby's hut in the moonlit jungle ---------- */
{
  function drawJungle(now){
    const f=flags();
    nightSky(now,98,['#05041c','#3838bc']);
    light(166,26,34,'150,180,255',0.18);circ(166,26,8,'#e4e2e8');circ(163,24,2,'#c4c2ca');
    // distant peak and canopy
    poly('#181468',96,98,128,56,138,62,152,44,170,66,184,60,212,98);poly('#221c84',152,44,156,68,140,98,126,98,144,66);
    // leafy clumps, each lit from the moon's direction
    const moonlit=(x,y,rx,ry,cols,seed,dim)=>{const dx=166-x,dy=26-y,d=Math.hypot(dx,dy)||1;foliage(x,y,rx,ry,cols,seed,dx/d,dy/d,dim);};
    still('jungle-bushes',()=>{ // distant undergrowth, cool and low in contrast
      for(let row=0,y=80;y<100;row++,y+=7)for(let x=-6+(row%2)*9;x<W+10;x+=18)
        moonlit(x+(noise(row*13+x)-0.5)*6,y+(noise(row*7+x)-0.5)*4+Math.sin(x)*2,10+noise(x+row)*4,7+noise(x*5+row)*2,['#04141c','#08283a','#0c405a','#12607c'],500+row*90+x,row*0.15);
    });
    // twisted trunks
    const trunk=(x,lean,w)=>{poly('#18141f',x-w,104,x-w/2+lean/2,56,x-w/2+lean,0,x+w/2+lean,0,x+w/2+lean/3,52,x+w+3,104,x+w/2,98,x,106,x-w/3,97);
      line(x-w/2+lean/2,56,x-w/2+lean,2,'#4a4652');line(x-w,103,x-w/2+lean/2,56,'#36323e');for(let i=0;i<9;i++)R(x-2+noise(i+x)*5+lean*(1-i/9)/2,8+i*10,1,6,'#000000');};
    trunk(14,10,12);trunk(56,-9,9);trunk(104,8,7);trunk(196,-6,9);trunk(310,-8,11);
    line(58,30,84,18,'#18141f',3);line(16,52,-2,36,'#18141f',3);
    still('jungle-canopy',()=>{ // the canopy overhead, with a gap where the moon shows through
      for(let row=0,y=-3;y<16;row++,y+=8)for(let x=-4+(row%2)*10;x<W+12;x+=19){
        const jx=x+(noise(row*11+x)-0.5)*8,jy=y+(noise(row*5+x)-0.5)*5+(jx>128&&jx<192?-10:0);
        moonlit(jx,jy,12+noise(jx+row)*5,7+noise(jx*3+row)*3,['#04120a','#082010','#0e3216','#15481e','#1f6028'],900+row*70+x,0);
      }
    });
    for(const [x,len] of [[30,40],[72,54],[118,28],[190,42],[313,52]])
      for(let y=8;y<len;y+=3){const s=Math.sin(now/1400+x)*y/18+Math.sin(y/5);R(x+s,y,1,3,'#1f6028');if(y%9===2)R(x+s+1,y,3,2,'#489a3c');}
    // ground
    grad('#0e3216','#04120a',98,150);
    poly('#4a2412',0,114,60,113,140,118,176,128,150,134,80,132,0,136);poly('#603016',0,118,60,117,130,121,150,128,0,130);
    still('jungle-ground',()=>{mottle(0,101,W,49,55,'#1f6028',9);mottle(0,116,150,16,15,'#85653c',41);});
    // Barnaby's hut, patched together from wreckage
    shadow(252,105,58,0.45);
    R(281,24,8,18,'#4a4652');R(280,23,10,2,'#807d88');
    for(let i=0;i<4;i++){const t=(now/3200+i/4)%1;circ(285+t*14,21-t*22,2+t*4,'rgba(170,175,215,'+(0.35*(1-t))+')');}
    poly('#4a2412',206,104,210,50,296,52,298,104);
    for(let x=212;x<296;x+=9){R(x,52,7,52,x%2?'#603016':'#7a401c');R(x,52,1,52,'#945224');R(x+2,58+(x*7)%30,1,1,'#c4c2ca');}
    beam(209,66,297,70,3,'#24100a','#945224');
    poly('#85653c',194,58,208,46,230,34,253,19,270,36,292,44,310,58,276,53,252,56,226,52);
    for(let i=0;i<70;i++){const x=198+noise(i+2)*108,top=19+Math.abs(x-253)*0.66;line(x,top+noise(i)*14,x-(253-x)*0.08,top+noise(i)*14+8,i%3?'#a68450':'#c4a468');}
    for(let x=198;x<308;x+=5)R(x,52+Math.abs(Math.sin(x))*4,2,5,'#64492c');
    lattice(214,64,16,13,false,now,'#24100a');
    poly('#24100a',241,104,242,76,252,70,263,76,263,104);poly('#36190e',245,104,246,78,259,78,259,104);R(256,90,2,3,'#c4c2ca');
    // sign
    // (by the path where you come in, so it's the first thing you see)
    R(84,84,4,23,'#4a2412');R(84,84,1,23,'#945224');
    poly('#85653c',65,67,107,65,105,87,67,86);R(66,67,40,1,'#c4a468');line(67,77,105,76,'#4a2412');text('KEEP',86,74,'#140806');text('OUT!!',86,84,'#861a10');
    layer(121,()=>{
    // log seat and the hermit
    shadow(203,120,18,0.4);
    R(188,110,30,9,'#4a2412');R(188,110,30,2,'#7a401c');R(188,111,30,1,'#945224');R(188,117,30,2,'#24100a'); // bark, lit on top
    for(const [x,y,w] of [[192,113,6],[201,115,8],[210,113,5],[196,116,4]])R(x,y,w,1,'#36190e');
    ctx.fillStyle='#ae682e';ctx.beginPath();ctx.ellipse(218,114.5,3,4.5,0,0,Math.PI*2);ctx.fill(); // the sawn end, with rings
    ctx.fillStyle='#7a401c';ctx.beginPath();ctx.ellipse(218,114.5,2,3,0,0,Math.PI*2);ctx.fill();R(218,114,1,1,'#ae682e');
    drawPerson('barnaby',181,119,{face:-1,sprite:f.happy?'barnaby-booted':'barnaby'});
    });
    // mushrooms and ferns, each in front of whoever stands behind it
    const far=['#04120a','#0e3216','#15481e','#1f6028'];
    fern(100,104,11,far,3);layer(111,()=>fern(316,111,13,far,8));
    for(const [x,y] of [[24,106],[30,108],[296,112],[118,144],[262,144]])
      layer(y+4,()=>{R(x,y,2,4,'#efdcae');poly('#ae2818',x-3,y,x,y-4,x+2,y-4,x+5,y);R(x,y-2,1,1,'#ffffff');});
    layer(150,()=>{
    // the foreground, low enough to hide no more than the feet of someone on the path
    still('jungle-undergrowth',()=>{
      const near=['#082010','#15481e','#2e7c32','#489a3c'];
      fern(6,152,40,near,21);broadleaf(68,152,17,near,5);fern(236,152,14,near,13);broadleaf(304,152,24,near,17);
    });
    rock(292,153,30,12,'#05041c','#181468','#2c28a0');
    });
  }

  defineRoom('jungle',{
    mood:{shadow:[6,22,56],  dark:0.38,light:[196,220,255],bright:0.14}, // moonlit
    draw:drawJungle,
    atmosphere(now){ // drawn over the characters
      for(let i=0;i<14;i++){
        // up among the trees and bushes, so their glow stays a small halo and never pools on the ground
        const x=(noise(i)*W+Math.sin(now/800+i*2)*16+W)%W,y=32+noise(i+20)*55+Math.cos(now/650+i)*6;
        const a=Math.max(0,Math.sin(now/420+i*1.7));
        if(a>0.15){light(x,y,4,'200,255,110',0.25*a);R(x,y,1,1,a>0.6?'#d4ec84':'#a4d458');}
      }
      light(222,70,36,'255,160,50',0.28*flicker(now,3));
    },
  });
}
