"use strict";

/* ---------- the last picture: supper on the beach ----------
   He has found a pot and lit a fire, and everybody has come with a bowl. Drawn over the beach while
   voyage is 'home' (js/game/ending.js); he himself is the hero as always, with a ladle in his hand. */
const POT=[126,131];   // the middle of its foot
// Who's in the queue, where, the colours of the sleeve and the hand, and from when on in 'supper' they hold out their bowl.
// Pruitt keeps a proper distance.
const QUEUE=[
  ['hardtack',153,129,'#ae2818','#c47a54',0],
  ['molly',180,127,'#dcc288','#de9a70',0.10],
  ['barnaby',204,129,'#85653c','#c47a54',0.22],
  ['quibble',226,127,'#dcc288','#c47a54',0.34],
  ['pruitt',279,129,'#2c28a0','#c47a54',0.46],
];
function paintSupper(now){
  const p=during('supper')??(ended?1:-1);
  for(const [who,x,y,sleeve,hand,from] of QUEUE)layer(y,()=>{
    const since=p<0?-1:(p-from)*9.6,hop=since>0&&since<0.5?Math.round(Math.sin(since*2*Math.PI)*4):0,lift=Math.max(0,hop);
    drawPerson(who,x,y,{face:-1,lift,unlit:true,sprite:who==='barnaby'?'barnaby-booted':undefined});   // no rings of light across them, like the hero
    const asks=since>0||who==='hardtack'&&during('more')!==null||p>=0&&!from,by=y-(asks?31:26)-lift;
    Screen.unlit(()=>{line(x-2,y-29-lift,x-6,by+3,sleeve,3);R(x-9,by+4,4,3,hand);paintBowl(x-12,by);});
  });
  layer(POT[1],()=>paintPot(now));
  // the crab pushes in at the front, with half a coconut for a bowl
  if(p>=0.55)layer(142,()=>{
    const q=part(p,0.55,0.82),x=Math.round(332-178*q),step=q<1?Math.floor(q*50)%2:0,up=q<1?2:3+Math.floor(now/260)%2;
    paintCrab(x,142,{step,left:[2,up],right:[-2,up]});
    halfCoconut(x,142-14-step-up);
  });
}
// Molly's crockery: white, with a blue band.
function paintBowl(x,y){R(x-4,y,9,1,'#ffffff');R(x-4,y+1,9,1,'#e4e2e8');R(x-4,y+2,9,1,'#3838bc');R(x-3,y+3,7,1,'#c4c2ca');R(x-2,y+4,5,1,'#a19ea8');R(x-1,y+5,3,1,'#63606c');}
function halfCoconut(x,y){R(x-4,y,9,1,'#efdcae');R(x-4,y+1,9,2,'#64492c');R(x-3,y+3,7,1,'#4a2412');R(x-2,y+4,5,1,'#24100a');}
// A black pot over a fire of driftwood between stones, and the steam from it. The fire lights everything
// round it, but the pot has its own light and dark, so the room's lights leave it alone.
function paintPot(now){
  const [x,y]=POT;
  shadow(x,y+1,19,0.35);
  Screen.unlit(()=>{
    const ell=(cy,rx,ry,c)=>{for(let v=-ry;v<=ry;v++){const w=Math.round(rx*Math.sqrt(1-(v/(ry+0.6))**2));R(x-w,cy+v,w*2+1,1,c);}};
    // the belly, row by row: dark iron, a sheen on the upper left, and the glow of the fire along the bottom
    for(let v=0;v<17;v++){
      const w=Math.round(14*Math.sqrt(Math.max(0,1-((v-6)/11.5)**2))),py=y-23+v;
      R(x-w,py,w*2+1,1,'#18141f');R(x-w+1,py,w*2-3,1,'#26222e');
      if(v>1&&v<11)R(x-w+3,py,v<4||v>8?3:5,1,'#36323e');
      if(v>2&&v<8)R(x-w+4,py,2,1,'#63606c');
      if(v>11)R(x-w+2,py,w*2-3,1,v>14?'#ae2818':v>12?'#5e100a':'#36190e');
    }
    ell(y-24,15,2,'#4a4652');ell(y-25,15,2,'#807d88');ell(y-25,13,1,'#18141f');           // the rim
    R(x-12,y-25,25,1,'#489a3c');R(x-11,y-24,23,1,'#70b848');R(x-8,y-25,6,1,'#a4d458');     // the soup in it, with bits of coconut
    const bob=Math.floor(now/400)%2;R(x+3+bob,y-25,3,1,'#efdcae');R(x-5-bob,y-24,2,1,'#efdcae');
    for(const u of [-17,15]){R(x+u,y-21,3,1,'#4a4652');R(x+u+(u<0?0:2),y-20,1,3,'#36323e');R(x+u,y-17,3,1,'#26222e');}   // its two ears
    // the driftwood, and the flames licking up round the belly
    line(x-13,y,x+9,y-3,'#4a2412',2);line(x-9,y-3,x+13,y,'#603016',2);
    const beat=Math.floor(now/120);
    [[-11,9],[-7,6],[-3,8],[1,6],[5,8],[9,7],[12,9]].forEach(([u,tall],i)=>{
      const h=tall+Math.round((noise(i*7+beat)-0.5)*5),lean=Math.round((noise(i*3+beat*0.5)-0.5)*2);
      for(let v=0;v<h;v++){
        const t=v/h,w=t<0.35?2:t<0.7?1:0,fx=x+u+Math.round(lean*t);
        R(fx-w,y-v,w*2+1,1,t>0.75?'#d24024':'#ff8a28');
        if(t<0.55)R(fx-(w>1?1:0),y-v,w>1?3:1,1,t<0.25?'#fff290':'#ffcc40');
      }
    });
    for(const [u,c] of [[-19,0],[14,1]]){R(x+u+1,y-3,5,1,'#807d88');R(x+u,y-2,7,2,'#63606c');R(x+u,y,7,2,'#36323e');R(x+u+(c?0:5),y-2,1,2,'#c8823c');}   // the stones, lit from the fire's side
    for(let i=0;i<3;i++)for(let v=0;v<26;v++)if(noise(i*50+Math.floor(v-now/90))>0.25+v/36)R(x-6+i*6+Math.sin(v/4-now/500+i*2)*2.5,y-28-v,v<8?2:1,1,v<12?'#e4e2e8':'#a19ea8');
  });
}
// His ladle: he stirs with it, or lifts it out.
function holdLadle(x,y){
  const [px,py]=POT,now=performance.now();
  if(hero.pose==='up'){line(x-1,y+3,x+7,y-7,'#7a401c');oval(x+9,y-8,3,2,'#603016');R(x+7,y-9,5,1,'#a4d458');return;}
  line(x,y-4,px-2+Math.sin(now/420)*5,py-26,'#7a401c');
}
