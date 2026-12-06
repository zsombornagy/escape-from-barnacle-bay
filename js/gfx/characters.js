"use strict";

/* ---------- characters ----------
   Slim three-quarter-profile figures, painted facing right and mirrored when needed.
   x,y is the point between the feet.                                              */
function shade(hex,f){
  let h=hex.slice(1);if(h.length===3)h=[...h].map(c=>c+c).join('');
  return '#'+[0,2,4].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(h.substr(i,2),16)*f))).toString(16).padStart(2,'0')).join('');
}
// a limb as a stack of rows, slanting from (x0,y0) to (x1,y1)
function limb(x0,y0,x1,y1,w,c){for(let y=y0;y<y1;y++)R(x0+(x1-x0)*(y-y0)/Math.max(1,y1-y0-1),y,w,1,c);}

// [front foot, back foot, front arm, back arm] offsets for standing and the four walking frames
const POSES=[[1,-1,0,0],[5,-4,-3,3],[2,-1,-1,1],[-3,4,3,-3],[0,1,1,-1]];

function paintPerson(x,y,o,frame,mouth,blink){
  const p=POSES[frame]||POSES[0],bob=frame&&frame%2?-1:0,g=o.girth||0,t=y+bob;
  const skin=o.skin,skinD=shade(skin,0.72),shirt=o.shirt,sleeve=o.sleeve||shirt,boots=o.boots||'#36190e';
  // back arm
  limb(x-3,t-35,x-4+p[3],t-24,2,shade(sleeve,0.6));R(x-4+p[3],t-24,2,2,skinD);
  // legs
  if(o.dress){
    for(let i=0;i<22;i++){const w=8+g+i*0.35;R(x-w/2-1,t-23+i,w+1,1,o.dress);R(x-w/2-1,t-23+i,2,1,shade(o.dress,0.65));}
    R(x-4,y-2,4,2,boots);R(x+1,y-2,4,2,boots);
  }else{
    const leg=(hip,foot,c,bare)=>{
      limb(x+hip,t-22,x+hip+foot*0.5,y-12,3,c);limb(x+hip+foot*0.5,y-12,x+hip+foot,y-3,3,o.stockings||c);
      if(bare){R(x+hip+foot,y-3,5,3,skin);return;}
      R(x+hip+foot,y-6,3,3,boots);R(x+hip+foot,y-3,5,3,boots);R(x+hip+foot,y-1,5,1,'#0c0a14');
    };
    leg(-3,p[1],shade(o.pants,0.65),false);
    leg(0,p[0],o.pants,o.lboot===false);
  }
  // torso: broad shoulders, narrow waist
  for(let i=0;i<15;i++){
    const w=(i<2?8:i<9?9:7)+g+(o.girth&&i>7?2:0),left=x-Math.floor(w/2)-(i<9?0:0);
    R(left,t-37+i,w,1,shirt);R(left,t-37+i,2,1,shade(shirt,0.65));R(left+w-1,t-37+i,1,1,shade(shirt,1.15));
    if(o.stripes&&i%3===1)R(left,t-37+i,w,1,o.stripes);
  }
  if(o.vest){R(x-4-g/2,t-36,3,13,o.vest);R(x+2+g/2,t-36,2,13,o.vest);}
  if(o.coat){
    R(x-5-g/2,t-37,4,16,o.coat);R(x+2+g/2,t-37,3,16,o.coat);limb(x-5-g/2,t-22,x-8-g/2,t-11,4,shade(o.coat,0.75));
    for(let i=0;i<4;i++)R(x+2+g/2,t-34+i*4,1,1,'#ffcc40');
  }
  R(x-4-g/2,t-23,8+g,2,o.belt||'#24100a');R(x+1,t-23,2,2,'#c8823c');
  if(o.apron){R(x-1,t-32,5,9,'#e4e2e8');R(x-2,t-23,6,8,'#e4e2e8');R(x-2,t-23,1,8,'#a19ea8');R(x,t-36,1,4,'#c4c2ca');}
  // neck and head
  R(x-1,t-39,3,3,skinD);
  R(x-3,t-47,7,8,skin);R(x-2,t-39,5,1,skin);R(x-3,t-47,2,8,skinD);
  R(x+4,t-44,1,3,skin);R(x+5,t-42,1,1,skin);           // nose
  R(x+2,t-44,1,blink?1:2,blink?skinD:'#0c0a14');R(x+1,t-45,3,1,shade(o.hair||skin,0.55)); // eye and brow
  R(x-1,t-43,1,2,skinD);                               // ear
  R(x+1,t-40,3,mouth?2:1,mouth?'#3c0806':shade(skin,0.6));
  if(o.hair){R(x-4,t-49,8,3,o.hair);R(x-4,t-47,3,6,o.hair);R(x+3,t-47,1,1,o.hair);R(x-5,t-45,2,6,shade(o.hair,0.75));R(x-2,t-49,4,1,shade(o.hair,1.3));}
  if(o.specs){R(x+1,t-45,4,1,'#e4e2e8');R(x+1,t-42,4,1,'#a19ea8');R(x+4,t-44,1,2,'#a19ea8');R(x-2,t-44,3,1,'#a19ea8');}
  if(o.patch){R(x+1,t-45,3,3,'#000000');limb(x-3,t-48,x+1,t-45,1,'#000000');}
  if(o.beard){
    const n=o.beardLen||5;
    for(let i=0;i<n;i++){const w=i<2?7:Math.max(2,7-Math.floor((i-1)*5/n));R(x-1+(7-w)/2,t-41+i,w,1,i%3===2?shade(o.beard,0.8):o.beard);}
    R(x-3,t-43,2,4,o.beard);if(mouth)R(x+2,t-40,2,1,'#3c0806');
  }
  if(o.mous){R(x+1,t-41,5,1,o.mous);R(x+5,t-40,1,1,o.mous);}
  if(o.hat==='toque'){R(x-3,t-52,7,4,'#e4e2e8');R(x-5,t-57,10,5,'#ffffff');R(x-4,t-58,4,1,'#ffffff');R(x+1,t-58,3,1,'#ffffff');R(x-5,t-57,2,5,'#c4c2ca');R(x-3,t-49,7,1,'#a19ea8');}
  if(o.hat==='tricorn'){R(x-8,t-50,18,3,'#18141f');R(x-5,t-55,11,5,'#18141f');R(x-8,t-52,3,2,'#18141f');R(x+8,t-52,3,2,'#18141f');R(x-7,t-48,16,1,'#c8823c');R(x,t-54,3,2,'#e4e2e8');
    for(let i=0;i<6;i++)R(x-6-i,t-55+Math.floor(i*i/5)-2,2,2,'#d24024');}
  if(o.hat==='cap'){R(x-4,t-52,8,4,'#181468');R(x-5,t-49,10,2,'#100e4e');R(x+4,t-48,4,1,'#0c0a14');R(x,t-51,2,2,'#ffcc40');}
  if(o.hat==='bun'){R(x-6,t-52,5,5,o.hair);R(x-5,t-53,3,1,o.hair);R(x+2,t-39,1,2,'#ffcc40');}
  if(o.hat==='bald'){R(x-2,t-48,5,1,skin);R(x,t-47,2,1,shade(skin,1.2));R(x-5,t-45,2,5,'#c4c2ca');R(x-4,t-46,2,2,'#c4c2ca');}
  // front arm
  limb(x-1,t-36,x+p[2],t-30,3,sleeve);limb(x+p[2],t-30,x+1+p[2],t-24,3,sleeve);
  R(x+1+p[2],t-25,3,1,shade(sleeve,1.2));R(x+1+p[2],t-24,2,3,skin);
}

/* Characters are painted off-screen first, so they can be mirrored and given a soft edge. */
const buffer=()=>{const c=document.createElement('canvas');c.width=48;c.height=70;return c;};
const SPRITE=buffer(),SILHOUETTE=buffer();crisp(SPRITE.getContext('2d'));
function drawPerson(x,y,o,frame,face){
  x=Math.round(x);y=Math.round(y);face=face||1;
  const main=ctx,sc=SPRITE.getContext('2d'),oc=SILHOUETTE.getContext('2d'),now=performance.now();
  const talking=speech&&CAST[speech.who]===o&&Math.floor(now/140)%3!==0;
  sc.setTransform(1,0,0,1,0,0);sc.clearRect(0,0,48,70);
  if(face<0)sc.setTransform(-1,0,0,1,48,0);
  ctx=sc;paintPerson(24,66,o,frame,talking,(now+(o.shirt.length+x)*97)%3700<140);ctx=main;
  oc.globalCompositeOperation='source-over';oc.clearRect(0,0,48,70);oc.drawImage(SPRITE,0,0);
  oc.globalCompositeOperation='source-in';oc.fillStyle='rgba(12,10,20,0.6)';oc.fillRect(0,0,48,70);
  shadow(x,y,12,0.35);
  ctx.drawImage(SILHOUETTE,x-24-face,y-66);ctx.drawImage(SPRITE,x-24,y-66);
}

const FENN={skin:'#f0ba90',hair:'#ae682e',shirt:'#3838bc',stripes:'#5a6ee0',apron:true,pants:'#85653c',hat:'toque'};
const HARD={skin:'#de9a70',hair:'#18141f',shirt:'#e4e2e8',coat:'#ae2818',sleeve:'#ae2818',pants:'#26222e',beard:'#18141f',beardLen:11,patch:true,hat:'tricorn',girth:5};
const MOLLY={skin:'#f0ba90',hair:'#945224',shirt:'#efdcae',dress:'#15481e',vest:'#2e7c32',hat:'bun',girth:2};
const QUIB={skin:'#fcd8b4',shirt:'#e4e2e8',vest:'#642a8c',sleeve:'#e4e2e8',pants:'#36323e',stockings:'#8a3a98',specs:true,hat:'bald',mous:'#807d88'};
const PRU={skin:'#f0ba90',hair:'#4a2412',shirt:'#4650d0',pants:'#26222e',mous:'#4a2412',hat:'cap',girth:2};
const BARN={skin:'#c47a54',hair:'#c4c2ca',shirt:'#85653c',pants:'#524436',beard:'#e4e2e8',beardLen:17,boots:'#4a2412'};
const CAST={P:FENN,hard:HARD,molly:MOLLY,quib:QUIB,pru:PRU,barn:BARN}; // who moves their mouth
