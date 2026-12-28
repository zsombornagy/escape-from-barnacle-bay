"use strict";

/* ---------- brushes for the islands: daylight, houses, cogs ---------- */
const DAY={shadow:[40,44,110],dark:0.24,light:[255,244,206],bright:0.16};
const STONE=['#2a2018','#524436','#6c5c4a','#887664','#a19ea8','#c4c2ca'],CREAM=['#64492c','#a68450','#c4a468','#dcc288','#efdcae'],IRON=GREY.slice(1,8);
// A bright sky down to y1, with clouds going over.
function daySky(key,now,y1){
  grad('#5a6ee0','#cce0fc',0,y1,true);
  paintFog(key,(x,y)=>y>y1-4?0:Math.max(0,wisps(x,y,64,13,21)*2.5-1.35)*Math.min(1,(y1-y)/16),['#a0bcf4','#cce0fc','#ffffff'],6);driftFog(key,now*0.003);
}
function dayWater(now,y0,y1,x1=W){
  ctx.save();ctx.beginPath();ctx.rect(0,y0,x1,y1-y0);ctx.clip();grad('#7894ec','#2c28a0',y0,y1,true);
  for(let i=0;i<50;i++){const y=y0+1+noise(i+60)*(y1-y0),x=(noise(i)*W+now*0.004*(i%2?1:-1)+W*9)%W;R(x,y,2+(y-y0)*0.25*noise(i+3),1,i%4?'#5a6ee0':'#cce0fc');}ctx.restore();
}
// Where something stands in the water: it's in there too, broken up by the waves.
function mirrored(x,y,w,h,c,now){for(let v=0;v<h;v+=2){const s=Math.round(Math.sin(now/380+v*1.3)*(1+v/6)),k=w*(1-v/h*0.5);R(x+(w-k)/2+s,y+v,k,1,c);}}
// The front of a house, plastered, with its roof and shuttered windows: [x,y] of each, from its left top corner.
function house(x,top,w,base,walls,roofs,seed,windows=[],shutter='#1c849c'){
  R(x,top,w,base-top,walls[2]);mottle(x,top,w,base-top-3,Math.round(w*(base-top)/70),walls[1],seed);mottle(x,top,w,base-top-3,Math.round(w*(base-top)/110),walls[3],seed+5);
  R(x,top,1,base-top,walls[3]);R(x+w-2,top,2,base-top,walls[0]);
  for(const [u,v] of windows){const a=x+u,b=top+v;R(a-1,b-1,12,15,walls[0]);R(a,b,10,13,'#0c405a');R(a,b,10,5,'#12607c');R(a+1,b+1,3,3,'#6cccca');R(a+5,b,1,13,walls[4]);R(a,b+6,10,1,walls[4]);
    for(const s of [a-6,a+11]){R(s,b-1,5,15,shutter);for(let i=1;i<14;i+=2)R(s+1,b-1+i,3,1,'#0c405a');}R(a-2,b+14,14,2,walls[4]);
    for(let i=0;i<4;i++){leaf(a+1+i*3,b+11,'#2e7c32','#15481e');R(a+1+i*3,b+10,2,1,noise(seed+i+u)>0.5?'#d24024':'#eca0d8');}}
  roof(x+4,x+w-4,top-15,x-4,x+w+4,top,1,roofs,seed);
}
const TILES=['#3c0806','#5e100a','#861a10','#ae2818','#d24024','#ec6630'],SLATE=['#0a0834','#181468','#221c84','#2c28a0','#4650d0','#5a6ee0'];
// A cog wheel in brass or iron: r to the ends of its teeth, turned by a.
function cog(x,y,r,teeth,a,ramp=BRASS){
  const top=ramp.length-1,in1=r-Math.max(2,r*0.16),hub=Math.max(2,r*0.2),spokes=r>10;
  for(let j=Math.floor(-r);j<=r;j++)for(let i=Math.floor(-r);i<=r;i++){const d=Math.hypot(i,j);if(d>r)continue;const t=Math.atan2(j,i)-a;
    if(d>in1&&Math.cos(t*teeth)<0)continue;if(d<1.2){R(x+i,y+j,1,1,'#24100a');continue;}
    if(spokes&&d>hub+1&&d<r*0.66&&Math.abs(Math.sin(t*2))>0.42)continue;
    const v=0.58-(i+j)/r*0.32+(d>r*0.66&&d<r*0.74?-0.3:0)+(d<hub?0.22:0);R(x+i,y+j,1,1,ramp[clamp(Math.round(v*top),0,top)]);}
}
// A flag on its pole's right at x,y, waving; pennants on a line that sags from a to b; and steam, thin and rising.
function waving(x,y,w,h,now,c,lit){for(let u=0;u<w;u++){const s=Math.sin(now/170-u*0.55)*Math.min(1,u/4)*1.4,k=Math.max(1,Math.round(h*(1-u/w)));R(x+u,Math.round(y+(h-k)/2+s),1,k,Math.cos(now/170-u*0.55)>0.2?lit:c);}}
function bunting([ax,ay],[bx,by],sag,now,n,seed=0){const at=t=>[ax+(bx-ax)*t,ay+(by-ay)*t+Math.sin(t*Math.PI)*(sag+Math.sin(now/1300+seed)*0.8)];let [px,py]=at(0);for(let i=1;i<=30;i++){const [x,y]=at(i/30);line(px,py,x,y,'#524436');px=x;py=y;}
  for(let i=0;i<n;i++){const [x,y]=at((i+0.5)/n),l=Math.round(Math.sin(now/420+i*1.3+seed)*1.4),c=['#d24024','#ffcc40','#ffffff','#4650d0'][(i+seed)%4];poly(c,x-3,y+1,x+4,y+1,x+0.5+l,y+8);}}
function steam(x,y,h,now,k=0,c='#ffffff'){for(let v=0;v<h;v++){const t=v/h,u=x+Math.sin(v/5+now/420+k*2)*(1+t*2.5);if(noise(Math.floor(v-now/60)*3+k*17)>t*1.15)R(u,y-v,t<0.5?2:3,1,c);}}
// The striped umbrella, shut, its tip at x,y; and the cook's idea of an anchor.
function shutUmbrella(x,y){for(let i=0;i<24;i++){const w=1+Math.round(Math.sin(Math.min(1,i/17)*2.6)*2.4);R(x-w/2,y-i,w+1,1,i%6<3?'#d24024':'#ffffff');}R(x,y-31,1,8,'#603016');R(x-3,y-32,4,1,'#603016');R(x-3,y-31,1,2,'#603016');}
function anchor(x,y){R(x-1,y-17,3,15,'#4a4652');R(x-1,y-17,1,15,'#a19ea8');R(x-5,y-14,11,2,'#63606c');R(x-2,y-20,5,1,'#807d88');R(x-3,y-19,1,3,'#807d88');R(x+3,y-19,1,3,'#4a4652');R(x-2,y-16,5,1,'#4a4652');
  for(let i=-8;i<=8;i++){const u=y-Math.round((i*i)/11);R(x+i,u-2,1,3,i<0?'#807d88':'#4a4652');}for(const s of [-1,1]){R(x+s*8-1,y-10,3,3,'#63606c');R(x+s*7,y-8,2,2,'#4a4652');}}
function pail(x,y,full){for(let j=0;j<11;j++){const h=6-j*0.18;R(x-h,y-11+j,h*2,1,j===2||j===8?'#4a4652':'#945224');R(x-h,y-11+j,2,1,j===2||j===8?'#a19ea8':'#c8823c');R(x+h-2,y-11+j,2,1,'#4a2412');}oval(x,y-11,6,1.6,'#24100a');if(full)oval(x,y-11,5,1.2,'#7894ec');line(x-6,y-12,x,y-18,'#807d88');line(x+5,y-12,x,y-18,'#807d88');}
// An arm in its sleeve, w thick, from the shoulder by the elbow to the hand.
function arm(ramp,seed,[ax,ay],[bx,by],[hx,hy],w=5,skin=FAIR){
  const rub=(x0,y0,x1,y1,r0,r1)=>{const n=Math.ceil(Math.hypot(x1-x0,y1-y0)*2);for(let i=0;i<=n;i++){const t=i/n;circ(x0+(x1-x0)*t,y0+(y1-y0)*t,r0+(r1-r0)*t,'#000000');}};
  const sleeve=k=>()=>{rub(ax,ay,bx,by,w/2+k,w/2+k);rub(bx,by,bx+(hx-bx)*0.8,by+(hy-by)*0.8,w/2+k,w/2-0.5+k);};
  cloth([ramp[0]],seed,sleeve(0.8));cloth(ramp,seed,sleeve(0),0.3);pixels(Math.round(hx)-1,Math.round(hy)-2,skin,'.ml','mlL','mll','.dm');
}
// A character's picture, and their gestures (see gestureOf in js/gfx/people.js): paint(how) draws each, how being '' for the first.
function person(id,w,h,paint,...ways){for(const how of ['',...ways])figure(how?id+'/'+how:id,w,h,()=>paint(how));}
// Something painted upright on a picture of its own, w by h, and shown turned by a round its point px,py, which lands on x,y.
const TURNED=newCanvas(160,160);let turnedCtx=null;
function tilted(x,y,a,w,h,px,py,paint){
  const main=ctx;turnedCtx??=crisp(TURNED.getContext('2d'));turnedCtx.clearRect(0,0,160,160);ctx=turnedCtx;paint();ctx=main;
  ctx.save();ctx.imageSmoothingEnabled=false;ctx.translate(Math.round(x),Math.round(y));ctx.rotate(a);ctx.drawImage(TURNED,0,0,w,h,-px,-py,w,h);ctx.restore();ctx.imageSmoothingEnabled=true;
}
