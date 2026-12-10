"use strict";

/* ---------- beach: the beach at sunset, where Fennimore wakes up ---------- */
{
  function drawBeach(now){
    const f=flags();
    nightSky(now,40,['#0a0834','#2c28a0']);
    grad('#2c28a0','#d474bc',34,50,true);grad('#d474bc','#ffac30',50,59,true);
    // setting sun and long clouds
    circ(64,57,11,'#ffcc40');circ(64,57,8,'#fff290');
    for(const [s,o,y,w,c] of [[0.002,40,20,70,'#2e1660'],[0.0014,230,31,96,'#46207a'],[0.0026,350,44,60,'#8a3a98']]){
      const x=drift(now,s,o,440);poly(c,x,y,x+w*0.2,y-4,x+w*0.45,y-3,x+w*0.6,y-7,x+w*0.8,y-2,x+w,y,x+w*0.7,y+3,x+w*0.25,y+3);
      R(x+w*0.2,y+3,w*0.5,1,'#eca0d8');
    }
    // far headland with peaks
    poly('#2e1660',70,59,92,48,101,51,114,38,121,43,127,41,142,52,158,47,180,59);
    poly('#46207a',114,38,117,49,108,59,100,59,108,48);
    // sea
    grad('#2c28a0','#05041c',58,98,true);R(0,58,W,1,'#d474bc');
    for(let i=0;i<46;i++){const x=(noise(i)*340+now*0.006*(1+i%3))%340-10,y=61+noise(i+8)*34;R(x,y,3+(y-58)/5,1,i%3?'#3838bc':'#5a6ee0');}
    for(let i=0;i<17;i++){const w=24-i+Math.sin(now/300+i*2)*6;R(64-w/2+Math.sin(i*2.3)*3,60+i*2.1,w,1,i<8?'#ffcc40':'#ff8a28');}
    for(let i=0;i<4;i++)R(drift(now,0.005,i*115,440),55+(i%2)*3,64,2,'rgba(200,190,240,0.35)'); // the fog bank
    // jungle cliff
    poly('#04120a',164,98,170,52,180,36,196,30,214,18,236,26,258,12,286,22,305,14,320,20,320,98);
    still('beach-cliff',()=>{ // rows of leafy clumps, lit from the sunset on the left
      const leaves=['#04120a','#082010','#0e3216','#15481e','#1f6028','#2e7c32'];
      for(let row=0,y=26;y<84;row++,y+=10)for(let x=170+(row%2)*10;x<334;x+=20){
        const jx=x+(noise(row*31+x)-0.5)*8,jy=y+(noise(row*17+x)-0.5)*5;
        if(jy<24+Math.max(0,200-jx)*0.7)continue;
        foliage(jx,jy,11+noise(x+row)*5,8+noise(x*3+row)*3,leaves,row*100+x,-0.75,-0.65,row*0.12);
      }
    });
    still('beach-boulders',()=>{for(const [x,y,w] of [[316,70,14],[290,84,22],[170,90,10],[224,86,13]])boulder(x,y,w,w*0.7,['#0c0a14','#18141f','#26222e','#36323e','#4a4652','#63606c','#807d88'],x);});
    // the jungle trail: a ragged gap under the canopy, trunks inside, a muddy path winding up into it
    poly('#04120a',187,98,188,84,191,74,196,68,201,66,205,63,210,65,215,70,218,78,220,88,221,98);
    poly('#000000',193,98,194,86,197,77,202,72,207,72,211,77,214,87,215,98);
    for(const [x,y,w,c,lit] of [[192,70,3,'#24100a','#4a2412'],[213,69,3,'#24100a','#4a2412'],[200,74,2,'#140806','#24100a'],[208,75,1,'#140806','#24100a']]){R(x,y,w,98-y,c);R(x,y,1,98-y,lit);}
    for(let i=0;i<9;i++){const x=189+i*3.6,l=4+noise(i+40)*9;line(x,64+Math.abs(i-4)*0.8,x+(i%2?1:-1),68+l,i%3?'#15481e':'#1f6028');R(x,68+l,1,1,'#2e7c32');}
    for(let y=103;y>=81;y--){ // row by row, narrowing and winding off behind the right-hand trunk
      const t=(103-y)/22,c=203-3*Math.sin(t*3.4)+9*t*t,hw=1.5+18*Math.pow(1-t,1.4);
      R(c-hw,y,hw*2,1,t<0.3?'#a68450':t<0.6?'#85653c':'#64492c');R(c-hw,y,1,1,'#453320');R(c+hw-1,y,1,1,'#453320');
    }
    for(const [x,y] of [[200,100],[207,93],[204,88]])R(x,y,3,1,'#c4a468');
    // sand
    grad('#a68450','#64492c',94,150);
    poly('#c4a468',0,96,176,95,150,112,96,120,40,150,0,150);
    for(let x=0;x<176;x+=2){const t=Math.round(Math.sin(now/700+x/17)*1.8+Math.sin(x/9));R(x,94+t,2,1,'#e4e2e8');R(x,95+t,2,1,'#a0bcf4');if(x%6===0)R(x,98+t,3,1,'#dcc288');}
    still('beach-sand',()=>{mottle(0,100,W,50,60,'#85653c',3);mottle(0,100,170,50,16,'#efdcae',80);});
    for(const [x,y] of [[46,141],[112,146],[214,112],[272,143],[120,104]]){R(x,y,3,2,'#efdcae');R(x+1,y-1,1,1,'#de9a70');R(x,y+2,4,1,'#453320');}
    for(const [x,y] of [[180,99],[197,100],[281,98],[226,98]])for(let i=-4;i<5;i++)line(x,y,x+i*1.6,y-6+Math.abs(i),i%2?'#2e7c32':'#15481e');
    shadow(262,131,20,0.35);shadow(58,121,48,0.35);
    layer(133,()=>{
    // sign
    R(305,106,4,27,'#4a2412');R(305,106,1,27,'#945224');
    poly('#7a401c',286,100,312,98,319,104,312,110,286,109);R(287,100,25,1,'#ae682e');text('DOCKS>',301,107,'#f6da9c');
    });
    layer(121,()=>drawBoat(now));
    layer(134,()=>drawPalm(now));
    if(!f.crabGone)layer(124,()=>drawCrab(150,124,now));
    if(!f.bottle)layer(127,()=>{R(160,119,5,8,'#2e7c32');R(161,117,3,2,'#1f6028');R(161,115,3,2,'#dc9e50');R(160,121,1,5,'#a4d458');R(161,122,3,3,'#efdcae');});
    if(!f.stick){line(192,138,211,135,'#603016',2);line(192,137,210,134,'#c8823c');line(202,136,206,132,'#945224');}
    if(f.cocoDown&&!f.coco)layer(137,()=>{circ(241,134,3.5,'#4a2412');R(239,132,2,1,'#c8823c');R(242,134,1,1,'#140806');});
    layer(150,()=>{
    // foreground: wreck timbers and rocks
    poly('#140806',0,150,0,136,9,131,13,141,17,127,22,141,30,138,34,150);
    still('beach-foreground-rock',()=>boulder(312,152,26,13,['#000000','#0c0a14','#18141f','#26222e','#36323e','#4a4652'],7));
    });
  }
  function drawPalm(now){
    const sway=Math.sin(now/1100)*1.5;
    for(let i=0;i<24;i++){const t=i/23,x=247+t*13+Math.sin(t*2.6)*4,y=134-i*3.9,w=8-t*3;R(x,y,w,4,'#603016');R(x,y,w*0.45,4,'#ae682e');R(x-1,y+3,w+2,1,'#24100a');}
    const tx=263,ty=39;
    for(const [dx,dy,c] of [[-36,14,'#15481e'],[34,20,'#15481e'],[-12,-20,'#15481e'],[-30,-4,'#2e7c32'],[30,-3,'#2e7c32'],[10,-19,'#1f6028'],[-20,20,'#1f6028'],[18,16,'#489a3c']]){
      for(let i=0;i<=16;i++){const t=i/16,x=tx+dx*t+sway*t,y=ty+dy*t*t-12*t*(1-t),len=7*Math.sin(Math.PI*Math.min(0.95,t*0.8+0.1));
        line(x,y,x+(dx>0?2:-2),y+len,c);if(i%2===0)R(x,y-1,3,2,'#70b848');}
    }
    if(!flags().cocoDown){circ(263,43,3.5,'#4a2412');R(261,41,2,1,'#c8823c');}
  }
  function drawCrab(x,y,now){
    // it sits, snaps its claws now and then, and every few seconds shuffles two pixels sideways
    const t=now%6000,there=t<3000,step=Math.floor(t%3000/75),moving=step<4,dx=there?(moving?step-2:2):(moving?2-step:-2);
    const snap=!moving&&(t%3000>1200&&t%3000<1500)?1:0,lift=moving&&step%2?1:0;x+=dx;
    shadow(x,y,9,0.3);
    drawSpritePart('crab',x,y,[0,6,19,7],0,-lift);
    drawSpritePart('crab',x,y,[5,0,9,6],0,-lift);
    drawSpritePart('crab',x,y,[0,0,5,6],0,-lift-snap);drawSpritePart('crab',x,y,[14,0,5,6],0,-lift-snap);
  }
  function drawBoat(now){
    const f=flags();let bx=18,by=100,k=0;
    if(f.launched){k=Math.min(1,(now-f.boatT)/4200);bx=18+k*60;by=100-k*44;}
    if(f.launched){const o=Math.round(Math.sin(now/200)*3);paintRower(bx+42,by+5,o);}
    poly('#4a2412',bx-6,by+3,bx+86,by+3,bx+78,by+17,bx+66,by+21,bx+14,by+21,bx+4,by+16);
    poly('#7a401c',bx-4,by+7,bx+83,by+7,bx+80,by+11,bx+2,by+11);
    poly('#603016',bx+2,by+12,bx+79,by+12,bx+76,by+16,bx+7,by+16);
    poly('#ae682e',bx-6,by+3,bx+86,by+3,bx+85,by+6,bx-5,by+6);R(bx-5,by+3,90,1,'#dc9e50');
    for(let i=1;i<5;i++){R(bx+i*17,by+7,1,12,'#24100a');R(bx+i*17+2,by+8,1,1,'#c4c2ca');}
    R(bx+40,by+10,5,4,f.plugged?'#dc9e50':'#000000');if(f.plugged)R(bx+40,by+10,5,1,'#f6da9c');
    still('beach-mooring-rock',()=>boulder(6,117,10,9,['#0c0a14','#18141f','#26222e','#36323e','#4a4652','#63606c','#807d88'],3));
    if(!f.unchained){for(let i=0;i<5;i++){R(10+i*2,109+(i%2),2,2,'#a19ea8');}R(5,112,7,6,'#ffac30');R(5,112,7,1,'#fff290');R(6,108,1,4,'#dc9e50');R(10,108,1,4,'#dc9e50');R(7,108,3,1,'#dc9e50');R(8,114,1,2,'#000000');}
    else for(let i=0;i<6;i++)R(3+i*3,124+(i%2),2,1,'#a19ea8');
    if(f.launched)R(0,54,W,44,'rgba(190,186,225,'+(k*0.75)+')');
  }
  function paintRower(x,y,o){
    R(x-4,y-13,8,12,'#3838bc');R(x-4,y-13,2,12,'#221c84');R(x-2,y-20,6,7,'#f0ba90');R(x+4,y-17,1,2,'#f0ba90');
    R(x-3,y-21,3,5,'#ae682e');R(x-3,y-26,8,5,'#ffffff');R(x-2,y-21,6,1,'#a19ea8');
    line(x+2,y-9,x+9,y-6+o*0.3,'#f0ba90',2);line(x-14,y-10-o,x+22,y+3+o,'#c8823c');R(x+20,y+1+o,5,3,'#ae682e');
  }

  defineRoom('beach',{
    mood:{shadow:[52,20,96], dark:0.38,light:[255,196,140],bright:0.16}, // sunset
    draw:drawBeach,
    atmosphere(now){ // drawn over the characters
      for(let i=0;i<3;i++){
        const x=drift(now,0.012+i*0.003,i*130,440),y=14+i*8+Math.sin(now/500+i)*2,u=Math.floor(now/260+i)%2;
        R(x,y,2,1,'#05041c');R(x-3,y-1+u*2,3,1,'#05041c');R(x+2,y-1+u*2,3,1,'#05041c');
      }
    },
  });
}
