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
    drawPerson(who,x,y,{face:-1,lift,sprite:who==='barnaby'?'barnaby-booted':undefined});
    const asks=since>0||who==='hardtack'&&during('more')!==null||p>=0&&!from,by=y-(asks?31:26)-lift;
    line(x-2,y-29-lift,x-6,by+3,sleeve,3);R(x-9,by+4,4,3,hand);paintBowl(x-12,by);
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
// A black pot over a fire between stones, and the steam from it.
function paintPot(now){
  const [x,y]=POT,f=Math.floor(now/130);
  shadow(x,y+1,17,0.35);
  for(let u=-9;u<=9;u++){const h=2+Math.round((1-Math.abs(u)/11)*(4+noise(u*3+f)*6));R(x+u,y-h,1,h,'#d24024');R(x+u,y-h*0.7,1,h*0.7,'#ff8a28');R(x+u,y-h*0.35,1,h*0.35,'#fff290');}
  for(const [u,w] of [[-14,7],[8,7]]){R(x+u,y-4,w,5,'#36323e');R(x+u+1,y-5,w-2,1,'#63606c');R(x+u,y,w,1,'#18141f');}
  for(let v=0;v<15;v++){const w=Math.round(12*Math.sqrt(Math.max(0,1-((v-6)/9.5)**2)));R(x-w,y-19+v,w*2+1,1,'#18141f');R(x-w+2,y-19+v,2,1,'#36323e');if(v>8)R(x-w+3,y-19+v,w*2-5,1,v>11?'#861a10':'#36190e');}
  R(x-12,y-21,25,2,'#36323e');R(x-11,y-22,23,1,'#4a4652');R(x-10,y-21,21,1,'#a4d458');R(x-7,y-21,4,1,'#489a3c');R(x+3+f%2,y-21,3,1,'#efdcae');   // the soup: green, with bits in it
  for(let i=0;i<3;i++)for(let v=0;v<26;v++)if(noise(i*50+Math.floor(v-now/90))>0.25+v/36)R(x-6+i*6+Math.sin(v/4-now/500+i*2)*2.5,y-24-v,v<8?2:1,1,v<12?'#e4e2e8':'#a19ea8');
}
// His ladle: he stirs with it, or lifts it out.
function holdLadle(x,y){
  const [px,py]=POT,now=performance.now();
  if(hero.pose==='up'){line(x-1,y+3,x+7,y-7,'#c4c2ca');oval(x+9,y-8,3,2,'#807d88');R(x+7,y-9,5,1,'#a4d458');return;}
  line(x,y-4,px-2+Math.sin(now/420)*5,py-22,'#c4c2ca');
}
