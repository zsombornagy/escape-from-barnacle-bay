"use strict";

function drawTavern(now){
  R(0,0,W,108,'#4a2c1a');R(0,0,W,6,'#2a180c');R(58,0,6,108,'#3a2010');R(196,0,6,108,'#3a2010');
  for(let i=0;i<10;i++)R(0,10+i*10,W,1,'#3f2516');
  for(let i=0;i<11;i++)speckle(0,i*10,W,9,26,i%2?'#573520':'#3c2214',i*7);
  // night window
  R(68,38,34,30,'#2a180c');R(71,41,28,24,'#101a3a');speckle(71,41,28,20,9,'#cfd8ff',5);circ(92,48,3,'#f2f0d0');
  R(84,41,2,24,'#2a180c');R(71,52,28,2,'#2a180c');R(66,68,38,3,'#7a4a24');
  // ship's wheel
  ctx.strokeStyle='#8a6030';ctx.lineWidth=2;ctx.beginPath();ctx.arc(175,24,9,0,Math.PI*2);ctx.stroke();
  ctx.lineWidth=1;for(let i=0;i<8;i++){const a=i*Math.PI/4;ctx.beginPath();ctx.moveTo(175,24);ctx.lineTo(175+Math.cos(a)*13,24+Math.sin(a)*13);ctx.stroke();}
  circ(175,24,2,'#c9a43a');
  R(0,104,W,4,'#2e1a0e');
  glow(104,26,30,'rgba(255,190,80,.35)');R(101,6,1,14,'#222');R(99,20,6,8,'#ffcf5a');
  glow(290,22,26,'rgba(255,190,80,.3)');R(287,4,1,12,'#222');R(285,16,6,7,'#ffcf5a');
  R(0,108,W,42,'#6b4426');for(let i=0;i<5;i++)R(0,112+i*8,W,1,'#5a3820');
  for(let i=0;i<5;i++)for(let j=0;j<5;j++)R((j*74+i*31)%W,108+i*8,1,8,'#4a2e1a');
  speckle(0,109,W,40,80,'#7d5231',17);
  ctx.fillStyle='rgba(120,34,34,0.75)';ctx.beginPath();ctx.ellipse(150,134,62,11,0,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='rgba(210,170,80,0.55)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(150,134,54,8,0,0,Math.PI*2);ctx.stroke();
  // door
  R(116,44,34,64,'#2a180c');R(119,47,28,61,'#5a3a1a');R(121,50,24,58,'#3a2210');R(141,78,2,2,'#c9a43a');
  // dartboard
  circ(41,46,10,'#222');circ(41,46,7,'#c03020');circ(41,46,4,'#e8e0c8');circ(41,46,1.5,'#c03020');
  R(37,43,5,5,'rgba(160,30,30,.8)');
  // shelf
  R(212,40,104,3,'#2a180c');R(212,60,104,3,'#2a180c');
  const cols=['#2f7a4a','#7a2a2a','#c9a43a','#3a5fa0','#6a3a8a'];
  for(let i=0;i<12;i++){R(216+i*8,30+(i%2),4,10-(i%2),cols[i%5]);R(217+i*8,28+(i%2),2,2,'#c89a5a');}
  for(let i=0;i<8;i++)R(218+i*12,52,6,8,'#8a6a3a');
  drawPerson(265,106,MOLLY,0,-1);
  R(205,88,115,24,'#3a2010');R(203,86,117,4,'#7a4a24');for(let i=0;i<5;i++)R(212+i*22,92,1,20,'#2a180c');
  // parrot
  R(176,58,2,52,'#5a3a1a');R(166,58,22,2,'#5a3a1a');R(170,108,14,2,'#5a3a1a');
  const bob=Math.floor(now/500)%2;
  R(172,47-bob,7,11,'#2fae4a');R(173,43-bob,6,5,'#2fae4a');R(179,45-bob,2,2,'#ffcf3a');R(176,44-bob,1,1,'#000');
  R(172,50-bob,3,7,'#d23a2a');R(174,56-bob,3,3,'#3a7acf');
  shadow(176,111,14);shadow(64,122,42);
  // table + hardtack
  drawPerson(70,118,HARD,0,1);
  R(30,104,70,5,'#5a3218');R(34,109,4,12,'#3a2010');R(92,109,4,12,'#3a2010');
  R(82,99,5,5,'#8a6a3a');R(83,98,3,1,'#e8e0c8');
}
