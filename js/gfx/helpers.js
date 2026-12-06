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
// pass dither to blend smoothly (skies, sea); otherwise the blend snaps to clean bands
function grad(a,b,y0,y1,dither){if(dither){Screen.ditherGrad(a,b,y0,y1);return;}const g=ctx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);ctx.fillStyle=g;ctx.fillRect(0,y0,W,y1-y0);}
function text(t,x,y,c){Pixel.tiny(ctx,t,x,y,c);}
function glow(x,y,r,c){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);}
let seed=7;const rand=()=>(seed=(seed*16807)%2147483647)/2147483647;
const STARS=Array.from({length:60},()=>[rand()*W,rand()*70,rand()]);
function stars(now,maxY){for(const [x,y,b] of STARS){if(y>maxY)continue;const tw=Math.sin(now/600+b*20)>0.6;R(x,y,1,1,tw?'#fff':'#8890c0');}}
