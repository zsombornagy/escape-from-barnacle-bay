"use strict";

function drawJungle(now){
  const f=F();
  grad('#04100a','#123020',0,100);stars(now,30);
  for(const x of [8,46,92,128]){R(x,6,7,94,'#2e2014');R(x-16,0+(x%3)*4,40,24,'#0f3a1e');R(x-10,14,28,12,'#14482a');}
  R(198,8,8,94,'#2e2014');R(186,0,40,18,'#0f3a1e');
  R(206,52,92,52,'#6b5030');for(let i=0;i<5;i++)R(206,58+i*10,92,1,'#4a3820');
  ctx.fillStyle='#9a7a34';ctx.beginPath();ctx.moveTo(198,56);ctx.lineTo(252,22);ctx.lineTo(306,56);ctx.fill();
  ctx.fillStyle='#7a5a24';for(let i=0;i<9;i++)ctx.fillRect(206+i*10,46-(i<5?i:8-i)*4,1,8);
  R(242,74,20,30,'#2a1a0e');R(214,64,16,12,'#ffcf5a');R(221,64,1,12,'#6b5030');
  R(0,98,W,52,'#2c3818');R(0,116,140,18,'#4a4428');for(let i=0;i<30;i++)R((i*47)%W,100+(i*13)%48,2,1,'#3a4a20');
  R(156,84,3,22,'#5a3a1a');R(138,66,40,20,'#8a6a3a');text('KEEP',158,74,5,'#2a1a0a');text('OUT!!',158,82,5,'#7a1a0a');
  for(let i=0;i<9;i++){const fx=(i*47+Math.sin(now/700+i)*12+W)%W,fy=40+(i*23)%50+Math.cos(now/500+i)*5;if((now/300+i)%3>1)R(fx,fy,1,1,'#ffff8a');}
  R(170,112,20,8,'#5a3a1a');R(172,110,16,3,'#7a5a3a');
  drawPerson(180,118,Object.assign({},BARN,{lboot:!!f.happy}),0,-1);
}
