"use strict";

/* ---------- jungle: Barnaby's hut in the moonlit jungle ---------- */
{
  // leafy clumps, each lit from the moon's direction
  const moonlit=(x,y,rx,ry,cols,seed,dim)=>{const dx=166-x,dy=26-y,d=Math.hypot(dx,dy)||1;foliage(x,y,rx,ry,cols,seed,dx/d,dy/d,dim);};
  // distant undergrowth, cool and low in contrast
  function farUndergrowth(){
    // far palms, dark against the sky, their crowns above the bushes
    for(const [x,h,bend] of [[118,34,-5],[138,26,4],[178,30,6],[226,22,-3]]){
      const top=84-h,tx=x+bend;
      for(let y=top;y<86;y++){const u=(y-top)/(86-top);R(Math.round(tx+(x-tx)*u*u),y,u>0.7?3:2,1,'#0a0a34');}
      for(let i=0;i<7;i++){const a=-Math.PI+(i+0.5)/7*Math.PI+(noise(x+i)-0.5)*0.3,L=9+noise(x*3+i)*5;
        let px=tx,py=top;for(let k=1;k<=L;k++){const nx=tx+Math.cos(a)*k,ny=top+Math.sin(a)*k*0.6+k*k*0.045;line(px,py,nx,ny,'#0a0a34');if(k%2===0)R(nx,ny+1,1,1,'#0a0a34');px=nx;py=ny;}}
    }
    // a back row of taller clumps breaks the line of the bushes' tops
    for(const [x,h] of [[22,9],[70,5],[150,7],[212,4],[262,8],[300,6]])
      moonlit(x,80-h/2,9+h*0.6,6+h*0.5,['#04141c','#08283a','#0c405a','#12607c'],300+x,0.1);
    for(let row=0,y=80;y<100;row++,y+=7)for(let x=-6+(row%2)*9;x<W+10;x+=18)
      moonlit(x+(noise(row*13+x)-0.5)*6,y+(noise(row*7+x)-0.5)*4+Math.sin(x)*2,10+noise(x+row)*4,7+noise(x*5+row)*2,['#04141c','#08283a','#0c405a','#12607c'],500+row*90+x,row*0.15);
  }
  // Twisted trunks: a row at a time, swelling into roots at the foot; bark ridges run up them,
  // and the side towards the moon catches a rim of its light.
  function trunks(){
    const trunk=(x,lean,w,foot)=>{
      const lit=x<166?1:-1;
      for(let y=0;y<=foot;y++){
        const u=y/foot,cx=x+lean*Math.pow(1-u,1.4)+Math.sin(y/9+x)*0.8,flare=Math.max(0,y-(foot-14));
        const hw=w/2*(1+0.2*u)+flare*flare*0.05,l=Math.round(cx-hw),r=Math.round(cx+hw);
        R(l,y,r-l,1,'#18141f');
        for(let k=1;k<4;k++){const rx=Math.round(l+(r-l)*k/4+(noise(x+k*7)-0.5)*2);if(noise(x*3+k+Math.floor(y/5)*11)>0.25)R(rx,y,1,1,'#24202c');}
        const edge=lit>0?r-1:l;R(edge,y,1,1,noise(y*3+x)>0.3?'#4a4652':'#36323e');
        if(noise(y+x*5)>0.8)R(edge-lit,y,1,1,'#36323e');
        R(lit>0?l:r-1,y,1,1,'#0c0a14');
      }
      // two roots crawling out onto the ground, lit along their tops
      for(const side of [-1,1]){const bx=x+side*(w/2+5),len=5+noise(x+side)*6;
        poly('#18141f',bx,foot-6,bx+side*len,foot+1,bx+side*len*0.3,foot+2);line(bx,foot-6,bx+side*len,foot+1,side===lit?'#4a4652':'#36323e');}
    };
    trunk(14,10,12,104);trunk(56,-9,9,103);trunk(104,8,7,102);trunk(196,-6,9,103);trunk(310,-8,11,106);
    line(58,30,84,18,'#18141f',3);line(58,29,84,17,'#4a4652');line(16,52,-2,36,'#18141f',3);line(16,51,-2,35,'#36323e');
  }
  // the canopy overhead, with a gap where the moon shows through
  function canopy(){
    for(let row=0,y=-3;y<16;row++,y+=8)for(let x=-4+(row%2)*10;x<W+12;x+=19){
      const jx=x+(noise(row*11+x)-0.5)*8,jy=y+(noise(row*5+x)-0.5)*5+(jx>128&&jx<192?-10:0);
      moonlit(jx,jy,12+noise(jx+row)*5,7+noise(jx*3+row)*3,['#04120a','#082010','#0e3216','#15481e','#1f6028'],900+row*70+x,0);
    }
  }
  // vines hanging from the canopy, swaying
  function vines(now){
    for(const [x,len] of [[30,40],[72,54],[118,28],[190,42],[313,52]])
      for(let y=8;y<len;y+=3){const s=Math.sin(now/1400+x)*y/18+Math.sin(y/5);R(x+s,y,1,3,'#1f6028');if(y%9===2)R(x+s+1,y,3,2,'#489a3c');}
  }
  // the path: in from the beach, past the hermit's log and up to the door, narrowing as it goes
  function path(){
    mottle(0,101,W,49,55,'#1f6028',9);
    const at=t=>{const s=1-t;return [s*s*s*-12+3*s*s*t*110+3*s*t*t*215+t*t*t*252,s*s*s*128+3*s*s*t*134+3*s*t*t*126+t*t*t*106,22-13*t];};
    const blot=(grow,c)=>{for(let i=0;i<=90;i++){const [cx,cy,hw]=at(i/90),rx=hw+grow+(noise(i*3+grow)-0.5)*2,ry=rx*0.42;
      for(let dy=-Math.floor(ry);dy<=ry;dy++){const w=rx*Math.sqrt(1-(dy/ry)*(dy/ry));R(Math.round(cx-w),Math.round(cy+dy),Math.round(2*w),1,c);}}};
    blot(1,'#36190e');blot(0,'#4a2412');blot(-2,'#603016');
    for(let i=0;i<=60;i++){const [cx,cy,hw]=at(i/60);R(Math.round(cx-hw*0.5),Math.round(cy-hw*0.1),Math.round(hw),1,'#7a401c');} // worn smooth along the middle
    for(let i=0;i<60;i++){const [cx,cy,hw]=at(noise(i+7)),dx=(noise(i*5+3)-0.5)*hw*1.4,dy=(noise(i*3+1)-0.5)*hw*0.6;R(Math.round(cx+dx),Math.round(cy+dy),noise(i)>0.6?2:1,1,i%3?'#85653c':'#7a401c');}
    // grass leaning in over the edges
    for(let i=0;i<54;i++){const [cx,cy,hw]=at(noise(i*7+2)),side=i%2?1:-1,ex=cx+(noise(i+9)-0.5)*hw*1.4,ey=Math.round(cy+side*hw*0.42);
      const c=noise(i*11)>0.5?'#1f6028':'#2e7c32';R(ex,ey-1,1,2,c);R(ex+1,ey-2,1,2,c);if(noise(i*13)>0.5)R(ex-1,ey,1,1,'#15481e');}
  }
  // Barnaby's hut, patched together from wreckage
  function hut(now){
    shadow(252,105,58,0.45);
    R(204,102,96,3,'#0e3216');
    R(281,24,8,18,'#4a4652');R(280,23,10,2,'#807d88');
    for(let i=0;i<4;i++){const t=(now/3200+i/4)%1;circ(285+t*14,21-t*22,2+t*4,'rgba(170,175,215,'+(0.35*(1-t))+')');}
    poly('#4a2412',206,104,210,50,296,52,298,104);
    for(let x=212;x<296;x+=9){R(x,52,7,52,x%2?'#603016':'#7a401c');R(x,52,1,52,'#945224');R(x+2,58+(x*7)%30,1,1,'#c4c2ca');}
    beam(209,66,297,70,3,'#24100a','#945224');
    poly('#85653c',194,58,208,46,230,34,253,19,270,36,292,44,310,58,276,53,252,56,226,52);
    for(let i=0;i<70;i++){const x=198+noise(i+2)*108,top=19+Math.abs(x-253)*0.66;line(x,top+noise(i)*14,x-(253-x)*0.08,top+noise(i)*14+8,i%3?'#a68450':'#c4a468');}
    for(let x=198;x<308;x+=5)R(x,52+Math.abs(Math.sin(x))*4,2,5,'#64492c');
    // the sock drying on the roof: just the one
    R(272,31,3,6,'#efdcae');R(272,36,6,2,'#efdcae');R(272,33,3,1,'#ae2818');R(272,31,3,1,'#ae2818');R(276,37,2,1,'#c4a468');line(270,30,277,30,'#64492c');
    lattice(214,64,16,13,false,now,'#24100a');
    // lashed with vines where the planks meet the beam, as the hermit tells it
    for(const x of [209,239,265,295]){line(x-2,63,x+2,72,'#15481e');line(x+2,63,x-2,72,'#1f6028');R(x,73,1,3,'#15481e');}
    // weeds growing up against the walls
    for(let x=208;x<298;x+=4+Math.floor(noise(x)*5))if(x<240||x>264){const h=2+Math.floor(noise(x*3)*4);R(x,104-h,1,h,'#1f6028');R(x+1,105-h+1,1,h-1,'#15481e');}
    poly('#24100a',241,104,242,76,252,70,263,76,263,104);poly('#36190e',245,104,246,78,259,78,259,104);R(256,90,2,3,'#c4c2ca');
  }

  function drawJungle(now){
    const f=flags();
    nightSky(now,98,['#05041c','#3838bc']);
    light(166,26,34,'150,180,255',0.18);circ(166,26,8,'#e4e2e8');circ(163,24,2,'#c4c2ca');
    // a distant peak
    poly('#181468',96,98,128,56,138,62,152,44,170,66,184,60,212,98);poly('#221c84',152,44,156,68,140,98,126,98,144,66);
    still('jungle-bushes',farUndergrowth);
    grad('#0e3216','#04120a',98,150);   // the ground, before the trunks so their roots can spread over it
    still('jungle-trunks',trunks);still('jungle-canopy',canopy);vines(now);
    still('jungle-ground',path);
    hut(now);
    // the sign, by the path where you come in, so it's the first thing you see
    R(84,84,4,23,'#4a2412');R(84,84,1,23,'#945224');
    poly('#85653c',65,67,107,65,105,87,67,86);R(66,67,40,1,'#c4a468');line(67,77,105,76,'#4a2412');text('KEEP',86,74,'#140806');text('OUT!!',86,84,'#861a10');
    layer(121,()=>{ // the log seat and the hermit
      shadow(203,120,18,0.4);
      R(188,110,30,9,'#4a2412');R(188,110,30,2,'#7a401c');R(188,111,30,1,'#945224');R(188,117,30,2,'#24100a'); // bark, lit on top
      for(const [x,y,w] of [[192,113,6],[201,115,8],[210,113,5],[196,116,4]])R(x,y,w,1,'#36190e');
      oval(218,114.5,3,4.5,'#ae682e');oval(218,114.5,2,3,'#7a401c');R(218,114,1,1,'#ae682e'); // the sawn end, with rings
      const jig=during('barnaby jigs'),lift=jig===null?0:Math.round(Math.abs(Math.sin(jig*Math.PI*5))*5);   // a hop for every toe, turning about
      drawPerson('barnaby',181,119,{face:jig!==null&&Math.floor(jig*5)%2?1:-1,sprite:f.happy?'barnaby-booted':'barnaby',lift});
    });
    // ferns and toadstools, each in front of whoever stands behind it
    const far=['#04120a','#0e3216','#15481e','#1f6028'];
    fern(100,104,11,far,3);layer(111,()=>fern(316,111,13,far,8));
    // the toadstools grow in little families, bigger nearer to us, lit from the moon's side
    for(const [x,y,s,seed] of [[20,109,1,3],[28,111,2,5],[35,108,0,9],[290,113,1,13],[298,115,2,17],[112,147,3,21],[123,145,1,25],[255,146,2,29],[265,148,3,33],[274,145,0,37]])
      layer(y,()=>mushroom(x,y,s,seed,x<166?1:-1,noise(seed)>0.7?1:noise(seed)<0.25?-1:0));
    layer(150,()=>{ // the foreground, low enough to hide no more than the feet of someone on the path
      still('jungle-undergrowth',()=>{
        const near=['#082010','#15481e','#2e7c32','#489a3c'];
        fern(6,152,40,near,21);broadleaf(68,152,17,near,5);fern(236,152,14,near,13);broadleaf(304,152,24,near,17);
      });
      rock(292,153,30,12,'#18141f','#36323e','#4a4652');mottle(270,141,40,4,6,'#1f6028',77);   // mossy stone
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
      // the window's glow spills onto the ground in front of the hut, not onto the sky
      light(222,71,9,'255,160,50',0.3*flicker(now,3));light(226,116,20,'255,160,50',0.16*flicker(now,3));
    },
  });
}
