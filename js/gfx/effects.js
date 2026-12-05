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
    light(64,58,70,'255,150,70',0.16);
    for(let i=0;i<3;i++){
      const x=drift(now,0.012+i*0.003,i*130,440),y=18+i*9+Math.sin(now/500+i)*2,u=Math.floor(now/260+i)%2;
      R(x,y,2,1,'#2a1c38');R(x-2,y-1+u*2,2,1,'#2a1c38');R(x+2,y-1+u*2,2,1,'#2a1c38');
    }
    vignette(0.35);
  },
  dock(now){
    light(27,56,34,'255,170,70',0.2*flicker(now,1));light(87,56,34,'255,170,70',0.2*flicker(now,4));
    light(259,72,40,'255,220,140',0.12);light(148,63,26,'90,220,190',0.12);
    for(let i=0;i<4;i++)R(drift(now,0.006,i*110,440),112+i*8,70,3,'rgba(170,190,230,0.07)');
    vignette(0.45);
  },
  tavern(now){
    light(104,26,70,'255,160,60',0.17*flicker(now,2));light(290,22,60,'255,160,60',0.14*flicker(now,7));
    motes(now,22,50,10,260,100,'rgba(255,220,160,0.35)',0.002);
    vignette(0.5);
  },
  shop(now){
    light(100,14,80,'255,200,120',0.14*flicker(now,5));light(256,82,18,'255,215,110',0.18+Math.sin(now/500)*0.06);
    motes(now,18,20,20,280,100,'rgba(210,255,240,0.28)',0.0015);
    vignette(0.5);
  },
  jungle(now){
    for(let i=0;i<14;i++){
      const x=(noise(i)*W+Math.sin(now/800+i*2)*16+W)%W,y=35+noise(i+20)*90+Math.cos(now/650+i)*7;
      const a=Math.max(0,Math.sin(now/420+i*1.7));
      if(a>0.15){light(x,y,6,'200,255,110',0.4*a);R(x,y,1,1,'rgba(240,255,170,'+a+')');}
    }
    light(222,70,34,'255,180,70',0.22*flicker(now,3));
    vignette(0.55);
  },
};
