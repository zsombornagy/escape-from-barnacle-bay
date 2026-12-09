"use strict";

/* ---------- textures & lighting ---------- */
// Repeatable pseudo-random value in [0,1), so textures don't shimmer between frames.
function noise(i){const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v);}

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
// a pool of light (see Screen.light); a×6 is how many palette steps it brightens at its centre
function light(x,y,r,rgb,a){Screen.light(x,y,r,a*6,rgb);}
// Lamp flicker in held steps, the way old games cycled a lamp's palette colours: the brightness
// jumps to a new level a few times a second and holds it, so the edge of the light stays still
// between flickers instead of crawling every frame.
function flicker(now,k){const t=Math.floor(now/140+k*0.37);return 1+(noise(t*1.7+k)-0.5)*0.24;}
function motes(now,n,x,y,w,h,c,speed){
  for(let i=0;i<n;i++){
    const px=x+(noise(i)*w+Math.sin(now/900+i)*5+w)%w;
    const py=y+(noise(i+50)*h+now*speed*(0.5+noise(i+9)))%h;
    R(px,py,1,1,c);
  }
}
