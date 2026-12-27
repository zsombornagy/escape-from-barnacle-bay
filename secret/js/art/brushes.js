"use strict";

/* ---------- brushes shared by the new places' paintings ---------- */
const GREY=['#0c0a14','#18141f','#26222e','#36323e','#4a4652','#63606c','#807d88','#a19ea8','#c4c2ca'];
const WOOD=['#140806','#24100a','#36190e','#4a2412','#603016','#7a401c','#945224','#ae682e'];
const GRASS=['#04120a','#082010','#0e3216','#15481e','#1f6028','#2e7c32'];
const BRASS=['#603016','#945224','#ae682e','#dc9e50','#ecbc70','#f6da9c'];

// A solid shape, shaded pixel by pixel: inside(x,y) says how lit it is there, 0 to 1, or null outside it.
function shaded(ramp,x0,y0,w,h,inside){
  for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++){const v=inside(x,y);if(v!==null)R(x,y,1,1,ramp[clamp(Math.round(v*(ramp.length-1)),0,ramp.length-1)]);}
}
// Something round and upright, like a pillar or a barrel: lit left of its middle. half(t) is how wide it is, t from top to bottom.
function turned(ramp,cx,y0,y1,half,seed=0,grain=0.12){
  for(let y=y0;y<y1;y++){const r=half((y-y0)/Math.max(1,y1-y0-1));for(let x=Math.round(cx-r);x<Math.round(cx+r);x++){const u=(x+0.5-cx)/r;
    R(x,y,1,1,ramp[clamp(Math.round((0.86-Math.abs(u+0.35)*0.72+(noise(x*3.1+Math.floor(y/2)*7+seed)-0.5)*grain)*(ramp.length-1)),0,ramp.length-1)]);}}
}
// A flame, h high, its foot at x,y: three pictures of it in turn, k tells it from its neighbours.
function flame(x,y,h,now,k=0){
  const f=Math.floor(now/120+k*1.7)%3,lean=[0,1,-1][f],tall=h+(f===1?1:0);
  for(let v=0;v<tall;v++){const t=v/tall,w=Math.max(1,Math.round((1-t)*h*0.55*(t<0.2?0.8:1))),dx=Math.round(lean*t*1.4);R(x-Math.floor(w/2)+dx,y-v,w,1,t<0.3?'#ffffff':t<0.6?'#fff290':t<0.85?'#ffcc40':'#ff8a28');}
}
// A tuft of grass: blades leaning every way, the ones in front lighter.
function tuft(x,y,h,seed,cols=GRASS){for(let i=0;i<5;i++){const l=(noise(seed+i)-0.5)*h*1.3,t=h*(0.6+noise(seed+i*3)*0.5);line(x+i-2,y,x+i-2+l,y-t,cols[2+Math.floor(noise(seed+i*7)*3)]);}}
// Dust, or splinters: n specks thrown out from x,y while p goes from 0 to 1.
function puff(p,x,y,n,spread,cols,seed=0){for(let i=0;i<n;i++){const a=noise(seed+i*3)*Math.PI*2,d=spread*Math.sqrt(p)*(0.4+noise(seed+i)*0.6);if(p<0.6+noise(seed+i*5)*0.4)R(x+Math.cos(a)*d,y+Math.sin(a)*d*0.5-p*6,p<0.5?3:2,p<0.5?2:1,cols[i%cols.length]);}}
// A thing thrown from [x,y] to [u,v], h high at its top: where it is when p goes from 0 to 1.
const thrown=(p,[x,y],[u,v],h)=>[x+(u-x)*p,y+(v-y)*p-4*h*p*(1-p)];
// A bare old tree: its limbs fork and thin out, lit along their upper left.
function bareTree(x,y,len,angle,w,seed,cols=['#0c0a14','#18141f','#36323e']){
  let px=x,py=y,a=angle;const steps=Math.max(3,Math.round(len/3));
  for(let i=0;i<steps;i++){a+=(noise(seed+i*2.3)-0.5)*0.55;const nx=px+Math.cos(a)*3,ny=py+Math.sin(a)*3,t=Math.max(1,Math.round(w*(1-i/steps*0.45)));line(px,py,nx,ny,cols[1],t);if(t>1){line(px+t-1,py,nx+t-1,ny,cols[0]);line(px,py,nx,ny,cols[2]);}px=nx;py=ny;
    if(len>14&&i>steps*0.35&&noise(seed+i*5.1)>0.62)bareTree(px,py,len*0.5,a+(noise(seed+i)>0.5?0.8:-0.8),w*0.5,seed+i*11,cols);}
  if(len>7)for(const d of [-0.5,0.45])bareTree(px,py,len*0.6,a+d,w*0.55,seed*1.7+d*10+3,cols);
}
// Three or four bats that come over now and then, from x0 side to side, about y high.
function bats(now,y,every=17000){
  const t=now%every;if(t>5200)return;
  for(let i=0;i<3;i++){const x=-20+(t/5200)*380-i*17,b=y+Math.sin(t/420+i*2)*8+i*5,up=Math.floor(now/90+i)%2;R(x,b,2,2,'#0c0a14');line(x,b+1,x-4,b+(up?-2:2),'#0c0a14');line(x+1,b+1,x+5,b+(up?-2:2),'#0c0a14');}
}
let paintGhost=()=>{};   // Captain Barnacle, as js/art/crypt.js draws him, for the other place he turns up in
let paintGoat=()=>{};    // and the goat, as js/art/ledge.js draws him
let throwInto=async()=>{};   // a thing out of his hand into the pot, or the fire (js/art/kitchen.js)
