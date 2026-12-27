"use strict";

/* ---------- the top of the lighthouse ---------- */
{
  const FRAME=[0,52,104,212,264,314];
  function gallery(){
    for(const x of FRAME){R(x,12,7,80,'#7a401c');R(x,12,2,80,'#c8823c');R(x+5,12,2,80,'#36190e');R(x+2,12,1,80,'#945224');for(const y of [22,46,80]){R(x+2,y,3,3,'#dc9e50');R(x+3,y+1,2,2,'#603016');}}
    R(0,50,W,4,'#603016');R(0,50,W,1,'#c8823c');R(0,53,W,1,'#24100a');
    // the roof: beams coming together over the lamp
    R(0,0,W,13,'#24100a');for(let i=-8;i<=8;i++)line(161+i*12,0,161+i*26,12,'#4a2412',2);R(0,10,W,3,'#603016');R(0,12,W,1,'#ae682e');R(0,10,W,1,'#36190e');
    planks(0,93,W,24,WOOD.slice(1,8),5);R(0,89,W,4,'#945224');R(0,89,W,1,'#ecbc70');R(0,92,W,1,'#36190e');R(0,115,W,2,'#24100a');
    boards(117,150,'#64492c','#2a1e12','#85653c',160,'#524436');
    // the hatch, and the ladder's top coming up through it
    poly('#0c0a14',10,121,46,121,50,112,14,112);line(14,112,50,112,'#807d88');line(10,121,46,121,'#4a4652');line(14,112,10,121,'#63606c');for(let i=0;i<3;i++)R(17+i,114+i*2,27,1,i?'#24100a':'#603016');for(const x of [18,42]){R(x,100,2,16,'#7a401c');R(x,100,1,16,'#c8823c');}R(16,100,30,2,'#ae682e');
    // on the wall: a chart of the reef, a barometer, a coat; and on the sill, a pot plant and the tea things
    R(60,95,26,17,'#dcc288');R(60,95,26,1,'#f6da9c');R(60,111,26,1,'#64492c');line(64,107,72,99,'#a68450');line(72,99,82,104,'#a68450');for(const [x,y] of [[67,103],[74,106],[79,99]])R(x,y,2,1,'#861a10');R(70,97,8,1,'#85653c');
    circ(99,103,5,'#945224');circ(99,103,3.6,'#efdcae');line(99,103,101,101,'#24100a');R(98,96,2,2,'#dc9e50');
    R(286,83,8,6,'#ae682e');R(286,83,8,1,'#dc9e50');for(const [x,y] of [[284,79],[288,75],[292,77],[295,80],[290,80]])leaf(x,y,'#2e7c32','#15481e','#70b848');R(290,74,3,3,'#eca0d8');
    circ(226,85,4,'#2c28a0');R(222,81,8,2,'#4650d0');R(225,79,2,2,'#a0bcf4');line(230,84,233,81,'#4650d0',2);R(236,84,4,5,'#e4e2e8');R(236,84,1,5,'#ffffff');R(240,85,2,2,'#c4c2ca');
    // her telescope, on its tripod by the window
    line(299,89,294,117,'#4a2412',2);line(301,89,308,117,'#4a2412',2);line(300,89,300,116,'#603016');line(289,92,312,78,'#ae682e',4);line(289,91,312,77,'#ecbc70');R(286,91,5,4,'#603016');R(311,75,4,6,'#dc9e50');
  }
  // the scarf: knitted in stripes, down off her lap and in loops across the floor to the hatch
  const SCARF=[];{let x=238,y=127;for(let i=0;i<250;i++){const a=Math.PI+Math.sin(i/15)*1.15+(i>228?0.25:0);x+=Math.cos(a)*1.75;y=129+Math.sin(i/11.5)*8*(i<12?i/12:1)-(i>222?(i-222)*0.45:0);if(x<30)break;SCARF.push([x,y]);}}
  function scarf(){
    for(const [x,y] of SCARF)R(x-1,y+3,5,4,'rgba(12,10,20,0.45)');
    SCARF.forEach(([x,y],i)=>{const red=Math.floor(i/7)%2,rib=i%2;for(let v=0;v<5;v++)R(x,y+v,3,1,red?['#ec6630','#d24024','#ae2818','#ae2818','#5e100a'][rib&&v===1?2:v]:['#ffe45c','#ffcc40','#dc9e50','#dc9e50','#945224'][rib&&v===1?2:v]);});
  }
  // the lamp: a great lens of glass prisms in a brass cage, on an iron column, and its shutter going round
  function lampStand(){
    oval(161,121,30,4,'#0c0a14');turned(GREY.slice(1,8),161,88,118,t=>t<0.12?16:t<0.24?11:t>0.86?20:9+t*2,2);for(const y of [91,113]){for(let u=-12;u<13;u+=6)R(161+u,y,2,2,'#807d88');}
    turned(BRASS,161,80,88,t=>25-t*2,4,0.05);turned(BRASS,161,26,33,t=>t<0.3?20:25,6,0.05);turned(GREY.slice(2,9),161,14,26,t=>5+t*12,5);R(158,4,6,11,'#4a4652');R(158,4,1,11,'#807d88');
  }
  function lens(now){
    // rings of prisms round a bull's eye, each a step paler towards the flame
    const c=['#dc9e50','#ffcc40','#ffe45c','#fff290','#fffbd0','#ffffff'],throb=Math.floor(now/160)%2;
    for(let y=33;y<80;y++){const half=23-Math.abs(y-56)*0.12;for(let x=Math.round(161-half);x<161+half;x++){const dx=(x+0.5-161)/half,dy=(y+0.5-56.5)/24,ring=Math.hypot(dx,dy)*5.4,row=Math.floor((y-33)/4),lip=(y-33)%4;
      let v=5.2-Math.hypot(dx*0.9,dy*0.75)*4.6;if(ring<2.1){if(ring%1>0.8)v-=1;}else{if(lip===3)v-=1.3;if(lip===0)v+=0.6;}v+=throb*0.15;R(x,y,1,1,c[clamp(Math.round(v),0,5)]);}}
    for(const x of [138,161-9,161+8,183]){R(x,33,1,47,x===138||x===183?'#945224':'#dc9e50');}
    flame(161,64,16,now,2);
  }
  function drawBeam(turn){
    // the beam: seen from the side it's a wedge of light across the sky, and it swings towards us and away
    const c=Math.cos(turn),s=Math.sin(turn),reach=230*c;if(Math.abs(c)<0.08)return;
    const steps=9;for(let i=1;i<=steps;i++)light(161+reach*i/steps,56+s*4*i/steps-i*0.6,(16+i*4)*(0.5+Math.abs(c)*0.5),'255,242,170',0.3*(1-i/steps*0.5)*Math.abs(c));
  }
  // Agatha in her rocking chair, needles going; when she has something to wave at, she waves
  function agatha(now){
    const rock=Math.round(Math.sin(now/1000)*1.4),x=252;
    line(x-12,125+(rock>0?0:1),x+15,125+(rock>0?1:0),'#4a2412',2);line(x-11,124+(rock>0?0:1),x+14,124+(rock>0?1:0),'#945224');
    for(const u of [-3,2,7])line(x+8+u*0.5+rock,84+Math.abs(u-2),x+10+u*0.4,112,'#7a401c');line(x+3+rock,84,x+14+rock,86,'#945224',3);line(x+12+rock,86,x+11,122,'#603016',2);line(x+13+rock,86,x+12,122,'#ae682e');line(x-9,108,x-10,123,'#603016',2);
    drawPerson('agatha',x+rock,124,{face:-1});
    line(x-10+rock,105,x+3+rock,106,'#945224',2);line(x-10+rock,105,x+3+rock,105,'#c8823c');
    const t=Math.floor(now/150)%4,d=[0,1,2,1][t];   // the needles, and the knitting growing off them
    line(x-6+rock,100+d,x-15+rock,94+d,'#e4e2e8');line(x-6+rock,102-d,x-16+rock,99-d,'#c4c2ca');R(x-16+rock,93+d,1,1,'#ffcc40');
    for(let i=0;i<13;i++){const red=Math.floor(i/3)%2;R(x-13+rock*(1-i/13)-(i>9?(i-9):0),101+i*2,6,2,red?'#ae2818':'#ffcc40');R(x-13+rock*(1-i/13)-(i>9?(i-9):0),101+i*2,6,1,red?'#d24024':'#ffe45c');}
  }
  function basket(){
    turned(['#4a2412','#85653c','#a68450','#c4a468'],282,117,128,t=>9-t*1.5,8,0.6);R(272,116,20,2,'#c4a468');for(let i=0;i<9;i++)line(274+i*2,118,275+i*2,127,'#64492c');
    for(const [x,y,c,l] of [[277,113,'#ae2818','#ec6630'],[285,112,'#dc9e50','#ffe45c'],[281,110,'#642a8c','#b050a4']]){circ(x,y,4.4,c);for(let i=-2;i<3;i++)line(x-3,y+i,x+2,y+i-2,i%2?c:l);}
  }
  // there IS a cat in there: two ears, and now and then two eyes
  function cat(now){
    const [x,y]=SCARF[96],t=now%7600,up=t>5200&&t<7000,flick=Math.floor(now/130)%9===0;
    R(x-3,y-2,2,3,'#26222e');R(x+4,y-2-(flick?1:0),2,3,'#26222e');if(up){R(x-3,y-1,9,5,'#26222e');R(x-3,y-1,9,1,'#4a4652');if(t<6700){R(x-1,y+1,2,1,'#a4d458');R(x+3,y+1,2,1,'#a4d458');}R(x+1,y+2,1,1,'#eca0d8');}
    const tail=Math.sin(now/600)*3;line(x+17,y+4,x+22,y-1+tail*0.4,'#26222e',2);line(x+22,y-1+tail*0.4,x+22+tail,y-5,'#26222e',2);
  }
  defineRoom('lighthouse',{
    mood:{shadow:[40,16,70],dark:0.32,light:[255,232,170],bright:0.14},
    draw(now){
      const f=flags(),turn=now/2600;
      nightSky(now,78,['#05041c','#2c28a0']);
      paintFog('light-clouds',(x,y)=>y<30||y>74?0:Math.max(0,wisps(x,y,64,4,15)*2.6-1.65),['#181468','#221c84','#4650d0'],5);driftFog('light-clouds',now*0.002);
      grad('#181468','#0a0834',72,96,true);
      for(let i=0;i<34;i++){const y=74+noise(i+7)*15;R((noise(i)*W+now*0.0015*(i%2?1:-1)+W)%W,y,3+noise(i*3)*9,1,i%4?'#2c28a0':'#5a6ee0');}
      still('light-reef',()=>{for(let i=0;i<13;i++){const x=214+noise(i)*92,h=1+noise(i*3)*4;poly('#0c0a14',x-4,80,x,79-h,x+4,80);R(x-4,80,9,1,'#5a6ee0');}   // the reef, and a grey ship lying off it
        R(238,71,26,4,'#4a4652');poly('#4a4652',235,71,239,75,239,71);poly('#4a4652',264,71,268,69,264,75);R(238,71,26,1,'#807d88');for(const [x,h] of [[244,20],[252,25],[260,18]]){R(x,71-h,1,h,'#36323e');R(x-4,73-h,8,h-7,'#63606c');R(x-4,73-h,1,h-7,'#a19ea8');R(x-4,73-h+Math.floor(h/2)-3,8,1,'#36323e');}R(252,43,5,3,'#807d88');});
      drawBeam(turn);
      still('lighthouse-room',gallery);
      layer(121,()=>{
        still('lighthouse-stand',lampStand);lens(now);
        // the shutter, a brass plate that goes round the lens
        const a=turn%(Math.PI*2),front=Math.sin(a)>0,x=161-Math.cos(a)*24,w=3+Math.abs(Math.sin(a))*9;if(front||Math.abs(Math.cos(a))>0.75){shaded(BRASS.slice(0,5),Math.round(x-w/2),33,Math.round(w),47,(px,py)=>0.75-(px-x+w/2)/w*0.5+((py-33)%12===0?-0.4:0));}
        R(181,56,6,7,'#4a4652');R(181,56,6,1,'#a19ea8');R(182,58,4,3,'#26222e');   // the works: a cog, and what's holding it
        const cog=Math.floor(now/200)%2;for(let i=0;i<8;i++){const b=i/8*Math.PI*2+cog*0.39;R(184+Math.cos(b)*5,67+Math.sin(b)*5,2,2,'#945224');}circ(184.5,67.5,4,'#ae682e');circ(184.5,67.5,1.5,'#4a2412');
        if(!f.spoon){line(184,59,191,59,'#c4c2ca',2);line(184,59,191,59,'#ffffff');oval(195,59.5,4,2.8,'#c4c2ca');oval(194.6,59,3,1.8,'#ffffff');const g=(now/2100)%1;if(g<0.15)sparkle(195,58,now,4);}else{line(182,61,197,55,'#c4c2ca');R(197,54,2,2,'#ae2818');}
      });
      layer(117,()=>{still('lighthouse-scarf',scarf);cat(now);});
      layer(126,()=>agatha(now));layer(125,basket);
    },
    atmosphere(now){light(161,56,92,'255,230,140',0.32*flicker(now,1));motes(now,12,60,30,200,80,'rgba(255,240,190,0.5)',0.0016);
      for(let i=0;i<3;i++){const a=now/500+i*2.1;R(161+Math.cos(a)*(27+i*3),50+Math.sin(a*1.7)*13,1,1,'#efdcae');if(Math.floor(now/70)%2)R(162+Math.cos(a)*(27+i*3),49+Math.sin(a*1.7)*13,1,1,'#c4a468');}},   // moths
  });
}
