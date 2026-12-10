"use strict";

/* ---------- characters ----------
   A character is a sprite (js/gfx/sprites.js), drawn facing right and mirrored when needed, with
   x,y the point between the feet. Over it go the things that move: the eye blinks, the mouth opens
   while they speak, and a character who walks swings their legs. Where these are is part of the
   character (see defineCharacter in js/engine/world.js), in the sprite's pixels: eye [x,y,height],
   mouth [x,y,width,colour,how many rows it opens], and walk {hip, split}: the row the legs start
   at, and the column between them. */

/* The walk, in four frames: both feet down with the front leg ahead, the back leg swinging through
   with its foot lifted, both down with the back leg ahead, then the front leg swinging through.
   Each: [front foot moved, front foot lifted, back foot moved, back foot lifted, body lowered]. */
const STRIDES=[[0,0,0,0,0],[3,0,-3,0,1],[-1,0,2,2,0],[-5,0,5,0,1],[1,2,-1,0,0]];

const SCRATCH=document.createElement('canvas');SCRATCH.width=64;SCRATCH.height=96;crisp(SCRATCH.getContext('2d'));

// The character's sprite in walking frame `frame`: each leg leans from the hip, the foot furthest,
// and a lifted foot rises below the knee; then the body goes on top, lowered while both feet are down.
function stride(c,id,frame){
  const s=SPRITES[id],key='walk'+frame;
  if(s[key])return s[key];
  const out=document.createElement('canvas');out.width=s.w+8;out.height=s.h;
  const g=out.getContext('2d'),{hip,split}=c.walk,[front,frontLift,back,backLift,dip]=STRIDES[frame];
  for(const [x0,x1,move,lift] of [[0,split,back,backLift],[split,s.w,front,frontLift]]){   // the back leg first
    for(let y=hip;y<s.h;y++){
      const t=(y-hip)/(s.h-1-hip),dx=Math.round(move*t),dy=t>0.4?Math.round(lift*(t-0.4)/0.6):0;
      g.drawImage(spriteCanvas(id),x0,y,x1-x0,1,4+x0+dx,y-dy,x1-x0,1);
    }
    if(x0===0){g.globalCompositeOperation='source-atop';g.fillStyle='rgba(0,0,0,0.35)';g.fillRect(0,0,out.width,out.height);g.globalCompositeOperation='source-over';} // the far leg, in shadow, so crossed legs still read as two
  }
  g.drawImage(spriteCanvas(id),0,0,s.w,hip,4,dip,s.w,hip);
  return s[key]=out;
}

// Draw character who standing at x,y. opts: frame (0 standing, 1-4 walking), face (1 right,
// -1 left), sprite (to draw them with another of their sprites). Their speech will be shown above them.
function drawPerson(who,x,y,opts){
  const c=CAST[who],o=opts||{},id=o.sprite||c.sprite||who,s=SPRITES[id],frame=c.walk&&o.frame||0;
  x=Math.round(x);y=Math.round(y);c.at=[x,y-(c.speechHeight||s.h+4)];
  const now=performance.now(),g=SCRATCH.getContext('2d'),pad=frame?4:0;
  g.clearRect(0,0,SCRATCH.width,SCRATCH.height);
  g.drawImage(frame?stride(c,id,frame):spriteCanvas(id),0,0);
  if(c.eye&&(now+x*97)%3700<140){const [ex,ey,eh=1]=c.eye;g.fillStyle=spritePixel(id,ex,ey+eh)||'#000';g.fillRect(pad+ex,ey,1,eh);}
  if(c.mouth&&speech&&speech.who===who&&Math.floor(now/140)%3!==0){
    const [mx,my,mw,colour='#3c0806',tall=2]=c.mouth;g.fillStyle=colour;g.fillRect(pad+mx,my,mw,1);
    if(tall>1&&Math.floor(now/140)%3===1){g.fillStyle='#3c0806';g.fillRect(pad+mx,my+1,mw,1);}
  }
  const w=s.w+pad*2,left=x-Math.floor(w/2),top=y-s.h;
  shadow(x,y,Math.max(10,s.w*0.6),0.35);
  if(o.face<0){ctx.save();ctx.translate(left*2+w,0);ctx.scale(-1,1);}
  ctx.drawImage(SCRATCH,0,0,w,s.h,left,top,w,s.h);
  if(o.face<0)ctx.restore();
}
