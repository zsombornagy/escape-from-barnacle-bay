"use strict";

/* ---------- fog ----------
   Each bank of fog is painted once, as a layer with a name (see paintOnce), and then drifts: call
   fogRow or paintFog every frame, which costs nothing after the first, and driftFog to show it.
   It thins out through a dither, so that what's behind shows between its pixels. */

// When a pixel of fog at x,y gives way, 0 to 1: a 4x4 pattern of thresholds.
const fogDither=(x,y)=>(Screen.ORDER[(y&3)*4+(x&3)]+0.5)/16;
// The colour k of the way along cols, 0 to 1 and held at the ends.
const fogColour=(cols,k)=>cols[clamp(Math.floor(k*cols.length),0,cols.length-1)];
// A smooth noise, 0 to 1, with bumps w wide and h high; it repeats after the picture's width.
function wisps(x,y,w,h,seed){const n=Math.round(W/w);return smoothNoise(x/W*n,y/h,seed,n);}

// Long soft wisps: thick(x,y) says how thick the fog is, 0 (none) to 1 (nothing shows through);
// cols run from its shaded underside to its lit top.
function paintFog(key,thick,cols,seed){
  paintOnce(key,()=>{
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){
      const d=thick(x,y),t=fogDither(x,y);if(d<=t)continue;
      R(x,y,1,1,fogColour(cols,(d-thick(x,y-3))*1.3+wisps(x,y,32,3,seed)*0.9+0.1+(t-0.5)*0.3));   // brighter where it thins out above
    }
  });
}

// A row of billows standing on row foot: rounded heads of all sizes, about h high, each lit on top
// and darker further down (cols run from lit to shaded), over a foot that thins out on the water.
function fogRow(key,foot,h,cols,seed){
  paintOnce(key,()=>{
    const heads=[];   // x, radius, y
    for(let x=0,i=seed;x<W;i++){
      const r=h*(0.7+noise(i*3.1)*1.5);
      heads.push([x+r*0.6,r,foot-h*(0.25+noise(i*5.3)*0.45)]);
      x+=r*(0.7+noise(i*7.7)*0.8);
    }
    for(let x=0;x<W;x++){
      const edges=[];   // where each head over this column begins
      for(const [cx,r,cy] of heads){
        const dx=Math.abs((x-cx+W*1.5)%W-W/2)/r;   // round the picture's edge, so there's no seam
        if(dx<1)edges.push(cy-Math.sqrt(1-dx*dx)*r*0.42);
      }
      const top=Math.min(foot-h*0.3+wisps(x,0,32,1,seed)*3,...edges);
      for(let y=foot-h*2;y<foot+4;y++){
        const t=fogDither(x,y);
        if(y<top||y-top<1.5&&wisps(x,y,10,2,seed+3)<0.45)continue;              // a soft, broken edge
        if(y>foot-3&&(y-foot+3)/7+wisps(x,y,20,2,seed+7)*0.5>t+0.35)continue;   // the foot
        const under=Math.min(1,...edges.filter(e=>e<=y).map(e=>(y-e)/(h*0.8))); // below the nearest head's edge
        const low=Math.max(0,(y-foot)/h+0.5),patchy=(wisps(x,y,40,3,seed+1)-0.5)*0.35;
        R(x,y,1,1,fogColour(cols,under*0.55+low*0.6+patchy+(t-0.5)*0.8/cols.length));
      }
    }
  });
}

// A glow in the fog round something that shines, r wide: from the first of cols at its middle to the
// last at its edge, thinning out through the same dither.
function glow(cx,cy,r,cols){
  for(let y=Math.floor(cy-r);y<=cy+r;y++)for(let x=Math.floor(cx-r);x<=cx+r;x++){
    const d=Math.hypot(x+0.5-cx,y+0.5-cy)/r,t=fogDither((x+16)&15,(y+16)&15);
    if(d<1&&(1-d)*1.7>t)R(x,y,1,1,fogColour(cols,d*1.05+(t-0.5)*0.22));
  }
}

// Draw that layer moved along by `by` pixels, round and round: it drifts without a seam.
function driftFog(key,by){
  const c=STILL[key],x=Math.round(((by%W)+W)%W);
  ctx.drawImage(c,x,0);ctx.drawImage(c,x-W,0);
}
