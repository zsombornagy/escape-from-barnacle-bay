"use strict";

/* ---------- textures & lighting ---------- */
// Repeatable pseudo-random value in [0,1), so textures don't shimmer between frames.
function noise(i){const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v);}
function speckle(x,y,w,h,n,c,k){for(let i=0;i<n;i++)R(x+noise(i+k)*w,y+noise(i*3+k+1)*h,1,1,c);}

// Banded sky with checkerboard dithering between neighbouring colours.
function sky(cols,y0,y1){
  const h=(y1-y0)/cols.length;
  cols.forEach((c,i)=>{
    const top=Math.round(y0+i*h),end=Math.round(y0+(i+1)*h);
    R(0,top,W,end-top,c);
    if(i)for(let r=0;r<2;r++)for(let x=r;x<W;x+=2)R(x,top+r,1,1,cols[i-1]);
  });
}
function cloud(x,y,s,c){R(x,y,s*4,3,c);R(x+s,y-2,s*2,2,c);R(x+s/2,y+3,s*2.5,2,c);}
function drift(now,speed,offset,span){return ((now*speed+offset)%span)-60;}

function shadow(x,y,rx,a){
  ctx.fillStyle='rgba(0,0,0,'+(a||0.28)+')';
  ctx.beginPath();ctx.ellipse(x,y,rx,2.2,0,0,Math.PI*2);ctx.fill();
}
function light(x,y,r,rgb,a){
  ctx.save();ctx.globalCompositeOperation='lighter';
  glow(x,y,r,'rgba('+rgb+','+a+')');ctx.restore();
}
function flicker(now,k){return 1+Math.sin(now/90+k)*0.06+Math.sin(now/233+k*3)*0.08;}
function vignette(a){
  const g=ctx.createRadialGradient(W/2,H/2,60,W/2,H/2,200);
  g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,10,'+a+')');
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
}
function motes(now,n,x,y,w,h,c,speed){
  for(let i=0;i<n;i++){
    const px=x+(noise(i)*w+Math.sin(now/900+i)*5+w)%w;
    const py=y+(noise(i+50)*h+now*speed*(0.5+noise(i+9)))%h;
    R(px,py,1,1,c);
  }
}

/* ---------- foreground atmosphere, drawn over characters ---------- */
const ATMOSPHERE={
  beach(now){
    light(64,56,66,'255,120,90',0.12);
    for(let i=0;i<3;i++){
      const x=drift(now,0.012+i*0.003,i*130,440),y=14+i*8+Math.sin(now/500+i)*2,u=Math.floor(now/260+i)%2;
      R(x,y,2,1,'#05041c');R(x-3,y-1+u*2,3,1,'#05041c');R(x+2,y-1+u*2,3,1,'#05041c');
    }
    vignette(0.28);
  },
  dock(now){
    for(const [x,y] of [[23,58],[90,57]])light(x,y,32,'255,150,50',0.22*flicker(now,x));
    light(259,72,40,'255,200,90',0.14);light(141,63,24,'60,220,220',0.14);light(120,57,34,'255,200,90',0.28*flicker(now,9));
    for(let i=0;i<3;i++)R(drift(now,0.006,i*150,450),114+i*9,60,2,'rgba(120,140,230,0.10)');
    vignette(0.3);
  },
  tavern(now){
    light(104,26,74,'255,150,50',0.2*flicker(now,2));light(290,20,60,'255,150,50',0.17*flicker(now,7));light(85,56,30,'80,100,255',0.12);
    motes(now,16,50,26,260,80,'rgba(255,220,160,0.4)',0.002);
    vignette(0.42);
  },
  shop(now){
    light(100,20,82,'255,180,80',0.2*flicker(now,5));light(256,80,20,'255,215,110',0.22+Math.sin(now/500)*0.07);
    motes(now,14,20,20,280,90,'rgba(190,255,240,0.35)',0.0015);
    vignette(0.42);
  },
  jungle(now){
    for(let i=0;i<14;i++){
      const x=(noise(i)*W+Math.sin(now/800+i*2)*16+W)%W,y=35+noise(i+20)*90+Math.cos(now/650+i)*7;
      const a=Math.max(0,Math.sin(now/420+i*1.7));
      if(a>0.15){light(x,y,6,'200,255,110',0.4*a);R(x,y,1,1,'rgba(240,255,170,'+a+')');}
    }
    light(222,70,36,'255,160,50',0.28*flicker(now,3));
    vignette(0.36);
  },
};
