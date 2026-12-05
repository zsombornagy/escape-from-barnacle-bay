"use strict";

function drawBeach(now){
  const f=F();
  grad('#24164a','#ff8f4f',0,60);
  circ(64,60,13,'#ffd27a');
  R(0,58,W,40,'#1d4b78');
  for(let i=0;i<18;i++){const wx=(i*41+now*0.008*(1+i%3))%(W+20)-10;R(wx,62+(i%6)*6,9,1,'#5a8fc2');}
  for(let i=0;i<6;i++)R(((i*80+now*0.005)%440)-70,54+(i%3)*2,80,5,'rgba(225,225,240,0.45)');
  R(172,34,148,64,'#173d22');
  for(let i=0;i<9;i++){const x=170+i*17;R(x,24+(i*7)%12,22,16,i%2?'#1f5a30':'#24683a');}
  R(192,66,24,32,'#0d2414');R(196,80,16,18,'#6b5030');
  R(0,94,W,56,'#e2c07a');R(0,94,176,3,'#c8a663');
  for(let i=0;i<50;i++)R((i*53)%W,99+(i*29)%50,1,1,'#c49e5a');
  R(306,106,3,26,'#6b4a2a');R(286,100,32,9,'#8a6a3a');text('DOCKS>',302,107,6,'#2a1a0a');
  drawBoat(now);
  drawPalm();
  if(!f.crabGone)drawCrab(150,124,now);
  if(!f.bottle){R(160,118,4,9,'#2f7a4a');R(161,116,2,2,'#c89a5a');R(161,121,2,3,'#eee');}
  if(!f.stick)R(192,136,20,2,'#8a6a3a');
  if(f.cocoDown&&!f.coco){R(238,131,6,6,'#5a3a1a');R(239,132,2,1,'#7a5a3a');}
}
function drawPalm(){
  for(let i=0;i<12;i++){R(246+i*1.4,129-i*8.5,7,9,i%2?'#8a5a2b':'#73491f');}
  ctx.strokeStyle='#2f7a2f';ctx.lineWidth=3;const tx=264,ty=36;
  [[-34,10],[-24,20],[26,12],[34,22],[2,-14],[-16,-10],[16,-10]].forEach(([dx,dy])=>{ctx.beginPath();ctx.moveTo(tx,ty);ctx.quadraticCurveTo(tx+dx/2,ty+dy/2-9,tx+dx,ty+dy);ctx.stroke();});
  ctx.strokeStyle='#3f9a3f';ctx.lineWidth=1;
  [[-30,8],[30,16]].forEach(([dx,dy])=>{ctx.beginPath();ctx.moveTo(tx,ty);ctx.quadraticCurveTo(tx+dx/2,ty+dy/2-9,tx+dx,ty+dy);ctx.stroke();});
  if(!F().cocoDown){R(260,39,6,6,'#5a3a1a');R(261,40,2,1,'#7a5a3a');}
}
function drawCrab(x,y,now){
  const c=Math.floor(now/350)%2;
  for(let i=0;i<3;i++){R(x-10,y-4+i*2,3,1,'#a83020');R(x+7,y-4+i*2,3,1,'#a83020');}
  R(x-7,y-6,14,6,'#d2452e');R(x-5,y-8,10,2,'#e05a40');
  R(x-3,y-11,1,3,'#222');R(x+2,y-11,1,3,'#222');R(x-3,y-12,1,1,'#fff');R(x+2,y-12,1,1,'#fff');
  R(x-12,y-10-c,4,4,'#d2452e');R(x+8,y-10-(1-c),4,4,'#d2452e');
}
function drawBoat(now){
  const f=F();let bx=18,by=100,k=0;
  if(f.launched){k=Math.min(1,(now-f.boatT)/4200);bx=18+k*60;by=100-k*44;}
  if(f.launched){R(bx+38,by-2,6,9,'#3a5fa0');R(bx+39,by-9,5,6,'#f0c8a0');R(bx+38,by-15,7,6,'#fff');
    const o=Math.sin(now/200)*3;R(bx+30,by+4+o,22,1,'#8a6a3a');}
  R(bx-2,by+4,84,3,'#8a5530');R(bx,by+7,80,9,'#6b3e1f');R(bx+4,by+16,72,4,'#5a3218');R(bx+2,by+7,76,2,'#3d2312');
  for(let i=1;i<4;i++)R(bx+i*20,by+5,2,3,'#5a3218');
  R(bx+40,by+10,5,4,f.plugged?'#c89a5a':'#111');
  R(0,108,13,14,'#6e6e6e');R(2,106,8,3,'#8a8a8a');
  if(!f.unchained){for(let i=0;i<4;i++)R(11+i*2,110+(i%2),2,1,'#aaa');R(5,111,6,5,'#c9a43a');R(6,108,1,3,'#c9a43a');R(9,108,1,3,'#c9a43a');R(7,113,2,1,'#222');}
  else{for(let i=0;i<5;i++)R(3+i*2,122,2,1,'#aaa');}
  if(f.launched)R(0,54,W,44,'rgba(225,225,240,'+(k*0.7)+')');
}
