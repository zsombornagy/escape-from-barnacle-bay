"use strict";

function paintPerson(x,y,o,frame,face){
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
/* Characters are painted off-screen first so they can be given a dark outline. */
const buffer=()=>{const c=document.createElement('canvas');c.width=40;c.height=56;return c;};
const SPRITE=buffer(),SILHOUETTE=buffer();
function drawPerson(x,y,o,frame,face){
  x=Math.round(x);y=Math.round(y);
  const main=ctx,sc=SPRITE.getContext('2d'),oc=SILHOUETTE.getContext('2d');
  sc.clearRect(0,0,40,56);ctx=sc;
  paintPerson(20,50,o,frame,face);
  if((performance.now()+(o.shirt.length+x)*97)%3700<140)R((face||1)>0?21:18,18,1,2,o.skin); // blink
  ctx=main;
  oc.globalCompositeOperation='source-over';oc.clearRect(0,0,40,56);oc.drawImage(SPRITE,0,0);
  oc.globalCompositeOperation='source-in';oc.fillStyle='#140a14';oc.fillRect(0,0,40,56);
  shadow(x,y,11);
  const smooth=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=false;
  for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1]])ctx.drawImage(SILHOUETTE,x-20+dx,y-50+dy);
  ctx.drawImage(SPRITE,x-20,y-50);ctx.imageSmoothingEnabled=smooth;
}

const FENN={skin:'#f0c8a0',hair:'#c0602a',shirt:'#3a5fa0',stripes:'#2a4a80',apron:true,pants:'#5a4030',hat:'toque'};
const HARD={skin:'#e0b090',hair:'#111',shirt:'#eee',coat:'#a01e1e',sleeve:'#a01e1e',pants:'#222',beard:'#151515',beardLen:6,patch:true,hat:'tricorn'};
const MOLLY={skin:'#f0c8a0',hair:'#7a3a1a',shirt:'#e8e0c8',dress:'#2f6a3a',vest:'#2f6a3a',hat:'bun'};
const QUIB={skin:'#f2d0b0',shirt:'#f0f0e0',vest:'#6a3a8a',pants:'#333',specs:true,hat:'bald',mous:'#888'};
const PRU={skin:'#e8c0a0',shirt:'#6a7080',pants:'#454a55',mous:'#4a3020',hat:'cap'};
const BARN={skin:'#d8a880',hair:'#ddd',shirt:'#7a6a4a',pants:'#5a4a3a',beard:'#eee',beardLen:12,boots:'#3a2a1a'};
