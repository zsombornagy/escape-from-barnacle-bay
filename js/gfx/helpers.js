"use strict";

/* ---------- drawing helpers ---------- */
function R(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h);}
function circ(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}
function grad(a,b,y0,y1){const g=ctx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);ctx.fillStyle=g;ctx.fillRect(0,y0,W,y1-y0);}
function text(t,x,y,s,c){ctx.font='bold '+s+'px "Courier New",monospace';ctx.fillStyle=c;ctx.textAlign='center';ctx.fillText(t,x,y);ctx.textAlign='left';}
function glow(x,y,r,c){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);}
let seed=7;const rand=()=>(seed=(seed*16807)%2147483647)/2147483647;
const STARS=Array.from({length:60},()=>[rand()*W,rand()*70,rand()]);
function stars(now,maxY){for(const [x,y,b] of STARS){if(y>maxY)continue;const tw=Math.sin(now/600+b*20)>0.6;R(x,y,1,1,tw?'#fff':'#8890c0');}}
