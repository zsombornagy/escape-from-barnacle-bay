"use strict";

const $=id=>document.getElementById(id);
const cv=$('c'),ctx=cv.getContext('2d');
const W=320,H=150,K=3,SAVE='barnacle_bay_save_v1';
let S=null,verb='walk',item1=null,busy=false,hover='',speech=null,fade=0,ended=false;
const P={x:140,y:128,tx:140,ty:128,face:1,frame:0,walking:false,arrive:null,hidden:false};
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const F=()=>S.f;
const has=id=>S.inv.includes(id);
function add(id){if(!has(id))S.inv.push(id);renderInv();}
function del(id){S.inv=S.inv.filter(i=>i!==id);if(item1===id)item1=null;renderInv();}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

/* ---------- drawing helpers ---------- */
function R(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h);}
function circ(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}
function grad(a,b,y0,y1){const g=ctx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);ctx.fillStyle=g;ctx.fillRect(0,y0,W,y1-y0);}
function text(t,x,y,s,c){ctx.font='bold '+s+'px "Courier New",monospace';ctx.fillStyle=c;ctx.textAlign='center';ctx.fillText(t,x,y);ctx.textAlign='left';}
function glow(x,y,r,c){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);}
let seed=7;const rand=()=>(seed=(seed*16807)%2147483647)/2147483647;
const STARS=Array.from({length:60},()=>[rand()*W,rand()*70,rand()]);
function stars(now,maxY){for(const [x,y,b] of STARS){if(y>maxY)continue;const tw=Math.sin(now/600+b*20)>0.6;R(x,y,1,1,tw?'#fff':'#8890c0');}}

function drawPerson(x,y,o,frame,face){
  x=Math.round(x);y=Math.round(y);face=face||1;
  const s=frame?((frame%2)?1:-1):0, B=o.boots||'#2a1a10';
  if(o.dress){R(x-6,y-14,12,13,o.dress);R(x-4,y-2,3,2,B);R(x+1,y-2,3,2,B);}
  else{
    R(x-4+s,y-12,3,11,o.pants);R(x+1-s,y-12,3,11,o.pants);
    R(x-5+s,y-2,4,2,o.lboot===false?o.skin:B);R(x+1-s,y-2,4,2,B);
  }
  R(x-6,y-26,12,14,o.shirt);
  if(o.stripes)for(let i=0;i<4;i++)R(x-6,y-25+i*3,12,1,o.stripes);
  if(o.apron)R(x-4,y-21,8,12,'#f2f2f2');
  if(o.coat){R(x-7,y-26,3,17,o.coat);R(x+4,y-26,3,17,o.coat);}
  if(o.vest){R(x-6,y-26,3,13,o.vest);R(x+3,y-26,3,13,o.vest);}
  R(x-6,y-14,12,2,o.belt||'#3a2414');
  const sl=o.sleeve||o.shirt;
  R(x-8,y-25+s,2,10,sl);R(x+6,y-25-s,2,10,sl);
  R(x-8,y-15+s,2,2,o.skin);R(x+6,y-15-s,2,2,o.skin);
  R(x-4,y-35,8,9,o.skin);
  if(o.hair){R(x-4,y-36,8,3,o.hair);R(face>0?x-4:x+2,y-35,2,5,o.hair);}
  R(face>0?x+1:x-2,y-32,1,2,'#000');
  if(o.specs){R(x-4,y-32,8,1,'#ddd');R(face>0?x:x-3,y-33,3,3,'rgba(200,230,255,.6)');}
  if(o.patch){R(face>0?x+1:x-3,y-33,3,3,'#000');R(x-4,y-34,8,1,'#000');}
  if(o.beard)R(x-4,y-30,8,o.beardLen||4,o.beard);
  if(o.mous)R(x-3,y-29,6,1,o.mous);
  if(o.hat==='toque'){R(x-4,y-40,8,5,'#fff');R(x-5,y-45,10,6,'#fff');R(x-4,y-36,8,1,'#ccc');}
  if(o.hat==='tricorn'){R(x-9,y-38,18,3,'#151515');R(x-5,y-43,10,5,'#151515');R(x-1,y-42,2,2,'#eee');R(x-9,y-38,18,1,'#c9a43a');}
  if(o.hat==='cap'){R(x-5,y-39,10,4,'#223355');R(face>0?x+3:x-8,y-36,5,1,'#223355');R(x-1,y-38,2,1,'#c9a43a');}
  if(o.hat==='bun'){R(x-2,y-40,5,4,o.hair);}
  if(o.hat==='bald'){R(x-4,y-36,8,1,o.skin);R(x-5,y-34,1,4,'#bbb');R(x+4,y-34,1,4,'#bbb');}
}
const FENN={skin:'#f0c8a0',hair:'#c0602a',shirt:'#3a5fa0',stripes:'#2a4a80',apron:true,pants:'#5a4030',hat:'toque'};
const HARD={skin:'#e0b090',hair:'#111',shirt:'#eee',coat:'#a01e1e',sleeve:'#a01e1e',pants:'#222',beard:'#151515',beardLen:6,patch:true,hat:'tricorn'};
const MOLLY={skin:'#f0c8a0',hair:'#7a3a1a',shirt:'#e8e0c8',dress:'#2f6a3a',vest:'#2f6a3a',hat:'bun'};
const QUIB={skin:'#f2d0b0',shirt:'#f0f0e0',vest:'#6a3a8a',pants:'#333',specs:true,hat:'bald',mous:'#888'};
const PRU={skin:'#e8c0a0',shirt:'#6a7080',pants:'#454a55',mous:'#4a3020',hat:'cap'};
const BARN={skin:'#d8a880',hair:'#ddd',shirt:'#7a6a4a',pants:'#5a4a3a',beard:'#eee',beardLen:12,boots:'#3a2a1a'};

/* ---------- rooms ---------- */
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
function drawDock(now){
  const f=F();
  grad('#070a24','#2a3462',0,100);stars(now,70);circ(292,20,9,'#f2f0d0');circ(296,18,8,'#1a2050');
  R(0,80,W,22,'#122a4a');
  // tavern
  R(8,28,100,74,'#5a3b24');R(4,22,108,8,'#3a2414');for(let i=0;i<7;i++)R(8,36+i*10,100,1,'#4a2e1a');
  glow(27,56,18,'rgba(255,200,90,.35)');glow(87,56,18,'rgba(255,200,90,.35)');
  R(20,50,14,12,'#ffcf5a');R(80,50,14,12,'#ffcf5a');R(26,50,1,12,'#5a3b24');R(86,50,1,12,'#5a3b24');
  R(44,66,26,36,'#3a2414');R(46,68,22,34,'#1e120a');R(64,85,2,2,'#c9a43a');
  R(30,32,56,11,'#1e120a');text('RUSTY ANCHOR',58,40,6,'#ffcf5a');
  // shop
  R(124,40,80,62,'#3e4f5a');R(120,34,88,8,'#26323a');
  R(132,56,18,14,'#9fe0d0');R(140,56,1,14,'#3e4f5a');
  R(158,68,24,34,'#26323a');R(160,70,20,32,'#15202a');
  R(136,44,56,9,'#15202a');text("QUIBBLE'S",164,51,5,'#9fe0d0');
  // booth
  R(228,52,62,50,'#6a6a72');R(224,48,70,6,'#45454d');
  R(240,62,38,22,'#ffe9a8');
  drawPerson(259,96,PRU,0,-1);
  R(228,84,62,18,'#6a6a72');R(236,84,46,3,'#45454d');
  R(234,88,50,9,'#45454d');text('DOCKMASTER',259,95,5,'#ffe9a8');
  // pier
  R(0,100,W,28,'#7a5634');for(let i=0;i<6;i++)R(0,101+i*5,W,1,'#5e4026');
  for(let i=0;i<14;i++)R(i*24+(i%2)*6,101,1,26,'#5e4026');
  R(0,128,W,22,'#0f2340');for(let i=0;i<14;i++){const wx=(i*31+now*0.01)%(W+20)-10;R(wx,132+(i%4)*4,8,1,'#2a4a7a');}
  for(let i=0;i<7;i++)R(10+i*48,124,5,12,'#4a3020');
  // barrel, rod
  R(198,90,14,16,'#6b4a2a');R(198,93,14,1,'#3a2a1a');R(198,101,14,1,'#3a2a1a');
  if(!f.rod){ctx.strokeStyle='#a07a40';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(214,108);ctx.lineTo(224,68);ctx.stroke();R(213,100,3,3,'#555');}
  // gull
  R(298,92,5,36,'#5e4026');const b=Math.floor(now/900)%3===0?1:0;
  R(295,85-b,10,6,'#eee');R(303,83-b,3,3,'#eee');R(306,84-b,2,1,'#e8a020');R(296,86-b,5,2,'#999');R(304,83-b,1,1,'#000');
}
function drawTavern(now){
  R(0,0,W,108,'#4a2c1a');R(0,0,W,6,'#2a180c');R(58,0,6,108,'#3a2010');R(196,0,6,108,'#3a2010');
  for(let i=0;i<10;i++)R(0,10+i*10,W,1,'#3f2516');
  glow(104,26,30,'rgba(255,190,80,.35)');R(101,6,1,14,'#222');R(99,20,6,8,'#ffcf5a');
  glow(290,22,26,'rgba(255,190,80,.3)');R(287,4,1,12,'#222');R(285,16,6,7,'#ffcf5a');
  R(0,108,W,42,'#6b4426');for(let i=0;i<5;i++)R(0,112+i*8,W,1,'#5a3820');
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
  // table + hardtack
  drawPerson(70,118,HARD,0,1);
  R(30,104,70,5,'#5a3218');R(34,109,4,12,'#3a2010');R(92,109,4,12,'#3a2010');
  R(82,99,5,5,'#8a6a3a');R(83,98,3,1,'#e8e0c8');
}
function drawShop(now){
  R(0,0,W,110,'#2a4444');for(let i=0;i<10;i++)R(i*34,0,1,110,'#223a3a');
  R(0,110,W,40,'#4a3a2a');for(let i=0;i<4;i++)R(0,116+i*9,W,1,'#3a2c1e');
  // door
  R(12,44,32,66,'#15202a');R(15,47,26,63,'#3a5a5a');R(17,50,22,60,'#1d2e2e');R(35,80,2,2,'#c9a43a');
  // shelves
  for(let r=0;r<3;r++){R(60,34+r*20,130,2,'#5a3a24');}
  const junk=[['#c9a43a',6,6],['#8a8a8a',4,9],['#7a2a2a',8,5],['#3a5fa0',5,7],['#ddd',6,4],['#6a3a8a',4,8]];
  for(let r=0;r<3;r++)for(let i=0;i<8;i++){const j=junk[(i+r*3)%6];if(r===1&&i===5)continue;R(66+i*15,34+r*20-j[2],j[1],j[2],j[0]);}
  // shrunken head
  R(140,47,7,7,'#7a5a3a');R(141,46,5,2,'#222');R(142,50,1,1,'#000');R(145,50,1,1,Math.floor(now/2200)%5===0?'#7a5a3a':'#000');R(142,52,3,1,'#3a2a1a');
  // swordfish
  R(214,22,44,7,'#5a7aa0');R(258,24,22,1,'#ccc');R(206,19,9,13,'#4a6a90');R(250,23,2,2,'#000');R(226,18,8,4,'#4a6a90');
  R(224,32,22,6,'#5a3a24');text('ONE THAT',235,36,3,'#e8d8a0');
  drawPerson(225,108,QUIB,0,-1);
  R(160,88,125,24,'#5a3a24');R(158,86,129,4,'#8a5a34');
  // jar
  R(171,72,16,16,'rgba(200,230,255,0.35)');R(171,70,16,3,'#a07a40');R(173,78,12,9,'#d9b46a');R(175,80,2,2,'#b8904a');R(180,83,2,2,'#b8904a');
  // case
  R(240,76,32,12,'rgba(170,220,255,0.35)');R(240,76,32,1,'#ccc');circ(256,82,4,'#c9a43a');R(256,79,1,3,'#c03020');
  R(272,72,10,6,'#e8e0c8');text('500',277,77,4,'#7a2a2a');
}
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

const ROOMS={
beach:{floor:[98,145],draw:drawBeach,hot:[
  {name:'sea',r:[0,58,172,36],at:[110,100],look:"The sea. Past the reef sits a wall of fog so thick you could spread it on toast. Out there I'd row in circles without something to steer by.",pick:"I tried carrying the sea once. Very damp. Zero stars.",talk:"'Hello, sea.' The sea says 'shhhhh'. Rude.",use:{rod:()=>say('P',"Nothing bites in these shallows. I'd need deeper water.")}},
  {name:'jungle path',r:[186,64,34,34],at:[204,99],exit:'jungle',look:"A muddy path winding into the jungle. Something up there smells of old socks and grumpiness."},
  {name:'palm tree',r:[240,28,40,112],at:[234,136],
    look:()=>say('P',F().cocoDown?"A palm tree, now tragically coconut-free.":"A tall palm tree. A single coconut dangles at the top, well out of my reach."),
    push:()=>say('P',F().cocoDown?"I shake it. Nothing else falls. Except my dignity.":"I shake the trunk. The coconut clings on, mocking me."),
    pick:"I'm a cook, not a lumberjack.",talk:"'Nice tree.' It rustles. I'll take that as a thank you.",
    use1:"I tried climbing it. My knees filed a formal complaint.",
    use:{stick:async()=>{if(F().cocoDown)return say('P',"No more coconuts up there.");await say('P',"I reach up and give the coconut a good whack with the stick...");F().cocoDown=true;await wait(300);await say('P',"Down it comes! Ow. Mostly on my foot.");}}},
  {name:'rowboat',r:[14,98,88,24],at:[108,124],
    look:()=>{const f=F();let s="A battered little rowboat.";s+=f.plugged?" The cork is jammed snugly in the hole.":" There's a small round hole in the hull.";s+=f.unchained?" Free as a bird.":" It's chained to a rock with a padlock.";return say('P',s);},
    pick:"It's a bit big for my pockets.",open:"It's a boat, not a cupboard.",talk:"'Will you carry me away from here?' The boat creaks. Promising.",
    push:()=>tryLaunch(),use1:()=>tryLaunch(),
    use:{cork:plugHole,key:unlock,oars:()=>tryLaunch(),compass:()=>tryLaunch(),
      stick:"Row with a stick? Bold. Stupid, but bold.",rod:"Fishing won't get me off this island."}},
  {name:'padlock',r:[0,104,16,20],at:[24,126],show:()=>!F().unchained,
    look:"A rusty padlock, chaining the rowboat to a rock. Someone's very attached to this boat.",
    open:"It's locked. Funnily enough, that's what padlocks do.",pick:"It's attached to a chain, attached to a rock. The rock wins.",
    use:{key:unlock,stick:"I poke at the lock. The lock is unimpressed."}},
  {name:'crab',r:[138,108,26,18],at:[128,130],show:()=>!F().crabGone,
    look:"A big grumpy crab guarding that bottle like it's the crown jewels. It keeps glancing hungrily up at the palm tree.",
    talk:"'Excuse me, may I have that bottle?' The crab clacks its claws. That's crab for 'no'.",
    pick:"And lose a finger? I need those for chopping onions.",push:"I nudge it with my shoe. It nudges my shoe with its claw. Hard.",
    use:{stick:"I poke the crab. The crab pokes back. Harder."},
    give:{coconut:async()=>{del('coconut');await say('P',"Here you go, little fellow. Coconut?");await wait(400);F().crabGone=true;await say('P',"Its eyes light up! It grabs the coconut and scuttles off sideways into the rocks.");await say('P',"...leaving the bottle unguarded.");}}},
  {name:'bottle',r:[157,113,10,14],at:[140,130],show:()=>!F().bottle,
    look:"A green bottle, corked tight. There's something rolled up inside!",
    pick:async()=>{if(!F().crabGone)return say('P',"I reach for it and the crab snaps at my fingers. YEOWCH! Not while that thing's on guard.");F().bottle=true;add('bottle');await say('P',"Got it!");},
    open:()=>say('P',F().crabGone?"I'd better pick it up first.":"Not with that crab watching.")},
  {name:'driftwood stick',r:[188,131,28,9],at:[200,142],show:()=>!F().stick,look:"A long piece of driftwood. Sturdy, too.",
    pick:async()=>{F().stick=true;add('stick');await say('P',"A good stick. Every adventurer needs a good stick.");}},
  {name:'coconut',r:[234,127,14,12],at:[226,136],show:()=>F().cocoDown&&!F().coco,look:"A hard, hairy coconut.",
    pick:async()=>{F().coco=true;add('coconut');await say('P',"One coconut, slightly dented by my foot.");}},
  {name:'path to the docks',r:[296,95,24,55],at:[314,128],exit:'dock',look:"The sign says DOCKS. Civilisation! Sort of."},
]},
dock:{floor:[104,126],draw:drawDock,hot:[
  {name:'water',r:[0,128,320,22],at:[150,126],look:"Deep, dark harbour water. People have been dropping things in there for centuries.",
    pick:"It slips through my fingers.",talk:"'Hello down there!' Nothing. Not even a mermaid.",
    use:{rod:async()=>{const f=F();if(f.boot)return say('P',"I cast again... seaweed. More seaweed. I think the harbour's run out of junk.");await say('P',"I cast the line into the harbour...");await wait(900);await say('P',"Something's biting! It's heavy! It's...");f.boot=true;add('boot');await say('P',"...a boot. A soggy old left boot. Thrilling.");}}},
  {name:'Rusty Anchor tavern',r:[44,66,26,36],at:[57,106],exit:'tavern',look:"The Rusty Anchor. It smells of grog, fish and bad decisions."},
  {name:"Quibble's Curios",r:[158,68,24,34],at:[170,106],exit:'shop',look:"Quibble's Curios. 'Oddities, Necessities, Absolutely No Refunds.'"},
  {name:'Dockmaster Pruitt',r:[228,52,62,50],at:[250,112],person:true,face:1,
    look:"Dockmaster Pruitt. He has the look of a man who has stamped ten thousand forms and loved every single one.",
    talk:talkPruitt,pick:"He's bolted into that booth, I think. Spiritually.",
    give:{sform:async()=>{del('sform');await say('pru',"Form 7-B... signed by the senior resident... let me see...");await say('pru',"*KA-CHUNK* Approved!");F().keyGiven=true;add('key');add('oars');await say('pru',"Here's the key to the padlock, and the boat's oars. Regulation 14 says they travel together.");await say('pru',"Bon voyage. Please do not come back.");},
      form:()=>say('pru',"It isn't signed. Senior resident. Old Barnaby. In the jungle. Chop chop."),
      coin:()=>say('pru',"Is that a BRIBE? Sir, this is a regulated dock!"),
      oars:()=>say('pru',"No take-backs. Regulation 9.")}},
  {name:'barrel',r:[196,88,16,20],at:[195,112],look:"A barrel of salted fish. As a professional cook, I disapprove of the salting.",open:"The smell alone could knock out a seagull.",pick:"Too heavy, too smelly."},
  {name:'fishing rod',r:[209,66,18,42],at:[205,112],show:()=>!F().rod,look:"A fishing rod, leaning against the barrel.",
    pick:async()=>{F().rod=true;add('rod');await say('pru',"Take it if you like. Thirty years, never caught a single fish. Only junk.");}},
  {name:'seagull',r:[292,80,16,46],at:[286,116],look:"A seagull. It's looking at me like I owe it money.",talk:"'Hello, gull.' 'SKRAW!' Charming.",pick:"It's not that kind of bird.",push:"I'm not picking a fight with a seagull. They hold grudges."},
  {name:'path to the beach',r:[0,92,12,36],at:[3,114],exit:'beach',look:"Back to the beach where I was so rudely abandoned."},
]},
tavern:{floor:[114,145],draw:drawTavern,onEnter:async()=>{if(!F().seenTav){F().seenTav=true;await say('hard',"HAR! A landlubber in an apron! Fancy a Boast Battle, cook? HAR HAR HAR!");}},hot:[
  {name:'door',r:[116,44,34,64],at:[133,116],exit:'dock',look:"The door back out to the dock."},
  {name:'dartboard',r:[30,35,22,22],at:[44,118],look:"A dartboard. Someone's pinned a little drawing of Captain Hardtack to the bullseye.",pick:"Hardtack's sitting right there. Better not."},
  {name:'shelf of bottles',r:[212,26,104,38],at:[240,116],look:"Grog, grog, extra-strong grog, and something labelled 'DO NOT'.",pick:()=>say('molly',"Hands off the merchandise, sweetheart.")},
  {name:'bar counter',r:[203,86,117,26],at:[240,116],look:"A sticky bar counter. My shoes are making little kissing noises.",push:"It's nailed down. Probably for good reason."},
  {name:'Molly',r:[255,64,22,26],at:[242,116],person:true,face:1,look:"Molly, the bartender. She looks like she could arm-wrestle a kraken and win.",talk:talkMolly,pick:"Absolutely not.",
    give:{coin:()=>say('molly',"Keep your doubloon, love. I've no grog left that's fit to drink anyway.")}},
  {name:'parrot',r:[164,38,20,24],at:[168,116],person:true,face:1,
    look:()=>say('P',F().fed?"A scruffy green parrot, crunching happily.":"A scruffy green parrot. Its eyes keep darting to my pockets."),
    talk:async()=>{if(!F().fed){await say('P',"Hello, pretty bird.");await say('parrot',"SQUAWK! CRACKER! CRACKER! SQUAWK!");}else{await say('parrot',"SQUAWK! 'Men tremble at my name!' 'They're trying not to laugh!' HAHAHA!");}},
    pick:"It's Molly's parrot. And it bites.",
    give:{biscuit:async()=>{del('biscuit');F().fed=true;await say('parrot',"SQUAWK! CRUNCH CRUNCH CRUNCH!");await say('parrot',"SQUAWK! 'Grown men tremble at the very sound of my name!'");await say('parrot',"SQUAWK! 'That's because they're trying so hard not to laugh!' HAHAHAHA!");F().know_c2=true;await say('molly',"Ha! She's been squawking that one since old Barnaby said it to Hardtack. He went purple as a plum.");await say('hard',"Shut that bird up, Molly!");}}},
  {name:'Captain Hardtack',r:[58,74,28,32],at:[96,118],person:true,face:-1,
    look:()=>say('P',F().won?"Captain Hardtack, sulking into his grog.":"Captain Hardtack. Big hat, big beard, even bigger ego."),
    talk:talkHardtack,pick:"He weighs more than my whole boat.",
    give:{coin:()=>say('hard',"I don't take bribes, cook. I take VICTORIES! HAR!")}},
  {name:'table',r:[30,99,70,22],at:[96,118],look:"A table covered in grog rings and carved initials. One just says 'HARDTACK IS THE BEST' in his handwriting."},
]},
shop:{floor:[114,145],draw:drawShop,hot:[
  {name:'door',r:[12,44,32,66],at:[30,118],exit:'dock',look:"The door back out to the dock."},
  {name:'shelves',r:[60,14,130,62],at:[120,118],look:"Shelves crammed with junk. Spoons, bent spoons, very bent spoons...",pick:()=>say('quib',"Ah ah ah! Touch it, you bought it.")},
  {name:'shrunken head',r:[138,44,12,12],at:[140,118],look:"A shrunken head. Did it just wink at me? I'm choosing not to think about that.",talk:"'Hello?' ...Nothing. Thank goodness.",pick:()=>say('quib',"That's not for sale. He's... family.")},
  {name:'stuffed swordfish',r:[204,16,78,24],at:[240,118],look:"A stuffed swordfish. The plaque says 'THE ONE THAT GOT AWAY... EVENTUALLY.'"},
  {name:'Mr Quibble',r:[214,64,24,26],at:[215,118],person:true,face:1,look:"Mr Quibble, the shopkeeper. He's polishing a spoon with unsettling intensity.",talk:talkQuibble,
    give:{coin:buyBiscuit},pick:"I don't think he's for sale."},
  {name:'biscuit jar',r:[169,68,20,20],at:[180,118],look:"A jar of ship's biscuits. Hard as cannonballs, but they keep for decades.",
    pick:()=>say('quib',"One doubloon a biscuit, my good man. No doubloon, no biscuit."),open:()=>say('quib',"Doubloon first, fingers second!")},
  {name:'glass case',r:[238,70,46,18],at:[255,118],look:"A fine brass compass in a locked glass case. The price tag says 500 doubloons. Five. Hundred.",
    pick:"It's locked. And Quibble is watching me like a hawk.",open:"Locked. Of course it's locked."},
]},
jungle:{floor:[100,145],draw:drawJungle,onEnter:async()=>{if(!F().seenJun){F().seenJun=true;await say('barn',"Who's there?! Can't you read the sign? Go away! I'm in mourning!");}},hot:[
  {name:'hut',r:[200,22,104,82],at:[250,108],look:"A ramshackle hut made of driftwood and stubbornness.",open:()=>say('barn',"Oi! Private property!"),push:"It wobbles alarmingly. I'd better stop."},
  {name:'sign',r:[136,64,44,42],at:[150,112],look:"The sign reads: KEEP OUT!! The second exclamation mark feels personal."},
  {name:'old hermit',r:[168,72,24,48],at:[158,122],person:true,face:1,
    look:()=>say('P',F().happy?"Old Barnaby, happily wiggling his toes inside both boots.":"An old hermit with a beard down to his belt. He's only wearing one boot. His other foot looks very cold."),
    talk:talkBarnaby,pick:"He's ninety-seven. I'm not carrying him anywhere.",
    give:{boot:giveBoot,form:signForm,sform:()=>say('barn',"Already signed it, didn't I? Me memory's not THAT bad. Who are you again?"),
      coin:()=>say('barn',"Money? What would I spend it on? Bark?"),
      biscuit:()=>say('barn',"I've only got three teeth left. I'm not risking them on that.")}},
  {name:'path to the beach',r:[0,92,14,58],at:[4,124],exit:'beach',look:"The path back down to the beach."},
]},
};
const ENTRY={beach:{dock:[296,126],jungle:[204,100],def:[140,128]},dock:{beach:[14,116],tavern:[57,106],shop:[170,106],def:[60,116]},tavern:{def:[133,118]},shop:{def:[30,120]},jungle:{def:[18,124]}};

/* ---------- items ---------- */
const ITEMS={stick:'driftwood stick',coconut:'coconut',bottle:'bottle',cork:'cork',note:'soggy note',rod:'fishing rod',boot:'soggy boot',coin:'gold doubloon',biscuit:"ship's biscuit",form:'Form 7-B',sform:'signed Form 7-B',key:'brass key',oars:'oars',compass:'compass'};
async function openBottle(){del('bottle');add('cork');add('note');await say('P',"I pull out the cork and shake the note free.");}
async function openBoot(){if(F().bootEmpty)return say('P',"Empty. Just seawater and regret.");F().bootEmpty=true;add('coin');await say('P',"I tip the boot upside down. Out falls a gold doubloon! The ocean pays dividends.");}
const INV={
  stick:{look:"A sturdy piece of driftwood. Good for reaching things. And poking things."},
  coconut:{look:"A hard, hairy coconut.",open:"Without a machete? I'd break a tooth. Or a hand.",use1:"I'm not hungry enough to fight a coconut."},
  bottle:{look:"A green bottle, corked tight. There's a rolled-up note inside!",open:openBottle,use1:openBottle},
  cork:{look:"A chunky cork. Good for plugging things up."},
  note:{look:async()=>{await say('P',"It's a torn page: 'BOASTING FOR BEGINNERS, Lesson 3.'");await say('P',"'Should a braggart crow about how fast his ship is, simply reply: Pity it spends all its time running away.'");F().know_c3=true;await say('P',"The rest of the book is presumably fish food.");},use1:"It's a note. I read it, I don't use it.",open:"It's already unrolled."},
  rod:{look:"A fishing rod. Never caught a fish, apparently. Only junk.",use1:"I need to use it WITH some water."},
  boot:{look:()=>say('P',F().bootEmpty?"A soggy, empty old boot. A left one, if that matters to anyone.":"A soggy old left boot. Something rattles around inside it."),open:openBoot,use1:openBoot},
  coin:{look:"A gold doubloon. My entire fortune.",use1:"There's nothing to spend it on in my pocket."},
  biscuit:{look:"A ship's biscuit. Hard enough to stop a cannonball.",use1:"I'd break my teeth. And I have standards."},
  form:{look:"Form 7-B: Application for Departure. Requires the signature of the island's most senior resident."},
  sform:{look:"Form 7-B, signed by old Barnaby. It's mostly a muddy thumbprint, but it counts."},
  key:{look:"A brass key. For the padlock on the rowboat."},
  oars:{look:"A pair of oars. Essential rowing equipment, I'm told."},
  compass:{look:"Captain Hardtack's enchanted compass. It glows faintly and points straight through any fog.",use1:"It points... that way. Out to sea. Where the boat is."},
};

/* ---------- default lines ---------- */
const DEF={look:["Nothing special about it.","Yep. That's definitely a thing."],pick:["I don't think I can pick that up.","Nah.","It's not going anywhere, and neither am I with it."],
  open:["That doesn't open.","I can't open that."],close:["That doesn't close.","It's not open."],push:["It won't budge.","Pushing it achieves nothing. Story of my life."],
  talk:["I don't think it's much of a talker.","Talking to objects. The island is getting to me."],walk:[""]};
const INVDEF={pick:["I already have it."],talk:["It's not much of a conversationalist."],push:["I push it around my pocket. Fun."],close:["It's not open."],open:["It doesn't open."]};
const NO_USE=["That doesn't work.","I don't see how those go together.","That would be silly. Even for me."];
const NO_USE1=["I can't use that by itself.","Use it how, exactly?"];
const NO_GIVE_P=["I don't think they want that.","They don't seem interested."];

/* ---------- puzzle scripts ---------- */
async function plugHole(){if(F().plugged)return say('P',"It's already plugged.");del('cork');F().plugged=true;await say('P',"I jam the cork into the hole. A perfect fit! Well... a fit.");}
async function unlock(){if(F().unchained)return say('P',"It's already unlocked.");del('key');F().unchained=true;await say('P',"*click* The padlock pops open and the chain clatters to the sand.");}
async function tryLaunch(){
  const f=F();
  if(!f.plugged)return say('P',"There's a hole in the hull. I'd sink before I got my socks wet.");
  if(!f.unchained)return say('P',"It's chained to that rock. Somebody really doesn't want this boat stolen.");
  if(!has('oars'))return say('P',"I can't row without oars. I tried paddling with my hands once. Never again.");
  if(!has('compass'))return say('P',"In that fog I'd just row in circles. I need some way to find my way.");
  await say('P',"Hole plugged. Chain off. Oars ready. Compass glowing.");
  await say('P',"Barnacle Bay... it's been damp.");
  P.hidden=true;f.launched=true;f.boatT=performance.now();
  await wait(4600);
  ended=true;try{localStorage.removeItem(SAVE);}catch(e){}
  $('end').style.display='flex';
}
async function buyBiscuit(){
  if(!has('coin'))return say('quib',"No doubloon, no biscuit.");
  del('coin');add('biscuit');F().bought=true;
  await say('quib',"A doubloon! Splendid. One ship's biscuit, freshly baked in... let me see... 1712.");
}
async function giveBoot(){
  const f=F();del('boot');f.happy=true;
  await say('barn',"Me BOOT! Me beautiful left boot!");
  await say('P',"I fished it out of the harbour.");
  if(!f.bootEmpty){f.bootEmpty=true;add('coin');await say('barn',"Eh? There's a doubloon rattlin' around in here. Not mine. Here, take it.");}
  await say('barn',"Ahhh. Warm toes for the first time in three years. Thank ye, lad. Ye've warmed an old man's heart. Well. Mainly his foot.");
}
async function signForm(){
  if(!F().happy){await say('barn',"Sign? Paperwork? With me left foot freezin'? Not a chance.");return say('barn',"Bring me a bit of comfort first, then we'll talk.");}
  await say('barn',"Senior resident's signature, is it? Gimme that.");
  del('form');add('sform');await say('barn',"*scribble* *smudge* *lick* There. That's me mark.");
}

/* ---------- dialogues ---------- */
async function dialog(build){
  while(true){
    const opts=build().filter(Boolean);
    const i=await choose(opts.map(o=>o[0]));
    await say('P',opts[i][0]);
    if(!opts[i][1])return;
    await opts[i][1]();
  }
}
function talkPruitt(){const f=F();return dialog(()=>[
  ["Who are you?",async()=>{await say('pru',"Augustus Pruitt, Dockmaster of Barnacle Bay. Nothing leaves this harbour without the proper paperwork.");}],
  ["I need to leave this island.",async()=>{
    if(f.keyGiven)return say('pru',"You have your key and your oars. Off you go. Shoo.");
    if(!f.gotForm){await say('pru',"Leaving? Then you'll need Form 7-B: Application for Departure.");f.gotForm=true;add('form');
      await say('pru',"Here. It must be countersigned by the island's most senior resident. Bring it back to me and I'll stamp it.");return;}
    await say('pru',"Bring me Form 7-B, signed by the senior resident. Regulations are regulations.");}],
  f.gotForm&&!f.keyGiven?["Who's the most senior resident?",async()=>{await say('pru',"Old Barnaby. Lives in the jungle up past the beach. He's ninety-seven. Or possibly a very old goat. Records are unclear.");}]:null,
  ["Can I take that rowboat on the beach?",async()=>{if(f.keyGiven)return say('pru',"It's all yours. Please leave.");await say('pru',"That boat is impounded. The padlock key and the oars stay with me until I see a properly signed Form 7-B.");}],
  !f.rod?["Is that your fishing rod?",async()=>{await say('pru',"It is. Thirty years, never caught a fish. Only junk. Help yourself.");}]:null,
  ["Goodbye.",null]]);}
function talkMolly(){const f=F();return dialog(()=>[
  ["What's good here?",async()=>{await say('molly',"Grog. That's the menu. Grog.");}],
  ["Who's the big fellow in the hat?",async()=>{f.mollyHard=true;await say('molly',"Captain Hardtack. Undefeated Boast Battle champion of Barnacle Bay.");await say('molly',"Well. ALMOST undefeated. Don't tell him I said that.");}],
  f.mollyHard?["Almost undefeated?",async()=>{await say('molly',"Only one person ever beat him: old Barnaby, the hermit up in the jungle.");await say('molly',"Mind you, Barnaby's been in a foul mood ever since he lost his boot in the big storm.");}]:null,
  ["Does your parrot talk?",async()=>{await say('molly',"Polly? Picked up every word ever said in this bar. But she won't say a thing on an empty stomach.");}],
  ["I'm trying to get off this island.",async()=>{await say('molly',"Then you want Pruitt, out on the dock. Loves a bit of paperwork, that one. Loves it a bit too much.");}],
  ["Goodbye.",null]]);}
function talkQuibble(){const f=F();return dialog(()=>[
  ["What do you sell?",async()=>{await say('quib',"Curios! Oddities! Necessities! Ship's biscuits, one doubloon each. And that magnificent compass: five hundred.");}],
  ["Five hundred doubloons for a compass?!",async()=>{await say('quib',"It's a very good compass. If you're short, Captain Hardtack wagers his own compass on his Boast Battles.");await say('quib',"Nobody's ever won it, of course. Ha!");}],
  !f.bought?["Can I have a biscuit?",async()=>{if(has('coin')){await say('P',"Here's a doubloon.");return buyBiscuit();}await say('quib',"Free biscuits? Ha! One doubloon.");await say('quib',"People are always dropping valuables off that dock. Maybe the sea will make you rich.");}]:null,
  ["Do you buy things?",async()=>{await say('quib',"Only treasure. And nothing you're carrying is treasure. I can tell by the smell.");}],
  ["Goodbye.",null]]);}
function talkHardtack(){const f=F();
  if(f.won)return (async()=>{await say('hard',"Leave me alone, cook. I'm composing new boasts.");await say('hard',"...What rhymes with 'humiliated'?");})();
  return dialog(()=>[
  ["Who are you?",async()=>{await say('hard',"Captain Horatio Hardtack! Terror of the tides! Undefeated champion of the Boast Battle! HAR!");}],
  ["What's a Boast Battle?",async()=>{await say('hard',"I make a boast. You answer with a comeback that cuts me down to size.");await say('hard',"Answer all three of my boasts and you win. Fumble even one and you lose. Simple!");}],
  ["What do I get if I win?",async()=>{await say('hard',"IF you win? HAR! Then you get my enchanted compass. Cuts through any fog like a knife through butter.");await say('hard',"But you won't.");}],
  ["I challenge you to a Boast Battle!",async()=>{if(F().won)return say('hard',"You already beat me once! Once was humiliating enough!");await battle();}],
  ["Goodbye.",null]]);}
function talkBarnaby(){const f=F();return dialog(()=>[
  ["Who are you?",async()=>{await say('barn',"Barnaby. Hermit. Senior resident of this island, ninety-seven years and countin'.");if(!f.happy)await say('barn',"Now go away.");}],
  ["Why so glum?",async()=>{if(f.happy)return say('barn',"Glum? Me? Not since I got me boot back!");await say('barn',"Lost me left boot, didn't I. Blew clean off me foot into the harbour during the great storm.");await say('barn',"Best boot I ever had. Me foot's been cold for three years.");}],
  has('form')?["Would you sign this form for me?",signForm]:null,
  ["Do you know Captain Hardtack?",async()=>{
    if(!f.happy)return say('barn',"Hardtack? Bah. Can't talk. I'm in mourning. For me boot.");
    await say('barn',"Know him? I'm the only man who ever beat him!");
    await say('barn',"Is he still tellin' everyone he wrestled a sea serpent with his bare hands?");
    await say('barn',"I was there, lad. It was a garden hose. Next time he brags about it, you tell him:");
    await say('barn',"'I heard about that. It was a garden hose, and the hose won.'");f.know_c1=true;
    await say('barn',"Hee hee! He hates that one.");}],
  ["Goodbye.",null]]);}

const BOASTS=[
  {b:"I once wrestled a sea serpent with my bare hands!",c:'c1',r:"WHAT?! Who told you about the hose?!"},
  {b:"Grown men tremble at the very sound of my name!",c:'c2',r:"Grrr... they're NOT laughing. Are they laughing?"},
  {b:"My ship is the fastest vessel on the seven seas!",c:'c3',r:"It's not running away! It's... strategically retreating!"},
];
const COMEBACK={c1:"I heard about that. It was a garden hose, and the hose won.",c2:"That's because they're trying so hard not to laugh.",c3:"Pity it spends all its time running away."};
const LAME=["Oh yeah? Well... so's your face!","I'm rubber, you're glue!","...Nice hat, though.","I know you are, but what am I?","My mum says I'm very brave."];
async function battle(){
  await say('hard',"HAR! A challenger! Prepare to be out-bragged, cook!");
  for(const b of BOASTS){
    await say('hard',b.b);
    const known=['c1','c2','c3'].filter(k=>F()['know_'+k]).map(k=>({t:COMEBACK[k],k}));
    const lame=shuffle(LAME.slice()).slice(0,3).map(t=>({t,k:null}));
    const opts=shuffle(known.concat(lame));
    const i=await choose(opts.map(o=>o.t));
    await say('P',opts[i].t);
    if(opts[i].k!==b.c){
      if(opts[i].k)await say('hard',"HA! That doesn't even answer my boast! Were you even listening?");
      else await say('hard',rnd(["HAR HAR HAR! Pathetic!","Is that the best you've got? HA!","My grandmother has better comebacks. And she's a ship's figurehead."]));
      await say('hard',"Come back when you've got some REAL comebacks, cook.");
      return;
    }
    await say('hard',b.r);
  }
  F().won=true;
  await say('hard',"Impossible... beaten... by a COOK?!");
  await say('molly',"Ha! About time someone took you down a peg, Horatio.");
  await say('hard',"Bah! A deal's a deal. Take the compass. May it point you far, FAR away from me.");
  add('compass');
  await say('P',"Got the compass!");
}

/* ---------- speech & choices ---------- */
const SPK={P:()=>[P.x,P.y-48,'#ffffff'],pru:()=>[259,52,'#ffe066'],molly:()=>[265,62,'#ff9ecf'],hard:()=>[70,72,'#ff7a6a'],parrot:()=>[176,36,'#7dff7d'],quib:()=>[225,62,'#c9a0ff'],barn:()=>[180,70,'#8fd3ff']};
function say(who,t){return new Promise(res=>{if(!t){res();return;}speech={who,t,res,until:performance.now()+Math.max(1500,t.length*58)};});}
function skipSpeech(){if(speech){const r=speech.res;speech=null;r();}}
function wrap(t,n){const w=t.split(' '),out=[];let l='';for(const x of w){if((l+' '+x).trim().length>n){out.push(l);l=x;}else l=(l+' '+x).trim();}if(l)out.push(l);return out;}
function drawSpeech(){
  if(!speech)return;const [x,y,c]=SPK[speech.who]();
  ctx.setTransform(1,0,0,1,0,0);ctx.font='bold 22px "Courier New",monospace';ctx.textAlign='left';
  const lines=wrap(speech.t,30),lh=25;let top=y*K-lines.length*lh;if(top<4)top=4;
  lines.forEach((ln,i)=>{const w=ctx.measureText(ln).width;const cx=Math.min(Math.max(x*K-w/2,8),960-w-8);const cy=top+(i+1)*lh;
    ctx.lineWidth=5;ctx.strokeStyle='#000';ctx.lineJoin='round';ctx.strokeText(ln,cx,cy);ctx.fillStyle=c;ctx.fillText(ln,cx,cy);});
  ctx.setTransform(K,0,0,K,0,0);
}
function choose(list){return new Promise(res=>{
  const d=$('dialog');d.innerHTML='';
  list.forEach((t,i)=>{const b=document.createElement('button');b.className='opt';b.textContent='• '+t;b.onclick=()=>{d.style.display='none';$('ui').style.display='flex';res(i);};d.appendChild(b);});
  $('ui').style.display='none';d.style.display='block';
});}

/* ---------- engine ---------- */
let chain=Promise.resolve();
function run(fn){chain=chain.then(async()=>{busy=true;updUI();try{await fn();}catch(e){console.error(e);}busy=false;save();updUI();});return chain;}
function walkTo(x,y,cb){
  const r=ROOMS[S.room];y=Math.max(r.floor[0],Math.min(r.floor[1],y));x=Math.max(4,Math.min(316,x));
  P.tx=x;P.ty=y;P.arrive=cb||null;P.walking=true;
}
async function go(room){
  const from=S.room;S.room=room;const e=ENTRY[room][from]||ENTRY[room].def;
  P.x=P.tx=e[0];P.y=P.ty=e[1];P.walking=false;P.arrive=null;fade=1;hover='';save();
  if(ROOMS[room].onEnter){await wait(250);await ROOMS[room].onEnter();}
}
function hotAt(x,y){const hs=ROOMS[S.room].hot;for(let i=hs.length-1;i>=0;i--){const h=hs[i];if(h.show&&!h.show())continue;const [a,b,c,d]=h.r;if(x>=a&&x<a+c&&y>=b&&y<b+d)return h;}return null;}
async function perform(v,h,it){
  if(h.exit&&(v==='walk'||v==='open'||v==='use')&&!it)return go(h.exit);
  if(v==='walk')return;
  if(v==='use'&&it){const f=h.use&&h.use[it];if(!f)return say('P',rnd(NO_USE));return typeof f==='string'?say('P',f):f();}
  if(v==='give'){if(!it)return say('P',"Give what? I should pick something from my pockets first.");const f=h.give&&h.give[it];if(!f)return say('P',h.person?rnd(NO_GIVE_P):"I'd rather keep it.");return typeof f==='string'?say('P',f):f();}
  if(v==='use'){const f=h.use1;if(!f)return say('P',rnd(NO_USE1));return typeof f==='string'?say('P',f):f();}
  const f=h[v];if(typeof f==='function')return f();if(typeof f==='string')return say('P',f);
  return say('P',rnd(DEF[v]));
}
function act(h,x,y,v){
  const it=item1;resetVerb();
  if(!h){walkTo(x,y);return;}
  const cx=h.r[0]+h.r[2]/2;
  if(v==='look'){if(Math.abs(cx-P.x)>2)P.face=cx>P.x?1:-1;run(()=>perform(v,h,it));return;}
  walkTo(h.at[0],h.at[1],()=>{P.face=h.face||(cx>P.x?1:-1);run(()=>perform(v,h,it));});
}
function invClick(id){
  if(busy||speech||ended)return;
  const d=INV[id];
  if((verb==='use'||verb==='give')&&item1&&item1!==id){
    const a=item1,v=verb;resetVerb();
    if(v==='give')return run(()=>say('P',"Give it to my own pocket? I'm generous, but not that generous."));
    const f=(INV[a].with&&INV[a].with[id])||(d.with&&d.with[a]);
    return run(()=>f?f():say('P',rnd(NO_USE)));
  }
  if(verb==='use'||verb==='give'){
    if(item1===id){item1=null;renderInv();updSentence();return;}
    item1=id;renderInv();updSentence();return;
  }
  const v=verb==='walk'?'look':verb;resetVerb();
  run(()=>{const f=d[v];if(typeof f==='function')return f();if(typeof f==='string')return say('P',f);return say('P',rnd(INVDEF[v]||DEF[v]));});
}
// "Use X" on an item alone happens if you pick Use, then the item, then click the same item again? Simpler: double-click.
function invDbl(id){if(busy||speech||ended)return;const d=INV[id];resetVerb();run(()=>d.use1?(typeof d.use1==='string'?say('P',d.use1):d.use1()):(d.open?(typeof d.open==='string'?say('P',d.open):d.open()):say('P',rnd(NO_USE1))));}

/* ---------- UI ---------- */
const VERBS=[['give','Give'],['pick','Pick up'],['use','Use'],['open','Open'],['look','Look at'],['push','Push'],['close','Close'],['talk','Talk to'],['walk','Walk to']];
const VL=Object.fromEntries(VERBS);
function renderVerbs(){const v=$('verbs');v.innerHTML='';for(const [id,l] of VERBS){const b=document.createElement('button');b.className='verb'+(verb===id&&id!=='walk'?' sel':'');b.textContent=l;b.onclick=()=>{if(busy||ended)return;verb=id;item1=null;renderVerbs();renderInv();updSentence();};v.appendChild(b);}}
function renderInv(){const v=$('inv');v.innerHTML='';for(const id of S.inv){const b=document.createElement('button');b.className='item'+(item1===id?' sel':'');b.textContent=ITEMS[id];b.onclick=()=>invClick(id);b.ondblclick=()=>invDbl(id);b.onmouseenter=()=>{hover=ITEMS[id];updSentence();};b.onmouseleave=()=>{hover='';updSentence();};v.appendChild(b);}}
function resetVerb(){verb='walk';item1=null;renderVerbs();renderInv();updSentence();}
function updSentence(){
  if(busy||ended){$('sentence').textContent='';return;}
  let s=VL[verb];if(item1)s+=' '+ITEMS[item1]+(verb==='give'?' to':' with');if(hover&&hover!==ITEMS[item1])s+=' '+hover;
  $('sentence').textContent=s;
}
function updUI(){$('ui').classList.toggle('busy',busy);updSentence();}
function evPos(e){const b=cv.getBoundingClientRect();return [(e.clientX-b.left)/b.width*W,(e.clientY-b.top)/b.height*H];}
cv.addEventListener('click',e=>{if(speech){skipSpeech();return;}if(busy||ended||!S)return;const [x,y]=evPos(e);act(hotAt(x,y),x,y,verb);});
cv.addEventListener('contextmenu',e=>{e.preventDefault();if(speech){skipSpeech();return;}if(busy||ended||!S)return;const [x,y]=evPos(e);const h=hotAt(x,y);if(h){verb='look';item1=null;act(h,x,y,'look');}});
cv.addEventListener('mousemove',e=>{if(!S)return;const [x,y]=evPos(e);const h=hotAt(x,y);const n=h?h.name:'';if(n!==hover){hover=n;updSentence();}});
cv.addEventListener('mouseleave',()=>{hover='';updSentence();});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'||e.key==='.'){skipSpeech();return;}
  if(busy||ended||!S||$('title').style.display!=='none')return;
  const m={g:'give',p:'pick',u:'use',o:'open',l:'look',s:'push',c:'close',t:'talk',w:'walk'}[e.key.toLowerCase()];
  if(m){verb=m;item1=null;renderVerbs();renderInv();updSentence();}
});

/* ---------- save / start ---------- */
function newState(){return {room:'beach',inv:[],f:{},px:140,py:128};}
function save(){if(!S||ended)return;try{S.px=P.x;S.py=P.y;localStorage.setItem(SAVE,JSON.stringify(S));}catch(e){}}
function load(){try{const s=JSON.parse(localStorage.getItem(SAVE));return s&&s.room&&s.f?s:null;}catch(e){return null;}}
function start(state,intro){
  S=state;S.f.launched=false;ended=false;P.hidden=false;
  P.x=P.tx=S.px||140;P.y=P.ty=S.py||128;P.walking=false;P.arrive=null;P.face=1;
  $('title').style.display='none';$('end').style.display='none';
  $('dialog').style.display='none';$('ui').style.display='flex';
  speech=null;fade=1;resetVerb();renderInv();
  if(intro)run(async()=>{await wait(700);await say('P',"Ugh... my head... where is everyone?");await say('P',"The Gilded Gull is GONE! They sailed off while I was napping in the flour barrel!");await say('P',"With my secret chowder recipe!");await say('P',"Right. I need to get off this island.");});
}
function showTitle(){
  const b=$('titleBtns');b.innerHTML='';const sv=load();
  if(sv){const c=document.createElement('button');c.textContent='Continue';c.onclick=()=>start(sv,false);b.appendChild(c);}
  const n=document.createElement('button');n.textContent='New Game';n.onclick=()=>start(newState(),true);b.appendChild(n);
  $('title').style.display='flex';
}
$('restart').onclick=()=>{if(confirm('Start over from the beginning? Your progress will be lost.')){try{localStorage.removeItem(SAVE);}catch(e){}chain=Promise.resolve();busy=false;start(newState(),true);}};
$('again').onclick=()=>{chain=Promise.resolve();busy=false;start(newState(),true);};

/* ---------- loop ---------- */
let last=performance.now();
function loop(now){
  const dt=Math.min(50,now-last);last=now;
  if(S){
    if(P.walking){const dx=P.tx-P.x,dy=P.ty-P.y,d=Math.hypot(dx,dy),sp=0.075*dt;
      if(d<=sp){P.x=P.tx;P.y=P.ty;P.walking=false;const a=P.arrive;P.arrive=null;if(a)a();}
      else{P.x+=dx/d*sp;P.y+=dy/d*sp;if(Math.abs(dx)>0.3)P.face=dx>0?1:-1;}}
    if(speech&&now>speech.until)skipSpeech();
    if(fade>0)fade=Math.max(0,fade-dt/350);
    ctx.setTransform(K,0,0,K,0,0);ctx.clearRect(0,0,W,H);
    ROOMS[S.room].draw(now);
    if(!P.hidden)drawPerson(P.x,P.y,FENN,P.walking?Math.floor(now/130)%4+1:0,P.face);
    drawSpeech();
    if(fade>0){ctx.fillStyle='rgba(0,0,0,'+fade+')';ctx.fillRect(0,0,W,H);}
  }else{ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#000';ctx.fillRect(0,0,960,450);}
  requestAnimationFrame(loop);
}
showTitle();
requestAnimationFrame(loop);
