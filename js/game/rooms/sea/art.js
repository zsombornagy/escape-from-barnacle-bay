"use strict";

/* ---------- out at sea, in the fog: the dinghy, and the ship that looms up in front of it ---------- */
{
  const FOG='#4650d0';   // what everything far off fades into
  function drawSea(now){
    paintThickFog(now);
    const p=voyage==='in the fog'?during('ship looms'):1;
    if(p)paintShip(now,p);
    paintWater(now);
    layer(110,()=>paintBoat(now));
    layer(150,()=>{driftFog('sea-fog-front',now*0.006);});
  }
  // Fog all the way up, a little lighter where the moon is behind it.
  function paintThickFog(now){
    grad('#2c28a0','#4650d0',0,60,true);grad('#4650d0','#5a6ee0',60,125,true);
    paintFog('sea-fog-far',(x,y)=>(y>112?0:1)*(wisps(x,y,64,9,4)*0.9+wisps(x,y,32,5,9)*0.4-0.35),['#3838bc','#4650d0','#5a6ee0','#7894ec'],3);
    paintFog('sea-fog-mid',(x,y)=>(y>112?0:1)*(wisps(x,y,80,12,21)*0.9+wisps(x,y,27,5,33)*0.4-0.55),['#4650d0','#5a6ee0','#7894ec','#a0bcf4'],8);
    paintFog('sea-fog-front',(x,y)=>Math.min(1,Math.max(0,(y-126)/10))*(wisps(x,y,64,7,51)*0.9+wisps(x,y,20,4,57)*0.4-0.35),['#3838bc','#4650d0','#5a6ee0','#7894ec','#a0bcf4'],5);
    driftFog('sea-fog-far',now*0.002);light(66,24,46,'200,220,255',0.4);driftFog('sea-fog-mid',-now*0.004);
  }
  function paintWater(now){
    still('sea-water',()=>{
      const cols=['#4650d0','#3838bc','#2c28a0','#221c84','#181468','#100e4e'];   // no horizon: it comes out of the fog little by little
      for(let y=100;y<H;y++)for(let x=0;x<W;x++){
        const t=fogDither(x,y),thick=(y-103)/15+(wisps(x,y,50,4,71)-0.5)*0.7;
        if(thick>t)R(x,y,1,1,fogColour(cols,(y-102)/42+(t-0.5)*0.2));
      }
    });
    for(let i=0;i<44;i++){const y=113+noise(i+8)*36,w=3+(y-112)/5,x=(noise(i)*380+now*0.005*(1+i%3))%380-30;R(x,y,w,1,i%3?'#4650d0':'#5a6ee0');}
  }
  // How far he is along: rowing in from the left, lying there, and at the end rowing off again.
  function paintBoat(now){
    const coming=during('rows in'),going=during('rows off'),turned=voyage==='turning back';
    if(voyage==='in the fog'&&coming===null&&!alongside||turned&&going===null)return;
    const x=Math.round(coming!==null?-104+124*(1-(1-coming)**1.6):going!==null?20-150*going**1.25:20),y=104+Math.round(Math.sin(now/700)*1.2);
    const rowing=coming!==null&&coming<0.9||turned,face=voyage==='in the fog'?-1:1;   // he rows with his back to where he's going, and turns round to look
    const cx=x+(turned?14:66);glow(cx+1,y+2,17+Math.sin(now/500)*1.5,['#b0ece4','#6cccca','#34aab4','#1c849c','#12607c']);   // the compass's
    paintDinghy(x,y,now,{sunk:4,back:turned,rower:{face,rowing}});
    for(let u=-6;u<86;u+=3)if(noise(u+Math.floor(now/400))<0.6)R(x+u,y+17,3,1,'#a0bcf4');
    if(rowing)for(let i=0;i<5;i++)R(turned?x+88+i*7:x-14-i*7,y+16+i%2*2,5,1,'#7894ec');            // the wake
    R(cx-1,y+3,4,3,'#c9a43a');R(cx,y+3,2,2,'#b0ece4');          // the compass, on the seat in front of the bow
  }
  // His ship: the bow of it, high over him, with the lookout at the rail holding up a lantern. It's a
  // shape in the fog at first, and gets its colours as it comes nearer (p, 0 to 1).
  const VEILED=newCanvas(W,H);
  function paintShip(now,p){
    paintOnce('sea-ship',shipPicture);
    const x=Math.round(70*(1-p)**2),y=Math.round(Math.sin(now/1100)*1.2),clear=part(p,0.25,1),g=VEILED.getContext('2d');
    g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,W,H);g.drawImage(STILL['sea-ship'],0,0);
    if(clear<1){g.globalCompositeOperation='source-atop';g.globalAlpha=1-clear*0.98;g.fillStyle=FOG;g.fillRect(0,0,W,H);}
    const shine=part(p,0.1,0.7);if(shine)glow(193+x,43+y,(6+13*shine)*flicker(now,3),['#fff290','#ffcc40','#ffac30','#c8823c','#8a3a98']);
    ctx.globalAlpha=part(p,0,0.3);ctx.drawImage(VEILED,x,y);ctx.globalAlpha=1;
    if(clear>0.5){paintLookout(208+x,59+y,now);if(!x)paintRail(200,217,y);}   // he's behind the rail
    if(shine){R(191+x,40+y,5,6,'#36190e');R(192+x,41+y,3,4,'#fffbd0');R(192+x,39+y,3,1,'#36190e');}   // the lantern itself
  }
  const rail=x=>58-(x-176)*0.05;   // the top of the hull, x along it
  // The rail on it, from a to b, with its posts.
  function paintRail(a,b,dy){
    for(let x=184;x<b;x+=7)if(x>=a)R(x,rail(x)-8+dy,2,8,'#603016');
    for(let x=a;x<b;x++){R(x,rail(x)-10+dy,1,2,'#945224');R(x,rail(x)-10+dy,1,1,'#c8823c');}
  }
  function shipPicture(){
    // the foremast, its yard with the sail tied up, and the ropes down to the rail
    R(263,0,6,54,'#36190e');R(263,0,2,54,'#603016');
    line(232,8,302,4,'#36190e',2);
    for(let x=234;x<300;x++){const h=4+Math.abs(Math.sin((x-234)/7))*4;R(x,10-(x-232)*0.057,1,h,'#807d88');R(x,10-(x-232)*0.057,1,2,'#c4c2ca');}
    for(const x of [234,244,288,300])line(x,48,265,0,'#140806');
    for(let y=8;y<46;y+=6)line(265-(48-y)*-0.02-(y/48)*30,y,265-(y/48)*20,y,'#140806');
    // the bowsprit, and under it the figurehead: a soup ladle
    line(184,58,136,38,'#36190e',3);line(184,57,136,37,'#7a401c');line(136,37,264,0,'#140806');
    line(178,66,164,70,'#c9a43a',2);oval(160,72,5,4,'#945224');oval(160,71,5,3,'#ffcc40');oval(160,70,3,1.5,'#7a401c');
    // the hull, from the stem back out of the picture, with its strakes following the sheer
    const stem=y=>176+((y-58)/58)**1.6*26;
    for(let y=50;y<118;y++)for(let x=Math.floor(stem(Math.max(58,y)));x<W;x++){
      const d=y-rail(x);if(d<0)continue;
      const plank=Math.floor(d/6),edge=d-plank*6;
      R(x,y,1,1,d<3?'#945224':d<5?'#4a2412':d>=11&&d<13?'#dc9e50':edge<1?'#140806':noise(plank*31+Math.floor((x+plank*17)/23))>0.5?'#4a2412':'#36190e');
    }
    for(let y=60;y<116;y++)R(stem(y),y,2,1,'#7a401c');                                 // the stem
    text('GRAVY BOAT',236,78,'#f6da9c');
    for(const x of [262,292]){circ(x,92,5,'#140806');circ(x,92,3.5,'#ffac30');R(x-3,92,7,1,'#4a2412');R(x,89,1,7,'#4a2412');}   // portholes, somebody's in
    paintRail(180,W,0);
  }
  // The lookout, seen from the chest up behind the rail, x,y his place at it: a striped shirt, a red
  // cap, freckles and a good-natured face, looking down at the boat on the left.
  function paintLookout(x,y,now){
    const open=mouthOpen('sailor'),blink=(now+900)%3900<130;speaksAt('sailor',x-2,y-36);
    for(let i=0;i<16;i++)R(x-6,y-19+i,13,1,i%4<2?'#e4e2e8':'#2c28a0');                    // his shirt
    R(x-6,y-19,1,16,'#a19ea8');
    line(x-6,y-16,x-13,y-20,'#e4e2e8',3);R(x-16,y-22,4,4,'#de9a70');R(x-16,y-23,1,4,'#26222e');   // the arm with the lantern
    R(x-4,y-30,9,11,'#de9a70');R(x-4,y-30,2,10,'#f0ba90');R(x-6,y-26,2,2,'#f0ba90');          // his face, lit from the left, and his nose
    R(x+4,y-29,2,7,'#ae682e');R(x-3,y-20,7,1,'#a05a40');
    R(x-2,y-27,1,blink?1:2,blink?'#c47a54':'#140806');R(x-3,y-29,3,1,'#945224');R(x+1,y-24,1,1,'#c47a54');R(x+2,y-25,1,1,'#c47a54');
    R(x-4,y-22,3,1,open?'#3c0806':'#a05a40');if(open>1)R(x-4,y-21,3,1,'#3c0806');
    R(x-5,y-34,11,4,'#ae2818');R(x-4,y-35,9,1,'#d24024');R(x-5,y-31,11,1,'#861a10');R(x+5,y-33,4,2,'#ae2818');R(x+8,y-32,2,4,'#861a10');   // the cap, its end hanging down behind
  }
  defineRoom('sea',{
    mood:{shadow:[14,18,84],dark:0.42,light:[200,220,255],bright:0.16},   // cold blue night
    draw:drawSea,atmosphere(){},
  });
}
