"use strict";

function drawJungle(now){
  const f=F();
  sky(['#020a08','#05130d','#081b12','#0b2318','#0f2b1d','#133322'],0,100);stars(now,30);
  light(170,12,60,'140,190,220',0.14);
  for(let i=0;i<40;i++)circ(noise(i)*W,58+noise(i+7)*34,6+noise(i+3)*9,i%2?'#0a2415':'#0d2b18');
  ctx.fillStyle='rgba(150,200,220,0.05)';
  for(const x of [118,160,186]){ctx.beginPath();ctx.moveTo(x+30,0);ctx.lineTo(x+44,0);ctx.lineTo(x-8,100);ctx.lineTo(x-34,100);ctx.fill();}
  for(const x of [8,46,92,128]){R(x,6,7,94,'#2e2014');R(x-16,0+(x%3)*4,40,24,'#0f3a1e');R(x-10,14,28,12,'#14482a');}
  R(198,8,8,94,'#2e2014');R(186,0,40,18,'#0f3a1e');
  for(const [vx,len] of [[30,38],[70,54],[112,30],[184,44],[310,50]])
    for(let y=0;y<len;y+=3){const s=Math.sin(now/1400+vx)*y/18;R(vx+s+Math.sin(y/5),y,1,3,'#1c5228');if(y%9===0)R(vx+s+1,y,3,2,'#2a6a34');}
  for(let i=0;i<4;i++){const t=(now/3200+i/4)%1;circ(284+t*12,26-t*24,2+t*4,'rgba(180,190,190,'+(0.22*(1-t))+')');}
  R(280,26,7,16,'#4a3a30');shadow(252,105,56,0.35);
  R(206,52,92,52,'#6b5030');for(let i=0;i<5;i++)R(206,58+i*10,92,1,'#4a3820');
  ctx.fillStyle='#9a7a34';ctx.beginPath();ctx.moveTo(198,56);ctx.lineTo(252,22);ctx.lineTo(306,56);ctx.fill();
  ctx.fillStyle='#7a5a24';for(let i=0;i<9;i++)ctx.fillRect(206+i*10,46-(i<5?i:8-i)*4,1,8);
  R(242,74,20,30,'#2a1a0e');R(214,64,16,12,'#ffcf5a');R(221,64,1,12,'#6b5030');
  R(0,98,W,52,'#2c3818');R(0,116,140,18,'#4a4428');for(let i=0;i<30;i++)R((i*47)%W,100+(i*13)%48,2,1,'#3a4a20');
  speckle(0,117,140,16,45,'#5a5434',41);
  for(const [mx,my] of [[24,106],[30,108],[296,112],[118,140],[262,138]]){R(mx,my,2,3,'#d8d0b8');R(mx-1,my-2,4,2,'#c0483a');R(mx,my-2,1,1,'#fff');}
  for(const [fx,fy] of [[8,148],[60,150],[300,150],[232,150],[318,108],[104,102]])
    for(let i=-4;i<5;i++){ctx.strokeStyle=i%2?'#1f5a2c':'#2a7038';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(fx,fy);ctx.quadraticCurveTo(fx+i*3,fy-14,fx+i*6,fy-8+Math.abs(i));ctx.stroke();}
  R(156,84,3,22,'#5a3a1a');R(138,66,40,20,'#8a6a3a');text('KEEP',158,74,5,'#2a1a0a');text('OUT!!',158,82,5,'#7a1a0a');
  for(let i=0;i<9;i++){const fx=(i*47+Math.sin(now/700+i)*12+W)%W,fy=40+(i*23)%50+Math.cos(now/500+i)*5;if((now/300+i)%3>1)R(fx,fy,1,1,'#ffff8a');}
  R(170,112,20,8,'#5a3a1a');R(172,110,16,3,'#7a5a3a');
  drawPerson(180,118,Object.assign({},BARN,{lboot:!!f.happy}),0,-1);
}
