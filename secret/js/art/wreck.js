"use strict";

/* ---------- the cove, and the ship that ran aground in it ---------- */
{
  const HULL=['#140806','#24100a','#36190e','#4a2412','#603016','#7a401c','#945224'],SAND=['#453320','#64492c','#85653c','#a68450','#c4a468','#dcc288'];
  const shore=x=>113+5*Math.sin(x/38)+2*Math.sin(x/11);
  function headland(){
    // cliffs across the water, their ledges catching what light there is
    for(const [c0,c1,c2,reach,h,s] of [['#181468','#221c84','#4650d0',104,30,5],['#0a0834','#181468','#2c28a0',62,42,2]])for(let x=0;x<reach;x++){
      const top=Math.round(79-h*Math.pow(1-x/reach,0.7)-(smoothNoise(x/6,0,s)-0.5)*7);
      for(let y=top;y<79;y++){const u=smoothNoise((x+y*0.6)/7,y/4,s);R(x,y,1,1,y<top+1?c2:u>0.62?c1:c0);}}
    for(const [x,y] of [[30,60],[33,61]])R(x,y,1,1,'#ffcc40');
  }
  function beach(){
    for(let y=108;y<150;y++)for(let x=0;x<W;x++){const e=shore(x);if(y<e)continue;const d=y-e;
      let v=d<3?1:d<6?1.8:3+(smoothNoise(x/26,y/7,3)-0.5)*2.4-(y-120)/40;if(Math.abs(Math.sin((y*2.2+Math.sin(x/17)*7+x*0.05)))>0.97&&d>8)v-=0.8;   // ripples in it
      R(x,y,1,1,SAND[clamp(Math.floor(v+fogDither(x,y)-0.2),0,5)]);}
    mottle(0,124,W,24,40,'#85653c',5);mottle(0,122,W,26,22,'#dcc288',11);
    for(const [x,y,r,s] of [[208,126,9,3],[240,128,6,8],[304,126,12,5],[22,141,11,9],[8,133,7,2],[276,146,8,4]]){oval(x+2,y+r*0.4,r*1.2,r*0.3,'#453320');boulder(x,y,r,r*0.75,GREY.slice(0,7),s);}
    // driftwood, shells, and a rope's end
    line(74,140,108,136,'#453320',4);line(74,139,108,135,'#85653c',2);line(75,139,107,135,'#c4a468');line(92,137,97,129,'#64492c',2);
    for(const [x,y,c] of [[52,130,'#efdcae'],[128,143,'#eca0d8'],[178,139,'#efdcae'],[258,140,'#ffffff']]){R(x,y,3,2,c);R(x,y+2,3,1,'#64492c');R(x+1,y-1,1,1,c);}
    for(let i=0;i<34;i++){const a=i*0.42;R(156+Math.cos(a)*(3+i*0.3),146+Math.sin(a)*(1+i*0.1),2,1,i%3?'#c4a468':'#64492c');}
    for(const [x,y] of [[186,122],[222,130],[288,134],[312,140]])tuft(x,y,6,x,['#08283a','#08283a','#0e3216','#15481e','#1f6028','#2e7c32']);
  }
  // the bow, heeled over in the sand: planks running aft, each its own tone, a wale, gunports and the damage
  function hull(){
    const top=x=>63-(x-186)*0.2,foot=x=>x<198?82+(x-184)*2:x<214?108+(x-198)*0.9:122;
    for(let x=184;x<W;x++){const t=top(x),b=Math.min(foot(x),124);
      for(let y=Math.floor(t);y<b;y++){const d=y-t,board=Math.floor(d/5),r=d-board*5,run=Math.floor((x+board*37)/104),tone=noise(board*7.3+run*3.1);
        let v=2.4+tone*1.7-(d/60)*1.3-(x<196?0.8:0);if(r<1)v+=1.4;if(r>=4)v-=1.8;if((x+board*37)%104===0)v=0;else if((x+board*37)%104===2&&r>1.5&&r<3.5)v+=1.5;if(noise(Math.floor(x/5)*0.7+board*31)>0.86)v-=0.9;
        if(d<4)v=d<1?6:4.4;if(d>=4&&d<5)v=0;
        if(d>24&&d<28)v=d<25?5.4:3.4;
        R(x,y,1,1,HULL[clamp(Math.round(v),0,6)]);}
      if(noise(x*1.9)>0.55){const h=noise(x*3.3)*9;R(x,b-h,1,h,noise(x)>0.5?'#0e3216':'#15481e');}}   // weed, along the waterline
    for(let i=0;i<46;i++){const x=202+noise(i)*116,y=112+noise(i*3)*10-Math.max(0,214-x)*0.6;R(x,y,2,2,'#807d88');R(x,y,1,1,'#c4c2ca');R(x+1,y+1,1,1,'#36323e');}   // barnacles
    line(184,64,196,104,'#7a401c',3);line(184,64,196,104,'#ae682e');line(196,104,214,122,'#603016',3);
    // the hole, with broken ribs across it and the dark behind
    poly('#0c0a14',278,92,290,86,302,90,312,88,311,106,300,112,288,110,280,104);for(const [a,b,c,d] of [[282,94,292,108],[296,89,293,99],[306,90,303,109]]){line(a,b,c,d,'#36190e',2);line(a,b,c,d,'#7a401c');}
    for(const [x,y,u,v] of [[278,92,272,89],[290,86,288,81],[311,106,317,109],[288,110,285,116]])line(x,y,u,v,'#ae682e');
    for(const x of [240,262]){const y=top(x)+13;R(x,y,10,9,'#0c0a14');R(x-1,y-1,12,1,'#945224');R(x,y+9,10,1,'#7a401c');poly('#603016',x,y-1,x+10,y-1,x+11,y-6,x+1,y-6);R(x+1,y-6,10,1,'#ae682e');}
    ctx.save();ctx.translate(0,0);poly('#24100a',216,77,266,67,266,76,216,86);ctx.restore();
    // her name, painted by hand along the bow
    [...'UNDEFEATED'].forEach((c,i)=>{text(c,221+i*4.6,85-i*0.92,'#f6da9c');});
    // rail, stanchions
    for(let x=196;x<W;x+=11){line(x,top(x)-8,x+1,top(x),'#4a2412',2);R(x,top(x)-8,1,8,'#945224');}line(192,top(192)-8,W,top(W)-9,'#7a401c',2);line(192,top(192)-9,W,top(W)-10,'#dc9e50');
  }
  // the mast, snapped off short, and what's left of the sail stirring on it
  function rigging(now){
    line(276,48,264,-2,'#36190e',5);line(275,48,263,-2,'#7a401c');line(277,47,265,-2,'#603016');
    line(222,18,304,2,'#4a2412',3);line(222,17,304,1,'#945224');
    const sway=Math.sin(now/1100);
    for(let x=0;x<62;x++){const top=19-x*0.19,len=24+7*Math.sin(x*0.35+2)+noise(Math.floor(x/4))*12-(x>24&&x<33?17:0),dx=(y)=>sway*(y/len)*2.4+Math.sin(now/700+x*0.12)*(y/len);
      for(let y=0;y<len;y++){const u=smoothNoise(x/7,y/16,6);let c=u<0.3?'#4a4652':u<0.55?'#63606c':u<0.8?'#807d88':'#a19ea8';if(noise(Math.floor(x/3)*7+Math.floor(y/3)*13)>0.985)continue;if(y>len-2)c='#36323e';if(x===15||x===46)c='#4a4652';R(226+x+dx(y),top+y,1,1,c);}}
    for(const [a,b,c,d] of [[264,2,196,53],[268,6,319,36],[263,0,319,20]])line(a,b,c,d,'#0c0a14');
    for(const [x,len] of [[300,20],[232,14]]){const e=x+Math.sin(now/1300+x)*3;line(x,4+(300-x)*0.18,e,4+(300-x)*0.18+len,'#24100a');R(e-1,4+(300-x)*0.18+len,3,2,'#64492c');}
  }
  const OAK=['#4a2412','#7a401c','#945224','#ae682e','#c8823c','#dc9e50','#ecbc70'],SHAWL=['#04120a','#0e3216','#15481e','#1f6028','#2e7c32','#489a3c'],RED=['#5e100a','#861a10','#ae2818','#d24024','#ec6630'];
  // Granny, carved from one piece of oak and painted: a shape shaded by the same light as the ship
  function granny(){
    const dome=(cx,cy,rx,ry,bias=0.5,grain=0.25,s=3)=>(x,y)=>{const dx=(x+0.5-cx)/rx,dy=(y+0.5-cy)/ry;return dx*dx+dy*dy>1?null:bias-(dx*0.5+dy*0.45)+(smoothNoise(x/2,y/5,s)-0.5)*grain;};
    // scrollwork where she grows out of the bow
    for(const [x,y,r] of [[196,92,8],[200,104,6]]){circ(x,y,r,'#603016');circ(x,y,r-1.4,'#dc9e50');circ(x,y,r-2.8,'#7a401c');circ(x,y,r-4.6,'#dc9e50');}
    shaded(SHAWL,164,68,46,56,(x,y)=>{const t=(y-68)/54,l=176-13*Math.sin(Math.min(1,t*1.5)*1.6)+Math.max(0,t-0.55)*42,r=198+9*Math.sin(t*3)-Math.max(0,t-0.6)*8;if(x<l||x>r||l>r)return null;const u=(x-l)/(r-l);return 0.85-Math.abs(u-0.3)*0.9+(smoothNoise((x+y*0.3)/2.6,y/16,8)-0.5)*0.7-t*0.15;});
    for(let i=0;i<9;i++)R(168+i*3.6,96+Math.sin(i*0.7)*5,2,1,'#ffcc40');
    shaded(OAK,170,60,26,18,(x,y)=>{const l=174+(y-60)*0.2,r=191+(y-60)*0.3;return x<l||x>r?null:0.6-(x-l)/(r-l)*0.5;});
    // her arms, folded; she isn't having any of it
    shaded(SHAWL,164,80,34,14,(x,y)=>{const m=87+Math.sin((x-164)/9)*2;return Math.abs(y-m)>4.4?null:0.75-(y-m)*0.11+(smoothNoise(x/3,y/3,2)-0.5)*0.3;});R(165,84,5,4,'#dc9e50');R(165,84,4,1,'#ecbc70');R(166,88,3,1,'#945224');
    // the head
    shaded(OAK,164,36,34,32,dome(181,51,12,14,0.52,0.2));
    shaded(OAK,160,46,14,14,dome(166,53,6.2,4.4,0.62,0.1));R(161,55,3,1,'#603016');                    // the Hardtack nose
    shaded(OAK,164,56,16,14,dome(172,63,7,5.4,0.5,0.1));                                            // and chin
    R(169,46,8,2,'#603016');R(168,47,3,1,'#603016');oval(173,50,3,1.8,'#efdcae');R(170,49,2,3,'#18141f');R(169,48,8,1,'#7a401c');R(171,53,6,1,'#945224');   // a hard look
    line(178,58,175,55,'#7a401c');line(180,52,184,50,'#945224');line(180,54,184,54,'#945224');circ(186,61,1.8,'#ffcc40');R(186,63,1,3,'#dc9e50');
    // the headscarf, knotted at the back
    shaded(RED,166,28,36,42,(x,y)=>{const a=dome(183,46,15.5,17,0.55,0.3,5)(x,y);if(a===null)return y>56&&y<70&&x>190&&x<200&&Math.abs(x-194-(y-56)*0.25)<2.6?0.4:null;const line=44-(x-168)*0.55+Math.max(0,x-184)*2.6;return y>line&&x<190?null:a;});
    for(const [x,y] of [[176,36],[183,33],[190,39],[186,45],[194,48],[180,40],[192,56]]){R(x,y,2,2,'#f6da9c');}
    for(let i=0;i<14;i++)R(168+noise(i)*30,70+noise(i*3)*46,1,3,'#0e3216');   // paint, flaking
  }
  function paintGranny(now){
    const f=flags(),open=mouthOpen('granny');still('granny',granny);
    if(!f.granny){R(163,59,14,1,'#24100a');shaded(['#807d88','#c4c2ca','#ffffff'],144,57,20,4,(x,y)=>x<144+Math.abs(y-58.5)*2?null:y<58?1:y<60?0.5:0);R(164,57,2,4,'#dc9e50');R(166,57,11,3,'#26222e');R(166,57,11,1,'#63606c');const g=(now/2700)%1;if(g<0.14)sparkle(150,57,now,2);}
    else{R(165,59,9,1,'#24100a');if(open){R(165,60,8,open,'#3c0806');R(165,61+open,9,1,'#945224');}}
    if(now%4100<150)R(169,49,7,3,'#ae682e');
    speaksAt('granny',178,26);
  }
  defineRoom('wreck',{
    mood:{shadow:[30,20,90],dark:0.42,light:[255,206,150],bright:0.14},
    draw(now){
      nightSky(now,79,['#0a0834','#642a8c']);
      paintFog('cove-clouds',(x,y)=>y<26||y>76?0:Math.max(0,wisps(x,y,60,5,8)*2.8-1.75)*Math.min(1,(y-26)/12),['#46207a','#642a8c','#b050a4','#eca0d8'],5);driftFog('cove-clouds',-now*0.0016);
      still('cove-headland',headland);
      grad('#221c84','#0c405a',79,122,true);
      for(let i=0;i<46;i++){const y=81+noise(i+40)*33,x=(noise(i)*W+now*0.003*(1+noise(i+9))*(i%2?1:-1)+W*9)%W;R(x,y,2+(y-78)*0.3*noise(i+3),1,i%5===0?'#6cccca':i%2?'#3838bc':'#4650d0');}
      still('cove-beach',beach);
      // the surf: a sheet of foam that runs up the sand and slips back
      for(let k=0;k<2;k++){const t=((now/4200+k*0.5)%1),run=Math.sin(t*Math.PI)*5-3,fade=t>0.75;for(let x=0;x<206;x++){const y=Math.round(shore(x)+run+Math.sin(x/7+k*2)*1.2);if(fade&&(x+y)%2)continue;R(x,y,1,1,t<0.55?'#ffffff':'#a0bcf4');if(noise(x*0.7+k)>0.45)R(x,y-1,1,1,'#a0bcf4');if(noise(x*0.31+k)>0.6)R(x,y-3,1,1,'#5a6ee0');}}
      rigging(now);still('cove-hull',hull);
      layer(112,()=>paintGranny(now));
      // the parrot, off home over the headland
      const fly=during('polly flies home');if(fly!==null)layer(141,()=>{const x=150-fly*190,y=60-fly*46+Math.sin(fly*20)*2,up=Math.floor(now/90)%2;R(x,y,8,4,'#2e7c32');R(x-3,y-1,4,4,'#2e7c32');R(x-5,y,2,2,'#ffcc40');R(x+8,y+1,5,2,'#ae2818');poly('#ae2818',x+2,y+1,x+7,y+1,x+8,y+(up?-7:8),x+4,y+(up?-6:7));});
      const fall=during('knife falls');if(fall!==null)layer(140,()=>{const y=58+76*fall*fall;if(Math.floor(fall*8)%2)R(154,y-5,2,12,'#e4e2e8');else R(149,y,12,2,'#e4e2e8');R(154,y,2,2,'#26222e');});
    },
    atmosphere(now){light(40,86,50,'200,120,220',0.10);
      const t=(now/16000)%1.6;if(t<1){const x=330-t*360,y=20+Math.sin(t*9)*6,up=Math.sin(now/160)>0?1:0;R(x,y,3,1,'#c4c2ca');line(x,y,x-4,y+(up?-2:1),'#a19ea8');line(x+2,y,x+6,y+(up?-2:1),'#a19ea8');}   // a gull, going over
    },
  });
}
