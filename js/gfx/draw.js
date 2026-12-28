"use strict";

/* ---------- depth ---------- */
// Things that can stand in front of the hero are queued with the y where they touch the ground,
// then painted back to front together with him.
const LAYERS=[];
function layer(base,paint){LAYERS.push([base,paint]);}
function paintLayers(){LAYERS.sort((a,b)=>a[0]-b[0]).forEach(l=>l[1]());LAYERS.length=0;}

/* ---------- drawing helpers ---------- */
// a rectangle snapped to whole pixels on every side, so it never leaves half-covered (blurred) edges
function R(x,y,w,h,c){
  if(w<0){x+=w;w=-w;}if(h<0){y+=h;h=-h;}if(!w||!h)return;
  const x0=Math.round(x),y0=Math.round(y),x1=Math.round(x+w),y1=Math.round(y+h);ctx.fillStyle=c;ctx.fillRect(x0,y0,Math.max(1,x1-x0),Math.max(1,y1-y0));
}
function circ(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}
function oval(x,y,rx,ry,c){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();}
// pass dither to blend smoothly (skies, sea); otherwise the blend snaps to clean bands
function grad(a,b,y0,y1,dither){
  if(dither){Screen.ditherGrad(a,b,y0,y1);return;}
  // row by row, since the browser's own gradients add faint dither that shows where colours change
  const A=rgbOf(a),B=rgbOf(b),h=y1-y0;
  for(let y=0;y<h;y++){const f=h>1?y/(h-1):0;ctx.fillStyle='rgb('+A.map((v,k)=>Math.round(v+(B[k]-v)*f))+')';ctx.fillRect(0,y0+y,W,1);}
}
function poly(c,...p){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);ctx.closePath();ctx.fill();}
function line(x0,y0,x1,y1,c,w){const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)R(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,w||1,w||1,c);}
function beam(x0,y0,x1,y1,w,c,lit){line(x0,y0,x1,y1,c,w);line(x0,y0,x1,y1,lit);}
// Paint something w wide, its left side at left, that faces right: as it is (face 1) or mirrored where it stands (face -1).
function facing(face,left,w,paint){
  if(!(face<0)){paint();return;}
  ctx.save();ctx.translate(left*2+w,0);ctx.scale(-1,1);paint();ctx.restore();
}
function text(t,x,y,c){Pixel.tiny(ctx,word(t),x,y,c);}

/* ---------- still scenery ----------
   Parts of a scene that never move are painted once into their own layer and reused. */
const STILL={};
function still(key,paint){paintOnce(key,paint);ctx.drawImage(STILL[key],0,0);}
// Only paint it, for scenery that's then drawn from STILL[key] in its own way, like the drifting fog.
function paintOnce(key,paint){
  if(STILL[key])return;
  const c=STILL[key]=newCanvas(W,H);
  const main=ctx;ctx=crisp(c.getContext('2d'));paint();ctx=main;
}
