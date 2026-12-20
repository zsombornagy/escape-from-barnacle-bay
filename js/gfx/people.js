"use strict";

/* ---------- characters ----------
   A character is a sprite (js/gfx/sprites.js), drawn facing right and mirrored when needed, with
   x,y the point between the feet. Over it go the things that move: the eye blinks, the mouth opens
   while they speak, and a character who walks swings their legs. Where these are is part of the
   character (see defineCharacter in js/engine/world.js), in the sprite's pixels: eye [x,y,height],
   mouth [x,y,width,colour,how many rows it opens], and walk {hip, legs}: the row the legs start
   at, and the sprite with their walking legs. Poses, if they have any, are whole pictures of them
   reaching for something, side by side in one sprite (poses, see js/game/cast/fennimore.js). */

/* The walk, in six frames, three a step: contact (the front heel lands, the back heel lifts),
   passing (the back leg swings by, knee forward) and reaching (its toe up, about to land). The
   arms swing against the legs. Each frame is drawn by hand in two sprites, side by side, each
   frame as wide as the character's sprite plus 4 on each side: the legs (walk.legs, from the hip,
   row walk.top) and over them the body down to row walk.hip, with its arms (walk.body); the body
   is a pixel lower as each foot lands. The frame
   follows the distance walked, not the clock: a step is WALK_STEP pixels, and in each frame the
   foot on the ground moves back as far as the body moves on, so it stays put on the ground. */
const DIPS=[0,1,0,0,1,0,0],WALK_FRAMES=6,WALK_STEP=14,WALK_SPEED=0.05;   // speed in pixels a millisecond
const walkFrame=walked=>Math.floor(walked/(WALK_STEP/3))%WALK_FRAMES+1;

// Where the hand of someone standing at x,y is in that pose.
function handOf(who,pose,x,y,face){
  const s=SPRITES[CAST[who].sprite||who],[hx,hy]=CAST[who].poses.frames[pose].hand;
  return [Math.round(x)+(hx-Math.floor(s.w/2))*(face<0?-1:1),Math.round(y)-s.h+hy];
}
const SCRATCH=document.createElement('canvas');SCRATCH.width=64;SCRATCH.height=96;crisp(SCRATCH.getContext('2d'));

// The character's sprite in walking frame `frame`.
function stride(c,id,frame){
  const s=SPRITES[id],key='walk'+frame;
  if(s[key])return s[key];
  const out=document.createElement('canvas'),w=s.w+8;out.width=w;out.height=s.h;
  const g=out.getContext('2d'),{hip,legs,body}=c.walk,top=c.walk.top||hip;
  g.drawImage(spriteCanvas(legs),(frame-1)*w,0,w,s.h-top,0,top,w,s.h-top);
  if(body)g.drawImage(spriteCanvas(body),(frame-1)*w,0,w,hip,0,DIPS[frame],w,hip);
  else g.drawImage(spriteCanvas(id),0,0,s.w,hip,4,DIPS[frame],s.w,hip);
  return s[key]=out;
}

// Draw character who standing at x,y. opts: frame (0 standing, 1-6 walking), face (1 right,
// -1 left), pose (one of their poses, if they aren't walking), lift (how far off
// the ground they are), sprite (to draw them with another of their sprites),
// unlit (the room's lights don't reach them: see Screen.unlit). Their speech will be shown above them.
function drawPerson(who,x,y,opts){
  const c=CAST[who],o=opts||{},id=o.sprite||c.sprite||who,s=SPRITES[id],frame=c.walk&&o.frame||0,pose=!frame&&o.pose?c.poses.frames[o.pose]:null;
  x=Math.round(x);y=Math.round(y);c.at=[x,y-(c.speechHeight||s.h+4)];
  const now=performance.now(),g=SCRATCH.getContext('2d'),pad=pose?(c.poses.w-s.w)/2:frame?4:0,[hx,dip]=pose?pose.head:[0,frame?DIPS[frame]:0],headx=pad+hx;
  g.clearRect(0,0,SCRATCH.width,SCRATCH.height);
  if(pose)g.drawImage(spriteCanvas(c.poses.sprite),pose.n*c.poses.w,0,c.poses.w,s.h,0,0,c.poses.w,s.h);
  else g.drawImage(frame?stride(c,id,frame):spriteCanvas(id),0,0);
  if(c.eye&&(now+x*97)%3700<140){const [ex,ey,eh=1]=c.eye;g.fillStyle=spritePixel(id,ex,ey+eh)||'#000';g.fillRect(headx+ex,ey+dip,1,eh);}
  const open=c.mouth?mouthOpen(who):0;   // see speech.js: it follows the voice clip, or the text
  if(open){
    const [mx,my,mw,colour='#3c0806',tall=2]=c.mouth;g.fillStyle=colour;g.fillRect(headx+mx,my+dip,mw,1);
    if(tall>1&&open>1){g.fillStyle='#3c0806';g.fillRect(headx+mx,my+dip+1,mw,1);}
  }
  const w=s.w+pad*2,left=x-Math.floor(w/2),top=y-s.h-(o.lift||0);
  shadow(x,y,Math.max(10,s.w*0.6),0.35);
  if(o.face<0){ctx.save();ctx.translate(left*2+w,0);ctx.scale(-1,1);}
  const paint=()=>ctx.drawImage(SCRATCH,0,0,w,s.h,left,top,w,s.h);
  if(o.unlit)Screen.unlit(paint);else paint();
  if(o.face<0)ctx.restore();
}
